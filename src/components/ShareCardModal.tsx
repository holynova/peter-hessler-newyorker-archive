import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../utils/siteMeta';
import { renderShareCardCanvas, type ShareCardPayload } from '../utils/shareCard';

interface ShareCardModalProps {
  payload: ShareCardPayload | null;
  onClose: () => void;
}

export function ShareCardModal({ payload, onClose }: ShareCardModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const blobRef = useRef<Blob | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [statusText, setStatusText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [renderFailed, setRenderFailed] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [manualCopyUrl, setManualCopyUrl] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (payload) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [payload]);

  useEffect(() => {
    let cancelled = false;

    const cleanupPreview = () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };

    if (!payload) {
      cleanupPreview();
      blobRef.current = null;
      setPreviewSrc(null);
      setStatusText('');
      setRenderFailed(false);
      setCanNativeShare(false);
      setManualCopyUrl(null);
      return;
    }

    setIsGenerating(true);
    setRenderFailed(false);
    setStatusText('正在绘制高清分享卡…');
    setManualCopyUrl(null);
    trackEvent('share_card_open', {
      scope: payload.scope,
      article_id: payload.id,
    });

    (async () => {
      try {
        const canvas = await renderShareCardCanvas(payload);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/png')
        );
        if (!blob) throw new Error('PNG encode failed');
        if (cancelled) return;

        cleanupPreview();
        const url = URL.createObjectURL(blob);
        previewUrlRef.current = url;
        blobRef.current = blob;
        setPreviewSrc(url);
        setStatusText('分享卡已就绪');

        try {
          const testFile = new File([blob], payload.fileName, { type: 'image/png' });
          const supported =
            typeof navigator.share === 'function' &&
            typeof navigator.canShare === 'function' &&
            navigator.canShare({ files: [testFile] });
          if (!cancelled) setCanNativeShare(Boolean(supported));
        } catch {
          if (!cancelled) setCanNativeShare(false);
        }
      } catch {
        if (!cancelled) {
          setRenderFailed(true);
          setStatusText('图片生成失败，你仍可直接复制下方链接');
          setManualCopyUrl(payload.url);
        }
      } finally {
        if (!cancelled) setIsGenerating(false);
      }
    })();

    return () => {
      cancelled = true;
      cleanupPreview();
    };
  }, [payload]);

  const handleDownload = () => {
    if (!payload || !blobRef.current) return;
    const file = new File([blobRef.current], payload.fileName, { type: 'image/png' });
    const objectUrl = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = file.name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1200);
    setStatusText(`已保存 ${file.name}`);
    trackEvent('share_card_download', {
      scope: payload.scope,
      article_id: payload.id,
      format: 'png',
    });
  };

  const handleNativeShare = async () => {
    if (!payload || !blobRef.current) return;
    const file = new File([blobRef.current], payload.fileName, { type: 'image/png' });
    try {
      await navigator.share({
        title: payload.title,
        text: payload.description,
        url: payload.url,
        files: [file],
      });
      setStatusText('已调起系统分享');
      trackEvent('share_card_native', {
        scope: payload.scope,
        article_id: payload.id,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setStatusText('已取消系统分享，可改用保存图片或复制链接');
      } else {
        setStatusText('系统分享不可用，已为你改为下载 PNG');
        handleDownload();
      }
    }
  };

  const handleCopyUrl = async () => {
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload.url);
      setCopyFeedback(true);
      setStatusText('已复制档案链接');
      setManualCopyUrl(null);
      trackEvent('share_link_copy', {
        scope: payload.scope,
        article_id: payload.id,
      });
      window.setTimeout(() => setCopyFeedback(false), 1800);
    } catch {
      setManualCopyUrl(payload.url);
      setStatusText('自动复制受限，请手动全选复制下方地址');
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="share-dialog"
      aria-labelledby="share-dialog-heading"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="share-dialog-surface">
        <div className="share-dialog-head">
          <div>
            <h2 id="share-dialog-heading" className="share-dialog-title">
              {payload?.scope === 'result' ? '篇目档案分享卡' : '全集索引分享卡'}
            </h2>
            <p className="share-dialog-sub">
              1080px 离线高清 PNG · 内嵌直达二维码
            </p>
          </div>
          <button
            type="button"
            className="drawer-icon-btn"
            onClick={onClose}
            aria-label="关闭分享弹窗"
          >
            <X size={15} />
          </button>
        </div>

        <div className="share-card-stage">
          {isGenerating && <div className="share-card-placeholder">正在生成 1080px 卡片预览…</div>}
          {!isGenerating && previewSrc && (
            <img
              src={previewSrc}
              alt={payload ? `${payload.title} 分享卡片` : '分享卡片'}
              className="share-card-preview-img"
            />
          )}
          {!isGenerating && renderFailed && (
            <div className="share-card-placeholder">卡片绘制暂不可用，请先复制页面链接</div>
          )}
        </div>

        <div className="share-card-actions">
          <button
            type="button"
            className="primary-ext-btn"
            onClick={handleDownload}
            disabled={isGenerating || !previewSrc}
          >
            <Download size={14} />
            下载 PNG
          </button>

          {canNativeShare && (
            <button
              type="button"
              className="secondary-ext-btn"
              onClick={handleNativeShare}
              disabled={isGenerating || !previewSrc}
            >
              <Share2 size={14} />
              系统分享
            </button>
          )}

          <button type="button" className="secondary-ext-btn" onClick={handleCopyUrl}>
            {copyFeedback ? <Check size={14} /> : <Copy size={14} />}
            {copyFeedback ? '已复制' : '复制链接'}
          </button>
        </div>

        {manualCopyUrl && (
          <input
            type="text"
            readOnly
            value={manualCopyUrl}
            onFocus={(e) => e.currentTarget.select()}
            className="share-manual-input"
            aria-label="可手动复制的链接"
          />
        )}

        <p className="share-status-text" aria-live="polite">
          {statusText}
        </p>
      </div>
    </dialog>
  );
}
