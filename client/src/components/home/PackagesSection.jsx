import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Check, Store, Globe, Bot } from 'lucide-react';

export default function PackagesSection({ onOpenStartProject }) {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const packages = [
    {
      icon: Store,
      name: ar ? 'نظام نقاط بيع للمتاجر' : 'Retail POS System',
      who: ar ? 'للسوبرماركت والمتاجر في السعودية' : 'For supermarkets & shops in Saudi Arabia',
      items: ar
        ? ['فوترة بالباركود وطباعة فورية', 'بيع دون اتصال + مزامنة تلقائية', 'مخزون وفروع متعددة', 'رمز QR متوافق مع ZATCA', 'تدريب فريقك على النظام']
        : ['Barcode billing & instant printing', 'Offline sales + automatic sync', 'Inventory & multiple branches', 'ZATCA-compliant QR receipts', 'Staff training included'],
      time: ar ? 'يُبنى على مقاس متجرك' : 'Built around your store',
      featured: true,
    },
    {
      icon: Globe,
      name: ar ? 'موقع أو منصة ويب' : 'Website / Web Platform',
      who: ar ? 'للشركات التي تحتاج حضوراً يليق بها' : 'For businesses that need a serious online presence',
      items: ar
        ? ['تصميم مخصص، لا قوالب جاهزة', 'عربي / إنجليزي مع RTL كامل', 'لوحة تحكم لإدارة المحتوى', 'سرعة عالية وSEO سليم', 'ربط واتساب لاستقبال العملاء']
        : ['Custom design, no templates', 'Arabic / English with full RTL', 'Admin panel to manage content', 'Fast loading, clean SEO', 'WhatsApp lead capture'],
      time: ar ? 'من صفحة تعريفية إلى منصة كاملة' : 'From company site to full platform',
      featured: false,
    },
    {
      icon: Bot,
      name: ar ? 'أتمتة وذكاء اصطناعي' : 'Automation & AI',
      who: ar ? 'لمن يريد تقليل العمل اليدوي المتكرر' : 'For teams drowning in repetitive manual work',
      items: ar
        ? ['أتمتة الردود والمتابعة على واتساب', 'تقارير وتنبيهات تلقائية', 'ربط أنظمتك الحالية ببعضها', 'مساعد ذكاء اصطناعي لعملك', 'قياس النتيجة قبل وبعد']
        : ['WhatsApp reply & follow-up automation', 'Automatic reports and alerts', 'Connect your existing tools', 'AI assistant trained on your business', 'Before/after results measured'],
      time: ar ? 'نبدأ بأكثر مهمة تستهلك وقتك' : 'We start with your biggest time sink',
      featured: false,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 dark:bg-navy-900/60 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-[#a8843f] dark:text-[#d8c49a]">
            {ar ? 'باقات العمل' : 'Ways to work with us'}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'اختر ما يحتاجه عملك' : 'Pick what your business needs'}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
            {ar
              ? 'السعر النهائي يعتمد على حجم عملك — أخبرنا بما تحتاجه ونرد عليك بعرض واضح قبل أي التزام.'
              : 'Final pricing depends on your scale — tell us what you need and we reply with a clear quote before any commitment.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {packages.map(({ icon: Icon, name, who, items, time, featured }) => (
            <article
              key={name}
              className={
                featured
                  ? 'relative flex flex-col rounded-2xl p-7 text-white shadow-xl bg-gradient-to-b from-[#07303a] to-[#04222a] border border-[#c6a05c]/40'
                  : 'relative flex flex-col rounded-2xl p-7 bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 shadow-sm'
              }
            >
              {featured && (
                <span className="absolute -top-3 left-6 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] text-[#231a08]">
                  {ar ? 'الأكثر طلباً' : 'Most requested'}
                </span>
              )}
              <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${featured ? 'bg-white/10 text-[#e2c484]' : 'bg-[#07303a] text-[#e2c484]'}`}>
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
                    : 'mt-4 w-full py-3 rounded-xl font-semibold text-white bg-[#0a4a57] hover:bg-[#0d5a6a] transition-colors'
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
