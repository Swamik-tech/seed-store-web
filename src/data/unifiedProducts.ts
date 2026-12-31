import { DIVISION_META, FULL_CATALOG, type DivisionKey } from './fullCatalog';
import { PRODUCTS as OFFICIAL_PRODUCTS, type Product as OfficialProduct } from './products';

export type UnifiedDivision = 'official' | DivisionKey;

export interface UnifiedProduct {
  id: string;
  name: string;
  crop: string;
  localName: string;
  division: DivisionKey;
  divisionLabel: string;
  badgeClass: string;
  isOfficial: boolean;
  featured: boolean;
  season: string;
  duration: string;
  purity: string;
  grade: string;
  image: string;
  gallery: Array<{ label: string; src: string }>;
  varieties: string[];
  packSizes: string[];
  defaultPack: string;
  highlights: string[];
  summary: string;
  seedRatePerAcreKg: number;
}

const DEFAULT_SEED_RATES: Record<DivisionKey, number> = {
  research: 4,
  hybrid: 2,
  veg: 0.5,
  certified: 10,
  forage: 5,
};

function fromOfficial(p: OfficialProduct): UnifiedProduct {
  const div: DivisionKey = p.division === 'Hybrid Products' ? 'hybrid' : 'research';
  return {
    id: p.id,
    name: p.name,
    crop: p.crop,
    localName: p.hindiName,
    division: div,
    divisionLabel: p.categoryLabel,
    badgeClass: 'bg-harvest-50 text-harvest-600 border-harvest-100',
    isOfficial: true,
    featured: true,
    season: p.season,
    duration: p.duration,
    purity: p.purity,
    grade: p.division === 'Hybrid Products' ? 'Hybrid F1' : 'Research Seed',
    image: p.image,
    gallery: [{ label: p.name, src: p.image }],
    varieties: [p.name],
    packSizes: p.packSizes,
    defaultPack: p.defaultPack,
    highlights: p.highlights,
    summary: p.summary,
    seedRatePerAcreKg: p.seedRatePerAcreKg,
  };
}

const officialItems: UnifiedProduct[] = OFFICIAL_PRODUCTS.map(fromOfficial);

// Convert full catalog entries; exclude exact 3 duplicate entries already shown as individual official live cards
const SKIP_RAW_IDS = new Set(['mustard-volkar-721', 'pearlmillet-ajuba-771']);

const catalogItems: UnifiedProduct[] = FULL_CATALOG.filter((c) => !SKIP_RAW_IDS.has(c.rawId)).map(
  (c) => {
    const meta = DIVISION_META[c.division];
    // For Wheat, keep additional research varieties (Savita, S-17) so nothing is duplicated
    const varieties =
      c.rawId === 'wheat-s521' ? c.varieties.filter((v) => !/s-521/i.test(v)) : c.varieties;
    const isWheatExtra = c.rawId === 'wheat-s521';
    return {
      id: c.rawId,
      name: isWheatExtra ? 'Wheat (Savita & S-17)' : c.crop,
      crop: c.crop,
      localName: c.localName,
      division: c.division,
      divisionLabel: meta.label,
      badgeClass: meta.badgeClass,
      isOfficial: false,
      featured: c.featured,
      season: c.season,
      duration: c.duration,
      purity: c.purity,
      grade: c.grade,
      image: c.image,
      gallery: c.gallery.length ? c.gallery : [{ label: c.crop, src: c.image }],
      varieties: varieties.length ? varieties : c.varieties,
      packSizes: c.packSizes,
      defaultPack: c.packSizes[0] || 'Standard Pack',
      highlights: c.highlights,
      summary: `${c.grade} — ${c.highlights.join('. ')}.`,
      seedRatePerAcreKg:
        c.rawId === 'wheat-s521' ? 40 : c.rawId === 'barley-aalok' ? 30 : DEFAULT_SEED_RATES[c.division],
    };
  }
);

export const UNIFIED_PRODUCTS: UnifiedProduct[] = [...officialItems, ...catalogItems];

export const PRODUCT_DIVISION_TABS: ReadonlyArray<{ id: 'all' | UnifiedDivision; label: string }> = [
  { id: 'all', label: 'All Crops' },
  { id: 'official', label: 'Official 7' },
  { id: 'research', label: 'Research Crops' },
  { id: 'hybrid', label: 'Hybrid Seeds' },
  { id: 'veg', label: 'Vegetable Seeds' },
  { id: 'certified', label: 'C/S & Notified' },
  { id: 'forage', label: 'Forage Products' },
];

export const PRODUCT_SEASONS = ['all', 'Rabi', 'Kharif', 'Summer', 'Year-round'] as const;

export const TOTAL_UNIFIED_VARIETIES = UNIFIED_PRODUCTS.reduce(
  (sum, item) => sum + item.varieties.length,
  0
);

export function findUnifiedProduct(id: string | undefined): UnifiedProduct | undefined {
  if (!id) return undefined;
  return UNIFIED_PRODUCTS.find((item) => item.id === id);
}

export function parseWeightKg(packLabel: string): number {
  const n = packLabel.trim().toLowerCase();
  const v = parseFloat(n);
  if (!Number.isFinite(v) || v <= 0) return 1;
  if (n.includes('kg')) return v;
  if (n.includes('g')) return v / 1000;
  return v;
}

export { DIVISION_META };
