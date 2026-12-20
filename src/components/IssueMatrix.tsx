import { ArrowUpDown, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ArticleRecord } from '../types';

interface IssueMatrixProps {
  articles: ArticleRecord[];
  headlineMode: 'print' | 'web';
  onOpenArticle: (article: ArticleRecord) => void;
}

type SortKey = 'date' | 'words';

export function IssueMatrix({ articles, headlineMode, onOpenArticle }: IssueMatrixProps) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const sorted = useMemo(() => {
    const arr = [...articles];
    arr.sort((a, b) => {
      const cmp =
        sortKey === 'date'
          ? a.onlineDateIso.localeCompare(b.onlineDateIso)
          : a.wordCount - b.wordCount;
      return sortDir === 'desc' ? -cmp : cmp;
    });
    return arr;
  }, [articles, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <p style={{ margin: 0, fontFamily: 'var(--font-serif-sc)', fontSize: '16px', fontWeight: 600 }}>
          无匹配期号记录
        </p>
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
              <th>期号 / 上线</th>
              <th>栏目 & 地域</th>
              <th>英文标题</th>
              <th>中文标题 & 译本</th>
              <th>词数</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((art) => {
              const title = headlineMode === 'print' ? art.printHeadline : art.webHeadline;
              return (
                <tr
                  key={art.id}
                  onClick={() => onOpenArticle(art)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenArticle(art);
                    }
                  }}
                >
                  <td className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', whiteSpace: 'nowrap' }}>
                    <div>{art.issueDate ?? '网刊'}</div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '11px' }}>{art.onlineDateIso}</div>
                  </td>
                  <td>
                    <div style={{ fontFamily: 'var(--font-rubric)', fontStyle: 'italic' }}>{art.rubric}</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{art.region}</div>
                  </td>
                  <td style={{ maxWidth: '300px' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}>{title}</div>
                  </td>
                  <td style={{ maxWidth: '280px' }}>
                    <div style={{ fontFamily: 'var(--font-serif-sc)', fontWeight: 600 }}>{art.zhTitle}</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '2px' }}>
                      {art.books.map((b) => b.title).join(' · ')}
                      {art.onlineTranslations.length > 0 && (
                        <a
                          href={art.onlineTranslations[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="tr-direct-link"
                          style={{ marginLeft: art.books.length ? '8px' : 0 }}
                        >
                          {art.onlineTranslations[0].source}
                          <ArrowUpRight size={11} />
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', whiteSpace: 'nowrap' }}>
                    {art.wordCount.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
