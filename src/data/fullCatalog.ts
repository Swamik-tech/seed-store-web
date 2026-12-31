export type DivisionKey = 'research' | 'hybrid' | 'veg' | 'certified' | 'forage';

export interface CatalogCrop {
  id: string;
  rawId: string;
  crop: string;
  localName: string;
  division: DivisionKey;
  featured: boolean;
  image: string;
  gallery: Array<{ label: string; src: string }>;
  varieties: string[];
  packSizes: string[];
  season: string;
  grade: string;
  duration: string;
  purity: string;
  highlights: string[];
}

export const DIVISION_META: Record<DivisionKey, { label: string; short: string; badgeClass: string; desc: string }> = {
  research: {
    label: 'Research Crops',
    short: 'Research',
    badgeClass: 'bg-forest-50 text-forest-800 border-forest-200',
    desc: 'High-yielding proprietary research varieties bred for Indian soil and climate.',
  },
  hybrid: {
    label: 'Hybrid Seeds',
    short: 'Hybrid',
    badgeClass: 'bg-harvest-50 text-harvest-600 border-harvest-100',
    desc: 'Vigorous F1 hybrids delivering compact earheads, uniform maturity, and top tonnage.',
  },
  veg: {
    label: 'Vegetable Seeds',
    short: 'Vegetable',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    desc: '28 commercial & kitchen vegetable crops with high germination and shelf life.',
  },
  certified: {
    label: 'C/S & Notified',
    short: 'Certified',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    desc: 'Government-notified and certified varieties with full lot-tagged traceability.',
  },
  forage: {
    label: 'Forage Products',
    short: 'Forage',
    badgeClass: 'bg-lime-50 text-lime-800 border-lime-200',
    desc: 'Multicut Bajra, SSG, Lucerne, and Oat for nutritious high-tonnage green fodder.',
  },
};

export const DIVISION_LABELS: Record<DivisionKey, string> = {
  "research": "Research Crop",
  "hybrid": "Hybrid Seed",
  "veg": "Vegetable Seed",
  "certified": "C/S & Notified",
  "forage": "Forage Product"
};

export const FULL_CATALOG: CatalogCrop[] = [
  {
    "id": "cat-barley-aalok",
    "rawId": "barley-aalok",
    "crop": "Barley",
    "localName": "Jau",
    "division": "research",
    "featured": true,
    "image": "./assets/catalog/barley-aalok.jpg",
    "gallery": [
      {
        "label": "Aalok (15 kg)",
        "src": "./assets/catalog/barley-aalok.jpg"
      },
      {
        "label": "Supremo (15 kg)",
        "src": "./assets/catalog/barley-aalok-g2.jpg"
      }
    ],
    "varieties": [
      "Aalok (Res.)",
      "Supremo (Res.)"
    ],
    "packSizes": [
      "15 kg Bag",
      "30 kg Bulk"
    ],
    "season": "Rabi",
    "grade": "Research Seed",
    "duration": "130–135 Days",
    "purity": "98% Min.",
    "highlights": [
      "Crop duration: 130–135 days",
      "Medium height plants resist lodging",
      "Heavy, lustrous grain with high tillering"
    ]
  },
  {
    "id": "cat-mustard-volkar-721",
    "rawId": "mustard-volkar-721",
    "crop": "Mustard",
    "localName": "Sarso",
    "division": "research",
    "featured": true,
    "image": "./assets/catalog/mustard-volkar-721.jpg",
    "gallery": [
      {
        "label": "Volkar-721",
        "src": "./assets/catalog/mustard-volkar-721.jpg"
      },
      {
        "label": "Volkar-711",
        "src": "./assets/catalog/mustard-volkar-721-g2.jpg"
      },
      {
        "label": "Volkar-771",
        "src": "./assets/catalog/mustard-volkar-721-g3.jpg"
      }
    ],
    "varieties": [
      "Volkar-711 (Res.)",
      "Volkar-721 (Res.)",
      "Volkar-771 (Res.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack",
      "5 kg Dealer Pack"
    ],
    "season": "Rabi",
    "grade": "Research Seed",
    "duration": "125–135 Days",
    "purity": "98% Min.",
    "highlights": [
      "High pod count & vigorous branching",
      "Higher oil percentage & bold grain",
      "Strong adaptability across Northern & Western India"
    ]
  },
  {
    "id": "cat-pearlmillet-ajuba-771",
    "rawId": "pearlmillet-ajuba-771",
    "crop": "Pearlmillet",
    "localName": "Bajra",
    "division": "hybrid",
    "featured": true,
    "image": "./assets/catalog/pearlmillet-ajuba-771.jpg",
    "gallery": [
      {
        "label": "Ajuba-771 (1 kg)",
        "src": "./assets/catalog/pearlmillet-ajuba-771.jpg"
      },
      {
        "label": "Ajuba-721 (1 kg)",
        "src": "./assets/catalog/pearlmillet-ajuba-771-g2.jpg"
      },
      {
        "label": "Pearl Millet Field",
        "src": "./assets/catalog/pearlmillet-ajuba-771-g3.jpg"
      }
    ],
    "varieties": [
      "Ajuba-711 (Hyb.)",
      "Ajuba-721 (Hyb.)",
      "Ajuba-771 (Hyb.)"
    ],
    "packSizes": [
      "1.5 kg Pack",
      "45 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Hybrid F1",
    "duration": "75–85 Days",
    "purity": "98% Min.",
    "highlights": [
      "Compact, heavy earheads with uniform grain filling",
      "High yield potential under rainfed & irrigated plots",
      "Strong stalk strength for grain + fodder value"
    ]
  },
  {
    "id": "cat-wheat-s521",
    "rawId": "wheat-s521",
    "crop": "Wheat",
    "localName": "Gehu",
    "division": "research",
    "featured": true,
    "image": "./assets/catalog/wheat-s521.jpg",
    "gallery": [],
    "varieties": [
      "S-521 (Res.)",
      "Savita (Res.)",
      "S-17 (Res.)"
    ],
    "packSizes": [
      "20 kg Bag",
      "40 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Research Seed",
    "duration": "120–130 Days",
    "purity": "98% Min.",
    "highlights": [
      "Disease-resistant research wheat (S-521)",
      "Rich nutritional profile & excellent grain taste",
      "Consistent bold grain fill across Rabi belt"
    ]
  },
  {
    "id": "cat-pea-bh-pencil",
    "rawId": "pea-bh-pencil",
    "crop": "Green Pea",
    "localName": "Matar",
    "division": "veg",
    "featured": true,
    "image": "./assets/catalog/pea-bh-pencil.jpg",
    "gallery": [],
    "varieties": [
      "BH-Pencil (Res.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "500 g Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Truthful Label",
    "duration": "65–75 Days",
    "purity": "98% Physical / Genetic",
    "highlights": [
      "Up to 10 sweet, tender natural green grains per pod",
      "Min. 70% germination, 98% physical & genetic purity",
      "Max 6% moisture, max 2% inert matter, nil weed seeds"
    ]
  },
  {
    "id": "cat-forage-bajra-amrut",
    "rawId": "forage-bajra-amrut",
    "crop": "Multicut Bajra Forage",
    "localName": "Chari Bajra",
    "division": "forage",
    "featured": true,
    "image": "./assets/catalog/forage-bajra-amrut.jpg",
    "gallery": [
      {
        "label": "Amrut (1 kg)",
        "src": "./assets/catalog/forage-bajra-amrut.jpg"
      },
      {
        "label": "Seven Star (Hyb.)",
        "src": "./assets/catalog/forage-bajra-amrut-g2.jpg"
      }
    ],
    "varieties": [
      "Multicut Amrut",
      "Multicut Seven Star (Hyb.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Multicut Forage",
    "duration": "Multicut (45d first cut)",
    "purity": "98% Min.",
    "highlights": [
      "Fast regeneration across multiple cuts",
      "Lush, palatable leafy green fodder for dairy cattle",
      "High biomass yield per acre"
    ]
  },
  {
    "id": "cat-coriander-ayustra",
    "rawId": "coriander-ayustra",
    "crop": "Coriander",
    "localName": "Dhaniya",
    "division": "veg",
    "featured": true,
    "image": "./assets/catalog/coriander-ayustra.jpg",
    "gallery": [],
    "varieties": [
      "Ayustra",
      "Kalmi Cut"
    ],
    "packSizes": [
      "500 g Pouch",
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Research Vegetable",
    "duration": "40–50 Days (Leaf)",
    "purity": "98% Min.",
    "highlights": [
      "Aromatic, vibrant green foliage",
      "Slow bolting for extended harvest window",
      "Ideal for fresh market & multi-cut leaf harvest"
    ]
  },
  {
    "id": "cat-veg-carrot",
    "rawId": "veg-carrot",
    "crop": "Carrot",
    "localName": "Gajar",
    "division": "veg",
    "featured": true,
    "image": "./assets/catalog/veg-carrot.jpg",
    "gallery": [],
    "varieties": [
      "Desi Red-01"
    ],
    "packSizes": [
      "500 g Pouch",
      "1 kg Pouch"
    ],
    "season": "Rabi",
    "grade": "Research Vegetable",
    "duration": "80–90 Days",
    "purity": "98% Min.",
    "highlights": [
      "Deep red crisp roots",
      "Sweet flavor for winter fresh markets",
      "Uniform root length & smooth skin"
    ]
  },
  {
    "id": "cat-res-cowpea",
    "rawId": "res-cowpea",
    "crop": "Cowpea",
    "localName": "Chawla",
    "division": "research",
    "featured": true,
    "image": "./assets/catalog/res-cowpea.jpg",
    "gallery": [
      {
        "label": "Selection-11",
        "src": "./assets/catalog/res-cowpea.jpg"
      },
      {
        "label": "RC-19 (5 kg)",
        "src": "./assets/catalog/res-cowpea-g2.jpg"
      }
    ],
    "varieties": [
      "Selection-11 (Res.)",
      "RC-19 (5 kg)",
      "Sel-70 (Res.)",
      "Gopinath"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Research Seed",
    "duration": "60–75 Days",
    "purity": "98% Min.",
    "highlights": [
      "Vigorous branching & long tender pods",
      "Dual-purpose grain & vegetable suitability"
    ]
  },
  {
    "id": "cat-res-moth",
    "rawId": "res-moth",
    "crop": "Moth Bean",
    "localName": "Moth",
    "division": "research",
    "featured": true,
    "image": "./assets/catalog/res-moth.jpg",
    "gallery": [],
    "varieties": [
      "Moti (Res.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Research Pulse",
    "duration": "65–75 Days",
    "purity": "98% Min.",
    "highlights": [
      "Hardy desert-belt pulse variety",
      "Reliable pod set under low rainfall"
    ]
  },
  {
    "id": "cat-res-taramira",
    "rawId": "res-taramira",
    "crop": "Taramira",
    "localName": "Taramira",
    "division": "research",
    "featured": true,
    "image": "./assets/catalog/res-taramira.jpg",
    "gallery": [],
    "varieties": [
      "RTM-1351 (Res.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Research Oilseed",
    "duration": "110–120 Days",
    "purity": "98% Min.",
    "highlights": [
      "Thrives in conserved soil moisture (कम पानी में भी उपज ज्यादा)",
      "Consistent oilseed performance in low-water regions"
    ]
  },
  {
    "id": "cat-cs-lentil",
    "rawId": "cs-lentil",
    "crop": "Certified Lentil",
    "localName": "Masoor (C/S)",
    "division": "certified",
    "featured": true,
    "image": "./assets/catalog/cs-lentil.jpg",
    "gallery": [],
    "varieties": [
      "L-4717",
      "L-4729",
      "Kota Masoor-1",
      "Kota Masoor-2",
      "Kota Masoor-3",
      "Kota Masoor-4"
    ],
    "packSizes": [
      "5 kg Pack",
      "10 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "115–125 Days",
    "purity": "98% Min.",
    "highlights": [
      "Complete Kota Masoor 1–4 & L-series lineup",
      "High protein winter pulse"
    ]
  },
  {
    "id": "cat-cs-methi",
    "rawId": "cs-methi",
    "crop": "Certified Methi",
    "localName": "Fenugreek (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-methi.jpg",
    "gallery": [],
    "varieties": [
      "RMT-1",
      "RMT-305",
      "RMT-352",
      "RMT-354"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "120–130 Days",
    "purity": "98% Min.",
    "highlights": [
      "Notified RMT spice fenugreek series",
      "High seed purity & aroma"
    ]
  },
  {
    "id": "cat-cs-guar",
    "rawId": "cs-guar",
    "crop": "Certified Guar",
    "localName": "Clusterbean (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RGC-936",
      "RGC-1003",
      "RGC-1033",
      "RGC-1002",
      "RGC-1066",
      "RGC-1017",
      "RGC-197",
      "RGC-986",
      "HG-365",
      "HG-2-20",
      "HG-563"
    ],
    "packSizes": [
      "5 kg Bag",
      "10 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Certified Seed",
    "duration": "90–105 Days",
    "purity": "98% Min.",
    "highlights": [
      "10 notified RGC & HG varieties",
      "Certified by RSSOPCA, Jaipur"
    ]
  },
  {
    "id": "cat-chilly-kiran",
    "rawId": "chilly-kiran",
    "crop": "Chilly",
    "localName": "Mirchi",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/chilly-kiran.jpg",
    "gallery": [
      {
        "label": "Kiran",
        "src": "./assets/catalog/chilly-kiran.jpg"
      },
      {
        "label": "Angle",
        "src": "./assets/catalog/chilly-kiran-g2.jpg"
      },
      {
        "label": "Ronak",
        "src": "./assets/catalog/chilly-kiran.jpg"
      }
    ],
    "varieties": [
      "Kiran",
      "Angle",
      "Ronak"
    ],
    "packSizes": [
      "10 g Pouch",
      "50 g Tin"
    ],
    "season": "Kharif",
    "grade": "Vegetable Seed",
    "duration": "60–70 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Uniform glossy green fruits with high pungency",
      "Heavy continuous bearing"
    ]
  },
  {
    "id": "cat-tomato-roman",
    "rawId": "tomato-roman",
    "crop": "Tomato",
    "localName": "Tamatar",
    "division": "veg",
    "featured": true,
    "image": "./assets/catalog/tomato-roman.jpg",
    "gallery": [
      {
        "label": "Roman-110",
        "src": "./assets/catalog/tomato-roman.jpg"
      },
      {
        "label": "Solenam-11",
        "src": "./assets/catalog/tomato-roman-g2.jpg"
      },
      {
        "label": "Cherry Tomato",
        "src": "./assets/catalog/tomato-roman-g3.jpg"
      },
      {
        "label": "Selection-11",
        "src": "./assets/catalog/tomato-roman-g2.jpg"
      }
    ],
    "varieties": [
      "Roman-110",
      "Solenam-11",
      "Cherry Tomato",
      "Selection-11"
    ],
    "packSizes": [
      "10 g Pouch",
      "50 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "65–75 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Firm, uniform red fruits with strong transport shelf-life",
      "High fruit set across clusters"
    ]
  },
  {
    "id": "cat-gram-vijay",
    "rawId": "gram-vijay",
    "crop": "Gram",
    "localName": "Chana",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/gram-vijay.jpg",
    "gallery": [],
    "varieties": [
      "Vijay (Res.)",
      "Abhishek (Res.)"
    ],
    "packSizes": [
      "15 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Research Seed",
    "duration": "130–135 Days",
    "purity": "98% Min.",
    "highlights": [
      "130–135 days crop duration (Vijay)",
      "2–3 heavy, bright grains per pod"
    ]
  },
  {
    "id": "cat-fenugreek-bh-gold",
    "rawId": "fenugreek-bh-gold",
    "crop": "Fenugreek",
    "localName": "Methi",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/fenugreek-bh-gold.jpg",
    "gallery": [],
    "varieties": [
      "BH Gold (Res.)"
    ],
    "packSizes": [
      "1 kg Pouch"
    ],
    "season": "Rabi",
    "grade": "Research Seed",
    "duration": "125–130 Days",
    "purity": "98% Min.",
    "highlights": [
      "125–130 days maturity duration",
      "Dense pod cluster count for higher yield"
    ]
  },
  {
    "id": "cat-hybrid-maize-bh241",
    "rawId": "hybrid-maize-bh241",
    "crop": "Maize",
    "localName": "Makka",
    "division": "hybrid",
    "featured": false,
    "image": "./assets/catalog/hybrid-maize-bh241.jpg",
    "gallery": [],
    "varieties": [
      "BH-241 (Hyb.)",
      "BH-221",
      "Tejsvi"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Hybrid F1",
    "duration": "90–100 Days",
    "purity": "98% Min.",
    "highlights": [
      "Strong cob filling with bold attractive grains",
      "Adaptable across Kharif & Rabi seasons"
    ]
  },
  {
    "id": "cat-res-clusterbean",
    "rawId": "res-clusterbean",
    "crop": "Clusterbean",
    "localName": "Guar",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-clusterbean.jpg",
    "gallery": [],
    "varieties": [
      "Tilak",
      "Gajab",
      "Green-821",
      "Greenstar"
    ],
    "packSizes": [
      "5 kg Bag",
      "10 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Research Seed",
    "duration": "90–100 Days",
    "purity": "98% Min.",
    "highlights": [
      "High cluster pod density",
      "Drought-tolerant arid-zone performance"
    ]
  },
  {
    "id": "cat-res-moong",
    "rawId": "res-moong",
    "crop": "Mungbean",
    "localName": "Moong",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-moong.jpg",
    "gallery": [],
    "varieties": [
      "Green Moti (Res.)"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Research Seed",
    "duration": "60–65 Days",
    "purity": "98% Min.",
    "highlights": [
      "Shining green uniform grains",
      "Early synchronous pod maturity"
    ]
  },
  {
    "id": "cat-res-sesame",
    "rawId": "res-sesame",
    "crop": "Sesame",
    "localName": "Til",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-sesame.jpg",
    "gallery": [],
    "varieties": [
      "White Gold"
    ],
    "packSizes": [
      "30 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Research Oilseed",
    "duration": "80–90 Days",
    "purity": "98% Min.",
    "highlights": [
      "Bright white bold seeds",
      "High oil recovery & market value"
    ]
  },
  {
    "id": "cat-res-sunflower",
    "rawId": "res-sunflower",
    "crop": "Sunflower",
    "localName": "Surajmukhi",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-sunflower.jpg",
    "gallery": [],
    "varieties": [
      "Surya-802"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Pack"
    ],
    "season": "Summer",
    "grade": "Research Oilseed",
    "duration": "90–100 Days",
    "purity": "98% Min.",
    "highlights": [
      "Well-filled wide head size",
      "High oil content"
    ]
  },
  {
    "id": "cat-res-soybean",
    "rawId": "res-soybean",
    "crop": "Soybean",
    "localName": "Soyabean",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-soybean.jpg",
    "gallery": [],
    "varieties": [
      "Yaman",
      "Kranti"
    ],
    "packSizes": [
      "10 kg Bag",
      "25 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Research Seed",
    "duration": "95–105 Days",
    "purity": "98% Min.",
    "highlights": [
      "High pod count per plant",
      "Strong lodging resistance"
    ]
  },
  {
    "id": "cat-res-cumin",
    "rawId": "res-cumin",
    "crop": "Cumin",
    "localName": "Jeera",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-cumin.jpg",
    "gallery": [],
    "varieties": [
      "Vijeta",
      "Sitara"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Seed Spice",
    "duration": "110–115 Days",
    "purity": "98% Min.",
    "highlights": [
      "High volatile oil aroma",
      "Popular across Gujarat & Rajasthan spice belts"
    ]
  },
  {
    "id": "cat-res-fennel",
    "rawId": "res-fennel",
    "crop": "Fennel",
    "localName": "Saunf / Sof",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-fennel.jpg",
    "gallery": [],
    "varieties": [
      "Vardan"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Seed Spice",
    "duration": "130–145 Days",
    "purity": "98% Min.",
    "highlights": [
      "Sweet bold green seeds",
      "Uniform umbel maturity"
    ]
  },
  {
    "id": "cat-res-isabgol",
    "rawId": "res-isabgol",
    "crop": "Isabgol",
    "localName": "Psyllium",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-isabgol.jpg",
    "gallery": [],
    "varieties": [
      "Vikrant",
      "Mohit"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Medicinal Seed",
    "duration": "110–120 Days",
    "purity": "98% Min.",
    "highlights": [
      "High husk recovery percentage",
      "Well-suited for arid Rabi cultivation"
    ]
  },
  {
    "id": "cat-res-castor",
    "rawId": "res-castor",
    "crop": "Castor",
    "localName": "Arandi",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-castor.jpg",
    "gallery": [],
    "varieties": [
      "Abhijay",
      "Udit"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Industrial Oilseed",
    "duration": "140–160 Days",
    "purity": "98% Min.",
    "highlights": [
      "Long compact spikes with high oil yield",
      "Adapted for Gujarat & Rajasthan"
    ]
  },
  {
    "id": "cat-res-groundnut",
    "rawId": "res-groundnut",
    "crop": "Groundnut",
    "localName": "Moongfali",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-groundnut.jpg",
    "gallery": [],
    "varieties": [
      "Mahi",
      "BRG Sona"
    ],
    "packSizes": [
      "10 kg Bag",
      "20 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Research Oilseed",
    "duration": "105–115 Days",
    "purity": "98% Min.",
    "highlights": [
      "Uniform well-filled pods",
      "High shelling percentage"
    ]
  },
  {
    "id": "cat-res-paddy",
    "rawId": "res-paddy",
    "crop": "Paddy",
    "localName": "Dhan",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-paddy.jpg",
    "gallery": [],
    "varieties": [
      "Garima",
      "Dharista"
    ],
    "packSizes": [
      "5 kg Bag",
      "10 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Cereal Seed",
    "duration": "115–125 Days",
    "purity": "98% Min.",
    "highlights": [
      "High panicle fertility",
      "Fine grain quality"
    ]
  },
  {
    "id": "cat-res-blackgram",
    "rawId": "res-blackgram",
    "crop": "Blackgram",
    "localName": "Urad",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-blackgram.jpg",
    "gallery": [],
    "varieties": [
      "Kiran"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Pulse Seed",
    "duration": "70–80 Days",
    "purity": "98% Min.",
    "highlights": [
      "Bold black grains",
      "Reliable yield across pulse belts"
    ]
  },
  {
    "id": "cat-hyb-ssg-chandani",
    "rawId": "hyb-ssg-chandani",
    "crop": "SSG (Sorghum Sudan Grass)",
    "localName": "Chari SSG",
    "division": "hybrid",
    "featured": false,
    "image": "./assets/catalog/hyb-ssg-chandani.jpg",
    "gallery": [],
    "varieties": [
      "Chandani-07 (Hyb.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Summer",
    "grade": "Hybrid Forage",
    "duration": "Multicut",
    "purity": "98% Min.",
    "highlights": [
      "Sweet, juicy stems with rapid multicut regrowth",
      "High green tonnage"
    ]
  },
  {
    "id": "cat-hyb-cucumber",
    "rawId": "hyb-cucumber",
    "crop": "Cucumber F1",
    "localName": "Kheera",
    "division": "hybrid",
    "featured": false,
    "image": "./assets/catalog/hyb-cucumber.jpg",
    "gallery": [],
    "varieties": [
      "Rotrex-F1",
      "Sujata",
      "Royal",
      "Ruchi"
    ],
    "packSizes": [
      "10 g Pouch",
      "50 g Pack"
    ],
    "season": "Summer",
    "grade": "Hybrid F1",
    "duration": "45–50 Days",
    "purity": "98% Min.",
    "highlights": [
      "Crisp uniform cylindrical fruits",
      "High marketable harvest"
    ]
  },
  {
    "id": "cat-veg-okra",
    "rawId": "veg-okra",
    "crop": "Okra",
    "localName": "Bhindi",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-okra.jpg",
    "gallery": [],
    "varieties": [
      "Savera",
      "Thresa"
    ],
    "packSizes": [
      "250 g Pouch",
      "500 g Pouch"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "45–50 Days",
    "purity": "98% Min.",
    "highlights": [
      "Tender dark-green five-ridged pods",
      "Short internodes for higher picking"
    ]
  },
  {
    "id": "cat-veg-brinjal",
    "rawId": "veg-brinjal",
    "crop": "Brinjal",
    "localName": "Baingan",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-brinjal.jpg",
    "gallery": [],
    "varieties": [
      "Akash",
      "Suraj",
      "Maharaja",
      "Black Nath"
    ],
    "packSizes": [
      "10 g Pouch",
      "50 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "60–65 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Glossy fruits across purple & black segments",
      "High cluster bearing"
    ]
  },
  {
    "id": "cat-veg-bittergourd",
    "rawId": "veg-bittergourd",
    "crop": "Bitter Gourd",
    "localName": "Karela",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-bittergourd.jpg",
    "gallery": [],
    "varieties": [
      "Koren",
      "Kohinoor",
      "Nano-9"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "55–60 Days",
    "purity": "98% Min.",
    "highlights": [
      "Attractive dark-green spiny fruits",
      "High female flower ratio"
    ]
  },
  {
    "id": "cat-veg-bottlegourd",
    "rawId": "veg-bottlegourd",
    "crop": "Bottle Gourd",
    "localName": "Ghiya / Lauki",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-bottlegourd.jpg",
    "gallery": [],
    "varieties": [
      "Komal",
      "Kanchan"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "55–65 Days",
    "purity": "98% Min.",
    "highlights": [
      "Uniform tender cylindrical fruits",
      "Vigorous vine growth"
    ]
  },
  {
    "id": "cat-veg-ridgegourd",
    "rawId": "veg-ridgegourd",
    "crop": "Ridge Gourd",
    "localName": "Toru / Turai",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-ridgegourd.jpg",
    "gallery": [],
    "varieties": [
      "Green Long",
      "High Star"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Kharif",
    "grade": "Vegetable Seed",
    "duration": "50–60 Days",
    "purity": "98% Min.",
    "highlights": [
      "Long straight green fruits",
      "Early picking & sustained yield"
    ]
  },
  {
    "id": "cat-veg-watermelon",
    "rawId": "veg-watermelon",
    "crop": "Watermelon",
    "localName": "Tarbuj",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-watermelon.jpg",
    "gallery": [],
    "varieties": [
      "Mandak-01",
      "Rider-295"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "75–85 Days",
    "purity": "98% Min.",
    "highlights": [
      "Crisp sweet deep-red flesh",
      "Tough rind for long-distance transport"
    ]
  },
  {
    "id": "cat-veg-muskmelon",
    "rawId": "veg-muskmelon",
    "crop": "Muskmelon",
    "localName": "Kharbuja",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-muskmelon.jpg",
    "gallery": [],
    "varieties": [
      "Kajri",
      "Trishul",
      "Madhur"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "70–80 Days",
    "purity": "98% Min.",
    "highlights": [
      "High sweetness & rich aroma",
      "Uniform fruit sizing"
    ]
  },
  {
    "id": "cat-veg-onion",
    "rawId": "veg-onion",
    "crop": "Onion",
    "localName": "Pyaj",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-onion.jpg",
    "gallery": [],
    "varieties": [
      "Selection-11"
    ],
    "packSizes": [
      "500 g Pouch",
      "1 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "110–120 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Uniform attractive bulbs",
      "Good storage keeping quality"
    ]
  },
  {
    "id": "cat-veg-radish",
    "rawId": "veg-radish",
    "crop": "Radish",
    "localName": "Muli",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-radish.jpg",
    "gallery": [],
    "varieties": [
      "Sel-21",
      "Sel-22"
    ],
    "packSizes": [
      "100 g Pouch",
      "500 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "40–45 Days",
    "purity": "98% Min.",
    "highlights": [
      "Snow-white crisp tapered roots",
      "Slow pithiness"
    ]
  },
  {
    "id": "cat-veg-cauliflower",
    "rawId": "veg-cauliflower",
    "crop": "Cauliflower",
    "localName": "Phool Gobhi",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-cauliflower.jpg",
    "gallery": [],
    "varieties": [
      "Solenam-70"
    ],
    "packSizes": [
      "10 g Pouch",
      "25 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "65–75 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Compact snow-white curds",
      "Good self-blanching foliage"
    ]
  },
  {
    "id": "cat-veg-cabbage",
    "rawId": "veg-cabbage",
    "crop": "Cabbage",
    "localName": "Patta Gobhi",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-cabbage.jpg",
    "gallery": [],
    "varieties": [
      "BH-01"
    ],
    "packSizes": [
      "10 g Pouch",
      "25 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "65–75 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Firm uniform round heads",
      "Excellent field holding capacity"
    ]
  },
  {
    "id": "cat-veg-palak",
    "rawId": "veg-palak",
    "crop": "Palak (Spinach)",
    "localName": "Palak",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-palak.jpg",
    "gallery": [],
    "varieties": [
      "Green Kranti"
    ],
    "packSizes": [
      "250 g Pouch",
      "1 kg Pack"
    ],
    "season": "Year-round",
    "grade": "Vegetable Seed",
    "duration": "30–35 Days",
    "purity": "98% Min.",
    "highlights": [
      "Broad succulent dark-green leaves",
      "Multiple rapid cuttings"
    ]
  },
  {
    "id": "cat-veg-pumpkin",
    "rawId": "veg-pumpkin",
    "crop": "Pumpkin",
    "localName": "Kaddu",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-pumpkin.jpg",
    "gallery": [],
    "varieties": [
      "Gopi",
      "Virat"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Kharif",
    "grade": "Vegetable Seed",
    "duration": "85–95 Days",
    "purity": "98% Min.",
    "highlights": [
      "Heavy uniform fruits with thick flesh",
      "High keeping quality"
    ]
  },
  {
    "id": "cat-veg-tinda",
    "rawId": "veg-tinda",
    "crop": "Tinda",
    "localName": "Tinda",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-tinda.jpg",
    "gallery": [],
    "varieties": [
      "Supreme",
      "Nano"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "50–55 Days",
    "purity": "98% Min.",
    "highlights": [
      "Tender light-green round fruits",
      "Early maturity"
    ]
  },
  {
    "id": "cat-veg-tarkakdi",
    "rawId": "veg-tarkakdi",
    "crop": "Tar-Kakdi",
    "localName": "Long Melon",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-tarkakdi.jpg",
    "gallery": [],
    "varieties": [
      "Royal",
      "Ruchi"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "50–55 Days",
    "purity": "98% Min.",
    "highlights": [
      "Crisp slender refreshing summer fruits",
      "High bearing"
    ]
  },
  {
    "id": "cat-veg-spongegourd",
    "rawId": "veg-spongegourd",
    "crop": "Sponge Gourd",
    "localName": "Gilki / Nenua",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-spongegourd.jpg",
    "gallery": [],
    "varieties": [
      "BH-Sponge",
      "Pusa Chikni"
    ],
    "packSizes": [
      "50 g Pouch",
      "100 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "50–55 Days",
    "purity": "98% Min.",
    "highlights": [
      "Smooth tender cylindrical fruits",
      "Continuous vine picking"
    ]
  },
  {
    "id": "cat-veg-kasturimethi",
    "rawId": "veg-kasturimethi",
    "crop": "Kasturi Methi",
    "localName": "Kasuri Fenugreek",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-kasturimethi.jpg",
    "gallery": [],
    "varieties": [
      "Kalyani",
      "Kasturi Special"
    ],
    "packSizes": [
      "100 g Pouch",
      "500 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "40–45 Days (Leaf)",
    "purity": "98% Min.",
    "highlights": [
      "Intensely aromatic dried-leaf spice",
      "Multiple rapid leaf harvests"
    ]
  },
  {
    "id": "cat-veg-beetroot",
    "rawId": "veg-beetroot",
    "crop": "Beet Root",
    "localName": "Chukandar",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-beetroot.jpg",
    "gallery": [],
    "varieties": [
      "Crimson Globe Sel."
    ],
    "packSizes": [
      "50 g Pouch",
      "250 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "60–70 Days",
    "purity": "98% Min.",
    "highlights": [
      "Deep crimson globe-shaped roots",
      "Sweet, tender, fiber-free flesh"
    ]
  },
  {
    "id": "cat-veg-turnip",
    "rawId": "veg-turnip",
    "crop": "Turnip",
    "localName": "Shalgam",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-turnip.jpg",
    "gallery": [],
    "varieties": [
      "Purple Top White"
    ],
    "packSizes": [
      "50 g Pouch",
      "250 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "45–55 Days",
    "purity": "98% Min.",
    "highlights": [
      "Uniform crisp roots with purple crown",
      "Fast winter maturity"
    ]
  },
  {
    "id": "cat-veg-capsicum",
    "rawId": "veg-capsicum",
    "crop": "Capsicum",
    "localName": "Shimla Mirch",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-capsicum.jpg",
    "gallery": [],
    "varieties": [
      "Green Wonder",
      "California Sel."
    ],
    "packSizes": [
      "10 g Pouch",
      "25 g Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "65–75 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Thick-walled blocky 4-lobed fruits",
      "High marketability & shelf life"
    ]
  },
  {
    "id": "cat-veg-clusterbean",
    "rawId": "veg-clusterbean",
    "crop": "Vegetable Guar",
    "localName": "Gawar Phali",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/res-clusterbean.jpg",
    "gallery": [],
    "varieties": [
      "Pusa Navbahar"
    ],
    "packSizes": [
      "250 g Pouch",
      "500 g Pack"
    ],
    "season": "Summer",
    "grade": "Vegetable Seed",
    "duration": "50–55 Days",
    "purity": "98% Min.",
    "highlights": [
      "Long tender fleshy green pods",
      "Single-stem high-density habit"
    ]
  },
  {
    "id": "cat-veg-frenchbean",
    "rawId": "veg-frenchbean",
    "crop": "French Bean",
    "localName": "Fransbean",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-frenchbean.jpg",
    "gallery": [],
    "varieties": [
      "Contender",
      "Arka Komal"
    ],
    "packSizes": [
      "250 g Pouch",
      "1 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Vegetable Seed",
    "duration": "50–55 Days",
    "purity": "98% Min.",
    "highlights": [
      "Stringless crisp green pods",
      "Bushy early-bearing plants"
    ]
  },
  {
    "id": "cat-veg-marigold",
    "rawId": "veg-marigold",
    "crop": "Marigold",
    "localName": "Genda Phool",
    "division": "veg",
    "featured": false,
    "image": "./assets/catalog/veg-marigold.jpg",
    "gallery": [],
    "varieties": [
      "African Orange",
      "Yellow Gold"
    ],
    "packSizes": [
      "10 g Pouch",
      "50 g Pack"
    ],
    "season": "Year-round",
    "grade": "Floriculture Seed",
    "duration": "55–65 DAT",
    "purity": "98% Min.",
    "highlights": [
      "Dense double-petal festive blooms",
      "Strong stem & uniform flower size"
    ]
  },
  {
    "id": "cat-hyb-sorghum",
    "rawId": "hyb-sorghum",
    "crop": "Hybrid Sorghum",
    "localName": "Jowar",
    "division": "hybrid",
    "featured": false,
    "image": "./assets/catalog/hyb-ssg-chandani.jpg",
    "gallery": [],
    "varieties": [
      "BH-Jowar 45"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Hybrid F1",
    "duration": "100–110 Days",
    "purity": "98% Min.",
    "highlights": [
      "Compact bold earheads with pearly grain",
      "Dual grain & dry fodder value"
    ]
  },
  {
    "id": "cat-hyb-sweetcorn",
    "rawId": "hyb-sweetcorn",
    "crop": "Sweet Corn F1",
    "localName": "Meetha Makka",
    "division": "hybrid",
    "featured": false,
    "image": "./assets/catalog/hyb-sweetcorn.jpg",
    "gallery": [],
    "varieties": [
      "Sugar-75"
    ],
    "packSizes": [
      "250 g Pouch",
      "1 kg Pack"
    ],
    "season": "Year-round",
    "grade": "Hybrid F1",
    "duration": "75–80 Days",
    "purity": "98% Min.",
    "highlights": [
      "Golden tender kernels with high brix sweetness",
      "Uniform cylindrical cobs"
    ]
  },
  {
    "id": "cat-res-pigeonpea",
    "rawId": "res-pigeonpea",
    "crop": "Pigeon Pea",
    "localName": "Arhar / Tur",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-pigeonpea.jpg",
    "gallery": [],
    "varieties": [
      "BH-Tur 11",
      "ICPL-87"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Research Pulse",
    "duration": "135–150 Days",
    "purity": "98% Min.",
    "highlights": [
      "Heavy podding on main & secondary branches",
      "Wilt-tolerant Kharif pulse"
    ]
  },
  {
    "id": "cat-res-rajma",
    "rawId": "res-rajma",
    "crop": "Rajma",
    "localName": "Red Kidney Bean",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-rajma.jpg",
    "gallery": [],
    "varieties": [
      "Amber Selection"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Research Pulse",
    "duration": "110–120 Days",
    "purity": "98% Min.",
    "highlights": [
      "Bold glossy red-speckled beans",
      "High winter pulse yield"
    ]
  },
  {
    "id": "cat-res-yellow-sarson",
    "rawId": "res-yellow-sarson",
    "crop": "Rapeseed (Yellow Sarson)",
    "localName": "Pili Sarson",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-yellow-sarson.jpg",
    "gallery": [],
    "varieties": [
      "S-31",
      "Long Gold"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Research Oilseed",
    "duration": "110–120 Days",
    "purity": "98% Min.",
    "highlights": [
      "High-oil yellow sarson grains",
      "Early Rabi maturity with bold siliquae"
    ]
  },
  {
    "id": "cat-res-lentil",
    "rawId": "res-lentil",
    "crop": "Research Lentil",
    "localName": "Masoor (Res.)",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/cs-lentil.jpg",
    "gallery": [],
    "varieties": [
      "BH-Baldev",
      "Ridan"
    ],
    "packSizes": [
      "5 kg Pack",
      "10 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Research Pulse",
    "duration": "115–125 Days",
    "purity": "98% Min.",
    "highlights": [
      "High-yielding research lentil lines",
      "Uniform bold grain & wilt tolerance"
    ]
  },
  {
    "id": "cat-res-linseed",
    "rawId": "res-linseed",
    "crop": "Linseed",
    "localName": "Alsi",
    "division": "research",
    "featured": false,
    "image": "./assets/catalog/res-linseed.jpg",
    "gallery": [],
    "varieties": [
      "RL-914"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Research Oilseed",
    "duration": "120–130 Days",
    "purity": "98% Min.",
    "highlights": [
      "High omega-3 oilseed percentage",
      "Thrives in conserved winter moisture"
    ]
  },
  {
    "id": "cat-cs-wheat",
    "rawId": "cs-wheat",
    "crop": "Certified Wheat",
    "localName": "Gehu (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RAJ-1482",
      "RAJ-3077",
      "RAJ-3765",
      "RAJ-4037",
      "RAJ-4079",
      "RAJ-4238",
      "C-306"
    ],
    "packSizes": [
      "20 kg Bag",
      "40 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "120–135 Days",
    "purity": "98% Min.",
    "highlights": [
      "7 high-performing RAJ & C-306 varieties",
      "Timely & late-sown options available"
    ]
  },
  {
    "id": "cat-cs-barley",
    "rawId": "cs-barley",
    "crop": "Certified Barley",
    "localName": "Jau (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RD-2035",
      "RD-2052",
      "PL-426",
      "BH-393",
      "DWRB-137",
      "BH-104"
    ],
    "packSizes": [
      "15 kg Bag",
      "30 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "125–135 Days",
    "purity": "98% Min.",
    "highlights": [
      "6 notified feed & malt barley lines",
      "Certified seed quality with lot traceability"
    ]
  },
  {
    "id": "cat-cs-mustard",
    "rawId": "cs-mustard",
    "crop": "Certified Mustard",
    "localName": "Sarso (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "Luxmi",
      "P. Bold",
      "P. Jai Kisan",
      "Rohini",
      "RH-30",
      "Varuna",
      "Giriraj"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "125–140 Days",
    "purity": "98% Min.",
    "highlights": [
      "7 widely trusted notified mustard varieties",
      "High oil yield & frost tolerance"
    ]
  },
  {
    "id": "cat-cs-gram",
    "rawId": "cs-gram",
    "crop": "Certified Gram",
    "localName": "Chana (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "GNG-1581",
      "GNG-2171",
      "GNG-2144",
      "CSJ-515",
      "C-235"
    ],
    "packSizes": [
      "30 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "130–140 Days",
    "purity": "98% Min.",
    "highlights": [
      "5 popular GNG, CSJ & C-235 chickpea lines",
      "Strong wilt tolerance & bold grain"
    ]
  },
  {
    "id": "cat-cs-desi-cotton",
    "rawId": "cs-desi-cotton",
    "crop": "Certified Desi Cotton",
    "localName": "Desi Kapas (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RG-8",
      "HD-123",
      "H-1098"
    ],
    "packSizes": [
      "450 g Packet",
      "2 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Certified Seed",
    "duration": "150–160 Days",
    "purity": "98% Min.",
    "highlights": [
      "Hardy short-staple Desi cotton lines",
      "Strong tolerance to sucking pests & dry spells"
    ]
  },
  {
    "id": "cat-cs-american-cotton",
    "rawId": "cs-american-cotton",
    "crop": "Certified American Cotton",
    "localName": "Narma Kapas (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "F-1861",
      "F-846",
      "H-1098"
    ],
    "packSizes": [
      "450 g Packet",
      "2 kg Pack"
    ],
    "season": "Kharif",
    "grade": "Certified Seed",
    "duration": "155–165 Days",
    "purity": "98% Min.",
    "highlights": [
      "High-boll-weight American Narma cotton",
      "Clean lint & uniform boll opening"
    ]
  },
  {
    "id": "cat-cs-moong",
    "rawId": "cs-moong",
    "crop": "Certified Moong",
    "localName": "Mungbean (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "SML-668",
      "IPM-02-063",
      "IPM-02-03"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Certified Seed",
    "duration": "60–65 Days",
    "purity": "98% Min.",
    "highlights": [
      "Notified short-duration green gram",
      "Suitable for Kharif & Summer catch cropping"
    ]
  },
  {
    "id": "cat-cs-moth",
    "rawId": "cs-moth",
    "crop": "Certified Moth",
    "localName": "Moth Bean (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RMO-40"
    ],
    "packSizes": [
      "2 kg Pack",
      "5 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Certified Seed",
    "duration": "65–70 Days",
    "purity": "98% Min.",
    "highlights": [
      "Early-maturing desert-belt notified moth",
      "High heat & drought resilience"
    ]
  },
  {
    "id": "cat-cs-groundnut",
    "rawId": "cs-groundnut",
    "crop": "Certified Groundnut",
    "localName": "Moongfali (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RG-510",
      "RG-578"
    ],
    "packSizes": [
      "10 kg Bag",
      "20 kg Bag"
    ],
    "season": "Kharif",
    "grade": "Certified Seed",
    "duration": "105–115 Days",
    "purity": "98% Min.",
    "highlights": [
      "Notified bunch & semi-spreading groundnut",
      "High oil & bold kernel recovery"
    ]
  },
  {
    "id": "cat-cs-taramira",
    "rawId": "cs-taramira",
    "crop": "Certified Taramira",
    "localName": "Taramira (C/S)",
    "division": "certified",
    "featured": false,
    "image": "./assets/catalog/cs-guar.jpg",
    "gallery": [],
    "varieties": [
      "RTM-1351"
    ],
    "packSizes": [
      "1 kg Pouch",
      "2 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Certified Seed",
    "duration": "110–120 Days",
    "purity": "98% Min.",
    "highlights": [
      "Notified low-moisture Rabi oilseed",
      "RSSOPCA Jaipur certified lot"
    ]
  },
  {
    "id": "cat-forage-ssg",
    "rawId": "forage-ssg",
    "crop": "Forage SSG",
    "localName": "Sorghum Sudan Grass",
    "division": "forage",
    "featured": false,
    "image": "./assets/catalog/hyb-ssg-chandani.jpg",
    "gallery": [],
    "varieties": [
      "Chandani",
      "Chandani-07 (Hyb.)"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Summer",
    "grade": "Forage Seed",
    "duration": "Multicut",
    "purity": "98% Min.",
    "highlights": [
      "Multicut green fodder with high leaf-to-stem ratio",
      "Excellent cattle digestibility"
    ]
  },
  {
    "id": "cat-forage-lucerne",
    "rawId": "forage-lucerne",
    "crop": "Lucerne",
    "localName": "Rijka",
    "division": "forage",
    "featured": false,
    "image": "./assets/catalog/forage-lucerne.jpg",
    "gallery": [],
    "varieties": [
      "T-9",
      "BH-Super",
      "B-H-3"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Forage Seed",
    "duration": "Multicut",
    "purity": "98% Min.",
    "highlights": [
      "High-protein winter green fodder",
      "Repeated cuts through the season"
    ]
  },
  {
    "id": "cat-forage-oat",
    "rawId": "forage-oat",
    "crop": "Forage Oat",
    "localName": "Jai",
    "division": "forage",
    "featured": false,
    "image": "./assets/catalog/forage-oat.jpg",
    "gallery": [],
    "varieties": [
      "Balwan",
      "Bali",
      "Madhu"
    ],
    "packSizes": [
      "5 kg Pack",
      "10 kg Bag"
    ],
    "season": "Rabi",
    "grade": "Forage Seed",
    "duration": "Multicut (60d)",
    "purity": "98% Min.",
    "highlights": [
      "High-energy winter green fodder",
      "Soft, sweet, leafy stems for dairy cattle"
    ]
  },
  {
    "id": "cat-forage-chikori",
    "rawId": "forage-chikori",
    "crop": "Forage Chikori",
    "localName": "Kasni",
    "division": "forage",
    "featured": false,
    "image": "./assets/catalog/forage-chikori.jpg",
    "gallery": [],
    "varieties": [
      "Uday",
      "One Way"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Forage Seed",
    "duration": "Multicut",
    "purity": "98% Min.",
    "highlights": [
      "High-palatability winter fodder companion",
      "Boosts milk yield when mixed with Berseem/Lucerne"
    ]
  },
  {
    "id": "cat-forage-berseem",
    "rawId": "forage-berseem",
    "crop": "Berseem",
    "localName": "Egyptian Clover",
    "division": "forage",
    "featured": false,
    "image": "./assets/catalog/forage-berseem.jpg",
    "gallery": [],
    "varieties": [
      "Mescavi",
      "Wardan"
    ],
    "packSizes": [
      "1 kg Pouch",
      "5 kg Pack"
    ],
    "season": "Rabi",
    "grade": "Forage Seed",
    "duration": "Multicut (4–5 cuts)",
    "purity": "98% Min.",
    "highlights": [
      "Lush, protein-rich winter dairy fodder",
      "Rapid regeneration after every cut"
    ]
  }
];

export const TOTAL_VARIETY_COUNT = FULL_CATALOG.reduce((sum, item) => sum + item.varieties.length, 0);

export function findCatalogCropById(id: string | undefined): CatalogCrop | undefined {
  if (!id) return undefined;
  return FULL_CATALOG.find((item) => item.id === id || item.rawId === id);
}
