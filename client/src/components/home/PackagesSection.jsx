import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Check, Globe, MonitorSmartphone, Smartphone } from 'lucide-react';

export default function PackagesSection({ onOpenStartProject }) {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const packages = [
    {
      icon: Globe,
      name: ar ? 'موقع شركة' : 'Business Website',
      who: ar ? 'حضور احترافي يليق بشركتك' : 'A professional presence your company deserves',
      items: ar
        ? ['تصميم مخصص بهوية علامتك', 'عربي / إنجليزي مع RTL كامل', 'سرعة عالية وSEO سليم', 'ربط واتساب لاستقبال العملاء', 'لوحة تحكم لإدارة المحتوى']
        : ['Custom design in your brand identity', 'Arabic / English with full RTL', 'Fast loading, clean SEO', 'WhatsApp lead capture', 'Admin panel to manage content'],
      time: ar ? 'من صفحة تعريفية إلى موقع متكامل' : 'From landing page to full company site',
      featured: false,
    },
    {
      icon: MonitorSmartphone,
      name: ar ? 'تطبيق ويب / نظام' : 'Web App / System',
      who: ar ? 'لوحات تحكم وأنظمة إدارة أعمال' : 'Dashboards and business management systems',
      items: ar
        ? ['حسابات وصلاحيات للمستخدمين', 'لوحة تحكم وتقارير حية', 'قاعدة بيانات آمنة وقابلة للنمو', 'ربط مع خدمات الدفع والرسائل', 'دعم وتطوير مستمر']
        : ['User accounts and permissions', 'Live dashboard and reports', 'Secure, scalable database', 'Payment and messaging integrations', 'Ongoing support and development'],
      time: ar ? 'يُبنى على مقاس عملياتك' : 'Built around your operations',
      featured: true,
    },
    {
      icon: Smartphone,
      name: ar ? 'تطبيق جوال' : 'Mobile App',
      who: ar ? 'تطبيقك في جيب عميلك' : 'Your app in your customer’s pocket',
      items: ar
        ? ['أندرويد وآيفون من قاعدة واحدة', 'تجربة سريعة وسلسة', 'إشعارات فورية لعملائك', 'ربط كامل مع موقعك ونظامك', 'نشر على المتاجر ومتابعة']
        : ['Android & iOS from one codebase', 'Fast, smooth experience', 'Push notifications to customers', 'Fully connected to your site/system', 'Store publishing and follow-up'],
      time: ar ? 'من الفكرة إلى المتجر' : 'From idea to the app stores',
      featured: false,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 dark:bg-navy-900/60 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-brand-700 dark:text-gold-300">
            {ar ? 'باقات التطوير' : 'Development packages'}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'اختر ما يحتاجه عملك' : 'Pick what your business needs'}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
            {ar
              ? 'السعر النهائي يعتمد على حجم المشروع — أخبرنا بما تحتاجه ونرد عليك بعرض واضح قبل أي التزام.'
              : 'Final pricing depends on project scale — tell us what you need and we reply with a clear quote before any commitment.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {packages.map(({ icon: Icon, name, who, items, time, featured }) => (
            <article
              key={name}
              className={
                featured
                  ? 'relative flex flex-col rounded-2xl p-7 text-white shadow-xl border border-[#c6a05c]/40'
                  : 'relative flex flex-col rounded-2xl p-7 bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 shadow-sm'
              }
              style={featured ? { background: 'linear-gradient(180deg, #07303a, #04222a)' } : undefined}
            >
              {featured && (
                <span className="absolute -top-3 left-6 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] text-[#231a08]">
                  {ar ? 'الأكثر طلباً' : 'Most requested'}
                </span>
              )}
              <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${featured ? 'bg-white/10 text-[#e2c484]' : 'bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-gold-300 border border-brand-100 dark:border-brand-800'}`}>
                <Icon className="w-5 h-5" />
              </span>
              <h3 className={`mt-5 text-xl font-bold ${featured ? 'text-[#f6efdd]' : 'text-slate-950 dark:text-white'}`}>{name}</h3>
              <p className={`mt-1 text-sm ${featured ? 'text-[#d9e2e0]/80' : 'text-slate-500 dark:text-slate-400'}`}>{who}</p>
              <ul className="mt-5 space-y-2.5 text-sm flex-1">
                {items.map((item) => (
                  <li key={item} className={`flex items-start gap-2.5 ${featured ? 'text-[#e8e2d2]' : 'text-slate-700 dark:text-slate-200'}`}>
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#c6a05c]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className={`mt-5 text-xs font-semibold ${featured ? 'text-[#d8c49a]' : 'text-slate-500 dark:text-slate-400'}`}>{time}</p>
              <button
                onClick={onOpenStartProject}
                className={
                  featured
                    ? 'mt-4 w-full py-3 rounded-xl font-semibold text-[#231a08] bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] hover:from-[#efd49c] hover:to-[#d3ae6b] transition-all'
                    : 'mt-4 w-full py-3 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors'
                }
              >
                {ar ? 'اطلب عرض سعر' : 'Request a quote'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
