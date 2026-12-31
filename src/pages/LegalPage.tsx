import { ArrowLeft } from 'lucide-react';
import { SITE } from '../data/siteContent';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (to: string) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="page-enter max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      <article className="bg-white rounded-4xl border border-stone-200 p-6 sm:p-10 shadow-sm space-y-5">
        <h1 className="font-display font-extrabold text-3xl text-ink">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h1>
        <p className="text-xs text-stone-500">Last updated: December 2026 • {SITE.brandName}</p>

        {isPrivacy ? (
          <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
            <p>
              This website operates with a privacy-first design. We do not deploy third-party
              advertising trackers, behavioral pixels, or analytics cookies.
            </p>
            <p>
              Items added to your inquiry cart, saved wishlist, recently viewed varieties,
              newsletter email entries, and generated dispatch slips are stored strictly inside your
              own browser via localStorage.
            </p>
            <p>
              When you choose to send an inquiry or order slip through WhatsApp or Email, the
              details you enter are shared directly with {SITE.brandName} ({SITE.email} /{' '}
              {SITE.phonePrimaryDisplay}) solely to respond to your request.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
            <p>
              Product specifications, maturity ranges, and yield figures displayed on this site
              represent observed trial data under recommended agronomic practices. Actual field
              results vary with soil type, rainfall, sowing window, and crop management.
            </p>
            <p>
              Order slips generated on this website are inquiry requests and become confirmed
              dispatches upon rate, availability, and payment confirmation from {SITE.brandName},{' '}
              {SITE.addressFull}.
            </p>
            <p>
              Always purchase sealed, intact seed packs. Treated seeds are strictly intended for
              sowing purposes and must not be used for food, feed, or oil extraction.
            </p>
          </div>
        )}
      </article>
    </div>
  );
}
