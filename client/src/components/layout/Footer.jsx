import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { Mail, Phone, Send, MapPin, Lock } from 'lucide-react';

const LOGO_FALLBACK =
  'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044874/FIAUS/branding/logo.jpg';

export default function Footer() {
  const { language, t } = useLanguage();
  const { settings } = useSettings();
  const ar = language === 'ar';
  const currentYear = new Date().getFullYear();

  const email = settings?.email || 'fiaustech@hotmail.com';
  const phoneDisplay = settings?.phone || '+966 51 126 9264';
  const whatsappUrl = settings?.whatsapp
    ? settings.whatsapp.startsWith('http')
      ? settings.whatsapp
      : `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`
    : `https://wa.me/${phoneDisplay.replace(/[^0-9]/g, '')}`;
  const telegramUrl = settings?.socialLinks?.telegram || 'https://t.me/fiaustech';

  const socialLinks = [
    { name: 'Facebook', url: settings?.socialLinks?.facebook || 'https://facebook.com/fiaustech' },
    { name: 'Instagram', url: settings?.socialLinks?.instagram || 'https://instagram.com/fiaustech' },
    { name: 'X', url: settings?.socialLinks?.twitter || 'https://x.com/fiaus_tech' },
    { name: 'LinkedIn', url: settings?.socialLinks?.linkedin || 'https://www.linkedin.com/in/fiaus-tech' },
    { name: 'GitHub', url: settings?.socialLinks?.github || 'https://github.com/Fiaus-Tech' },
    { name: 'YouTube', url: settings?.socialLinks?.youtube || 'https://youtube.com/@FiausTech' },
    { name: 'Telegram', url: telegramUrl },
    { name: 'TikTok', url: settings?.socialLinks?.tiktok || 'https://tiktok.com/@fiaustech' },
    { name: 'Snapchat', url: settings?.socialLinks?.snapchat || 'https://snapchat.com/add/fiaustech' },
  ];

  const columns = [
    {
      heading: ar ? 'التطوير' : 'Development',
      links: [
        { name: ar ? 'خدمات التطوير' : 'Development services', to: '/services' },
        { name: ar ? 'أعمالنا' : 'Selected work', to: '/projects' },
        { name: ar ? 'الذكاء الاصطناعي والأتمتة' : 'AI & automation', to: '/ai-solutions' },
        { name: ar ? 'طريقة عملنا' : 'Our process', to: '/process' },
        { name: ar ? 'ابدأ مشروعاً' : 'Start a project', to: '/start-a-project' },
      ],
    },
    {
      heading: ar ? 'القطاعات' : 'Sectors',
      links: [
        { name: ar ? 'نظام FIAUS POS' : 'FIAUS POS System', to: '/pos', dot: 'bg-sector-pos' },
        { name: ar ? 'وكالة فياوس للسفر' : 'FIAUS Travel Agency', to: '/travel', dot: 'bg-sector-travel' },
        { name: ar ? 'منشورات فياوس' : 'FIAUS Publication', to: '/publications', dot: 'bg-gold-600' },
      ],
    },
    {
      heading: ar ? 'الشركة' : 'Company',
      links: [
        { name: t('nav.about'), to: '/about' },
        { name: ar ? 'المدونة' : 'Blog', to: '/blog' },
        { name: ar ? 'الأسئلة الشائعة' : 'FAQ', to: '/faq' },
        { name: t('nav.contact'), to: '/contact' },
      ],
    },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-950">
      <div className="container-site pb-10 pt-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3" aria-label="FIAUS Tech — home">
              <img
                src={settings?.logo || LOGO_FALLBACK}
                alt=""
                width="40"
                height="40"
                loading="lazy"
                decoding="async"
                className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                onError={(e) => {
                  e.currentTarget.src = LOGO_FALLBACK;
                }}
              />
              <span className="flex flex-col leading-tight">
                <span className="text-[17px] font-extrabold tracking-tight text-slate-950 dark:text-white">
                  FIAUS TECH
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  {ar ? 'تطوير المواقع والتطبيقات' : 'Website & App Development'}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {ar
                ? 'شركة تطوير مواقع وتطبيقات تعمل بالعربية والإنجليزية، ولها قطاعات متخصصة في أنظمة نقاط البيع والسفر والنشر.'
                : 'A website and app development company working in English and Arabic, with specialist sectors in POS systems, travel, and publishing.'}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <MapPin className="h-4 w-4 text-brand-700 dark:text-brand-300" aria-hidden="true" />
              {ar ? 'المملكة العربية السعودية — ونعمل مع عملاء عن بُعد' : 'Saudi Arabia — working with clients remotely'}
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.heading} className="lg:col-span-2" aria-label={col.heading}>
              <h3 className="footer-heading">{col.heading}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer-link inline-flex items-center gap-2">
                      {link.dot && <span className={`h-1.5 w-1.5 rounded-full ${link.dot}`} aria-hidden="true" />}
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="footer-heading">{ar ? 'تواصل' : 'Contact'}</h3>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${email}`} className="footer-link inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                  <span className="break-all">{email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link inline-flex items-center gap-2"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span dir="ltr">{phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link inline-flex items-center gap-2"
                >
                  <Send className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  <span>Telegram {telegramUrl.replace('https://t.me/', '@')}</span>
                </a>
              </li>
              <li className="pt-1">
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {t('nav.admin')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social */}
        <div className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            {t('footer.social')}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-700 dark:text-slate-400 dark:hover:text-brand-300"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 text-[13px] text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} FIAUS Tech. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              {t('footer.terms')}
            </Link>
            <a
              href="https://www.fiaus.com"
              className="font-medium transition-colors hover:text-brand-700 dark:hover:text-brand-300"
            >
              www.fiaus.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
