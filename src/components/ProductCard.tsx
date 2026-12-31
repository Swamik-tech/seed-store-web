import { Eye, Heart, Minus, Plus, Scale, ShoppingBag } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../hooks/useStore';

interface ProductCardProps {
  product: Product;
  index?: number;
  showCompare?: boolean;
  onNavigate: (to: string) => void;
}

const BADGE_MAP: Record<Product['category'], string> = {
  mustard: 'bg-harvest-50 text-harvest-600 border-harvest-100',
  wheat: 'bg-amber-50 text-amber-800 border-amber-200',
  bajra: 'bg-forest-50 text-forest-800 border-forest-200',
};

export function ProductCard({ product, index = 0, showCompare = false, onNavigate }: ProductCardProps) {
  const {
    wishlist,
    compare,
    getProductCartQty,
    addToCart,
    updateProductQuickQty,
    toggleWishlist,
    toggleCompare,
    setQuickViewId,
  } = useStore();

  const isWished = wishlist.includes(product.id);
  const isCompared = compare.includes(product.id);
  const qtyInCart = getProductCartQty(product.id);
  const delay = Math.min(index, 7) * 45;

  return (
    <article
      style={{ animationDelay: `${delay}ms` }}
      className="card-animate card-contain card-sheen group linen-surface rounded-2xl sm:rounded-3xl border border-stone-200/90 hover:border-forest-600 shadow-sm hover:shadow-xl transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 flex flex-col overflow-hidden"
    >
      <div className="accent-hairline opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative aspect-square sm:aspect-[4/3] bg-white border-b border-stone-100 overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigate(`/products/${product.id}`)}
          className="block w-full h-full p-2.5 sm:p-4 focus-visible:outline-offset-[-4px]"
          aria-label={`View ${product.name} details`}
        >
          <img
            src={product.image}
            alt={`${product.name} — ${product.categoryLabel}`}
            width={product.imageWidth}
            height={product.imageHeight}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain transition-transform duration-500 ease-smooth group-hover:scale-105"
          />
        </button>

        <span
          className={`absolute top-1.5 sm:top-3 left-1.5 sm:left-3 text-[9px] sm:text-[11px] font-bold uppercase tracking-wide px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border ${BADGE_MAP[product.category]}`}
        >
          {product.category === 'mustard'
            ? 'Mustard'
            : product.category === 'wheat'
              ? 'Wheat'
              : 'Bajra'}
        </span>

        <div className="absolute top-1.5 sm:top-3 right-1.5 sm:right-3 flex flex-col gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isWished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
            aria-pressed={isWished}
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 border border-stone-200 flex items-center justify-center shadow-sm transition-colors ${
              isWished ? 'text-red-600 border-red-200' : 'text-stone-500 hover:text-red-600'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWished ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewId(product.id)}
            aria-label={`Quick preview ${product.name}`}
            className="hidden sm:flex w-9 h-9 rounded-full bg-white/95 border border-stone-200 items-center justify-center text-stone-500 hover:text-forest-800 hover:border-forest-600 shadow-sm transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-2.5 sm:p-5 flex-1 flex flex-col">
        <button
          type="button"
          onClick={() => onNavigate(`/products/${product.id}`)}
          className="text-left group/title"
        >
          <div className="flex items-baseline justify-between gap-1.5">
            <h3 className="font-display font-bold text-[13px] sm:text-lg text-ink truncate group-hover/title:text-forest-800 transition-colors">
              {product.name}
            </h3>
            <span className="hidden sm:inline text-xs font-semibold text-stone-500 shrink-0">
              {product.season}
            </span>
          </div>
          <p className="text-[11px] sm:text-xs font-medium text-stone-500 mt-0.5 truncate">
            {product.categoryLabel}
          </p>
        </button>

        <ul className="hidden sm:block mt-3 space-y-1.5 text-xs text-stone-600">
          {product.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-harvest-500 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-2 sm:mt-4 pt-2 sm:pt-3 border-t border-stone-200/70 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap gap-1">
            {product.packSizes.slice(0, 2).map((pack) => (
              <span
                key={pack}
                className="text-[10px] sm:text-[11px] font-semibold px-1.5 sm:px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-700"
              >
                {pack}
              </span>
            ))}
            {product.packSizes[2] && (
              <span className="hidden sm:inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white border border-stone-200 text-stone-700">
                {product.packSizes[2]}
              </span>
            )}
          </div>
          {showCompare && (
            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-pressed={isCompared}
              className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold transition-colors ${
                isCompared ? 'text-harvest-600' : 'text-stone-500 hover:text-forest-800'
              }`}
            >
              <Scale className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          )}
        </div>

        <div className="mt-2.5 sm:mt-4 flex items-center gap-1.5 sm:gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => onNavigate(`/products/${product.id}`)}
            className="flex-1 py-1.5 sm:py-2.5 px-1.5 sm:px-3 rounded-lg sm:rounded-xl border border-stone-300 bg-white hover:border-forest-800 text-[11px] sm:text-xs font-bold text-ink hover:text-forest-800 transition-colors"
          >
            Details
          </button>

          {qtyInCart > 0 ? (
            <div className="flex-1 flex items-center justify-between rounded-lg sm:rounded-xl bg-forest-900 text-white px-1 py-0.5 sm:py-1 shadow-sm">
              <button
                type="button"
                onClick={() => updateProductQuickQty(product.id, -1)}
                aria-label={`Decrease ${product.name} quantity`}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-md sm:rounded-lg hover:bg-forest-700 flex items-center justify-center transition-colors"
              >
                <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <span className="text-[11px] sm:text-xs font-bold px-1 whitespace-nowrap">
                {qtyInCart}
              </span>
              <button
                type="button"
                onClick={() => updateProductQuickQty(product.id, 1)}
                aria-label={`Increase ${product.name} quantity`}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-md sm:rounded-lg hover:bg-forest-700 flex items-center justify-center transition-colors"
              >
                <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product.id, product.defaultPack, 1)}
              className="flex-1 py-1.5 sm:py-2.5 px-1.5 sm:px-3 rounded-lg sm:rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-[11px] sm:text-xs font-bold transition-[background-color,transform] active:scale-[0.98] flex items-center justify-center gap-1 sm:gap-1.5 shadow-sm"
            >
              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-harvest-400 shrink-0" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
