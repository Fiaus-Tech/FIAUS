import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Cpu, Bot, MessageSquare, ArrowUpRight, Database, LineChart, FileCheck, Workflow } from 'lucide-react';

export default function AISolutionsPage({ onOpenStartProject }) {
  const { t, isRTL, language } = useLanguage();

  const offerings = [
    {
      icon: Bot,
      title: language === 'ar' ? 'وكلاء ومساعدو الذكاء الاصطناعي' : 'AI agents and assistants',
      desc: language === 'ar'
        ? 'وكلاء أذكياء مدربون على بيانات ومعرفة شركتك لأداء المهام المعقدة، الرد على الاستفسارات، وتوجيه العمليات آلياً.'
        : 'Assistants trained on your company documents and procedures, to answer questions, prepare drafts, and route requests to the right person.'
    },
    {
      icon: Workflow,
      title: language === 'ar' ? 'أتمتة العمليات والمهام (BPA)' : 'Business Process Automation (BPA)',
      desc: language === 'ar'
        ? 'تحويل الإجراءات اليدوية المتكررة إلى مسارات عمل مؤتمتة بين أنظمة CRM، البرامج المحاسبية، وبوابات الدفع.'
        : 'Automate repetitive back-office workflows, CRM record synchronization, invoicing triggers, and multi-platform data pipelines.'
    },
    {
      icon: MessageSquare,
      title: language === 'ar' ? 'أتمتة وروبوتات واتساب السحابية' : 'WhatsApp Cloud API & AI Chatbots',
      desc: language === 'ar'
        ? 'روبوتات محادثة تفاعلية على مدار الساعة عبر واجهة Meta الرسمية لتأهيل العملاء المحتملين والدعم الفوري.'
        : 'Official Meta WhatsApp Cloud API setup for round-the-clock replies, customer onboarding, and broadcast updates.'
    },
    {
      icon: Database,
      title: language === 'ar' ? 'البحث الذكي وقواعد المعرفة (RAG)' : 'Document search and knowledge bases (RAG)',
      desc: language === 'ar'
        ? 'بناء محركات استرجاع معرفي ذكية تتيح للفرق البحث واستخراج المعلومات الدقيقة من مئات المستندات في ثوانٍ.'
        : 'Search across contracts, manuals, and records in plain language, with answers drawn from your own documents.'
    },
    {
      icon: FileCheck,
      title: language === 'ar' ? 'معالجة واستخراج بيانات المستندات' : 'Intelligent Document Processing',
      desc: language === 'ar'
        ? 'قراءة وتحليل العقود، الفواتير، ونماذج الطلبات آلياً باستخدام نماذج الرؤية الحاسوبية ومعالجة اللغة الطبيعية.'
        : 'Automated extraction, classification, and validation of invoices, receipts, contracts, and application forms directly into databases.'
    },
    {
      icon: LineChart,
      title: language === 'ar' ? 'تحليلات الأعمال والذكاء التنبؤي' : 'Reporting and forecasting',
      desc: language === 'ar'
        ? 'ربط البيانات التشغيلية بنماذج تحليلية متقدمة لاكتشاف الفرص، توقع اتجاهات الطلب، وتحسين اتخاذ القرارات.'
        : 'Connect sales, support, and operations data to regular reports and simple forecasts your team can act on.'
    }
  ];

  const useCases = [
    {
      sector: language === 'ar' ? 'تأهيل العملاء وإدارة المبيعات' : 'Lead Qualification & Inbound Sales',
      desc: language === 'ar'
        ? 'الرد الفوري على استفسارات العملاء على واتساب والبريد، جمع متطلبات المشروع، وتعيين الصفقات للمسؤولين آلياً.'
        : 'Instant multi-channel response on WhatsApp and web forms, collecting technical requirements and routing qualified deals directly to sales CRM.'
    },
    {
      sector: language === 'ar' ? 'خدمة العملاء والدعم الفني 24/7' : '24/7 Customer Support & Triage',
      desc: language === 'ar'
        ? 'حل الأسئلة الشائعة فوراً وتصعيد الحالات المعقدة للمهندسين مع ملخص دقيق للمشكلة وسجل المحادثة.'
        : 'Resolve tier-1 support inquiries instantly and escalate critical tickets with conversation context summaries to human specialists.'
    },
    {
      sector: language === 'ar' ? 'مزامنة الأنظمة المتعددة والـ ERP' : 'ERP, CRM & Communications Sync',
      desc: language === 'ar'
        ? 'ربط قواعد البيانات، منصات التجارة، والأنظمة الداخلية بمسارات Webhooks سريعة بدون إدخال يدوي مكرر.'
        : 'Eliminate duplicate manual entry by synchronizing storefront orders, inventory logs, and accounting entries in real time.'
    },
    {
      sector: language === 'ar' ? 'أتمتة المستندات والتقارير الدورية' : 'Automated Reporting & Documents',
      desc: language === 'ar'
        ? 'توليد التقارير الإدارية، إعداد العروض الفنية، وتحليل الأداء التشغيلي بصورة دورية ومجدولة.'
        : 'Scheduled generation of operational KPIs, client summary proposals, and executive data digests delivered straight to team inboxes.'
    }
  ];

  const frameworkSteps = [
    {
      step: '01',
      title: language === 'ar' ? 'الاستكشاف وتحديد عنق الزجاجة' : 'Workflow Audit & Discovery',
      desc: language === 'ar'
        ? 'نحلل مسارات العمل اليدوية في مؤسستك ونحدد العمليات الأكثر استنزافاً للوقت والتكاليف لتوجيه الأتمتة نحو أعلى عائد.'
        : 'We analyze your internal workflows, identifying high-friction manual bottlenecks where AI automation yields immediate efficiency gains.'
    },
    {
      step: '02',
      title: language === 'ar' ? 'التصميم المعماري واختيار النماذج' : 'Architecture & Model Selection',
      desc: language === 'ar'
        ? 'نصمم بنية آمنة تدمج النماذج المناسبة (LLMs, Vector DBs, Cloud APIs) مع مراعاة سرية البيانات وسرعة المعالجة.'
        : 'We design a dependable setup combining suitable models, vector storage, and secure APIs, with your data kept private.'
    },
    {
      step: '03',
      title: language === 'ar' ? 'التطوير وربط الأنظمة عبر APIs' : 'Pipeline Engineering & Integration',
      desc: language === 'ar'
        ? 'بناء مسارات الـ Webhooks، وكلاء الذكاء الاصطناعي، وربطها بأنظمتكم الحالية (CRM, Database, WhatsApp) بدون توقف للخدمة.'
        : 'We construct end-to-end webhook pipelines, conversational agents, and data transformers connected directly to your live systems.'
    },
    {
      step: '04',
      title: language === 'ar' ? 'الاختبار الصارم والإطلاق السحابي' : 'Validation, Deployment & Scaling',
      desc: language === 'ar'
        ? 'إجراء اختبارات دقيقة لضمان عدم وجود أخطاء في الردود أو مزامنة البيانات، مع مراقبة الأداء وتحديث النماذج باستمرار.'
        : 'Testing against agreed sample cases before launch, then careful deployment with monitoring in place.'
    }
  ];

  return (
    <div className="pt-28 pb-24 bg-white dark:bg-navy-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dedicated Hero Section */}
        <div className="max-w-4xl mb-14 space-y-6 text-start">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
            <Cpu className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'حلول الذكاء الاصطناعي والأتمتة' : 'AI & AUTOMATION'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 dark:text-white tracking-tight leading-tight">
            {language === 'ar'
              ? 'تحويل العمليات اليدوية إلى منظومات ذاتية التشغيل والنمو'
              : 'AI agents and workflow automation, built around your systems'}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {language === 'ar'
              ? 'نساعد الشركات الرائدة في المملكة العربية السعودية ودولياً على خفض التكاليف التشغيلية ومضاعفة الإنتاجية عبر وكلاء ذكاء اصطناعي مخصصين، أتمتة مسارات العمل، والتكامل السحابي الشامل.'
              : 'We build AI assistants, document search (RAG), and automation pipelines that connect to the tools your team already uses — so routine work takes less time and fewer manual steps.'}
          </p>


          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenStartProject}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900 shadow-sm hover:shadow-md transition"
            >
              <span>{t('hero.ctaPrimary')}</span>
              <ArrowUpRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </button>

            <a
              href="https://wa.me/966511269264"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-800 border border-slate-200 dark:border-slate-700 rounded-lg transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              <span>{language === 'ar' ? 'استشارة واتساب مباشرة' : 'Ask on WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Section 1: Core AI & Automation Solutions */}
        <div className="mb-20">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs uppercase tracking-wider font-bold text-brand-600 dark:text-brand-400">
              {language === 'ar' ? 'قدراتنا في الذكاء الاصطناعي' : 'What we build'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
              {language === 'ar' ? 'حلول مصممة خصيصاً لاحتياجات أعمالك' : 'Built to fit your existing systems'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {language === 'ar'
                ? 'لا نعتمد على الأدوات العامة، بل نبني حلولاً مخصصة تندمج مباشرة مع بنيتكم التحتية وقواعد بياناتكم.'
                : 'We do not resell generic tools. Each system is connected to your data, your channels, and your approval steps.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offerings.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md dark:hover:shadow-md hover:border-brand-300 dark:hover:border-brand-700 transition duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Real Automation Use Cases */}
        <div className="mb-20 rounded-2xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 p-8 sm:p-14">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs uppercase tracking-wider font-bold text-brand-600 dark:text-brand-400">
              {language === 'ar' ? 'حالات الاستخدام الواقعية' : 'Practical Automation Use Cases'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
              {language === 'ar' ? 'كيف ترفع الأتمتة كفاءة قطاعات الأعمال؟' : 'Where automation pays off first'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((uc, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-3 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 flex items-center justify-center font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {uc.sector}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {uc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Engineering Approach / Framework */}
        <div className="mb-20">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs uppercase tracking-wider font-bold text-brand-600 dark:text-brand-400">
              {language === 'ar' ? 'منهجية تنفيذ مشاريع الذكاء الاصطناعي' : 'How we deliver'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
              {language === 'ar' ? 'من التحليل وحتى الإطلاق والمراقبة المستمرة' : 'From audit to launch'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {frameworkSteps.map((fs, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm"
              >
                <span className="text-3xl font-bold font-mono text-brand-600 dark:text-brand-400">
                  {fs.step}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {fs.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {fs.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: High-Contrast CTA */}
        <div className="relative rounded-2xl bg-slate-900 dark:bg-navy-950 p-8 sm:p-14 text-white border border-brand-800/60 shadow-sm overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-start z-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
              <span>{language === 'ar' ? 'ابدأ التحول الذكي' : 'Next step'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
              {language === 'ar'
                ? 'جاهز لأتمتة عمليات مؤسستك بأحدث حلول الذكاء الاصطناعي؟'
                : 'Have a manual process you want to automate?'}
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              {language === 'ar'
                ? 'تواصل مع فريقنا التقني لمناقشة أهدافك وبناء المخطط التقني للأتمتة المخصصة.'
                : 'Tell us how the work runs today. We will map what can be automated, what it connects to, and what it will cost to build.'}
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

            <a
              href="https://wa.me/966511269264"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>{language === 'ar' ? 'محادثة واتساب سريعة' : 'WhatsApp us'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

