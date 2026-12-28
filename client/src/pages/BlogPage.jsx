import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { fetchBlogPosts } from '../services/api';
import { localBlogPosts } from '../data/blogPosts';
import BlogCover from '../components/common/BlogCover';
import { Clock, ArrowUpRight, Search } from 'lucide-react';

const starterBlogPosts = localBlogPosts;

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
    { id: 'Retail POS', labelEn: 'Retail POS', labelAr: 'نقاط البيع' }
  ];

  const filteredBlogs = blogs.filter((b) => {
    const matchesCat = activeCategory === 'All' || b.category === activeCategory;
    const titleMatch = (b.title + ' ' + (b.titleAr || '') + ' ' + b.excerpt).toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && titleMatch;
  });

  return (
    <div className="pt-28 pb-24 sm:pt-32 bg-white dark:bg-navy-900 transition-colors">
      <div className="container-site">
        {/* Header */}
        <div className="max-w-3xl mb-12 text-start">
          <p className="eyebrow">{language === 'ar' ? 'المقالات والأبحاث التقنية' : 'Blog'}</p>

          <h1 className="mt-4 text-display-sm sm:text-display text-slate-950 dark:text-white">
            {language === 'ar' ? 'أحدث الرؤى حول الذكاء الاصطناعي والتحول الرقمي' : 'Notes on web development and AI automation'}
          </h1>

          <p className="section-lead">
            {language === 'ar'
              ? 'مقالات هندسية متخصصة ومحدثة باستمرار لمساعدة قادة الأعمال على الاستفادة من أحدث تقنيات الويب والأتمتة.'
              : 'Practical articles on building websites, adding AI automation, and keeping systems fast and maintainable.'}
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2" role="tablist" aria-label={language === 'ar' ? 'تصفية المقالات' : 'Filter articles'}>
            {categories.map((cat) => {
              const label = language === 'ar' ? cat.labelAr : cat.labelEn;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  role="tab"
                  aria-selected={isActive}
                  className={`-mb-[17px] border-b-2 pb-4 text-sm transition-colors ${
                    isActive
                      ? 'border-brand-600 font-bold text-slate-950 dark:border-brand-400 dark:text-white'
                      : 'border-transparent font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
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
                  className="card card-hover overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    {/* Cover Image */}
                    <Link to={`/blog/${post.slug}`} className="block aspect-[16/9]" aria-label={title} tabIndex={-1}>
                      <BlogCover post={post} />
                    </Link>

                    {/* Content */}
                    <div className="p-6 sm:p-7 space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">{category}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{post.readTime || '5 min read'}</span>
                        </span>
                        <span>•</span>
                        <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>

                      <h2 className="text-xl font-bold text-slate-950 dark:text-white tracking-tight leading-snug">
                        <Link to={`/blog/${post.slug}`} className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
                          {title}
                        </Link>
                      </h2>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal line-clamp-3">
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-0">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="link-arrow"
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
        <div className="relative rounded-xl bg-ink-950 dark:bg-navy-950 p-8 sm:p-12 text-white border border-slate-800 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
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
