import { useCallback, useEffect, useRef, useState } from 'react';
import { Heart, Mail, MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '../data/siteContent';
import { useStore } from '../hooks/useStore';
import { InlineHeaderSearch } from './InlineHeaderSearch';

interface HeaderProps {
  currentPath: string;
  onNavigate: (to: string) => void;
}

interface IndicatorState {
  left: number;
  width: number;
  visible: boolean;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const { totalPacks, wishlist, cartBumpKey, setCartOpen, setWishlistOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrolledRef = useRef(false);

  // Shared GPU-composited floating hover underline tracking nav buttons
  const navRef = useRef<HTMLElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<IndicatorState>({
    left: 0,
    width: 0,
    visible: false,
  });

  const isNavActive = useCallback(
    (path: string) => {
      if (path === '/') return currentPath === '/';
      return currentPath === path || currentPath.startsWith(`${path}/`);
    },
    [currentPath]
  );

  const moveIndicatorToEl = useCallback((el: HTMLButtonElement | null) => {
    const navEl = navRef.current;
    if (!el || !navEl) return;
    const navRect = navEl.getBoundingClientRect();
    const btnRect = el.getBoundingClientRect();
    // Subtle inset so the floating line feels light & refined beneath the label
    const inset = 12;
    const width = Math.max(20, btnRect.width - inset * 2);
    const left = btnRect.left - navRect.left + inset;
    setIndicator({ left, width, visible: true });
  }, []);

  const hideIndicator = useCallback(() => {
    setIndicator((prev) => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, y / max) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      const nextScrolled = y > 12;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    };
    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      hideIndicator();
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [hideIndicator]);

  const handleGo = (to: string) => {
    setMobileOpen(false);
    hideIndicator();
    onNavigate(to);
  };

  return (
    <>
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left pointer-events-none"
        style={{
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, #143628 0%, #c9933b 100%)',
        }}
      />

      {/* Slim Utility Bar — cleanly adapts on small phones */}
      <div className="bg-forest-900 text-stone-200 text-[11px] sm:text-xs border-b border-forest-800 no-print">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href={SITE.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-harvest-400 shrink-0" />
              <span className="truncate">{SITE.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-stone-300 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-harvest-400 shrink-0" />
              <span>{SITE.addressShort}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline text-harvest-300 font-semibold">{SITE.tagline}</span>
            <a
              href={SITE.phonePrimaryHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-harvest-300 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-harvest-400 shrink-0" />
              <span>{SITE.phonePrimaryDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-stone-200/90 transition-[background-color,box-shadow] duration-300 no-print ${
          searchExpanded ? 'bg-white' : 'bg-white/95 backdrop-blur-sm'
        } ${scrolled ? 'shadow-md' : 'shadow-none'}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo gracefully stays clear on desktop; steps aside on mobile when search opens */}
          <button
            type="button"
            data-brand-logo="true"
            onClick={() => handleGo('/')}
            className={`min-w-0 flex items-center shrink-0 rounded-xl focus-visible:outline-offset-4 transition-[opacity,transform] duration-200 active:scale-[0.98] ${
              searchExpanded ? 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto' : 'opacity-100'
            }`}
            aria-label={`${SITE.brandName} Home`}
          >
            <img
              src={SITE.logoSrc}
              alt={`${SITE.brandName} Logo`}
              width={350}
              height={100}
              className="h-9 sm:h-11 lg:h-12 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation with smooth shared floating hover underline */}
          <nav
            ref={navRef}
            data-desktop-nav="true"
            onMouseLeave={hideIndicator}
            className="relative hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
            style={{
              transform: 'translate3d(calc(-1 * var(--gs-nav-shift, 0px)), 0, 0)',
              transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.path);
              return (
                <button
                  key={link.path}
                  data-nav-contact={link.path === '/contact' ? 'true' : undefined}
                  ref={(el) => {
                    btnRefs.current[link.path] = el;
                  }}
                  type="button"
                  onClick={() => handleGo(link.path)}
                  onMouseEnter={() => moveIndicatorToEl(btnRefs.current[link.path])}
                  onFocus={() => moveIndicatorToEl(btnRefs.current[link.path])}
                  onBlur={hideIndicator}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-[color,background-color,transform] duration-200 active:scale-95 ${
                    active
                      ? 'text-forest-900 bg-forest-50/90'
                      : 'text-stone-600 hover:text-forest-900'
                  }`}
                >
                  {link.label}
                  {/* Crisp persistent active indicator */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-forest-800/35"
                    />
                  )}
                </button>
              );
            })}

            {/* Gliding floating line that follows cursor and retracts smoothly on leave */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-0 h-[2.5px] rounded-full origin-center"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0) scaleX(${
                  indicator.visible ? 1 : 0.25
                })`,
                opacity: indicator.visible ? 1 : 0,
                background: 'linear-gradient(90deg, #143628 0%, #c9933b 50%, #143628 100%)',
                transition:
                  'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease',
              }}
            />
          </nav>

          {/* Right Controls — cleanly sized for 360px+ mobile */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <InlineHeaderSearch onNavigate={handleGo} onOpenChange={setSearchExpanded} />

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open saved seeds"
              className="relative w-10 h-10 rounded-full border border-stone-200 text-stone-600 hover:text-forest-800 hover:bg-forest-50 flex items-center justify-center transition-[color,background-color,transform] active:scale-95 shrink-0"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-harvest-500 text-forest-900 text-[10px] font-extrabold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open inquiry cart"
              className="btn-shine inline-flex items-center justify-center gap-1.5 sm:gap-2 h-10 px-2.5 sm:px-3.5 rounded-full sm:rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs sm:text-sm font-semibold transition-[background-color,transform] active:scale-[0.97] shadow-sm shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-harvest-400 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              <span
                key={cartBumpKey}
                className={`${cartBumpKey > 0 ? 'cart-bump' : ''} min-w-[18px] sm:min-w-[20px] h-[18px] sm:h-5 px-1 rounded-full bg-harvest-500 text-forest-900 text-[11px] sm:text-xs font-extrabold flex items-center justify-center`}
              >
                {totalPacks}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-full border border-stone-200 text-ink hover:bg-stone-100 flex items-center justify-center transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Crisp Mobile Drawer Menu */}
        {mobileOpen && (
          <nav
            className="lg:hidden tab-panel-in border-t border-stone-200 bg-white px-4 py-3 space-y-1 shadow-xl"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.path);
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleGo(link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    active ? 'bg-forest-50 text-forest-900' : 'text-ink hover:bg-stone-100'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-harvest-500" />}
                </button>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
