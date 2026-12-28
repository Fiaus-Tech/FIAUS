import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Compass, ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  const { t, isRTL, language } = useLanguage();

  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-16 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        <div className="w-14 h-14 rounded-lg bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>

        <span className="text-7xl font-bold text-slate-900 dark:text-white block tracking-tight">
          404
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t('common.notFound')}
        </h1>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {t('common.notFoundDesc')}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900 shadow-sm transition"
          >
            {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{t('common.backHome')}</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-navy-850 border border-slate-300 dark:border-slate-700 hover:border-brand-400 dark:hover:border-brand-600 rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900"
          >
            <span>{language === 'ar' ? 'تصفح الخدمات' : 'Browse services'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
