import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Target, Rocket, Users, ArrowUpRight, ExternalLink } from 'lucide-react';
import { fetchTeamMembers } from '../services/api';
import { localAsset, imgFallback } from '../components/home/ProjectsShowcase';

export default function AboutPage({ onOpenStartProject }) {
  const { t, isRTL, language } = useLanguage();
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetchTeamMembers()
      .then((res) => {
        const teamList = res?.data || (Array.isArray(res) ? res : []);
        if (isMounted) {
          const activeMembers = (Array.isArray(teamList) ? teamList : [])
            .filter((m) => m && m.status === 'active')
            .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
          setTeam(activeMembers);
        }
      })
      .catch((err) => {
        console.error('Error fetching team members:', err);
        if (isMounted) {
          setTeam([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="pt-28 pb-24 sm:pt-32 bg-white dark:bg-navy-900 transition-colors">
      <div className="container-site">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="eyebrow">
            <span>{language === 'ar' ? 'عن فياوس تك' : 'ABOUT FIAUS TECH'}</span></p>
          <h1 className="mt-4 text-display-sm sm:text-display text-slate-950 dark:text-white">
            {language === 'ar'
              ? 'شركة تطوير مواقع وتطبيقات — بقطاعات متخصصة'
              : 'A website & app development company — with specialist sectors'}
          </h1>
          <p className="section-lead">
            {language === 'ar'
              ? 'فياوس تك شركة تطوير مواقع وتطبيقات حديثة. بدأنا بالتطوير، ثم نمونا إلى قطاعات مستقلة لكل منها صفحتها: نظام نقاط البيع للمتاجر، وكالة السفر، ومنشورات فياوس للكتب.'
              : 'FIAUS Tech is a modern website and app development company. We started with development, then grew into independent sectors, each with its own page: the POS system for retail stores, the travel agency, and FIAUS Publication for books.'}
          </p>
        </div>


        {/* Sectors */}
        <nav aria-label={language === 'ar' ? 'قطاعات فياوس' : 'FIAUS sectors'} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-slate-200 dark:divide-slate-800 mb-16 sm:mb-20">
          {[
            { dot: 'bg-brand-600', to: '/services', name: language === 'ar' ? 'تطوير المواقع والتطبيقات' : 'Web & app development', desc: language === 'ar' ? 'مواقع ومنصات وتطبيقات للشركات' : 'Websites, platforms, and apps for companies' },
            { dot: 'bg-emerald-600', to: '/pos', name: language === 'ar' ? 'نظام نقاط البيع' : 'FIAUS POS', desc: language === 'ar' ? 'نظام بيع ومخزون للمتاجر' : 'Point of sale and stock for retail stores' },
            { dot: 'bg-sky-600', to: '/travel', name: language === 'ar' ? 'وكالة السفر' : 'Travel agency', desc: language === 'ar' ? 'رحلات وحجوزات منظمة' : 'Trips and organised bookings' },
            { dot: 'bg-gold-500', to: '/publications', name: language === 'ar' ? 'منشورات فياوس' : 'FIAUS Publication', desc: language === 'ar' ? 'كتب منشورة للقراءة والتحميل' : 'Published books to read and download' }
          ].map((sector) => (
            <Link
              key={sector.to}
              to={sector.to}
              className="group px-4 py-6 space-y-1.5 transition-colors hover:bg-slate-50 dark:hover:bg-navy-850 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600 sm:px-6"
            >
              <span className="flex items-center justify-between gap-2 text-base font-bold text-slate-950 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">
                <span className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${sector.dot}`} aria-hidden="true" />
                  {sector.name}
                </span>
                <ArrowUpRight className={`w-4 h-4 shrink-0 text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 ${isRTL ? 'rotate-180' : ''}`} aria-hidden="true" />
              </span>
              <span className="block text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{sector.desc}</span>
            </Link>
          ))}
        </nav>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 sm:mb-20">
          <div className="card p-8 sm:p-10">
            <span className="icon-tile mb-6">
              <Target className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white mb-3">
              {language === 'ar' ? 'رؤيتنا الاستراتيجية' : 'Our vision'}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'ar'
                ? 'أن نكون الشريك التقني الموثوق للمؤسسات الرائدة التي تسعى لتحويل عملياتها نحو الأتمتة الكاملة والريادة الرقمية عبر حلول هندسية متينة وواجهات مستخدم استثنائية.'
                : 'To be a dependable technical partner for companies that want to automate routine work — through sound software architecture and design that serves the business goal.'}
            </p>
          </div>

          <div className="card p-8 sm:p-10">
            <span className="icon-tile mb-6">
              <Rocket className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white mb-3">
              {language === 'ar' ? 'شعارنا وقيمنا الأساسية' : 'What we stand for'}
            </h2>
            <p className="text-base font-bold text-brand-700 dark:text-brand-300 mb-2">
              “{t('hero.tagline')}”
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'ar'
                ? 'الابتكار في كل سطر برمجي، الأتمتة لتحرير الوقت وتخفيض التكاليف، والنمو كهدف نهائي يقاس بنتائج حقيقية لأعمال عملائنا.'
                : 'Careful architecture, automation where it saves real time and cost, and growth measured by results our clients can see.'}
            </p>
          </div>
        </div>

        {/* Global Delivery Hubs */}
        <div className="rounded-xl bg-ink-950 dark:bg-navy-950 p-8 sm:p-12 text-white border border-slate-800 mb-16 sm:mb-20">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'نطاق الخدمة الدولي' : 'WHERE WE WORK'}</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-h2">
              {language === 'ar'
                ? 'نخدم العملاء في المملكة العربية السعودية وحول العالم'
                : 'Serving clients in Saudi Arabia and worldwide'}
            </h2>

            <p className="text-slate-300 leading-relaxed">
              {language === 'ar'
                ? 'بفضل خبرتنا في بناء الأنظمة ثنائية اللغة (العربية والإنجليزية) وفهمنا لمتطلبات الأسواق المحلية والدولية، نقدم تجربة تعاون مرنة وسلسة عبر جميع المناطق الزمنية.'
                : 'With bilingual engineering expertise (English & Arabic RTL) and experience with regional and international clients, we keep collaboration straightforward across time zones.'}
            </p>
          </div>
        </div>

        {/* --- DEDICATED TEAM SECTION (Compact, Balanced Avatar Presentation) --- */}
        {team.length > 0 && (
          <div className="space-y-12">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <span>{language === 'ar' ? 'فريق القيادة' : 'TEAM'}</span></p>
              <h2 className="section-title">
                {language === 'ar' ? 'فريق فياوس تك' : 'The team'}
              </h2>
              <p className="section-lead">
                {language === 'ar'
                  ? 'نخبة من المهندسين والمطورين الملتزمين ببناء حلول رقمية وأنظمة أتمتة بمعايير عالمية.'
                  : 'The engineers and designers who build and maintain our clients’ systems.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member) => {
                const name = language === 'ar' && member.nameAr ? member.nameAr : member.name;
                const position = language === 'ar' && member.positionAr ? member.positionAr : member.position;
                const bio = language === 'ar' && member.bioAr ? member.bioAr : member.bio;
                const portfolioUrl = member.socialLinks?.portfolio;

                return (
                  <div
                    key={member._id || member.name}
                    className="card p-6 sm:p-8 flex flex-col justify-between hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition duration-200 group"
                  >
                    <div className="space-y-5">
                      {/* Compact, Balanced Profile Photo */}
                      <div className="flex items-center gap-4">
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-navy-800 shadow-sm group-hover:scale-[1.03] transition-transform duration-300">
                          <img
                            src={localAsset(member.photo) || '/assets/logo-mark.svg'} onError={imgFallback}
                            alt={name}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                            decoding="async"
                            width={96}
                            height={96}
                            onError={(e) => {
                              e.currentTarget.src = '/assets/logo-mark.svg';
                            }}
                          />
                        </div>
                        <div className="space-y-1 text-start">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {name}
                          </h3>
                          <div className="inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 border border-brand-100 dark:border-brand-900">
                            {position}
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-start">
                        {bio}
                      </p>
                    </div>

                    {/* Portfolio Link Button (If available) */}
                    <div className="pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      {portfolioUrl ? (
                        <a
                          href={portfolioUrl.startsWith('http') ? portfolioUrl : `https://${portfolioUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 group/link transition-colors"
                        >
                          <span>{language === 'ar' ? 'زيارة المعرض الشخصي' : 'View Portfolio'}</span>
                          <ExternalLink className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''} group-hover/link:translate-x-0.5 transition-transform`} />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                          {language === 'ar' ? 'فياوس تك للحلول الرقمية' : 'FIAUS Tech Team'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenStartProject}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900 shadow-sm hover:shadow-md transition duration-200"
              >
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowUpRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
