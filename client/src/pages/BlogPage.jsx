import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { fetchBlogPosts } from '../services/api';
import { localBlogPosts } from '../data/blogPosts';
import { BookOpen, Clock, ArrowUpRight, Search } from 'lucide-react';

const starterBlogPosts = [...localBlogPosts,
  {
    _id: 'blog_1',
    title: 'AI automation in practice: agents that handle routine operations',
    titleAr: 'أتمتة الذكاء الاصطناعي للشركات الحديثة: تحويل العمليات باستخدام الوكلاء المستقلين',
    slug: 'ai-automation-modern-business',
    category: 'AI & Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    tags: ['AI Agents', 'Automation', 'Productivity', 'Business'],
    coverImage: 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044909/FIAUS/projects/p3/main.png',
    author: {
      name: 'FIAUS Tech',
      role: 'AI & automation'
    },
    excerpt: 'How companies in Saudi Arabia and elsewhere are handing repetitive back-office tasks to AI workflow agents — and where a human still needs to approve.',
    excerptAr: 'كيف تستبدل الشركات الحديثة في المملكة العربية السعودية والأسواق العالمية المهام اليدوية بوكلاء أذكياء ومسارات أتمتة دقيقة.',
    readTime: '5 min read',
    publishedAt: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    _id: 'blog_2',
    title: 'Custom-built websites vs. off-the-shelf themes',
    titleAr: 'لماذا تحتاج الشركات الحديثة إلى بنية برمجية مخصصة بدلاً من القوالب الجاهزة',
    slug: 'bespoke-web-architecture-vs-templates',
    category: 'Web Engineering',
    categoryAr: 'هندسة الويب والتطبيقات',
    tags: ['React', 'Next.js', 'Core Web Vitals', 'Performance'],
    coverImage: 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044884/FIAUS/projects/p1/main.png',
    author: {
      name: 'FIAUS Tech',
      role: 'Web development'
    },
    excerpt: 'Where ready-made templates hold a growing company back: speed, security, and search visibility — and when a template is still the right choice.',
    excerptAr: 'لماذا تفشل القوالب الجاهزة في تلبية طموحات الشركات سريعة النمو من حيث الأمان والسرعة وتصدر محركات البحث العالمية.',
    readTime: '6 min read',
    publishedAt: new Date(Date.now() - 7 * 86400000).toISOString()
  },
  {
    _id: 'blog_3',
    title: 'WhatsApp Business Cloud API & AI: Automating Client Acquisition',
    titleAr: 'واجهة واتساب السحابية للأعمال والذكاء الاصطناعي: أتمتة اكتساب العملاء',
    slug: 'whatsapp-cloud-api-ai-chatbots',
    category: 'AI & Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    tags: ['WhatsApp API', 'Chatbots', 'Meta Cloud API', 'Conversion'],
    coverImage: 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044899/FIAUS/projects/p2/main.png',
    author: {
      name: 'FIAUS Tech',
      role: 'Automation'
    },
    excerpt: 'Using the official Meta WhatsApp Cloud API to answer, qualify, and follow up with customers automatically.',
    excerptAr: 'تحويل تطبيق واتساب إلى قناة مبيعات وتواصل مؤتمتة على مدار الساعة باستخدام واجهة Meta السحابية والذكاء الاصطناعي.',
    readTime: '5 min read',
    publishedAt: new Date(Date.now() - 12 * 86400000).toISOString()
  }
];

export default function BlogPage({ onOpenStartProject }) {
  const { t, isRTL, language } = useLanguage();
  const [blogs, setBlogs] = useState(starterBlogPosts);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const res = await fetchBlogPosts();
        if (res.success && res.data && res.data.length > 0) {
          setBlogs(res.data);
        }
      } catch (e) {
        console.error('Failed to load blog posts, using starter posts', e);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  const categories = [
    { id: 'All', labelEn: 'All articles', labelAr: 'جميع المقالات' },
    { id: 'AI & Automation', labelEn: 'AI & Automation', labelAr: 'الذكاء الاصطناعي والأتمتة' },
    { id: 'Web Engineering', labelEn: 'Web Engineering', labelAr: 'هندسة الويب' },
    { id: 'Growth Strategy', labelEn: 'Growth Strategy', labelAr: 'استراتيجيات النمو' }
  ];

  const filteredBlogs = blogs.filter((b) => {
    const matchesCat = activeCategory === 'All' || b.category === activeCategory;
    const titleMatch = (b.title + ' ' + (b.titleAr || '') + ' ' + b.excerpt).toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && titleMatch;
  });

  return (
    <div className="pt-28 pb-24 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-4 text-start">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'المقالات والأبحاث التقنية' : 'BLOG'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 dark:text-white tracking-tight leading-tight">
            {language === 'ar' ? 'أحدث الرؤى حول الذكاء الاصطناعي والتحول الرقمي' : 'Notes on web development and AI automation'}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {language === 'ar'
              ? 'مقالات هندسية متخصصة ومحدثة باستمرار لمساعدة قادة الأعمال على الاستفادة من أحدث تقنيات الويب والأتمتة.'
              : 'Practical articles on building websites, adding AI automation, and keeping systems fast and maintainable.'}
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const label = language === 'ar' ? cat.labelAr : cat.labelEn;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute start-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              aria-label={language === 'ar' ? 'بحث في المقالات' : 'Search articles'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'ar' ? 'بحث في المقالات...' : 'Search articles...'}
              className="w-full ps-9 pe-3 py-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-850 text-slate-900 dark:text-white focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/30"
            />
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredBlogs.length === 0 ? (
            <div className="col-span-full py-16 text-center text-sm text-slate-500">
              {language === 'ar' ? 'لم يتم العثور على مقالات تطابق البحث.' : 'No articles found matching your criteria.'}
            </div>
          ) : (
            filteredBlogs.map((post) => {
              const title = language === 'ar' && post.titleAr ? post.titleAr : post.title;
              const excerpt = language === 'ar' && post.excerptAr ? post.excerptAr : post.excerpt;
              const category = language === 'ar' && post.categoryAr ? post.categoryAr : post.category;

              return (
                <article
                  key={post._id || post.slug}
                  className="rounded-2xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md dark:hover:shadow-md hover:border-brand-300 dark:hover:border-brand-700 transition duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="aspect-[16/9] bg-slate-900 overflow-hidden relative">
                      <img
                        src={post.coverImage || 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044884/FIAUS/projects/p1/main.png'}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute top-4 start-4">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/90 dark:bg-navy-900/90 text-brand-700 dark:text-brand-300 shadow-sm backdrop-blur-sm">
                          {category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{post.readTime || '5 min read'}</span>
                        </span>
                        <span>•</span>
                        <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
                      </div>

                      <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        {title}
                      </h2>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal line-clamp-3">
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 group-hover:underline"
                    >
                      <span>{language === 'ar' ? 'قراءة المقال بالكامل' : 'Read article'}</span>
                      <ArrowUpRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* High-Contrast CTA Section */}
        <div className="relative rounded-2xl bg-slate-900 dark:bg-navy-950 p-8 sm:p-14 text-white border border-brand-800/60 shadow-sm overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-start z-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
              <span>{language === 'ar' ? 'فياوس تك الهندسية' : 'Work with us'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              {language === 'ar'
                ? 'هل تريد تطبيق هذه الحلول على منظومة أعمالك؟'
                : 'Want help applying this to your business?'}
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              {language === 'ar'
                ? 'تواصل مع فريقنا التقني اليوم لمناقشة أهدافك وبدء مرحلة التخطيط والتنفيذ المباشر.'
                : 'Tell us about your project and we will suggest a practical way to build it.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full lg:w-auto z-10 shrink-0">
            <button
              onClick={onOpenStartProject}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900 shadow-sm hover:shadow-md transition duration-200 group"
            >
              <span>{t('hero.ctaPrimary')}</span>
              <ArrowUpRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
