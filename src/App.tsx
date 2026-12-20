import { Search, Share2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BroadsheetLedger } from './components/BroadsheetLedger';
import { BooksAtlasDarkroom } from './components/BooksAtlasDarkroom';
import { ChronologySkyline } from './components/ChronologySkyline';
import { DossierDrawer } from './components/DossierDrawer';
import { IssueMatrix } from './components/IssueMatrix';
import { ShareCardModal } from './components/ShareCardModal';
import rawArticles from './data/articles.json';
import { ERA_ORDER, ERAS } from './data/books';
import type { ArticleRecord, EraId } from './types';
import { APP_VERSION_TAG, REPO_URL, trackEvent } from './utils/siteMeta';
import {
  buildArticleSharePayload,
  buildSiteSharePayload,
  type ShareCardPayload,
} from './utils/shareCard';

const ALL_ARTICLES = rawArticles as ArticleRecord[];

type ViewTab = 'ledger' | 'matrix' | 'atlas';
type FormatFilter = 'all' | 'magazine' | 'web';

export function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('ledger');
  const [headlineMode, setHeadlineMode] = useState<'print' | 'web'>('print');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [query, setQuery] = useState('');
  const [eraFilter, setEraFilter] = useState<EraId | 'all' | 'recent10'>('all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [onlyTranslated, setOnlyTranslated] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [activeArticle, setActiveArticle] = useState<ArticleRecord | null>(null);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);
  const [heroImgLoaded, setHeroImgLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (activeTab === 'atlas') setActiveTab('ledger');
        setTimeout(() => searchRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab]);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const found = ALL_ARTICLES.find((a) => a.id === hash);
      if (found) setActiveArticle(found);
    }
  }, []);

  const openArticle = (art: ArticleRecord) => {
    setActiveArticle(art);
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}#${art.id}`
    );
    trackEvent('result_open', {
      article_id: art.id,
      year: art.onlineYear,
    });
  };

  const closeArticle = () => {
    setActiveArticle(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ARTICLES.filter((a) => {
      if (eraFilter === 'recent10') {
        if (a.onlineYear < 2017 && a.issueYear !== 2017) return false;
      } else if (eraFilter !== 'all' && a.era !== eraFilter) {
        return false;
      }
      if (formatFilter !== 'all' && a.contentSource !== formatFilter) return false;
      if (onlyTranslated && a.translationStatus === 'none') return false;
      if (selectedYear !== null && a.onlineYear !== selectedYear) return false;

      if (q) {
        const haystack = [
          a.webHeadline,
          a.printHeadline,
          a.zhTitle,
          a.zhPrintTitle ?? '',
          a.zhSummary,
          a.dek,
          a.rubric,
          a.region,
          a.issueDate ?? '',
          a.onlineDate,
          ...a.books.map((b) => `${b.title} ${b.note}`),
          ...a.onlineTranslations.map((t) => `${t.title} ${t.source} ${t.translator ?? ''}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [eraFilter, formatFilter, onlyTranslated, selectedYear, query]);

  const filteredIds = useMemo(() => new Set(filteredArticles.map((a) => a.id)), [filteredArticles]);

  const hasActiveFilters =
    eraFilter !== 'all' ||
    formatFilter !== 'all' ||
    onlyTranslated ||
    selectedYear !== null ||
    query.trim().length > 0;

  const resetAllFilters = () => {
    setEraFilter('all');
    setFormatFilter('all');
    setOnlyTranslated(false);
    setSelectedYear(null);
    setQuery('');
  };

  const activeIndex = activeArticle
    ? filteredArticles.findIndex((a) => a.id === activeArticle.id)
    : -1;

  return (
    <div>
      <header className="masthead-bar">
        <div className="container masthead-inner">
          <a
            href="#top"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="8" fill="#141311" />
              <path
                d="M19 46V18H29.5C35.2 18 39 21.1 39 26.2C39 31.3 35.2 34.4 29.5 34.4H23.6V46H19ZM23.6 30.6H29C32.4 30.6 34.4 29 34.4 26.2C34.4 23.4 32.4 21.8 29 21.8H23.6V30.6Z"
                fill="#F5F1E8"
              />
              <circle cx="44" cy="42" r="5" fill="#B83B28" />
            </svg>
            <span className="brand-zh">何伟 ×《纽约客》</span>
          </a>

          <nav className="nav-tabs" role="tablist" aria-label="视图">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ledger'}
              className="nav-tab"
              onClick={() => setActiveTab('ledger')}
            >
              编年目录
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'matrix'}
              className="nav-tab"
              onClick={() => setActiveTab('matrix')}
            >
              期号总表
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'atlas'}
              className="nav-tab"
              onClick={() => setActiveTab('atlas')}
            >
              译著索引
            </button>
          </nav>

          <div className="masthead-actions">
            <div className="headline-mode-toggle" role="group" aria-label="标题版本">
              <button
                type="button"
                className="headline-mode-btn"
                aria-pressed={headlineMode === 'print'}
                onClick={() => setHeadlineMode('print')}
              >
                纸刊标题
              </button>
              <button
                type="button"
                className="headline-mode-btn"
                aria-pressed={headlineMode === 'web'}
                onClick={() => setHeadlineMode('web')}
              >
                网页标题
              </button>
            </div>
            <button
              type="button"
              className="masthead-share-btn"
              onClick={() => setSharePayload(buildSiteSharePayload())}
              aria-label="生成全集分享卡片"
            >
              <Share2 size={13} />
              <span>分享</span>
            </button>
          </div>
        </div>
        <div className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-fill" style={{ transform: `scaleX(${scrollProgress})` }} />
        </div>
      </header>

      <main id="top">
        <section className="hero-spread">
          <div className="container">
            <div className="hero-grid">
              <h1 className="hero-title">
                何伟《纽约客》
                <br />
                二十七年全集
                <span className="hero-title-en">
                  Peter Hessler in The New Yorker, 2000–2026
                </span>
              </h1>
              <div className={`hero-vignette-frame ${heroImgLoaded ? 'is-loaded' : ''}`}>
                <img
                  src="/assets/hero-vignette.webp"
                  alt="钢笔、田野笔记簿、罗盘与折叠报纸手绘插画"
                  className={`hero-vignette-img ${heroImgLoaded ? 'is-loaded' : ''}`}
                  width={778}
                  height={473}
                  onLoad={() => setHeroImgLoaded(true)}
                />
              </div>
            </div>

            <ChronologySkyline
              allArticles={ALL_ARTICLES}
              filteredIds={filteredIds}
              selectedYear={selectedYear}
              headlineMode={headlineMode}
              onSelectYear={(y) => {
                setSelectedYear(y);
                if (activeTab === 'atlas') setActiveTab('ledger');
              }}
              onOpenArticle={openArticle}
            />
          </div>
        </section>

        {activeTab === 'atlas' ? (
          <BooksAtlasDarkroom allArticles={ALL_ARTICLES} onOpenArticle={openArticle} />
        ) : (
          <>
            <section className="filter-rail" aria-label="筛选">
              <div className="container filter-row">
                <div className="search-box">
                  <Search size={15} className="search-icon" />
                  <input
                    ref={searchRef}
                    type="search"
                    className="search-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="搜索标题、期号、译者、书名"
                    aria-label="搜索文章"
                  />
                  {query && (
                    <button
                      type="button"
                      className="search-clear"
                      onClick={() => setQuery('')}
                      aria-label="清空"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <select
                  className="filter-select"
                  value={eraFilter}
                  onChange={(e) => {
                    setEraFilter(e.target.value as EraId | 'all' | 'recent10');
                    setSelectedYear(null);
                  }}
                  aria-label="按时期筛选"
                >
                  <option value="all">全部时期 (2000–2026)</option>
                  <option value="recent10">近十年 (2017–2026)</option>
                  {ERA_ORDER.map((eid) => (
                    <option key={eid} value={eid}>
                      {ERAS[eid].label}（{ERAS[eid].span}）
                    </option>
                  ))}
                </select>

                <div className="segmented-group" role="group" aria-label="出版形态">
                  <button
                    type="button"
                    className="seg-btn"
                    aria-pressed={formatFilter === 'all'}
                    onClick={() => setFormatFilter('all')}
                  >
                    全部
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    aria-pressed={formatFilter === 'magazine'}
                    onClick={() => setFormatFilter('magazine')}
                  >
                    纸刊
                  </button>
                  <button
                    type="button"
                    className="seg-btn"
                    aria-pressed={formatFilter === 'web'}
                    onClick={() => setFormatFilter('web')}
                  >
                    网刊
                  </button>
                </div>

                <button
                  type="button"
                  className="seg-btn"
                  style={{
                    border: '1px solid var(--rule-hairline)',
                    background: onlyTranslated ? 'var(--ink-primary)' : 'var(--bg-rag-elevated)',
                    color: onlyTranslated ? 'var(--bg-rag)' : 'var(--ink-secondary)',
                    borderRadius: '4px',
                    height: '36px',
                    paddingInline: 'var(--s-3)',
                  }}
                  aria-pressed={onlyTranslated}
                  onClick={() => setOnlyTranslated((v) => !v)}
                >
                  仅看有中译
                </button>

                <div className="filter-count">
                  <span className="tabular">{String(filteredArticles.length).padStart(2, '\u00A0')} / 89 篇</span>
                  <button
                    type="button"
                    className={`reset-link-btn ${!hasActiveFilters ? 'is-hidden' : ''}`}
                    onClick={resetAllFilters}
                    tabIndex={hasActiveFilters ? 0 : -1}
                    aria-hidden={!hasActiveFilters}
                  >
                    清除
                  </button>
                </div>
              </div>
            </section>

            <section className="ledger-section">
              <div className="container">
                {activeTab === 'ledger' ? (
                  <BroadsheetLedger
                    articles={filteredArticles}
                    headlineMode={headlineMode}
                    sortOrder={sortOrder}
                    onToggleSortOrder={() => setSortOrder((o) => (o === 'desc' ? 'asc' : 'desc'))}
                    onOpenArticle={openArticle}
                  />
                ) : (
                  <IssueMatrix
                    articles={filteredArticles}
                    headlineMode={headlineMode}
                    onOpenArticle={openArticle}
                  />
                )}
              </div>
            </section>

            <BooksAtlasDarkroom allArticles={ALL_ARTICLES} onOpenArticle={openArticle} />
          </>
        )}
      </main>

      <footer className="archive-footer">
        <div className="container archive-footer-inner">
          <div>
            <a
              href="https://www.newyorker.com/contributors/peter-hessler"
              target="_blank"
              rel="noopener noreferrer"
            >
              newyorker.com/contributors/peter-hessler
            </a>
            {' · '}
            <a href="https://www.peterhessler.net/" target="_blank" rel="noopener noreferrer">
              peterhessler.net
            </a>
          </div>
          <div className="archive-footer-meta">
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            {' · '}
            <span className="tabular archive-footer-version">{APP_VERSION_TAG}</span>
          </div>
        </div>
      </footer>

      <DossierDrawer
        article={activeArticle}
        hasPrev={activeIndex > 0}
        hasNext={activeIndex >= 0 && activeIndex < filteredArticles.length - 1}
        onPrev={() => activeIndex > 0 && openArticle(filteredArticles[activeIndex - 1])}
        onNext={() =>
          activeIndex >= 0 &&
          activeIndex < filteredArticles.length - 1 &&
          openArticle(filteredArticles[activeIndex + 1])
        }
        onShare={(art) => setSharePayload(buildArticleSharePayload(art))}
        onClose={closeArticle}
      />

      <ShareCardModal payload={sharePayload} onClose={() => setSharePayload(null)} />
    </div>
  );
}
export default App;
