import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, Check, Globe, MonitorSmartphone, Smartphone } from 'lucide-react';
import { LogoCoin, Reveal } from './Brand';

// Quote-based packages — no invented prices.
export default function PackagesSection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const packages = [
    {
      icon: Globe,
      name: ar ? 'موقع شركة' : 'Business Website',
      who: ar ? 'لشركة تحتاج حضوراً واضحاً على الإنترنت' : 'For a company that needs a clear presence online',
      items: ar
        ? ['تصميم مخصص بهوية علامتك', 'عربي / إنجليزي مع RTL كامل', 'سرعة عالية وSEO سليم', 'ربط واتساب لاستقبال العملاء', 'لوحة تحكم لإدارة المحتوى']
        : ['Custom design in your brand identity', 'Arabic / English with full RTL', 'Fast loading, clean SEO', 'WhatsApp lead capture', 'Admin panel to manage content'],
      time: ar ? 'من صفحة تعريفية إلى موقع متكامل' : 'From a landing page to a full company site',
      featured: false,
    },
    {
      icon: MonitorSmartphone,
      name: ar ? 'تطبيق ويب / نظام' : 'Web App / System',
      who: ar ? 'لوحات تحكم وأنظمة لإدارة عملك اليومي' : 'Dashboards and systems to run your daily operations',
      items: ar
        ? ['حسابات وصلاحيات للمستخدمين', 'لوحة تحكم وتقارير حية', 'قاعدة بيانات آمنة وقابلة للنمو', 'ربط مع خدمات الدفع والرسائل', 'دعم وتطوير مستمر']
        : ['User accounts and permissions', 'Live dashboard and reports', 'Secure, scalable database', 'Payment and messaging integrations', 'Ongoing support and development'],
      time: ar ? 'يُبنى على مقاس عملياتك' : 'Built around how your business actually runs',
      featured: true,
    },
    {
      icon: Smartphone,
      name: ar ? 'تطبيق جوال' : 'Mobile App',
      who: ar ? 'لخدمة تصل إلى عميلك على هاتفه' : 'For a service your customers use on their phones',
      items: ar
        ? ['أندرويد وآيفون من قاعدة واحدة', 'تجربة سريعة وسلسة', 'إشعارات فورية لعملائك', 'ربط كامل مع موقعك ونظامك', 'نشر على المتاجر ومتابعة']
        : ['Android & iOS from one codebase', 'Fast, smooth experience', 'Push notifications to customers', 'Fully connected to your site and system', 'Store publishing and follow-up'],
      time: ar ? 'من الفكرة إلى المتجر' : 'From idea to the app stores',
      featured: false,
    },
  ];

  return (
    <section className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#f7f5ef_0%,#fdf6e3_38%,#eef2ff_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none">
      <div aria-hidden="true" className="pointer-events-none absolute end-[-8rem] top-16 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.26),transparent_68%)] blur-2xl dark:bg-none" />
      <div className="container-site relative">
       <Reveal>
        <p className="eyebrow">{ar ? 'باقات التطوير' : 'Development packages'}</p>
        <h2 className="section-title">{ar ? 'اختر ما يحتاجه عملك' : 'Pick what your business needs'}</h2>
        <p className="section-lead">
          {ar
            ? 'السعر النهائي يعتمد على حجم المشروع — أخبرنا بما تحتاجه ونرد عليك بعرض واضح قبل أي التزام.'
            : 'Final pricing depends on the size of the project — tell us what you need and we reply with a clear quote before any commitment.'}
        </p>
       </Reveal>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:mt-16">
          {packages.map(({ icon: Icon, name, who, items, time, featured }, pkgIndex) => (
            <Reveal key={name} delay={pkgIndex * 110} className="h-full">
            <article
              className={
                featured
                  ? 'relative flex h-full flex-col rounded-[26px] border border-brand-400/40 bg-[linear-gradient(160deg,#1e1b4b_0%,#312e81_48%,#1d4ed8_130%)] p-7 text-white shadow-[0_44px_84px_-36px_rgba(49,46,129,0.85)] dark:rounded-xl dark:border-slate-600 dark:bg-ink-950 dark:bg-none dark:shadow-panel lg:-my-3 lg:py-10'
                  : 'card card-hover flex h-full flex-col rounded-[26px] border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(238,242,255,0.92))] p-7 shadow-[0_28px_56px_-32px_rgba(49,46,129,0.55),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur dark:rounded-2xl dark:border-slate-800 dark:bg-navy-850 dark:bg-none dark:shadow-card'
              }
            >
              {featured && (
                <>
                  <div aria-hidden="true" className="pointer-events-none absolute -end-8 -top-8 h-44 w-44 rounded-full bg-cyan-400/25 blur-3xl" />
                  <LogoCoin className="!absolute end-6 top-6 h-14 w-14 opacity-95 shadow-[0_16px_34px_-12px_rgba(2,6,23,0.8)] ring-2 ring-white/70" />
                </>
              )}
              {featured && (
                <span className="absolute -top-3 start-6 z-10 rounded-full bg-[linear-gradient(135deg,#f59e0b,#f97316)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-[0_12px_26px_-10px_rgba(217,119,6,0.9)] dark:rounded-md dark:bg-brand-600 dark:bg-none dark:font-bold dark:shadow-none">
                  {ar ? 'الأكثر طلباً' : 'Most requested'}
                </span>
              )}
              <span
                className={
                  featured
                    ? 'flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white'
                    : 'icon-tile'
                }
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className={`mt-5 text-h3 ${featured ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
                {name}
              </h3>
              <p className={`mt-1.5 text-sm leading-relaxed ${featured ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                {who}
              </p>
              <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${featured ? 'border-white/15' : 'border-slate-100 dark:border-slate-800'}`}>
                {items.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 ${featured ? 'text-slate-100' : 'text-slate-700 dark:text-slate-200'}`}
                  >
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? 'text-brand-300' : 'text-brand-700 dark:text-brand-300'}`}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className={`mt-6 text-xs font-semibold ${featured ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {time}
              </p>
              <button
                type="button"
                onClick={onOpenStartProject}
                className={featured ? 'btn-white mt-4 w-full' : 'btn-primary mt-4 w-full'}
              >
                {ar ? 'اطلب عرض سعر' : 'Request a quote'}
                <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
              </button>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
