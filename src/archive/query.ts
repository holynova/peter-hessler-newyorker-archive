import type { ArticleRecord, EraId, OnlineTranslation } from '../types.ts';

export type ViewTab = 'ledger' | 'matrix' | 'atlas';
export type FormatFilter = 'all' | 'magazine' | 'web';
export type HeadlineMode = 'print' | 'web';
export type SortOrder = 'desc' | 'asc';
export type MatrixSortKey = 'date' | 'words';

export interface ArchiveFilter {
  query: string;
  era: EraId | 'all' | 'recent10';
  format: FormatFilter;
  onlyTranslated: boolean;
  year: number | null;
}

export interface YearBucket {
  year: number;
  articles: ArticleRecord[];
}

export const ARCHIVE_YEARS = Array.from({ length: 27 }, (_, i) => 2000 + i);

export const DEFAULT_FILTER: ArchiveFilter = {
  query: '',
  era: 'all',
  format: 'all',
  onlyTranslated: false,
  year: null,
};

export function hasActiveFilters(filter: ArchiveFilter): boolean {
  return (
    filter.era !== 'all' ||
    filter.format !== 'all' ||
    filter.onlyTranslated ||
    filter.year !== null ||
    filter.query.trim().length > 0
  );
}

function matchesQuery(article: ArticleRecord, q: string): boolean {
  const fields = [
    article.webHeadline,
    article.printHeadline,
    article.zhTitle,
    article.zhPrintTitle ?? '',
    article.zhSummary,
    article.dek,
    article.rubric,
    article.region,
    article.issueDate ?? '',
    article.onlineDate,
    ...article.books.map((b) => `${b.title} ${b.note}`),
    ...article.onlineTranslations.map((t) => `${t.title} ${t.source} ${t.translator ?? ''}`),
  ];
  return fields.join(' ').toLowerCase().includes(q);
}

export function filterArticles(
  articles: readonly ArticleRecord[],
  filter: ArchiveFilter
): ArticleRecord[] {
  const q = filter.query.trim().toLowerCase();
  return articles.filter((a) => {
    if (filter.era === 'recent10') {
      if (a.onlineYear < 2017 && a.issueYear !== 2017) return false;
    } else if (filter.era !== 'all' && a.era !== filter.era) {
      return false;
    }
    if (filter.format !== 'all' && a.contentSource !== filter.format) return false;
    if (filter.onlyTranslated && a.translationStatus === 'none') return false;
    if (filter.year !== null && a.onlineYear !== filter.year) return false;
    if (q && !matchesQuery(a, q)) return false;
    return true;
  });
}

export function groupArticlesByYear(
  articles: readonly ArticleRecord[],
  sortOrder: SortOrder
): YearBucket[] {
  const yearsMap = new Map<number, ArticleRecord[]>();
  for (const a of articles) {
    const bucket = yearsMap.get(a.onlineYear) ?? [];
    bucket.push(a);
    yearsMap.set(a.onlineYear, bucket);
  }

  const years = Array.from(yearsMap.keys()).sort((a, b) =>
    sortOrder === 'desc' ? b - a : a - b
  );

  return years.map((year) => {
    const list = (yearsMap.get(year) ?? []).slice().sort((a, b) =>
      sortOrder === 'desc'
        ? b.onlineDateIso.localeCompare(a.onlineDateIso)
        : a.onlineDateIso.localeCompare(b.onlineDateIso)
    );
    return { year, articles: list };
  });
}

export function sortArticlesForMatrix(
  articles: readonly ArticleRecord[],
  sortKey: MatrixSortKey,
  sortDir: SortOrder
): ArticleRecord[] {
  const sorted = [...articles];
  sorted.sort((a, b) => {
    const cmp =
      sortKey === 'date'
        ? a.onlineDateIso.localeCompare(b.onlineDateIso)
        : a.wordCount - b.wordCount;
    return sortDir === 'desc' ? -cmp : cmp;
  });
  return sorted;
}

export function buildSkylineData(articles: readonly ArticleRecord[]): {
  maxWords: number;
  byYear: Map<number, ArticleRecord[]>;
} {
  const byYear = new Map<number, ArticleRecord[]>();
  for (const y of ARCHIVE_YEARS) byYear.set(y, []);
  const sorted = [...articles].sort((a, b) => a.onlineDateIso.localeCompare(b.onlineDateIso));
  for (const art of sorted) {
    byYear.get(art.onlineYear)?.push(art);
  }
  const maxWords = Math.max(...articles.map((a) => a.wordCount || 1000), 10634);
  return { maxWords, byYear };
}

export function findArticleByHash(
  articles: readonly ArticleRecord[],
  hash: string
): ArticleRecord | null {
  const id = hash.replace(/^#/, '').trim();
  if (!id) return null;
  return articles.find((a) => a.id === id) ?? null;
}

export function formatOnlineTranslationLabel(
  article: ArticleRecord,
  translation: OnlineTranslation
): string {
  const suffix = translation.title.includes('（上）')
    ? '（上）'
    : translation.title.includes('（下')
      ? '（下）'
      : article.onlineTranslations.filter((x) => x.source === translation.source).length > 1
        ? ` · ${translation.kind}`
        : '';
  return `${translation.source}${suffix}${translation.translator ? ` · ${translation.translator}` : ''}`;
}
