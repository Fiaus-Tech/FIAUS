import React, { useEffect } from 'react';
import SectorSamples from '../components/common/SectorSamples';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, Check, ChevronRight, MessageCircle } from 'lucide-react';

const WHATSAPP =
  'https://wa.me/966511269264?text=' +
  encodeURIComponent('Hello FIAUS Travel, I want to plan a trip.');

export default function TravelPage({ onOpenStartProject }) {
  const { language } = useLanguage();
  const ar = language === 'ar';

  useEffect(() => {
    const prev = document.title;
    document.title = 'FIAUS Travel Agency | Trips, Flights & Hotels';
    return () => { document.title = prev; };
  }, []);

  const services = [
    { title: ar ? 'حجوزات طيران' : 'Flight bookings', body: ar ? 'خيارات طيران تناسب ميزانيتك ومواعيدك، دون عناء المقارنة بنفسك.' : 'Flight options matched to your budget and schedule, without the comparison headache.' },
    { title: ar ? 'فنادق وإقامة' : 'Hotels & stays', body: ar ? 'إقامة مختارة بعناية — من رحلات العمل إلى الإجازات العائلية.' : 'Hand-picked stays, from business trips to family holidays.' },
    { title: ar ? 'تخطيط رحلات كاملة' : 'Full trip planning', body: ar ? 'برنامج يوم بيوم: وصول، تنقل، معالم، ووقت حر — كل شيء مرتب.' : 'Day-by-day itineraries: arrival, transport, sights, and free time — all arranged.' },
    { title: ar ? 'تجارب وجولات' : 'Tours & experiences', body: ar ? 'جولات وأنشطة تجعل الرحلة ذكرى، لا مجرد تنقل.' : 'Tours and activities that make the trip a memory, not just transport.' },
    { title: ar ? 'مساعدة موثوقة' : 'Trusted assistance', body: ar ? 'متابعة قبل الرحلة وأثناءها، وتعامل واضح بلا مفاجآت.' : 'Support before and during your trip, with clear dealing and no surprises.' },
    { title: ar ? 'رحلات مصممة لك' : 'Trips designed for you', body: ar ? 'شهر عسل، عائلة، عمل أو مغامرة — نصمم حولك أنت.' : 'Honeymoon, family, business or adventure — designed around you.' },
  ];

  const steps = ar
    ? ['أخبرنا بوجهتك ومواعيدك وميزانيتك', 'نرسل لك خيارات واضحة للمقارنة', 'تختار، ونرتب كل شيء عنك', 'تسافر وبالك مرتاح']
    : ['Tell us your destination, dates and budget', 'We send clear options to compare', 'You choose — we arrange everything', 'You travel with peace of mind'];

  const included = ar
    ? ['طيران', 'فنادق وإقامة', 'تنقلات', 'جولات وتجارب', 'متابعة قبل الرحلة وأثناءها']
    : ['Flights', 'Hotels & stays', 'Transport', 'Tours & experiences', 'Support before and during the trip'];

  return (
    <main className="bg-white dark:bg-navy-900 transition-colors">
      {/* Sector header */}
      <section className="bg-[#082f49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-14 sm:pb-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-sky-100/70">
            <Link to="/" className="hover:text-white transition-colors">{ar ? 'الرئيسية' : 'Home'}</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            <span aria-current="page" className="text-sky-100">{ar ? 'وكالة السفر' : 'Travel Agency'}</span>
          </nav>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-orange-300">
                <span className="h-px w-8 bg-orange-400" aria-hidden="true" />
                {ar ? 'قطاع فياوس — وكالة السفر' : 'FIAUS Sector — Travel Agency'}
              </p>
              <h1 className="mt-6 text-4xl sm:text-5xl font-bold leading-[1.12] tracking-tight">
                {ar ? 'رحلتك القادمة، مرتبة بالكامل' : 'Your next trip, fully arranged'}
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-sky-50/85 max-w-xl">
                {ar
                  ? 'وكالة فياوس للسفر تخطط وتحجز رحلتك من الباب إلى الباب — طيران، فنادق، تنقلات وتجارب — بخيارات واضحة وتعامل موثوق.'
                  : 'FIAUS Travel Agency plans and books your trip door to door — flights, hotels, transport and experiences — with clear options and trusted dealing.'}
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onOpenStartProject}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-semibold text-white bg-orange-600 hover:bg-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082f49] transition-colors"
                >
                  {ar ? 'خطط رحلتك' : 'Plan my trip'} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-semibold text-white border border-sky-200/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {ar ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}
                </a>
              </div>
              <p className="mt-5 text-sm text-sky-100/70">
                {ar
                  ? 'أرسل الوجهة والمواعيد والميزانية، ونرد بخيارات واضحة للمقارنة.'
                  : 'Send the destination, dates and budget — we reply with clear options to compare.'}
              </p>
            </div>

            {/* Itinerary-style summary */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-md shadow-[0_24px_50px_rgba(0,0,0,0.35)] overflow-hidden max-w-md lg:ms-auto">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
                  <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-sky-800">
                    {ar ? 'رحلة واحدة، ترتيب واحد' : 'One trip, one arrangement'}
                  </p>
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500" aria-hidden="true" />
                </div>
                <ul className="divide-y divide-slate-100">
                  {included.map((item) => (
                    <li key={item} className="flex items-center gap-3 px-6 py-3.5 text-[15px] font-medium">
                      <Check className="w-4 h-4 shrink-0 text-sky-700" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="px-6 py-4 bg-sky-50 text-sm leading-relaxed text-slate-600 border-t border-slate-200">
                  {ar
                    ? 'برنامج يوم بيوم قبل أن تسافر — تعرف أين ستكون في كل يوم.'
                    : 'A day-by-day itinerary before you travel — you know where you will be each day.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectorSamples sector="travel" />

      {/* Services */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-sky-700 dark:text-sky-300">
            <span className="h-px w-8 bg-orange-500" aria-hidden="true" />
            {ar ? 'ماذا نرتب' : 'What we arrange'}
          </p>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            {ar ? 'خدمات السفر' : 'Travel services'}
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-14">
            {services.map((s, i) => (
              <article key={s.title} className="border-t-2 border-slate-900 dark:border-slate-100 py-7 grid grid-cols-[3rem_1fr] gap-x-4">
                <span className="font-mono text-sm font-semibold text-orange-600 dark:text-orange-400 tabular-nums pt-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{s.body}</p>
                </div>
              </article>
            ))}
          </div>

          {/* How it works */}
          <div className="mt-20 border border-slate-200 dark:border-slate-800 px-6 py-10 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {ar ? 'كيف نعمل؟' : 'How it works'}
                </h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  {ar ? 'أربع خطوات بسيطة من أول رسالة إلى الإقلاع.' : 'Four simple steps from your first message to takeoff.'}
                </p>
              </div>
              <button
                onClick={onOpenStartProject}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-semibold text-white bg-sky-700 hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900 transition-colors"
              >
                {ar ? 'ابدأ التخطيط' : 'Start planning'} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
              {steps.map((s, i) => (
                <li key={s} className="border-t border-slate-300 dark:border-slate-700 pt-5">
                  <span className="font-mono text-sm font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
                    {ar ? `الخطوة ${i + 1}` : `Step ${i + 1}`}
                  </span>
                  <p className="mt-2 font-medium leading-relaxed text-slate-800 dark:text-slate-100">{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
