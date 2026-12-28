import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { submitLeadInquiry } from '../services/api';
import { Send, CheckCircle2, AlertCircle, Phone } from 'lucide-react';

export default function StartProjectPage() {
  const { t, isRTL, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    country: 'Saudi Arabia',
    company: '',
    serviceNeeded: 'Web Development',
    budget: '$3,000 - $5,000',
    projectDetails: '',
    preferredContact: 'WhatsApp'
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await submitLeadInquiry(formData);
      setSuccess(true);
    } catch (err) {
      setError(err.message || t('leadForm.errorMessage'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-24 sm:pt-32 bg-white dark:bg-navy-900 transition-colors">
      <div className="container-site">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="eyebrow">
            <span>{t('leadForm.badge')}</span></p>
          <h1 className="mt-4 text-display-sm sm:text-display text-slate-950 dark:text-white">
            {t('leadForm.title')}
          </h1>
          <p className="section-lead">
            {t('leadForm.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* What happens next — set expectations before the form */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">{language === 'ar' ? 'ماذا بعد الإرسال؟' : 'What happens next'}</p>
              <ol className="mt-8 space-y-0 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {(language === 'ar'
                  ? [
                      ['نرد عليك', 'نراجع طلبك ونرد خلال يوم عمل واحد عادةً.'],
                      ['مكالمة قصيرة', 'نتحدث عن الهدف والنطاق والجدول الزمني.'],
                      ['عرض سعر واضح', 'خطة وعرض مفصّل قبل أي التزام منك.'],
                    ]
                  : [
                      ['We reply', 'We review your brief and usually respond within one working day.'],
                      ['A short call', 'We talk through the goal, scope and timeline together.'],
                      ['A clear quote', 'An itemised plan and price — before any commitment.'],
                    ]
                ).map(([title, body], i) => (
                  <li key={title} className="flex gap-5 py-5">
                    <span className="font-mono text-sm font-bold text-brand-700 dark:text-brand-300">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block font-bold text-slate-950 dark:text-white">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {language === 'ar' ? 'تفضّل الحديث مباشرة؟ ' : 'Prefer to talk first? '}
                <a href="https://wa.me/966511269264" target="_blank" rel="noopener noreferrer" className="link-arrow">
                  {language === 'ar' ? 'محادثة واتساب' : 'Chat on WhatsApp'}
                </a>
              </p>
            </div>
          </aside>

          {/* Card Form */}
          <div className="card p-7 shadow-panel sm:p-10 lg:col-span-8">
          {success ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {t('leadForm.successTitle')}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                {t('leadForm.successMessage')}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="start-project-name" className="field-label">
                    {t('leadForm.fullName')} *
                  </label>
                  <input
                    type="text"
                    name="name" id="start-project-name" autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('leadForm.fullNamePlaceholder')}
                    className="field-input px-4 py-3 text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="start-project-email" className="field-label">
                    {t('leadForm.email')} *
                  </label>
                  <input
                    type="email"
                    name="email" id="start-project-email" autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('leadForm.emailPlaceholder')}
                    className="field-input px-4 py-3 text-base sm:text-sm"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="start-project-whatsapp" className="field-label">
                    {t('leadForm.whatsapp')}
                  </label>
                  <input
                    type="tel"
                    name="whatsapp" id="start-project-whatsapp" autoComplete="tel" inputMode="tel" dir="ltr"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder={t('leadForm.whatsappPlaceholder')}
                    className="field-input px-4 py-3 text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="start-project-country" className="field-label">
                    {t('leadForm.country')}
                  </label>
                  <select
                    name="country" id="start-project-country"
                    value={formData.country}
                    onChange={handleChange}
                    className="field-input px-4 py-3 text-base sm:text-sm"
                  >
                    <option value="Saudi Arabia">Saudi Arabia (المملكة العربية السعودية)</option>
                    <option value="United Arab Emirates">United Arab Emirates (الإمارات)</option>
                    <option value="Qatar">Qatar (قطر)</option>
                    <option value="Kuwait">Kuwait (الكويت)</option>
                    <option value="Bahrain">Bahrain (البحرين)</option>
                    <option value="Oman">Oman (عُمان)</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="International / Other">International / Other</option>
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="start-project-serviceNeeded" className="field-label">
                    {t('leadForm.service')}
                  </label>
                  <select
                    name="serviceNeeded" id="start-project-serviceNeeded"
                    value={formData.serviceNeeded}
                    onChange={handleChange}
                    className="field-input px-4 py-3 text-base sm:text-sm"
                  >
                    <option value="Web Development">Website development</option>
                    <option value="Full-Stack Development">Full-stack platform</option>
                    <option value="AI Solutions">AI assistants & automation</option>
                    <option value="AI Automation">Workflow automation</option>
                    <option value="WhatsApp Marketing & AI">WhatsApp AI & Marketing</option>
                    <option value="E-Commerce">E-commerce</option>
                    <option value="Google & Meta Ads">Google & Meta ads</option>
                    <option value="UI/UX & Branding">UI/UX & brand design</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="start-project-budget" className="field-label">
                    {t('leadForm.budget')}
                  </label>
                  <select
                    name="budget" id="start-project-budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="field-input px-4 py-3 text-base sm:text-sm"
                  >
                    <option value="$1,500 - $3,000">$1,500 - $3,000 (MVP)</option>
                    <option value="$3,000 - $5,000">$3,000 - $5,000 (Standard project)</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000 (Larger system)</option>
                    <option value="$10,000+">$10,000+ (Large platform / AI)</option>
                    <option value="To be discussed">Flexible / To be discussed</option>
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label htmlFor="start-project-projectDetails" className="field-label">
                  {t('leadForm.details')} *
                </label>
                <textarea
                  name="projectDetails" id="start-project-projectDetails"
                  required
                  rows={5}
                  value={formData.projectDetails}
                  onChange={handleChange}
                  placeholder={t('leadForm.detailsPlaceholder')}
                  className="field-input px-4 py-3 text-base sm:text-sm resize-none"
                />
              </div>

              {/* Preferred Contact Method */}
              <div>
                <label className="field-label">
                  {t('leadForm.preferredContact')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['WhatsApp', 'Email', 'Telegram', 'Phone'].map((channel) => (
                    <button
                      type="button"
                      key={channel}
                      onClick={() => setFormData({ ...formData, preferredContact: channel })}
                      className={`px-4 py-2.5 text-xs font-semibold rounded-lg border transition ${
                        formData.preferredContact === channel
                          ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                          : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-brand-400 dark:hover:border-brand-600'
                      }`}
                    >
                      {channel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-8 text-base font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900 shadow-sm hover:shadow-md transition duration-200 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? t('leadForm.submitting') : t('leadForm.submit')}</span>
                </button>
              </div>
            </form>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
