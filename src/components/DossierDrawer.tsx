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
      <aside className="dossier-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-topbar">
          <span className="tabular" style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-muted)', flex: 1 }}>
            {article.issueDate ?? article.onlineDateIso}
          </span>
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
                <div className="drawer-plate-fallback">题图来自《纽约客》归档 · 当前网络下暂未载入</div>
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
            <div style={{ fontFamily: 'var(--font-rubric)', fontStyle: 'italic', fontSize: '15px', color: 'var(--accent)' }}>
              {article.rubric} · {article.region}
            </div>
            <h2 id="dossier-title" style={{ margin: 0, fontFamily: 'var(--font-serif-sc)', fontSize: '24px', lineHeight: 1.28 }}>
              {article.zhTitle}
            </h2>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600, lineHeight: 1.3 }}>
              {article.printHeadline}
            </div>
            {article.hasPrintHeadlineDiff && (
              <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
                网页标题：{article.webHeadline}
              </div>
            )}
            <div className="drawer-meta-inline tabular">
              {article.issueDate ? `纸刊 ${article.issueDate} · ` : '纯网络版 · '}
              上线 {article.onlineDateIso} · {article.wordCount.toLocaleString()} 词
              {article.tocSection ? ` · ${article.tocSection}` : ''}
            </div>
          </div>

          {article.rubricNote && (
            <div style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>
              注：{article.rubricNote}
            </div>
          )}

          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.75 }}>
            {article.zhSummary}
          </p>

          {article.dek && <p className="drawer-dek-quote">“{article.dek}”</p>}

          {(article.books.length > 0 || article.onlineTranslations.length > 0) && (
            <div className="drawer-tr-list">
              {article.books.map((b, i) => (
                <div key={i} className="drawer-tr-item">
                  <strong>{b.title}</strong>
                  <div style={{ marginTop: '4px', color: 'var(--ink-secondary)', fontSize: '12.5px' }}>
                    {b.note}
                  </div>
                </div>
              ))}
              {article.onlineTranslations.map((t, i) => (
                <a
                  key={i}
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-tr-item"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', textDecoration: 'none' }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--accent)' }}>{t.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '2px' }}>
                      {t.source}
                      {t.translator ? ` · ${t.translator}` : ''}
                    </div>
                  </div>
                  <ArrowUpRight size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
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
