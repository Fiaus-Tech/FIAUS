import React, { useEffect } from 'react';
import SectorSamples from '../components/common/SectorSamples';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, Barcode, Boxes, CheckCircle2, Printer, QrCode, Store, WifiOff, Zap } from 'lucide-react';

export default function PosPage({ onOpenStartProject }) {
  const { language } = useLanguage();
  const ar = language === 'ar';

  useEffect(() => {
    const prev = document.title;
    document.title = 'FIAUS POS System | Retail POS for Supermarkets & Shops';
    return () => { document.title = prev; };
  }, []);

  const features = [
    { icon: Barcode, title: ar ? 'فوترة بالباركود' : 'Barcode billing', body: ar ? 'مسح فوري وبحث بأقل من ثانية حتى مع 15,385 منتجاً.' : 'Instant scanning and sub-second search, even with 15,385 products.' },
    { icon: WifiOff, title: ar ? 'بيع دون اتصال' : 'Offline sales', body: ar ? 'الإنترنت انقطع؟ البيع والطباعة يستمران، والمزامنة تلقائياً دون تكرار.' : 'Internet down? Selling and printing continue, then sync automatically with no duplicates.' },
    { icon: QrCode, title: ar ? 'رمز ZATCA' : 'ZATCA QR', body: ar ? 'رمز QR متوافق مع متطلبات الفوترة السعودية على كل فاتورة.' : 'Saudi e-invoicing compliant QR code on every receipt.' },
    { icon: Boxes, title: ar ? 'مخزون وفروع' : 'Inventory & branches', body: ar ? 'مخزون حي عبر الفروع، تنبيهات نقص، وتقارير مبيعات واضحة.' : 'Live stock across branches, low-stock alerts, and clear sales reports.' },
    { icon: Printer, title: ar ? 'طباعة فورية' : 'Instant printing', body: ar ? 'F8 للدفع، اختيار نقداً أو بطاقة، وطباعة تلقائية 58/80مم.' : 'F8 to pay, cash or card, automatic 58/80mm receipt printing.' },
    { icon: Zap, title: ar ? 'سرعة مجرّبة' : 'Proven speed', body: ar ? 'شاشة الفوترة من 8 ثوانٍ إلى أقل من ثانية في متجر حقيقي.' : 'Billing screen from ~8 seconds to under 1 in a real store.' },
  ];

  return (
    <main className="bg-white dark:bg-navy-900 transition-colors">
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 text-white" style={{ background: 'radial-gradient(ellipse 65% 55% at 78% 30%, rgba(52,211,153,0.20) 0%, rgba(198,160,92,0) 60%), linear-gradient(155deg, #064e3b 0%, #022c22 50%, #011a14 100%)' }}>
        <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-emerald-300/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-emerald-200">
                <Store className="w-4 h-4" /> {ar ? 'قطاع فياوس — أنظمة نقاط البيع' : 'FIAUS Sector — POS Systems'}
              </p>
              <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-tight text-emerald-50">
                {ar ? <>نظام نقاط بيع <span className="text-emerald-300">لا يتوقف</span> أبداً</> : <>The POS system that <span className="text-emerald-300">never stops</span> selling</>}
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-emerald-100/85 max-w-xl">
                {ar
                  ? 'بُني خلف كاونتر سوبرماركت حقيقي بفرعين، ويعمل هناك كل يوم. فوترة سريعة، بيع دون اتصال، مخزون حي، ورمز ZATCA على كل فاتورة.'
                  : 'Built behind the counter of a real two-branch supermarket, and running there every day. Fast billing, offline sales, live inventory, and ZATCA QR on every receipt.'}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <button onClick={onOpenStartProject} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-emerald-950 bg-gradient-to-b from-emerald-300 to-emerald-500 hover:from-emerald-200 hover:to-emerald-400 shadow-lg shadow-black/30 transition-all">
                  {ar ? 'اطلب عرضاً لمتجرك' : 'Request a demo for your store'} <ArrowUpRight className="w-4 h-4" />
                </button>
                <Link to="/blog/offline-pos-billing-saudi-supermarket" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-emerald-100 border border-emerald-300/40 hover:bg-emerald-300/10 transition-colors">
                  {ar ? 'كيف يعمل دون اتصال؟' : 'How offline billing works'}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#04342a]/90 border border-emerald-300/25 shadow-[0_32px_70px_rgba(0,0,0,0.5)] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-emerald-200">FIAUS Tech POS</p>
                    <p className="mt-1 font-bold text-emerald-50">{ar ? 'لوحة تحكم المتجر' : 'Store dashboard'}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-300 border border-emerald-400/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" /> LIVE
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  {[{ v: '15,385', l: ar ? 'منتج' : 'products' }, { v: '<1s', l: ar ? 'بحث وفوترة' : 'search & bill' }, { v: '2', l: ar ? 'فرع' : 'branches' }].map((s) => (
                    <div key={s.l} className="rounded-xl bg-white/5 border border-white/10 py-3.5 px-2">
                      <p className="text-lg sm:text-xl font-extrabold text-emerald-300">{s.v}</p>
                      <p className="text-[11px] text-emerald-100/70 mt-0.5">{s.l}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-emerald-50">
                  {(ar ? ['فوترة بالباركود — F8 للدفع والطباعة', 'البيع يعمل دون إنترنت', 'رمز ZATCA على كل فاتورة'] : ['Barcode billing — F8 to pay & print', 'Sells fully offline', 'ZATCA QR on every receipt']).map((t) => (
                    <li key={t} className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectorSamples sector="pos" />
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'كل ما يحتاجه متجرك' : 'Everything your store needs'}
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-850/70 p-7">
                <span className="w-11 h-11 rounded-xl flex items-center justify-center text-emerald-300" style={{ background: 'linear-gradient(155deg, #059669, #065f46)' }}>
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-2xl p-8 sm:p-10 text-center text-white" style={{ background: 'linear-gradient(155deg, #059669, #065f46)' }}>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-50">
              {ar ? 'جاهز لترقية متجرك؟' : 'Ready to upgrade your store?'}
            </h3>
            <p className="mt-3 text-emerald-100/85 max-w-xl mx-auto">
              {ar ? 'أخبرنا عن متجرك — عدد الفروع والمنتجات — ونرد عليك بخطة واضحة وعرض سعر.' : 'Tell us about your store — branches and product count — and we reply with a clear plan and quote.'}
            </p>
            <button onClick={onOpenStartProject} className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-emerald-950 bg-gradient-to-b from-emerald-300 to-emerald-500 hover:from-emerald-200 hover:to-emerald-400 transition-all">
              {ar ? 'ابدأ الآن' : 'Get started'} <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
