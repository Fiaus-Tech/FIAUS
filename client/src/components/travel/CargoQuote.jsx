import React, { useMemo, useState } from 'react';
import { AlertTriangle, MessageCircle, Package, Scale } from 'lucide-react';

export const CARGO_COUNTRIES = [
  'Bangladesh', 'India', 'Pakistan', 'Philippines', 'Nepal', 'Sri Lanka',
  'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Oman', 'Bahrain', 'Egypt',
  'Indonesia', 'Malaysia', 'United Kingdom', 'USA', 'Canada', 'Other',
];

const CARGO_TYPES = [
  { value: 'personal-effects', en: 'Personal effects', ar: 'أغراض شخصية' },
  { value: 'documents', en: 'Documents', ar: 'مستندات' },
  { value: 'electronics', en: 'Electronics (declared)', ar: 'إلكترونيات (مُعلنة)' },
  { value: 'garments', en: 'Garments / clothing', ar: 'ملابس' },
  { value: 'food', en: 'Packaged food', ar: 'أغذية مغلفة' },
  { value: 'commercial', en: 'Commercial goods', ar: 'بضائع تجارية' },
  { value: 'other', en: 'Other', ar: 'أخرى' },
];

// Cargo quote form -> prefilled WhatsApp message. Shows volumetric
// (dimensional) weight live so the quote request is realistic:
// chargeable weight = max(actual, L×W×H ÷ 6000).
export default function CargoQuote({ t, ar, wa, inputCls, labelCls, skyBtn }) {
  const [f, setF] = useState({
    fromCountry: 'Saudi Arabia', fromCity: '', toCountry: 'Bangladesh', toCity: '',
    weight: '', pieces: '1', length: '', width: '', height: '',
    type: 'personal-effects', name: '', phone: '',
  });
  const [error, setError] = useState('');
  const set = (k, v) => { setF((s) => ({ ...s, [k]: v })); setError(''); };

  const volumetric = useMemo(() => {
    const l = Number(f.length); const w = Number(f.width); const h = Number(f.height);
    const pieces = Math.max(1, Number(f.pieces) || 1);
    if (!(l > 0 && w > 0 && h > 0)) return null;
    return (l * w * h) / 6000 * pieces;
  }, [f.length, f.width, f.height, f.pieces]);
  const actual = Number(f.weight) > 0 ? Number(f.weight) : null;
  const chargeable = actual != null || volumetric != null
    ? Math.max(actual || 0, volumetric || 0) : null;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!f.fromCity.trim() || !f.toCity.trim() || !(Number(f.weight) > 0)) {
      setError(t(
        'Please fill in the from/to cities and an approximate weight in kg.',
        'يرجى تعبئة مدينتي الإرسال والاستلام والوزن التقريبي بالكيلوغرام.'
      ));
      return;
    }
    const typeLabel = CARGO_TYPES.find((c) => c.value === f.type)?.en;
    const dims = f.length && f.width && f.height
      ? `${f.length} × ${f.width} × ${f.height} cm` : null;
    const msg = [
      'Hello FIAUS Travel Agency, I want a cargo quote.',
      `From: ${f.fromCity.trim()}, ${f.fromCountry}`,
      `To: ${f.toCity.trim()}, ${f.toCountry}`,
      `Weight: approx. ${f.weight} kg`,
      `Pieces: ${Math.max(1, Number(f.pieces) || 1)}`,
      dims ? `Dimensions (per piece): ${dims}` : null,
      volumetric ? `Volumetric weight: approx. ${volumetric.toFixed(1)} kg` : null,
      chargeable ? `Chargeable weight: approx. ${chargeable.toFixed(1)} kg` : null,
      `Cargo type: ${typeLabel}`,
      f.name.trim() ? `Name: ${f.name.trim()}` : null,
      f.phone.trim() ? `Phone: ${f.phone.trim()}` : null,
      'Drop-off: Jharna Super Market (ঝর্ণা সুপার মার্কেট)',
      'Please send me the price and the next available flight.',
    ].filter(Boolean).join('\n');
    window.open(wa(msg), '_blank', 'noopener,noreferrer');
  };

  const countryOptions = CARGO_COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>);

  return (
    <form
      onSubmit={onSubmit}
      data-reveal
      className="card min-w-0 p-5 shadow-[0_24px_50px_-28px_rgba(8,47,73,0.4)] sm:p-8"
      noValidate
    >
      <h3 className="flex items-center gap-2.5 text-lg font-bold text-slate-950 dark:text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-700 text-white">
          <Package className="h-5 w-5" aria-hidden="true" />
        </span>
        {t('Get a cargo quote', 'احصل على عرض سعر للشحن')}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {t(
          'Choose the destination country, add weight and size — it opens WhatsApp with everything ready to send, and we reply with the price.',
          'اختر دولة الوجهة وأضف الوزن والحجم — سيفتح واتساب بكل التفاصيل جاهزة للإرسال، وسنرد عليك بالسعر.'
        )}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 [&>*]:min-w-0 sm:grid-cols-2">
        <div>
          <label htmlFor="cargo-from-country" className={labelCls}>{t('From country', 'من دولة')}</label>
          <select id="cargo-from-country" className={inputCls} value={f.fromCountry} onChange={(e) => set('fromCountry', e.target.value)}>
            {countryOptions}
          </select>
        </div>
        <div>
          <label htmlFor="cargo-from-city" className={labelCls}>{t('From city', 'من مدينة')}</label>
          <input id="cargo-from-city" type="text" className={inputCls} placeholder={t('e.g. Dammam', 'مثال: الدمام')} value={f.fromCity} onChange={(e) => set('fromCity', e.target.value)} autoComplete="address-level2" />
        </div>
        <div>
          <label htmlFor="cargo-to-country" className={labelCls}>{t('Destination country', 'دولة الوجهة')}</label>
          <select id="cargo-to-country" className={inputCls} value={f.toCountry} onChange={(e) => set('toCountry', e.target.value)}>
            {countryOptions}
          </select>
        </div>
        <div>
          <label htmlFor="cargo-to-city" className={labelCls}>{t('Destination city', 'مدينة الوجهة')}</label>
          <input id="cargo-to-city" type="text" className={inputCls} placeholder={t('e.g. Dhaka', 'مثال: دكا')} value={f.toCity} onChange={(e) => set('toCity', e.target.value)} autoComplete="address-level2" />
        </div>
        <div>
          <label htmlFor="cargo-weight" className={labelCls}>{t('Approx. weight (kg)', 'الوزن التقريبي (كغ)')}</label>
          <input id="cargo-weight" type="number" inputMode="decimal" min="0.1" step="0.1" className={inputCls} placeholder="10" value={f.weight} onChange={(e) => set('weight', e.target.value)} />
        </div>
        <div>
          <label htmlFor="cargo-pieces" className={labelCls}>{t('Number of pieces', 'عدد القطع')}</label>
          <input id="cargo-pieces" type="number" inputMode="numeric" min="1" step="1" className={inputCls} value={f.pieces} onChange={(e) => set('pieces', e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <span className={labelCls}>{t('Dimensions per piece (cm, optional)', 'الأبعاد لكل قطعة (سم، اختياري)')}</span>
          <div className="grid grid-cols-3 gap-2.5 [&>*]:min-w-0" dir="ltr">
            {[
              ['length', t('Length', 'الطول')],
              ['width', t('Width', 'العرض')],
              ['height', t('Height', 'الارتفاع')],
            ].map(([k, ph]) => (
              <input
                key={k}
                type="number" inputMode="decimal" min="1" step="1"
                aria-label={`${t('Cargo', 'الشحنة')} ${ph} (cm)`}
                className={`${inputCls} text-center`}
                placeholder={ph}
                value={f[k]}
                onChange={(e) => set(k, e.target.value)}
              />
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="cargo-type" className={labelCls}>{t('Cargo type', 'نوع الشحنة')}</label>
          <select id="cargo-type" className={inputCls} value={f.type} onChange={(e) => set('type', e.target.value)}>
            {CARGO_TYPES.map((c) => <option key={c.value} value={c.value}>{ar ? c.ar : c.en}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cargo-name" className={labelCls}>{t('Your name (optional)', 'اسمك (اختياري)')}</label>
          <input id="cargo-name" type="text" className={inputCls} value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cargo-phone" className={labelCls}>{t('Phone / WhatsApp (optional)', 'الهاتف / واتساب (اختياري)')}</label>
          <input id="cargo-phone" type="tel" className={inputCls} placeholder="+9665…" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" dir="ltr" />
        </div>
      </div>

      {chargeable != null && (
        <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-sky-200 bg-gradient-to-r from-sky-50 to-amber-50 px-4 py-3 text-sm font-semibold text-sky-950 dark:border-sky-900 dark:from-sky-950/60 dark:to-amber-950/30 dark:text-sky-100" role="status">
          <Scale className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
          <span>
            {t('Estimated chargeable weight', 'الوزن القابل للفوترة تقديرياً')}:{' '}
            <strong dir="ltr">{chargeable.toFixed(1)} kg</strong>
            {volumetric != null && actual != null && (
              <span className="font-medium text-slate-600 dark:text-slate-300">
                {' '}({t('actual', 'فعلي')} <span dir="ltr">{actual.toFixed(1)} kg</span> · {t('volumetric', 'حجمي')} <span dir="ltr">{volumetric.toFixed(1)} kg</span>)
              </span>
            )}
          </span>
        </p>
      )}

      {error && (
        <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
      <button type="submit" className={`${skyBtn} mt-6 w-full sm:w-auto`}>
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {t('Send cargo quote request on WhatsApp', 'أرسل طلب عرض الشحن عبر واتساب')}
      </button>
    </form>
  );
}
