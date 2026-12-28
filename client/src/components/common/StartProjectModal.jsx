import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { submitLeadInquiry } from '../../services/api';
import { X, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function StartProjectModal({ isOpen, onClose }) {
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

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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

  const resetAndClose = () => {
    setSuccess(false);
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/80 p-3 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={t('leadForm.title')} onClick={resetAndClose}>
      <div className="relative my-8 w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-panel dark:border-slate-800 dark:bg-navy-900" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5 dark:border-slate-800 dark:bg-navy-850 sm:px-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t('leadForm.title')}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t('leadForm.subtitle')}
            </p>
          </div>

          <button
            onClick={resetAndClose}
            className="rounded-lg bg-slate-100 p-1.5 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-navy-800 dark:text-slate-400 dark:hover:text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {success ? (
            <div className="text-center py-10 space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t('leadForm.successTitle')}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                {t('leadForm.successMessage')}
              </p>
              <div className="pt-4">
                <button
                  onClick={resetAndClose}
                  className="btn-primary"
                >
                  {t('common.close')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Grid 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">
                    {t('leadForm.fullName')} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('leadForm.fullNamePlaceholder')}
                    className="field-input"
                  />
                </div>

                <div>
                  <label className="field-label">
                    {t('leadForm.email')} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('leadForm.emailPlaceholder')}
                    className="field-input"
                  />
                </div>
              </div>

              {/* Grid 2: WhatsApp & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">
                    {t('leadForm.whatsapp')}
                  </label>
                  <input
                    type="text"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder={t('leadForm.whatsappPlaceholder')}
                    className="field-input"
                  />
                </div>

                <div>
                  <label className="field-label">
                    {t('leadForm.country')}
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="field-input"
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

              {/* Grid 3: Service Needed & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">
                    {t('leadForm.service')}
                  </label>
                  <select
                    name="serviceNeeded"
                    value={formData.serviceNeeded}
                    onChange={handleChange}
                    className="field-input"
                  >
                    <option value="Web Development">Website development</option>
                    <option value="Full-Stack Development">Web app / system</option>
                    <option value="AI Solutions">AI assistant / LLM integration</option>
                    <option value="AI Automation">Workflow automation</option>
                    <option value="WhatsApp Marketing & AI">WhatsApp for business</option>
                    <option value="E-Commerce">E-commerce store</option>
                    <option value="Google & Meta Ads">Google & Meta ads</option>
                    <option value="UI/UX & Branding">UI/UX & brand design</option>
                  </select>
                </div>

                <div>
                  <label className="field-label">
                    {t('leadForm.budget')}
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="field-input"
                  >
                    <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                    <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000+">$10,000+</option>
                    <option value="To be discussed">Flexible / To be discussed</option>
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label className="field-label">
                  {t('leadForm.details')} *
                </label>
                <textarea
                  name="projectDetails"
                  required
                  rows={4}
                  value={formData.projectDetails}
                  onChange={handleChange}
                  placeholder={t('leadForm.detailsPlaceholder')}
                  className="field-input resize-none"
                />
              </div>

              {/* Preferred Contact Method */}
              <div>
                <label className="field-label">
                  {t('leadForm.preferredContact')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['WhatsApp', 'Email', 'Telegram', 'Phone'].map((channel) => (
                    <button
                      type="button"
                      key={channel}
                      onClick={() => setFormData({ ...formData, preferredContact: channel })}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        formData.preferredContact === channel
                          ? 'border-brand-600 bg-brand-600 text-white'
                          : 'bg-slate-50 dark:bg-navy-850 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {channel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary btn-lg w-full"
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
  );
}

