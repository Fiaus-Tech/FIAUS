import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, CheckCircle2, WifiOff, Zap } from 'lucide-react';

export default function HeroSection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const scrollToWork = () => {
    document.getElementById('recent-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const proof = ar
    ? ['نظام نقاط بيع يعمل فعلياً في متجرنا', 'فوترة دون اتصال + رمز ZATCA', 'إنجليزي / عربي / بنغالي']
    : ['POS running live in our own supermarket', 'Offline billing + ZATCA QR', 'English / Arabic / Bengali'];

  return (
    <section
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 text-white"
      style={{
        background:
          'radial-gradient(ellipse 65% 55% at 78% 30%, rgba(198,160,92,0.18) 0%, rgba(198,160,92,0) 60%), linear-gradient(155deg, #07303a 0%, #04222a 50%, #02141a 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#c6a05c]/20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase text-[#d8c49a]">
              {ar ? 'فياوس تك — أنظمة للتجارة والأعمال' : 'FIAUS Tech — Systems for retail & business'}
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight text-[#f6efdd]">
              {ar ? (
                <>نبني أنظمة نقاط البيع والويب والذكاء الاصطناعي التي <span className="text-[#e2c484]">تعمل فعلاً</span> في متجرك</>
              ) : (
                <>We build POS, web &amp; AI systems that <span className="text-[#e2c484]">actually run</span> your business</>
              )}
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#d9e2e0]/85 max-w-xl">
              {ar
                ? 'لسنا وكالة قوالب جاهزة. نظام نقاط البيع الخاص بنا يخدم متجراً حقيقياً كل يوم — فوترة سريعة، بيع دون اتصال، ومزامنة تلقائية. نبني لعملك بنفس المعيار.'
                : 'Not a template agency. Our own POS runs a real supermarket every day — fast billing, offline sales, automatic sync. We build for your business to the same standard.'}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={onOpenStartProject}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-[#231a08] bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] hover:from-[#efd49c] hover:to-[#d3ae6b] shadow-lg shadow-black/30 transition-all"
              >
                {ar ? 'ابدأ مشروعك' : 'Start a project'}
                <ArrowUpRight className={`w-4 h-4 ${isRTL ? '-scale-x-100' : ''}`} />
              </button>
              <button
                onClick={scrollToWork}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[#f3e5c3] border border-[#c6a05c]/50 hover:bg-[#c6a05c]/10 transition-colors"
              >
                {ar ? 'شاهد أحدث أعمالنا' : 'See recent work'}
              </button>
            </div>

            <ul className="mt-9 space-y-2.5 text-sm text-[#d9e2e0]/85">
              {proof.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c6a05c] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Product showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl bg-[#062830]/90 border border-[#c6a05c]/25 shadow-[0_32px_70px_rgba(0,0,0,0.5)] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#d8c49a]">FIAUS Tech POS</p>
                  <p className="mt-1 font-bold text-[#f6efdd]">{ar ? 'لوحة تحكم المتجر' : 'Store dashboard'}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-300 border border-emerald-400/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" /> LIVE
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { v: '15,385', l: ar ? 'منتج' : 'products' },
                  { v: '<1s', l: ar ? 'بحث وفوترة' : 'search & bill' },
                  { v: '2', l: ar ? 'فرع' : 'branches' },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl bg-white/5 border border-white/10 py-3.5 px-2">
                    <p className="text-lg sm:text-xl font-extrabold text-[#e2c484]">{s.v}</p>
                    <p className="text-[11px] text-[#d9e2e0]/70 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { icon: Zap, t: ar ? 'فوترة بالباركود — F8 للدفع والطباعة' : 'Barcode billing — F8 to pay & print' },
                  { icon: WifiOff, t: ar ? 'البيع يعمل دون إنترنت، والمزامنة تلقائياً' : 'Sells offline, syncs automatically' },
                  { icon: CheckCircle2, t: ar ? 'رمز QR متوافق مع ZATCA على كل فاتورة' : 'ZATCA QR on every receipt' },
                ].map(({ icon: Icon, t }) => (
                  <div key={t} className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-[#e8e2d2]">
                    <Icon className="w-4 h-4 text-[#c6a05c] shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/publications"
              className="group absolute -bottom-8 -left-2 sm:left-6 flex items-center gap-3.5 rounded-2xl bg-[#f6efdd] text-[#231a08] pl-3 pr-5 py-3 shadow-[0_20px_45px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 transition-transform"
            >
              <img
                src="/books/ojonma-second-volume-cover.jpg"
                alt=""
                className="w-10 h-14 object-cover rounded-sm ring-1 ring-black/15"
                loading="lazy"
              />
              <span>
                <span className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#8a6a2f]">FIAUS Publication</span>
                <span className="block text-sm font-bold mt-0.5" style={{ fontFamily: "'Noto Serif Bengali', serif" }}>
                  অজন্মা জীবনের ময়নাতদন্ত
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8a6a2f] mt-0.5">
                  <BookOpen className="w-3.5 h-3.5" /> {ar ? 'اقرأ الكتاب' : 'Read the book'}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
