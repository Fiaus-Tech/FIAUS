import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FileText } from 'lucide-react';

export default function TermsPage() {
  const { language } = useLanguage();

  return (
    <div className="pt-28 pb-24 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'الأحكام والشروط' : 'TERMS & CONDITIONS'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
            {language === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'آخر تحديث: سبتمبر 2026' : 'Last updated: September 2026'}
          </p>
        </div>

        <div className="max-w-3xl space-y-10 text-slate-600 dark:text-slate-300 text-base leading-8">
          <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-8 first:border-t-0 first:pt-0">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              {language === 'ar' ? '1. شروط تقديم الخدمات البرمجية' : '1. Service Scope & Agreements'}
            </h2>
            <p>
              {language === 'ar'
                ? 'يتم تقديم جميع الحلول البرمجية وهندسة الويب ودمج الذكاء الاصطناعي وفقاً لعقود ومواثيق تسليم محددة المعالم والمراحل المتفق عليها كتابياً بين فياوس تك والعميل.'
                : 'All engineering deliverables, custom AI integrations, and digital solutions are provided in accordance with mutually agreed milestones and documented scope of work.'}
            </p>
          </section>

          <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-8 first:border-t-0 first:pt-0">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              {language === 'ar' ? '2. الملكية الفكرية والأكواد' : '2. Intellectual Property'}
            </h2>
            <p>
              {language === 'ar'
                ? 'عند استكمال جميع مستحقات المشروع، تنتقل كامل حقوق الملكية الفكرية للأكواد المخصصة والواجهات البرمجية إلى العميل وفقاً للاتفاق المبرم.'
                : 'Upon completion and settlement of project milestones, full intellectual property and code ownership for custom builds are transferred to the client.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
