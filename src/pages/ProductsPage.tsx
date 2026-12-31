import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Eye,
  Heart,
  LayoutGrid,
  List,
  Minus,
  Plus,
  RotateCcw,
  Scale,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  PRODUCT_DIVISION_TABS,
  PRODUCT_SEASONS,
  TOTAL_UNIFIED_VARIETIES,
  UNIFIED_PRODUCTS,
  findUnifiedProduct,
  type UnifiedDivision,
} from '../data/unifiedProducts';
import { useStore } from '../hooks/useStore';

interface ProductsPageProps {
  initialCategory?: string;
  initialQuery?: string;
  onNavigate: (to: string) => void;
}

const PAGE_SIZE = 12;

function resolveTab(raw: string): 'all' | UnifiedDivision {
  if (raw === 'mustard') return 'research';
  if (raw === 'wheat') return 'research';
  if (raw === 'bajra') return 'hybrid';
  if (
    raw === 'official' ||
    raw === 'research' ||
    raw === 'hybrid' ||
    raw === 'veg' ||
    raw === 'certified' ||
    raw === 'forage'
  ) {
    return raw;
  }
  return 'all';
}

export function ProductsPage({
  initialCategory = 'all',
  initialQuery = '',
  onNavigate,
}: ProductsPageProps) {
  const {
    wishlist,
    compare,
    recent,
    getProductCartQty,
    addToCart,
    updateProductQuickQty,
    toggleWishlist,
    toggleCompare,
    setQuickViewId,
  } = useStore();

  const [division, setDivision] = useState<'all' | UnifiedDivision>(() => resolveTab(initialCategory));
  const [season, setSeason] = useState<string>('all');
  const [search, setSearch] = useState(
    initialCategory === 'mustard' || initialCategory === 'wheat' || initialCategory === 'bajra'
      ? initialCategory
      : initialQuery
  );
  const [sort, setSort] = useState<'featured' | 'az' | 'za' | 'varieties'>('featured');
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount =
    (division !== 'all' ? 1 : 0) + (season !== 'all' ? 1 : 0) + (search.trim() ? 1 : 0);

  useEffect(() => {
    setDivision(resolveTab(initialCategory));
    if (initialCategory === 'mustard' || initialCategory === 'wheat' || initialCategory === 'bajra') {
      setSearch(initialCategory);
    } else if (initialQuery !== undefined) {
      setSearch(initialQuery);
    }
    setVisibleCount(PAGE_SIZE);
  }, [initialCategory, initialQuery]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = UNIFIED_PRODUCTS.filter((p) => {
      if (division === 'official' && !p.isOfficial) return false;
      if (division !== 'all' && division !== 'official' && p.division !== division) return false;
      if (season !== 'all' && p.season !== season) return false;
      if (!q) return true;
      return [
        p.name,
        p.crop,
        p.localName,
        p.divisionLabel,
        p.season,
        p.grade,
        ...p.varieties,
        ...p.highlights,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (sort === 'featured') {
      return [...list].sort(
        (a, b) =>
          (b.isOfficial ? 1 : 0) - (a.isOfficial ? 1 : 0) ||
          (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
          a.name.localeCompare(b.name)
      );
    }
    if (sort === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return [...list].sort((a, b) => b.varieties.length - a.varieties.length);
  }, [division, season, search, sort]);

  const totalShownVars = useMemo(
    () => filtered.reduce((sum, item) => sum + item.varieties.length, 0),
    [filtered]
  );

  const visibleSlice = filtered.slice(0, visibleCount);

  const recentProducts = useMemo(
    () =>
      recent
        .map((id) => findUnifiedProduct(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [recent]
  );

  const resetFilters = () => {
    setDivision('all');
    setSeason('all');
    setSearch('');
    setSort('featured');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12 space-y-5 sm:space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stone-200">
        <div>
          <div className="text-[11px] sm:text-xs text-stone-500 flex items-center gap-1.5 mb-1.5 sm:mb-2">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-forest-800">
              Home
            </button>
            <span>/</span>
            <span className="text-ink font-semibold">Products</span>
          </div>
          <h1 className="fluid-page-title font-display font-extrabold text-ink">
            Seed Products Catalog
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 sm:mt-1.5 max-w-2xl">
            Browse all <strong>{UNIFIED_PRODUCTS.length} crops</strong> (
            <strong>{TOTAL_UNIFIED_VARIETIES} varieties</strong>) including the 7 official
            flagship packs, with cleaned morphological specs inside every product page.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white p-1 border border-stone-200 self-start md:self-auto shadow-sm">
          <button
            type="button"
            onClick={() => setView('grid')}
            aria-pressed={view === 'grid'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              view === 'grid' ? 'bg-forest-800 text-white' : 'text-stone-600 hover:text-ink'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setView('table')}
            aria-pressed={view === 'table'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              view === 'table' ? 'bg-forest-800 text-white' : 'text-stone-600 hover:text-ink'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Table</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Mobile Collapsible Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            aria-expanded={mobileFiltersOpen}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-stone-200 shadow-sm text-xs font-bold text-ink"
          >
            <SlidersHorizontal className="w-4 h-4 text-forest-800" />
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters'}</span>
            {activeFilterCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-harvest-500 text-forest-900 text-[10px] font-extrabold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-forest-800 hover:underline"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Sidebar Filters (always visible on desktop, collapsible on mobile) */}
        <aside
          className={`${
            mobileFiltersOpen ? 'block tab-panel-in' : 'hidden lg:block'
          } min-w-0 lg:col-span-3 space-y-5 linen-surface rounded-3xl border border-stone-200 p-5 shadow-sm lg:sticky lg:top-24`}
        >
          <div className="space-y-2">
            <label
              htmlFor="products-search"
              className="text-xs font-bold uppercase tracking-wider text-stone-500"
            >
              Search Products
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="products-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Crop, variety, Hindi name..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-stone-300 bg-white focus:border-forest-700 text-xs outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Seed Division
            </div>
            <div className="space-y-1.5">
              {PRODUCT_DIVISION_TABS.map((tab) => {
                const count =
                  tab.id === 'all'
                    ? UNIFIED_PRODUCTS.length
                    : tab.id === 'official'
                      ? UNIFIED_PRODUCTS.filter((p) => p.isOfficial).length
                      : UNIFIED_PRODUCTS.filter((p) => p.division === tab.id).length;
                const active = division === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setDivision(tab.id);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                      active
                        ? 'bg-forest-800 text-white'
                        : 'bg-white text-stone-700 border border-stone-200/80 hover:border-forest-600'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={active ? 'text-harvest-300' : 'text-stone-400'}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Sowing Season
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRODUCT_SEASONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSeason(s);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    season === s
                      ? 'bg-forest-800 text-white border-forest-800'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-forest-600'
                  }`}
                >
                  {s === 'all' ? 'All' : s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="w-full py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-600 hover:bg-stone-100 inline-flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </aside>

        {/* Main Products Grid / Table */}
        <div className="min-w-0 lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-stone-200 px-3 py-2 sm:px-4 sm:py-3 shadow-sm">
            <div className="text-xs font-semibold text-stone-600">
              Showing <strong className="text-ink">{filtered.length}</strong> crops (
              <strong className="text-forest-800">{totalShownVars}</strong> varieties)
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              aria-label="Sort products"
              className="px-3 py-1.5 rounded-xl border border-stone-300 bg-stonebg text-xs font-semibold text-ink outline-none"
            >
              <option value="featured">Featured &amp; Official First</option>
              <option value="az">Name (A–Z)</option>
              <option value="za">Name (Z–A)</option>
              <option value="varieties">Most Varieties</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 py-14 px-4 text-center space-y-3">
              <h2 className="font-display font-bold text-lg text-ink">No matching seed varieties</h2>
              <p className="text-xs text-stone-500">
                Try clearing your search or choosing another division or season.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-forest-800 text-white text-xs font-bold hover:bg-forest-700"
              >
                Show All Crops
              </button>
            </div>
          ) : view === 'table' ? (
            <div className="bg-white rounded-3xl border border-stone-200 overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-stonebg text-[11px] uppercase tracking-wider text-stone-500">
                    <th className="py-3 px-4 font-bold">Crop / Product</th>
                    <th className="py-3 px-4 font-bold">Division</th>
                    <th className="py-3 px-4 font-bold">Season</th>
                    <th className="py-3 px-4 font-bold">Varieties</th>
                    <th className="py-3 px-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-stonebg/60">
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/products/${p.id}`)}
                          className="flex items-center gap-3 text-left font-bold text-ink hover:text-forest-800"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-9 h-10 object-contain rounded-lg bg-white border border-stone-200 p-0.5 shrink-0"
                          />
                          <span>
                            {p.name}
                            <span className="block text-[11px] font-normal text-stone-500">
                              {p.localName}
                            </span>
                          </span>
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${p.badgeClass}`}
                        >
                          {p.isOfficial ? 'Official' : p.divisionLabel}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-stone-700">{p.season}</td>
                      <td className="py-3 px-4 text-stone-600">{p.varieties.join(', ')}</td>
                      <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/products/${p.id}`)}
                          className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-semibold hover:border-forest-800"
                        >
                          Specs
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(p.id, p.defaultPack, 1)}
                          className="px-3 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 text-white font-bold"
                        >
                          Add
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5">
                {visibleSlice.map((p, idx) => {
                  const isWished = wishlist.includes(p.id);
                  const isCompared = compare.includes(p.id);
                  const qtyInCart = getProductCartQty(p.id);
                  return (
                    <article
                      key={p.id}
                      style={{ animationDelay: `${Math.min(idx % PAGE_SIZE, 11) * 26}ms` }}
                      className="min-w-0 card-animate card-contain card-sheen group linen-surface rounded-2xl sm:rounded-3xl border border-stone-200/90 hover:border-forest-600 shadow-sm hover:shadow-xl transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 flex flex-col overflow-hidden"
                    >
                      <div className="accent-hairline opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="relative aspect-square sm:aspect-[4/3] bg-white border-b border-stone-100 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/products/${p.id}`)}
                          className="block w-full h-full p-2.5 sm:p-4"
                          aria-label={`View ${p.name} details`}
                        >
                          <img
                            src={p.image}
                            alt={`${p.name} — ${p.localName}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </button>

                        <span
                          className={`absolute top-1.5 sm:top-2.5 left-1.5 sm:left-2.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide px-1.5 sm:px-2.5 py-0.5 rounded-full border max-w-[68%] truncate ${p.badgeClass}`}
                        >
                          {p.isOfficial ? 'Official' : p.divisionLabel}
                        </span>

                        <div className="absolute top-1.5 sm:top-2.5 right-1.5 sm:right-2.5 flex flex-col gap-1 sm:gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p.id)}
                            aria-label={isWished ? `Remove ${p.name}` : `Save ${p.name}`}
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 border border-stone-200 flex items-center justify-center shadow-sm transition-colors ${
                              isWished
                                ? 'text-red-600 border-red-200'
                                : 'text-stone-400 hover:text-red-600'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWished ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuickViewId(p.id)}
                            aria-label={`Quick view ${p.name}`}
                            className="hidden sm:flex w-8 h-8 rounded-full bg-white/95 border border-stone-200 items-center justify-center text-stone-500 hover:text-forest-800 shadow-sm transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="p-2.5 sm:p-4 flex-1 flex flex-col">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/products/${p.id}`)}
                          className="text-left"
                        >
                          <div className="flex items-baseline justify-between gap-1.5">
                            <h3 className="font-display font-bold text-[13px] sm:text-base text-ink leading-snug truncate group-hover:text-forest-800 transition-colors">
                              {p.name}
                            </h3>
                            <span className="hidden sm:inline text-[11px] font-semibold text-stone-400 shrink-0">
                              {p.season}
                            </span>
                          </div>
                          <div className="text-[11px] sm:text-xs text-stone-500 truncate mt-0.5">
                            {p.localName}
                            <span className="hidden sm:inline"> • {p.duration}</span>
                          </div>
                        </button>

                        <div className="mt-1.5 sm:mt-2.5 flex flex-wrap gap-1">
                          {p.varieties.slice(0, 2).map((v) => (
                            <span
                              key={v}
                              className="text-[10px] sm:text-[11px] font-medium px-1.5 sm:px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-700 max-w-full truncate"
                            >
                              {v}
                            </span>
                          ))}
                          {p.varieties[2] && (
                            <span className="hidden sm:inline-flex text-[11px] font-medium px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-700">
                              {p.varieties[2]}
                            </span>
                          )}
                          {p.varieties.length > 2 && (
                            <span className="sm:hidden text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-forest-50 text-forest-800">
                              +{p.varieties.length - 2}
                            </span>
                          )}
                          {p.varieties.length > 3 && (
                            <span className="hidden sm:inline-flex text-[11px] font-bold px-2 py-0.5 rounded-md bg-forest-50 text-forest-800">
                              +{p.varieties.length - 3}
                            </span>
                          )}
                        </div>

                        <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-stone-200/70 flex items-center justify-between gap-1 text-[10px] sm:text-[11px] text-stone-500">
                          <span className="text-forest-700 font-semibold truncate">{p.packSizes[0]}</span>
                          <button
                            type="button"
                            onClick={() => toggleCompare(p.id)}
                            className={`inline-flex items-center gap-1 font-bold transition-colors shrink-0 ${
                              isCompared ? 'text-harvest-600' : 'text-stone-500 hover:text-forest-800'
                            }`}
                          >
                            <Scale className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span className="hidden sm:inline">{isCompared ? 'Comparing' : 'Compare'}</span>
                          </button>
                        </div>

                        <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/products/${p.id}`)}
                            className="flex-1 py-1.5 sm:py-2 px-1.5 sm:px-3 rounded-lg sm:rounded-xl border border-stone-300 bg-white hover:border-forest-800 text-[11px] sm:text-xs font-bold text-ink transition-colors"
                          >
                            Details
                          </button>
                          {qtyInCart > 0 ? (
                            <div className="flex-1 flex items-center justify-between rounded-lg sm:rounded-xl bg-forest-900 text-white px-1 py-0.5 sm:py-1">
                              <button
                                type="button"
                                onClick={() => updateProductQuickQty(p.id, -1)}
                                aria-label={`Decrease ${p.name}`}
                                className="w-6 h-6 rounded-md hover:bg-forest-700 flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              </button>
                              <span className="text-[11px] font-bold">{qtyInCart}</span>
                              <button
                                type="button"
                                onClick={() => updateProductQuickQty(p.id, 1)}
                                aria-label={`Increase ${p.name}`}
                                className="w-6 h-6 rounded-md hover:bg-forest-700 flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(p.id, p.defaultPack, 1)}
                              className="flex-1 py-1.5 sm:py-2 px-1.5 sm:px-3 rounded-lg sm:rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1 sm:gap-1.5 transition-all active:scale-95"
                            >
                              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-harvest-400 shrink-0" />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filtered.length > visibleCount && (
                <div className="pt-4 text-center space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl border border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white text-xs font-bold transition-colors"
                  >
                    <span>Load More Crops</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-stone-500">
                    Showing {visibleSlice.length} of {filtered.length} crops
                  </p>
                </div>
              )}
            </>
          )}

          {recentProducts.length > 0 && (
            <div className="pt-6 border-t border-stone-200 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Recently Viewed
              </div>
              <div className="flex flex-wrap gap-2">
                {recentProducts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(`/products/${item.id}`)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-forest-700 text-xs font-semibold text-ink transition-colors"
                  >
                    <img src={item.image} alt="" className="w-5 h-6 object-contain" />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
