# 09 — API & External Link Contracts

## External Integrations
| Target | Format | Notes |
|---|---|---|
| Primary Phone | `tel:+919660696352` | Fixed from broken live `tel:http://b+91-9660696352/b` |
| Secondary Phone | `tel:+919414390562` | Fixed from broken live `tel:http://+919414390562` |
| Email | `mailto:bhseedscompany@gmail.com` | Fixed from broken live `mailto:http://bbhseedscompany@gmail.com%20/b` |
| WhatsApp | `https://wa.me/919660696352?text=<encoded>` | Opens pre-filled order or contact inquiry |
| Google Maps Embed | `https://maps.google.com/maps?q=S.K.S.%20Industrial%20Area%2C%20Reengus%2C%20Sikar%2C%20Rajasthan&t=m&z=14&output=embed` | Corrected from live `parasrampura sirsa` mismatch |

## Client-Side Validation Contracts
- **Indian Mobile Number:** `/^[6-9]\d{9}$/` (after stripping `+91`, spaces, dashes).
- **Email:** `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`.
- **Indian PIN Code:** `/^[1-9]\d{5}$/`.
- **Name / Message:** Trimmed non-empty length checks with inline error feedback.

## Hash Deep-Link Contract
- Product QR code encodes: `<origin><pathname>#/products/<productId>?pack=<encodedPack>`
- Store filter deep link: `#/products?category=mustard|wheat|bajra`
