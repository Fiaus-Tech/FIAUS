import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Gauge, Languages, PenTool, ShieldCheck } from 'lucide-react';
import { LogoCoin, Reveal } from './Brand';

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
    <section className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#eef2ff_0%,#ffffff_55%,#f7f5ef_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none">
      {/* Brand moment: the medallion watching over the section */}
      <img src="/assets/logo.jpeg" alt="" aria-hidden="true" width="512" height="512" loading="lazy" className="pointer-events-none absolute -end-24 -top-16 h-80 w-80 rounded-full object-cover opacity-[0.08] mix-blend-multiply dark:opacity-[0.05] dark:mix-blend-normal" />
      <div className="container-site relative">
       <Reveal>
        <div className="flex items-center gap-4">
          <LogoCoin className="h-14 w-14 shadow-[0_18px_38px_-16px_rgba(30,27,75,0.65)] ring-4 ring-white dark:ring-navy-800" />
          <div>
            <p className="eyebrow">{ar ? 'لماذا فياوس تك' : 'Why FIAUS Tech'}</p>
            <h2 className="section-title !mt-2">
              {ar ? 'عمل واضح، من البداية إلى ما بعد الإطلاق' : 'Clear work, from kickoff to after launch'}
            </h2>
          </div>
        </div>
       </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-brand-900/10 pt-10 dark:gap-x-8 dark:gap-y-10 dark:border-slate-800 sm:grid-cols-2 xl:grid-cols-4">
          {points.map(({ icon: Icon, title, body }, i) => {
            const tile = [
              'from-brand-600 to-blue-600 shadow-[0_14px_28px_-12px_rgba(79,70,229,0.85)]',
              'from-cyan-500 to-sky-600 shadow-[0_14px_28px_-12px_rgba(2,132,199,0.8)]',
              'from-amber-500 to-orange-500 shadow-[0_14px_28px_-12px_rgba(217,119,6,0.8)]',
              'from-emerald-500 to-teal-600 shadow-[0_14px_28px_-12px_rgba(5,150,105,0.8)]',
            ][i % 4];
            return (
            <Reveal key={title} delay={i * 100} className="h-full">
            <div className="group h-full rounded-[24px] border border-white/80 bg-white/75 p-6 shadow-[0_26px_52px_-32px_rgba(49,46,129,0.55),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur transition duration-500 ease-standard hover:-translate-y-1.5 dark:rounded-none dark:border-0 dark:bg-transparent dark:p-0 dark:shadow-none dark:backdrop-blur-none dark:hover:translate-y-0">
              <div className="flex items-center justify-between">
                <span className={`icon-tile h-12 w-12 rounded-2xl border-0 bg-gradient-to-br text-white transition-transform duration-500 ease-standard group-hover:-rotate-6 group-hover:scale-110 ${tile}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-lg font-extrabold text-brand-200 dark:text-sm dark:font-bold dark:text-slate-600" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-[17px] font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
            </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
