# 06 — Architecture & Folder Structure

## Modular Layout
```
bajrang-seeds-web/
├── docs/                 # 19 engineering specs
├── public/assets/
│   ├── brand/            # Logo, hero, collage, divisions, R&D, founder, award
│   ├── products/         # 7 verified pack photos (Volkar, Ajuba, Wheat S-521)
│   └── gallery/          # 21 verified field photos
├── src/
│   ├── data/
│   │   ├── siteContent.ts  # All authentic bajrangseeds.com text, contacts, awards, divisions
│   │   ├── products.ts     # 7 products + cleaned morphological specs
│   │   └── gallery.ts      # 21 gallery photos + hero photo metadata
│   ├── utils/
│   │   ├── deviceProfile.ts # Immutable hardware tier detection (Tier 1/2/3)
│   │   ├── qrCode.ts        # Pure-JS ISO-18004 QR SVG generator (Versions 1-10, EC L)
│   │   └── validation.ts    # Indian mobile, email, 6-digit PIN validators + formatting
│   ├── hooks/
│   │   ├── useHashRoute.ts  # Lightweight hash router with query parsing
│   │   ├── useReveal.ts     # IntersectionObserver scroll reveal (compositor-only)
│   │   └── useStore.tsx     # React Context + localStorage (cart, wishlist, compare, recent, newsletter, toasts)
│   ├── components/
│   │   ├── Header.tsx       # Utility bar, sticky header, quick-search bar, mobile drawer
│   │   ├── Footer.tsx       # Brand info, real nav links, newsletter signup, legal links
│   │   ├── ProductCard.tsx  # Reusable product card with quick-view, compare, cart stepper
│   │   ├── CartDrawer.tsx   # Slide-over inquiry cart drawer
│   │   ├── Modals.tsx       # Quick-View, Compare (up to 3), Wishlist, Lightbox
│   │   ├── Skeletons.tsx    # Geometry-matched route/card loading skeletons
│   │   └── Reveal.tsx       # Lightweight scroll-reveal wrapper
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── GalleryPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   └── LegalPage.tsx    # Privacy Policy & Terms of Use
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 4-Lane Discipline (Client Web App)
1. **Main/UI Lane:** Minimal React state diffs, event handling, CSS `transform`/`opacity` only.
2. **I/O Lane:** Asynchronous asset loading (`loading="lazy"`, `decoding="async"`), batched `localStorage` JSON writes inside `try/catch`.
3. **Compute Lane:** Pure deterministic QR encoding & filter/sort memoization (`useMemo`).
4. **GPU Lane:** Compositor-promoted transitions (`will-change` only when active), `content-visibility: auto` on below-the-fold sections.

## Hardware Tiering (`deviceProfile.ts`)
- **Tier 1 (<=4 GB RAM / <=2 cores / `prefers-reduced-motion`):** Disables Ken Burns hero loop and backdrop blur; fast 140 ms transitions only.
- **Tier 2 (6–8 GB RAM):** Standard easing & scroll reveals.
- **Tier 3 (12+ GB RAM):** Full smooth choreography.
