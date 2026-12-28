import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { LogoCoin, Reveal } from './Brand';

// Flat ink panel — one clear ask, two ways to reach a human.
export default function CTASection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  return (
    <section className="relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#fbfaf7,#e6ecff)] py-16 dark:border-slate-800 dark:bg-navy-950 dark:bg-none sm:py-20">
      <div className="container-site relative">
       <Reveal>
        <div className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(140deg,#0a0f2e_0%,#1e1b4b_46%,#1d4ed8_135%)] px-6 py-12 text-white shadow-[0_52px_100px_-42px_rgba(30,27,75,0.9)] ring-1 ring-brand-400/30 dark:rounded-xl dark:border dark:border-slate-800 dark:bg-ink-950 dark:bg-none dark:shadow-none dark:ring-0 sm:px-12 sm:py-16">
          {/* Aurora + the medallion as a watermark seal */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-28 start-1/4 h-72 w-72 rounded-full bg-brand-500/35 blur-3xl dark:bg-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 end-10 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl dark:bg-transparent" />
          <img src="/assets/logo.jpeg" alt="" aria-hidden="true" width="512" height="512" loading="lazy" className="pointer-events-none absolute -end-14 -top-14 h-64 w-64 rounded-full object-cover opacity-[0.16] ring-1 ring-white/30 dark:opacity-[0.1] sm:h-80 sm:w-80" />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-eyebrow uppercase text-brand-300">
                <LogoCoin className="h-9 w-9 shadow-lg ring-2 ring-white/70" />
                {ar ? 'ابدأ مع فياوس تك' : 'Start with FIAUS Tech'}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-h2">
                {ar
                  ? 'عندك مشروع موقع أو تطبيق في بالك؟'
                  : 'Have a website or app project in mind?'}
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-slate-300">
                {ar
                  ? 'أخبرنا بما تحتاجه، وسنرد عليك بخطة واضحة وعرض سعر — قبل أي التزام منك.'
                  : 'Tell us what you need, and we will reply with a clear plan and a quote — before any commitment from you.'}
              </p>
              <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                <span>{ar ? 'عربي / إنجليزي — RTL' : 'EN / AR — full RTL'}</span>
                <span>{ar ? 'السعودية وعن بُعد' : 'Saudi Arabia & remote'}</span>
                <span>{ar ? 'عرض سعر قبل الالتزام' : 'Quote before commitment'}</span>
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <button type="button" onClick={onOpenStartProject} className="btn-white btn-lg">
                {ar ? 'ابدأ مشروعك' : 'Start a project'}
                <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
              </button>
              <a
                href="https://wa.me/966511269264"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-on-dark btn-lg"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                {ar ? 'محادثة واتساب' : 'Chat on WhatsApp'}
              </a>
            </div>
          </div>
        </div>
       </Reveal>
      </div>
    </section>
  );
}
