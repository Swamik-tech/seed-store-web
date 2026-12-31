import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Scale,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/gallery';
import { findUnifiedProduct } from '../data/unifiedProducts';
import { useStore } from '../hooks/useStore';

interface ModalsProps {
  onNavigate: (to: string) => void;
}

export function Modals({ onNavigate }: ModalsProps) {
  const {
    wishlist,
    compare,
    wishlistOpen,
    compareOpen,
    quickViewId,
    lightboxIndex,
    setWishlistOpen,
    setCompareOpen,
    setQuickViewId,
    setLightboxIndex,
    toggleWishlist,
    clearCompare,
    addToCart,
    recordRecent,
  } = useStore();

  const quickProduct = findUnifiedProduct(quickViewId ?? undefined);
  const [qvPack, setQvPack] = useState('1 kg');
  const [qvQty, setQvQty] = useState(1);

  useEffect(() => {
    if (quickProduct) {
      setQvPack(quickProduct.defaultPack);
      setQvQty(1);
      recordRecent(quickProduct.id);
    }
  }, [quickProduct, recordRecent]);

  useEffect(() => {
    const anyOpen = wishlistOpen || compareOpen || quickViewId !== null || lightboxIndex !== null;
    if (!anyOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setWishlistOpen(false);
        setCompareOpen(false);
        setQuickViewId(null);
        setLightboxIndex(null);
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length);
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [
    wishlistOpen,
    compareOpen,
    quickViewId,
    lightboxIndex,
    setWishlistOpen,
    setCompareOpen,
    setQuickViewId,
    setLightboxIndex,
  ]);

  const compareProducts = compare
    .map((id) => findUnifiedProduct(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <>
      {/* Quick View Modal */}
      {quickProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/65 backdrop-blur-[2px] no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickProduct.name}`}
          onClick={() => setQuickViewId(null)}
        >
          <div
            className="modal-enter bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-forest-800">
                Quick Seed Preview
              </span>
              <button
                type="button"
                onClick={() => setQuickViewId(null)}
                aria-label="Close quick view"
                className="p-1.5 rounded-xl hover:bg-stone-100 text-stone-500 hover:text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 grid sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 aspect-square rounded-2xl linen-surface border border-stone-200 p-4 flex items-center justify-center">
                <img
                  src={quickProduct.image}
                  alt={quickProduct.name}
                  className="max-h-56 w-auto object-contain"
                />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-harvest-600">
                    {quickProduct.divisionLabel} • {quickProduct.season}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-ink mt-1">
                    {quickProduct.name}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{quickProduct.summary}</p>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                    Select Pack Size
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickProduct.packSizes.map((pack) => (
                      <button
                        key={pack}
                        type="button"
                        onClick={() => setQvPack(pack)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                          qvPack === pack
                            ? 'bg-harvest-500 text-forest-900 border-harvest-500'
                            : 'bg-white text-ink border-stone-200 hover:border-harvest-500'
                        }`}
                      >
                        {pack}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <div className="inline-flex items-center border border-stone-300 rounded-xl bg-stonebg">
                    <button
                      type="button"
                      onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3 py-2.5 text-ink hover:bg-stone-200 rounded-l-xl"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-bold">{qvQty}</span>
                    <button
                      type="button"
                      onClick={() => setQvQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="px-3 py-2.5 text-ink hover:bg-stone-200 rounded-r-xl"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickProduct.id, qvPack, qvQty);
                      setQuickViewId(null);
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-4 h-4 text-harvest-400" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickViewId(null);
                      onNavigate(`/products/${quickProduct.id}`);
                    }}
                    className="py-2.5 px-4 rounded-xl border border-stone-300 hover:border-forest-800 text-xs font-bold text-ink"
                  >
                    Full Specs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-[2px] no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Saved seed varieties"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="modal-enter bg-white rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col border border-stone-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-bold text-base text-ink">
                <Heart className="w-4 h-4 text-harvest-600" />
                <span>Saved Seed Varieties ({wishlist.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="p-1.5 rounded-xl hover:bg-stone-100 text-stone-500 hover:text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-2.5">
              {wishlist.length === 0 ? (
                <p className="text-xs text-stone-500 text-center py-8">
                  No saved seeds yet. Tap the heart icon on any variety to keep it here.
                </p>
              ) : (
                wishlist.map((id) => {
                  const p = findUnifiedProduct(id);
                  if (!p) return null;
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-stone-200 bg-stonebg"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setWishlistOpen(false);
                          onNavigate(`/products/${p.id}`);
                        }}
                        className="flex items-center gap-3 min-w-0 text-left"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-10 h-12 object-contain bg-white rounded-lg border border-stone-200 p-0.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-ink truncate">{p.name}</div>
                          <div className="text-[11px] text-stone-500 truncate">{p.divisionLabel}</div>
                        </div>
                      </button>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => addToCart(p.id, p.defaultPack, 1)}
                          className="px-3 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 text-white text-[11px] font-bold"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="p-1.5 rounded-lg border border-stone-200 bg-white text-stone-500 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {compareOpen && compareProducts.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/65 backdrop-blur-[2px] no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Compare seed varieties"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="modal-enter bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col border border-stone-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-bold text-base text-ink">
                <Scale className="w-4 h-4 text-harvest-600" />
                <span>Side-by-Side Comparison</span>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="p-1.5 rounded-xl hover:bg-stone-100 text-stone-500 hover:text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-stonebg">
                    <th className="p-3 font-bold text-stone-500">Attribute</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="p-3 font-display font-bold text-sm text-ink">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Category</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3 font-medium">{p.divisionLabel}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Sowing Season</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3 font-bold text-forest-800">{p.season}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Duration</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3">{p.duration}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Seed Rate / Acre</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3">{p.seedRatePerAcreKg} kg</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Pack Sizes</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3">{p.packSizes.join(' | ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Key Highlight</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3">{p.highlights[1] || p.highlights[0]}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-stone-500">Action</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3">
                        <button
                          type="button"
                          onClick={() => addToCart(p.id, p.defaultPack, 1)}
                          className="px-3 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 text-white font-bold"
                        >
                          Add to Cart
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/85 backdrop-blur-[2px] no-print"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="modal-enter bg-white rounded-3xl max-w-4xl w-full overflow-hidden border border-stone-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-stone-200 flex items-center justify-between">
              <div>
                <div className="font-display font-bold text-sm text-ink">{activePhoto.title}</div>
                <div className="text-[11px] text-stone-500">
                  {activePhoto.category} • Photo {lightboxIndex + 1} of {GALLERY_PHOTOS.length}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="p-1.5 rounded-xl hover:bg-stone-100 text-stone-500 hover:text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative bg-stone-950 flex items-center justify-center min-h-[300px] max-h-[70vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Compare Bar */}
      {compare.length > 0 && (
        <div className="fixed bottom-safe left-1/2 -translate-x-1/2 z-30 max-w-[calc(100vw-2rem)] bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl border border-forest-700 flex items-center gap-2.5 sm:gap-3 text-xs no-print">
          <span className="font-semibold whitespace-nowrap">
            {compare.length} {compare.length === 1 ? 'variety' : 'varieties'} selected
          </span>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-harvest-500 hover:bg-harvest-400 text-forest-900 font-bold"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={clearCompare}
            className="text-stone-300 hover:text-white font-semibold"
          >
            Clear
          </button>
        </div>
      )}
    </>
  );
}
