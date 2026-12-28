import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, Code2, Plane, Store } from 'lucide-react';

export default function SectorsSection() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const sectors = [
    {
      icon: Code2,
      name: ar ? 'تطوير المواقع والتطبيقات' : 'Website & App Development',
      tag: ar ? 'القطاع الأساسي' : 'Core sector',
      body: ar
        ? 'مواقع شركات، متاجر إلكترونية، تطبيقات ويب وجوال — تصميم حديث وأداء سريع.'
        : 'Company websites, e-commerce, web and mobile apps — modern design, fast performance.',
      href: '/services',
      grad: 'linear-gradient(150deg,#6366f1,#7c3aed)', glow: 'hover:shadow-indigo-500/20',
      cta: ar ? 'استكشف الخدمات' : 'Explore services',
    },
    {
      icon: Store,
      name: ar ? 'نظام فياوس لنقاط البيع' : 'FIAUS POS System',
      tag: 'FIAUS POS',
      body: ar
        ? 'نظام بيع متكامل للسوبرماركت والمتاجر: فوترة بالباركود، بيع دون اتصال، ورمز ZATCA.'
        : 'Complete retail system for supermarkets and shops: barcode billing, offline sales, ZATCA QR.',
      href: '/pos',
      grad: 'linear-gradient(150deg,#059669,#0d9488)', glow: 'hover:shadow-emerald-500/20',
      cta: ar ? 'افتح صفحة النظام' : 'Open POS page',
    },
    {
      icon: Plane,
      name: ar ? 'وكالة فياوس للسفر' : 'FIAUS Travel Agency',
      tag: 'FIAUS Travel',
      body: ar
        ? 'تخطيط رحلات وحجوزات فنادق وطيران وتجارب سفر مصممة حولك.'
        : 'Trip planning, hotel and flight bookings, and travel experiences designed around you.',
      href: '/travel',
      grad: 'linear-gradient(150deg,#0284c7,#f97316)', glow: 'hover:shadow-sky-500/20',
      cta: ar ? 'افتح صفحة السفر' : 'Open travel page',
    },
    {
      icon: BookOpen,
      name: ar ? 'منشورات فياوس' : 'FIAUS Publication',
      tag: 'FIAUS Publication',
      body: ar
        ? 'كتب وروايات تُقرأ وتُحمَّل من موقعنا مباشرة.'
        : 'Books and novels you can read and download right from this site.',
      href: '/publications',
      grad: 'linear-gradient(150deg,#07303a,#04222a)', glow: 'hover:shadow-amber-500/20',
      cta: ar ? 'افتح المنشورات' : 'Open publications',
    },
  ];

  return (
    <section id="sectors" className="py-16 sm:py-20 bg-slate-50 dark:bg-navy-900/60 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-brand-700 dark:text-brand-300">
            {ar ? 'قطاعات فياوس' : 'FIAUS Sectors'}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'شركة واحدة، قطاعات متخصصة' : 'One company, specialist sectors'}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
            {ar
              ? 'بدأنا بتطوير المواقع والتطبيقات، ونمونا إلى قطاعات مستقلة — لكل قطاع صفحته وخدماته.'
              : 'We started with website and app development, and grew into independent sectors — each with its own page and services.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {sectors.map(({ icon: Icon, name, tag, body, href, cta, grad, glow }) => (
            <article
              key={href}
              className={`group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-850 p-7 shadow-sm hover:shadow-xl ${glow} hover:-translate-y-1 transition-all`}
            >
              <span className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md" style={{ background: grad }}>
                <Icon className="w-6 h-6" />
              </span>
              <p className="mt-5 text-[11px] font-bold tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400">{tag}</p>
              <h3 className="mt-1.5 text-lg font-bold text-slate-950 dark:text-white leading-snug">{name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">{body}</p>
              <Link to={href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:gap-2.5 transition-all">
                {cta} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
