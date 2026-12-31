import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GalleryPhoto } from '../data/gallery';
import { NAV_LINKS } from '../data/siteContent';
import type { UnifiedProduct } from '../data/unifiedProducts';
import { useStore } from '../hooks/useStore';

interface InlineHeaderSearchProps {
  onNavigate: (to: string) => void;
  onOpenChange?: (open: boolean) => void;
}

interface SearchRow {
  kind: 'recent' | 'product' | 'gallery' | 'page' | 'query';
  text: string;
  subtitle?: string;
  actionQuery?: string;
  to?: string;
  lightboxIdx?: number;
}

const STORAGE_KEY = 'bh_gs_recent_searches';

const DEFAULT_TRENDING = [
  'Volkar 771 Mustard',
  'Ajuba 771 Bajra',
  'Wheat S 521',
  'Aalok Barley',
  'Vijay Gram',
  'BH Gold Fenugreek',
];

const ALL_SUGGESTIONS: string[] = [
  ...DEFAULT_TRENDING,
  'Volkar 711 Mustard',
  'Volkar 721 Mustard',
  'Ajuba 711 Bajra',
  'Ajuba 721 Bajra',
  'Green Pea BH-Pencil',
  'Tomato',
  'Chilly',
  'Coriander Ayustra',
  'Forage Products',
  'Mustard Seeds',
  'Hybrid Bajra',
];

function loadRecent(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string').slice(0, 5);
  } catch {
    // ignore storage errors
  }
  return ['Volkar 771 Mustard', 'Ajuba 771 Bajra'];
}

function easeOutSoft(x: number): number {
  const c1 = 0.85;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function easeInOut(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function renderHighlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return <span>{text}</span>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return <span className="gs-hl-rest">{text}</span>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="gs-hl-typed">{text.slice(idx, idx + q.length)}</span>
      <span className="gs-hl-rest">{text.slice(idx + q.length)}</span>
    </>
  );
}

export function InlineHeaderSearch({ onNavigate, onOpenChange }: InlineHeaderSearchProps) {
  const { setLightboxIndex } = useStore();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const pulseRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<SVGSVGElement | null>(null);
  const inputWrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const waveRef = useRef<HTMLSpanElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isOpenRef = useRef(false);
  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const metricsRef = useRef({
    collapsedSize: 40,
    openWidth: 200,
    rightShift: 0,
    navShift: 0,
    totalRotationDeg: -360,
  });
  const typeTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [hasDd, setHasDd] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isPulse, setIsPulse] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(-1);
  const [recent, setRecent] = useState<string[]>(() => loadRecent());
  const [ddMaxHeight, setDdMaxHeight] = useState<number | null>(null);
  const [searchIndex, setSearchIndex] = useState<{
    products: ReadonlyArray<UnifiedProduct>;
    photos: ReadonlyArray<GalleryPhoto>;
  } | null>(null);
  const loadingIndexRef = useRef(false);

  const ensureSearchIndex = useCallback(() => {
    if (searchIndex || loadingIndexRef.current) return;
    loadingIndexRef.current = true;
    Promise.all([import('../data/unifiedProducts'), import('../data/gallery')])
      .then(([prodMod, galMod]) => {
        setSearchIndex({
          products: prodMod.UNIFIED_PRODUCTS,
          photos: galMod.GALLERY_PHOTOS,
        });
      })
      .catch(() => {
        loadingIndexRef.current = false;
      });
  }, [searchIndex]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
    } catch {
      // ignore
    }
  }, [recent]);

  const ghostRest = useMemo(() => {
    if (!query.trim()) return '';
    const q = query.toLowerCase();
    const pool = [
      ...recent,
      ...(searchIndex ? searchIndex.products.map((p) => p.name) : []),
      ...ALL_SUGGESTIONS,
    ];
    const match = pool.find((s) => s.toLowerCase().startsWith(q) && s.length > query.length);
    return match ? match.slice(query.length) : '';
  }, [query, recent, searchIndex]);

  const { matchedRecent, suggestionRows, flatRows } = useMemo(() => {
    const ql = query.trim().toLowerCase();
    const products = searchIndex?.products ?? [];
    const photos = searchIndex?.photos ?? [];
    const rec: SearchRow[] = (ql ? recent.filter((r) => r.toLowerCase().includes(ql)).slice(0, 3) : recent.slice(0, 4)).map(
      (text) => ({
        kind: 'recent',
        text,
        actionQuery: text,
      })
    );

    const suggs: SearchRow[] = [];
    const seen = new Set(rec.map((r) => r.text.toLowerCase()));

    if (ql) {
      for (const p of products) {
        const hay = [
          p.name,
          p.crop,
          p.localName,
          p.divisionLabel,
          p.season,
          ...p.varieties,
          ...p.highlights,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(ql) && !seen.has(p.name.toLowerCase())) {
          suggs.push({
            kind: 'product',
            text: p.name,
            subtitle: `${p.divisionLabel} • ${p.localName}`,
            to: `/products/${p.id}`,
          });
          seen.add(p.name.toLowerCase());
        }
        if (suggs.length >= 6) break;
      }

      if (suggs.length < 7) {
        photos.forEach((photo, idx) => {
          if (suggs.length >= 7) return;
          if (`${photo.title} ${photo.category}`.toLowerCase().includes(ql) && !seen.has(photo.title.toLowerCase())) {
            suggs.push({
              kind: 'gallery',
              text: photo.title,
              subtitle: `Gallery • ${photo.category}`,
              to: '/gallery',
              lightboxIdx: idx,
            });
            seen.add(photo.title.toLowerCase());
          }
        });
      }

      for (const link of NAV_LINKS) {
        if (link.label.toLowerCase().includes(ql) && !seen.has(link.label.toLowerCase())) {
          suggs.push({
            kind: 'page',
            text: link.label,
            subtitle: 'Open Page',
            to: link.path,
          });
          seen.add(link.label.toLowerCase());
        }
      }

      if (suggs.length === 0) {
        suggs.push({
          kind: 'query',
          text: query.trim(),
          subtitle: 'Search all Products',
          actionQuery: query.trim(),
        });
      }
    } else {
      for (const text of DEFAULT_TRENDING) {
        if (seen.has(text.toLowerCase())) continue;
        const matchedProd = products.find((p) =>
          text.toLowerCase().includes(p.name.toLowerCase())
        );
        suggs.push({
          kind: matchedProd ? 'product' : 'query',
          text,
          subtitle: matchedProd ? matchedProd.divisionLabel : undefined,
          to: matchedProd ? `/products/${matchedProd.id}` : undefined,
          actionQuery: text,
        });
        seen.add(text.toLowerCase());
        if (suggs.length >= 4) break;
      }
    }

    return {
      matchedRecent: rec,
      suggestionRows: suggs,
      flatRows: [...rec, ...suggs],
    };
  }, [query, recent, searchIndex]);

  const measureSpace = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const hostNav = (root.closest('header, nav') as HTMLElement | null) || document.body;
    const rootRect = root.getBoundingClientRect();
    const navRect = hostNav.getBoundingClientRect();
    const navStyle = window.getComputedStyle(hostNav);
    const padL = parseFloat(navStyle.paddingLeft) || 12;
    const padR = parseFloat(navStyle.paddingRight) || 12;

    const collapsedSize = Math.round(rootRect.width) || 40;
    const safeMargin = window.innerWidth < 640 ? Math.max(10, Math.round(padL)) : 10;
    const safeLeft = Math.max(safeMargin, navRect.left + padL);
    const safeRight = Math.min(window.innerWidth - safeMargin, navRect.right - padR);
    const maxSpan = Math.max(220, Math.floor(safeRight - safeLeft));
    const roomRight = Math.max(0, Math.floor(safeRight - rootRect.right));

    // Dynamically cap dropdown height to visible viewport above Android soft keyboard
    const vv = window.visualViewport;
    const visibleBottom = vv ? vv.height + vv.offsetTop : window.innerHeight;
    const frameBottom = rootRect.top + collapsedSize + 14;
    setDdMaxHeight(Math.max(140, Math.min(390, Math.floor(visibleBottom - frameBottom))));

    const currentShift = parseFloat(hostNav.style.getPropertyValue('--gs-nav-shift')) || 0;
    hostNav.style.setProperty('--gs-nav-shift', '0px');

    const contactEl = hostNav.querySelector<HTMLElement>('[data-nav-contact="true"]');
    const desktopNav = hostNav.querySelector<HTMLElement>('[data-desktop-nav="true"]');
    const logoEl = hostNav.querySelector<HTMLElement>('[data-brand-logo="true"]');

    let openWidth: number;
    let rightShift = 0;
    let navShift = 0;

    if (window.innerWidth >= 1024 && contactEl && contactEl.getBoundingClientRect().width > 0) {
      // Slide the nav gently toward the logo (never into it) to open a clean gap
      // between "Contact Us" and the search trigger; search expands only into that gap.
      const freeBeforeNav =
        desktopNav && logoEl
          ? Math.floor(
              desktopNav.getBoundingClientRect().left +
                currentShift -
                logoEl.getBoundingClientRect().right
            )
          : 0;
      navShift = Math.max(0, Math.min(140, freeBeforeNav - 10));
      const contactRight = contactEl.getBoundingClientRect().right + currentShift - navShift;
      const spaceBeforeContact = Math.floor(rootRect.right - contactRight - 10);
      openWidth = Math.max(0, Math.min(220, spaceBeforeContact));
      hostNav.style.setProperty('--gs-nav-shift', `${navShift}px`);
    } else if (window.innerWidth < 640) {
      rightShift = -roomRight;
      openWidth = maxSpan;
    } else {
      rightShift = -roomRight;
      openWidth = Math.min(260, maxSpan);
    }

    const fullTurns = Math.max(1, Math.round((openWidth - collapsedSize) / (Math.PI * collapsedSize)));
    metricsRef.current = {
      collapsedSize,
      openWidth,
      rightShift,
      navShift,
      totalRotationDeg: -360 * fullTurns,
    };
  }, []);

  const renderFrame = useCallback((t: number, opening: boolean) => {
    const frame = frameRef.current;
    const icon = iconRef.current;
    const trigger = triggerRef.current;
    const inputWrap = inputWrapRef.current;
    const actions = actionsRef.current;
    const dropdown = dropdownRef.current;
    if (!frame || !icon || !trigger || !inputWrap || !actions || !dropdown) return;

    const { collapsedSize, openWidth, rightShift, totalRotationDeg } = metricsRef.current;
    const eased = opening ? easeOutSoft(t) : easeInOut(t);
    const clamped = Math.max(0, Math.min(1.02, eased));
    const w = collapsedSize + (openWidth - collapsedSize) * clamped;
    const r = rightShift * Math.min(1, t);

    frame.style.width = `${Math.max(collapsedSize, w).toFixed(1)}px`;
    frame.style.right = `${r.toFixed(1)}px`;
    dropdown.style.width = `${openWidth}px`;
    dropdown.style.right = `${rightShift}px`;

    const deg = t === 0 ? 0 : t === 1 ? totalRotationDeg : totalRotationDeg * clamped;
    icon.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    trigger.style.color = t > 0.12 ? 'var(--gs-accent-bright)' : '';

    const fade = Math.max(0, Math.min(1, (t - 0.25) / 0.55));
    inputWrap.style.opacity = fade.toFixed(3);
    inputWrap.style.transform = `translateX(${((1 - fade) * 10).toFixed(1)}px)`;
    actions.style.opacity = fade.toFixed(3);

    setHasDd(isOpenRef.current && t >= 0.78);
  }, []);

  const animateTo = useCallback(
    (target: 0 | 1) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      const opening = target === 1;
      rootRef.current?.classList.add('is-animating');
      lastTimeRef.current = performance.now();
      const speedScale = Math.max(0.85, Math.min(1.12, metricsRef.current.openWidth / 420));
      const duration = Math.round((opening ? 520 : 410) * speedScale);

      const step = (now: number) => {
        const dt = Math.min(32, Math.max(0, now - lastTimeRef.current));
        lastTimeRef.current = now;
        progressRef.current = opening
          ? Math.min(1, progressRef.current + dt / duration)
          : Math.max(0, progressRef.current - dt / duration);

        renderFrame(progressRef.current, opening);

        if ((opening && progressRef.current < 1) || (!opening && progressRef.current > 0)) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          rootRef.current?.classList.remove('is-animating');
          renderFrame(target, opening);
          if (opening) inputRef.current?.focus();
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [renderFrame]
  );

  const popPulse = useCallback(() => {
    const el = pulseRef.current;
    if (!el) return;
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }, []);

  const triggerTypeEffect = useCallback(() => {
    const wave = waveRef.current;
    if (wave) {
      wave.classList.remove('sweep');
      void wave.offsetWidth;
      wave.classList.add('sweep');
    }
    setIsTyping(true);
    setIsPulse(true);
    if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    if (typeTimerRef.current) window.clearTimeout(typeTimerRef.current);
    pulseTimerRef.current = window.setTimeout(() => setIsPulse(false), 240);
    typeTimerRef.current = window.setTimeout(() => setIsTyping(false), 580);
  }, []);

  const openSearch = useCallback(() => {
    ensureSearchIndex();
    if (isOpenRef.current) {
      inputRef.current?.focus();
      return;
    }
    isOpenRef.current = true;
    measureSpace();
    popPulse();
    setIsOpen(true);
    onOpenChange?.(true);
    setActiveIdx(-1);
    animateTo(1);
  }, [ensureSearchIndex, measureSpace, popPulse, onOpenChange, animateTo]);

  const closeSearch = useCallback(() => {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    (rootRef.current?.closest('header, nav') as HTMLElement | null)?.style.setProperty(
      '--gs-nav-shift',
      '0px'
    );
    popPulse();
    setIsOpen(false);
    setHasDd(false);
    setIsTyping(false);
    setIsPulse(false);
    onOpenChange?.(false);
    inputRef.current?.blur();
    setActiveIdx(-1);
    animateTo(0);
  }, [popPulse, onOpenChange, animateTo]);

  const commitQuery = useCallback(
    (rawQuery: string, row?: SearchRow) => {
      const q = (row?.text || rawQuery).trim();
      if (!q) return;
      setRecent((prev) => [q, ...prev.filter((r) => r.toLowerCase() !== q.toLowerCase())].slice(0, 5));
      setQuery(q);

      if (row?.to) {
        onNavigate(row.to);
        if (row.lightboxIdx !== undefined) {
          const idx = row.lightboxIdx;
          window.setTimeout(() => setLightboxIndex(idx), 60);
        }
      } else {
        onNavigate(`/products?q=${encodeURIComponent(q)}`);
      }
      closeSearch();
    },
    [onNavigate, setLightboxIndex, closeSearch]
  );

  useEffect(() => {
    const onPointerDown = (e: MouseEvent | PointerEvent) => {
      if (isOpenRef.current && rootRef.current && !rootRef.current.contains(e.target as Node)) {
        closeSearch();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [closeSearch]);

  useEffect(() => {
    const root = rootRef.current;
    const hostNav = (root?.closest('header, nav') as HTMLElement | null) || null;
    let queued = false;
    const onResize = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (isOpenRef.current || progressRef.current > 0) {
          measureSpace();
          renderFrame(progressRef.current, isOpenRef.current);
        }
      });
    };
    let ro: ResizeObserver | null = null;
    if (hostNav && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(hostNav);
    }
    window.addEventListener('resize', onResize, { passive: true });
    window.visualViewport?.addEventListener('resize', onResize, { passive: true });
    window.visualViewport?.addEventListener('scroll', onResize, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('scroll', onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      if (typeTimerRef.current) window.clearTimeout(typeTimerRef.current);
    };
  }, [measureSpace, renderFrame]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSearch();
    } else if (e.key === 'ArrowDown' && flatRows.length > 0) {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % flatRows.length);
    } else if (e.key === 'ArrowUp' && flatRows.length > 0) {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + flatRows.length) % flatRows.length);
    } else if (
      (e.key === 'Tab' ||
        (e.key === 'ArrowRight' && e.currentTarget.selectionStart === query.length)) &&
      ghostRest
    ) {
      e.preventDefault();
      setQuery((prev) => prev + ghostRest);
      triggerTypeEffect();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx >= 0 && flatRows[activeIdx]) {
        commitQuery(flatRows[activeIdx].text, flatRows[activeIdx]);
      } else {
        commitQuery(query);
      }
    }
  };

  return (
    <>
      <div
        ref={rootRef}
        className={`gs-search ${isOpen ? 'is-open' : ''} ${hasDd ? 'has-dd' : ''} ${
          isTyping ? 'is-typing' : ''
        } ${isPulse ? 'is-pulse' : ''}`}
        role="search"
      >
        <div ref={frameRef} className="gs-frame">
          <div className="gs-bar">
            <button
              ref={triggerRef}
              type="button"
              className="gs-icon-btn"
              aria-label={isOpen ? 'Submit search' : 'Open search'}
              aria-expanded={isOpen}
              onClick={(e) => {
                e.stopPropagation();
                if (!isOpenRef.current) openSearch();
                else if (query.trim()) commitQuery(query);
                else inputRef.current?.focus();
              }}
            >
              <span ref={pulseRef} className="gs-pulse" />
              <svg
                ref={iconRef}
                className="gs-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="10.5" cy="10.5" r="5.5" />
                <line x1="14.6" y1="14.6" x2="19" y2="19" />
              </svg>
            </button>

            <div ref={inputWrapRef} className="gs-input-wrap">
              <div className="gs-ghost" aria-hidden="true">
                <span className="gs-ghost-typed">{query}</span>
                <span className="gs-ghost-rest">{ghostRest}</span>
              </div>
              <input
                ref={inputRef}
                type="text"
                className="gs-input"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(-1);
                  triggerTypeEffect();
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search seeds, varieties..."
                autoComplete="off"
                spellCheck={false}
                tabIndex={isOpen ? 0 : -1}
                aria-label="Search seeds, varieties, and gallery"
              />
            </div>

            <div ref={actionsRef} className="gs-actions">
              <button
                type="button"
                className={`gs-tab-btn ${ghostRest ? 'show' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!ghostRest) return;
                  setQuery((prev) => prev + ghostRest);
                  triggerTypeEffect();
                  inputRef.current?.focus();
                }}
                title="Complete"
              >
                Tab
              </button>
              <button
                type="button"
                className={`gs-clear-btn ${query.length > 0 || isOpen ? 'show' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (query.length > 0) {
                    setQuery('');
                    setActiveIdx(-1);
                    inputRef.current?.focus();
                  } else {
                    closeSearch();
                  }
                }}
                aria-label={query.length > 0 ? 'Clear search' : 'Close search'}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <span ref={waveRef} className="gs-wave" />
          </div>
        </div>

        <div ref={dropdownRef} className="gs-dropdown" role="listbox" aria-label="Search suggestions">
          <div
            className="gs-dd-inner"
            style={ddMaxHeight ? { maxHeight: `${ddMaxHeight}px` } : undefined}
          >
            <div className="gs-dd-divider" />

            {matchedRecent.length > 0 && (
              <div className="gs-group">
                <div className="gs-group-head">
                  <span>Recent searches</span>
                  <button
                    type="button"
                    className="gs-clear-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      setRecent([]);
                      setActiveIdx(-1);
                      inputRef.current?.focus();
                    }}
                  >
                    Clear all
                  </button>
                </div>
                <ul className="gs-list">
                  {matchedRecent.map((row, i) => (
                    <li
                      key={`rec-${row.text}`}
                      className={`gs-row recent ${i === activeIdx ? 'active' : ''}`}
                      role="option"
                      aria-selected={i === activeIdx}
                      onMouseEnter={() => setActiveIdx(i)}
                      onClick={(e) => {
                        e.stopPropagation();
                        commitQuery(row.text, row);
                      }}
                    >
                      <span className="gs-row-icon">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <polyline points="12 7 12 12 15.5 14" />
                        </svg>
                      </span>
                      <span className="gs-row-text">{renderHighlight(row.text, query)}</span>
                      <button
                        type="button"
                        className="gs-row-btn"
                        aria-label={`Remove ${row.text}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setRecent((prev) => prev.filter((item) => item !== row.text));
                          inputRef.current?.focus();
                        }}
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.2}
                          strokeLinecap="round"
                        >
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {suggestionRows.length > 0 && (
              <div className="gs-group">
                <div className="gs-group-head">
                  <span>{query.trim() ? 'Matching results' : 'Popular seeds'}</span>
                </div>
                <ul className="gs-list">
                  {suggestionRows.map((row, sIdx) => {
                    const globalIdx = matchedRecent.length + sIdx;
                    return (
                      <li
                        key={`${row.kind}-${row.text}`}
                        className={`gs-row ${globalIdx === activeIdx ? 'active' : ''}`}
                        role="option"
                        aria-selected={globalIdx === activeIdx}
                        onMouseEnter={() => setActiveIdx(globalIdx)}
                        onClick={(e) => {
                          e.stopPropagation();
                          commitQuery(row.text, row);
                        }}
                      >
                        <span className="gs-row-icon">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.1}
                            strokeLinecap="round"
                          >
                            <circle cx="10.5" cy="10.5" r="6" />
                            <line x1="15.2" y1="15.2" x2="20" y2="20" />
                          </svg>
                        </span>
                        <span className="gs-row-text">
                          {renderHighlight(row.text, query)}
                          {row.subtitle && (
                            <span className="gs-row-sub"> • {row.subtitle}</span>
                          )}
                        </span>
                        <button
                          type="button"
                          className="gs-row-btn"
                          aria-label={`Fill ${row.text}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuery(row.text);
                            setActiveIdx(-1);
                            triggerTypeEffect();
                            inputRef.current?.focus();
                          }}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.1}
                            strokeLinecap="round"
                          >
                            <line x1="17" y1="17" x2="7" y2="7" />
                            <polyline points="7 16 7 7 16 7" />
                          </svg>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
