import QRCode from 'qrcode';
import type { ArticleRecord } from '../types';
import { APP_VERSION_TAG, PUBLIC_URL } from './siteMeta';

export interface ShareCardFact {
  label: string;
  value: string;
}

export interface ShareCardPayload {
  scope: 'site' | 'result';
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  description: string;
  facts: ShareCardFact[];
  url: string;
  qrUrl: string;
  fileName: string;
}

export function buildSiteSharePayload(): ShareCardPayload {
  return {
    scope: 'site',
    id: 'site',
    eyebrow: 'PETER HESSLER ARCHIVE · 2000–2026',
    title: '何伟《纽约客》二十七年全集',
    subtitle: 'Peter Hessler in The New Yorker',
    description:
      '收录彼得·海斯勒（何伟）2000 至 2026 年发表于《纽约客》的全部 89 篇文章（66 篇纸刊杂志、23 篇官网专栏），含精准期号、双标题对照、中文译著收录及已核验公开译本。',
    facts: [
      { label: '篇目总数', value: '89 篇' },
      { label: '纸刊 / 网刊', value: '66 / 23' },
      { label: '年份跨度', value: '2000–2026' },
    ],
    url: PUBLIC_URL,
    qrUrl: `${PUBLIC_URL}?utm_source=share_card&utm_medium=qr`,
    fileName: 'peter-hessler-newyorker-archive.png',
  };
}

function summarizeTranslation(article: ArticleRecord): string {
  if (article.books.length > 0) {
    return article.books[0].title;
  }
  if (article.onlineTranslations.length > 0) {
    return `公开网译 (${article.onlineTranslations.length})`;
  }
  return '暂未见公开中译';
}

export function buildArticleSharePayload(article: ArticleRecord): ShareCardPayload {
  const issueOrDate = article.issueDate ?? `${article.onlineDateIso} (网刊)`;
  const subtitle = article.hasPrintHeadlineDiff
    ? `${article.printHeadline} · Web: ${article.webHeadline}`
    : article.printHeadline;

  return {
    scope: 'result',
    id: article.id,
    eyebrow: `${article.rubric} · ${article.region}`,
    title: article.zhTitle,
    subtitle,
    description: article.zhSummary,
    facts: [
      { label: '刊期 / 上线', value: issueOrDate },
      { label: '英文词数', value: `${article.wordCount.toLocaleString()} 词` },
      { label: '中文线索', value: summarizeTranslation(article) },
    ],
    url: `${PUBLIC_URL}#${article.id}`,
    qrUrl: `${PUBLIC_URL}?utm_source=share_card&utm_medium=qr#${article.id}`,
    fileName: `peter-hessler-${article.id.toLowerCase()}.png`,
  };
}

const NO_LINE_START = new Set([
  '，', '。', '！', '？', '；', '：', '、', '」', '』', '）', '》', '”', '’',
  ',', '.', '!', '?', ';', ':', ')', ']', '}', '—', '–',
]);
const NO_LINE_END = new Set(['（', '《', '「', '『', '“', '‘', '(']);

function segmentTokens(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterCtor = (
      Intl as unknown as {
        Segmenter: new (
          locale: string,
          opts: { granularity: 'word' | 'grapheme' }
        ) => { segment: (input: string) => Iterable<{ segment: string }> };
      }
    ).Segmenter;
    const seg = new SegmenterCtor('zh-CN', { granularity: 'word' });
    const raw = Array.from(seg.segment(normalized), (part) => part.segment);
    // Split multi-Han chunks to single graphemes so wrap breaks stay balanced without gaps.
    const tokens: string[] = [];
    for (const part of raw) {
      if (/^[\u4e00-\u9fff]+$/.test(part)) {
        for (const ch of part) tokens.push(ch);
      } else {
        tokens.push(part);
      }
    }
    return tokens;
  }
  return Array.from(normalized);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const tokens = segmentTokens(text);
  if (tokens.length === 0) return [];

  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (!current && token === ' ') continue;

    const candidate = current + token;
    if (ctx.measureText(candidate).width <= maxWidth || current.length === 0) {
      current = candidate;
      continue;
    }

    // Pull trailing opening punctuation down to the next line when possible.
    const lastChar = current.slice(-1);
    if (NO_LINE_END.has(lastChar) && current.length > 1) {
      const trimmed = current.slice(0, -1).trimEnd();
      lines.push(trimmed);
      current = lastChar + (token === ' ' ? '' : token);
    } else if (NO_LINE_START.has(token) && current.length > 0) {
      lines.push(current + token);
      current = '';
    } else {
      lines.push(current.trimEnd());
      current = token === ' ' ? '' : token;
    }

    if (lines.length === maxLines) {
      const lastIdx = maxLines - 1;
      let tail = lines[lastIdx];
      while (tail.length > 1 && ctx.measureText(`${tail}…`).width > maxWidth) {
        tail = tail.slice(0, -1);
      }
      lines[lastIdx] = `${tail.trimEnd()}…`;
      return lines;
    }
  }

  if (current.trim().length > 0 && lines.length < maxLines) {
    lines.push(current.trimEnd());
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderShareCardCanvas(payload: ShareCardPayload): Promise<HTMLCanvasElement> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly with system fallback metrics.
    }
  }

  const width = 1080;
  const padX = 76;
  const contentW = width - padX * 2;
  const probe = document.createElement('canvas');
  probe.width = width;
  probe.height = 400;
  const pCtx = probe.getContext('2d');
  if (!pCtx) throw new Error('Canvas 2D unavailable');

  const fontDisplay = '"Source Serif 4", Georgia, "Times New Roman", serif';
  const fontSerifSc = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, serif';
  const fontSans = '"Public Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  const fontMono = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

  pCtx.font = `700 54px ${fontSerifSc}`;
  const titleLines = wrapText(pCtx, payload.title, contentW, 3);

  pCtx.font = `italic 600 32px ${fontDisplay}`;
  const subtitleLines = payload.subtitle ? wrapText(pCtx, payload.subtitle, contentW, 2) : [];

  pCtx.font = `400 28px ${fontSans}`;
  const descLines = wrapText(pCtx, payload.description, contentW, 5);

  const headerH = 176;
  const eyebrowH = 40;
  const titleH = titleLines.length * 70;
  const subtitleH = subtitleLines.length > 0 ? subtitleLines.length * 44 + 14 : 0;
  const descH = descLines.length * 44 + 28;
  const factsH = 128;
  const qrBlockH = 232;
  const bottomPad = 60;

  const height = headerH + eyebrowH + titleH + subtitleH + descH + factsH + qrBlockH + bottomPad;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  // Rag-paper sheet background
  ctx.fillStyle = '#F5F1E8';
  ctx.fillRect(0, 0, width, height);

  // Subtle top double editorial rule
  ctx.fillStyle = '#141311';
  ctx.fillRect(padX, 44, contentW, 4);
  ctx.fillRect(padX, 52, contentW, 1);

  // Bespoke archival mark ("P.") drawn natively on canvas
  const badgeX = padX;
  const badgeY = 78;
  drawRoundedRect(ctx, badgeX, badgeY, 54, 54, 8);
  ctx.fillStyle = '#141311';
  ctx.fill();
  ctx.fillStyle = '#F5F1E8';
  ctx.font = `700 32px ${fontDisplay}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('P', badgeX + 14, badgeY + 28);
  ctx.fillStyle = '#B83B28';
  ctx.beginPath();
  ctx.arc(badgeX + 41, badgeY + 38, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#141311';
  ctx.font = `600 26px ${fontSerifSc}`;
  ctx.fillText('何伟 ×《纽约客》全集档案', badgeX + 74, badgeY + 26);

  ctx.fillStyle = '#615B52';
  ctx.font = `400 19px ${fontMono}`;
  ctx.fillText('PETER HESSLER NEW YORKER ARCHIVE · 2000–2026', badgeX + 74, badgeY + 52);

  // Right header scope badge
  ctx.fillStyle = '#B83B28';
  ctx.font = `500 19px ${fontMono}`;
  ctx.textAlign = 'right';
  ctx.fillText(payload.scope === 'site' ? 'INDEX EDITION' : payload.id, width - padX, badgeY + 30);
  ctx.textAlign = 'left';

  let cursorY = headerH;

  // Eyebrow rubric
  ctx.fillStyle = '#B83B28';
  ctx.font = `italic 500 24px ${fontDisplay}`;
  ctx.fillText(payload.eyebrow, padX, cursorY);
  cursorY += eyebrowH + 14;

  // Main headline (Chinese)
  ctx.fillStyle = '#141311';
  ctx.font = `700 54px ${fontSerifSc}`;
  for (const line of titleLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += 70;
  }

  // English print/web headline
  if (subtitleLines.length > 0) {
    cursorY += 4;
    ctx.fillStyle = '#3B3732';
    ctx.font = `italic 600 32px ${fontDisplay}`;
    for (const line of subtitleLines) {
      ctx.fillText(line, padX, cursorY);
      cursorY += 44;
    }
    cursorY += 10;
  }

  // Description
  cursorY += 8;
  ctx.fillStyle = '#3B3732';
  ctx.font = `400 28px ${fontSans}`;
  for (const line of descLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += 44;
  }

  cursorY += 20;
  ctx.fillStyle = 'rgba(20, 19, 17, 0.16)';
  ctx.fillRect(padX, cursorY, contentW, 1);
  cursorY += 32;

  // 3-column verified facts band
  const colW = contentW / payload.facts.length;
  payload.facts.forEach((fact, idx) => {
    const fx = padX + idx * colW;
    ctx.fillStyle = '#615B52';
    ctx.font = `500 18px ${fontMono}`;
    ctx.fillText(fact.label, fx, cursorY);

    ctx.fillStyle = '#141311';
    ctx.font = `600 25px ${fontSerifSc}`;
    const clampedVal = wrapText(ctx, fact.value, colW - 24, 1)[0] ?? fact.value;
    ctx.fillText(clampedVal, fx, cursorY + 38);
  });

  cursorY += 88;

  // Bottom folio QR card
  const boxH = 224;
  drawRoundedRect(ctx, padX, cursorY, contentW, boxH, 10);
  ctx.fillStyle = '#EFEAE0';
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 19, 17, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const qrSize = 176;
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, payload.qrUrl, {
    width: qrSize,
    margin: 1,
    color: { dark: '#141311', light: '#EFEAE0' },
  });
  ctx.drawImage(qrCanvas, padX + 24, cursorY + 24, qrSize, qrSize);

  const infoX = padX + 24 + qrSize + 28;
  const infoMaxW = contentW - (24 + qrSize + 28 + 24);
  ctx.fillStyle = '#141311';
  ctx.font = `600 24px ${fontSerifSc}`;
  ctx.fillText('扫码访问档案与核验原刊线索', infoX, cursorY + 62);

  ctx.fillStyle = '#615B52';
  ctx.font = `400 20px ${fontSans}`;
  ctx.fillText('含期号对照、纸刊与网页差异及已出版中译记录', infoX, cursorY + 102);

  ctx.fillStyle = '#B83B28';
  ctx.font = `500 18px ${fontMono}`;
  const urlLines = wrapText(ctx, payload.url, infoMaxW, 2);
  urlLines.forEach((line, i) => {
    ctx.fillText(line, infoX, cursorY + 148 + i * 26);
  });

  ctx.fillStyle = '#8C8478';
  ctx.font = `400 16px ${fontMono}`;
  ctx.fillText(`${APP_VERSION_TAG} · newyorker.com & peterhessler.net`, infoX, cursorY + 198);

  return canvas;
}
