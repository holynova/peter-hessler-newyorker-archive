import { ArrowUpDown, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  sortArticlesForMatrix,
  type HeadlineMode,
  type MatrixSortKey,
  type SortOrder,
} from '../archive/query';
import type { ArticleRecord } from '../types';

interface IssueMatrixProps {
  articles: readonly ArticleRecord[];
  headlineMode: HeadlineMode;
  onOpenArticle: (article: ArticleRecord) => void;
}

export function IssueMatrix({ articles, headlineMode, onOpenArticle }: IssueMatrixProps) {
  const [sortKey, setSortKey] = useState<MatrixSortKey>('date');
  const [sortDir, setSortDir] = useState<SortOrder>('desc');

  const sorted = useMemo(
    () => sortArticlesForMatrix(articles, sortKey, sortDir),
    [articles, sortKey, sortDir]
  );

  const toggleSort = (key: MatrixSortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-text">无匹配期号记录</p>
      </div>
    );
  }

  return (
    <div>
      <div className="matrix-controls">
        <button type="button" className="drawer-icon-btn tabular" onClick={() => toggleSort('date')}>
          <ArrowUpDown size={12} /> 日期
          <span className="sort-dir-glyph" aria-hidden="true">
            {sortKey === 'date' ? (sortDir === 'desc' ? '↓' : '↑') : ''}
          </span>
        </button>
        <button type="button" className="drawer-icon-btn tabular" onClick={() => toggleSort('words')}>
          <ArrowUpDown size={12} /> 词数
          <span className="sort-dir-glyph" aria-hidden="true">
            {sortKey === 'words' ? (sortDir === 'desc' ? '↓' : '↑') : ''}
          </span>
        </button>
      </div>

      <div className="matrix-table-wrap">
        <table className="matrix-table">
          <thead>
            <tr>
              <th>期号</th>
              <th>栏目 &amp; 地域</th>
              <th>英文标题</th>
              <th>中文标题 &amp; 译本</th>
              <th>词数</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((art) => {
              const title = headlineMode === 'print' ? art.printHeadline : art.webHeadline;
              return (
                <tr
                  key={art.id}
                  data-article-id={art.id}
                  onClick={() => onOpenArticle(art)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenArticle(art);
                    }
                  }}
                >
                  <td className="matrix-cell-mono tabular">
                    <div>{art.issueDate ?? art.onlineDateIso}</div>
                    {art.issueDate && <div className="matrix-subdate">{art.onlineDateIso}</div>}
                  </td>
                  <td>
                    <div className="matrix-rubric">{art.rubric}</div>
                    <div className="matrix-submeta">{art.region}</div>
                  </td>
                  <td className="matrix-title-col">
                    <div className="matrix-headline-en">{title}</div>
                  </td>
                  <td className="matrix-tr-col">
                    <div className="matrix-headline-zh">{art.zhTitle}</div>
                    <div className="matrix-tr-links">
                      {art.books.map((b) => b.title).join(' · ')}
                      {art.onlineTranslations.length > 0 && (
                        <a
                          href={art.onlineTranslations[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="tr-direct-link"
                        >
                          {art.onlineTranslations[0].source}
                          <ArrowUpRight size={11} />
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="matrix-cell-mono tabular">{art.wordCount.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
