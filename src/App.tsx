import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Modals } from './components/Modals';
import { PageSkeleton } from './components/Skeletons';
import { ToastContainer } from './components/ToastContainer';
import { useHashRoute } from './hooks/useHashRoute';
import { StoreProvider } from './hooks/useStore';
import { applyDeviceProfileClasses } from './utils/deviceProfile';
import { buildWhatsAppUrl } from './utils/validation';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

function AppShell() {
  const { route, navigate } = useHashRoute();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    applyDeviceProfileClasses();
  }, []);

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setShowTop(window.scrollY > 360);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // Idle prefetch for instant Products navigation without blocking first paint
    const prefetch = () => {
      void import('./pages/ProductsPage');
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = w.requestIdleCallback
      ? w.requestIdleCallback(prefetch, { timeout: 2500 })
      : window.setTimeout(prefetch, 1800);
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
    };
  }, []);

  const renderPage = () => {
    const first = route.segments[0];
    if (!first) return <HomePage onNavigate={navigate} />;
    if (first === 'products' && route.segments[1]) {
      return (
        <ProductDetailPage
          productId={route.segments[1]}
          initialPack={route.query.get('pack')}
          onNavigate={navigate}
        />
      );
    }
    if (first === 'products') {
      return (
        <ProductsPage
          initialCategory={route.query.get('category') || 'all'}
          initialQuery={route.query.get('q') || ''}
          onNavigate={navigate}
        />
      );
    }
    if (first === 'gallery') return <GalleryPage onNavigate={navigate} />;
    if (first === 'about') return <AboutPage onNavigate={navigate} />;
    if (first === 'contact') return <ContactPage onNavigate={navigate} />;
    if (first === 'checkout') return <CheckoutPage onNavigate={navigate} />;
    if (first === 'privacy') return <LegalPage mode="privacy" onNavigate={navigate} />;
    if (first === 'terms') return <LegalPage mode="terms" onNavigate={navigate} />;
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-forest-800 selection:text-white">
      <Header currentPath={route.path} onNavigate={navigate} />

      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>{renderPage()}</Suspense>
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer onNavigate={navigate} />
      <Modals onNavigate={navigate} />
      <ToastContainer />

      {/* Floating Quick Actions (safe-area aware on notched phones) */}
      <div className="fixed bottom-safe right-2.5 sm:right-5 z-30 flex flex-col items-center gap-2 no-print">
        <a
          href={buildWhatsAppUrl('Hello Bajrang Hybrid Seeds Company, I need seed information.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg flex items-center justify-center transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-forest-800 hover:bg-forest-700 text-white shadow-lg border border-forest-700 flex items-center justify-center transition-[opacity,transform] duration-300 ${
            showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
