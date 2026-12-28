import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Bot, Send, Sparkles, X } from 'lucide-react';

const WHATSAPP = 'https://wa.me/966511269264';

function answerFor(raw, ar) {
  const q = raw.toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));

  if (has('pos', 'point of sale', 'supermarket', 'shop', 'store', 'billing', 'zatca', 'নকতা', 'দোকান', 'পস', 'نقاط البيع', 'متجر')) {
    return {
      text: ar
        ? 'نظام FIAUS POS يعمل فعلياً في سوبرماركت بفرعين: فوترة بالباركود، بيع دون اتصال، ورمز ZATCA. افتح صفحة النظام للتفاصيل أو اطلب عرضاً لمتجرك.'
        : 'Our FIAUS POS runs live in a two-branch supermarket: barcode billing, offline sales and ZATCA QR. Open the POS page for details or request a demo for your store.',
      link: { to: '/pos', label: ar ? 'صفحة نظام POS' : 'Open POS page' },
    };
  }
  if (has('travel', 'flight', 'hotel', 'trip', 'tour', 'visa', 'ভ্রমণ', 'ট্রাভেল', 'سفر', 'طيران', 'فندق')) {
    return {
      text: ar
        ? 'وكالة فياوس للسفر ترتب رحلتك بالكامل: طيران، فنادق، تنقلات وتجارب. أخبرنا بوجهتك ومواعيدك وميزانيتك ونرسل خيارات واضحة.'
        : 'FIAUS Travel Agency arranges your whole trip: flights, hotels, transport and experiences. Tell us destination, dates and budget and we send clear options.',
      link: { to: '/travel', label: ar ? 'صفحة السفر' : 'Open travel page' },
    };
  }
  if (has('book', 'publication', 'novel', 'ojonma', 'অজন্মা', 'বই', 'কিতাব', 'كتاب', 'رواية')) {
    return {
      text: ar
        ? 'منشورات فياوس تنشر الكتب على موقعنا. رواية «অজন্মা জীবনের ময়নাতদন্ত» (الجزء الثاني، 124 صفحة) متاحة للقراءة والتحميل مجاناً.'
        : 'FIAUS Publication publishes books on this site. The novel “অজন্মা জীবনের ময়নাতদন্ত” (second volume, 124 pages) is free to read and download.',
      link: { to: '/publications', label: ar ? 'صفحة المنشورات' : 'Open publications' },
    };
  }
  if (has('price', 'cost', 'quote', 'budget', 'দাম', 'খরচ', 'سعر', 'تكلفة')) {
    return {
      text: ar
        ? 'السعر يعتمد على حجم المشروع. أخبرنا بما تحتاجه (موقع، تطبيق، نظام POS أو رحلة) ونرد بعرض واضح قبل أي التزام. أسرع طريقة: واتساب.'
        : 'Pricing depends on project size. Tell us what you need (website, app, POS or trip) and we reply with a clear quote before any commitment. Fastest way: WhatsApp.',
      link: { href: WHATSAPP, label: 'WhatsApp' },
    };
  }
  if (has('website', 'web', 'app', 'mobile', 'ecommerce', 'e-commerce', 'ওয়েবসাইট', 'অ্যাপ', 'موقع', 'تطبيق')) {
    return {
      text: ar
        ? 'نبني مواقع شركات ومتاجر إلكترونية وتطبيقات ويب وجوال — عربي/إنجليزي، سريعة، وبتصميم مخصص. شاهد أعمالنا أو اطلب عرض سعر.'
        : 'We build company websites, e-commerce, web apps and mobile apps — Arabic/English, fast, custom-designed. See our work or request a quote.',
      link: { to: '/services', label: ar ? 'الخدمات' : 'View services' },
    };
  }
  if (has('contact', 'whatsapp', 'phone', 'email', 'যোগাযোগ', 'تواصل', 'واتساب')) {
    return {
      text: ar
        ? 'أسرع تواصل عبر واتساب، أو من صفحة التواصل. نرد عادة في نفس اليوم.'
        : 'Fastest contact is WhatsApp, or use the contact page. We usually reply the same day.',
      link: { href: WHATSAPP, label: 'WhatsApp' },
    };
  }
  if (has('time', 'long', 'duration', 'deadline', 'সময়', 'কতদিন', 'مدة', 'وقت')) {
    return {
      text: ar
        ? 'المدة تعتمد على الحجم: موقع تعريفي أيام إلى أسبوعين، وتطبيق أو نظام أكبر يحتاج خطة مرحلية. نعطيك جدولاً واضحاً مع عرض السعر.'
        : 'Timeline depends on size: a company website takes days to two weeks; a bigger app or system gets a phased plan. You get a clear schedule with the quote.',
      link: { to: '/process', label: ar ? 'طريقة عملنا' : 'Our process' },
    };
  }
  if (has('hello', 'hi', 'salam', 'আসসালামু', 'হ্যালো', 'مرحبا', 'سلام')) {
    return {
      text: ar
        ? 'أهلاً بك في فياوس تك! أستطيع مساعدتك في المواقع والتطبيقات، نظام POS، السفر، أو كتبنا. ما الذي تبحث عنه؟'
        : 'Welcome to FIAUS Tech! I can help with websites & apps, the POS system, travel, or our books. What are you looking for?',
    };
  }
  return {
    text: ar
      ? 'سؤال جيد! أستطيع الإجابة عن خدماتنا: تطوير المواقع والتطبيقات، نظام POS، وكالة السفر، والمنشورات. ولأي شيء آخر، راسلنا على واتساب وسيرد عليك إنسان.'
      : 'Good question! I can answer about our services: website & app development, POS system, travel agency, and publications. For anything else, message us on WhatsApp and a human will reply.',
    link: { href: WHATSAPP, label: 'WhatsApp' },
  };
}

export default function AiAssistant() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          from: 'bot',
          text: ar
            ? 'أهلاً! أنا مساعد فياوس الذكي. اسألني عن المواقع والتطبيقات، نظام POS، السفر أو كتبنا.'
            : 'Hi! I’m the FIAUS AI assistant. Ask me about websites & apps, our POS system, travel, or our books.',
        },
      ]);
    }
  }, [open, ar, messages.length]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const send = (text) => {
    const value = (text ?? input).trim();
    if (!value) return;
    const reply = answerFor(value, ar);
    setMessages((m) => [...m, { from: 'user', text: value }, { from: 'bot', ...reply }]);
    setInput('');
  };

  const quick = ar
    ? ['أحتاج موقعاً', 'نظام POS لمتجري', 'خطط رحلتي', 'كم السعر؟']
    : ['I need a website', 'POS for my store', 'Plan my trip', 'How much does it cost?'];

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={ar ? 'مساعد فياوس الذكي' : 'FIAUS AI assistant'}
        className="fixed bottom-24 right-4 sm:right-6 z-[60] flex items-center gap-2 pl-3.5 pr-4 py-3 rounded-full text-white font-semibold text-sm shadow-xl shadow-brand-600/30 bg-gradient-to-r from-brand-600 via-violet-600 to-cyan-500 hover:scale-[1.03] active:scale-95 transition-transform"
      >
        {open ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        <span className="hidden sm:inline">{ar ? 'مساعد ذكي' : 'AI Assistant'}</span>
        {!open && <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white dark:border-navy-900" />}
      </button>

      {open && (
        <div className="fixed bottom-40 right-4 sm:right-6 z-[60] w-[calc(100vw-2rem)] max-w-sm rounded-3xl overflow-hidden bg-white dark:bg-navy-850 border border-slate-200 dark:border-slate-700/60 shadow-[0_30px_70px_rgba(6,8,24,0.35)] flex flex-col">
          <div className="px-5 py-4 text-white bg-gradient-to-r from-brand-700 via-violet-600 to-cyan-500">
            <p className="flex items-center gap-2 font-bold">
              <Sparkles className="w-4 h-4" /> {ar ? 'مساعد فياوس الذكي' : 'FIAUS AI Assistant'}
            </p>
            <p className="text-xs text-white/85 mt-0.5">
              {ar ? 'يرد فوراً — وإنسان على واتساب عند الحاجة' : 'Instant answers — a human on WhatsApp when you need one'}
            </p>
          </div>

          <div ref={scrollRef} className="h-72 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50 dark:bg-navy-900/60">
            {messages.map((m, i) => (
              <div key={i} className={m.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={
                    m.from === 'user'
                      ? 'max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm text-white bg-gradient-to-r from-brand-600 to-violet-600'
                      : 'max-w-[85%] rounded-2xl rounded-bl-md px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-navy-800 border border-slate-200 dark:border-slate-700/60 shadow-sm'
                  }
                >
                  <p className="leading-relaxed">{m.text}</p>
                  {m.link &&
                    (m.link.href ? (
                      <a href={m.link.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-700 dark:text-brand-300 underline underline-offset-2">
                        {m.link.label}
                      </a>
                    ) : (
                      <Link to={m.link.to} onClick={() => setOpen(false)} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-700 dark:text-brand-300 underline underline-offset-2">
                        {m.link.label}
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 pt-3 pb-2 flex flex-wrap gap-2 bg-white dark:bg-navy-850">
            {quick.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="p-3 flex items-center gap-2 bg-white dark:bg-navy-850 border-t border-slate-100 dark:border-slate-800"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ar ? 'اكتب سؤالك...' : 'Ask anything...'}
              className="flex-1 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
            <button
              type="submit"
              aria-label={ar ? 'إرسال' : 'Send'}
              className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-r from-brand-600 to-violet-600 hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
