# 07 — Client Storage & Data Schema

## Local-First `localStorage` Keys
No backend database is required; all user selections persist locally with safe `try/catch` guards.

| Key | Schema | Purpose |
|---|---|---|
| `bh_cart_v1` | `Array<{ key: string; productId: string; name: string; categoryLabel: string; packSize: string; image: string; qty: number }>` | Inquiry cart items keyed by `${productId}::${packSize}` |
| `bh_wishlist_v1` | `string[]` | Saved product IDs |
| `bh_recent_v1` | `string[]` (max 6) | Recently viewed product IDs |
| `bh_orders_v1` | `Array<{ ref: string; createdAt: string; summary: string; totalPacks: number }>` (max 20) | Saved client-side inquiry slips for user reference |
| `bh_newsletter_v1` | `string[]` | Submitted newsletter emails (deduplicated) |

## Static Catalog Schema (`src/data/products.ts`)
```ts
interface Product {
  id: string;
  name: string;
  crop: string;
  category: 'mustard' | 'wheat' | 'bajra';
  categoryLabel: string;
  division: 'Hybrid Products' | 'Research Products' | 'Forage Products';
  season: 'Rabi' | 'Kharif';
  duration: string;
  packSizes: string[];
  defaultPack: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  highlights: string[];
  summary: string;
  seedRatePerAcreKg: number;
  purity: string;
  morphologyTitle: string;
  morphology: Array<{ trait: string; value: string }>;
  liveSiteNote?: string;
}
```

## Migration & Integrity
- Corrupted JSON in `localStorage` safely resets to empty defaults without crashing the app.
- Zero raw `(cid:XXX)` PDF artifacts remain in any morphology row.
