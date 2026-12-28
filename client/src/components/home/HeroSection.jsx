import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import {
  ArrowUpRight,
  Bot,
  Check,
  Globe,
  LayoutDashboard,
  Lock,
  Palette,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';

const CUBE = 148;
const HALF = CUBE / 2;

// FIAUS Tech homepage hero: the development company is unmistakable —
// identity chip, real project screenshots in a browser frame, the 3D
// service cube as a depth layer, and live-proof cards. Specialist
// sectors get their own gateway cards immediately below (SectorsSection).
export default function HeroSection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';
  const tiltRef = useRef(null);
  const rafRef = useRef(0);
  const onTilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = tiltRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--tilt-x', `${(-y * 10).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${(x * 14).toFixed(2)}deg`);
      el.style.setProperty('--par-x', `${(x * 14).toFixed(1)}px`);
      el.style.setProperty('--par-y', `${(y * 10).toFixed(1)}px`);
    });
  };
  const resetTilt = () => { const el = tiltRef.current; if (!el) return;
    el.style.setProperty('--tilt-x','0deg'); el.style.setProperty('--tilt-y','0deg');
    el.style.setProperty('--par-x','0px'); el.style.setProperty('--par-y','0px'); };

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

  // Flat solid faces in the brand/ink family — depth from shade, not gradient.
  const faces = [
    { icon: Globe, label: ar ? 'مواقع' : 'Websites', transform: `rotateY(0deg) translateZ(${HALF}px)`, bg: '#4338ca' },
    { icon: Smartphone, label: ar ? 'تطبيقات جوال' : 'Mobile Apps', transform: `rotateY(90deg) translateZ(${HALF}px)`, bg: '#101828' },
    { icon: ShoppingBag, label: ar ? 'تجارة إلكترونية' : 'E-commerce', transform: `rotateY(180deg) translateZ(${HALF}px)`, bg: '#3730a3' },
    { icon: LayoutDashboard, label: ar ? 'أنظمة ولوحات' : 'Web Systems', transform: `rotateY(270deg) translateZ(${HALF}px)`, bg: '#1d2939' },
    { icon: Palette, label: 'UI / UX', transform: `rotateX(90deg) translateZ(${HALF}px)`, bg: '#4f46e5' },
    { icon: Bot, label: ar ? 'ذكاء اصطناعي' : 'AI & Automation', transform: `rotateX(-90deg) translateZ(${HALF}px)`, bg: '#312e81' },
  ];

  const shipped = ['ACC EST', 'Rabiora', 'TECH-GURD', 'CareSync', 'FIAUS POS'];

  return (
    <section className="relative overflow-hidden bg-paper dark:bg-navy-900">
      {/* Indigo identity backdrop — solid panels + grid, no gradients. */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 end-[-6rem] h-80 w-80 rounded-full bg-brand-100 dark:bg-brand-950" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-10 start-[-5rem] h-56 w-56 rounded-full bg-brand-50 dark:bg-navy-850" />

      <div className="container-site relative pb-14 pt-32 sm:pb-16 sm:pt-40">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-5">
            <p className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-3xl border border-brand-200 bg-white py-1.5 pe-4 ps-1.5 shadow-card dark:border-brand-900 dark:bg-navy-850 sm:rounded-full">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 text-sm font-extrabold text-white" aria-hidden="true">F</span>
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-900 dark:text-white">
                FIAUS Tech
              </span>
              <span className="h-4 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-700 dark:text-brand-300">
                {ar ? 'شركة تطوير مواقع وتطبيقات' : 'Website & App Development Company'}
              </span>
            </p>
            <h1 className="mt-7 text-display-sm text-slate-950 dark:text-white sm:text-display">
              {ar ? (
                <>
                  موقع شركتك وتطبيقك،{' '}
                  <span className="text-brand-700 dark:text-brand-300">نصممه ونبنيه</span>{' '}
                  من الصفر
                </>
              ) : (
                <>
                  Your company website and app,{' '}
                  <span className="text-brand-700 dark:text-brand-300">designed and built</span>{' '}
                  from scratch
                </>
              )}
            </h1>
            <p className="mt-6 max-w-xl text-lead text-slate-600 dark:text-slate-300">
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

            <ul className="mt-10 space-y-2.5 border-t border-slate-200 pt-6 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
              {proof.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual composition: browser frame + cube + depth cards */}
          <div className="lg:col-span-7">
            <div
              ref={tiltRef}
              onPointerMove={onTilt}
              onPointerLeave={resetTilt}
              className="fiaus-tilt relative mx-auto max-w-[640px] lg:max-w-none"
            >
              {/* Offset indigo panel behind the browser frame */}
              <div aria-hidden="true" className="absolute inset-x-6 top-6 bottom-16 rotate-2 rounded-3xl bg-brand-700 dark:bg-brand-900 sm:inset-x-10" />

              {/* Browser frame with a real shipped project */}
              <figure className="relative ms-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel dark:border-slate-700 dark:bg-navy-850 sm:ms-14">
                <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800" dir="ltr">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1.5 rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-navy-900 dark:text-slate-300">
                    <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">acc-est.vercel.app</span>
                  </span>
                  <span className="ms-auto hidden text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300 sm:block">
                    {ar ? 'مشروع حقيقي' : 'Real project'}
                  </span>
                </div>
                <img
                  src="/assets/projects/p1/project.png"
                  alt={ar ? 'لقطة من موقع ACC EST الذي بنته فياوس تك' : 'Screenshot of the ACC EST website built by FIAUS Tech'}
                  width="1600"
                  height="882"
                  loading="eager"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200 px-4 py-3 dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    ACC EST
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {ar ? 'موقع شركة سعودية — عربي / إنجليزي، يعمل الآن' : 'Saudi corporate website — EN / AR, live now'}
                  </span>
                  <span className="ms-auto text-xs font-extrabold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                    {ar ? 'بناء فياوس تك' : 'Built by FIAUS Tech'}
                  </span>
                </figcaption>
              </figure>

              {/* Second screenshot peeking out, desktop depth */}
              <div
                aria-hidden="true"
                className="fiaus-layer absolute -bottom-2 end-2 hidden w-52 rotate-2 overflow-hidden rounded-xl border-4 border-white shadow-panel dark:border-navy-800 lg:block"
                style={{ '--depth': '34px' }}
              >
                <img
                  src="/assets/projects/p2/home.png"
                  alt=""
                  width="1600"
                  height="775"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              {/* Live-proof depth cards */}
              <div
                aria-hidden="true"
                className="fiaus-layer absolute -top-5 end-0 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-navy-850 sm:block"
                style={{ '--depth': '56px' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                  {ar ? 'نظام POS مباشر' : 'Live POS system'}
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">
                  15,385 {ar ? 'منتج · بحث أقل من ثانية' : 'products · search under 1s'}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="fiaus-layer absolute top-1/3 -start-2 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-navy-850 xl:block"
                style={{ '--depth': '70px' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">CareSync</p>
                <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">60 / 60</p>
              </div>

              {/* Cube panel overlapping the browser frame's start corner */}
              <div className="relative z-10 -mt-10 ms-2 flex w-fit items-center gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-panel dark:border-slate-700 dark:bg-navy-850/95 sm:-mt-16 sm:ms-0 sm:p-5">
                <div
                  className="fiaus-scene -m-6 shrink-0 origin-center scale-[0.68] sm:m-0 sm:scale-100"
                  style={{ width: CUBE, height: CUBE }}
                  role="img"
                  aria-label={
                    ar
                      ? 'مكعب يعرض خدماتنا: مواقع، تطبيقات جوال، تجارة إلكترونية، أنظمة ويب، تصميم واجهات، وذكاء اصطناعي'
                      : 'A rotating cube showing our services: websites, mobile apps, e-commerce, web systems, UI/UX, and AI automation'
                  }
                >
                  <div className="fiaus-cube" aria-hidden="true">
                    {faces.map(({ icon: Icon, label, transform, bg }) => (
                      <div
                        key={label}
                        className="fiaus-face text-white"
                        style={{ transform, backgroundColor: bg }}
                      >
                        <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
                        <span className="px-3 text-center text-[13px] font-bold leading-snug">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pe-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">
                    {ar ? 'ما نبنيه' : 'What we build'}
                  </p>
                  <ul className="mt-2 space-y-1 text-[13px] font-semibold leading-snug text-slate-800 dark:text-slate-100">
                    {(ar
                      ? ['مواقع ومتاجر', 'تطبيقات ويب وجوال', 'أنظمة وذكاء اصطناعي']
                      : ['Websites & stores', 'Web & mobile apps', 'Systems & AI']
                    ).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Delivery strip */}
            <dl className="mx-auto mt-8 grid max-w-[640px] grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white text-center shadow-card dark:divide-slate-800 dark:border-slate-800 dark:bg-navy-850 rtl:divide-x-reverse lg:max-w-none">
              {[
                { dt: ar ? 'اللغات' : 'Languages', dd: ar ? 'عربي / إنجليزي' : 'EN / AR · RTL' },
                { dt: ar ? 'المنصات' : 'Platforms', dd: ar ? 'ويب + جوال' : 'Web + Mobile' },
                { dt: ar ? 'التسليم' : 'Delivery', dd: ar ? 'إطلاق + دعم' : 'Launch + Support' },
              ].map(({ dt, dd }) => (
                <div key={dt} className="px-3 py-4">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                    {dt}
                  </dt>
                  <dd className="mt-1 text-[13px] font-bold text-slate-900 dark:text-white">{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Shipped-work strip — homepage social proof, development first. */}
        <div className="mt-14 flex flex-col gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {ar ? 'مشاريع سلّمناها وتعمل اليوم:' : 'Shipped and running today:'}
          </p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {shipped.map((name) => (
              <li key={name} className="text-sm font-extrabold tracking-wide text-slate-700 dark:text-slate-200">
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
