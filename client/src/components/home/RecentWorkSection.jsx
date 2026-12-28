import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, HeartPulse, Store } from 'lucide-react';

// Proof, not promises: systems that are running today, with real numbers.
export default function RecentWorkSection() {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const cards = [
    {
      icon: Store,
      tag: ar ? 'نظام نقاط بيع — يعمل الآن' : 'POS system — live now',
      title: 'FIAUS TECH POS',
      body: ar
        ? 'نظام بيع كامل لسوبرماركت حقيقي بفرعين و15,385 منتجاً: فوترة بالباركود، بيع دون اتصال، مخزون، ورمز ZATCA. زمن الفوترة من 8 ثوانٍ إلى أقل من ثانية.'
        : 'Full retail system for a real two-branch supermarket with 15,385 products: barcode billing, offline sales, inventory and ZATCA QR. Billing went from ~8 seconds to under 1.',
      stat: '<1s',
      statLabel: ar ? 'زمن الفوترة بعد التحسين' : 'billing time after the speed fix',
      meta: ar ? 'تجارة تجزئة · السعودية' : 'Retail · Saudi Arabia',
      href: '/pos',
      cta: ar ? 'صفحة نظام POS' : 'Open the POS page',
    },
    {
      icon: HeartPulse,
      tag: ar ? 'منصة ويب — رعاية صحية' : 'Web platform — healthcare',
      title: 'CareSync',
      body: ar
        ? 'منصة لحجز الأخصائيين الطبيين مع لوحة تحكم للإدارة وبيانات حقيقية، سُلّمت وحصلت على الدرجة الكاملة 60/60.'
        : 'Specialist booking platform with an admin dashboard and real data — delivered and scored a full 60/60.',
      stat: '60/60',
      statLabel: ar ? 'درجة التسليم الكاملة' : 'full delivery score',
      meta: ar ? 'صحة · ويب' : 'Healthcare · Web',
      href: '/projects',
      cta: ar ? 'شاهد المشاريع' : 'View projects',
    },
    {
      icon: BookOpen,
      tag: ar ? 'نشر — كتاب كامل على الموقع' : 'Publishing — full book online',
      title: 'FIAUS Publication',
      body: ar
        ? 'رواية بنغالية من 124 صفحة و20 فصلاً، تُقرأ وتُحمَّل من موقعنا مباشرة، مع روابط لكل فصل تفتح الصفحة الصحيحة.'
        : 'A 124-page, 20-chapter Bengali novel, readable and downloadable right from this site, with chapter links that open the exact page.',
      stat: '124',
      statLabel: ar ? 'صفحة · 20 فصلاً على الموقع' : 'pages · 20 chapters, on this site',
      meta: ar ? 'كتاب · PDF' : 'Book · PDF',
      href: '/publications',
      cta: ar ? 'افتح المنشورات' : 'Open publications',
    },
  ];

  return (
    <section id="recent-work" className="section-y border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900">
      <div className="container-site">
        <p className="eyebrow">{ar ? 'أحدث الأعمال' : 'Recent work'}</p>
        <h2 className="section-title">{ar ? 'أنظمة حقيقية، تعمل اليوم' : 'Real systems, running today'}</h2>
        <p className="section-lead">
          {ar
            ? 'لا نعرض وعوداً — نعرض ما بنيناه ويعمل الآن في متجرنا وعلى موقعنا.'
            : 'We do not show promises — we show what we built and what is running right now in our own store and on this site.'}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map(({ icon: Icon, tag, title, body, stat, statLabel, meta, href, cta }) => (
            <article key={title} className="card card-hover flex flex-col p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{meta}</span>
              </div>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">
                {tag}
              </p>
              <h3 className="mt-1.5 text-h3 text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
              <p className="mt-6 flex items-baseline gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <span className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">{stat}</span>
                <span className="text-xs font-medium leading-snug text-slate-500 dark:text-slate-400">{statLabel}</span>
              </p>
              <Link to={href} className="link-arrow mt-6">
                {cta}
                <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
