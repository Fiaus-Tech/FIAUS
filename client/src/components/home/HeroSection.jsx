import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, CheckCircle2, Globe, Smartphone, MonitorSmartphone } from 'lucide-react';

export default function HeroSection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const proof = ar
    ? ['مواقع وتطبيقات مصممة خصيصاً، لا قوالب جاهزة', 'عربي / إنجليزي مع دعم RTL كامل', 'من الفكرة إلى الإطلاق والدعم']
    : ['Custom websites & apps — no generic templates', 'English / Arabic with full RTL support', 'From idea to launch and ongoing support'];

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 bg-white dark:bg-navy-900 transition-colors">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 20%, rgba(20,97,111,0.12) 0%, rgba(20,97,111,0) 60%), radial-gradient(ellipse 45% 40% at 10% 85%, rgba(198,160,92,0.12) 0%, rgba(198,160,92,0) 60%)' }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-700 dark:text-gold-300">
              <span className="w-2 h-2 rounded-full bg-brand-600 dark:bg-gold-400 animate-pulse" />
              {ar ? 'فياوس تك — تطوير مواقع وتطبيقات' : 'FIAUS Tech — Website & App Development'}
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight text-slate-950 dark:text-white">
              {ar ? (
                <>نصمم ونبني <span className="text-brand-600 dark:text-gold-300">مواقع وتطبيقات</span> تنمّي عملك</>
              ) : (
                <>We design &amp; build <span className="text-brand-600 dark:text-gold-300">websites and apps</span> that grow your business</>
              )}
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
              {ar
                ? 'شركة تطوير حديثة للمواقع وتطبيقات الويب والجوال — سريعة، أنيقة، ومبنية على مقاس عملك. وتحت مظلة فياوس قطاعات متخصصة: أنظمة نقاط البيع، السفر، والنشر.'
                : 'A modern development company for websites, web apps and mobile apps — fast, smart and built around your business. Under the FIAUS umbrella sit specialist sectors: POS systems, travel, and publishing.'}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={onOpenStartProject}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md hover:shadow-glow transition-all"
              >
                {ar ? 'ابدأ مشروعك' : 'Start a project'}
                <ArrowUpRight className={`w-4 h-4 ${isRTL ? '-scale-x-100' : ''}`} />
              </button>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-slate-100 bg-slate-100/80 dark:bg-navy-800/80 hover:bg-slate-200 dark:hover:bg-navy-800 border border-slate-200 dark:border-slate-700/80 transition-all"
              >
                {ar ? 'شاهد أعمالنا' : 'See our work'}
              </Link>
            </div>

            <ul className="mt-9 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {proof.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-gold-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Device showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 shadow-[0_32px_70px_rgba(4,34,42,0.18)] overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-3 flex-1 max-w-xs text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-navy-800 rounded-md px-3 py-1.5 truncate">www.fiaus.com</span>
              </div>
              <div className="p-6 sm:p-8" style={{ background: 'linear-gradient(155deg, #07303a 0%, #04222a 55%, #02141a 100%)' }}>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#d8c49a]">FIAUS Tech</p>
                <p className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#f6efdd] leading-tight">
                  {ar ? 'موقعك القادم يبدأ هنا' : 'Your next website starts here'}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { icon: Globe, l: ar ? 'مواقع' : 'Websites' },
                    { icon: MonitorSmartphone, l: ar ? 'تطبيقات ويب' : 'Web Apps' },
                    { icon: Smartphone, l: ar ? 'تطبيقات جوال' : 'Mobile Apps' },
                  ].map(({ icon: Icon, l }) => (
                    <div key={l} className="rounded-xl bg-white/5 border border-white/10 px-3 py-4 text-center">
                      <Icon className="w-5 h-5 mx-auto text-[#e2c484]" />
                      <p className="mt-2 text-xs font-semibold text-[#e8e2d2]">{l}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2">
                  <div className="h-2 rounded-full bg-white/15 w-3/4" />
                  <div className="h-2 rounded-full bg-white/10 w-1/2" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-2 sm:left-6 w-28 sm:w-32 rounded-[1.4rem] bg-slate-950 border border-slate-700 shadow-[0_24px_50px_rgba(0,0,0,0.4)] p-2 rotate-[-4deg]">
              <div className="rounded-[1.1rem] overflow-hidden" style={{ background: 'linear-gradient(170deg, #0d4f5c, #04222a)' }}>
                <div className="px-3 pt-4 pb-3">
                  <p className="text-[8px] tracking-[0.25em] uppercase text-[#d8c49a]">FIAUS App</p>
                  <p className="mt-1.5 text-[13px] font-bold text-white leading-snug">{ar ? 'تطبيقك في جيب عميلك' : 'Your app in your customer’s pocket'}</p>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 rounded-full bg-white/25 w-4/5" />
                    <div className="h-1.5 rounded-full bg-white/15 w-3/5" />
                    <div className="h-5 rounded-md bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] w-2/3 mt-2.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
