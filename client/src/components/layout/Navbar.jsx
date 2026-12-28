import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { Sun, Moon, Globe, Menu, X, ArrowUpRight, Mail } from 'lucide-react';

const LOGO_FALLBACK =
  'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044874/FIAUS/branding/logo.jpg';

export default function Navbar({ onOpenStartProject }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, isRTL, t } = useLanguage();
  const { settings } = useSettings();
  const location = useLocation();
  const ar = language === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  // Development first; the specialist sectors follow, then company links.
  const navLinks = [
    { name: ar ? 'التطوير' : 'Development', path: '/services' },
    { name: ar ? 'نظام POS' : 'POS', path: '/pos', dot: 'bg-sector-pos' },
    { name: ar ? 'السفر' : 'Travel', path: '/travel', dot: 'bg-sector-travel' },
    { name: ar ? 'المنشورات' : 'Publications', path: '/publications', dot: 'bg-gold-600' },
    { name: ar ? 'أعمالنا' : 'Work', path: '/projects' },
    { name: ar ? 'المدونة' : 'Blog', path: '/blog' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isActive = (path) =>
    path === '/blog'
      ? location.pathname.startsWith('/blog')
      : location.pathname === path;

  const toggleButtonClass =
    'inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-sm transition-shadow duration-200 dark:bg-navy-900/95 ${
        scrolled
          ? 'border-slate-200 shadow-header dark:border-slate-800'
          : 'border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {ar ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>

      <div className="container-site">
        <div className="flex h-[68px] items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="FIAUS Tech — home">
            <img
              src={settings?.logo || LOGO_FALLBACK}
              alt=""
              width="40"
              height="40"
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

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label={ar ? 'التنقل الرئيسي' : 'Primary'}>
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'font-bold text-slate-950 dark:text-white'
                      : 'font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {link.dot && <span className={`h-1.5 w-1.5 rounded-full ${link.dot}`} aria-hidden="true" />}
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-opacity dark:bg-brand-400 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Toggles + CTA */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className={toggleButtonClass}
              title={ar ? 'Switch to English' : 'التبديل إلى العربية'}
              aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="h-4 w-4 text-brand-700 dark:text-brand-300" aria-hidden="true" />
              <span>{ar ? 'EN' : 'العربية'}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className={`${toggleButtonClass} w-10 px-0`}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px] text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenStartProject}
              className="btn-primary btn-sm hidden h-10 md:inline-flex"
            >
              {t('nav.startProject')}
              <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`${toggleButtonClass} w-10 px-0 xl:hidden`}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900 xl:hidden"
        >
          <nav className="container-site py-4" aria-label={ar ? 'قائمة الجوال' : 'Mobile'}>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-3.5 text-[15px] ${
                        active
                          ? 'font-bold text-brand-700 dark:text-brand-300'
                          : 'font-medium text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        {link.dot && <span className={`h-2 w-2 rounded-full ${link.dot}`} aria-hidden="true" />}
                        {link.name}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 text-slate-400 ${isRTL ? '-scale-x-100' : ''}`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-3 pb-2 pt-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStartProject();
                }}
                className="btn-primary flex-1"
              >
                {t('nav.startProject')}
                <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
              </button>
              <a
                href={`mailto:${settings?.email || 'fiaustech@hotmail.com'}`}
                className="btn-secondary flex-1"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {settings?.email || 'fiaustech@hotmail.com'}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
