import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Share2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ArticleRecord } from '../types';

interface DossierDrawerProps {
  article: ArticleRecord | null;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onShare: (article: ArticleRecord) => void;
  onClose: () => void;
}

export function DossierDrawer({
  article,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onShare,
  onClose,
}: DossierDrawerProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgLoaded(false);
    setImgFailed(false);
  }, [article?.id]);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      else if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, hasPrev, hasNext, onPrev, onNext, onClose]);

  if (!article) return null;

  const hasPhotoPlate = Boolean(article.ledeImage && !article.ledeImage.endsWith('.mp4'));

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <aside className="dossier-drawer" data-article-id={article.id} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar">
          <span className="drawer-date tabular">{article.issueDate ?? article.onlineDateIso}</span>
          <div className="drawer-nav-group">
            <button
              type="button"
              className="drawer-icon-btn"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label="上一篇"
            >
              <ArrowLeft size={14} />
            </button>
            <button
              type="button"
              className="drawer-icon-btn"
              onClick={onNext}
              disabled={!hasNext}
              aria-label="下一篇"
            >
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="drawer-icon-btn"
              onClick={onClose}
              aria-label="关闭"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="drawer-scroll">
          {hasPhotoPlate && (
            <div className="drawer-plate-frame">
              {imgFailed ? (
                <div className="drawer-plate-fallback">题图暂未载入</div>
              ) : (
                <img
                  key={article.id}
                  src={article.ledeImage!}
                  alt={article.webHeadline}
                  className={`drawer-plate-img ${imgLoaded ? 'is-loaded' : ''}`}
                  referrerPolicy="no-referrer"
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgFailed(true)}
                />
              )}
            </div>
          )}

          <div className="drawer-titles">
            <div className="drawer-rubric">
              {article.rubric} · {article.region}
            </div>
            <h2 id="dossier-title" className="drawer-headline-zh">
              {article.zhTitle}
            </h2>
            <div className="drawer-headline-en">{article.printHeadline}</div>
            {article.hasPrintHeadlineDiff && (
              <div className="drawer-headline-alt">网页：{article.webHeadline}</div>
            )}
            <div className="drawer-meta-inline tabular">
              {article.contentSource === 'web' ? '网刊 · ' : ''}
              {article.onlineDateIso} 上线 · {article.wordCount.toLocaleString()} 词
            </div>
          </div>

          {article.rubricNote && <div className="drawer-note">{article.rubricNote}</div>}

          <p className="drawer-summary">{article.zhSummary}</p>

          {article.dek && <p className="drawer-dek-quote">“{article.dek}”</p>}

          {(article.books.length > 0 || article.onlineTranslations.length > 0) && (
            <div className="drawer-tr-list">
              {article.books.map((b, i) => (
                <div key={i} className="drawer-tr-item">
                  <strong>{b.title}</strong>
                  <div className="drawer-tr-note">{b.note}</div>
                </div>
              ))}
              {article.onlineTranslations.map((t, i) => (
                <a
                  key={i}
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-tr-item drawer-tr-link"
                >
                  <div>
                    <div className="drawer-tr-title">{t.title}</div>
                    <div className="drawer-tr-meta">
                      {t.source}
                      {t.translator ? ` · ${t.translator}` : ''}
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="drawer-tr-arrow" />
                </a>
              ))}
            </div>
          )}

          <div className="drawer-action-row">
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="primary-ext-btn">
              阅读英文原文
              <ExternalLink size={14} />
            </a>
            {article.issueLink && (
              <a href={article.issueLink} target="_blank" rel="noopener noreferrer" className="secondary-ext-btn">
                当期杂志目录
                <ArrowUpRight size={14} />
              </a>
            )}
            <button
              type="button"
              className="secondary-ext-btn"
              onClick={() => onShare(article)}
            >
              <Share2 size={14} />
              分享卡片
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
