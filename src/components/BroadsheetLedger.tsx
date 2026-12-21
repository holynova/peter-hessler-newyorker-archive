import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import {
  formatOnlineTranslationLabel,
  groupArticlesByYear,
  type HeadlineMode,
  type SortOrder,
} from '../archive/query';
import type { ArticleRecord } from '../types';

interface BroadsheetLedgerProps {
  articles: readonly ArticleRecord[];
  headlineMode: HeadlineMode;
  sortOrder: SortOrder;
  onToggleSortOrder: () => void;
  onOpenArticle: (article: ArticleRecord) => void;
}

export function BroadsheetLedger({
  articles,
  headlineMode,
  sortOrder,
  onToggleSortOrder,
  onOpenArticle,
}: BroadsheetLedgerProps) {
  const yearBuckets = useMemo(
    () => groupArticlesByYear(articles, sortOrder),
    [articles, sortOrder]
  );

  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-text">无匹配篇目</p>
      </div>
    );
  }

  return (
    <div>
      <div className="ledger-toolbar">
        <button type="button" className="drawer-icon-btn ledger-sort-btn tabular" onClick={onToggleSortOrder}>
          {sortOrder === 'desc' ? '2026 → 2000' : '2000 → 2026'}
        </button>
      </div>

      {yearBuckets.map(({ year, articles: list }) => (
        <section key={year} id={`year-${year}`} className="year-block" aria-labelledby={`year-heading-${year}`}>
          <header className="year-header-rail">
            <h2 id={`year-heading-${year}`} className="year-numeral">
              {year}
            </h2>
            <span className="year-tally">{list.length} 篇</span>
          </header>

          <div className="dispatch-list">
            {list.map((art) => {
              const primaryHeadline = headlineMode === 'print' ? art.printHeadline : art.webHeadline;

              return (
                <article
                  key={art.id}
                  data-article-id={art.id}
                  className="dispatch-row"
                  onClick={() => onOpenArticle(art)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenArticle(art);
                    }
                  }}
                >
                  <div className="dispatch-row-rail">
                    <span className="dispatch-issue-date tabular">
                      {art.issueDate ?? art.onlineDateIso}
                    </span>
                    <span className="dispatch-word-count tabular">
                      {art.wordCount.toLocaleString()} 词
                    </span>
                  </div>

                  <div className="dispatch-core">
                    <h3 className="dispatch-headline-zh">{art.zhTitle}</h3>
                    <div className="dispatch-headline-en">{primaryHeadline}</div>
                    <div className="dispatch-meta-line">
                      <span className="dispatch-rubric">{art.rubric}</span>
                      <span>{art.region}</span>
                    </div>
                    <p className="dispatch-summary-zh">{art.zhSummary}</p>
                  </div>

                  <div className="dispatch-translations-col" onClick={(e) => e.stopPropagation()}>
                    {art.books.map((b, i) => (
                      <span key={i} className="tr-book-item">
                        {b.title}
                      </span>
                    ))}
                    {art.onlineTranslations.map((t, i) => (
                      <a
                        key={i}
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tr-direct-link"
                      >
                        <span>{formatOnlineTranslationLabel(art, t)}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
