import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, Bot, CheckCircle2, Cloud, Code2, Globe, Palette, ShoppingBag, Smartphone } from 'lucide-react';

const CUBE = 210;
const HALF = CUBE / 2;

export default function HeroSection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const proof = ar
    ? ['مواقع وتطبيقات مصممة خصيصاً، لا قوالب جاهزة', 'عربي / إنجليزي مع دعم RTL كامل', 'من الفكرة إلى الإطلاق والدعم']
    : ['Custom websites & apps — no generic templates', 'English / Arabic with full RTL support', 'From idea to launch and ongoing support'];

  const faces = [
    { icon: Globe, label: ar ? 'مواقع' : 'Websites', transform: `rotateY(0deg) translateZ(${HALF}px)`, bg: 'linear-gradient(150deg, rgba(99,102,241,0.92), rgba(67,56,202,0.92))' },
    { icon: Smartphone, label: ar ? 'تطبيقات' : 'Apps', transform: `rotateY(90deg) translateZ(${HALF}px)`, bg: 'linear-gradient(150deg, rgba(139,92,246,0.92), rgba(109,40,217,0.92))' },
    { icon: ShoppingBag, label: ar ? 'تجارة إلكترونية' : 'E-commerce', transform: `rotateY(180deg) translateZ(${HALF}px)`, bg: 'linear-gradient(150deg, rgba(59,130,246,0.92), rgba(37,99,235,0.92))' },
    { icon: Bot, label: ar ? 'ذكاء اصطناعي' : 'AI Solutions', transform: `rotateY(270deg) translateZ(${HALF}px)`, bg: 'linear-gradient(150deg, rgba(34,211,238,0.90), rgba(8,145,178,0.92))' },
    { icon: Palette, label: 'UI / UX', transform: `rotateX(90deg) translateZ(${HALF}px)`, bg: 'linear-gradient(150deg, rgba(217,70,239,0.88), rgba(162,28,175,0.90))' },
    { icon: Cloud, label: ar ? 'سحابة' : 'Cloud', transform: `rotateX(-90deg) translateZ(${HALF}px)`, bg: 'linear-gradient(150deg, rgba(129,140,248,0.92), rgba(79,70,229,0.92))' },
  ];

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#f6f7ff] dark:bg-navy-900 transition-colors">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 82% 18%, rgba(139,92,246,0.20) 0%, rgba(139,92,246,0) 60%), radial-gradient(ellipse 45% 40% at 8% 88%, rgba(34,211,238,0.16) 0%, rgba(34,211,238,0) 60%), radial-gradient(ellipse 35% 30% at 45% 45%, rgba(99,102,241,0.10) 0%, rgba(99,102,241,0) 65%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-700 dark:text-brand-300">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              {ar ? 'فياوس تك — تطوير مواقع وتطبيقات' : 'FIAUS Tech — Website & App Development'}
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight text-slate-950 dark:text-white">
              {ar ? (
                <>نصمم ونبني <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-violet-500 to-cyan-400">مواقع وتطبيقات</span> تنمّي عملك</>
              ) : (
                <>We design &amp; build <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-violet-500 to-cyan-400">websites and apps</span> that grow your business</>
              )}
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
              {ar
                ? 'شركة تطوير حديثة للمواقع وتطبيقات الويب والجوال — سريعة، ذكية، ومبنية على مقاس عملك. وتحت مظلة فياوس قطاعات متخصصة: أنظمة نقاط البيع، السفر، والنشر.'
                : 'A modern development company for websites, web apps and mobile apps — fast, smart and built around your business. Under the FIAUS umbrella sit specialist sectors: POS systems, travel, and publishing.'}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={onOpenStartProject}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-500 hover:to-violet-500 shadow-lg shadow-brand-600/25 transition-all"
              >
                {ar ? 'ابدأ مشروعك' : 'Start a project'}
                <ArrowUpRight className={`w-4 h-4 ${isRTL ? '-scale-x-100' : ''}`} />
              </button>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-slate-100 bg-white/80 dark:bg-navy-800/80 hover:bg-white dark:hover:bg-navy-800 border border-slate-200 dark:border-slate-700/80 shadow-sm transition-all"
              >
                {ar ? 'شاهد أعمالنا' : 'See our work'}
              </Link>
            </div>

            <ul className="mt-9 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {proof.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 3D animated scene */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[440px]">
            <div className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-brand-300/50 dark:border-brand-700/50 fiaus-orbit" />
            <div className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-tr from-brand-500/15 via-violet-500/15 to-cyan-400/15 blur-2xl" />

            <div className="fiaus-scene relative" style={{ width: CUBE, height: CUBE }}>
              <div className="fiaus-cube relative w-full h-full">
                {faces.map(({ icon: Icon, label, transform, bg }) => (
                  <div
                    key={label}
                    className="fiaus-face text-white shadow-2xl"
                    style={{ transform, background: bg, border: '1px solid rgba(255,255,255,0.35)' }}
                  >
                    <Icon className="w-10 h-10" strokeWidth={1.6} />
                    <span className="text-sm font-bold tracking-wide">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fiaus-float absolute top-2 left-0 sm:left-6 flex items-center gap-2.5 rounded-2xl bg-white/90 dark:bg-navy-850/90 backdrop-blur border border-slate-200/80 dark:border-slate-700/60 shadow-lg px-4 py-3">
              <span className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-300 flex items-center justify-center">
                <Code2 className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{ar ? 'كود نظيف وسريع' : 'Clean, fast code'}</span>
            </div>
            <div className="fiaus-float-slow absolute bottom-2 right-0 sm:right-4 flex items-center gap-2.5 rounded-2xl bg-white/90 dark:bg-navy-850/90 backdrop-blur border border-slate-200/80 dark:border-slate-700/60 shadow-lg px-4 py-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-300 flex items-center justify-center">
                <Smartphone className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{ar ? 'ويب + جوال' : 'Web + Mobile'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
