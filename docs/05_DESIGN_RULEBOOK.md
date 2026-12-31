# 05 — Design Rulebook & Tokens

## Color Tokens (`src/index.css` & `tailwind.config.js`)
| Token | Hex | Usage |
|---|---|---|
| `--forest-900` | `#0e261c` | Utility bar, dark textured CTA, footer |
| `--forest-800` | `#143628` | Primary brand buttons, active states |
| `--forest-700` | `#194533` | Primary button hover |
| `--forest-600` | `#1f543e` | Secondary borders/accents |
| `--forest-50` | `#eef5f1` | Soft tinted badges, nav active pill |
| `--harvest-500` | `#c9933b` | Highlight CTAs, badges, selected pack |
| `--harvest-400` | `#d8a64d` | Icons & highlights on dark panels |
| `--harvest-50` | `#fbf6ec` | Soft warm accent badge fill |
| `--stone-bg` | `#f6f4ee` | Global page background |
| `--linen` | `#fbfaf6` | Elevated card background |
| `--ink` | `#171e1b` | Primary body/heading text |

## Typography Scale
- Display font: `Plus Jakarta Sans` (600, 700, 800) — tight tracking (`-0.02em`).
- Body font: `Inter` (400, 500, 600, 700).
- Minimum body text: `14px` (`text-sm`), labels/captions: `11px–12px`.

## Spacing, Radii & Depth
- Spacing rhythm: `4px / 8px` Tailwind scale (`p-4`, `p-6`, `gap-5`, `py-12`, `py-16`).
- Smooth rounded geometry: Cards `rounded-2xl`/`rounded-3xl`, buttons/inputs `rounded-xl`, badges `rounded-md`/`rounded-full`.
- Tonal depth: `1px solid` hairline borders (`border-stone-200/90`) + crisp subtle shadows (`shadow-sm`, hover `shadow-md`) instead of heavy blur shadows.

## UI Guardrails
- No emojis in UI chrome — use Lucide icons exclusively.
- No lorem ipsum, no fake reviews, no placeholder `#` links.
- No nested blur cards on Tier 1 low-end hardware.
- Keep `object-cover object-top` on all human portrait photos.
