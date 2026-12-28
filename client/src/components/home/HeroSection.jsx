import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import {
  ArrowUpRight,
  Bot,
  Check,
  Cloud,
  Globe,
  LayoutDashboard,
  Palette,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';

const CUBE = 184;
const HALF = CUBE / 2;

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

  const sectors = [
    { name: ar ? 'نظام POS' : 'POS System', to: '/pos', dot: 'bg-sector-pos' },
    { name: ar ? 'وكالة السفر' : 'Travel Agency', to: '/travel', dot: 'bg-sector-travel' },
    { name: ar ? 'المنشورات' : 'Publication', to: '/publications', dot: 'bg-gold-600' },
  ];

  return (
    <section className="bg-paper dark:bg-navy-900">
      <div className="container-site pb-16 pt-32 sm:pb-20 sm:pt-40">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-6">
            <p className="eyebrow">
              {ar ? 'فياوس تك — شركة تطوير مواقع وتطبيقات' : 'FIAUS Tech — Website & App Development'}
            </p>
            <h1 className="mt-6 text-display-sm text-slate-950 dark:text-white sm:text-display">
              {ar ? (
                <>
                  نصمم ونبني{' '}
                  <span className="text-brand-700 dark:text-brand-300">مواقع وتطبيقات</span>{' '}
                  لعملك
                </>
              ) : (
                <>
                  We design and build{' '}
                  <span className="text-brand-700 dark:text-brand-300">websites and apps</span>{' '}
                  for your business
                </>
              )}
            </h1>
            <p className="mt-6 max-w-xl text-lead text-slate-600 dark:text-slate-300">
              {ar
                ? 'مواقع شركات ومتاجر إلكترونية وتطبيقات ويب وجوال، بالعربية والإنجليزية. نعمل من السعودية مع عملاء عن بُعد، من أول مكالمة حتى الإطلاق والدعم.'
                : 'Company websites, online stores, web apps and mobile apps, in English and Arabic. We work from Saudi Arabia with clients remotely — from the first call through launch and support.'}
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

          {/* Cube panel */}
          <div className="lg:col-span-6">
            <div className="card overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {ar ? 'ما نبنيه' : 'What we build'}
                </p>
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">FIAUS TECH</p>
              </div>

              <div ref={tiltRef} onPointerMove={onTilt} onPointerLeave={resetTilt} className="fiaus-tilt bg-grid-pattern relative flex min-h-[360px] items-center justify-center overflow-hidden bg-slate-50 px-6 py-12 dark:bg-navy-900 sm:min-h-[400px]">
                <div aria-hidden="true" className="fiaus-layer pointer-events-none absolute start-5 top-6 hidden rounded-xl border border-slate-200 bg-white/90 px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-navy-850/90 sm:block" style={{'--depth':'46px'}}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{ar ? 'نظام POS مباشر' : 'Live POS system'}</p>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">15,385 {ar ? 'منتج' : 'products'}</p>
                </div>
                <div aria-hidden="true" className="fiaus-layer pointer-events-none absolute bottom-6 end-5 hidden rounded-xl border border-slate-200 bg-white/90 px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-navy-850/90 sm:block" style={{'--depth':'70px'}}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">CareSync</p>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">60 / 60</p>
                </div>
                <div aria-hidden="true" className="fiaus-layer pointer-events-none absolute bottom-8 start-8 hidden items-center gap-2 rounded-full border border-slate-200 bg-white/90 py-1.5 pe-3 ps-2 shadow-md dark:border-slate-700 dark:bg-navy-850/90 md:flex" style={{'--depth':'28px'}}>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{ar ? 'بحث أقل من ثانية' : 'Search under 1s'}</span>
                </div>
                <div
                  className="fiaus-scene"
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
                        <Icon className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
                        <span className="px-3 text-center text-sm font-bold leading-snug">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 text-center dark:divide-slate-800 dark:border-slate-800 rtl:divide-x-reverse">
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
        </div>

        {/* Specialist sectors — present, but secondary to development. */}
        <div className="mt-14 flex flex-col gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {ar ? 'وتحت مظلة فياوس أيضاً:' : 'Also under FIAUS:'}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {sectors.map((s) => (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 transition-colors hover:text-brand-700 dark:text-slate-100 dark:hover:text-brand-300"
                >
                  <span className={`h-2 w-2 rounded-full ${s.dot}`} aria-hidden="true" />
                  {s.name}
                  <ArrowUpRight className={`h-3.5 w-3.5 text-slate-400 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 sm:ms-auto">
            <Cloud className="h-4 w-4" aria-hidden="true" />
            {ar ? 'نشر واستضافة ودعم مستمر' : 'Deployment, hosting and ongoing support'}
          </p>
        </div>
      </div>
    </section>
  );
}
