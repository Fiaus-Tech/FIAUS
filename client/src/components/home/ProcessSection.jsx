import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Brand';

// Plain-language process; the full version lives on /process.
export default function ProcessSection() {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const steps = ar
    ? [
        { title: 'نفهم ونخطط', desc: 'نتحدث عن عملك وهدفك، ونحدد الصفحات والمزايا والجدول الزمني قبل كتابة أي كود.' },
        { title: 'نصمم الواجهة', desc: 'ترى شكل الموقع أو التطبيق وتجربته أولاً، ونعدّل معك حتى يصبح صحيحاً.' },
        { title: 'نبني ونختبر', desc: 'نطوّر الواجهة والنظام الخلفي، ونختبر السرعة والأمان على الجوال وسطح المكتب.' },
        { title: 'نطلق وندعم', desc: 'ننشر المشروع، نضبط SEO والتحليلات، ونبقى معك للصيانة والتطوير.' },
      ]
    : [
        { title: 'Understand & plan', desc: 'We talk through your business and goal, and agree the pages, features and timeline before any code is written.' },
        { title: 'Design the interface', desc: 'You see and try the look and flow first, and we revise with you until it is right.' },
        { title: 'Build & test', desc: 'We develop the interface and the system behind it, and test speed and security on mobile and desktop.' },
        { title: 'Launch & support', desc: 'We publish the project, set up SEO and analytics, and stay with you for maintenance and growth.' },
      ];

  return (
    <section className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#f7f5ef_0%,#eef2ff_60%,#e6ecff_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none">
      <div aria-hidden="true" className="pointer-events-none absolute start-[-8rem] bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.3),transparent_68%)] blur-2xl dark:bg-none" />
      <div className="container-site relative">
       <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{ar ? 'طريقة عملنا' : 'How we work'}</p>
            <h2 className="section-title">{ar ? 'أربع خطوات واضحة' : 'Four clear steps'}</h2>
            <p className="section-lead">
              {ar
                ? 'تعرف دائماً أين وصل مشروعك وما الخطوة التالية — دون مفاجآت.'
                : 'You always know where your project stands and what happens next — no surprises.'}
            </p>
          </div>
          <Link to="/process" className="btn-secondary">
            {ar ? 'التفاصيل الكاملة' : 'The full process'}
            <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
          </Link>
        </div>
       </Reveal>

        <ol className="relative mt-12 grid grid-cols-1 gap-6 dark:gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          {/* Journey line threading the step coins (light, desktop) */}
          <span aria-hidden="true" className="absolute inset-x-10 top-9 hidden h-0.5 bg-[linear-gradient(90deg,#4f46e5,#38bdf8,#f59e0b,#10b981)] opacity-50 dark:hidden xl:block" />
          {steps.map((step, i) => {
            const coin = [
              'from-brand-600 to-blue-600 shadow-[0_16px_30px_-12px_rgba(79,70,229,0.9)]',
              'from-cyan-500 to-sky-600 shadow-[0_16px_30px_-12px_rgba(2,132,199,0.85)]',
              'from-amber-500 to-orange-500 shadow-[0_16px_30px_-12px_rgba(217,119,6,0.85)]',
              'from-emerald-500 to-teal-600 shadow-[0_16px_30px_-12px_rgba(5,150,105,0.85)]',
            ][i % 4];
            return (
            <li key={step.title} className="h-full">
             <Reveal delay={i * 120} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-[24px] border border-white/80 bg-white/80 p-6 pt-7 shadow-[0_26px_52px_-32px_rgba(49,46,129,0.55),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur transition duration-500 ease-standard hover:-translate-y-1.5 dark:rounded-none dark:border-0 dark:border-t-2 dark:border-white dark:bg-transparent dark:p-0 dark:pt-6 dark:shadow-none dark:backdrop-blur-none dark:hover:translate-y-0">
                <span aria-hidden="true" className="pointer-events-none absolute -end-2 top-0 select-none font-mono text-[88px] font-extrabold leading-none text-brand-600/[0.07] dark:hidden">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className={`relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br font-mono text-sm font-extrabold text-white ring-4 ring-white transition-transform duration-500 ease-standard group-hover:scale-110 dark:h-auto dark:w-auto dark:justify-start dark:bg-none dark:font-bold dark:text-brand-300 dark:shadow-none dark:ring-0 ${coin}`}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="relative mt-5 text-h3 text-slate-950 dark:mt-3 dark:text-white">{step.title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.desc}</p>
              </div>
             </Reveal>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
