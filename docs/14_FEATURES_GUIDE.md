# 14 — Feature Specifications

## F1. Home Showcase (`HomePage.tsx`)
- Hero banner (`Since 1998`, `High Quality Hybrid Seeds`) with real field banner (`hero-field.jpeg`), smooth Ken Burns motion (tier-gated), dual CTAs, and 3 floating flagship pack previews.
- About Bajrang Hybrid Seeds intro with `28 Years of Experience` badge, `about-collage.png`, and 4 offering pills (`Vegetable Seeds`, `Cereal Crops`, `Oil Seeds`, `Research Seeds`).
- R&D spotlight with `rd-seeds.jpeg` and key quality pillars.
- 3 Seed Divisions (`Hybrid Products`, `Research Products`, `Forage Products`) using real live-site artwork.
- Interactive Featured Products grid (fixes live `"No product Found"` bug!) with category tabs (`All`, `Mustard Seeds`, `Wheat Seeds`, `Bajra Seeds`).
- Regional Farming Trust section (`Sikar`, `Chomu`, `Ajmer`, `Alwar`) paired with real field photos (zero fake quotes!).
- Quick Support CTA band with phone, email, WhatsApp, and online quote links.

## F2. Products Catalog (`ProductsPage.tsx`)
- Filter tabs matching `bajrangseeds.com/products/`: `All`, `Mustard Seeds`, `Wheat Seeds`, `Bajra Seeds`.
- Live search across name, crop, highlights, morphology traits.
- Sort (`Featured`, `Name A–Z`, `Name Z–A`).
- Grid vs Table view toggle.
- Quick-View modal, Wishlist toggle, Compare toggle (up to 3 varieties), inline Cart stepper (`Add to Inquiry` / `− qty +`).
- Recently Viewed strip.

## F3. Product Detail (`ProductDetailPage.tsx`)
- Pack selector (`500 g`, `1 kg`, `5 kg`), Quantity stepper, Add to Cart, Order Now, Wishlist toggle.
- 4 Tabs: `Morphological Characters` (cleaned data, zero `(cid:XXX)`, zero `TypeError`!), `Acreage Seed Estimator` (calculates kg & packs per acre based on crop seed rate), `PIN Dispatch Check` (validates 6-digit Indian PIN), `Storage & Sowing`.
- Live ISO-18004 QR SVG card encoding deep link to product + selected pack, with `Download QR SVG` & `Copy Link`.
- Related products section.

## F4. Gallery (`GalleryPage.tsx`)
- All 21 verified `bajrangseeds.com/gallery/` field photos with masonry-friendly responsive grid, descriptive `alt` text, keyboard-accessible Lightbox (`Esc`, `ArrowLeft`, `ArrowRight`), prev/next controls, photo counter.

## F5. About Us (`AboutPage.tsx`)
- Exact company story (`Founded in 1998`), Founder profile (`Shri Rakesh Kumar Kajla` with real field photo `object-top`), `Collaborative Approach` text, and `Recognition & Awards` (`Quality Design 2025`, `Best Seeds Award 2024`, `Best Quality 2025`, `Top Class In Service 2024`).

## F6. Contact Us (`ContactPage.tsx`)
- Fixed `tel:`/`mailto:` links, address (`S.K.S. Industrial Area, Reengus, Sikar, Rajasthan`), primary & secondary numbers (`+91-9660696352`, `+91-9414390562`), validated inquiry form (Name, Email, Phone, Subject, Message) generating reference `INQ-XXXXX` with WhatsApp/Email/Copy actions, Reengus Google Map iframe.

## F7. Cart Drawer, Compare, Wishlist & Checkout Slip (`CheckoutPage.tsx`)
- Persistent `localStorage` cart, qty `±`, copy summary, clear.
- Checkout validates buyer name, 10-digit Indian mobile, city/district, state, 6-digit PIN, delivery & settlement mode → generates `BH-XXXXXX` dispatch slip with **Send on WhatsApp**, **Send via Email**, **Copy Slip**, **Print Slip**.
