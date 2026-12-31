# 19 — Debugging Protocol

## Common Issues & Triage
1. **PowerShell blocks `npm` / `npx`:** Invoke `npm.cmd` and `npx.cmd` instead.
2. **Missing image (`404`):** Check relative path starts with `/assets/...` (matches `public/assets/...`).
3. **QR SVG doesn't download:** Ensure `URL.revokeObjectURL()` runs inside `setTimeout(..., 1500)`, never synchronously after `a.click()`.
4. **TypeScript errors after editing data:** Run `npx.cmd tsc --noEmit` to identify exact mismatched fields.
5. **Scroll reveal stays hidden:** Ensure `Reveal` checks `IntersectionObserver` availability and falls back to `visible = true` when unavailable or when `deviceProfile.reducedMotion` is true.
6. **Cart persistence errors:** Confirm `localStorage` calls stay wrapped in `try/catch`.
