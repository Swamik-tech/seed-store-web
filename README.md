<div align="center">
  <h1>Bajrang Hybrid Seeds Company — E-Commerce &amp; Agronomic Catalog</h1>
  <p><strong>Zero-backend React 18 + TypeScript + Tailwind CSS storefront with 83 crop varieties, 104 morphological tables, ISO-18004 QR SVG generator, and Rajasthan dispatch slip builder.</strong></p>
  <p><em>Recommended GitHub Repo Name:</em> <code>seed-store-web</code> (or <code>bajrang-seeds-web</code>)</p>
</div>

---

## 15-Second Overview
A fast, hardware-tiered rebuild of **Bajrang Hybrid Seeds Company** (`bajrangseeds.com`, Reengus, Rajasthan — *Since 1998*), replacing legacy multi-bundle WordPress pages with a single code-split Vite SPA. Features live rolling-wheel header search, grid/table catalog views, botanical morphology specifications, an Acreage Seed Estimator, a 6-digit Rajasthan PIN delivery checker, and printable/WhatsApp-ready dispatch slips.

---

## Visuals & Demo

| Homepage Preview | Catalog & Filters | Product Details & QR |
| :---: | :---: | :---: |
| <img src="screenshots/home-preview.png" width="320" alt="Homepage Preview" /> | *(Add `screenshots/catalog.png`)* | *(Add `screenshots/product-detail.png`)* |

> See [`screenshots/README.md`](screenshots/README.md) to add additional screenshots (`catalog.png`, `product-detail.png`) and a 20–30s `demo.mp4`.

---

## Key Features
- **Unified Catalog (`83` Crops)**: Combines 7 flagship packs (`Volkar 711/721/771`, `Ajuba 711/721/771`, `Wheat S 521`) with 76 additional varieties across Research, Hybrid, Vegetable, Certified/Notified, and Forage divisions.
- **Rolling Expanding Header Search**: Lazy-loaded index, ghost-text `Tab` completion, keyboard navigation, and `localStorage` search history.
- **Agronomic & Technical Tools**:
  - **104 Botanical Morphology Tables** with breeder attribution & fuzzy alias matching.
  - **Acreage Seed Estimator** (`acres × seedRatePerAcreKg / packWeightKg`) with one-click cart quantity apply.
  - **Rajasthan PIN Delivery Checker** (`30xxx–34xxx`) and **pure-JS ISO-18004 QR SVG generator** (Reed-Solomon ECC) with SVG download.
- **Local-First Cart & Inquiry Checkout**: Cart, Wishlist, Side-by-Side Compare (up to 3), Recently Viewed, and validated Checkout Slip (`WhatsApp`, `Email`, `Copy`, `Print`).

---

## Tech Stack
- **Frontend**: React 18, TypeScript `^5.7.2`, Tailwind CSS `^3.4.17`, Lucide React `^0.468.0`, Vite `^6.0.5`.
- **Hosting**: Static-ready (`base: './'`, Netlify `_headers` & `_redirects`).

---

## Quickstart
See [`REQUIREMENTS.md`](REQUIREMENTS.md) for all dependencies.

```bash
cp .env.example .env
npm install
npm run dev
```

Build for production:
```bash
npm run build
```
🌐 **Live Website Demo:** [Click here to view Bajrang Seeds Live](https://bajrangseedstore.netlify.app/)

