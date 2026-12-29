import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { fetchProjects } from '../../services/api';
import {
  ExternalLink,
  Github,
  Images,
  ArrowUpRight,
  Check,
  Lock,
} from 'lucide-react';
import { Reveal } from './Brand';

// The gallery modal only loads when a visitor opens it.
const ProjectModal = lazy(() => import('../common/ProjectModal'));

// Real projects, shown immediately and kept if the API is unreachable.
export const fallbackProjects = [
  {
    _id: 'p1',
    title: 'ACC EST',
    titleAr: 'مؤسسة إيه سي سي',
    slug: 'acc-est',
    category: 'Web Engineering',
    categoryAr: 'هندسة الويب والمؤسسات',
    projectType: 'Corporate website',
    shortDescription: 'Corporate website with project showcases, a client portal, and bilingual English/Arabic presentation.',
    shortDescriptionAr: 'منصة مؤسسية حديثة وعالية الأداء مع معارض مشاريع تفاعلية وبوابة عملاء متكاملة.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Node.js'],
    features: ['Dynamic Project Showcase', 'Bilingual Architecture', 'Interactive Corporate Timeline', 'Client Engagement Portal', 'Fast page loads'],
    featuresAr: ['عرض تفاعلي للمشاريع', 'بنية ثنائية اللغة', 'جدول زمني تفاعلي', 'بوابة تفاعل العملاء', 'تحميل سريع للصفحات'],
    coverImage: '/assets/projects/p1/project.png',
    screenshots: [
      { title: 'About & Vision', url: '/assets/projects/p1/about.png' },
      { title: 'Client Capabilities', url: '/assets/projects/p1/client.png' },
      { title: 'Headquarters & Facilities', url: '/assets/projects/p1/hq.png' },
      { title: 'Projects Portfolio', url: '/assets/projects/p1/project.png' }
    ],
    githubUrl: 'https://github.com/fahad1420/ACC-EST',
    liveUrl: 'https://acc-est.vercel.app/',
    featured: true,
    displayOrder: 1
  },
  {
    _id: 'p2',
    title: 'Rabiora E-Commerce',
    titleAr: 'متجر رابيورا الإلكتروني',
    slug: 'rabiora-ecommerce',
    category: 'E-Commerce & Retail',
    categoryAr: 'التجارة الإلكترونية والتجزئة',
    projectType: 'E-commerce store',
    shortDescription: 'Online store with product catalogue, customer subscriptions, and a full admin backend.',
    shortDescriptionAr: 'منظومة تجارة إلكترونية متكاملة وقابلة للتوسع تتميز بكتالوج منتجات ديناميكي وإدارة الاشتراكات ولوحة تحكم شاملة.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST API'],
    features: ['Multi-Theme Support (Light & Dark)', 'Customer Subscriber Workflow', 'Administrative Product Management', 'Responsive Checkout Flow', 'Real-Time Inventory Updates'],
    featuresAr: ['دعم الوضعين الفاتح والداكن', 'إدارة المشتركين والنشرات', 'لوحة إدارة المنتجات', 'تجربة دفع سلسة ومتجاوبة', 'تحديثات المخزون الفورية'],
    coverImage: '/assets/projects/p2/main.png',
    screenshots: [
      { title: 'Storefront Experience', url: '/assets/projects/p2/main.png' },
      { title: 'Administrative Backend', url: '/assets/projects/p2/backend.png' },
      { title: 'Home & Featured Catalog', url: '/assets/projects/p2/home.png' },
      { title: 'Light Mode Interface', url: '/assets/projects/p2/light-mode.png' },
      { title: 'Subscribers & Audience Manager', url: '/assets/projects/p2/subscribers.png' }
    ],
    githubUrl: 'https://github.com/fahad1420/rabiora-ecommerce',
    liveUrl: 'https://rabiora-ecommerce.vercel.app/',
    featured: true,
    displayOrder: 2
  },
  {
    _id: 'p3',
    title: 'TECH-GURD',
    titleAr: 'تيك جارد',
    slug: 'tech-gurd',
    category: 'Cybersecurity & Tools',
    categoryAr: 'الأمن السيبراني وأدوات الحماية',
    projectType: 'Security & ad-blocking tool',
    shortDescription: 'Web privacy and ad-blocking tool with a live threat dashboard, browser extension, and adjustable protection levels.',
    shortDescriptionAr: 'منصة حماية الخصوصية وحجب الإعلانات المزعجة في الوقت الفعلي مع لوحة تحكم بالتهديدات وتوزيع ملحق المتصفح.',
    technologies: ['TypeScript', 'React', 'Browser Extension APIs', 'WebSockets', 'Tailwind CSS'],
    features: ['Live Telemetry & Threat Blocking', 'Browser Extension Distribution Hub', 'Customizable Filter Lists', 'Security Dashboard Metrics', 'Low Latency Rules Engine'],
    featuresAr: ['حجب التهديدات والإعلانات في الوقت الحقيقي', 'مركز توزيع وتثبيت ملحق المتصفح', 'قوائم تصفية مخصصة', 'مؤشرات الأمان ولوحة التحكم', 'محرك فحص سريع ومنخفض الاستهلاك'],
    coverImage: '/assets/projects/p3/main.png',
    screenshots: [
      { title: 'Security Overview', url: '/assets/projects/p3/main.png' },
      { title: 'Live Telemetry Dashboard', url: '/assets/projects/p3/dashboard.png' },
      { title: 'Extension Installation Flow', url: '/assets/projects/p3/install-extension.png' },
      { title: 'Live Ad Blocking In Action', url: '/assets/projects/p3/live-ads-blocking.png' },
      { title: 'Protection Settings', url: '/assets/projects/p3/settings.png' }
    ],
    githubUrl: 'https://github.com/fahad1420/TECH-GURD',
    liveUrl: 'https://tech-gurd.vercel.app/',
    featured: true,
    displayOrder: 3
  },
  {
    _id: 'p4',
    title: 'Current Ache BD',
    titleAr: 'كرنت آشي بي دي',
    slug: 'current-ache-bd',
    category: 'Full-Stack & Cloud',
    categoryAr: 'التطبيقات السحابية وأنظمة البيانات',
    projectType: 'Power grid monitoring platform',
    shortDescription: 'Public platform tracking national power-grid figures, area-by-area load-shedding history, and live statistics.',
    shortDescriptionAr: 'منصة وطنية لمتابعة شبكة الكهرباء والطاقة في الوقت الفعلي مع تقارير وإحصاءات تاريخية ومناطقية مفصلة.',
    technologies: ['React', 'Vite', 'Node.js', 'Chart.js / Data Viz', 'Tailwind CSS', 'API Integration'],
    features: ['National Power Capacity Analytics', 'All-Area Real-Time Status Grid', 'Historical Outage & Restoration Logs', 'Bilingual Public Interface', 'High-Concurrence Caching'],
    featuresAr: ['تحليلات سعة شبكة الطاقة الوطنية', 'شبكة متابعة حالة جميع المناطق الحية', 'سجلات انقطاع واستعادة التيار التاريخية', 'واجهة مستخدم ثنائية اللغة', 'نظام تخزين مؤقت للتعامل مع آلاف الزوار'],
    coverImage: '/assets/projects/p4/main.png',
    screenshots: [
      { title: 'National Grid Overview', url: '/assets/projects/p4/main.png' },
      { title: 'National Power Statistics', url: '/assets/projects/p4/national-stats.png' },
      { title: 'All Area Real-Time Status', url: '/assets/projects/p4/all-area.png' },
      { title: 'Historical Power Outage Logs', url: '/assets/projects/p4/power-history.png' },
      { title: 'About & Methodology', url: '/assets/projects/p4/about.png' }
    ],
    githubUrl: 'https://github.com/fahad1420/Current-Ache-',
    liveUrl: 'https://current-ache-iota.vercel.app/',
    featured: true,
    displayOrder: 4
  },
  {
    _id: 'p5',
    title: 'AMA Specialty Coffee',
    titleAr: 'قهوة أما المختصة',
    slug: 'ama-specialty-coffee',
    category: 'Brand & Hospitality',
    categoryAr: 'الهوية والضيافة',
    projectType: 'Brand website',
    shortDescription: 'Brand website for a specialty coffee roaster, with menus, the story behind the beans, and a photo gallery.',
    shortDescriptionAr: 'موقع علامة تجارية لقهوة مختصة يعرض القائمة وقصة حبوب القهوة ومعرض الصور.',
    technologies: ['React', 'Tailwind CSS', 'Responsive UI Design'],
    features: ['Interactive Specialty Coffee Menu', 'High-Resolution Visual Gallery', 'Artisanal Origin Storytelling', 'Why Choose Us Value Pillars', 'Fluid Mobile Experience'],
    featuresAr: ['قائمة تفاعلية للمشروبات والقهوة المختصة', 'معرض صور عالي الدقة', 'سرد قصة حبوب القهوة والمنشأ', 'ركائز القيمة والجودة', 'تصميم متجاوب بالكامل مع الجوال'],
    coverImage: '/assets/projects/p5/main.png',
    screenshots: [
      { title: 'Artisanal Brand Showcase', url: '/assets/projects/p5/main.png' },
      { title: 'Specialty Coffee Menu', url: '/assets/projects/p5/menu.png' },
      { title: 'Atmospheric Visual Gallery', url: '/assets/projects/p5/gallery.png' },
      { title: 'Brand Heritage & About', url: '/assets/projects/p5/about.png' },
      { title: 'Why Choose AMA Specialty Coffee', url: '/assets/projects/p5/why-choose-us.png' }
    ],
    githubUrl: 'https://github.com/fahad1420/ama-specialty-coffee',
    liveUrl: '',
    featured: true,
    displayOrder: 5
  }
];

// The same screenshots ship in /public/assets — serve them locally so the
// gallery never depends on (or breaks with) a third-party image host.
// Cloudinary files that also ship locally under /public/assets. Anything
// not listed here keeps its original URL — never invent a local path,
// that is what broke the CAR 2 GO / AMA covers (random upload names).
const LOCAL_FILES = {
  'projects/kxf5pkawvmuumeuztwim.jpg': '/assets/projects/car2go/cover.jpg',
  'projects/fbc5vpuk6wbfkblpitcu.png': '/assets/projects/car2go/shot-1.jpg',
  'projects/prxrcedmhaofjkgnnura.png': '/assets/projects/car2go/shot-2.jpg',
  'projects/hn0odsim3l3hfaczcidh.png': '/assets/projects/car2go/shot-3.jpg',
  'projects/wnudm271xjifxocc7om8.png': '/assets/projects/car2go/shot-4.jpg',
  'projects/pdtz8nvwxfch3zezkouu.png': '/assets/projects/car2go/shot-5.jpg',
  'projects/ofkfze7adk71chudq44p.jpg': '/assets/projects/ama/cover.jpg',
  'team/founder.jpg': '/assets/team/founder.jpeg',
  'team/co-founder.jpg': '/assets/team/co-founder.jpeg',
  'team/director.png': '/assets/team/director.png',
  'branding/logo.jpg': '/assets/logo-mark.svg',
};
export const localAsset = (url) => {
  if (typeof url !== 'string' || !url) return url;
  const m = url.match(/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/[^/]+\/FIAUS\/(.+)$/);
  if (!m) return url;
  const path = m[1];
  if (LOCAL_FILES[path]) return LOCAL_FILES[path];
  // Seeded project galleries p1–p5 ship locally with identical names.
  if (/^projects\/p[1-5]\/[a-z-]+\.png$/.test(path)) {
    return ('/assets/' + path).replace('/assets/projects/p1/main.png', '/assets/projects/p1/project.png');
  }
  return url;
};
// Last-resort guard: a failed image swaps to a designed cover, never a
// broken-image icon.
export const imgFallback = (e) => {
  if (!e.currentTarget.src.endsWith('/assets/og/home.jpg')) {
    e.currentTarget.src = '/assets/og/home.jpg';
  }
};

export default function ProjectsShowcase() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitialIndex, setModalInitialIndex] = useState(0);
  const { isRTL, language } = useLanguage();
  const ar = language === 'ar';

  useEffect(() => {
    let isMounted = true;
    fetchProjects()
      .then((res) => {
        if (isMounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          setProjects(res.data.map((pr) => ({ ...pr, coverImage: localAsset(pr.coverImage), screenshots: [...new Map((pr.screenshots || pr.gallery || []).map((sh) => [localAsset(sh.url), { ...sh, url: localAsset(sh.url) }])).values()] })));
        }
      })
      .catch(() => {
        // Keep the fallback projects.
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const openGallery = (project, index = 0) => {
    setSelectedProject(project);
    setModalInitialIndex(index);
    setModalOpen(true);
  };

  return (
    <section
      id="selected-work"
      className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#f7f5ef_0%,#fdfcfa_45%,#eef2ff_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none"
    >
      <div aria-hidden="true" className="pointer-events-none absolute end-[-10rem] top-40 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.18),transparent_68%)] blur-2xl dark:bg-none" />
      <div aria-hidden="true" className="pointer-events-none absolute start-[-10rem] bottom-40 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.2),transparent_68%)] blur-2xl dark:bg-none" />
      <div className="container-site relative">
       <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{ar ? 'أعمال مختارة' : 'Selected work'}</p>
            <h2 className="section-title">{ar ? 'مشاريع بنيناها وسلّمناها' : 'Projects we have built and shipped'}</h2>
            <p className="section-lead">
              {ar
                ? 'أنظمة ومواقع حقيقية تعمل اليوم. افتح أي مشروع لترى لقطات منه، أو زر النسخة الحية.'
                : 'Real systems and websites, running today. Open any project to see screenshots, or visit the live version.'}
            </p>
          </div>
          <Link to="/projects" className="btn-secondary">
            {ar ? 'كل المشاريع' : 'All projects'}
            <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
          </Link>
        </div>
       </Reveal>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {projects.map((project, index) => {
            const projectNumber = String(index + 1).padStart(2, '0');
            const isEven = index % 2 === 1;
            const title = ar && project.titleAr ? project.titleAr : project.title;
            const category = ar && project.categoryAr ? project.categoryAr : project.category;
            const projectType = ar && project.projectTypeAr ? project.projectTypeAr : project.projectType;
            const description =
              ar && project.shortDescriptionAr ? project.shortDescriptionAr : project.shortDescription;
            const features =
              ar && project.featuresAr?.length > 0 ? project.featuresAr : project.features || [];
            const screenshots =
              project.screenshots?.length > 0
                ? project.screenshots
                : project.gallery?.length > 0
                  ? project.gallery
                  : [];

            return (
              <Reveal key={project._id || project.slug}>
              <article
                className="grid grid-cols-1 items-center gap-8 border-t border-brand-900/10 pt-10 dark:border-slate-800 lg:grid-cols-12 lg:gap-12"
              >
                {/* Screenshot */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="card overflow-hidden rounded-[24px] border-white/80 shadow-[0_40px_80px_-36px_rgba(30,27,75,0.65),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-slate-900/5 transition duration-500 ease-standard hover:-translate-y-1 hover:shadow-[0_52px_96px_-38px_rgba(30,27,75,0.7)] dark:rounded-2xl dark:border-slate-800 dark:shadow-panel dark:ring-0">
                    <div className="flex items-center gap-3 border-b border-slate-200/80 bg-[linear-gradient(180deg,#ffffff,#eef2ff)] px-4 py-2.5 dark:border-slate-800 dark:bg-navy-900 dark:bg-none" aria-hidden="true">
                      <span className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400 shadow-inner dark:bg-slate-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-inner dark:bg-slate-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-inner dark:bg-slate-600" />
                      </span>
                      <span className="truncate rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-600 shadow-inner dark:border-0 dark:bg-transparent dark:px-0 dark:py-0 dark:text-slate-400 dark:shadow-none">
                        {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : title}
                      </span>
                      <span className="ms-auto hidden shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300 sm:block">
                        {ar ? 'مشروع حقيقي' : 'Real project'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openGallery(project, 0)}
                      className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-100 dark:bg-navy-950"
                      aria-label={`${ar ? 'عرض لقطات' : 'View screenshots of'} ${title}`}
                    >
                      <img
                        src={localAsset(project.coverImage)} onError={imgFallback}
                        alt={`${title} — ${projectType || category}`} 
                        width="1280"
                        height="800"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-standard group-hover:scale-[1.035]"
                      />
                      <span className="absolute bottom-4 start-4 inline-flex items-center gap-1.5 rounded-md bg-slate-950/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        {ar ? 'عرض اللقطات' : 'View screenshots'}
                      </span>
                    </button>

                    {screenshots.length > 1 && (
                      <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 dark:border-slate-800">
                        <div className="flex items-center gap-2 overflow-x-auto">
                          {screenshots.slice(0, 4).map((shot, sIdx) => {
                            const shotTitle = ar && shot.titleAr ? shot.titleAr : shot.title || title;
                            return (
                              <button
                                key={sIdx}
                                type="button"
                                onClick={() => openGallery(project, sIdx)}
                                className="h-9 w-14 shrink-0 overflow-hidden rounded-md border border-slate-200 opacity-75 transition hover:border-brand-500 hover:opacity-100 dark:border-slate-700"
                                title={shotTitle}
                                aria-label={shotTitle}
                              >
                                <img
                                  src={localAsset(shot.url)} onError={imgFallback}
                                  alt=""
                                  width="112"
                                  height="72"
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => openGallery(project, 0)}
                          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-800 dark:text-brand-300"
                        >
                          {screenshots.length} {ar ? 'لقطات' : 'screenshots'}
                          <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                 <div className="rounded-[26px] border border-white/80 bg-white/70 p-6 shadow-[0_30px_60px_-34px_rgba(49,46,129,0.6),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md dark:rounded-none dark:border-0 dark:bg-transparent dark:p-0 dark:shadow-none dark:backdrop-blur-none sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="bg-gradient-to-br from-brand-600 to-cyan-600 bg-clip-text font-mono text-xl font-extrabold text-transparent dark:bg-none dark:text-sm dark:font-bold dark:text-brand-300">
                      {projectNumber}
                    </span>
                    <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                    {title}
                  </h3>
                  {projectType && (
                    <p className="mt-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {projectType}
                    </p>
                  )}
                  <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>

                  {features.length > 0 && (
                    <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-2">
                      {features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.technologies?.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={ar ? 'التقنيات' : 'Technologies'}>
                      {project.technologies.map((tech) => (
                        <li key={tech} className="chip border-brand-100 bg-brand-50/80 font-bold text-brand-800 dark:border-slate-800 dark:bg-navy-900 dark:font-semibold dark:text-slate-300">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm"
                      >
                        {ar ? 'النسخة الحية' : 'Live site'}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        {ar ? 'قيد التطوير' : 'In development'}
                      </span>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary btn-sm"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        {ar ? 'الكود' : 'Source code'}
                      </a>
                    )}
                    <Link to={`/work/${project.slug}`} className="link-arrow">
                      {ar ? 'دراسة الحالة' : 'Case study'}
                      <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
                    </Link>
                  </div>
                 </div>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {modalOpen && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            initialIndex={modalInitialIndex}
          />
        </Suspense>
      )}
    </section>
  );
}
