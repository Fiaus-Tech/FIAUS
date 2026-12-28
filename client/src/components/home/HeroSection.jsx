import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { LogoCoin, Reveal } from './Brand';
import {
  ArrowUpRight,
  Bot,
  Check,
  Globe,
  LayoutDashboard,
  Smartphone,
} from 'lucide-react';

// FIAUS Tech homepage hero: clean copy beside a premium interactive
// 3D scene (orbiting service panels around a layered core). No project
// photos, no stats. Sectors get gateway cards below (SectorsSection).
export default function HeroSection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';
  const proof = ar
    ? [
        'تصميم وبناء مخصص — لا قوالب جاهزة',
        'عربي وإنجليزي مع دعم RTL كامل',
        'عرض سعر واضح قبل بدء العمل، ودعم بعد الإطلاق',
      ]
    : [
        'Designed and built for you — no off-the-shelf templates',
        'English and Arabic, with full RTL support',
        'A clear quote before work starts, and support after launch',
      ];

  const shipped = ['ACC EST', 'Rabiora', 'TECH-GURD', 'CareSync', 'FIAUS POS'];
  const stageRef = useRef(null);
  const rafRef = useRef(0);
  const onStageMove = (e) => {
    const el = stageRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
    });
  };
  const onStageLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };
  const panels = [
    { icon: Globe, label: ar ? 'مواقع الشركات' : 'Websites', sub: ar ? 'تصميم وبناء' : 'Design & build', cls: 'start-[4%] top-[9%]', depth: 26, delay: '0s', tone: 'bg-brand-600' },
    { icon: Smartphone, label: ar ? 'تطبيقات الجوال' : 'Mobile Apps', sub: ar ? 'ويب وجوال' : 'Web + mobile', cls: 'end-[4%] top-[16%]', depth: 38, delay: '1.2s', tone: 'bg-cyan-500' },
    { icon: Bot, label: ar ? 'ذكاء اصطناعي' : 'AI & Automation', sub: ar ? 'مساعد ذكي' : 'Smart assistant', cls: 'start-[6%] bottom-[13%]', depth: 34, delay: '2.1s', tone: 'bg-violet-500' },
    { icon: LayoutDashboard, label: ar ? 'أنظمة ولوحات' : 'Systems', sub: ar ? 'لوحات تحكم' : 'Dashboards', cls: 'end-[5%] bottom-[11%]', depth: 22, delay: '0.6s', tone: 'bg-emerald-500' },
  ];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#e6ecff_0%,#f2f5ff_42%,#fbfaf7_100%)] dark:bg-navy-900 dark:bg-none">
      {/* Light: aurora wash in the logo's blues. Dark: original quiet panels. */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 dark:opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 end-[-4rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.34),rgba(56,189,248,0.16)_55%,transparent_72%)] blur-2xl dark:bg-brand-950 dark:bg-none dark:blur-none" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 start-[-6rem] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.26),rgba(245,158,11,0.12)_58%,transparent_72%)] blur-2xl dark:bg-navy-850 dark:bg-none dark:blur-none" />
      <div aria-hidden="true" className="pointer-events-none absolute start-[38%] top-24 hidden h-56 w-56 rounded-full bg-cyan-300/25 blur-3xl dark:bg-transparent lg:block" />
      {/* Giant logo watermark drifting behind the copy (light only tint) */}
      <img src="/assets/logo.jpeg" alt="" aria-hidden="true" width="512" height="512" className="pointer-events-none absolute -start-56 top-24 h-80 w-80 rounded-full object-cover opacity-[0.06] mix-blend-multiply dark:opacity-[0.05] dark:mix-blend-normal" />

      <div className="container-site relative pb-14 pt-32 sm:pb-16 sm:pt-40">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-5">
           <Reveal immediate>
            <p className="inline-flex max-w-full items-center gap-x-2.5 rounded-full border border-white/70 bg-white/75 py-1.5 pe-4 ps-1.5 shadow-[0_12px_32px_-14px_rgba(49,46,129,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:border-brand-900 dark:bg-navy-850 dark:shadow-card sm:gap-x-3">
              <LogoCoin className="h-9 w-9 shadow-[0_6px_16px_-6px_rgba(30,27,75,0.55)] ring-2 ring-white dark:ring-brand-900" />
              <span className="whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.16em] text-slate-900 dark:text-white">
                FIAUS Tech
              </span>
              <span className="h-4 w-px bg-slate-200 max-[430px]:hidden dark:bg-slate-700" aria-hidden="true" />
              <span className="truncate text-[11px] font-semibold text-brand-700 max-[430px]:hidden dark:text-brand-300 sm:text-xs">
                {ar ? 'شركة تطوير مواقع وتطبيقات' : 'Website & App Development Company'}
              </span>
            </p>
            <h1 className="mt-7 text-display-sm text-slate-950 dark:text-white sm:text-display">
              {ar ? (
                <>
                  موقع شركتك وتطبيقك،{' '}
                  <span className="bg-gradient-to-l from-brand-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent dark:bg-none dark:text-brand-300">نصممه ونبنيه</span>{' '}
                  من الصفر
                </>
              ) : (
                <>
                  Your company website and app,{' '}
                  <span className="bg-gradient-to-r from-brand-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent dark:bg-none dark:text-brand-300">designed and built</span>{' '}
                  from scratch
                </>
              )}
            </h1>
            <p className="mt-6 max-w-xl text-lead font-medium text-slate-700 dark:font-normal dark:text-slate-300">
              {ar
                ? 'فياوس تك شركة تطوير: مواقع شركات ومتاجر إلكترونية وتطبيقات ويب وجوال، بالعربية والإنجليزية. نعمل من السعودية مع عملاء عن بُعد، من أول مكالمة حتى الإطلاق والدعم.'
                : 'FIAUS Tech is a development company: company websites, online stores, web apps and mobile apps, in English and Arabic. We work from Saudi Arabia with clients remotely — from the first call through launch and support.'}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={onOpenStartProject} className="btn-primary btn-lg">
                {ar ? 'ابدأ مشروعك' : 'Start a project'}
                <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
              </button>
              <Link to="/projects" className="btn-secondary btn-lg">
                {ar ? 'شاهد أعمالنا' : 'See our work'}
              </Link>
            </div>

            <ul className="mt-10 space-y-3 rounded-3xl border border-white/70 bg-white/65 p-5 text-sm font-medium text-slate-800 shadow-[0_20px_44px_-24px_rgba(49,46,129,0.5),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:space-y-2.5 dark:rounded-none dark:border-0 dark:border-t dark:border-slate-800 dark:bg-transparent dark:p-0 dark:pt-6 dark:font-normal dark:text-slate-300 dark:shadow-none dark:backdrop-blur-none">
              {proof.map((item) => (
                <li key={item} className="flex items-start gap-3 dark:gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-blue-600 text-white shadow-[0_6px_14px_-6px_rgba(79,70,229,0.8)] dark:h-auto dark:w-auto dark:bg-none dark:text-brand-300 dark:shadow-none">
                    <Check className="h-3 w-3 dark:h-4 dark:w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
           </Reveal>
          </div>

          {/* Visual: premium interactive 3D scene — orbiting service
              panels around a layered core. No photos, no stats. */}
          <div className="lg:col-span-7">
           <Reveal immediate delay={160}>
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-3 rounded-[36px] bg-[linear-gradient(135deg,rgba(79,70,229,0.4),rgba(56,189,248,0.25)_45%,rgba(245,158,11,0.28))] opacity-70 blur-xl dark:opacity-0" />
            <div
              ref={stageRef}
              onMouseMove={onStageMove}
              onMouseLeave={onStageLeave}
              className="hero3d-stage relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/50 bg-[#0b1026] shadow-[0_44px_90px_-32px_rgba(30,27,75,0.75)] ring-1 ring-brand-900/30 dark:border-brand-900/40 dark:shadow-panel sm:aspect-[16/10]"
              role="img"
              aria-label={ar ? 'مشهد ثلاثي الأبعاد يعرض خدماتنا: مواقع وتطبيقات وذكاء اصطناعي وأنظمة' : 'Interactive 3D scene showing our services: websites, mobile apps, AI and systems'}
            >
              <div aria-hidden="true" className="hero3d-grid absolute inset-0" />
              <div aria-hidden="true" className="absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-brand-600/35 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-28 end-0 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />
              <div className="hero3d-scene absolute inset-0">
                {/* Orbit rings */}
                <div aria-hidden="true" className="hero3d-ring hero3d-ring-a" />
                <div aria-hidden="true" className="hero3d-ring hero3d-ring-b" />
                <div aria-hidden="true" className="hero3d-orbit hero3d-orbit-a"><span /></div>
                <div aria-hidden="true" className="hero3d-orbit hero3d-orbit-b"><span /></div>
                {/* Layered core */}
                <div aria-hidden="true" className="hero3d-core">
                  <div className="hero3d-layer hero3d-layer-3" />
                  <div className="hero3d-layer hero3d-layer-2" />
                  <div className="hero3d-layer hero3d-layer-1">
                    {/* The real FIAUS medallion as the scene's centrepiece,
                        ringed by a slow dashed orbit. */}
                    <span className="absolute inset-[7%] rounded-full border border-dashed border-cyan-300/50 animate-[spin_26s_linear_infinite]" />
                    <LogoCoin className="h-[82%] w-[82%] shadow-[0_26px_54px_-16px_rgba(2,6,23,0.85)] ring-4 ring-white/85" />
                  </div>
                </div>
                {/* Floating service panels */}
                {panels.map(({ icon: Icon, label, sub, cls, depth, delay, tone }) => (
                  <div
                    key={label}
                    aria-hidden="true"
                    className={`hero3d-panel absolute ${cls} flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] px-3.5 py-3 shadow-2xl backdrop-blur-md sm:px-4`}
                    style={{ '--depth': depth, animationDelay: delay }}
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone} text-white shadow-lg sm:h-10 sm:w-10`}>
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block whitespace-nowrap text-[13px] font-extrabold leading-tight text-white sm:text-sm">{label}</span>
                      <span className="block whitespace-nowrap text-[11px] font-medium text-slate-300">{sub}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="absolute start-5 top-5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-brand-200/90">
                {ar ? 'ما نبنيه' : 'What we build'}
              </p>
              <p className="absolute bottom-5 end-5 hidden items-center gap-2 text-[11px] font-semibold text-slate-300 sm:flex">
                <span className="hero3d-dot h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                {ar ? 'عربي / إنجليزي · إطلاق + دعم' : 'EN / AR · Launch + Support'}
              </p>
            </div>
            </div>
           </Reveal>
          </div>
        </div>

        {/* Shipped-work strip — homepage social proof, development first. */}
        <div className="mt-14 flex flex-col gap-3 border-t border-brand-900/10 pt-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2.5 text-sm font-semibold text-slate-600 dark:font-medium dark:text-slate-400">
            <LogoCoin className="h-7 w-7 shadow-md ring-2 ring-white dark:ring-navy-800" />
            {ar ? 'مشاريع سلّمناها وتعمل اليوم:' : 'Shipped and running today:'}
          </p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {shipped.map((name) => (
              <li key={name} className="rounded-full border border-white/70 bg-white/70 px-3.5 py-1.5 text-sm font-extrabold tracking-wide text-slate-800 shadow-[0_8px_20px_-12px_rgba(49,46,129,0.55)] backdrop-blur dark:border-0 dark:bg-transparent dark:px-0 dark:py-0 dark:text-slate-200 dark:shadow-none">
                {name}
              </li>
            ))}
          </ul>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 dark:text-brand-300 sm:ms-auto"
          >
            {ar ? 'كل المشاريع' : 'All projects'}
            <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
