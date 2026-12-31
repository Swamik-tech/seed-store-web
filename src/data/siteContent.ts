export const SITE = {
  brandName: 'Bajrang Hybrid Seeds Company',
  shortName: 'Bajrang Seeds',
  tagline: 'Since 1998',
  yearsExperience: 28,
  heroHeadline: 'High Quality Hybrid Seeds',
  heroSubline:
    'Trusted Research Mustard, Hybrid Bajra, Wheat, Vegetable, Certified & Forage seeds developed for reliable germination, strong field performance, and higher productivity across Rajasthan.',
  founderName: 'Shri Rakesh Kumar Kajla',
  founderDisplay: 'Mr. Rakesh Kumar Kajla',
  founderTitle: 'Founder',
  addressShort: 'S.K.S. Industrial Area, Reengus',
  addressFull: 'S.K.S. Industrial Area, Reengus, Sikar, Rajasthan',
  phonePrimaryDisplay: '+91-9660696352',
  phonePrimaryHref: 'tel:+919660696352',
  phoneSecondaryDisplay: '+91-9414390562',
  phoneSecondaryHref: 'tel:+919414390562',
  whatsappNumber: '919660696352',
  email: 'bhseedscompany@gmail.com',
  emailHref: 'mailto:bhseedscompany@gmail.com',
  logoSrc: './assets/brand/bhsl-logo.png',
  heroImageSrc: './assets/brand/hero-field.jpeg',
  aboutCollageSrc: './assets/brand/about-collage.jpeg',
  rdImageSrc: './assets/brand/rd-seeds.jpeg',
  founderImageSrc: './assets/brand/founder-rakesh-kajla.jpeg',
  awardImageSrc: './assets/brand/award-badge.png',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=S.K.S.%20Industrial%20Area%2C%20Reengus%2C%20Sikar%2C%20Rajasthan&t=m&z=14&output=embed&iwloc=near',
  mapDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=S.K.S.+Industrial+Area,+Reengus,+Sikar,+Rajasthan',
  copyright: '© 2026 Bajrang Hybrid Seeds Company. All Rights Reserved.',
} as const;

export const ABOUT_COPY = {
  paragraphs: [
    'Founded in 1998, Bajrang Hybrid Seeds Company has been dedicated to delivering high-quality hybrid seeds that support better farming and higher agricultural productivity across Rajasthan.',
    'What started as a small initiative in Rajasthan has grown into a trusted name in the seed industry. Under the leadership of Shri Rakesh Kumar Kajla, the company was established with a vision to provide farmers with reliable, high-yielding seeds capable of performing in diverse and challenging climatic conditions.',
    'Over the years, Bajrang Hybrid Seeds has earned the trust of farmers through consistent quality, innovation, and commitment to agriculture. Based in Reengus, Sikar, Rajasthan, our modern production facility combines traditional agricultural knowledge with advanced seed technology to develop resilient and performance-driven hybrid seeds.',
  ],
  collaborativeApproach: [
    'At Bajrang Hybrid Seeds Company, we believe that successful farming begins with strong partnerships. We work closely with farmers, distributors, agricultural experts, and research professionals to understand evolving agricultural challenges and deliver innovative seed solutions.',
    'Through continuous knowledge sharing, field support, and farmer-focused guidance, we help maximize crop productivity, improve sustainability, and contribute to the long-term growth of the agricultural community. Our collaborative approach ensures that every seed we develop is backed by expertise, trust, and a commitment to farmer success.',
  ],
} as const;

export const OFFERINGS = [
  'Vegetable Seeds',
  'Cereal Crops',
  'Oil Seeds',
  'Research Seeds',
] as const;

export interface DivisionItem {
  id: 'hybrid' | 'research' | 'forage';
  title: string;
  image: string;
  description: string;
  targetRoute: string;
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'hybrid',
    title: 'Hybrid Products',
    image: './assets/brand/division-hybrid.png',
    description:
      'High-vigour hybrid seed lines bred for uniform maturity, strong standability, and dependable yield across semi-arid and irrigated soils.',
    targetRoute: '/products?category=hybrid',
  },
  {
    id: 'research',
    title: 'Research Products',
    image: './assets/brand/division-research.png',
    description:
      'Performance-tested research Mustard and Wheat selections combining disease resilience, bold grain quality, and consistent seasonal returns.',
    targetRoute: '/products?category=research',
  },
  {
    id: 'forage',
    title: 'Forage Products',
    image: './assets/brand/division-forage.png',
    description:
      'Multicut Bajra, SSG, Lucerne, Oat, and Berseem engineered for nutritious high-tonnage green fodder for dairy and livestock farming.',
    targetRoute: '/products?category=forage',
  },
];

export const SEASON_GUIDE = [
  {
    id: 'Rabi',
    title: 'Rabi Season',
    window: 'Oct – Dec Sowing',
    crops: 'Mustard (Volkar), Wheat (S-521), Barley (Aalok), Gram, Lentil, Fenugreek, Pea',
    badgeClass: 'bg-forest-50 text-forest-800 border-forest-200',
  },
  {
    id: 'Kharif',
    title: 'Kharif Season',
    window: 'Jun – Aug Sowing',
    crops: 'Hybrid Bajra (Ajuba), Maize, Guar, Cowpea, Moth, Moong, Groundnut, Cotton',
    badgeClass: 'bg-harvest-50 text-harvest-600 border-harvest-100',
  },
  {
    id: 'Summer',
    title: 'Summer Season',
    window: 'Feb – Apr Sowing',
    crops: 'Cucumber F1, Okra, Bitter Gourd, Bottle Gourd, Watermelon, Muskmelon, SSG',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'Year-round',
    title: 'Year-Round',
    window: 'Multi-Season Windows',
    crops: 'Sweet Corn F1, Palak (Spinach), Marigold',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
] as const;

export const QUALITY_STANDARDS = [
  {
    metric: '98%',
    title: 'Physical Purity Min.',
    detail: 'Cleaned and graded at Reengus with max 2% inert matter and strict seed lot inspection.',
  },
  {
    metric: '98%',
    title: 'Genetic Purity Min.',
    detail: 'Uniform crop stand, predictable maturity window, and true-to-type grain traits.',
  },
  {
    metric: '≤6%',
    title: 'Controlled Moisture',
    detail: 'Conditioned for strong germination retention through the entire pack validity period.',
  },
] as const;

export const RD_HIGHLIGHTS = [
  {
    title: 'Multi-Location Field Trials',
    detail: 'Evaluated across Rajasthan soil and climate zones before commercial pack release.',
  },
  {
    title: 'Genetic & Physical Purity',
    detail: 'Strict seed cleaning, grading, and moisture checks at our Reengus facility.',
  },
  {
    title: 'Disease & Climate Resilience',
    detail: 'Focused on downy mildew, rust, and frost tolerance for lower crop risk.',
  },
  {
    title: 'Farmer-First Support',
    detail: 'Direct agronomic guidance on sowing window, seed rate, and crop spacing.',
  },
] as const;

export const AWARDS = [
  { year: '2025', title: 'Quality Design' },
  { year: '2024', title: 'Best Seeds Award' },
  { year: '2025', title: 'Best Quality' },
  { year: '2024', title: 'Top Class In Service' },
] as const;

export const REGIONAL_PRESENCE = [
  {
    name: 'Kishan',
    region: 'Sikar',
    focus: 'Research Mustard & Bajra Field Belt',
    image: './assets/gallery/bajrang-seeds-fields-6.jpeg',
    alt: 'Standing mustard and crop field demonstration in Sikar region',
  },
  {
    name: 'Vikram',
    region: 'Chomu',
    focus: 'Irrigated Rabi Wheat & Mustard Growers',
    image: './assets/gallery/bajrang-seeds-fields-10.jpeg',
    alt: 'Healthy irrigated crop stand representing Chomu region',
  },
  {
    name: 'Mohan',
    region: 'Ajmer',
    focus: 'Semi-Arid Hybrid Pearl Millet Zone',
    image: './assets/gallery/bajrang-seeds-fields-12.jpeg',
    alt: 'Uniform seed crop trial plot representing Ajmer region',
  },
  {
    name: 'Rajesh',
    region: 'Alwar',
    focus: 'High-Oilseed Mustard Production Area',
    image: './assets/gallery/bajrang-seeds-fields-15.jpeg',
    alt: 'Flowering mustard field representing Alwar region',
  },
] as const;

export const FAQS = [
  {
    q: 'How can I place an order or get dealer pricing?',
    a: 'Add your required seed packs and quantities to the Inquiry Cart, complete the Checkout slip, and send it directly to us on WhatsApp (+91-9660696352) or email (bhseedscompany@gmail.com) for instant rate confirmation.',
  },
  {
    q: 'What pack sizes are available?',
    a: 'Pack sizes follow RSSOPCA (Rajasthan State Seed & Organic Production Certification Agency) labelling and packaging guidelines. Options vary by crop: official mustard 500 g / 1 kg / 5 kg; Ajuba bajra 1.5 kg pack / 45 kg bag; wheat 20 kg / 40 kg; barley 15 kg / 30 kg; maize 1 kg / 5 kg; research gram (chana) 15 kg and certified gram 30 kg; methi BH Gold 1 kg, certified RMT methi 1 kg / 2 kg; sesame (til) 30 kg. Always check the exact options shown on each product page before ordering.',
  },
  {
    q: 'How fast is dispatch from Reengus, Rajasthan?',
    a: 'Orders within Sikar, Jaipur, and nearby Rajasthan hubs typically dispatch within 24–48 hours. Bulk transport (biltee) bookings across Rajasthan take 3–5 business days.',
  },
  {
    q: 'Where can I check botanical & morphological specifications?',
    a: 'Open any product detail page (Volkar 711/721/771, Ajuba 711/721/771, or Wheat S 521) and select the "Morphological Characters" tab to view clean height, maturity, oil/protein, disease tolerance, and yield traits.',
  },
  {
    q: 'How should sealed seed packs be stored before sowing?',
    a: 'Purchase sealed intact packs only and store them in a cool, dry, well-ventilated room away from moisture and direct sunlight. Use seeds promptly once opened. Treated seeds are strictly for sowing.',
  },
] as const;

export const OFFICES = [
  {
    type: 'Processing & Conditioning Plant',
    city: 'Reengus, Rajasthan',
    address: 'I-84, S.K.S. Industrial Area, Reengus – 332404, Sikar, Rajasthan',
    note: 'Seed cleaning, grading, moisture control, and regional dispatch hub.',
  },
  {
    type: 'Registered Office',
    city: 'Jaipur, Rajasthan',
    address: '#104, First Floor, Vijay Laxmi Tower, Central Spine, Vidhyadhar Nagar, Jaipur, Rajasthan',
    note: 'Corporate registration, certification liaison, and Rajasthan administration.',
  },
  {
    type: 'Branch & Production Office',
    city: 'Hyderabad, Telangana',
    address: 'Sai Nagar, Chaitanyapuri, Hyderabad, Telangana',
    note: 'R&D coordination, breeding trials, and R&D and breeding trial support.',
  },
] as const;

export const COMPLIANCE_NOTES = [
  'Conforms to minimum seed purity limits under the Indian Seeds Act 1968.',
  'Certified seed lots are certified by the Rajasthan State Seed & Organic Production Certification Agency (RSSOPCA), Jaipur.',
  'Sealed tags list Class of Seed, Stage, Lot No., Net Weight, Moisture %, Packing Date, and MRP.',
  'Purchase intact sealed packs only — store in a cool, dry place away from direct moisture.',
  'Treated seeds are strictly for sowing purposes — never for food, feed, or oil extraction.',
] as const;

export const LEADERSHIP = [
  {
    name: 'Shri Rakesh Kumar Kajla',
    role: 'Founder',
    detail:
      'Established Bajrang Hybrid Seeds Company in 1998 in Rajasthan with a focus on dependable, high-yielding seeds for Rajasthan’s diverse climatic conditions.',
  },
  {
    name: 'Dr. Sheesh Ram Badsra (Ph.D.)',
    role: 'Plant Breeder',
    detail:
      'Leads varietal morphology documentation, breeding trial evaluation, and agronomic trait profiling across the company portfolio.',
  },
] as const;

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact Us' },
] as const;
