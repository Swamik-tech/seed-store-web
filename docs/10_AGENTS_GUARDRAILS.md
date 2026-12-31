# 10 — Agent & Engineering Guardrails

## Coding Rules
- TypeScript `strict: true` — zero `any` in application logic.
- Functional React components with clear props interfaces.
- Reusable components and single-source-of-truth data files under `src/data/`.
- Batch DOM reads cleanly; never mutate DOM outside React refs/portals.

## Banned Anti-Patterns
- Never use `cdn.tailwindcss.com` or `unpkg.com` runtime CDNs.
- Never ship lorem ipsum, `"Hello world!"`, fake testimonials, or `#` stub links.
- Never copy-paste wrong crop traits (e.g., `"High Oil Content"` on Bajra or Wheat).
- Never use `alert()`, `confirm()`, or `prompt()`.
- Never animate `width`, `height`, `top`, `left`, or `margin`.
- Never use emojis in UI chrome (use `lucide-react`).
- Never call `URL.revokeObjectURL()` synchronously right after `link.click()`.
- Never leave original workspace files outside `bajrang-seeds-web/` modified.

## Verification Standards
- Run `npx.cmd tsc --noEmit` and `npm.cmd run build` cleanly before completing.
- Verify live served pages render with zero console errors and zero broken asset requests.
