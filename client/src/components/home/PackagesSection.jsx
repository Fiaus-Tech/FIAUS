import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, Check, Globe, MonitorSmartphone, Smartphone } from 'lucide-react';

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
    <section className="section-y border-t border-slate-200 bg-paper dark:border-slate-800 dark:bg-navy-900">
      <div className="container-site">
        <p className="eyebrow">{ar ? 'باقات التطوير' : 'Development packages'}</p>
        <h2 className="section-title">{ar ? 'اختر ما يحتاجه عملك' : 'Pick what your business needs'}</h2>
        <p className="section-lead">
          {ar
            ? 'السعر النهائي يعتمد على حجم المشروع — أخبرنا بما تحتاجه ونرد عليك بعرض واضح قبل أي التزام.'
            : 'Final pricing depends on the size of the project — tell us what you need and we reply with a clear quote before any commitment.'}
        </p>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:mt-16">
          {packages.map(({ icon: Icon, name, who, items, time, featured }) => (
            <article
              key={name}
              className={
                featured
                  ? 'relative flex flex-col rounded-xl border border-ink-950 bg-ink-950 p-7 text-white shadow-panel dark:border-slate-600 lg:-my-3 lg:py-10'
                  : 'card flex flex-col p-7'
              }
            >
              {featured && (
                <span className="absolute -top-3 start-6 rounded-md bg-brand-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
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
          ))}
        </div>
      </div>
    </section>
  );
}
