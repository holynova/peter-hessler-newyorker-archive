import { useMemo, useState } from 'react';
import type { ArticleRecord } from '../types';

interface ChronologySkylineProps {
  allArticles: ArticleRecord[];
  filteredIds: Set<string>;
  selectedYear: number | null;
  headlineMode: 'print' | 'web';
  onSelectYear: (year: number | null) => void;
  onOpenArticle: (article: ArticleRecord) => void;
}

const YEARS = Array.from({ length: 27 }, (_, i) => 2000 + i);

export function ChronologySkyline({
  allArticles,
  filteredIds,
  selectedYear,
  headlineMode,
  onSelectYear,
  onOpenArticle,
}: ChronologySkylineProps) {
  const [hovered, setHovered] = useState<ArticleRecord | null>(null);

  const byYear = useMemo(() => {
    const map = new Map<number, ArticleRecord[]>();
    for (const y of YEARS) map.set(y, []);
    const sorted = [...allArticles].sort((a, b) => a.onlineDateIso.localeCompare(b.onlineDateIso));
    for (const a of sorted) {
      map.get(a.onlineYear)?.push(a);
    }
    return map;
  }, [allArticles]);

  const maxWords = useMemo(
    () => Math.max(...allArticles.map((a) => a.wordCount || 1000), 10634),
    [allArticles]
  );

  return (
    <div className="skyline-block">
      <div className="skyline-chart-wrap">
        <div className="skyline-years-grid">
          {YEARS.map((year) => {
            const list = byYear.get(year) ?? [];
            const isYearSelected = selectedYear === year;
            return (
              <div key={year} className="skyline-year-col">
                <div className="skyline-bars-row">
                  {list.map((art) => {
                    const ratio = Math.max(0.1, (art.wordCount || 800) / maxWords);
                    const heightPx = Math.round(ratio * 84);
                    const isMatch = filteredIds.has(art.id);
                    const hasTr = art.translationStatus !== 'none';

                    return (
                      <button
                        key={art.id}
                        type="button"
                        className={[
                          'skyline-bar',
                          art.contentSource === 'web' ? 'is-web' : '',
                          hasTr ? 'has-tr' : '',
                          !isMatch ? 'is-dimmed' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        style={{ height: `${heightPx}px` }}
                        aria-label={`${art.onlineYear} ${art.zhTitle}`}
                        onMouseEnter={() => setHovered(art)}
                        onFocus={() => setHovered(art)}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => onOpenArticle(art)}
                      />
                    );
                  })}
                </div>
                <button
                  type="button"
                  className={`skyline-year-btn ${isYearSelected ? 'is-active' : ''}`}
                  onClick={() => onSelectYear(isYearSelected ? null : year)}
                  aria-pressed={isYearSelected}
                >
                  {String(year).slice(2)}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Permanently reserved single-line slot so hovering bars causes 0px shift */}
      <div className="skyline-readout" aria-live="polite">
        {hovered ? (
          <>
            <div className="skyline-readout-main">
              <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-muted)', flexShrink: 0 }}>
                {hovered.issueDate ?? hovered.onlineDateIso}
              </span>
              <strong className="skyline-readout-title">{hovered.zhTitle}</strong>
              <span className="skyline-readout-en">
                {headlineMode === 'print' ? hovered.printHeadline : hovered.webHeadline}
              </span>
            </div>
            <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-muted)', flexShrink: 0 }}>
              {hovered.wordCount.toLocaleString()} 词
            </span>
          </>
        ) : (
          <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--ink-muted)' }}>
            2000–2026
          </span>
        )}
      </div>
    </div>
  );
}
