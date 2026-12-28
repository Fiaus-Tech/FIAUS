import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, BookOpen, HeartPulse, Store } from 'lucide-react';

export default function RecentWorkSection() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const cards = [
    {
      icon: Store,
      tag: ar ? 'نظام نقاط بيع — يعمل الآن' : 'POS system — live now',
      title: 'FIAUS TECH POS',
      body: ar
        ? 'نظام بيع كامل لسوبرماركت حقيقي بفرعين و15,385 منتجاً: فوترة بالباركود، بيع دون اتصال، مخزون، ورمز ZATCA. زمن الفوترة من 8 ثوانٍ إلى أقل من ثانية.'
        : 'Full retail system for a real two-branch supermarket with 15,385 products: barcode billing, offline sales, inventory and ZATCA QR. Billing went from ~8 seconds to under 1.',
      meta: ar ? 'تجارة تجزئة · السعودية' : 'Retail · Saudi Arabia',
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
      meta: ar ? 'كتاب · PDF' : 'Book · PDF',
      href: '/publications',
      cta: ar ? 'افتح المنشورات' : 'Open publications',
    },
    {
      icon: HeartPulse,
      tag: ar ? 'منصة ويب — رعاية صحية' : 'Web platform — healthcare',
      title: 'CareSync',
      body: ar
        ? 'منصة لحجز الأخصائيين الطبيين مع لوحة تحكم للإدارة وبيانات حقيقية، سُلّمت وحصلت على الدرجة الكاملة 60/60.'
        : 'Specialist booking platform with an admin dashboard and real data — delivered and scored a full 60/60.',
      meta: ar ? 'صحة · ويب' : 'Healthcare · Web',
      href: '/projects',
      cta: ar ? 'شاهد المشاريع' : 'View projects',
    },
  ];

  return (
    <section id="recent-work" className="py-16 sm:py-20 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-[#a8843f] dark:text-[#d8c49a]">
            {ar ? 'أحدث الأعمال' : 'Recent work'}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'أنظمة حقيقية، تعمل اليوم' : 'Real systems, running today'}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
            {ar
              ? 'لا نعرض وعوداً — نعرض ما بنيناه ويعمل الآن في متجرنا وعلى موقعنا.'
              : 'We don’t show promises — we show what we built and what is running right now in our own store and on this site.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map(({ icon: Icon, tag, title, body, meta, href, cta }) => (
            <article
              key={title}
              className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-850/70 p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-xl bg-[#07303a] text-[#e2c484] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{meta}</span>
              </div>
              <p className="mt-5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#a8843f] dark:text-[#d8c49a]">{tag}</p>
              <h3 className="mt-1.5 text-xl font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">{body}</p>
              <Link
                to={href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a4a57] dark:text-[#e2c484] hover:gap-2.5 transition-all"
              >
                {cta} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
