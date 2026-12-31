import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { findUnifiedProduct } from '../data/unifiedProducts';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  variety?: string;
  categoryLabel: string;
  packSize: string;
  image: string;
  qty: number;
  isCatalog?: boolean;
}

export interface SavedOrderSlip {
  ref: string;
  createdAt: string;
  summary: string;
  totalPacks: number;
}

export interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'error';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  recent: string[];
  orders: SavedOrderSlip[];
  newsletterEmails: string[];
  toasts: ToastItem[];
  cartOpen: boolean;
  wishlistOpen: boolean;
  compareOpen: boolean;
  searchOpen: boolean;
  quickViewId: string | null;
  lightboxIndex: number | null;
  cartBumpKey: number;
  totalPacks: number;
  addToCart: (productId: string, packSize?: string, qty?: number, variety?: string) => void;
  addCatalogToCart: (catalogId: string, variety?: string, packSize?: string, qty?: number) => void;
  updateCartQty: (key: string, delta: number) => void;
  updateProductQuickQty: (productId: string, delta: number) => void;
  getProductCartQty: (productId: string) => number;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  recordRecent: (productId: string) => void;
  saveOrderSlip: (slip: SavedOrderSlip) => void;
  subscribeNewsletter: (email: string) => 'added' | 'exists';
  showToast: (message: string, type?: 'success' | 'error') => void;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewId: (id: string | null) => void;
  setLightboxIndex: (index: number | null) => void;
}

const KEYS = {
  cart: 'bh_cart_v1',
  wishlist: 'bh_wishlist_v1',
  recent: 'bh_recent_v1',
  orders: 'bh_orders_v1',
  newsletter: 'bh_newsletter_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota / private mode failures
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(KEYS.wishlist, []));
  const [compare, setCompare] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>(() => readStorage<string[]>(KEYS.recent, []));
  const [orders, setOrders] = useState<SavedOrderSlip[]>(() =>
    readStorage<SavedOrderSlip[]>(KEYS.orders, [])
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() =>
    readStorage<string[]>(KEYS.newsletter, [])
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const toastSeq = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => writeStorage(KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(KEYS.recent, recent), [recent]);
  useEffect(() => writeStorage(KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(KEYS.newsletter, newsletterEmails), [newsletterEmails]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    const id = ++toastSeq.current;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    const timerId = window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
    timersRef.current.push(timerId);
  }, []);

  const addToCart = useCallback(
    (productId: string, packSize?: string, qty = 1, variety?: string) => {
      const product = findUnifiedProduct(productId);
      if (!product) return;
      const selectedVar = variety || product.varieties[0] || product.name;
      const pack = packSize || product.defaultPack;
      const key = `${product.id}::${selectedVar}::${pack}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name:
              product.varieties.length > 1 ? `${product.name} — ${selectedVar}` : product.name,
            variety: selectedVar,
            categoryLabel: product.divisionLabel,
            packSize: pack,
            image: product.image,
            qty,
          },
        ];
      });
      setCartBumpKey((n) => n + 1);
      showToast(`Added ${qty} × ${product.name} (${pack}) to cart`);
    },
    [showToast]
  );

  const addCatalogToCart = useCallback(
    (catalogId: string, variety?: string, packSize?: string, qty = 1) => {
      addToCart(catalogId, packSize, qty, variety);
    },
    [addToCart]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const updateProductQuickQty = useCallback(
    (productId: string, delta: number) => {
      const existing = cart.find((item) => item.productId === productId);
      if (!existing) {
        if (delta > 0) {
          if (productId.startsWith('cat-')) addCatalogToCart(productId);
          else addToCart(productId);
        }
        return;
      }
      updateCartQty(existing.key, delta);
    },
    [cart, addToCart, addCatalogToCart, updateCartQty]
  );

  const getProductCartQty = useCallback(
    (productId: string) =>
      cart.filter((item) => item.productId === productId).reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from saved seeds' : 'Saved to wishlist');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const toggleCompare = useCallback(
    (productId: string) => {
      setCompare((prev) => {
        if (prev.includes(productId)) return prev.filter((id) => id !== productId);
        if (prev.length >= 3) {
          showToast('Compare up to 3 varieties at once', 'error');
          return prev;
        }
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => setCompare([]), []);

  const recordRecent = useCallback((productId: string) => {
    setRecent((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
  }, []);

  const saveOrderSlip = useCallback((slip: SavedOrderSlip) => {
    setOrders((prev) => [slip, ...prev].slice(0, 20));
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string): 'added' | 'exists' => {
      const normalized = email.trim().toLowerCase();
      if (newsletterEmails.includes(normalized)) return 'exists';
      setNewsletterEmails((prev) => [normalized, ...prev]);
      return 'added';
    },
    [newsletterEmails]
  );

  const totalPacks = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      compare,
      recent,
      orders,
      newsletterEmails,
      toasts,
      cartOpen,
      wishlistOpen,
      compareOpen,
      searchOpen,
      quickViewId,
      lightboxIndex,
      cartBumpKey,
      totalPacks,
      addToCart,
      addCatalogToCart,
      updateCartQty,
      updateProductQuickQty,
      getProductCartQty,
      clearCart,
      toggleWishlist,
      toggleCompare,
      clearCompare,
      recordRecent,
      saveOrderSlip,
      subscribeNewsletter,
      showToast,
      setCartOpen,
      setWishlistOpen,
      setCompareOpen,
      setSearchOpen,
      setQuickViewId,
      setLightboxIndex,
    }),
    [
      cart,
      wishlist,
      compare,
      recent,
      orders,
      newsletterEmails,
      toasts,
      cartOpen,
      wishlistOpen,
      compareOpen,
      searchOpen,
      quickViewId,
      lightboxIndex,
      cartBumpKey,
      totalPacks,
      addToCart,
      addCatalogToCart,
      updateCartQty,
      updateProductQuickQty,
      getProductCartQty,
      clearCart,
      toggleWishlist,
      toggleCompare,
      clearCompare,
      recordRecent,
      saveOrderSlip,
      subscribeNewsletter,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
