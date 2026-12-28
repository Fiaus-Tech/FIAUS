import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Gauge, Languages, PenTool, ShieldCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const points = [
    {
      icon: PenTool,
      title: ar ? 'مصمم على مقاسك' : 'Designed around you',
      body: ar
        ? 'لا قوالب جاهزة مكررة — كل موقع وتطبيق يُبنى حول علامتك وهدفك.'
        : 'No recycled templates — every website and app is built around your brand and your goal.',
    },
    {
      icon: Gauge,
      title: ar ? 'سرعة حقيقية' : 'Real speed',
      body: ar
        ? 'صفحات خفيفة تفتح بسرعة على الجوال، لأن كل ثانية تأخير قد تخسرك عميلاً.'
        : 'Light pages that open fast on mobile, because every second of delay can cost you a customer.',
    },
    {
      icon: Languages,
      title: ar ? 'عربي وإنجليزي أصيل' : 'Native Arabic & English',
      body: ar
        ? 'واجهات RTL كاملة وتجربة متساوية باللغتين، لا ترجمة لاحقة.'
        : 'Full RTL interfaces and an equal experience in both languages — not a translation added later.',
    },
    {
      icon: ShieldCheck,
      title: ar ? 'دعم بعد الإطلاق' : 'Support after launch',
      body: ar
        ? 'لا نختفي بعد التسليم — صيانة وتطوير مستمر مع نمو عملك.'
        : 'We do not disappear after delivery — maintenance and further development as your business grows.',
    },
  ];

  return (
    <section className="section-y border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900">
      <div className="container-site">
        <p className="eyebrow">{ar ? 'لماذا فياوس تك' : 'Why FIAUS Tech'}</p>
        <h2 className="section-title">
          {ar ? 'عمل واضح، من البداية إلى ما بعد الإطلاق' : 'Clear work, from kickoff to after launch'}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-slate-200 pt-10 dark:border-slate-800 sm:grid-cols-2 xl:grid-cols-4">
          {points.map(({ icon: Icon, title, body }, i) => (
            <div key={title}>
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm font-bold text-slate-300 dark:text-slate-600" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-[17px] font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
