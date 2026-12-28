import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { fetchFAQs } from '../../services/api';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { LogoCoin, Reveal } from './Brand';

// Real answers, shown until the API responds (and if it is unreachable).
const fallbackFaqs = [
  {
    question: 'How much does a website or app cost?',
    questionAr: 'كم تكلفة موقع أو تطبيق؟',
    answer:
      'It depends on the size of the project. Tell us what you need and we reply with a clear, itemised quote before any commitment — no obligation to proceed.',
    answerAr:
      'يعتمد على حجم المشروع. أخبرنا بما تحتاجه ونرد عليك بعرض سعر واضح ومفصّل قبل أي التزام.',
  },
  {
    question: 'How long does a project take?',
    questionAr: 'كم يستغرق تنفيذ المشروع؟',
    answer:
      'A company website typically takes days to two weeks. A larger app or system is planned in phases, and you get a clear schedule with the quote.',
    answerAr:
      'موقع الشركة عادة من أيام إلى أسبوعين. أما التطبيق أو النظام الأكبر فيُخطط على مراحل، وتحصل على جدول واضح مع عرض السعر.',
  },
  {
    question: 'Do you build in Arabic and English?',
    questionAr: 'هل تبنون بالعربية والإنجليزية؟',
    answer:
      'Yes. Every site and app can ship in both languages with full right-to-left layout for Arabic — designed in from the start, not translated afterwards.',
    answerAr:
      'نعم. كل موقع وتطبيق يمكن أن يصدر باللغتين مع تخطيط RTL كامل للعربية — مصمم من البداية، لا ترجمة لاحقة.',
  },
  {
    question: 'What happens after launch?',
    questionAr: 'ماذا بعد الإطلاق؟',
    answer:
      'We stay available for maintenance, updates and new features, and we monitor that your site stays fast and online. You are never left with a system nobody supports.',
    answerAr:
      'نبقى متاحين للصيانة والتحديثات والمزايا الجديدة، ونتابع بقاء موقعك سريعاً ومتاحاً. لن تُترك مع نظام بلا دعم.',
  },
  {
    question: 'Can you work with our existing system or store?',
    questionAr: 'هل يمكنكم العمل مع نظامنا أو متجرنا الحالي؟',
    answer:
      'Usually, yes — including payment gateways, WhatsApp, and retail systems like our own FIAUS POS. Tell us what you run today and we will say honestly what connects and what should be rebuilt.',
    answerAr:
      'غالباً نعم — بما في ذلك بوابات الدفع وواتساب وأنظمة التجزئة مثل نظام FIAUS POS. أخبرنا بما تستخدمه اليوم وسنقول بصراحة ما يمكن ربطه وما الأفضل إعادة بنائه.',
  },
];

export default function FAQSection() {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';
  const [faqs, setFaqs] = useState(fallbackFaqs);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    let isMounted = true;
    fetchFAQs()
      .then((res) => {
        if (isMounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          setFaqs(res.data);
        }
      })
      .catch(() => {
        // Keep the fallback answers.
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#e6ecff_0%,#f2f5ff_55%,#fbfaf7_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none">
      <div aria-hidden="true" className="pointer-events-none absolute end-[-8rem] top-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28),transparent_68%)] blur-2xl dark:bg-none" />
      <div className="container-site relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
           <Reveal>
            <LogoCoin className="mb-6 !flex h-16 w-16 shadow-[0_20px_42px_-18px_rgba(30,27,75,0.7)] ring-4 ring-white dark:ring-navy-800" />
            <p className="eyebrow">{ar ? 'الأسئلة الشائعة' : 'FAQ'}</p>
            <h2 className="section-title">{ar ? 'أسئلة نسمعها كثيراً' : 'Questions we hear often'}</h2>
            <p className="section-lead">
              {ar
                ? 'إجابات مباشرة عن السعر والمدة والدعم. لم تجد سؤالك؟ اسألنا مباشرة.'
                : 'Straight answers on price, timelines and support. Not seeing your question? Ask us directly.'}
            </p>
            <Link to="/faq" className="link-arrow mt-6">
              {ar ? 'كل الأسئلة الشائعة' : 'All frequently asked questions'}
              <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
            </Link>
           </Reveal>
          </div>

          <div className="lg:col-span-8">
           <Reveal delay={120}>
            <div className="space-y-3 dark:space-y-0 dark:divide-y dark:divide-slate-800 dark:border-y dark:border-slate-800">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const question = ar && faq.questionAr ? faq.questionAr : faq.question;
                const answer = ar && faq.answerAr ? faq.answerAr : faq.answer;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div
                    key={question}
                    className={`rounded-[20px] border px-5 shadow-[0_18px_40px_-28px_rgba(49,46,129,0.55),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur transition duration-500 dark:rounded-none dark:border-0 dark:bg-transparent dark:bg-none dark:px-0 dark:shadow-none dark:backdrop-blur-none ${
                      isOpen
                        ? 'border-brand-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(224,231,255,0.9))]'
                        : 'border-white/80 bg-white/70 hover:border-brand-200 hover:bg-white/90'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-6 py-5 text-start text-[15px] font-bold text-slate-950 transition-colors hover:text-brand-700 dark:text-white dark:hover:text-brand-300 sm:text-base"
                      >
                        {question}
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 border-brand-600 bg-brand-600 text-white dark:border-brand-500 dark:bg-brand-500'
                              : 'border-slate-300 text-slate-500 dark:border-slate-700 dark:text-slate-400'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={panelId} className="max-w-3xl pb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                        {answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
           </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
