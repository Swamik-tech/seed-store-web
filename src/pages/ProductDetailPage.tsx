import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Copy,
  Download,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import type { MorphologyEntry } from '../data/morphology';
import {
  UNIFIED_PRODUCTS,
  findUnifiedProduct,
  parseWeightKg,
} from '../data/unifiedProducts';
import { useStore } from '../hooks/useStore';
import { downloadSvgFile, generateQrSvg } from '../utils/qrCode';
import {
  buildProductShareUrl,
  copyToClipboard,
  isRajasthanPinCode,
  isValidPinCode,
} from '../utils/validation';

interface ProductDetailPageProps {
  productId: string | undefined;
  initialPack?: string | null;
  onNavigate: (to: string) => void;
}

type DetailTab = 'morph' | 'specs' | 'calc' | 'storage';

export function ProductDetailPage({
  productId,
  initialPack,
  onNavigate,
}: ProductDetailPageProps) {
  const product = findUnifiedProduct(productId);
  const { wishlist, addToCart, toggleWishlist, recordRecent, showToast } = useStore();

  const [selectedVar, setSelectedVar] = useState(product?.varieties[0] || '');
  const [selectedPack, setSelectedPack] = useState(product?.defaultPack || '1 kg');
  const [mainImg, setMainImg] = useState(product?.image || '');
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<DetailTab>('morph');
  const [acres, setAcres] = useState('2');
  const [pin, setPin] = useState('');
  const [pinResult, setPinResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [morphFinder, setMorphFinder] = useState<
    ((crop: string, variety: string) => MorphologyEntry | null) | null
  >(null);

  useEffect(() => {
    let cancelled = false;
    import('../data/morphology').then((mod) => {
      if (!cancelled) {
        setMorphFinder(() => mod.findMorphologyEntry);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!product) return;
    recordRecent(product.id);
    setSelectedVar(product.varieties[0] || product.name);
    setSelectedPack(
      initialPack && product.packSizes.includes(initialPack) ? initialPack : product.defaultPack
    );
    setMainImg(product.gallery[0]?.src || product.image);
    setQty(1);
    setPinResult(null);
  }, [product, initialPack, recordRecent]);

  const morph = useMemo(
    () => (product && morphFinder ? morphFinder(product.crop, selectedVar) : null),
    [product, selectedVar, morphFinder]
  );

  const shareUrl = useMemo(
    () => (product ? buildProductShareUrl(product.id, selectedPack) : ''),
    [product, selectedPack]
  );

  const qrSvg = useMemo(() => (shareUrl ? generateQrSvg(shareUrl, 116) : ''), [shareUrl]);

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-extrabold text-3xl text-ink">Product Not Found</h1>
        <p className="text-sm text-stone-600">
          The requested seed variety could not be found in our catalog.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/products')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-forest-800 text-white text-sm font-bold hover:bg-forest-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </button>
      </div>
    );
  }

  const isWished = wishlist.includes(product.id);
  const parsedAcres = Math.max(0.5, parseFloat(acres) || 1);
  const totalKgNeeded = parsedAcres * product.seedRatePerAcreKg;
  const packWeightKg = parseWeightKg(selectedPack);
  const recommendedPacks = Math.max(1, Math.ceil(totalKgNeeded / packWeightKg));

  const related = UNIFIED_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.crop.trim().toLowerCase() === product.crop.trim().toLowerCase()
  ).slice(0, 3);

  const handlePinCheck = () => {
    if (!isValidPinCode(pin)) {
      setPinResult({ ok: false, msg: 'Enter a valid 6-digit PIN code (e.g., 332404).' });
      return;
    }
    if (!isRajasthanPinCode(pin)) {
      setPinResult({
        ok: false,
        msg: 'We supply within Rajasthan only. Enter a Rajasthan PIN code (30xxx-34xxx).',
      });
      return;
    }
    const fast = pin.startsWith('30') || pin.startsWith('33') || pin.startsWith('34');
    setPinResult({
      ok: true,
      msg: fast
        ? `PIN ${pin}: Express 24–48 hr dispatch from Reengus, Sikar hub.`
        : `PIN ${pin}: 3–5 business days standard agri-courier / transport delivery.`,
    });
  };

  return (
    <div className="page-enter max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-10 lg:py-12 space-y-8 sm:space-y-12">
      <div className="text-[11px] sm:text-xs text-stone-500 flex flex-wrap items-center gap-1.5">
        <button type="button" onClick={() => onNavigate('/')} className="hover:text-forest-800">
          Home
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => onNavigate('/products')}
          className="hover:text-forest-800"
        >
          Products
        </button>
        <span>/</span>
        <span className="text-ink font-semibold truncate max-w-[180px] sm:max-w-none">{product.name}</span>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 bg-white rounded-2xl sm:rounded-4xl border border-stone-200 p-3.5 sm:p-6 lg:p-8 shadow-sm overflow-hidden">
        {/* Left: Image + Gallery + QR */}
        <div className="min-w-0 lg:col-span-5 space-y-3 sm:space-y-4">
          <div className="relative h-52 sm:h-auto sm:aspect-square rounded-2xl sm:rounded-3xl linen-surface border border-stone-200 p-3 sm:p-6 flex items-center justify-center overflow-hidden">
            <img
              src={mainImg || product.image}
              alt={`${product.name} seed pack`}
              className="max-h-44 sm:max-h-80 w-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>

          {product.division === 'certified' && (
            <div className="rounded-2xl bg-[#fffbeb] border border-amber-300 px-3.5 py-2.5 text-[11px] sm:text-xs text-forest-900">
              <div className="text-center font-display font-extrabold tracking-wider text-red-700 border-b border-amber-300/80 pb-1 mb-1.5">
                CERTIFIED SEED LABEL
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 leading-snug">
                <span className="text-stone-500 font-semibold">Crop:</span>
                <span className="font-bold text-ink truncate">{product.crop}</span>
                <span className="text-stone-500 font-semibold">Variety:</span>
                <span className="font-bold text-forest-900 truncate">{selectedVar}</span>
                <span className="text-stone-500 font-semibold">Net Weight:</span>
                <span className="font-bold text-ink">{selectedPack}</span>
                <span className="text-stone-500 font-semibold">Purity:</span>
                <span className="font-bold text-ink">{product.purity}</span>
              </div>
            </div>
          )}

          {product.gallery.length > 1 && (
            <div className="flex flex-wrap gap-2 justify-center">
              {product.gallery.map((g) => (
                <button
                  key={g.src + g.label}
                  type="button"
                  onClick={() => setMainImg(g.src)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                    mainImg === g.src
                      ? 'border-forest-800 bg-forest-50 text-forest-900'
                      : 'border-stone-200 bg-white text-stone-600'
                  }`}
                >
                  <img src={g.src} alt="" className="w-6 h-7 object-contain" />
                  <span>{g.label}</span>
                </button>
              ))}
            </div>
          )}

          <div className="rounded-2xl border border-stone-200 bg-stonebg p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
            <div
              className="bg-white p-1.5 sm:p-2 rounded-xl border border-stone-200 shrink-0 [&>svg]:w-20 [&>svg]:h-20 sm:[&>svg]:w-[116px] sm:[&>svg]:h-[116px]"
              aria-label={`QR code for ${product.name}`}
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <div className="min-w-0 space-y-1 sm:space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-forest-800">
                Scan Product QR Code
              </div>
              <div className="text-xs font-bold text-ink truncate">
                {product.name}
                {selectedVar &&
                  selectedVar.trim().toLowerCase() !== product.name.trim().toLowerCase() &&
                  ` • ${selectedVar}`}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    downloadSvgFile(
                      generateQrSvg(shareUrl, 320),
                      `Bajrang_Seeds_${product.id}_${selectedPack.replace(/\s+/g, '')}_QR.svg`
                    );
                    showToast('QR SVG downloaded');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-forest-800 hover:bg-forest-700 text-white text-[11px] font-bold"
                >
                  <Download className="w-3 h-3" />
                  <span>Download QR</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyToClipboard(shareUrl);
                    showToast(ok ? 'Link copied' : 'Copy failed', ok ? 'success' : 'error');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-[11px] font-semibold text-ink"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy Link</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Selectors + 5 Tabs */}
        <div className="min-w-0 lg:col-span-7 space-y-4 sm:space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${product.badgeClass}`}
              >
                {product.isOfficial ? 'Official Website Pack' : product.divisionLabel} •{' '}
                {product.grade}
              </span>
              <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Available for Dispatch
              </span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-ink mt-2.5 sm:mt-3 leading-tight">
              {product.name}{' '}
              <span className="text-stone-400 font-semibold text-base sm:text-xl">({product.localName})</span>
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1.5 sm:mt-2 leading-relaxed">{product.summary}</p>
          </div>

          {product.varieties.length > 1 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                1. Select Variety ({product.varieties.length} available)
              </div>
              <div className="flex flex-wrap gap-2">
                {product.varieties.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVar(v)}
                    className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border text-[11px] sm:text-xs font-bold transition-colors ${
                      selectedVar === v
                        ? 'bg-forest-800 text-white border-forest-800'
                        : 'bg-stonebg text-ink border-stone-200 hover:border-forest-600'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
              {product.varieties.length > 1 ? '2. Select Pack Size' : 'Select Pack Size'}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.packSizes.map((pack) => (
                <button
                  key={pack}
                  type="button"
                  onClick={() => setSelectedPack(pack)}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border text-[11px] sm:text-xs font-bold transition-colors ${
                    selectedPack === pack
                      ? 'bg-harvest-500 text-forest-900 border-harvest-500'
                      : 'bg-white text-ink border-stone-200 hover:border-harvest-500'
                  }`}
                >
                  {pack}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center border border-stone-300 rounded-xl bg-stonebg shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-2.5 sm:py-3 text-ink hover:bg-stone-200 rounded-l-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 sm:w-10 text-center text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 py-2.5 sm:py-3 text-ink hover:bg-stone-200 rounded-r-xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product.id, selectedPack, qty, selectedVar)}
                className="btn-shine flex-1 py-2.5 sm:py-3.5 px-3 sm:px-5 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-[background-color,transform] active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4 text-harvest-400 shrink-0" />
                <span className="truncate">
                  Add {qty} × {selectedPack}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, selectedPack, qty, selectedVar);
                  onNavigate('/checkout');
                }}
                className="flex-1 py-2.5 sm:py-3 px-4 rounded-xl bg-harvest-500 hover:bg-harvest-400 text-forest-900 text-xs sm:text-sm font-bold"
              >
                Order Now
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`p-2.5 sm:p-3 rounded-xl border transition-colors shrink-0 ${
                  isWished
                    ? 'border-red-300 bg-red-50 text-red-600'
                    : 'border-stone-300 bg-white text-stone-500 hover:text-red-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWished ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Original 5 Tabs with Cleaned Morphology DB */}
          <div className="min-w-0 pt-4 border-t border-stone-200 space-y-4">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full" role="tablist">
              {(
                [
                  ['morph', 'Morphological Characters'],
                  ['specs', 'Agronomic Specs'],
                  ['calc', 'Seed Rate & Dispatch'],
                  ['storage', 'Label & Storage'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                    tab === id
                      ? 'bg-forest-800 text-white'
                      : 'bg-stonebg text-stone-600 hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === 'morph' && (
              <div className="tab-panel-in">
                {!morphFinder ? (
                  <div className="rounded-2xl border border-stone-200 p-4 space-y-2 bg-white">
                    <div className="skeleton h-4 w-1/2 rounded-md" />
                    <div className="skeleton h-3 w-full rounded-md" />
                    <div className="skeleton h-3 w-5/6 rounded-md" />
                    <div className="skeleton h-3 w-4/6 rounded-md" />
                  </div>
                ) : morph && morph.rows.length > 0 ? (
                  <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
                    <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-forest-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-1.5 text-[11px] sm:text-xs">
                      <span className="font-bold text-forest-900">{morph.title}</span>
                      <span className="text-[10px] sm:text-[11px] font-semibold text-stone-500">
                        Dr. Sheesh Ram Badsra (Ph.D.), Plant Breeder
                      </span>
                    </div>
                    <table className="w-full text-left text-[11px] sm:text-xs border-collapse table-fixed">
                      <tbody className="divide-y divide-stone-100">
                        {morph.rows.map((r, i) => (
                          <tr key={`${r.trait}-${i}`} className="hover:bg-stonebg/60">
                            <td className="py-1.5 px-2.5 sm:py-2 sm:px-4 font-semibold text-stone-600 w-5/12 break-words align-top">
                              {r.trait}
                            </td>
                            <td className="py-1.5 px-2.5 sm:py-2 sm:px-4 text-ink font-medium break-words align-top">
                              {r.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="rounded-2xl linen-surface border border-stone-200 p-4 text-xs text-stone-600 space-y-2">
                    <div className="font-bold text-ink">
                      Variety: {selectedVar} ({product.crop})
                    </div>
                    <p>{product.highlights.join(' • ')}</p>
                  </div>
                )}
              </div>
            )}

            {tab === 'specs' && (
              <div className="tab-panel-in grid sm:grid-cols-2 gap-4">
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-harvest-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl linen-surface border border-stone-200 p-4 text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Sowing Season</span>
                    <span className="font-bold text-ink">{product.season}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Crop Duration</span>
                    <span className="font-bold text-ink">{product.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Purity Standard</span>
                    <span className="font-bold text-ink">{product.purity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Moisture (Max.)</span>
                    <span className="font-bold text-ink">06%</span>
                  </div>
                </div>
              </div>
            )}

            {tab === 'calc' && (
              <div className="tab-panel-in grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl linen-surface border border-stone-200 p-4 space-y-3 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-ink">
                    <Calculator className="w-4 h-4 text-harvest-600" />
                    <span>Acreage Seed Estimator ({product.seedRatePerAcreKg} kg/acre)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0.5"
                      step="0.5"
                      max="500"
                      value={acres}
                      onChange={(e) => setAcres(e.target.value)}
                      aria-label="Acres"
                      className="w-20 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white font-bold text-ink outline-none"
                    />
                    <span className="text-stone-600">Acres</span>
                    <button
                      type="button"
                      onClick={() => {
                        setQty(recommendedPacks);
                        showToast(`Updated qty to ${recommendedPacks} × ${selectedPack}`);
                      }}
                      className="ml-auto px-3 py-1.5 rounded-lg bg-forest-800 text-white font-bold hover:bg-forest-700"
                    >
                      Apply
                    </button>
                  </div>
                  <div className="text-forest-800 font-semibold">
                    Need ~{totalKgNeeded.toFixed(1)} kg ({recommendedPacks} × {selectedPack})
                  </div>
                </div>

                <div className="rounded-2xl linen-surface border border-stone-200 p-4 space-y-3 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-ink">
                    <MapPin className="w-4 h-4 text-harvest-600" />
                    <span>PIN-Code Dispatch Check</span>
                  </div>
                  <p className="text-[11px] text-stone-500">Supply across Rajasthan only.</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 332404"
                      aria-label="6-digit PIN code"
                      className="w-28 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white font-bold text-ink outline-none"
                    />
                    <button
                      type="button"
                      onClick={handlePinCheck}
                      className="px-3 py-1.5 rounded-lg bg-harvest-500 text-forest-900 font-bold hover:bg-harvest-400"
                    >
                      Check
                    </button>
                  </div>
                  {pinResult && (
                    <p
                      className={`font-semibold ${
                        pinResult.ok ? 'text-forest-800' : 'text-red-600'
                      }`}
                    >
                      {pinResult.msg}
                    </p>
                  )}
                </div>
              </div>
            )}

            {tab === 'storage' && (
              <div className="tab-panel-in rounded-2xl linen-surface border border-stone-200 p-5 space-y-2 text-xs text-stone-700">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-ink">
                  <ShieldCheck className="w-4 h-4 text-forest-800" />
                  <span>Label &amp; Storage Standards</span>
                </div>
                <p>Conforms to minimum limits of seed purity under the Indian Seeds Act 1968.</p>
                <p>Purchase intact sealed packs only; store in a cool and dry place.</p>
                <p>Use seeds promptly after opening to avoid normal ageing.
                <p className="font-semibold text-forest-800">Recommended for: Rajasthan (default).</p></p>
                <p>Treated seeds are strictly for sowing — never for food, feed, or oil.</p>
              </div>
            )}

          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="space-y-3 sm:space-y-5">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink">
            More {product.crop} Seeds
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(`/products/${item.id}`)}
                className="group linen-surface rounded-2xl sm:rounded-3xl border border-stone-200 hover:border-forest-600 p-3 sm:p-4 text-left flex items-center gap-3 sm:gap-4 shadow-sm transition-all"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain rounded-xl bg-white border border-stone-200 p-1 shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-ink group-hover:text-forest-800 truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-stone-500 truncate">
                    {item.localName} • {item.varieties.length} var
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
