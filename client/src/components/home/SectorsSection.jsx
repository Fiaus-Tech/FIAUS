import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, Code2, Plane, QrCode, Store } from 'lucide-react';
import { LogoCoin, Reveal } from './Brand';

// Sector gateway: four visual cards, each sector with its own image and
// colour identity — Development indigo (core, first), POS emerald,
// Travel navy/sky, Publications teal/gold. Sits right under the hero so
// the homepage reads as one company with clear doors into each sector.
export default function SectorsSection() {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const sectors = [
    {
      icon: Code2,
      name: ar ? 'تطوير المواقع والتطبيقات' : 'Website & App Development',
      tag: ar ? 'القطاع الأساسي — ابدأ من هنا' : 'Core sector — start here',
      body: ar
        ? 'مواقع شركات، متاجر إلكترونية، تطبيقات ويب وجوال — تصميم مخصص وأداء سريع بالعربية والإنجليزية.'
        : 'Company websites, e-commerce, web and mobile apps — custom design and fast performance in English and Arabic.',
      href: '/services',
      cta: ar ? 'استكشف الخدمات' : 'Explore services',
      chip: 'bg-brand-700 text-white',
      bar: 'bg-brand-600',
      ctaColor: 'text-brand-700 dark:text-brand-300',
      ring: 'ring-2 ring-brand-600 dark:ring-brand-500',
      tint: 'bg-[linear-gradient(180deg,#ffffff,#eef2ff)] dark:bg-none',
      glow: 'shadow-[0_30px_60px_-28px_rgba(79,70,229,0.55)] hover:shadow-[0_44px_80px_-32px_rgba(79,70,229,0.65)] dark:shadow-card dark:hover:shadow-panel',
      visual: (
        <img
          src="/assets/projects/p2/home.png"
          alt={ar ? 'لقطة من متجر رابيورا الإلكتروني الذي بنته فياوس تك' : 'Screenshot of the Rabiora e-commerce store built by FIAUS Tech'}
          width="1600"
          height="775"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[18%_0%] transition-transform duration-300 ease-standard group-hover:scale-[1.03]"
        />
      ),
    },
    {
      icon: Store,
      name: ar ? 'نظام فياوس لنقاط البيع' : 'FIAUS POS System',
      tag: 'FIAUS POS',
      body: ar
        ? 'نظام بيع متكامل للسوبرماركت والمتاجر: فوترة بالباركود، بيع دون اتصال، مخزون، ورمز ZATCA.'
        : 'Complete retail system for supermarkets and shops: barcode billing, offline sales, inventory, and ZATCA QR.',
      href: '/pos',
      cta: ar ? 'افتح صفحة النظام' : 'Open the POS page',
      chip: 'bg-emerald-700 text-white',
      bar: 'bg-emerald-600',
      ctaColor: 'text-emerald-700 dark:text-emerald-300',
      ring: '',
      tint: 'bg-[linear-gradient(180deg,#ffffff,#ecfdf5)] dark:bg-none',
      glow: 'shadow-[0_30px_60px_-28px_rgba(4,120,87,0.5)] hover:shadow-[0_44px_80px_-32px_rgba(4,120,87,0.6)] dark:shadow-card dark:hover:shadow-panel',
      // CSS billing-terminal mock — a real POS look (product grid,
      // cart, ZATCA receipt), never another project's screenshot.
      visual: (
        <div className="flex h-full w-full bg-[linear-gradient(140deg,#022c22,#065f46_55%,#047857)] p-4 pt-14 sm:p-6 sm:pt-16" aria-hidden="true">
          <div className="flex w-full overflow-hidden rounded-2xl bg-white shadow-[0_28px_50px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/40 transition-transform duration-500 ease-standard group-hover:-translate-y-1 group-hover:rotate-[-0.4deg]">
            {/* Terminal: search + product grid */}
            <div className="flex min-w-0 flex-1 flex-col p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-emerald-800">FIAUS POS</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800">
                  {ar ? 'يعمل الآن' : 'LIVE'}
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] text-slate-400">
                <span className="h-3 w-3 rounded-sm border-2 border-slate-300" />
                {ar ? 'امسح الباركود أو ابحث…' : 'Scan barcode or search…'}
              </div>
              <div className="mt-2.5 grid flex-1 grid-cols-3 gap-2">
                {[
                  ['Rice 5kg', '24.00'], ['Milk 1L', '6.50'], ['Eggs 12', '11.00'],
                  ['Tea 250g', '9.75'], ['Oil 1.5L', '18.25'], ['Sugar 1kg', '4.50'],
                ].map(([name, price]) => (
                  <div key={name} className="flex flex-col justify-between rounded-lg bg-slate-50 p-2 ring-1 ring-slate-100">
                    <span className="text-[10px] font-semibold leading-tight text-slate-700">{name}</span>
                    <span className="mt-1 text-[10px] font-extrabold text-emerald-700">{price}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Cart / receipt */}
            <div className="hidden w-[38%] shrink-0 flex-col border-s border-dashed border-slate-200 bg-slate-50 p-3.5 min-[420px]:flex">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                {ar ? 'الفاتورة' : 'Bill'}
              </span>
              <div className="mt-2 space-y-1.5 text-[10px] text-slate-600">
                <p className="flex justify-between"><span>Rice 5kg</span><span>24.00</span></p>
                <p className="flex justify-between"><span>Milk 1L ×2</span><span>13.00</span></p>
                <p className="flex justify-between"><span>Eggs 12</span><span>11.00</span></p>
              </div>
              <p className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-[11px] font-extrabold text-slate-900">
                <span>{ar ? 'المجموع' : 'Total'}</span><span>48.00 SAR</span>
              </p>
              <div className="mt-auto flex items-end justify-between pt-3">
                <span className="flex h-6 items-stretch gap-[2px]" dir="ltr">
                  {[3, 1, 2, 1, 4, 1, 2, 3, 1, 2].map((w, i) => (
                    <span key={i} className="bg-slate-900" style={{ width: `${w}px` }} />
                  ))}
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-emerald-700">
                  <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                  ZATCA
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      icon: Plane,
      name: ar ? 'وكالة فياوس للسفر' : 'FIAUS Travel Agency',
      tag: 'FIAUS Travel',
      body: ar
        ? 'تخطيط رحلات وحجوزات طيران وفنادق وتنقلات، مرتبة حول مواعيدك وميزانيتك.'
        : 'Trip planning with flight, hotel and transport bookings, arranged around your dates and budget.',
      href: '/travel',
      cta: ar ? 'افتح صفحة السفر' : 'Open the travel page',
      chip: 'bg-sky-800 text-white',
      bar: 'bg-sky-600',
      ctaColor: 'text-sky-700 dark:text-sky-300',
      ring: '',
      tint: 'bg-[linear-gradient(180deg,#ffffff,#f0f9ff)] dark:bg-none',
      glow: 'shadow-[0_30px_60px_-28px_rgba(3,105,161,0.5)] hover:shadow-[0_44px_80px_-32px_rgba(3,105,161,0.6)] dark:shadow-card dark:hover:shadow-panel',
      visual: (
        <img
          src="/assets/travel/poster-1.jpg"
          alt={ar ? 'ملصق وكالة فياوس للسفر' : 'FIAUS Travel Agency poster'}
          width="900"
          height="1205"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_24%] transition-transform duration-300 ease-standard group-hover:scale-[1.03]"
        />
      ),
    },
    {
      icon: BookOpen,
      name: ar ? 'منشورات فياوس' : 'FIAUS Publication',
      tag: 'FIAUS Publication',
      body: ar
        ? 'كتب وروايات تُقرأ وتُحمَّل من موقعنا مباشرة — منها رواية «অজন্মা জীবনের ময়নাতদন্ত» بجزأيها.'
        : 'Books and novels you can read and download right from this site — including both volumes of অজন্মা জীবনের ময়নাতদন্ত.',
      href: '/publications',
      cta: ar ? 'افتح المنشورات' : 'Open publications',
      chip: 'bg-[#07303a] text-[#e2c484]',
      bar: 'bg-gold-600',
      ctaColor: 'text-[#8a6a2f] dark:text-gold-300',
      ring: '',
      tint: 'bg-[linear-gradient(180deg,#ffffff,#fdf6e3)] dark:bg-none',
      glow: 'shadow-[0_30px_60px_-28px_rgba(168,132,63,0.55)] hover:shadow-[0_44px_80px_-32px_rgba(168,132,63,0.65)] dark:shadow-card dark:hover:shadow-panel',
      visual: (
        <div className="flex h-full w-full items-end justify-center gap-4 bg-[#07303a] px-6 pt-5">
          <img
            src="/books/ojonma-first-volume-cover.jpg"
            alt={ar ? 'غلاف الجزء الأول من رواية أجونما' : 'Cover of Ojonma, volume one'}
            width="1650"
            height="2550"
            loading="lazy"
            decoding="async"
            className="h-[92%] w-auto -rotate-3 rounded-sm shadow-panel transition-transform duration-300 ease-standard group-hover:-rotate-1"
          />
          <img
            src="/books/ojonma-second-volume-cover.jpg"
            alt={ar ? 'غلاف الجزء الثاني من رواية أجونما' : 'Cover of Ojonma, volume two'}
            width="1100"
            height="1700"
            loading="lazy"
            decoding="async"
            className="h-[104%] w-auto rotate-2 rounded-sm shadow-panel transition-transform duration-300 ease-standard group-hover:rotate-0"
          />
        </div>
      ),
    },
  ];

  return (
    <section id="sectors" className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#fbfaf7_0%,#eef2ff_52%,#e6ecff_100%)] dark:border-slate-800 dark:bg-navy-950 dark:bg-none">
      <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.22),transparent_68%)] blur-2xl dark:bg-none" />
      <img src="/assets/logo.jpeg" alt="" aria-hidden="true" width="512" height="512" loading="lazy" className="pointer-events-none absolute -end-20 bottom-10 h-72 w-72 rounded-full object-cover opacity-[0.05] mix-blend-multiply dark:opacity-[0.04] dark:mix-blend-normal" />
      <div className="container-site relative">
       <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{ar ? 'قطاعات فياوس' : 'FIAUS sectors'}</p>
            <h2 className="section-title">{ar ? 'شركة واحدة، أربعة أبواب' : 'One company, four doors in'}</h2>
            <p className="section-lead">
              {ar
                ? 'بدأنا بتطوير المواقع والتطبيقات — وهو قلب عملنا — ونمونا إلى قطاعات مستقلة، لكل قطاع صفحته وخدماته وهويته.'
                : 'We started with website and app development — still the heart of FIAUS — and grew into independent sectors, each with its own page, services and identity.'}
            </p>
          </div>
          <p className="hidden max-w-[220px] rounded-3xl border border-white/70 bg-white/60 p-5 text-sm font-medium leading-relaxed text-slate-700 shadow-[0_18px_40px_-24px_rgba(49,46,129,0.55)] backdrop-blur dark:border-0 dark:bg-transparent dark:p-0 dark:font-normal dark:text-slate-400 dark:shadow-none lg:block">
            <LogoCoin className="mb-3 !flex h-10 w-10 shadow-md ring-2 ring-white dark:!hidden" />
            {ar
              ? 'اختر القطاع الذي تحتاجه، أو ابدأ من التطوير وسنرشدك.'
              : 'Pick the sector you need — or start with development and we will guide you.'}
          </p>
        </div>
       </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {sectors.map(({ icon: Icon, name, tag, body, href, cta, chip, bar, ctaColor, ring, tint, glow, visual }, sectorIndex) => (
            <Reveal key={href} delay={sectorIndex * 110} className="h-full">
            <Link
              to={href}
              className={`group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/80 transition duration-500 ease-standard hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:rounded-2xl dark:border-slate-800 dark:bg-navy-850 dark:focus-visible:ring-offset-navy-950 ${tint} ${glow} ${ring}`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-navy-900">
                {visual}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),transparent_32%,transparent_72%,rgba(2,6,23,0.18))]" />
                <span
                  className={`absolute start-4 top-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] shadow-lg ring-1 ring-white/40 backdrop-blur-sm ${chip}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {tag}
                </span>
              </div>
              <span className={`h-1.5 w-full shrink-0 ${bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                  {name}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {body}
                </p>
                <span className={`mt-6 inline-flex items-center gap-1.5 text-sm font-bold ${ctaColor}`}>
                  {cta}
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isRTL ? '-scale-x-100 group-hover:-translate-x-0.5' : ''}`}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
