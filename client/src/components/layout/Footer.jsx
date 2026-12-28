import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { Mail, Phone, Send, MapPin, Lock } from 'lucide-react';
import Logo from '../common/Logo';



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
    <footer className="relative bg-gradient-to-b from-white to-slate-50 dark:from-navy-950 dark:to-navy-900">
      {/* Sector spectrum: development indigo, POS emerald, travel sky,
          publication gold — the four doors of FIAUS in one hairline. */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-[linear-gradient(90deg,#4f46e5_0%,#047857_38%,#0369a1_68%,#c6a05c_100%)]"
      />
      {/* Bottom padding clears the fixed Assistant / WhatsApp buttons so
          they never sit on top of the legal row. */}
      <div className="container-site pb-32 pt-14 sm:pb-28 lg:pb-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-11 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-3">
            <Link to="/" className="flex items-center gap-3" aria-label="FIAUS Tech — home">
              <Logo />
              <span className="flex flex-col leading-tight">
                <span className="text-[17px] font-extrabold tracking-tight text-slate-950 dark:text-white">
                  FIAUS TECH
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  {ar ? 'تطوير المواقع والتطبيقات' : 'Website & App Development'}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-[1.75] text-slate-600 dark:text-slate-400">
              {ar
                ? 'شركة تطوير مواقع وتطبيقات تعمل بالعربية والإنجليزية، ولها قطاعات متخصصة في أنظمة نقاط البيع والسفر والنشر.'
                : 'A website and app development company working in English and Arabic, with specialist sectors in POS systems, travel, and publishing.'}
            </p>
            <p className="mt-5 inline-flex items-start gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-medium leading-snug text-slate-700 dark:border-slate-800 dark:bg-navy-850 dark:text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
              {ar ? 'المملكة العربية السعودية — ونعمل مع عملاء عن بُعد' : 'Saudi Arabia — working with clients remotely'}
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.heading} className="lg:col-span-2" aria-label={col.heading}>
              <h3 className="footer-heading">{col.heading}</h3>
              <ul className="space-y-1.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer-link group inline-flex items-center gap-2.5">
                      {link.dot && (
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ring-4 ring-slate-900/[0.04] transition-transform duration-200 group-hover:scale-125 dark:ring-white/[0.06] ${link.dot}`} aria-hidden="true" />
                      )}
                      <span className="transition-transform duration-200 ease-standard group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                        {link.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="footer-heading">{ar ? 'تواصل' : 'Contact'}</h3>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${email}`} className="footer-link group inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                  <span className="break-all font-medium sm:break-normal">{email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link group inline-flex items-center gap-2.5"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span dir="ltr" className="font-medium tabular-nums">{phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link group inline-flex items-center gap-2.5"
                >
                  <Send className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  <span>Telegram {telegramUrl.replace('https://t.me/', '@')}</span>
                </a>
              </li>
              <li className="pt-2">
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
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200/90 pt-8 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between lg:pe-36">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            {t('footer.social')}
          </p>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-600 transition duration-200 ease-standard hover:-translate-y-px hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-slate-800 dark:bg-navy-850 dark:text-slate-400 dark:hover:border-brand-800 dark:hover:bg-navy-800 dark:hover:text-brand-300"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200/90 pt-6 text-[13px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:pe-36">
          <p>
            © {currentYear} FIAUS Tech. {t('footer.rights')}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              {t('footer.terms')}
            </Link>
            <a
              href="https://www.fiaus.com"
              className="font-bold tracking-tight text-slate-700 transition-colors hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-300"
            >
              www.fiaus.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
