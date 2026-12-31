# 03 — App Flow & Navigation Graph

## Primary Navigation (Matches `bajrangseeds.com`)
- **Home** (`#/`)
- **Products** (`#/products`, supports `?category=mustard|wheat|bajra`)
- **Gallery** (`#/gallery`)
- **About Us** (`#/about`)
- **Contact Us** (`#/contact`)

## Secondary & Utility Routes
- **Product Detail** (`#/products/:id`) — Deep-linkable from cards, search, quick-view, and QR codes (`#/products/:id?pack=1%20kg`).
- **Checkout / Order Slip** (`#/checkout`) — Accessible from Cart Drawer and Product Detail `Order Now`.
- **Privacy Policy** (`#/privacy`) & **Terms of Use** (`#/terms`) — Footer links.

## Global Overlays
- **Expandable Quick-Search Bar** (header toggle, live match list, keyboard `Enter`/`Esc`).
- **Wishlist Modal** (saved varieties, quick move to cart, remove).
- **Slide-Over Inquiry Cart Drawer** (pack list, qty `±`, copy summary, clear, checkout).
- **Quick-View Modal** (fast pack selection & add-to-cart without leaving catalog).
- **Side-by-Side Compare Modal** (up to 3 products comparing category, season, duration, key trait, pack sizes).
- **Gallery Lightbox Modal** (keyboard `ArrowLeft`/`ArrowRight`/`Esc` navigation).
- **Toast Stack** (non-blocking transient feedback).

## User Journeys
1. **Quick Quote Flow:** Home → Products → Filter `Mustard Seeds` → Add `Volkar 711` → Open Cart Drawer → Checkout → Fill details → Send via WhatsApp / Email / Copy / Print.
2. **Agronomic Verification Flow:** Products → Click `Ajuba 771` → Switch to `Morphology` tab → Run Acreage Seed Estimator (`3 acres`) → Check PIN code (`332404`) → Download QR SVG.
3. **Trust & Company Flow:** Home → About Us → Read founder story (`Shri Rakesh Kumar Kajla`) → Gallery → Inspect field photos in Lightbox → Contact Us → Submit inquiry form.

## Empty, Loading & Error States
- Route transitions show geometry-matched skeleton loader while lazy chunks resolve.
- Empty cart, empty wishlist, and zero-result product search display clear recovery CTAs.
- Unknown product ID shows a graceful `"Product Not Found"` view linking back to `/products`.
- Form errors show inline field-level messages (no browser `alert()`).
