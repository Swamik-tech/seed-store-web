# 04 — UI/UX Design Brief

## Visual Identity
An elevated agricultural-modern storefront blending deep botanical heritage with crisp contemporary e-commerce craft:
- **Primary Brand Color:** Deep Forest Green (`#143628`, `#0e261c`, `#1f543e`).
- **Accent Color:** Harvest Gold (`#C9933B`, `#d8a64d`, `#fbf6ec`).
- **Neutral Surfaces:** Warm Stone canvas (`#F6F4EE`), Soft Linen cards (`#FBFAF6`), Crisp White (`#FFFFFF`), Ink (`#171E1B`).
- **Tactile Texture:** Subtle dot-grid stone background and woven contour pattern on dark forest CTA/footer panels.

## Responsive Grid
- **Mobile (`360–639px`):** Single-column cards, compact sticky header with drawer menu, touch targets >= `44px`.
- **Tablet (`640–1023px`):** 2-column grids, balanced hero split, horizontal filter bar.
- **Desktop (`1024px+`):** Max-width `1280px` (`max-w-7xl`), 12-column hero, 3–4 column product & gallery grids, sticky sidebar filters on Products.

## Interaction Model
- Instant visual feedback (`active:scale-[0.98]`, toast confirmation, live cart badge bump animation).
- Zero dead buttons: every CTA, link, icon, and footer item triggers a real route, modal, download, or verified external `tel:`/`mailto:`/`wa.me` action.

## Accessibility
- WCAG AA contrast across text/button pairs.
- Single semantic `<h1>` per page, proper landmark tags (`<header>`, `<nav>`, `<main>`, `<footer>`).
- Full keyboard support (`Tab`, `Enter`, `Space`, `Escape`, arrow keys in Lightbox) and visible `:focus-visible` outlines.
- `100%` descriptive `alt` text on images.

## Motion Choreography
- Compositor-only `transform` and `opacity` transitions (no `width`/`height`/`margin` animations).
- Subtle Ken Burns zoom on hero backdrop (disabled on Tier 1 low-end or `prefers-reduced-motion`).
- Scroll-linked reveal (`IntersectionObserver`, once per element) with crisp `cubic-bezier(0.22, 1, 0.36, 1)` easing.
