import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, HeartPulse, Store } from 'lucide-react';
import { Reveal } from './Brand';

// Recent work: real systems, described by what they do — no internal metrics.
export default function RecentWorkSection() {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const cards = [
    {
      icon: Store,
      tag: ar ? 'نظام نقاط بيع — يعمل الآن' : 'POS system — live now',
      title: 'FIAUS TECH POS',
      body: ar
        ? 'نظام بيع متكامل لسوبرماركت يعمل فعلياً: فوترة بالباركود، بيع دون اتصال، إدارة مخزون وفروع، ورمز ZATCA على كل فاتورة.'
        : 'A complete retail system running in a real supermarket: barcode billing, offline sales, inventory and branch management, and a ZATCA QR on every receipt.',
      points: ar ? ['فوترة بالباركود', 'بيع دون اتصال', 'مخزون وفروع'] : ['Barcode billing', 'Offline sales', 'Inventory & branches'],
      meta: ar ? 'تجارة تجزئة · السعودية' : 'Retail · Saudi Arabia',
      href: '/pos',
      cta: ar ? 'صفحة نظام POS' : 'Open the POS page',
    },
    {
      icon: HeartPulse,
      tag: ar ? 'منصة ويب — رعاية صحية' : 'Web platform — healthcare',
      title: 'CareSync',
      body: ar
        ? 'منصة رعاية صحية لحجز الأخصائيين الطبيين والاستشارات، مع لوحة تحكم للإدارة وإدارة المواعيد.'
        : 'A healthcare platform for specialist appointments and consultations, with an admin dashboard and appointment management.',
      points: ar ? ['حجز مواعيد', 'استشارات عن بعد', 'لوحة إدارة'] : ['Appointments', 'Telehealth', 'Admin dashboard'],
      meta: ar ? 'صحة · ويب' : 'Healthcare · Web',
      href: '/projects',
      cta: ar ? 'شاهد المشاريع' : 'View projects',
    },
    {
      icon: BookOpen,
      tag: ar ? 'نشر — كتاب كامل على الموقع' : 'Publishing — full book online',
      title: 'FIAUS Publication',
      body: ar
        ? 'رواية بنغالية بجزأيها الأول والثاني، تُقرأ وتُحمَّل من موقعنا مباشرة، مع روابط لكل فصل.'
        : 'A Bengali novel in two volumes, readable and downloadable right from this site, with a link to every chapter.',
      points: ar ? ['الجزء الأول', 'الجزء الثاني', 'قراءة وتحميل'] : ['Volume one', 'Volume two', 'Read & download'],
      meta: ar ? 'كتاب · PDF' : 'Book · PDF',
      href: '/publications',
      cta: ar ? 'افتح المنشورات' : 'Open publications',
    },
  ];

  return (
    <section id="recent-work" className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#eef2ff_0%,#e6ecff_55%,#f7f5ef_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none">
      <div aria-hidden="true" className="pointer-events-none absolute start-1/3 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.32),transparent_68%)] blur-2xl dark:bg-none" />
      <div className="container-site relative">
       <Reveal>
        <p className="eyebrow">{ar ? 'أحدث الأعمال' : 'Recent work'}</p>
        <h2 className="section-title">{ar ? 'أنظمة حقيقية، تعمل اليوم' : 'Real systems, running today'}</h2>
        <p className="section-lead">
          {ar
            ? 'لا نعرض وعوداً — نعرض ما بنيناه ويعمل الآن في متجرنا وعلى موقعنا.'
            : 'We do not show promises — we show what we built and what is running right now in our own store and on this site.'}
        </p>
       </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map(({ icon: Icon, tag, title, body, points, meta, href, cta }, cardIndex) => {
            const accent = [
              'from-emerald-500 to-teal-600 shadow-[0_14px_28px_-12px_rgba(5,150,105,0.85)]',
              'from-violet-600 to-fuchsia-500 shadow-[0_14px_28px_-12px_rgba(147,51,234,0.8)]',
              'from-[#07303a] to-[#0a4a5a] shadow-[0_14px_28px_-12px_rgba(7,48,58,0.85)]',
            ][cardIndex % 3];
            return (
            <Reveal key={title} delay={cardIndex * 110} className="h-full">
            <article className="card card-hover group relative flex h-full flex-col overflow-hidden rounded-[24px] border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(238,242,255,0.92))] p-7 shadow-[0_28px_56px_-32px_rgba(49,46,129,0.6),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur dark:rounded-2xl dark:border-slate-800 dark:bg-navy-850 dark:bg-none dark:shadow-card">
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent.split(' ')[0]} ${accent.split(' ')[1]}`} />
              <div className="flex items-center justify-between gap-4">
                <span className={`icon-tile h-12 w-12 rounded-2xl border-0 bg-gradient-to-br text-white transition-transform duration-500 ease-standard group-hover:-rotate-6 group-hover:scale-110 ${accent}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{meta}</span>
              </div>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">
                {tag}
              </p>
              <h3 className="mt-1.5 text-h3 text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
                {points.map((point) => (
                  <li key={point} className="rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-bold text-brand-800 shadow-sm dark:border-0 dark:bg-navy-800 dark:font-semibold dark:text-slate-200 dark:shadow-none">{point}</li>
                ))}
              </ul>
              <Link to={href} className="link-arrow mt-6">
                {cta}
                <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
              </Link>
            </article>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
