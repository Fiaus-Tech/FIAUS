import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, BedDouble, Compass, Map, Plane, ShieldCheck, Sparkles } from 'lucide-react';

export default function TravelPage({ onOpenStartProject }) {
  const { language } = useLanguage();
  const ar = language === 'ar';

  useEffect(() => {
    const prev = document.title;
    document.title = 'FIAUS Travel Agency | Trips, Flights & Hotels';
    return () => { document.title = prev; };
  }, []);

  const services = [
    { icon: Plane, title: ar ? 'حجوزات طيران' : 'Flight bookings', body: ar ? 'خيارات طيران تناسب ميزانيتك ومواعيدك، دون عناء المقارنة بنفسك.' : 'Flight options matched to your budget and schedule, without the comparison headache.' },
    { icon: BedDouble, title: ar ? 'فنادق وإقامة' : 'Hotels & stays', body: ar ? 'إقامة مختارة بعناية — من رحلات العمل إلى الإجازات العائلية.' : 'Hand-picked stays, from business trips to family holidays.' },
    { icon: Map, title: ar ? 'تخطيط رحلات كاملة' : 'Full trip planning', body: ar ? 'برنامج يوم بيوم: وصول، تنقل، معالم، ووقت حر — كل شيء مرتب.' : 'Day-by-day itineraries: arrival, transport, sights, and free time — all arranged.' },
    { icon: Compass, title: ar ? 'تجارب وجولات' : 'Tours & experiences', body: ar ? 'جولات وأنشطة تجعل الرحلة ذكرى، لا مجرد تنقل.' : 'Tours and activities that make the trip a memory, not just transport.' },
    { icon: ShieldCheck, title: ar ? 'مساعدة موثوقة' : 'Trusted assistance', body: ar ? 'متابعة قبل الرحلة وأثناءها، وتعامل واضح بلا مفاجآت.' : 'Support before and during your trip, with clear dealing and no surprises.' },
    { icon: Sparkles, title: ar ? 'رحلات مصممة لك' : 'Trips designed for you', body: ar ? 'شهر عسل، عائلة، عمل أو مغامرة — نصمم حولك أنت.' : 'Honeymoon, family, business or adventure — designed around you.' },
  ];

  const steps = ar
    ? ['أخبرنا بوجهتك ومواعيدك وميزانيتك', 'نرسل لك خيارات واضحة للمقارنة', 'تختار، ونرتب كل شيء عنك', 'تسافر وبالك مرتاح']
    : ['Tell us your destination, dates and budget', 'We send clear options to compare', 'You choose — we arrange everything', 'You travel with peace of mind'];

  return (
    <main className="bg-white dark:bg-navy-900 transition-colors">
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 text-white" style={{ background: 'radial-gradient(ellipse 65% 55% at 20% 25%, rgba(198,160,92,0.20) 0%, rgba(198,160,92,0) 60%), linear-gradient(155deg, #0a4a57 0%, #06303a 50%, #02141a 100%)' }}>
        <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#c6a05c]/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#d8c49a]">
              <Plane className="w-4 h-4" /> {ar ? 'قطاع فياوس — وكالة السفر' : 'FIAUS Sector — Travel Agency'}
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-tight text-[#f6efdd]">
              {ar ? <>رحلتك القادمة، <span className="text-[#e2c484]">مرتبة بالكامل</span></> : <>Your next trip, <span className="text-[#e2c484]">fully arranged</span></>}
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#d9e2e0]/85">
              {ar
                ? 'وكالة فياوس للسفر تخطط وتحجز رحلتك من الباب إلى الباب — طيران، فنادق، تنقلات وتجارب — بخيارات واضحة وتعامل موثوق.'
                : 'FIAUS Travel Agency plans and books your trip door to door — flights, hotels, transport and experiences — with clear options and trusted dealing.'}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button onClick={onOpenStartProject} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-[#231a08] bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] hover:from-[#efd49c] hover:to-[#d3ae6b] shadow-lg shadow-black/30 transition-all">
                {ar ? 'خطط رحلتك' : 'Plan my trip'} <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'خدمات السفر' : 'Travel services'}
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-850/70 p-7">
                <span className="w-11 h-11 rounded-xl flex items-center justify-center text-[#e2c484]" style={{ background: 'linear-gradient(155deg, #0a4a57, #04222a)' }}>
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-850/70 p-8 sm:p-10">
            <div className="lg:col-span-5">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
                {ar ? 'كيف نعمل؟' : 'How it works'}
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                {ar ? 'أربع خطوات بسيطة من أول رسالة إلى الإقلاع.' : 'Four simple steps from your first message to takeoff.'}
              </p>
              <button onClick={onOpenStartProject} className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors">
                {ar ? 'ابدأ التخطيط' : 'Start planning'} <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <ol className="lg:col-span-7 space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 px-5 py-4">
                  <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-extrabold text-sm text-[#231a08] bg-gradient-to-b from-[#e6c98c] to-[#c6a05c]">{i + 1}</span>
                  <span className="font-medium text-slate-800 dark:text-slate-100">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
