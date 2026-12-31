# 02 — Technical Requirements Document (TRD)

## Target Platforms
- Modern Web browsers (Chrome, Edge, Safari, Firefox) across mobile (`360px+`), tablet (`768px+`), and desktop (`1280px+`).
- Designed cleanly for future Capacitor Android packaging without refactoring.

## Hardware Floor
- **Tier 1 (Low-End):** 2–4 GB RAM PCs & budget Android phones, dual-core CPU, 3G/Slow 4G.
- Zero runtime CSS compilation (no CDN Tailwind JIT), zero heavy third-party animation/state libraries, lazy-loaded routes and images, `prefers-reduced-motion` compliance.

## Stack Selection & Rationale
- **React 18 + TypeScript**: Strict type safety for catalog, morphology, cart state, and routing.
- **Tailwind CSS (compiled at build via PostCSS/Vite)**: Tiny purged CSS bundle replacing 31–33 WP stylesheets.
- **Lucide React**: Tree-shaken crisp SVG icons replacing FontAwesome/Flaticon/emojis.
- **Vite**: Fast dev server, ESBuild/Rollup chunking, static asset hashing.
- **Native Web APIs**: Hash routing (`window.location.hash` for zero-config static hosting), `localStorage`, `IntersectionObserver`, `Clipboard API`, `Blob`, `window.print()`.

## Performance Budgets
- Initial JS (app shell + home): <= `100 KB` gzipped (target <= `65 KB`).
- CSS bundle: <= `15 KB` gzipped.
- Animations: Compositor-only (`transform`, `opacity`), frame time < `12 ms`.
- CLS <= `0.1` via explicit image dimensions and aspect-ratio frames.
- LCP <= `2.5 s` via eager hero image loading (`fetchPriority="high"`).

## Security & Privacy
- Strict React JSX escaping (zero `dangerouslySetInnerHTML` on user input).
- Safe URL schemes (`https://`, `tel:`, `mailto:` only).
- Zero exposed admin endpoints, zero tracking pixels, client-only `localStorage` data clearly documented in `/privacy`.
