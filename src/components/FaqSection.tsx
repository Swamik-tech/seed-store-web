import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/siteContent';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="space-y-6">
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-harvest-600">
          <HelpCircle className="w-4 h-4" />
          <span>Quick Answers</span>
        </span>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl border bg-white transition-colors ${
                isOpen ? 'border-forest-600 shadow-sm' : 'border-stone-200 hover:border-stone-300'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
              >
                <span className="font-display font-bold text-sm sm:text-base text-ink">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-forest-800 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="tab-panel-in px-5 pb-5 text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
