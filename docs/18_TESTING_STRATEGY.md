# 18 — Testing Strategy

## Automated Checks
1. **Type Safety:** `npx.cmd tsc --noEmit` (strict mode, zero errors).
2. **Production Build:** `npm.cmd run build` (Rollup/Vite bundle verification, chunk budget inspection).
3. **Content Integrity Scan:** Verify `dist/` & `src/` contain zero `(cid:`, zero `lorem ipsum`, zero `themepure.net`, zero `tel:http://`, zero `mailto:http://`, zero `/wp/wp-content/`.
4. **Asset Verification:** Confirm every referenced `/assets/...` path exists in `dist/assets/`.
5. **Logic Checks:** Test QR SVG generator output, validators (mobile/PIN/email), and acreage seed calculator via Node script.

## Manual & Low-End Verification
- Test all 8 routes (`#/`, `#/products`, `#/products/volkar-711`, `#/gallery`, `#/about`, `#/contact`, `#/checkout`, `#/privacy`, `#/terms`).
- Test keyboard navigation on Lightbox, Quick-Search, Modals (`Escape`, arrows, focus).
- Verify mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) layouts.
- Verify reduced-motion fallback respects `prefers-reduced-motion: reduce`.
