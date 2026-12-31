import { useState, type FormEvent } from 'react';
import { Building2, CheckCircle2, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { FaqSection } from '../components/FaqSection';
import { OFFICES, SITE } from '../data/siteContent';
import { useStore } from '../hooks/useStore';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  copyToClipboard,
  isValidEmail,
  isValidIndianPhone,
} from '../utils/validation';

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState('');

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (phone.trim() && !isValidIndianPhone(phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (subject.trim().length < 2) next.subject = 'Please add a subject.';
    if (message.trim().length < 10) next.message = 'Please enter at least 10 characters.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ref = `INQ-${Math.floor(10000 + Math.random() * 90000)}`;
    const summary = [
      `Bajrang Hybrid Seeds Company — Inquiry (${ref})`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Subject: ${subject.trim()}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedRef(ref);
    setSubmittedSummary(summary);
    showToast(`Inquiry ${ref} ready to send`);
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12 space-y-6 sm:space-y-10">
      <div className="pb-4 sm:pb-6 border-b border-stone-200">
        <div className="text-[11px] sm:text-xs text-stone-500 flex items-center gap-1.5 mb-1.5 sm:mb-2">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-forest-800">
            Home
          </button>
          <span>/</span>
          <span className="text-ink font-semibold">Contact Us</span>
        </div>
        <h1 className="fluid-page-title font-display font-extrabold text-ink">
          Contact Us
        </h1>
        <p className="text-sm text-stone-600 mt-1.5 max-w-2xl">
          If you have any query about our seeds, dealership opportunities, or bulk orders, do not
          hesitate to contact us.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="min-w-0 lg:col-span-5 space-y-4">
          <div className="linen-surface rounded-3xl border border-stone-200 p-5 shadow-sm flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-forest-800 text-harvest-400 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-ink">Address</h2>
              <p className="text-sm text-stone-600 mt-1">{SITE.addressFull}</p>
              <a
                href={SITE.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-forest-800 hover:underline mt-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="linen-surface rounded-3xl border border-stone-200 p-5 shadow-sm flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-forest-800 text-harvest-400 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="font-display font-bold text-sm text-ink">Phone</h2>
              <a
                href={SITE.phonePrimaryHref}
                className="block text-sm font-semibold text-forest-800 hover:underline"
              >
                {SITE.phonePrimaryDisplay}
              </a>
              <a
                href={SITE.phoneSecondaryHref}
                className="block text-sm font-semibold text-forest-800 hover:underline"
              >
                {SITE.phoneSecondaryDisplay}
              </a>
            </div>
          </div>

          <div className="linen-surface rounded-3xl border border-stone-200 p-5 shadow-sm flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-forest-800 text-harvest-400 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-ink">Email</h2>
              <a
                href={SITE.emailHref}
                className="block text-sm font-semibold text-forest-800 hover:underline mt-1 break-all"
              >
                {SITE.email}
              </a>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl('Hello Bajrang Hybrid Seeds Company, I have a query.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>

        <div className="min-w-0 lg:col-span-7 bg-white rounded-4xl border border-stone-200 p-5 sm:p-8 shadow-sm">
          <h2 className="font-display font-extrabold text-xl text-ink">
            Send a Message or Dealer Query
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Prepare a verified inquiry slip and dispatch immediately via WhatsApp, Email, or Clipboard.
          </p>

          {!submittedRef ? (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-bold text-stone-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name or firm"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-bold text-stone-700 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-bold text-stone-700 mb-1.5">
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label
                    htmlFor="c-subject"
                    className="block text-xs font-bold text-stone-700 mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Bulk order for Volkar 711"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                  />
                  {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-bold text-stone-700 mb-1.5">
                  Your Message *
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mention varieties, pack sizes, district, or questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none resize-y"
                />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white text-sm font-bold transition-[background-color,transform] active:scale-[0.98]"
              >
                <Send className="w-4 h-4 text-harvest-400" />
                <span>Prepare Inquiry</span>
              </button>
            </form>
          ) : (
            <div className="mt-6 rounded-3xl bg-forest-50 border border-forest-200 p-5 space-y-4">
              <div className="flex items-center gap-2 text-forest-900 font-display font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>Inquiry Prepared — {submittedRef}</span>
              </div>
              <pre className="text-xs bg-white p-4 rounded-2xl border border-stone-200 whitespace-pre-wrap font-mono text-ink">
                {submittedSummary}
              </pre>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(submittedSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={buildMailtoUrl(`Website Inquiry ${submittedRef}: ${subject}`, submittedSummary)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email</span>
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyToClipboard(submittedSummary);
                    showToast(ok ? 'Inquiry copied' : 'Copy failed', ok ? 'success' : 'error');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:border-forest-800 text-xs font-bold text-ink"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-600 hover:text-ink"
                >
                  New Inquiry
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reengus Location Map (Corrected from live site's Sirsa mismatch) */}
      <section className="rounded-4xl overflow-hidden border border-stone-200 bg-white shadow-sm">
        <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-base text-ink">
              Location Map — {SITE.addressFull}
            </h2>
            <p className="text-xs text-stone-500">
              Updated to match the official Reengus, Sikar, Rajasthan office address.
            </p>
          </div>
          <a
            href={SITE.mapDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-forest-800 hover:underline inline-flex items-center gap-1"
          >
            <span>Open Directions</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="aspect-[16/7] min-h-[280px] bg-stone-100">
          <iframe
            title="Bajrang Hybrid Seeds Company location map in Reengus, Sikar, Rajasthan"
            src={SITE.mapEmbedUrl}
            loading="lazy"
            className="w-full h-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* All 3 Company Locations */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-harvest-600" />
          <h2 className="font-display font-extrabold text-2xl text-ink">
            Offices &amp; Processing Facility
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {OFFICES.map((office) => (
            <div
              key={office.city}
              className="rounded-3xl linen-surface border border-stone-200 p-5 shadow-sm space-y-2"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-harvest-600">
                {office.type}
              </div>
              <div className="font-display font-bold text-base text-ink">{office.city}</div>
              <p className="text-xs text-stone-700 leading-relaxed">{office.address}</p>
              <p className="text-[11px] text-stone-500">{office.note}</p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
