import { ArrowRight, Award, Building2, Handshake, ShieldCheck, Sprout, Users } from 'lucide-react';
import { FaqSection } from '../components/FaqSection';
import { Reveal } from '../components/Reveal';
import {
  ABOUT_COPY,
  AWARDS,
  COMPLIANCE_NOTES,
  LEADERSHIP,
  OFFICES,
  QUALITY_STANDARDS,
  SITE,
} from '../data/siteContent';

interface AboutPageProps {
  onNavigate: (to: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12 space-y-10 sm:space-y-14">
      <div className="pb-4 sm:pb-6 border-b border-stone-200">
        <div className="text-[11px] sm:text-xs text-stone-500 flex items-center gap-1.5 mb-1.5 sm:mb-2">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-forest-800">
            Home
          </button>
          <span>/</span>
          <span className="text-ink font-semibold">About Us</span>
        </div>
        <h1 className="fluid-page-title font-display font-extrabold text-ink">
          About {SITE.brandName}
        </h1>
      </div>

      {/* Founder & Company Story */}
      <Reveal>
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-harvest-600">
              <Sprout className="w-4 h-4" />
              <span>{SITE.tagline} • {SITE.yearsExperience} Years</span>
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
              Trusted Hybrid &amp; Research Seeds From Reengus, Rajasthan
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              {ABOUT_COPY.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white text-sm font-bold transition-colors"
              >
                <span>View Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-stone-300 bg-white hover:border-forest-800 text-ink text-sm font-semibold transition-colors"
              >
                <span>Connect Now</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="linen-surface rounded-4xl border border-stone-200 overflow-hidden shadow-sm">
              <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={SITE.founderImageSrc}
                  alt={`${SITE.founderDisplay} and field team showcasing Volkar-771 Mustard`}
                  width={640}
                  height={480}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-lg text-ink">
                    {SITE.founderDisplay}
                  </div>
                  <div className="text-xs font-semibold text-harvest-600 uppercase tracking-wider">
                    {SITE.founderTitle} — {SITE.brandName}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-forest-50 text-forest-800 border border-forest-200 text-xs font-bold">
                  Est. 1998
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      </Reveal>

      {/* Collaborative Approach */}
      <Reveal>
        <section className="rounded-4xl forest-textured text-white p-8 sm:p-12 border border-forest-700 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-harvest-400">
              <Handshake className="w-6 h-6" />
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              Collaborative Approach
            </h2>
            <p className="text-xs font-semibold uppercase tracking-widest text-harvest-300">
              Farmers • Distributors • Researchers
            </p>
          </div>
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-stone-200 leading-relaxed">
            {ABOUT_COPY.collaborativeApproach.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Awards & Recognition */}
      <Reveal>
        <section className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-4xl border border-stone-200 p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-5 flex justify-center">
            <img
              src={SITE.awardImageSrc}
              alt="Bajrang Seeds quality and service awards"
              width={494}
              height={600}
              loading="lazy"
              decoding="async"
              className="float-gentle max-h-72 w-auto object-contain rounded-2xl drop-shadow-md"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-harvest-600">
                <Award className="w-4 h-4" />
                <span>Awards &amp; Milestones</span>
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink mt-1">
                Recognition for Quality &amp; Service
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Consistent commitment to seed quality, field support, and dependable farmer service.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {AWARDS.map((award) => (
                <div
                  key={`${award.title}-${award.year}`}
                  className="rounded-2xl linen-surface border border-stone-200 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display font-bold text-sm text-ink">{award.title}</div>
                    <div className="text-xs text-stone-500">Bajrang Seeds Recognition</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-harvest-50 text-harvest-600 border border-harvest-100 text-xs font-extrabold">
                    {award.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Leadership & Offices */}
      <Reveal>
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-harvest-600" />
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
              Leadership &amp; Official Facilities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {LEADERSHIP.map((person) => (
              <div
                key={person.name}
                className="rounded-3xl bg-white border border-stone-200 p-6 shadow-sm space-y-2"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-harvest-600">
                  {person.role}
                </span>
                <h3 className="font-display font-extrabold text-xl text-ink">{person.name}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{person.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="rounded-3xl linen-surface border border-stone-200 p-5 shadow-sm space-y-2"
              >
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-800">
                  <Building2 className="w-3.5 h-3.5 text-harvest-600" />
                  <span>{office.type}</span>
                </div>
                <div className="font-display font-bold text-base text-ink">{office.city}</div>
                <p className="text-xs text-stone-700 leading-relaxed">{office.address}</p>
                <p className="text-[11px] text-stone-500">{office.note}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Quality Standards & Certification Compliance */}
      <Reveal>
        <section className="space-y-5">
          <div className="grid sm:grid-cols-3 gap-5">
            {QUALITY_STANDARDS.map((std) => (
              <div
                key={std.title}
                className="rounded-3xl linen-surface border border-stone-200 p-6 shadow-sm space-y-2"
              >
                <div className="font-display font-extrabold text-3xl text-forest-800">
                  {std.metric}
                </div>
                <div className="font-display font-bold text-base text-ink">{std.title}</div>
                <p className="text-xs text-stone-600 leading-relaxed">{std.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-forest-50 border border-forest-200 p-6 space-y-3">
            <div className="inline-flex items-center gap-2 font-display font-bold text-base text-forest-900">
              <ShieldCheck className="w-5 h-5 text-forest-800" />
              <span>Seed Act Compliance &amp; Handling Guidelines</span>
            </div>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-forest-900/90 leading-relaxed">
              {COMPLIANCE_NOTES.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-harvest-600 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      <FaqSection />
    </div>
  );
}
