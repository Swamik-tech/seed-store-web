# 12 — Platform & Browser Integrations

## Native Web APIs Used
- **Clipboard API** (`navigator.clipboard.writeText`) with hidden `<textarea>` fallback.
- **Blob & Object URL API** for downloading crisp ISO-18004 QR SVG files (revoked cleanly after a `1500 ms` delay).
- **IntersectionObserver API** for low-overhead scroll reveals (unobserves after first intersection).
- **matchMedia API** for `prefers-reduced-motion` detection inside `deviceProfile.ts`.
- **Print Media API** (`window.print()` + `@media print` styling) for crisp order/inquiry slips.
- **localStorage API** wrapped in safe `try/catch` blocks.

## Embedded External Resources
- **Google Fonts** (`Plus Jakarta Sans`, `Inter`) with `display=swap` and clean `system-ui` fallback.
- **Google Maps iframe** on `/contact` (lazy loaded via `loading="lazy"` with direct external link fallback).

## Pure-JS ISO-18004 QR Generator (`src/utils/qrCode.ts`)
Zero third-party dependency QR generator supporting byte mode, versions `1–10`, EC Level `L`, Mask `0`, generating crisp inline `<svg shape-rendering="crispEdges">`.
