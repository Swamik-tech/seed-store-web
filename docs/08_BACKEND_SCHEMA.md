# 08 — Backend, Services & Offline Strategy

## Architecture
The application is a zero-backend static SPA engineered for maximum speed, zero hosting cost, and offline resilience on slow rural connections.

## Dispatch & Lead Channels
1. **WhatsApp Deep Link (`https://wa.me/919660696352?text=...`)** — Pre-fills structured order/inquiry slips directly into WhatsApp.
2. **Email Intent (`mailto:bhseedscompany@gmail.com?subject=...&body=...`)** — Pre-populates user's mail client.
3. **Clipboard Copy (`navigator.clipboard.writeText`)** — With hidden-textarea fallback for older browsers.
4. **Print Slip (`window.print()`)** — Dedicated print stylesheet renders a crisp clean dispatch slip.

## Cache Tiers
- Static assets under `/assets/` served with Vite hashing/caching.
- `public/assets/` kept clean and lightweight (zero base64 multi-MB inline HTML bloat).
- Instant client-side state updates (<5 ms optimistic UI) committed to `localStorage`.

## Future Backend Hook
- Order and contact forms isolate payload creation in `src/utils/validation.ts`, making future REST API integration a single-file swap.
