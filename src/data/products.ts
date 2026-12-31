export type ProductCategory = 'mustard' | 'wheat' | 'bajra';

export interface MorphologyRow {
  trait: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  crop: string;
  hindiName: string;
  category: ProductCategory;
  categoryLabel: string;
  division: 'Research Products' | 'Hybrid Products';
  season: 'Rabi' | 'Kharif';
  duration: string;
  purity: string;
  packSizes: string[];
  defaultPack: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  highlights: string[];
  summary: string;
  seedRatePerAcreKg: number;
  morphologyTitle: string;
  morphology: MorphologyRow[];
  recommendedZones: string;
}

export const CATEGORY_FILTERS: ReadonlyArray<{ id: 'all' | ProductCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'mustard', label: 'Mustard Seeds' },
  { id: 'wheat', label: 'Wheat Seeds' },
  { id: 'bajra', label: 'Bajra Seeds' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'volkar-711',
    name: 'Volkar 711',
    crop: 'Mustard',
    hindiName: 'Sarso',
    category: 'mustard',
    categoryLabel: 'Research Mustard Seed',
    division: 'Research Products',
    season: 'Rabi',
    duration: '120–125 Days',
    purity: '98% Min.',
    packSizes: ['500 g', '1 kg', '5 kg'],
    defaultPack: '1 kg',
    image: './assets/products/volkar-711.jpeg',
    imageWidth: 880,
    imageHeight: 1157,
    highlights: [
      'High Yield Potential',
      'High Oil Content',
      'Excellent Disease Resistance (Frost & White Rust)',
    ],
    summary:
      'Vigorous Rabi research mustard delivering 6–7 primary and 18–20 secondary branches with heavy pod bearing and bold grain weight.',
    seedRatePerAcreKg: 1.5,
    morphologyTitle: 'Mustard Variety Volkar-711',
    morphology: [
      { trait: 'Plant Height', value: '150–180 cm' },
      { trait: 'Maturity', value: '120–125 Days' },
      { trait: 'Primary Branches', value: '6–7 Branches' },
      { trait: 'Secondary Branches', value: '18–20 Branches' },
      { trait: 'Pods Per Branch', value: '45–50' },
      { trait: 'Grains Per Pod', value: '17–19' },
      { trait: 'Grain Weight (1000 Grains)', value: '6–7 g' },
      { trait: 'Disease Tolerance', value: 'Frost and White Rust' },
      { trait: 'Yield Potential', value: '2300–2400 kg/ha' },
    ],
    recommendedZones: 'Rajasthan',
  },
  {
    id: 'volkar-721',
    name: 'Volkar 721',
    crop: 'Mustard',
    hindiName: 'Sarso',
    category: 'mustard',
    categoryLabel: 'Research Mustard Seed',
    division: 'Research Products',
    season: 'Rabi',
    duration: '85–95 Days',
    purity: '98% Min.',
    packSizes: ['500 g', '1 kg', '5 kg'],
    defaultPack: '1 kg',
    image: './assets/products/volkar-721.jpeg',
    imageWidth: 879,
    imageHeight: 1157,
    highlights: [
      'High Yield Potential',
      'High Oil Content (42%)',
      'Early Maturity & Bold Lustrous Black Seed',
    ],
    summary:
      'Compact early-maturing Rabi mustard with bold lustrous black grain, strong oil percentage, and ideal adaptability to timely sowing.',
    seedRatePerAcreKg: 1.5,
    morphologyTitle: 'Mustard Variety Volkar-721',
    morphology: [
      { trait: 'Plant Height', value: '90–100 cm' },
      { trait: 'Sowing Time / Season', value: 'Rabi' },
      { trait: 'Days to Maturity', value: '85–95 Days' },
      { trait: 'Leaf Colour', value: 'Green' },
      { trait: 'Oil Content', value: '42%' },
      { trait: 'Seed Size', value: 'Bold' },
      { trait: 'Seed Colour', value: 'Lustrous Black' },
      { trait: 'Average Yield', value: '1400–1500 kg/ha' },
      { trait: 'Seed Rate', value: '1.50 kg/acre' },
      { trait: 'Spacing', value: '40–45 cm row × 10–25 cm plant' },
    ],
    recommendedZones: 'Rajasthan',
  },
  {
    id: 'volkar-771',
    name: 'Volkar 771',
    crop: 'Mustard',
    hindiName: 'Sarso',
    category: 'mustard',
    categoryLabel: 'Research Mustard Seed',
    division: 'Research Products',
    season: 'Rabi',
    duration: '95–100 Days',
    purity: '98% Min.',
    packSizes: ['500 g', '1 kg', '5 kg'],
    defaultPack: '1 kg',
    image: './assets/products/volkar-771.jpeg',
    imageWidth: 880,
    imageHeight: 1157,
    highlights: [
      'High Yield Potential',
      'Premium Oil Content (46%)',
      'Excellent Disease Resistance & Low Seed Rate',
    ],
    summary:
      'Top oil-content research mustard producing bold lustrous brown seeds at an economical 1.25 kg/acre seed rate.',
    seedRatePerAcreKg: 1.25,
    morphologyTitle: 'Mustard Variety Volkar-771',
    morphology: [
      { trait: 'Plant Height', value: '110–120 cm' },
      { trait: 'Sowing Time / Season', value: 'Rabi' },
      { trait: 'Days to Maturity', value: '95–100 Days' },
      { trait: 'Leaf Colour', value: 'Green' },
      { trait: 'Oil Content', value: '46%' },
      { trait: 'Seed Size', value: 'Bold' },
      { trait: 'Seed Colour', value: 'Lustrous Brown' },
      { trait: 'Average Yield', value: '1500–1600 kg/ha' },
      { trait: 'Seed Rate', value: '1.25 kg/acre' },
      { trait: 'Spacing', value: '40–45 cm row × 10–25 cm plant' },
    ],
    recommendedZones: 'Rajasthan',
  },
  {
    id: 'ajuba-711',
    name: 'Ajuba 711',
    crop: 'Bajra',
    hindiName: 'Pearl Millet',
    category: 'bajra',
    categoryLabel: 'Research Hybrid Bajra Seed',
    division: 'Hybrid Products',
    season: 'Kharif',
    duration: '80–90 Days',
    purity: '98% Min.',
    packSizes: ['1.5 kg Pack', '45 kg Bag'],
    defaultPack: '1.5 kg Pack',
    image: './assets/products/ajuba-711.jpeg',
    imageWidth: 461,
    imageHeight: 542,
    highlights: [
      'High Grain & Fodder Yield Potential',
      'Tolerant to Downy Mildew',
      'Strong Cylindrical Solid Stems',
    ],
    summary:
      'Robust Kharif hybrid pearl millet with tall cylindrical stems, bristled earheads, and dependable tolerance to downy mildew.',
    seedRatePerAcreKg: 1.75,
    morphologyTitle: 'Bajra Hybrid Ajuba-711',
    morphology: [
      { trait: 'Plant Height', value: '180–225 cm' },
      { trait: 'Maturity', value: '80–90 Days' },
      { trait: 'Stem Type', value: 'Cylindrical Solid' },
      { trait: 'Leaf', value: 'Light Green, Medium' },
      { trait: 'Anther Colour', value: 'Yellow, Earhead with Bristles' },
      { trait: 'Seed Colour', value: 'Grey Brown' },
      { trait: 'Disease Tolerance', value: 'Tolerant to Downy Mildew' },
      { trait: '1000 Seed Weight', value: '14–16 g' },
      { trait: 'Seed Size', value: 'Medium, Globular' },
      { trait: 'Yield Potential', value: '20–22 qtls/hectare' },
      { trait: 'Sowing Period', value: '15 June – 15 July' },
      { trait: 'Seed Rate', value: '4–4.5 kg/hectare' },
    ],
    recommendedZones: 'Rajasthan',
  },
  {
    id: 'ajuba-721',
    name: 'Ajuba 721',
    crop: 'Bajra',
    hindiName: 'Pearl Millet',
    category: 'bajra',
    categoryLabel: 'Research Hybrid Bajra Seed',
    division: 'Hybrid Products',
    season: 'Kharif',
    duration: '75–80 Days',
    purity: '98% Min.',
    packSizes: ['1.5 kg Pack', '45 kg Bag'],
    defaultPack: '1.5 kg Pack',
    image: './assets/products/ajuba-721.jpeg',
    imageWidth: 449,
    imageHeight: 555,
    highlights: [
      'Early Maturity (75–80 Days)',
      '4–6 Productive Tillers per Plant',
      'Bold Round Whitish-Grey Grains',
    ],
    summary:
      'Fast-maturing erect hybrid bajra with semi-compact conical earheads, positive panicle exertion, and uniform bold grain set.',
    seedRatePerAcreKg: 1.5,
    morphologyTitle: 'Bajra Hybrid Ajuba-721',
    morphology: [
      { trait: 'Plant Height', value: '180–185 cm' },
      { trait: 'Plant Habit', value: 'Erect' },
      { trait: 'Days to 50% Flowering', value: '45–50 Days' },
      { trait: 'Days to Maturity', value: '75–80 Days' },
      { trait: 'Tillers per Plant', value: '4–6' },
      { trait: 'Earhead Shape', value: 'Conical' },
      { trait: 'Earhead Compactness', value: 'Semi-compact' },
      { trait: 'Seed Size & Colour', value: 'Bold Round, Whitish Grey' },
      { trait: 'Panicle Exertion', value: 'Positive' },
      { trait: 'Plant Pigmentation', value: 'Dark Green' },
      { trait: '1000 Grain Weight', value: '14 g' },
      { trait: 'Bristle', value: 'Absent' },
    ],
    recommendedZones: 'Rajasthan',
  },
  {
    id: 'ajuba-771',
    name: 'Ajuba 771',
    crop: 'Bajra',
    hindiName: 'Pearl Millet',
    category: 'bajra',
    categoryLabel: 'Research Hybrid Bajra Seed',
    division: 'Hybrid Products',
    season: 'Kharif',
    duration: '80–85 Days',
    purity: '98% Min.',
    packSizes: ['1.5 kg Pack', '45 kg Bag'],
    defaultPack: '1.5 kg Pack',
    image: './assets/products/ajuba-771.jpeg',
    imageWidth: 456,
    imageHeight: 547,
    highlights: [
      'High Yielding Erect Hybrid',
      '4–6 Productive Tillers per Plant',
      'Semi-Compact Conical Earheads',
    ],
    summary:
      'Flagship hybrid bajra bred for strong dark-green canopy, uniform conical earheads, and bold round whitish-grey grain quality.',
    seedRatePerAcreKg: 1.5,
    morphologyTitle: 'Bajra Hybrid Ajuba-771',
    morphology: [
      { trait: 'Plant Height', value: '185–190 cm' },
      { trait: 'Plant Habit', value: 'Erect' },
      { trait: 'Days to 50% Flowering', value: '50–55 Days' },
      { trait: 'Days to Maturity', value: '80–85 Days' },
      { trait: 'Tillers per Plant', value: '4–6' },
      { trait: 'Earhead Shape', value: 'Conical' },
      { trait: 'Earhead Compactness', value: 'Semi-compact' },
      { trait: 'Seed Size & Colour', value: 'Bold Round, Whitish Grey' },
      { trait: 'Panicle Exertion', value: 'Positive' },
      { trait: 'Plant Pigmentation', value: 'Dark Green' },
      { trait: '1000 Grain Weight', value: '14 g' },
      { trait: 'Bristle', value: 'Absent' },
    ],
    recommendedZones: 'Rajasthan',
  },
  {
    id: 'wheat-s-521',
    name: 'Wheat S 521',
    crop: 'Wheat',
    hindiName: 'Gehu',
    category: 'wheat',
    categoryLabel: 'Research Wheat Seed',
    division: 'Research Products',
    season: 'Rabi',
    duration: '115–120 Days',
    purity: '98% Min.',
    packSizes: ['20 kg Bag', '40 kg Bag'],
    defaultPack: '20 kg Bag',
    image: './assets/products/wheat-s521.jpeg',
    imageWidth: 874,
    imageHeight: 1280,
    highlights: [
      'High Yield Potential (12–18 Tillers/Plant)',
      '12.5% Protein Content & Lustrous Amber Grain',
      'Stiff Straw & Resistant to All Types of Rust',
    ],
    summary:
      'Lodging-resistant dwarf research wheat featuring dense 13–14 cm spikes, 52–58 seeds per spike, heavy 46 g test weight, and full rust resistance.',
    seedRatePerAcreKg: 40,
    morphologyTitle: 'Wheat Variety S-521',
    morphology: [
      { trait: 'Plant Height', value: '80–85 cm' },
      { trait: 'Days to Heading', value: '45–50 Days' },
      { trait: 'Days to Maturity', value: '115–120 Days' },
      { trait: 'Foliage Colour', value: 'Medium Green' },
      { trait: 'Ear Shape & Density', value: 'Oblong, Dense' },
      { trait: 'Ear Length', value: '13–14 cm' },
      { trait: 'Tillers per Plant', value: '12–18' },
      { trait: 'Seeds per Spike', value: '52–58' },
      { trait: '1000-Seed Weight', value: '46 g' },
      { trait: 'Grain Colour', value: 'Amber, Lustrous' },
      { trait: 'Protein Content', value: '12.5%' },
      { trait: 'Stiff Straw (Lodging Resistance)', value: 'Yes' },
      { trait: 'Disease Resistance', value: 'Resistant to all types of rust' },
      { trait: 'Biotic Stress Reaction', value: 'Resistant' },
    ],
    recommendedZones: 'Rajasthan',
  },
];

export function findProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

export function parsePackWeightKg(packLabel: string): number {
  const normalized = packLabel.trim().toLowerCase();
  const value = parseFloat(normalized);
  if (!Number.isFinite(value) || value <= 0) return 1;
  if (normalized.includes('kg')) return value;
  if (normalized.includes('g')) return value / 1000;
  return value;
}
