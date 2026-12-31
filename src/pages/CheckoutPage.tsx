import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
} from 'lucide-react';
import { SITE } from '../data/siteContent';
import { useStore } from '../hooks/useStore';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  copyToClipboard,
  isValidIndianPhone,
  isRajasthanPinCode,
} from '../utils/validation';

interface CheckoutPageProps {
  onNavigate: (to: string) => void;
}

interface CheckoutErrors {
  name?: string;
  phone?: string;
  city?: string;
  pin?: string;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { cart, totalPacks, updateCartQty, clearCart, saveOrderSlip, showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [pin, setPin] = useState('');
  const [delivery, setDelivery] = useState('Courier / Farm Delivery');
  const [settlement, setSettlement] = useState('Confirm Rate & Pay via UPI / NEFT');
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [receipt, setReceipt] = useState<{ ref: string; summary: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: CheckoutErrors = {};
    if (name.trim().length < 2) next.name = 'Enter buyer or agro-store name.';
    if (!isValidIndianPhone(phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (city.trim().length < 2) next.city = 'Enter village, city, or district.';
    if (!isRajasthanPinCode(pin)) {
      next.pin = 'We supply within Rajasthan only. Enter a valid Rajasthan PIN code (30xxx-34xxx).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const ref = `BH-${Math.floor(100000 + Math.random() * 900000)}`;
    const items = cart.map(
      (item, idx) => `${idx + 1}. ${item.name} [${item.packSize}] × ${item.qty}`
    );
    const summary = [
      SITE.brandName.toUpperCase(),
      `Order Inquiry Ref: ${ref}`,
      `Date: ${new Date().toLocaleDateString('en-IN')}`,
      `Buyer: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Address: ${city.trim()}, Rajasthan — ${pin.trim()}`,
      `Delivery: ${delivery}`,
      `Settlement: ${settlement}`,
      '--- Requested Packs ---',
      ...items,
      `Total Packs: ${totalPacks}`,
      '-----------------------',
      `Support: ${SITE.phonePrimaryDisplay} | ${SITE.email}`,
    ].join('\n');

    saveOrderSlip({
      ref,
      createdAt: new Date().toISOString(),
      summary,
      totalPacks,
    });
    setReceipt({ ref, summary });
    clearCart();
    showToast(`Order inquiry ${ref} generated`);
  };

  if (cart.length === 0 && !receipt) {
    return (
      <div className="page-enter max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-white border border-stone-200 text-stone-400 flex items-center justify-center mx-auto shadow-sm">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="font-display font-extrabold text-3xl text-ink">Your Inquiry Cart is Empty</h1>
        <p className="text-sm text-stone-600">
          Add Mustard, Hybrid Bajra, or Wheat seed packs before generating an order slip.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/products')}
          className="px-6 py-3 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white text-sm font-bold"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12 space-y-6 sm:space-y-8">
      <div className="no-print">
        <div className="text-[11px] sm:text-xs text-stone-500 flex items-center gap-1.5 mb-1.5 sm:mb-2">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="hover:text-forest-800"
          >
            Products
          </button>
          <span>/</span>
          <span className="text-ink font-semibold">Checkout</span>
        </div>
        <h1 className="fluid-page-title font-display font-extrabold text-ink">
          Order &amp; Dispatch Inquiry
        </h1>
      </div>

      {receipt ? (
        <div className="print-card max-w-2xl mx-auto bg-white rounded-4xl border border-forest-200 p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-50 text-forest-800 border border-forest-200 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Order Slip Ready</span>
            </span>
            <span className="font-mono text-sm font-extrabold text-harvest-600">{receipt.ref}</span>
          </div>

          <h2 className="font-display font-extrabold text-2xl text-ink">
            Your {SITE.shortName} Dispatch Slip
          </h2>

          <pre className="text-xs bg-stonebg p-4 rounded-2xl border border-stone-200 whitespace-pre-wrap font-mono text-ink leading-relaxed">
            {receipt.summary}
          </pre>

          <div className="flex flex-wrap gap-2.5 no-print">
            <a
              href={buildWhatsAppUrl(receipt.summary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send on WhatsApp</span>
            </a>
            <a
              href={buildMailtoUrl(`Seed Order Inquiry ${receipt.ref}`, receipt.summary)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold"
            >
              <Mail className="w-4 h-4" />
              <span>Send via Email</span>
            </a>
            <button
              type="button"
              onClick={async () => {
                const ok = await copyToClipboard(receipt.summary);
                showToast(ok ? 'Order slip copied' : 'Copy failed', ok ? 'success' : 'error');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:border-forest-800 text-xs font-bold text-ink"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Slip</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:border-forest-800 text-xs font-bold text-ink"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Slip</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                onNavigate('/products');
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-600 hover:text-ink"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 lg:col-span-7 bg-white rounded-4xl border border-stone-200 p-5 sm:p-8 space-y-5 shadow-sm"
          >
            <h2 className="font-display font-bold text-lg text-ink">1. Buyer / Dealer Details</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-name" className="block text-xs font-bold text-stone-700 mb-1.5">
                  Full Name / Agro Store *
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Buyer or firm name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="co-phone" className="block text-xs font-bold text-stone-700 mb-1.5">
                  Mobile / WhatsApp *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="co-city" className="block text-xs font-bold text-stone-700 mb-1.5">
                  Village / City *
                </label>
                <input
                  id="co-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Sikar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                />
                {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
              </div>

              <div>
                <span className="block text-xs font-bold text-stone-700 mb-1.5">State</span>
                <div className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stonebg text-sm font-semibold text-forest-900 flex items-center justify-between">
                  <span>Rajasthan</span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                    Service area
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="co-pin" className="block text-xs font-bold text-stone-700 mb-1.5">
                  PIN Code *
                </label>
                <input
                  id="co-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="332404"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 focus:bg-white focus:border-forest-700 text-sm outline-none"
                />
                {errors.pin && <p className="text-xs text-red-600 mt-1">{errors.pin}</p>}
              </div>
            </div>

            <h2 className="font-display font-bold text-lg text-ink pt-2">
              2. Delivery &amp; Settlement Mode
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="co-delivery"
                  className="block text-xs font-bold text-stone-700 mb-1.5"
                >
                  Dispatch Preference
                </label>
                <select
                  id="co-delivery"
                  value={delivery}
                  onChange={(e) => setDelivery(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 text-sm outline-none focus:border-forest-700"
                >
                  <option>Courier / Farm Delivery</option>
                  <option>Transport / Biltee Booking (Bulk)</option>
                  <option>Reengus Facility Pickup</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="co-settlement"
                  className="block text-xs font-bold text-stone-700 mb-1.5"
                >
                  Settlement Mode
                </label>
                <select
                  id="co-settlement"
                  value={settlement}
                  onChange={(e) => setSettlement(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stonebg/50 text-sm outline-none focus:border-forest-700"
                >
                  <option>Confirm Rate &amp; Pay via UPI / NEFT</option>
                  <option>Cash on Delivery (COD)</option>
                  <option>Authorized Dealer Billing</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white text-sm font-bold transition-[background-color,transform] active:scale-[0.98]"
            >
              Confirm &amp; Generate Order Slip
            </button>
          </form>

          <aside className="min-w-0 lg:col-span-5 linen-surface rounded-4xl border border-stone-200 p-5 sm:p-6 space-y-4 shadow-sm">
            <h2 className="font-display font-bold text-lg text-ink">
              Order Summary ({totalPacks} {totalPacks === 1 ? 'pack' : 'packs'})
            </h2>
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white border border-stone-200 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-9 h-11 object-contain rounded-lg border border-stone-200 p-0.5 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-ink truncate">{item.name}</div>
                      <div className="text-stone-500">
                        {item.packSize} × {item.qty}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, -1)}
                      aria-label={`Decrease ${item.name}`}
                      className="w-6 h-6 rounded bg-stonebg border border-stone-300 flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, 1)}
                      aria-label={`Increase ${item.name}`}
                      className="w-6 h-6 rounded bg-stonebg border border-stone-300 flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-stone-200 text-xs text-stone-600 space-y-1.5">
              <div className="flex justify-between">
                <span>Agricultural Seed GST</span>
                <span className="font-bold text-forest-700">0% (Exempt)</span>
              </div>
              <div className="flex justify-between">
                <span>Dispatch Origin</span>
                <span className="font-semibold text-ink">Reengus, Sikar</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
