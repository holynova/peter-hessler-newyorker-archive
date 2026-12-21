import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import {
  buildSkylineData,
  DEFAULT_FILTER,
  filterArticles,
  findArticleByHash,
  groupArticlesByYear,
  hasActiveFilters,
  sortArticlesForMatrix,
} from '../src/archive/query.ts';
import { BOOKS_CATALOG } from '../src/data/books.ts';
import type { ArticleRecord } from '../src/types.ts';

const articles = JSON.parse(
  fs.readFileSync(new URL('../src/data/articles.json', import.meta.url), 'utf8')
) as ArticleRecord[];

describe('archive dataset invariants', () => {
  it('contains all 89 verified dispatches across 2000–2026', () => {
    assert.equal(articles.length, 89);
    const printCount = articles.filter((a) => a.contentSource === 'magazine').length;
    const webCount = articles.filter((a) => a.contentSource === 'web').length;
    assert.equal(printCount, 66);
    assert.equal(webCount, 23);

    const ids = new Set(articles.map((a) => a.id));
    assert.equal(ids.size, 89);
    for (const book of BOOKS_CATALOG) {
      for (const linkedId of book.linkedArticleIds) {
        assert.ok(ids.has(linkedId), `Missing linked article ${linkedId} for ${book.id}`);
      }
    }
  });
});

describe('archive query module', () => {
  it('filters by recent10, format, translation status, year, and query', () => {
    assert.equal(hasActiveFilters(DEFAULT_FILTER), false);
    assert.equal(filterArticles(articles, DEFAULT_FILTER).length, 89);

    const recent10 = filterArticles(articles, { ...DEFAULT_FILTER, era: 'recent10' });
    assert.ok(recent10.length > 0 && recent10.every((a) => a.onlineYear >= 2017 || a.issueYear === 2017));

    const year2020 = filterArticles(articles, { ...DEFAULT_FILTER, year: 2020 });
    assert.equal(year2020.length, 6);

    const paperboy = filterArticles(articles, { ...DEFAULT_FILTER, query: 'Paperboy' });
    assert.ok(paperboy.some((a) => a.id === 'NYR-88'));

    const translatedOnly = filterArticles(articles, { ...DEFAULT_FILTER, onlyTranslated: true });
    assert.ok(translatedOnly.every((a) => a.translationStatus !== 'none'));
  });

  it('groups by year and sorts matrix consistently', () => {
    const descBuckets = groupArticlesByYear(articles, 'desc');
    const ascBuckets = groupArticlesByYear(articles, 'asc');
    assert.equal(descBuckets[0].year, 2026);
    assert.equal(ascBuckets[0].year, 2000);

    const byWords = sortArticlesForMatrix(articles, 'words', 'desc');
    assert.ok(byWords[0].wordCount >= byWords[1].wordCount);
  });

  it('resolves deep-link hashes and skyline buckets cleanly', () => {
    const nyr88 = findArticleByHash(articles, '#NYR-88');
    assert.equal(nyr88?.printHeadline, 'Paperboy');
    assert.equal(findArticleByHash(articles, ''), null);

    const { byYear } = buildSkylineData(articles);
    assert.equal(byYear.get(2012)?.length, 9);
    assert.equal(byYear.get(2026)?.length, 3);
  });
});
