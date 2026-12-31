# 16 — Step-by-Step Build Checklist

1. [x] Copy verified assets into `public/assets/{brand,products,gallery}` (`37` files).
2. [x] Clean `(cid:XXX)` ligatures for all 7 live varieties (`Volkar 711/721/771`, `Ajuba 711/721/771`, `Wheat S 521`).
3. [x] Write docs `01`–`19` + `README.md`.
4. [ ] Create config files (`package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `index.html`).
5. [ ] Run `npm.cmd install`.
6. [ ] Write `src/index.css`, `src/data/*`, `src/utils/*`, `src/hooks/*`.
7. [ ] Write `src/components/*`.
8. [ ] Write `src/pages/*` and `src/App.tsx`, `src/main.tsx`.
9. [ ] Run `npx.cmd tsc --noEmit` and `npm.cmd run build` (zero errors).
10. [ ] Verify asset URLs, absence of `(cid:` / lorem ipsum / broken `tel:`/`mailto:`, and bundle size.
11. [ ] Start live preview/dev server and report URL to user.
