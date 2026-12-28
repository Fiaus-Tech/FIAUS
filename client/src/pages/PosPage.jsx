import React, { useEffect } from 'react';
import SectorSamples from '../components/common/SectorSamples';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, Barcode, ChevronRight, MessageCircle, QrCode, WifiOff } from 'lucide-react';

const LIVE_DEMO = 'https://fiaus-tech-pos.vercel.app/login';
const WHATSAPP =
  'https://wa.me/966511269264?text=' +
  encodeURIComponent('Hello FIAUS, I want to know about the FIAUS POS System for my store.');

export default function PosPage({ onOpenStartProject }) {
  const { language } = useLanguage();
  const ar = language === 'ar';

  useEffect(() => {
    const prev = document.title;
    document.title = 'FIAUS POS System | Retail POS for Supermarkets & Shops';
    return () => { document.title = prev; };
  }, []);

  const features = [
    { title: ar ? 'فوترة بالباركود' : 'Barcode billing', body: ar ? 'مسح فوري وبحث بأقل من ثانية حتى مع 15,385 منتجاً.' : 'Instant scanning and sub-second search, even with 15,385 products in the catalogue.' },
    { title: ar ? 'بيع دون اتصال' : 'Offline sales', body: ar ? 'الإنترنت انقطع؟ البيع والطباعة يستمران، والمزامنة تلقائياً دون تكرار.' : 'Internet down? Selling and printing continue, then sync automatically with no duplicate bills.' },
    { title: ar ? 'رمز ZATCA' : 'ZATCA QR on every receipt', body: ar ? 'رمز QR متوافق مع متطلبات الفوترة السعودية على كل فاتورة.' : 'Saudi e-invoicing compliant QR code printed on every receipt, new or reprinted.' },
    { title: ar ? 'مخزون وفروع' : 'Inventory & branches', body: ar ? 'مخزون حي عبر الفروع، تنبيهات نقص، وتقارير مبيعات واضحة.' : 'Live stock across branches, low-stock alerts, and sales reports you can read at a glance.' },
    { title: ar ? 'طباعة فورية' : 'Counter-speed checkout', body: ar ? 'F8 للدفع، اختيار نقداً أو بطاقة، وطباعة تلقائية 58/80مم.' : 'F8 to pay, cash or card, automatic 58/80mm receipt printing — built for a busy queue.' },
    { title: ar ? 'سرعة مجرّبة' : 'Proven speed', body: ar ? 'شاشة الفوترة من 8 ثوانٍ إلى أقل من ثانية في متجر حقيقي.' : 'Billing screen cut from ~8 seconds to under 1 second in a real, trading store.' },
  ];

  const receiptRows = ar
    ? [['المنتجات', '15,385'], ['البحث والفوترة', '< 1s'], ['الفروع', '2'], ['الدفع', 'F8']]
    : [['Products', '15,385'], ['Search & bill', '< 1s'], ['Branches', '2'], ['Pay key', 'F8']];

  return (
    <main className="bg-white dark:bg-navy-900 transition-colors">
      {/* Sector header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#02231c] via-[#04342a] to-[#065f46] text-white">
        {/* Retail backdrop: dotted grid + barcode stripes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{ backgroundImage: 'radial-gradient(circle, #6ee7b7 1px, transparent 1px)', backgroundSize: '26px 26px' }}
          />
          <div className="absolute -top-28 end-[-8%] h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
          <div
            className="absolute bottom-0 start-0 h-24 w-56 opacity-20 [mask-image:linear-gradient(to_top,black,transparent)]"
            style={{ background: 'repeating-linear-gradient(90deg, #a7f3d0 0 3px, transparent 3px 8px, #a7f3d0 8px 9px, transparent 9px 15px, #a7f3d0 15px 19px, transparent 19px 24px)' }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-emerald-100/70">
            <Link to="/" className="hover:text-white transition-colors">{ar ? 'الرئيسية' : 'Home'}</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            <span aria-current="page" className="text-emerald-100">{ar ? 'نظام نقاط البيع' : 'POS System'}</span>
          </nav>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start lg:items-center">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-emerald-300">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                </span>
                <span className="h-px w-6 bg-gradient-to-r from-emerald-400 to-transparent" aria-hidden="true" />
                {ar ? 'قطاع فياوس — أنظمة نقاط البيع' : 'FIAUS Sector — POS Systems'}
              </p>
              <h1 className={`mt-6 text-[2.35rem] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-[3.35rem] ${ar ? 'leading-[1.3] tracking-normal' : 'leading-[1.08]'}`}>
                {ar ? 'نظام نقاط بيع لا يتوقف عن البيع' : 'The POS system that never stops selling'}
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-[1.75] text-emerald-50/85 max-w-xl">
                {ar
                  ? 'بُني خلف كاونتر سوبرماركت حقيقي بفرعين، ويعمل هناك كل يوم. فوترة سريعة، بيع دون اتصال، مخزون حي، ورمز ZATCA على كل فاتورة.'
                  : 'Built behind the counter of a real two-branch supermarket, and running there every day. Fast billing, offline sales, live inventory, and ZATCA QR on every receipt.'}
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <a
                  href={LIVE_DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pos btn-lg group w-full sm:w-auto"
                >
                  {ar ? 'افتح النظام المباشر' : 'Open the live system'} <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pos-outline btn-lg w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {ar ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}
                </a>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-emerald-100/70">
                {ar ? 'النظام المباشر هو نظام متجرنا الفعلي — تسجيل الدخول للموظفين.' : 'The live link is our own store system — sign-in is for staff.'}{' '}
                <Link to="/blog/offline-pos-billing-saudi-supermarket" className="underline underline-offset-4 decoration-emerald-300/60 hover:text-white">
                  {ar ? 'كيف يعمل دون اتصال؟' : 'How offline billing works'}
                </Link>
              </p>
              <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
                {(ar
                  ? ['15,385 منتجاً', 'فرعان حيّان', 'بيع دون إنترنت', 'ZATCA على كل فاتورة', 'طباعة 58/80مم']
                  : ['15,385 products', '2 live branches', 'Sells fully offline', 'ZATCA on every receipt', '58/80mm printing']
                ).map((chip) => (
                  <li key={chip} className="rounded-full border border-emerald-200/30 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-semibold leading-snug text-emerald-50 backdrop-blur-sm transition-colors hover:border-emerald-200/60 hover:bg-white/10">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Billing terminal visual + receipt-style spec sheet.
                NOTE: no real POS screenshot exists in the repo (projects/p3 is
                TECH-GURD), so this is an illustrative sale-screen mock. */}
            <div className="lg:col-span-5">
              <div aria-hidden="true" className="relative z-10 mx-auto max-w-md overflow-hidden rounded-[18px] border border-emerald-200/25 bg-[#06231d]/95 shadow-[0_36px_70px_-18px_rgba(0,0,0,0.6)] ring-1 ring-white/10 lg:ms-auto">
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ms-2 text-xs font-bold tracking-[0.18em] text-emerald-100/90">FIAUS TECH POS</span>
                  <span className="ms-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/15 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                    <WifiOff className="h-3 w-3" /> {ar ? 'يعمل دون اتصال' : 'Offline-ready'}
                  </span>
                </div>
                <div className="px-5 py-4">
                  <div className="flex items-center gap-2.5 rounded-[10px] border border-emerald-200/15 bg-white/[0.06] px-3.5 py-3 text-sm text-emerald-50/70 shadow-[inset_0_1px_3px_rgba(0,0,0,0.35)]">
                    <Barcode className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span className="truncate">{ar ? 'امسح الباركود أو ابحث في 15,385 منتجاً…' : 'Scan barcode or search 15,385 products…'}</span>
                    <span dir="ltr" className="ms-auto shrink-0 rounded bg-emerald-400/20 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-200">&lt; 1s</span>
                  </div>
                  <ul className="mt-3 divide-y divide-white/[0.07] text-sm">
                    {(ar
                      ? [['أرز 5 كغ', '× 1', '24.95'], ['حليب طازج 1 لتر', '× 2', '13.00'], ['بيض 30 حبة', '× 1', '18.50']]
                      : [['Rice 5kg', '× 1', '24.95'], ['Fresh milk 1L', '× 2', '13.00'], ['Eggs 30 pcs', '× 1', '18.50']]
                    ).map(([name, qty, price]) => (
                      <li key={name} className="flex items-baseline gap-3 py-3">
                        <span className="min-w-0 flex-1 truncate font-medium text-emerald-50">{name}</span>
                        <span className="shrink-0 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-100/70">{qty}</span>
                        <span className="w-14 shrink-0 text-end font-mono font-semibold tabular-nums text-white">{price}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-dashed border-emerald-200/20 pt-4">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-100/80">
                      <QrCode className="h-4 w-4 text-emerald-300" /> ZATCA QR
                    </span>
                    <span className="ms-auto text-end">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-100/60">{ar ? 'الإجمالي' : 'Total'} · SAR</span>
                      <span className="block font-mono text-xl font-extrabold tabular-nums text-white">56.45</span>
                    </span>
                    <span className="rounded-[10px] bg-emerald-400 px-4 py-2.5 text-center text-sm font-extrabold text-emerald-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_22px_-10px_rgba(52,211,153,0.8)] max-sm:flex-1">
                      F8 · {ar ? 'دفع وطباعة' : 'Pay & print'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="receipt-paper relative z-0 mx-auto -mt-4 max-w-[400px] rotate-1 bg-[#fdfdf8] text-slate-900 px-6 pt-9 pb-10 sm:px-8 lg:ms-auto lg:me-6">
                <p className="text-center text-[11px] font-semibold tracking-[0.3em] uppercase text-slate-500">FIAUS Tech POS</p>
                <p className="mt-2 text-center font-bold text-lg tracking-tight">{ar ? 'يعمل الآن في متجرنا' : 'Running in our store today'}</p>
                <p className={`mt-1.5 text-center text-[10px] font-semibold text-slate-400 ${ar ? 'text-xs' : 'font-mono uppercase tracking-[0.22em]'}`}>{ar ? 'فرعان · بيع مباشر' : '2 branches · live trading'}</p>
                <div className="my-5 border-t border-dashed border-slate-300" />
                <dl className="font-mono text-sm">
                  {receiptRows.map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 py-1.5">
                      <dt className="text-slate-600">{k}</dt>
                      <dd dir="ltr" className="font-bold tabular-nums text-slate-900">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="my-5 border-t border-dashed border-slate-300" />
                <ul className="space-y-2 text-sm text-slate-700">
                  {(ar
                    ? ['فوترة بالباركود — F8 للدفع والطباعة', 'البيع يعمل دون إنترنت', 'رمز ZATCA على كل فاتورة']
                    : ['Barcode billing — F8 to pay & print', 'Sells fully offline', 'ZATCA QR on every receipt']
                  ).map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 shrink-0 bg-emerald-700" aria-hidden="true" />{t}
                    </li>
                  ))}
                </ul>
                <div
                  aria-hidden="true"
                  className="mt-6 h-9 opacity-80"
                  style={{ background: 'repeating-linear-gradient(90deg, #0f172a 0 2px, transparent 2px 5px, #0f172a 5px 6px, transparent 6px 10px, #0f172a 10px 13px, transparent 13px 16px)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectorSamples sector="pos" />

      {/* Features as a spec list */}
      <section className="bg-[#f6faf7] py-16 dark:bg-navy-900 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-emerald-700 dark:text-emerald-300">
                <span className="h-px w-8 bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
                {ar ? 'الإمكانيات' : 'Capabilities'}
              </p>
              <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold leading-[1.14] tracking-[-0.025em] text-slate-950 dark:text-white">
                {ar ? 'كل ما يحتاجه متجرك' : 'Everything your store needs'}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300 max-w-sm">
                {ar
                  ? 'لا مزايا للعرض فقط — كل نقطة هنا تُستخدم يومياً عند الكاونتر.'
                  : 'No features for show — every item here is used daily at our own counter.'}
              </p>
            </div>
            <ol className="lg:col-span-8 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {features.map((f, i) => (
                <li key={f.title} className="group grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_14rem_1fr] gap-x-4 gap-y-1.5 rounded-xl px-3 py-6 transition-colors duration-200 hover:bg-white dark:hover:bg-navy-850 sm:px-4">
                  <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300 tabular-nums pt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[17px] font-bold tracking-tight text-slate-950 dark:text-white">{f.title}</h3>
                  <p className="col-start-2 sm:col-start-3 max-w-xl text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">{f.body}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Closing CTA */}
          <div className="relative mt-16 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#04342a] to-[#065f46] text-white shadow-[0_30px_60px_-24px_rgba(4,52,42,0.65)] ring-1 ring-emerald-900/40 sm:mt-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 end-[-6%] h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
              <div className="absolute bottom-0 start-0 h-16 w-44 opacity-15 [mask-image:linear-gradient(to_top,black,transparent)]" style={{ background: 'repeating-linear-gradient(90deg, #a7f3d0 0 3px, transparent 3px 8px, #a7f3d0 8px 9px, transparent 9px 15px, #a7f3d0 15px 19px, transparent 19px 24px)' }} />
            </div>
            <div className="relative px-6 py-10 sm:px-12 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <h3 className="text-2xl sm:text-[2rem] font-extrabold leading-tight tracking-[-0.02em]">
                  {ar ? 'جاهز لترقية متجرك؟' : 'Ready to upgrade your store?'}
                </h3>
                <p className="mt-3 leading-relaxed text-emerald-50/85 max-w-xl">
                  {ar
                    ? 'أخبرنا عن متجرك — عدد الفروع والمنتجات — ونرد عليك بخطة واضحة وعرض سعر.'
                    : 'Tell us about your store — branches and product count — and we reply with a clear plan and quote.'}
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
                <button
                  onClick={onOpenStartProject}
                  className="btn-pos btn-lg group w-full sm:w-auto"
                >
                  {ar ? 'اطلب عرضاً لمتجرك' : 'Request a demo'} <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pos-outline btn-lg w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
