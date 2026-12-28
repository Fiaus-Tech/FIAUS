import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, Code2, Plane, QrCode, Store } from 'lucide-react';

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
      visual: (
        <img
          src="/assets/projects/p2/home.png"
          alt={ar ? 'لقطة من متجر رابيورا الإلكتروني الذي بنته فياوس تك' : 'Screenshot of the Rabiora e-commerce store built by FIAUS Tech'}
          width="1600"
          height="775"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-standard group-hover:scale-[1.03]"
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
      // No standalone POS screenshot ships locally yet, so the gateway
      // pairs an existing catalogue-dashboard screenshot with a receipt
      // card — the two halves of the POS story (stock + ZATCA bill).
      visual: (
        <>
          <img
            src="/assets/projects/p2/backend.png"
            alt={ar ? 'لوحة إدارة منتجات ومخزون' : 'Product catalogue and inventory dashboard'}
            width="1600"
            height="891"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[72%_0%] transition-transform duration-300 ease-standard group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-3 end-3 w-32 rotate-2 rounded-lg bg-white p-3 shadow-panel"
          >
            <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-emerald-800">
              FIAUS POS
            </p>
            <div className="mt-2 space-y-1">
              <div className="h-1 rounded bg-slate-200" />
              <div className="h-1 w-3/4 rounded bg-slate-200" />
              <div className="h-1 w-5/6 rounded bg-slate-200" />
            </div>
            <div className="mt-2.5 flex items-end justify-between gap-2">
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
          <span
            aria-hidden="true"
            className="absolute bottom-3 start-3 rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white shadow-lg"
          >
            {ar ? 'يعمل في سوبرماركتنا' : 'Live in our supermarket'}
          </span>
        </>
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
      visual: (
        <img
          src="/assets/travel/poster-1.jpg"
          alt={ar ? 'ملصق وكالة فياوس للسفر' : 'FIAUS Travel Agency poster'}
          width="900"
          height="1205"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_12%] transition-transform duration-300 ease-standard group-hover:scale-[1.03]"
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
    <section id="sectors" className="section-y border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-950">
      <div className="container-site">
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
          <p className="hidden max-w-[220px] text-sm leading-relaxed text-slate-500 dark:text-slate-400 lg:block">
            {ar
              ? 'اختر القطاع الذي تحتاجه، أو ابدأ من التطوير وسنرشدك.'
              : 'Pick the sector you need — or start with development and we will guide you.'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {sectors.map(({ icon: Icon, name, tag, body, href, cta, chip, bar, ctaColor, ring, visual }) => (
            <Link
              key={href}
              to={href}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition duration-200 ease-standard hover:-translate-y-1 hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:border-slate-800 dark:bg-navy-850 dark:focus-visible:ring-offset-navy-950 ${ring}`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-navy-900">
                {visual}
                <span
                  className={`absolute start-4 top-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] shadow-lg ${chip}`}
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
          ))}
        </div>
      </div>
    </section>
  );
}
