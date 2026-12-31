const ITEMS = [
  'Founded 1998 • 28+ Years Heritage',
  'Reengus • Jaipur • Hyderabad',
  'Volkar 711 / 721 / 771 Mustard',
  'Ajuba 711 / 721 / 771 Hybrid Bajra',
  'Wheat S-521 Research Seed',
  '98% Minimum Physical & Genetic Purity',
  'Indian Seeds Act 1968 Compliant',
  'RSSOPCA Jaipur Certified Standards',
];

export function TrustMarquee() {
  return (
    <div
      className="relative overflow-hidden bg-forest-900 text-stone-200 border-y border-forest-800/90 py-2.5 select-none no-print"
      aria-label="Company quality highlights"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-forest-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-forest-900 to-transparent" />
      <div className="marquee-track flex items-center gap-8 whitespace-nowrap w-max text-[11px] font-semibold tracking-wider uppercase">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-harvest-400 shrink-0" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
