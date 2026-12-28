import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { fetchServices } from '../../services/api';
import {
  Code,
  Layers,
  Cpu,
  Zap,
  MessageSquare,
  ShoppingBag,
  Target,
  Palette,
  Cloud,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { Reveal } from './Brand';

const iconMap = { Code, Layers, Cpu, Zap, MessageSquare, ShoppingBag, Target, Palette, Cloud };

// Shown until the API responds (and if it is unreachable).
const fallbackServices = [
  {
    _id: 's1',
    title: 'Web Development',
    titleAr: 'تطوير المواقع',
    slug: 'web-development',
    category: 'Web & App Engineering',
    categoryAr: 'هندسة الويب والتطبيقات',
    icon: 'Code',
    shortDescription: 'Company websites and web platforms built with React and Next.js — fast to load, easy to update, and ready for search engines.',
    shortDescriptionAr: 'مواقع شركات ومنصات ويب مبنية بـ React و Next.js — سريعة التحميل، سهلة التحديث، ومهيأة لمحركات البحث.',
    deliverables: ['Custom web applications', 'API integration', 'Responsive design', 'SEO setup', 'Speed optimisation'],
    deliverablesAr: ['تطبيقات ويب مخصصة', 'ربط الواجهات البرمجية APIs', 'تصميم متجاوب', 'إعداد SEO', 'تحسين سرعة التحميل'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  },
  {
    _id: 's2',
    title: 'Full-Stack Development',
    titleAr: 'تطوير الأنظمة المتكاملة',
    slug: 'full-stack-development',
    category: 'Web & App Engineering',
    categoryAr: 'هندسة الويب والتطبيقات',
    icon: 'Layers',
    shortDescription: 'Complete systems from database to interface: accounts, permissions, dashboards and reports for running your business.',
    shortDescriptionAr: 'أنظمة كاملة من قاعدة البيانات إلى الواجهة: حسابات وصلاحيات ولوحات تحكم وتقارير لإدارة عملك.',
    deliverables: ['Database design', 'REST & GraphQL APIs', 'Secure sign-in and roles', 'Cloud deployment'],
    deliverablesAr: ['تصميم قواعد البيانات', 'واجهات REST و GraphQL', 'تسجيل دخول آمن وصلاحيات', 'نشر على السحابة'],
    technologies: ['MongoDB', 'PostgreSQL', 'Express.js', 'Node.js', 'Docker'],
  },
  {
    _id: 's3',
    title: 'AI Solutions & LLM Integration',
    titleAr: 'حلول الذكاء الاصطناعي',
    slug: 'ai-solutions',
    category: 'AI & Intelligent Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    icon: 'Cpu',
    shortDescription: 'AI assistants that answer from your own documents and data, connected to the tools your team already uses.',
    shortDescriptionAr: 'مساعدون أذكياء يجيبون من مستنداتك وبياناتك، ومتصلون بالأدوات التي يستخدمها فريقك.',
    deliverables: ['Custom LLM workflows', 'Search over your documents (RAG)', 'Internal AI assistants', 'Data extraction'],
    deliverablesAr: ['مسارات عمل بنماذج LLM', 'بحث في مستنداتك RAG', 'مساعدون أذكياء للفريق', 'استخراج البيانات'],
    technologies: ['OpenAI API', 'Gemini', 'LangChain', 'Vector DBs', 'Python'],
  },
  {
    _id: 's4',
    title: 'AI Automation & Workflow Systems',
    titleAr: 'الأتمتة وسير العمل',
    slug: 'ai-automation',
    category: 'AI & Intelligent Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    icon: 'Zap',
    shortDescription: 'Automate repetitive work — lead routing, CRM updates, document processing — so your team spends time on customers.',
    shortDescriptionAr: 'أتمتة المهام المتكررة — توزيع العملاء، تحديث CRM، معالجة المستندات — ليقضي فريقك وقته مع العملاء.',
    deliverables: ['Zapier & Make automations', 'Custom webhook pipelines', 'Automated lead routing', 'Data sync between systems'],
    deliverablesAr: ['أتمتة عبر Zapier و Make', 'مسارات Webhooks مخصصة', 'توزيع العملاء آلياً', 'مزامنة البيانات بين الأنظمة'],
    technologies: ['Make.com', 'Zapier', 'Node.js', 'REST Webhooks'],
  },
  {
    _id: 's5',
    title: 'WhatsApp Marketing & AI Bots',
    titleAr: 'واتساب للأعمال والبوتات',
    slug: 'whatsapp-marketing',
    category: 'AI & Intelligent Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    icon: 'MessageSquare',
    shortDescription: 'WhatsApp Business setup with automated replies and broadcast campaigns, connected to your customer list.',
    shortDescriptionAr: 'إعداد واتساب للأعمال مع ردود آلية وحملات بث، مربوطاً بقائمة عملائك.',
    deliverables: ['WhatsApp Business Cloud API', 'Automated support replies', 'Broadcast campaigns', 'CRM lead sync'],
    deliverablesAr: ['واجهة واتساب السحابية للأعمال', 'ردود دعم آلية', 'حملات بث للعملاء', 'مزامنة العملاء مع CRM'],
    technologies: ['Meta WhatsApp Cloud API', 'Node.js', 'Webhook queues'],
  },
  {
    _id: 's6',
    title: 'E-Commerce',
    titleAr: 'التجارة الإلكترونية',
    slug: 'ecommerce-solutions',
    category: 'Web & App Engineering',
    categoryAr: 'هندسة الويب والتطبيقات',
    icon: 'ShoppingBag',
    shortDescription: 'Online stores with product catalogues, payment gateways, inventory and order tracking — in Arabic and English.',
    shortDescriptionAr: 'متاجر إلكترونية بكتالوج منتجات وبوابات دفع ومخزون وتتبع طلبات — بالعربية والإنجليزية.',
    deliverables: ['Custom storefronts', 'Payment gateway integration', 'Inventory management', 'Order tracking'],
    deliverablesAr: ['واجهات متاجر مخصصة', 'ربط بوابات الدفع', 'إدارة المخزون', 'تتبع الطلبات'],
    technologies: ['Shopify', 'Next.js Commerce', 'Stripe', 'Node.js'],
  },
  {
    _id: 's7',
    title: 'Google & Meta Ads',
    titleAr: 'إعلانات جوجل وميتا',
    slug: 'google-meta-ads',
    category: 'Growth & Performance Marketing',
    categoryAr: 'التسويق الرقمي',
    icon: 'Target',
    shortDescription: 'Search and social ad campaigns aimed at buyers in Saudi Arabia and your other markets, with conversion tracking set up properly.',
    shortDescriptionAr: 'حملات إعلانية على جوجل وميتا موجهة للمشترين في السعودية وأسواقك الأخرى، مع تتبع تحويلات مضبوط.',
    deliverables: ['Keyword research', 'Ad creative testing', 'Conversion tracking', 'Pixel & CAPI setup'],
    deliverablesAr: ['بحث الكلمات المفتاحية', 'اختبار تصاميم الإعلانات', 'تتبع التحويلات', 'ربط Pixel و Conversions API'],
    technologies: ['Google Ads', 'Meta Ads', 'GA4', 'Tag Manager'],
  },
  {
    _id: 's8',
    title: 'UI/UX Design',
    titleAr: 'تصميم واجهات وتجربة المستخدم',
    slug: 'ui-ux-design',
    category: 'UI/UX & Brand Design',
    categoryAr: 'التصميم وتجربة المستخدم',
    icon: 'Palette',
    shortDescription: 'Interface design and prototypes your developers can build from, plus a design system that keeps every screen consistent.',
    shortDescriptionAr: 'تصميم واجهات ونماذج أولية يمكن للمطورين البناء عليها، مع نظام تصميم يحافظ على اتساق كل شاشة.',
    deliverables: ['Wireframes & user flows', 'Interactive prototypes', 'Design system components', 'Brand guidelines'],
    deliverablesAr: ['مخططات وتدفقات مستخدم', 'نماذج أولية تفاعلية', 'مكونات نظام التصميم', 'دليل الهوية البصرية'],
    technologies: ['Figma', 'Design systems'],
  },
];

export default function ServicesSection({ onOpenStartProject }) {
  const { isRTL, language } = useLanguage();
  const ar = language === 'ar';
  const [services, setServices] = useState(fallbackServices);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    let isMounted = true;
    fetchServices()
      .then((res) => {
        if (isMounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          setServices(res.data);
        }
      })
      .catch(() => {
        // Keep the fallback list — the section must never render empty.
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    { id: 'All', labelEn: 'All services', labelAr: 'كل الخدمات' },
    { id: 'Web & App Engineering', labelEn: 'Web & Apps', labelAr: 'الويب والتطبيقات' },
    { id: 'AI & Intelligent Automation', labelEn: 'AI & Automation', labelAr: 'الذكاء الاصطناعي والأتمتة' },
    { id: 'Growth & Performance Marketing', labelEn: 'Marketing', labelAr: 'التسويق' },
    { id: 'UI/UX & Brand Design', labelEn: 'Design', labelAr: 'التصميم' },
  ];

  const filteredServices =
    activeCategory === 'All' ? services : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="section-y relative overflow-hidden border-t border-brand-900/10 bg-[linear-gradient(180deg,#e6ecff_0%,#eef2ff_40%,#f7f5ef_100%)] dark:border-slate-800 dark:bg-navy-900 dark:bg-none">
      <div aria-hidden="true" className="pointer-events-none absolute start-[-8rem] top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.3),transparent_68%)] blur-2xl dark:bg-none" />
      <div aria-hidden="true" className="pointer-events-none absolute end-[-6rem] bottom-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.32),transparent_68%)] blur-2xl dark:bg-none" />
      <div className="container-site relative">
       <Reveal>
        <p className="eyebrow">{ar ? 'خدماتنا' : 'Services'}</p>
        <h2 className="section-title">{ar ? 'ما يمكننا بناؤه لك' : 'What we can build for you'}</h2>
        <p className="section-lead">
          {ar
            ? 'من موقع شركة بسيط إلى نظام يدير عملياتك اليومية. اختر خدمة لترى ما تشمله، أو أخبرنا بما تحتاجه ونقترح الأنسب.'
            : 'From a straightforward company website to a system that runs your daily operations. Browse a service to see what it includes, or tell us what you need and we will suggest the right fit.'}
        </p>

       </Reveal>
        {/* Category filter — glass pill rail in light, underline tabs in dark. */}
        <div
          className="mt-10 flex flex-wrap gap-1.5 rounded-[22px] border border-white/70 bg-white/60 p-1.5 shadow-[0_18px_40px_-24px_rgba(49,46,129,0.55),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md dark:gap-x-7 dark:gap-y-2 dark:rounded-none dark:border-0 dark:border-b dark:border-slate-800 dark:bg-transparent dark:p-0 dark:shadow-none dark:backdrop-blur-none sm:rounded-full"
          role="tablist"
          aria-label={ar ? 'تصفية الخدمات' : 'Filter services'}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2.5 text-sm transition duration-300 dark:-mb-px dark:rounded-none dark:border-b-2 dark:px-0 dark:pb-3 dark:pt-0 ${
                  isActive
                    ? 'bg-[linear-gradient(135deg,#4f46e5,#2563eb)] font-bold text-white shadow-[0_12px_26px_-12px_rgba(79,70,229,0.85)] dark:border-brand-400 dark:bg-none dark:text-white dark:shadow-none'
                    : 'font-semibold text-slate-600 hover:bg-white hover:text-slate-950 dark:border-transparent dark:font-medium dark:text-slate-400 dark:hover:bg-transparent dark:hover:text-white'
                }`}
              >
                {ar ? cat.labelAr : cat.labelEn}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, serviceIndex) => {
            const IconComponent = iconMap[service.icon] || Code;
            const title = ar && service.titleAr ? service.titleAr : service.title;
            const desc = ar && service.shortDescriptionAr ? service.shortDescriptionAr : service.shortDescription;
            const deliverables =
              ar && service.deliverablesAr?.length > 0 ? service.deliverablesAr : service.deliverables || [];
            const technologies = service.technologies || [];

            const tile = [
              'from-brand-600 to-blue-600 shadow-[0_14px_28px_-12px_rgba(79,70,229,0.85)]',
              'from-violet-600 to-fuchsia-500 shadow-[0_14px_28px_-12px_rgba(147,51,234,0.8)]',
              'from-cyan-500 to-sky-600 shadow-[0_14px_28px_-12px_rgba(2,132,199,0.8)]',
              'from-amber-500 to-orange-500 shadow-[0_14px_28px_-12px_rgba(217,119,6,0.8)]',
              'from-emerald-500 to-teal-600 shadow-[0_14px_28px_-12px_rgba(5,150,105,0.8)]',
              'from-rose-500 to-pink-600 shadow-[0_14px_28px_-12px_rgba(225,29,72,0.75)]',
            ][serviceIndex % 6];
            return (
              <Reveal key={service._id || service.slug} delay={(serviceIndex % 3) * 100} className="h-full">
              <article className="card card-hover group relative flex h-full flex-col overflow-hidden rounded-[24px] border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(238,242,255,0.9))] p-7 shadow-[0_26px_52px_-30px_rgba(49,46,129,0.55),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur hover:border-brand-200 dark:rounded-2xl dark:border-slate-800 dark:bg-navy-850 dark:bg-none dark:shadow-card">
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tile.split(' ')[0]} ${tile.split(' ')[1]} opacity-80`} />
                <div className="flex items-start justify-between gap-4">
                  <span className={`icon-tile h-12 w-12 rounded-2xl border-0 bg-gradient-to-br text-white transition-transform duration-500 ease-standard group-hover:-rotate-6 group-hover:scale-110 ${tile}`}>
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-lg font-extrabold text-brand-200 dark:text-sm dark:font-bold dark:text-slate-600" aria-hidden="true">
                    {String(serviceIndex + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {ar && service.categoryAr ? service.categoryAr : service.category}
                </p>
                <h3 className="mt-1.5 text-h3 text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>

                {deliverables.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    {deliverables.slice(0, 4).map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}

                {technologies.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={ar ? 'التقنيات' : 'Technologies'}>
                    {technologies.map((tech) => (
                      <li key={tech} className="chip border-brand-100 bg-brand-50/80 font-bold text-brand-800 dark:border-slate-800 dark:bg-navy-900 dark:font-semibold dark:text-slate-300">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-6">
                  <button type="button" onClick={onOpenStartProject} className="link-arrow">
                    {ar ? 'اطلب هذه الخدمة' : 'Ask about this service'}
                    <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
                  </button>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
