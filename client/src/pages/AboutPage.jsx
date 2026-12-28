import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Target, Rocket, Users, ArrowUpRight, ExternalLink } from 'lucide-react';
import { fetchTeamMembers } from '../services/api';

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
    <div className="pt-28 pb-20 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
            <span>{language === 'ar' ? 'عن فياوس تك' : 'ABOUT FIAUS TECH'}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 dark:text-white tracking-tight leading-tight">
            {language === 'ar'
              ? 'شركة تطوير مواقع وتطبيقات — بقطاعات متخصصة'
              : 'A website & app development company — with specialist sectors'}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {language === 'ar'
              ? 'فياوس تك شركة تطوير مواقع وتطبيقات حديثة. بدأنا بالتطوير، ثم نمونا إلى قطاعات مستقلة لكل منها صفحتها: نظام نقاط البيع للمتاجر، وكالة السفر، ومنشورات فياوس للكتب.'
              : 'FIAUS Tech is a modern website and app development company. We started with development, then grew into independent sectors, each with its own page: the POS system for retail stores, the travel agency, and FIAUS Publication for books.'}
          </p>
        </div>


        {/* Sectors */}
        <nav aria-label={language === 'ar' ? 'قطاعات فياوس' : 'FIAUS sectors'} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y sm:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-slate-200 dark:divide-slate-800 mb-16">
          {[
            { to: '/services', name: language === 'ar' ? 'تطوير المواقع والتطبيقات' : 'Web & app development', desc: language === 'ar' ? 'مواقع ومنصات وتطبيقات للشركات' : 'Websites, platforms, and apps for companies' },
            { to: '/pos', name: language === 'ar' ? 'نظام نقاط البيع' : 'FIAUS POS', desc: language === 'ar' ? 'نظام بيع ومخزون للمتاجر' : 'Point of sale and stock for retail stores' },
            { to: '/travel', name: language === 'ar' ? 'وكالة السفر' : 'Travel agency', desc: language === 'ar' ? 'رحلات وحجوزات منظمة' : 'Trips and organised bookings' },
            { to: '/publications', name: language === 'ar' ? 'منشورات فياوس' : 'FIAUS Publication', desc: language === 'ar' ? 'كتب منشورة للقراءة والتحميل' : 'Published books to read and download' }
          ].map((sector) => (
            <Link
              key={sector.to}
              to={sector.to}
              className="group px-1 py-6 sm:px-6 sm:first:ps-1 space-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600"
            >
              <span className="flex items-center justify-between gap-2 text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">
                {sector.name}
                <ArrowUpRight className={`w-4 h-4 shrink-0 text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 ${isRTL ? 'rotate-180' : ''}`} aria-hidden="true" />
              </span>
              <span className="block text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{sector.desc}</span>
            </Link>
          ))}
        </nav>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="rounded-2xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm">
            <div className="w-11 h-11 rounded-lg bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              {language === 'ar' ? 'رؤيتنا الاستراتيجية' : 'Our vision'}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'ar'
                ? 'أن نكون الشريك التقني الموثوق للمؤسسات الرائدة التي تسعى لتحويل عملياتها نحو الأتمتة الكاملة والريادة الرقمية عبر حلول هندسية متينة وواجهات مستخدم استثنائية.'
                : 'To be a dependable technical partner for companies that want to automate routine work — through sound software architecture and design that serves the business goal.'}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm">
            <div className="w-11 h-11 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-6">
              <Rocket className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              {language === 'ar' ? 'شعارنا وقيمنا الأساسية' : 'What we stand for'}
            </h3>
            <p className="text-base font-semibold text-brand-600 dark:text-brand-400 mb-2">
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
        <div className="rounded-2xl bg-slate-900 dark:bg-navy-950 p-8 sm:p-12 text-white border border-slate-800 mb-20 shadow-sm">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'نطاق الخدمة الدولي' : 'WHERE WE WORK'}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">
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
            <div className="text-center max-w-2xl mx-auto space-y-3 [&>div]:justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
                <Users className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'فريق القيادة' : 'TEAM'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                {language === 'ar' ? 'فريق فياوس تك' : 'The team'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                {language === 'ar'
                  ? 'نخبة من المهندسين والمطورين الملتزمين ببناء حلول رقمية وأنظمة أتمتة بمعايير عالمية.'
                  : 'The engineers and designers who build and maintain our clients’ systems.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member) => {
                const name = language === 'ar' && member.nameAr ? member.nameAr : member.name;
                const position = language === 'ar' && member.positionAr ? member.positionAr : member.position;
                const bio = language === 'ar' && member.bioAr ? member.bioAr : member.bio;
                const portfolioUrl = member.socialLinks?.portfolio;

                return (
                  <div
                    key={member._id || member.name}
                    className="rounded-2xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition duration-200 group"
                  >
                    <div className="space-y-5">
                      {/* Compact, Balanced Profile Photo */}
                      <div className="flex items-center gap-4">
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl overflow-hidden border-2 border-brand-500/30 dark:border-brand-400/20 bg-slate-200 dark:bg-navy-800 shadow-sm group-hover:scale-[1.03] transition-transform duration-300">
                          <img
                            src={member.photo || 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044874/FIAUS/branding/logo.jpg'}
                            alt={name}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                            decoding="async"
                            width={96}
                            height={96}
                            onError={(e) => {
                              e.target.src = 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044874/FIAUS/branding/logo.jpg';
                            }}
                          />
                        </div>
                        <div className="space-y-1 text-start">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {name}
                          </h3>
                          <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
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

            <div className="pt-8 text-center">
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
