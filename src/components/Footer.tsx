import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { DIVISIONS, NAV_LINKS, SITE } from '../data/siteContent';
import { useStore } from '../hooks/useStore';
import { isValidEmail } from '../utils/validation';

interface FooterProps {
  onNavigate: (to: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { subscribeNewsletter, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage('Enter a valid email address.');
      return;
    }
    const result = subscribeNewsletter(email);
    setStatus('done');
    setMessage(
      result === 'added'
        ? 'Subscribed for seasonal seed updates.'
        : 'This email is already subscribed.'
    );
    showToast(result === 'added' ? 'Newsletter subscribed' : 'Already subscribed');
    setEmail('');
  };

  return (
    <footer className="forest-textured text-stone-300 border-t border-forest-800 mt-auto no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 text-sm">
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex bg-white rounded-2xl p-2.5 shadow-sm"
              aria-label={SITE.brandName}
            >
              <img
                src={SITE.logoSrc}
                alt={`${SITE.brandName} Logo`}
                width={350}
                height={100}
                className="h-10 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
              Founded in 1998 under the leadership of {SITE.founderName}, delivering high-yielding
              hybrid, research, and forage seeds from Reengus, Sikar, Rajasthan.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-harvest-400 shrink-0 mt-0.5" />
                <span>{SITE.addressFull}</span>
              </div>
              <a
                href={SITE.phonePrimaryHref}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-harvest-400 shrink-0" />
                <span>{SITE.phonePrimaryDisplay}</span>
              </a>
              <a
                href={SITE.phoneSecondaryHref}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-harvest-400 shrink-0" />
                <span>{SITE.phoneSecondaryDisplay}</span>
              </a>
              <a
                href={SITE.emailHref}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-harvest-400 shrink-0" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/checkout')}
                  className="hover:text-white transition-colors"
                >
                  Inquiry Checkout
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-4">
              Divisions
            </h3>
            <ul className="space-y-2.5 text-xs">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(div.targetRoute)}
                    className="hover:text-white transition-colors"
                  >
                    {div.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/products?category=wheat')}
                  className="hover:text-white transition-colors"
                >
                  Wheat Seeds
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Get Newsletter
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              Receive sowing-season updates for Kharif and Rabi varieties from {SITE.shortName}.
            </p>
            <form onSubmit={handleSubmit} noValidate className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
                aria-label="Newsletter email address"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-stone-400 text-xs outline-none focus:border-harvest-400"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-harvest-500 hover:bg-harvest-400 text-forest-900 text-xs font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {status === 'error' && <p className="text-xs text-red-300">{message}</p>}
            {status === 'done' && (
              <p className="text-xs text-emerald-300 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{message}</span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <span>{SITE.copyright}</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
