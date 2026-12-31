import { useEffect } from 'react';
import { ArrowRight, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { copyToClipboard } from '../utils/validation';

interface CartDrawerProps {
  onNavigate: (to: string) => void;
}

export function CartDrawer({ onNavigate }: CartDrawerProps) {
  const { cart, cartOpen, totalPacks, setCartOpen, updateCartQty, clearCart, showToast } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const handleCopy = async () => {
    if (!cart.length) return;
    const lines = cart.map((item, i) => `${i + 1}. ${item.name} (${item.packSize}) × ${item.qty}`);
    const ok = await copyToClipboard(`Bajrang Seeds Inquiry Cart:\n${lines.join('\n')}`);
    showToast(ok ? 'Cart summary copied' : 'Copy failed', ok ? 'success' : 'error');
  };

  return (
    <div
      className="fixed inset-0 z-50 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry cart"
    >
      <div
        className="search-backdrop-in absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />
      <aside className="drawer-in absolute top-0 right-0 h-[100dvh] w-full max-w-md bg-white shadow-2xl border-l border-stone-200 flex flex-col">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-forest-800 text-harvest-400 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-ink">Seed Inquiry Cart</h2>
              <p className="text-xs text-stone-500">
                {cart.length} {cart.length === 1 ? 'selection' : 'selections'} • {totalPacks}{' '}
                {totalPacks === 1 ? 'pack' : 'packs'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="p-2 rounded-xl hover:bg-stone-100 text-stone-500 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-stonebg border border-stone-200 text-stone-400 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-ink">Your cart is empty</h3>
              <p className="text-xs text-stone-500 max-w-xs">
                Select Mustard, Hybrid Bajra, or Wheat seed packs to prepare an order or dealer quote slip.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onNavigate('/products');
                }}
                className="px-5 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold transition-colors"
              >
                Browse Products
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="p-3 rounded-2xl border border-stone-200 linen-surface flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-14 object-contain rounded-xl bg-white border border-stone-200 p-1 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-ink truncate">{item.name}</div>
                    <div className="text-[11px] text-stone-500 truncate">
                      Pack: {item.packSize} • {item.categoryLabel}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.key, -1)}
                    aria-label={`Decrease ${item.name} quantity`}
                    className="w-7 h-7 rounded-lg bg-white border border-stone-300 text-ink hover:bg-stone-100 flex items-center justify-center"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-xs font-bold text-ink">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.key, 1)}
                    aria-label={`Increase ${item.name} quantity`}
                    className="w-7 h-7 rounded-lg bg-white border border-stone-300 text-ink hover:bg-stone-100 flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-stone-200 p-4 sm:p-5 pb-safe bg-stonebg space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Total Packs</span>
                <span className="font-bold text-ink">{totalPacks}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Pricing Mode</span>
                <span className="font-semibold text-forest-700">Direct Company Quote</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  showToast('Cart cleared');
                }}
                aria-label="Clear cart"
                className="p-2.5 rounded-xl border border-stone-300 bg-white text-stone-600 hover:text-red-600 hover:border-red-300 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-2.5 rounded-xl border border-forest-700 bg-white text-forest-800 hover:bg-forest-50 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onNavigate('/checkout');
                }}
                className="btn-shine flex-1 py-2.5 px-4 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
