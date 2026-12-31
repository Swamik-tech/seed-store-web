# 01 — Product Requirements Document (PRD)

## Project Name
Bajrang Hybrid Seeds Company (`bajrangseeds.com` Modern Rebuild)

## Problem Statement
The live WordPress site (`https://bajrangseeds.com/`) suffers from heavy theme bloat (29–33 CSS and 29–31 JS files per page), broken `tel:`/`mailto:` links, a `404` staging footer logo, a mismatched Google Map query (`parasrampura sirsa` vs `Reengus`), missing `<h1>` on Home, empty `"No product Found"` featured products, lorem ipsum/demo leftovers, copy-pasted `"High Oil Content"` attributes on Bajra and Wheat, zero alt texts in WordPress media, and no working inquiry cart or interactive seed tools.

## Target Users
- **Farmers & Growers** across Rajasthan (Sikar, Chomu, Ajmer, Alwar) and India looking for verified Mustard, Hybrid Bajra, and Wheat seed packs and sowing guidance.
- **Agro-Dealers & Distributors** requesting bulk quotes, pack sizes (`500 g`, `1 kg`, `5 kg`), and direct WhatsApp/phone/email ordering.
- **Agronomists & Visitors** verifying company heritage (since 1998), leadership (Shri Rakesh Kumar Kajla), field performance gallery, and botanical morphology specifications.

## Core Features
1. **Home Page (`/`)** — Official hero (`Since 1998`, `High Quality Hybrid Seeds`), `28 Years of Experience` story, core seed categories (`Vegetable Seeds`, `Cereal Crops`, `Oil Seeds`, `Research Seeds`), Research & Development overview, 3 product divisions (`Hybrid`, `Research`, `Forage`), live interactive Featured Products showcase (all 7 varieties), regional field highlights (`Sikar`, `Chomu`, `Ajmer`, `Alwar`), quick support CTA, working newsletter signup.
2. **Products Catalog & Detail (`/products`, `/products/:slug`)** — Exact 7 varieties from `bajrangseeds.com` (`Volkar 711`, `Volkar 721`, `Volkar 771`, `Ajuba 711`, `Ajuba 721`, `Ajuba 771`, `Wheat S 521`), filter tabs (`All`, `Mustard Seeds`, `Wheat Seeds`, `Bajra Seeds`), live search, sorting, Grid/Table toggle, Quick-View modal, Side-by-Side Compare (up to 3), detailed product page with pack selector (`500 g | 1 kg | 5 kg`), qty stepper, cleaned morphological spec table, Acreage Seed Estimator, 6-digit PIN dispatch checker, Label & Storage guide, and pure-JS ISO-18004 QR SVG download/copy.
3. **Field Gallery (`/gallery`)** — All 21 verified `bajrangseeds.com` field photos plus hero banner view, responsive masonry/grid layout, keyboard-accessible Lightbox (`Esc`, `ArrowLeft`, `ArrowRight`).
4. **About Us (`/about`)** — Founding story (1998), founder profile (`Shri Rakesh Kumar Kajla`), Collaborative Approach narrative, and awards (`Quality Design 2025`, `Best Seeds Award 2024`, `Best Quality 2025`, `Top Class In Service 2024`).
5. **Contact Us (`/contact`)** — Fixed `tel:`/`mailto:` links, Reengus office address, interactive Contact Form with validation, WhatsApp/Email/Copy slip options, and Reengus Sikar Rajasthan Google Map embed.
6. **Inquiry Cart & Checkout Slip (`/checkout`)** — Slide-over cart drawer persisted in `localStorage`, wishlist modal, order slip generator (`BH-XXXXXX`) with **WhatsApp deep link (`wa.me/919660696352`)**, **Email (`mailto:`)**, **Copy Slip**, and **Print Slip**.
7. **Legal Pages (`/privacy`, `/terms`)** — Clean Privacy Policy and Terms views.

## Non-Goals
- Server-side payment gateway processing or live ERP inventory API (no backend provided; operates local-first with instant WhatsApp/Email/Print dispatch slips).
- Carrying over untouched demo pages (`/service/`, `/blog/`, `"Hello world!"`, lorem ipsum copy).

## Measurable Success Metrics
- `0` TypeScript errors, `0` Vite build errors, `0` console/runtime errors.
- `0` broken images (`404`) and `100%` `alt` text coverage.
- First-load JS bundle < `100 KB` gzipped (code-split routes).
- Smooth `60 FPS` compositor-only animations (`transform`/`opacity`) and full mobile/tablet/desktop responsiveness.
