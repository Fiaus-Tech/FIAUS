import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { Sun, Moon, Globe, Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import Logo from '../common/Logo';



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
    { name: ar ? 'الرئيسية' : 'Home', path: '/' },
    { name: ar ? 'التطوير' : 'Development', path: '/services' },
    { name: ar ? 'نظام POS' : 'POS', path: '/pos', dot: 'bg-sector-pos' },
    { name: ar ? 'السفر' : 'Travel', path: '/travel', dot: 'bg-sector-travel' },
    { name: ar ? 'المنشورات' : 'Publications', path: '/publications', dot: 'bg-gold-600' },
    { name: ar ? 'المساعد الذكي' : 'AI', path: '/ai', dot: 'bg-brand-500' },
    { name: ar ? 'أعمالنا' : 'Work', path: '/projects' },
    { name: ar ? 'المدونة' : 'Blog', path: '/blog' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isActive = (path) =>
    path === '/blog'
      ? location.pathname.startsWith('/blog')
      : location.pathname === path;

  const toggleButtonClass =
    'inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#ddd2ba] bg-[#fffefa] px-3 text-[13px] font-semibold text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(30,27,75,0.06)] transition hover:border-brand-300 hover:text-brand-800 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-200 dark:shadow-none dark:hover:border-slate-500 dark:hover:text-white';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[#fffdf8]/90 backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-200 dark:bg-navy-900/95 ${
        scrolled
          ? 'border-[#e7dfd0] shadow-[0_1px_0_rgba(30,27,75,0.03),0_20px_44px_-30px_rgba(49,46,129,0.45)] dark:border-slate-800 dark:shadow-header'
          : 'border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {ar ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>

      {/* Brand hairline: indigo into gold, the two ends of FIAUS. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,#312e81_0%,#4f46e5_42%,#38bdf8_72%,#c6a05c_100%)] opacity-90"
      />
      <div className="container-site">
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          {/* Brand */}
          <Link to="/" className="group flex shrink-0 items-center gap-3 sm:gap-3.5" aria-label="FIAUS Tech — home">
            <span className="relative shrink-0">
              {/* Halo behind the mark, warmed on hover. */}
              <span
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-[20px] bg-[linear-gradient(135deg,rgba(79,70,229,0.28),rgba(56,189,248,0.18)_55%,rgba(198,160,92,0.28))] opacity-70 blur-[7px] transition-opacity duration-300 group-hover:opacity-100 dark:opacity-90"
              />
              <Logo className="relative h-11 w-11 rounded-[11px] ring-1 ring-indigo-950/15 transition-transform duration-300 ease-standard group-hover:-rotate-3 group-hover:scale-[1.05] dark:ring-white/20 sm:h-12 sm:w-12 sm:rounded-[12px]" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[18px] font-extrabold tracking-[-0.02em] text-slate-950 dark:text-white sm:text-[20px]">
                FIAUS{' '}
                <span className="text-brand-700 dark:text-brand-300">TECH</span>
              </span>
              <span className="mt-0.5 hidden items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 min-[420px]:flex">
                <span aria-hidden="true" className="h-px w-4 shrink-0 bg-gold-500" />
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
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'font-bold text-slate-950 dark:text-white'
                      : 'font-medium text-slate-600 hover:bg-[#f3efe5] hover:text-slate-950 dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white'
                  }`}
                >
                  {link.dot && <span className={`h-1.5 w-1.5 rounded-full ${link.dot}`} aria-hidden="true" />}
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-[linear-gradient(90deg,#4f46e5,#38bdf8)] transition-opacity dark:bg-none dark:bg-brand-400 ${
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
              <span className="hidden min-[420px]:inline">{ar ? 'EN' : 'العربية'}</span>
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
          className="border-t border-[#e7dfd0] bg-[#fffdf8] dark:border-slate-800 dark:bg-navy-900 xl:hidden"
        >
          <nav className="container-site py-4" aria-label={ar ? 'قائمة الجوال' : 'Mobile'}>
            <ul className="divide-y divide-[#efe9db] dark:divide-slate-800/80">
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
