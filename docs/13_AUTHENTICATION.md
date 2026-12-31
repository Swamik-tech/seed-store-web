# 13 — Authentication, Security & Privacy

## Authentication
Not required for public browsing and quote/inquiry slip generation. Zero user passwords or sensitive credentials are stored.

## Privacy Controls
- No analytics trackers, ad pixels, or third-party cookies.
- Cart, wishlist, recently viewed products, newsletter emails, and order slip copies remain strictly in the visitor's browser `localStorage`.
- Dedicated `/privacy` and `/terms` views explain local storage, inquiry submissions, and seed handling disclaimers.

## Hardening Measures
- All dynamic values rendered via React JSX (automatic HTML escaping).
- No `innerHTML` injection; QR SVG rendered as declarative React/safe encoded string from deterministic integers only.
- Clean external anchor tags (`rel="noopener noreferrer"` on `target="_blank"`).
