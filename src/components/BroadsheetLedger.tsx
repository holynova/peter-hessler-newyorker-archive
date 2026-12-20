import { ArrowUpRight } from 'lucide-react';
import type { ArticleRecord } from '../types';

interface BroadsheetLedgerProps {
  articles: ArticleRecord[];
  headlineMode: 'print' | 'web';
  sortOrder: 'desc' | 'asc';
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
  const yearsMap = new Map<number, ArticleRecord[]>();
  for (const a of articles) {
    const bucket = yearsMap.get(a.onlineYear) ?? [];
    bucket.push(a);
    yearsMap.set(a.onlineYear, bucket);
  }

  const years = Array.from(yearsMap.keys()).sort((a, b) => (sortOrder === 'desc' ? b - a : a - b));

  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <p style={{ margin: 0, fontFamily: 'var(--font-serif-sc)', fontSize: '16px', fontWeight: 600 }}>
          无匹配篇目
        </p>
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

      {years.map((year) => {
        const list = (yearsMap.get(year) ?? []).slice().sort((a, b) =>
          sortOrder === 'desc'
            ? b.onlineDateIso.localeCompare(a.onlineDateIso)
            : a.onlineDateIso.localeCompare(b.onlineDateIso)
        );
        const printCount = list.filter((a) => a.contentSource === 'magazine').length;
        const webCount = list.filter((a) => a.contentSource === 'web').length;

        return (
          <section key={year} id={`year-${year}`} className="year-block" aria-labelledby={`year-heading-${year}`}>
            <header className="year-header-rail">
              <h2 id={`year-heading-${year}`} className="year-numeral">
                {year}
              </h2>
              <span className="year-tally">
                {list.length} 篇（纸刊 {printCount} · 网刊 {webCount}）
              </span>
            </header>

            <div className="dispatch-list">
              {list.map((art) => {
                const primaryHeadline = headlineMode === 'print' ? art.printHeadline : art.webHeadline;
                const altHeadline =
                  art.hasPrintHeadlineDiff
                    ? headlineMode === 'print'
                      ? `网：${art.webHeadline}`
                      : `刊：${art.printHeadline}`
                    : null;

                return (
                  <article
                    key={art.id}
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
                      <span className="dispatch-issue-date">
                        {art.issueDate ?? `${art.onlineDateIso} · 网刊`}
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
                        {altHeadline && <span>· {altHeadline}</span>}
                      </div>
                      <p className="dispatch-summary-zh">{art.zhSummary}</p>
                    </div>

                    <div className="dispatch-translations-col" onClick={(e) => e.stopPropagation()}>
                      {art.books.map((b, i) => (
                        <span key={i} className="tr-book-item">
                          {b.title}
                        </span>
                      ))}
                      {art.onlineTranslations.map((t, i) => {
                        const suffix = t.title.includes('（上）')
                          ? '（上）'
                          : t.title.includes('（下')
                            ? '（下）'
                            : art.onlineTranslations.filter((x) => x.source === t.source).length > 1
                              ? ` · ${t.kind}`
                              : '';
                        return (
                          <a
                            key={i}
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tr-direct-link"
                          >
                            <span>
                              {t.source}
                              {suffix}
                              {t.translator ? ` · ${t.translator}` : ''}
                            </span>
                            <ArrowUpRight size={12} />
                          </a>
                        );
                      })}
                      {art.books.length === 0 && art.onlineTranslations.length === 0 && (
                        <span className="tr-none-dash">—</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
