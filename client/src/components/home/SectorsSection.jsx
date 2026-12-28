import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, Code2, Plane, Store } from 'lucide-react';

// Specialist sectors — deliberately secondary to the development offer
// above: a quiet divided list, each with its own accent colour.
export default function SectorsSection() {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const sectors = [
    {
      icon: Code2,
      name: ar ? 'تطوير المواقع والتطبيقات' : 'Website & App Development',
      tag: ar ? 'القطاع الأساسي' : 'Core sector',
      body: ar
        ? 'مواقع شركات، متاجر إلكترونية، تطبيقات ويب وجوال — تصميم مخصص وأداء سريع بالعربية والإنجليزية.'
        : 'Company websites, e-commerce, web and mobile apps — custom design and fast performance in English and Arabic.',
      href: '/services',
      accent: 'bg-sector-dev',
      cta: ar ? 'استكشف الخدمات' : 'Explore services',
    },
    {
      icon: Store,
      name: ar ? 'نظام فياوس لنقاط البيع' : 'FIAUS POS System',
      tag: 'FIAUS POS',
      body: ar
        ? 'نظام بيع متكامل للسوبرماركت والمتاجر: فوترة بالباركود، بيع دون اتصال، مخزون، ورمز ZATCA.'
        : 'Complete retail system for supermarkets and shops: barcode billing, offline sales, inventory, and ZATCA QR.',
      href: '/pos',
      accent: 'bg-sector-pos',
      cta: ar ? 'افتح صفحة النظام' : 'Open the POS page',
    },
    {
      icon: Plane,
      name: ar ? 'وكالة فياوس للسفر' : 'FIAUS Travel Agency',
      tag: 'FIAUS Travel',
      body: ar
        ? 'تخطيط رحلات وحجوزات طيران وفنادق وتنقلات، مرتبة حول مواعيدك وميزانيتك.'
        : 'Trip planning with flight, hotel and transport bookings, arranged around your dates and budget.',
      href: '/travel',
      accent: 'bg-sector-travel',
      cta: ar ? 'افتح صفحة السفر' : 'Open the travel page',
    },
    {
      icon: BookOpen,
      name: ar ? 'منشورات فياوس' : 'FIAUS Publication',
      tag: 'FIAUS Publication',
      body: ar
        ? 'كتب وروايات تُقرأ وتُحمَّل من موقعنا مباشرة.'
        : 'Books and novels you can read and download right from this site.',
      href: '/publications',
      accent: 'bg-gold-600',
      cta: ar ? 'افتح المنشورات' : 'Open publications',
    },
  ];

  return (
    <section id="sectors" className="section-y border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-950">
      <div className="container-site">
        <p className="eyebrow">{ar ? 'قطاعات فياوس' : 'FIAUS sectors'}</p>
        <h2 className="section-title">{ar ? 'شركة واحدة، قطاعات متخصصة' : 'One company, specialist sectors'}</h2>
        <p className="section-lead">
          {ar
            ? 'بدأنا بتطوير المواقع والتطبيقات، ونمونا إلى قطاعات مستقلة — لكل قطاع صفحته وخدماته.'
            : 'We started with website and app development, and grew into independent sectors — each with its own page and services.'}
        </p>

        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {sectors.map(({ icon: Icon, name, tag, body, href, cta, accent }) => (
            <article
              key={href}
              className="group grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex items-center gap-4 sm:col-span-4">
                <span className={`h-10 w-1 shrink-0 rounded-full ${accent}`} aria-hidden="true" />
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                    {tag}
                  </p>
                  <h3 className="mt-0.5 text-[17px] font-bold leading-snug text-slate-950 dark:text-white">
                    {name}
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:col-span-5">
                {body}
              </p>
              <div className="sm:col-span-3 sm:text-end">
                <Link to={href} className="link-arrow">
                  {cta}
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${isRTL ? '-scale-x-100 group-hover:-translate-x-0.5' : ''}`}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
