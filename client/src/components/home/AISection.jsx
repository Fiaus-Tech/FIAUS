import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  ArrowUpRight,
  Bot,
  Database,
  MessageCircle,
  MessageSquare,
  Network,
  ShieldCheck,
  Zap,
} from 'lucide-react';

// AI & automation, described plainly: what it does, what it connects to.
export default function AISection({ onOpenStartProject }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';

  const pillars = [
    {
      icon: Bot,
      title: ar ? 'مساعدون أذكياء لعملك' : 'AI assistants for your business',
      body: ar
        ? 'مساعد يجيب عملاءك وفريقك من مستنداتك وبياناتك أنت — لا إجابات عامة من الإنترنت.'
        : 'An assistant that answers your customers and team from your own documents and data — not generic answers from the internet.',
      footIcon: Database,
      foot: ar ? 'بحث في مستنداتك (RAG)' : 'Search over your documents (RAG)',
    },
    {
      icon: Zap,
      title: ar ? 'أتمتة العمل المتكرر' : 'Automate repetitive work',
      body: ar
        ? 'نربط أنظمتك ببعضها: العملاء الجدد يصلون إلى CRM، والمستندات تُعالج، والتقارير تُرسل — دون إدخال يدوي.'
        : 'We connect your systems: new leads land in your CRM, documents get processed, reports get sent — without manual entry.',
      footIcon: Network,
      foot: ar ? 'مزامنة CRM و Webhooks' : 'CRM & webhook sync',
    },
    {
      icon: MessageSquare,
      title: ar ? 'واتساب للأعمال' : 'WhatsApp for business',
      body: ar
        ? 'ردود آلية على الأسئلة الشائعة وحملات للعملاء عبر واجهة واتساب الرسمية، مع تحويل لموظف عند الحاجة.'
        : 'Automated replies to common questions and customer campaigns through the official WhatsApp API, with handover to a person when needed.',
      footIcon: ShieldCheck,
      foot: ar ? 'واجهة Meta الرسمية لواتساب' : 'Official Meta WhatsApp Cloud API',
    },
  ];

  return (
    <section
      id="ai-solutions"
      className="section-y border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-navy-900"
    >
      <div className="container-site">
        <p className="eyebrow">{ar ? 'الذكاء الاصطناعي والأتمتة' : 'AI & automation'}</p>
        <h2 className="section-title">
          {ar ? 'وقت أقل في المهام المتكررة' : 'Less time on repetitive work'}
        </h2>
        <p className="section-lead">
          {ar
            ? 'نضيف الذكاء الاصطناعي حيث يوفر وقتاً حقيقياً — الرد على العملاء، معالجة المستندات، وربط أنظمتك — لا لمجرد الاسم.'
            : 'We add AI where it saves real time — answering customers, processing documents, connecting your systems — not for the label.'}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, body, footIcon: FootIcon, foot }) => (
            <article key={title} className="card card-hover flex flex-col p-7">
              <span className="icon-tile">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-h3 text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {body}
              </p>
              <p className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <FootIcon className="h-4 w-4 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                {foot}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 rounded-xl bg-ink-950 px-6 py-10 text-white dark:border dark:border-slate-800 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-extrabold tracking-tight">
              {ar
                ? 'ما المهمة المتكررة التي تستهلك وقت فريقك؟'
                : 'Which repetitive task eats your team’s time?'}
            </h3>
            <p className="mt-2.5 leading-relaxed text-slate-300">
              {ar
                ? 'صفها لنا، وسنقول لك بصراحة إن كانت الأتمتة ستوفر عليك فعلاً — وكيف.'
                : 'Describe it to us, and we will tell you honestly whether automation would actually save you time — and how.'}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onOpenStartProject} className="btn-white">
              {ar ? 'ابدأ مشروعك' : 'Start a project'}
              <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
            </button>
            <a
              href="https://wa.me/966511269264"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              {ar ? 'محادثة واتساب' : 'Chat on WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
