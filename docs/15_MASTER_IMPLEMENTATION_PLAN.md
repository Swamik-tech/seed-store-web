# 15 — Master Implementation Plan

## Phase 1: Assets & Documentation (Done)
- Copy all 37 verified real images from saved `bajrangseeds.com` folders + downloaded `hero-field.jpeg` into `public/assets/`.
- Clean all `(cid:XXX)` ligatures from the 7 morphology entries.
- Create all 20 documentation files.

## Phase 2: Project Scaffold & Design System
- Configure `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/index.css`.
- Install React 18, React DOM, Lucide React, TypeScript, Tailwind CSS, PostCSS, Autoprefixer, Vite.

## Phase 3: Core Data, Utils & State
- Implement `src/data/siteContent.ts`, `src/data/products.ts`, `src/data/gallery.ts`.
- Implement `src/utils/deviceProfile.ts`, `src/utils/qrCode.ts`, `src/utils/validation.ts`.
- Implement `src/hooks/useHashRoute.ts`, `src/hooks/useReveal.ts`, `src/hooks/useStore.tsx`.

## Phase 4: Shared Components & All Pages
- Components: `Header`, `Footer`, `ProductCard`, `CartDrawer`, `Modals`, `Skeletons`, `Reveal`, `ToastContainer`.
- Pages: `HomePage`, `ProductsPage`, `ProductDetailPage`, `GalleryPage`, `AboutPage`, `ContactPage`, `CheckoutPage`, `LegalPage`.

## Phase 5: Verification & Live Run
- Run `npx.cmd tsc --noEmit` and `npm.cmd run build`.
- Audit built bundle sizes & check for zero broken paths or `(cid:` strings.
- Start Vite server & verify live HTTP/browser behavior.
