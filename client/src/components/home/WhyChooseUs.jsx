import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Gauge, Languages, PenTool, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const points = [
    {
      icon: PenTool,
      title: ar ? 'تصميم على مقاسك' : 'Designed around you',
      body: ar ? 'لا قوالب جاهزة مكررة — كل موقع وتطبيق يُبنى حول علامتك وهدفك.' : 'No recycled templates — every website and app is built around your brand and goal.',
    },
    {
      icon: Gauge,
      title: ar ? 'سرعة حقيقية' : 'Real speed',
      body: ar ? 'صفحات خفيفة تفتح بسرعة على الجوال، لأن كل ثانية تأخير تخسرك عميلاً.' : 'Light pages that open fast on mobile, because every second of delay costs you a customer.',
    },
    {
      icon: Languages,
      title: ar ? 'عربي وإنجليزي أصيل' : 'Native Arabic & English',
      body: ar ? 'واجهات RTL كاملة وتجربة متساوية باللغتين، لا ترجمة لاحقة.' : 'Full RTL interfaces and an equal experience in both languages, not an afterthought translation.',
    },
    {
      icon: ShieldCheck,
      title: ar ? 'دعم بعد الإطلاق' : 'Support after launch',
      body: ar ? 'لا نختفي بعد التسليم — صيانة وتطوير مستمر مع نمو عملك.' : 'We don’t disappear after delivery — ongoing maintenance and growth as your business scales.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-brand-700 dark:text-brand-300">
            {ar ? 'لماذا فياوس تك' : 'Why FIAUS Tech'}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'حديث، ذكي، ويعمل فعلاً' : 'Modern, smart, and it actually works'}
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {points.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-850/70 p-7">
              <span className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950 border border-brand-100 dark:border-brand-800 text-brand-700 dark:text-brand-300 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="mt-4 font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
