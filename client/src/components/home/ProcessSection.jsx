import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight } from 'lucide-react';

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
    <section className="section-y border-t border-slate-200 bg-paper dark:border-slate-800 dark:bg-navy-900">
      <div className="container-site">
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

        <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-slate-950 pt-6 dark:border-white">
              <p className="font-mono text-sm font-bold text-brand-700 dark:text-brand-300">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-h3 text-slate-950 dark:text-white">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
