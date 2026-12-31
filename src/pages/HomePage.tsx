import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { TrustMarquee } from '../components/TrustMarquee';
import { FIELD_STORIES } from '../data/fieldStories';
import { GALLERY_PHOTOS } from '../data/gallery';
import { CATEGORY_FILTERS, PRODUCTS, type ProductCategory } from '../data/products';
import { TOTAL_UNIFIED_VARIETIES, UNIFIED_PRODUCTS } from '../data/unifiedProducts';
import {
  ABOUT_COPY,
  COMPLIANCE_NOTES,
  DIVISIONS,
  OFFERINGS,
  OFFICES,
  QUALITY_STANDARDS,
  RD_HIGHLIGHTS,
  REGIONAL_PRESENCE,
  SEASON_GUIDE,
  SITE,
} from '../data/siteContent';
import { useCountUp } from '../hooks/useCountUp';
import { buildWhatsAppUrl } from '../utils/validation';

interface HomePageProps {
  onNavigate: (to: string) => void;
}

function StatCounter({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: count } = useCountUp(value, 1000);
  return (
    <div ref={ref} className="text-center px-3 py-2">
      <div className="font-display font-extrabold text-3xl sm:text-4xl text-forest-900 tabular-nums">
        {count}
        <span className="text-harvest-600">{suffix}</span>
      </div>
      <div className="text-xs font-semibold text-stone-500 mt-1">{label}</div>
    </div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [featuredTab, setFeaturedTab] = useState<'all' | ProductCategory>('all');

  const featuredProducts = useMemo(() => {
    if (featuredTab === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === featuredTab);
  }, [featuredTab]);

  const flagshipPreview = [PRODUCTS[0], PRODUCTS[5], PRODUCTS[6]];

  return (
    <div className="page-enter">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden forest-textured text-white">
        <div className="absolute inset-0">
          <img
            src={SITE.heroImageSrc}
            alt="Farmers holding Bajrang Hybrid Seeds banners in a green field"
            width={640}
            height={480}
            fetchPriority="high"
            className="w-full h-full object-cover object-center hero-motion opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-900/82 to-forest-900/55" />
        </div>

        {/* Subtle ambient glowing orb (compositor only) */}
        <div
          aria-hidden="true"
          className="float-gentle hidden lg:block absolute -top-24 right-[10%] w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201, 147, 59, 0.22), transparent 70%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="hero-stagger-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-harvest-300 text-xs font-bold uppercase tracking-wider">
                <span className="pulse-dot w-2 h-2 rounded-full bg-harvest-400" />
                <Sprout className="w-3.5 h-3.5" />
                <span>
                  {SITE.tagline} • {SITE.yearsExperience} Years of Experience
                </span>
              </div>

              <h1 className="hero-stagger-2 fluid-hero-title font-display font-extrabold tracking-tight">
                High Quality{' '}
                <span className="relative inline-block text-harvest-300">
                  Hybrid Seeds
                  <span
                    aria-hidden="true"
                    className="underline-draw absolute left-0 right-0 -bottom-1 h-1.5 rounded-full bg-harvest-500/80"
                  />
                </span>
              </h1>

              <p className="hero-stagger-3 text-stone-200 text-base sm:text-lg max-w-xl leading-relaxed">
                {SITE.heroSubline}
              </p>

              <div className="hero-stagger-4 flex flex-wrap gap-2.5 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="btn-shine inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl bg-harvest-500 hover:bg-harvest-400 text-forest-900 font-bold text-xs sm:text-sm transition-[background-color,transform] active:scale-[0.98] shadow-lg"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>Contact Us</span>
                </button>
              </div>

              <div className="hero-stagger-4 pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-300 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-harvest-400" />
                  <span>98% Min. Seed Purity</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-harvest-400" />
                  <span>{SITE.addressShort}</span>
                </span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="float-gentle linen-surface text-ink rounded-3xl p-5 border border-stone-200/90 shadow-2xl space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-forest-800 bg-forest-50 px-3 py-1 rounded-full border border-forest-200">
                    Official Live Packs
                  </span>
                  <span className="text-xs font-semibold text-stone-500">500 g • 1 kg • 5 kg</span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {flagshipPreview.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(`/products/${item.id}`)}
                      className="group rounded-2xl border border-stone-200 hover:border-forest-600 p-2 bg-white text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="aspect-[4/5] rounded-xl overflow-hidden bg-stonebg/50 p-1.5 mb-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          width={item.imageWidth}
                          height={item.imageHeight}
                          loading="eager"
                          decoding="async"
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="text-xs font-bold text-ink truncate">{item.name}</div>
                      <div className="text-[11px] text-stone-500 truncate">{item.crop}</div>
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs">
                  <span className="text-stone-600 font-medium">
                    {UNIFIED_PRODUCTS.length} Crops • {TOTAL_UNIFIED_VARIETIES} Varieties
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/products')}
                    className="font-bold text-forest-800 hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smooth Animated Trust Ticker */}
      <TrustMarquee />

      {/* 2. Animated Live Stats Strip */}
      <section className="bg-white border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-2 gap-y-4 sm:gap-4 sm:divide-x divide-stone-100">
          <StatCounter value={SITE.yearsExperience} suffix="+" label="Years Since 1998" />
          <StatCounter value={UNIFIED_PRODUCTS.length} label="Seed Crops" />
          <StatCounter value={TOTAL_UNIFIED_VARIETIES} label="Varieties" />
          <StatCounter value={FIELD_STORIES.length} label="Field Stories" />
          <StatCounter value={GALLERY_PHOTOS.length} label="Site Photos" />
          <StatCounter value={OFFICES.length} label="Office Locations" />
        </div>
      </section>

      {/* 3. About Company Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div className="rounded-4xl overflow-hidden border border-stone-200 bg-white shadow-sm aspect-[4/5] max-h-[520px] mx-auto">
                <img
                  src={SITE.aboutCollageSrc}
                  alt="Bajrang Hybrid Seeds Company agricultural overview"
                  width={974}
                  height={1536}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 bg-forest-900 text-white rounded-2xl px-5 py-4 border border-forest-700 shadow-xl">
                <div className="font-display font-extrabold text-3xl text-harvest-400 leading-none">
                  {SITE.yearsExperience}
                </div>
                <div className="text-xs font-semibold text-stone-200 mt-1">Years of Experience</div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-harvest-600">
                <Leaf className="w-3.5 h-3.5" />
                <span>About Our Company</span>
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-ink leading-tight">
                {SITE.brandName}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                {ABOUT_COPY.paragraphs.map((text) => (
                  <p key={text.slice(0, 24)}>{text}</p>
                ))}
              </div>

              <div className="pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                  Agriculture Products
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {OFFERINGS.map((label) => (
                    <div
                      key={label}
                      className="rounded-2xl linen-surface border border-stone-200 px-3.5 py-3 text-xs font-bold text-forest-900 flex items-center gap-2 hover:border-forest-600 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-harvest-600 shrink-0" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white text-sm font-bold transition-colors"
                >
                  <span>Meet Founder &amp; Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Sowing Season Guide */}
      <section className="cv-auto bg-white border-y border-stone-200/90 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-harvest-600">
                  <CalendarDays className="w-4 h-4" />
                  <span>Crop Calendar</span>
                </span>
                <h2 className="font-display font-extrabold text-3xl text-ink mt-1">
                  Shop by Sowing Season
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="text-xs font-bold text-forest-800 hover:underline inline-flex items-center gap-1 self-start md:self-auto"
              >
                <span>View Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEASON_GUIDE.map((s, idx) => (
              <Reveal key={s.id} delayMs={idx * 60}>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      s.id === 'Rabi'
                        ? '/products?category=mustard'
                        : s.id === 'Kharif'
                          ? '/products?category=bajra'
                          : '/products'
                    )
                  }
                  className="group w-full h-full text-left rounded-3xl linen-surface border border-stone-200 hover:border-forest-600 p-5 shadow-sm hover:shadow-md transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${s.badgeClass}`}>
                      {s.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-forest-800 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="font-display font-bold text-sm text-forest-900">{s.window}</div>
                  <p className="text-xs text-stone-600 leading-relaxed flex-1">{s.crops}</p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Seed Divisions (Exact 3 from bajrangseeds.com + link to all 5) */}
      <section className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-harvest-600">
                Core Divisions
              </span>
              <h2 className="font-display font-extrabold text-3xl text-ink mt-1">
                Bajrang Hybrid Seeds Features
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="text-xs font-bold text-forest-800 hover:underline inline-flex items-center gap-1 self-start md:self-auto"
            >
              <span>View All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {DIVISIONS.map((div, idx) => (
            <Reveal key={div.id} delayMs={idx * 70}>
              <button
                type="button"
                onClick={() => onNavigate(div.targetRoute)}
                className="group w-full h-full text-left linen-surface hover:bg-forest-900 hover:text-white border border-stone-200 hover:border-forest-800 rounded-3xl p-6 transition-[background-color,border-color,transform] duration-300 ease-smooth hover:-translate-y-1 flex flex-col gap-5 shadow-sm"
              >
                <div className="w-20 h-20 rounded-2xl bg-white border border-stone-200 p-2 flex items-center justify-center shadow-sm">
                  <img
                    src={div.image}
                    alt={div.title}
                    width={300}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="font-display font-bold text-xl">{div.title}</h3>
                  <p className="text-sm text-stone-600 group-hover:text-stone-300 leading-relaxed">
                    {div.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 group-hover:text-harvest-400">
                  <span>Explore Division</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Featured Official Products */}
      <section className="cv-auto bg-white border-y border-stone-200/90 py-10 sm:py-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-harvest-600">
                  Direct From Reengus
                </span>
                <h2 className="font-display font-extrabold text-3xl text-ink mt-1">
                  Featured Official Products
                </h2>
                <p className="text-sm text-stone-600 mt-1 max-w-xl">
                  The 7 flagship varieties featured on bajrangseeds.com — available in 500 g, 1 kg, and 5 kg sealed packs.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter featured products">
                {CATEGORY_FILTERS.map((tab) => {
                  const active = featuredTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFeaturedTab(tab.id)}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all active:scale-95 ${
                        active
                          ? 'bg-forest-800 text-white border-forest-800 shadow-sm'
                          : 'bg-stonebg text-stone-600 border-stone-200 hover:border-forest-600'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div key={featuredTab} className="tab-panel-in grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-5">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quality Standards + Research & Development */}
      <section className="cv-auto forest-textured text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid sm:grid-cols-3 gap-5">
            {QUALITY_STANDARDS.map((std, i) => (
              <Reveal key={std.title} delayMs={i * 70}>
                <div className="rounded-3xl bg-white/[0.06] border border-white/10 p-6 h-full space-y-2">
                  <div className="font-display font-extrabold text-4xl text-harvest-400">
                    {std.metric}
                  </div>
                  <div className="font-display font-bold text-base text-white">{std.title}</div>
                  <p className="text-xs text-stone-300 leading-relaxed">{std.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-harvest-400">
                  <FlaskConical className="w-4 h-4" />
                  <span>Seed Quality &amp; Testing</span>
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                  Bajrang Seeds Research &amp; Development
                </h2>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                  Based in Reengus, Sikar, Rajasthan, our production facility blends deep regional
                  farming experience with disciplined seed conditioning, germination checks, and
                  multi-location trials to deliver reliable hybrid performance.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {RD_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 space-y-1.5"
                    >
                      <h3 className="font-display font-bold text-sm text-harvest-300">
                        {item.title}
                      </h3>
                      <p className="text-xs text-stone-300 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-4xl overflow-hidden border border-white/15 bg-forest-900 shadow-2xl aspect-[4/3] max-h-[480px] mx-auto">
                  <img
                    src={SITE.rdImageSrc}
                    alt="Field inspection of flowering mustard crop at Bajrang Hybrid Seeds"
                    width={864}
                    height={1152}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Regional Field Highlights + Rajasthan Dispatch Network */}
      <section className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="space-y-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-harvest-600">
                  Real Field Evidence
                </span>
                <h2 className="font-display font-extrabold text-3xl text-ink mt-1">
                  Growing Across Rajasthan Farming Belts
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="text-xs font-bold text-forest-800 hover:underline inline-flex items-center gap-1 self-start md:self-auto"
              >
                <span>View All {GALLERY_PHOTOS.length} Field Photos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGIONAL_PRESENCE.map((entry, idx) => (
              <Reveal key={entry.region} delayMs={idx * 55}>
                <div className="linen-surface rounded-3xl border border-stone-200 overflow-hidden shadow-sm h-full flex flex-col hover:shadow-md transition-shadow">
                  <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                    <img
                      src={entry.image}
                      alt={entry.alt}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-ink">{entry.name}</h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-forest-50 text-forest-800 border border-forest-200">
                        {entry.region}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{entry.focus}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="bg-white rounded-4xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-forest-700">
                  Rajasthan Supply Network
                </span>
                <h3 className="font-display font-extrabold text-xl text-ink mt-1">
                  Our Offices &amp; Dispatch Network
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="text-xs font-bold text-forest-800 hover:underline inline-flex items-center gap-1"
              >
                <span>View Product Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-4 text-xs">
              {OFFICES.map((o) => (
                <div key={o.city} className="rounded-2xl linen-surface border border-stone-200 p-4 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-harvest-600">{o.type}</div>
                  <div className="font-display font-bold text-sm text-ink">{o.city}</div>
                  <div className="text-stone-600 leading-relaxed">{o.address}</div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-forest-50 border border-forest-200 p-4 text-xs text-forest-900">
              <strong className="font-bold">Certification &amp; Compliance: </strong>
              {COMPLIANCE_NOTES[0]} {COMPLIANCE_NOTES[1]}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9. Quick Support CTA */}
      <section className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <Reveal>
          <div className="rounded-4xl forest-textured text-white p-8 sm:p-12 border border-forest-700 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-harvest-400">
                Get Quick Support
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                Need Seed Guidance or Bulk Dealer Quotes?
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Speak directly with our Reengus team for sowing advice, pack availability, and
                wholesale dispatch support.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SITE.phonePrimaryHref}
                className="btn-shine inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-harvest-500 hover:bg-harvest-400 text-forest-900 text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE.phonePrimaryDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl('Hello Bajrang Hybrid Seeds Company, I would like a seed quote.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE.emailHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
