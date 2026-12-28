import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

// Flat ink panel — one clear ask, two ways to reach a human.
export default function CTASection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  return (
    <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-navy-950 sm:py-20">
      <div className="container-site">
        <div className="rounded-xl bg-ink-950 px-6 py-12 text-white dark:border dark:border-slate-800 sm:px-12 sm:py-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-eyebrow uppercase text-brand-300">
                <span className="h-px w-8 bg-brand-400" aria-hidden="true" />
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
      </div>
    </section>
  );
}
