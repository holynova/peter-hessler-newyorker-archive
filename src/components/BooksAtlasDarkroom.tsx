import { ArrowUpRight } from 'lucide-react';
import { BOOKS_CATALOG } from '../data/books';
import type { ArticleRecord } from '../types';

interface BooksAtlasDarkroomProps {
  allArticles: ArticleRecord[];
  onOpenArticle: (article: ArticleRecord) => void;
}

export function BooksAtlasDarkroom({ allArticles, onOpenArticle }: BooksAtlasDarkroomProps) {
  const byId = new Map(allArticles.map((a) => [a.id, a]));
  const articlesWithOnlineTr = allArticles.filter((a) => a.onlineTranslations.length > 0);

  return (
    <section className="darkroom-section" aria-label="译著与中译索引">
      <div className="container">
        <h2 className="darkroom-title">译著与中译索引</h2>

        <div className="books-atlas-grid">
          {BOOKS_CATALOG.map((book) => (
            <article key={book.id} className="book-folio-card">
              <div className="book-folio-top">
                <h3 className="book-en-title">{book.enTitle}</h3>
                <span className="book-year tabular">{book.enYear}</span>
              </div>

              <div className="book-editions">
                {book.zhSimplifiedTitle && (
                  <div>
                    <strong>{book.zhSimplifiedTitle}</strong> {book.zhSimplifiedMeta}
                  </div>
                )}
                {book.zhTraditionalTitle && (
                  <div>
                    <strong>{book.zhTraditionalTitle}</strong> {book.zhTraditionalMeta}
                  </div>
                )}
                {book.censorshipUrl && (
                  <div>
                    <a
                      href={book.censorshipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--accent-on-dark)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      简体版删节对照（peterhessler.net）
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                )}
              </div>

              <p className="book-summary">{book.summary}</p>

              <div className="book-linked-chips">
                {book.linkedArticleIds.map((aid) => {
                  const art = byId.get(aid);
                  if (!art) return null;
                  return (
                    <button
                      key={aid}
                      type="button"
                      className="book-article-chip"
                      onClick={() => onOpenArticle(art)}
                    >
                      {art.onlineYear} · {art.zhTitle}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        <div className="online-dir-panel">
          <h3 className="online-dir-title">公开单篇中译（{articlesWithOnlineTr.length} 篇）</h3>
          <div className="online-dir-list">
            {articlesWithOnlineTr.map((art) => (
              <div key={art.id} className="online-dir-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--accent-on-dark)' }}>
                    {art.issueDate ?? art.onlineDateIso}
                  </span>
                  <button
                    type="button"
                    className="book-article-chip"
                    onClick={() => onOpenArticle(art)}
                  >
                    详情
                  </button>
                </div>
                <div style={{ fontFamily: 'var(--font-serif-sc)', fontWeight: 600, fontSize: '15px' }}>
                  {art.zhTitle}
                </div>
                {art.onlineTranslations.map((t, i) => (
                  <a
                    key={i}
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--accent-on-dark)', fontSize: '12.5px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span>
                      {t.source} · {t.title}
                      {t.translator ? `（${t.translator}）` : ''}
                    </span>
                    <ArrowUpRight size={12} style={{ flexShrink: 0 }} />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
