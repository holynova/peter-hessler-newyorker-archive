import { useMemo, useState } from 'react';
import { ARCHIVE_YEARS, buildSkylineData, type HeadlineMode } from '../archive/query';
import type { ArticleRecord } from '../types';

interface ChronologySkylineProps {
  allArticles: readonly ArticleRecord[];
  filteredIds: Set<string>;
  selectedYear: number | null;
  headlineMode: HeadlineMode;
  onSelectYear: (year: number | null) => void;
  onOpenArticle: (article: ArticleRecord) => void;
}

export function ChronologySkyline({
  allArticles,
  filteredIds,
  selectedYear,
  headlineMode,
  onSelectYear,
  onOpenArticle,
}: ChronologySkylineProps) {
  const [hovered, setHovered] = useState<ArticleRecord | null>(null);

  const { maxWords, byYear } = useMemo(() => buildSkylineData(allArticles), [allArticles]);

  return (
    <div className="skyline-block">
      <div className="skyline-chart-wrap">
        <div className="skyline-years-grid">
          {ARCHIVE_YEARS.map((year) => {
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
                        onBlur={() => setHovered(null)}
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

      {/* Permanently reserved inspector row: blank whitespace at rest, 0px layout shift on hover */}
      <div className="skyline-readout" aria-live="polite">
        {hovered && (
          <>
            <div className="skyline-readout-main">
              <span className="skyline-readout-date tabular">
                {hovered.issueDate ?? hovered.onlineDateIso}
              </span>
              <strong className="skyline-readout-title">{hovered.zhTitle}</strong>
              <span className="skyline-readout-en">
                {headlineMode === 'print' ? hovered.printHeadline : hovered.webHeadline}
              </span>
            </div>
            <span className="skyline-readout-words tabular">
              {hovered.wordCount.toLocaleString()} 词
            </span>
          </>
        )}
      </div>
    </div>
  );
}
