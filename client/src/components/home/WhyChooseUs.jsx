import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Quote } from 'lucide-react';

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const metrics = [
    { v: '~8s → <1s', l: ar ? 'زمن فتح شاشة الفوترة' : 'Billing screen load time' },
    { v: '15,385', l: ar ? 'منتج في كتالوج واحد' : 'Products in one catalog' },
    { v: '100%', l: ar ? 'بيع يعمل دون إنترنت' : 'Sales keep working offline' },
    { v: '60/60', l: ar ? 'درجة منصة CareSync' : 'CareSync platform score' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-[#a8843f] dark:text-[#d8c49a]">
              {ar ? 'من متجرنا أولاً' : 'Proven in our own store first'}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
              {ar ? 'نبيع ما نستخدمه كل يوم' : 'We sell what we use every day'}
            </h2>
            <div className="mt-6 flex gap-3.5">
              <Quote className="w-6 h-6 text-[#c6a05c] shrink-0 mt-1" />
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {ar
                  ? 'نظام نقاط البيع لدينا لم يُبنَ في مكتب — بُني خلف كاونتر سوبرماركت حقيقي، حيث كل ثانية تأخير تعني طابوراً أطول. لهذا صار سريعاً، ويعمل دون اتصال، ولا يضيّع فاتورة واحدة.'
                  : 'Our POS wasn’t built in an office — it was built behind a real supermarket counter, where every second of delay means a longer queue. That’s why it’s fast, works offline, and never loses a bill.'}
              </p>
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
              {ar ? '— فريق فياوس تك، من واقع التشغيل اليومي' : '— The FIAUS Tech team, from daily operations'}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div
                key={m.l}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-850/70 px-6 py-7 text-center"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0a4a57] dark:text-[#e2c484]">{m.v}</p>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{m.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
