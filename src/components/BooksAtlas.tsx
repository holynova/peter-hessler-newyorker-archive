import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { formatOnlineTranslationLabel } from '../archive/query';
import { BOOKS_CATALOG } from '../data/books';
import type { ArticleRecord } from '../types';

interface BooksAtlasProps {
  allArticles: readonly ArticleRecord[];
  onOpenArticle: (article: ArticleRecord) => void;
}

const COLLAPSED_ARTICLE_LIMIT = 4;

export function BooksAtlas({ allArticles, onOpenArticle }: BooksAtlasProps) {
  const byId = new Map(allArticles.map((a) => [a.id, a]));
  const articlesWithOnlineTr = allArticles.filter((a) => a.onlineTranslations.length > 0);
  const [expandedBooks, setExpandedBooks] = useState<Set<string>>(() => new Set());

  const toggleBook = (bookId: string) => {
    setExpandedBooks((prev) => {
      const next = new Set(prev);
      if (next.has(bookId)) next.delete(bookId);
      else next.add(bookId);
      return next;
    });
  };

  return (
    <section className="atlas-section" aria-label="译著与中译索引">
      <div className="container">
        <h2 className="atlas-heading">译著收录对照</h2>

        <div className="books-atlas-grid">
          {BOOKS_CATALOG.map((book) => {
            const linked = book.linkedArticleIds
              .map((aid) => byId.get(aid))
              .filter((a): a is ArticleRecord => Boolean(a));
            const isExpanded = expandedBooks.has(book.id);
            const visibleLinks = isExpanded ? linked : linked.slice(0, COLLAPSED_ARTICLE_LIMIT);
            const hasOverflow = linked.length > COLLAPSED_ARTICLE_LIMIT;

            return (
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
                        className="tr-direct-link"
                      >
                        简体版删节对照（peterhessler.net）
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  )}
                </div>

                <p className="book-summary">{book.summary}</p>

                <div className="book-linked-list">
                  {visibleLinks.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      className="book-linked-row"
                      onClick={() => onOpenArticle(art)}
                    >
                      <span className="book-linked-year tabular">{art.onlineYear}</span>
                      <span className="book-linked-title">{art.zhTitle}</span>
                    </button>
                  ))}
                  {hasOverflow && (
                    <button
                      type="button"
                      className="book-expand-btn"
                      onClick={() => toggleBook(book.id)}
                    >
                      {isExpanded ? '收起' : `查看全部 ${linked.length} 篇`}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="online-dir-panel">
          <h2 className="atlas-heading">公开单篇中译（{articlesWithOnlineTr.length} 篇）</h2>
          <div className="dispatch-list">
            {articlesWithOnlineTr.map((art) => (
              <div
                key={art.id}
                data-article-id={art.id}
                className="online-tr-row"
                onClick={() => onOpenArticle(art)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenArticle(art);
                  }
                }}
              >
                <span className="dispatch-issue-date tabular">
                  {art.issueDate ?? art.onlineDateIso}
                </span>
                <div className="online-tr-titles">
                  <div className="online-tr-zh">{art.zhTitle}</div>
                  <div className="online-tr-en">{art.printHeadline}</div>
                </div>
                <div className="online-tr-links" onClick={(e) => e.stopPropagation()}>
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
