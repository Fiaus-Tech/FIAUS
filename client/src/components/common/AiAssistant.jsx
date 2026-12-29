import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Bot, Maximize2, Send, X } from 'lucide-react';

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
  if (has('cargo', 'ship', 'parcel', 'কার্গো', 'মাল', 'شحن', 'بضائع')) {
    return {
      text: ar
        ? 'خدمة الشحن لدينا تنقل بضائعك من السعودية إلى بنغلاديش ودول أخرى. أخبرنا بالوجهة والوزن ونوع البضاعة على واتساب ‎+966511269264‎ ونعطيك السعر. التسليم في Jharna Super Market.'
        : 'Our cargo service ships from Saudi Arabia to Bangladesh and many other countries. Send destination, weight and item type on WhatsApp +966511269264 for a quote. Drop-off at Jharna Super Market.',
      link: { to: '/travel', label: ar ? 'صفحة السفر والشحن' : 'Cargo on travel page' },
    };
  }
  if (has('ticket', 'flight', 'fly', 'biman', 'wego', 'টিকেট', 'বিমান', 'تذكرة', 'طيران')) {
    return {
      text: ar
        ? 'نحجز تذاكر الطيران حول العالم — بنغلاديش والهند وباكستان والفلبين وغيرها. ابحث عن رحلتك في صفحة السفر، أو أرسل المسار والتاريخ على واتساب ‎+966511269264‎ وسنؤكد الحجز.'
        : 'We book air tickets worldwide — Bangladesh, India, Pakistan, Philippines and more. Search flights on the travel page, or send route and date on WhatsApp +966511269264 and we confirm your booking.',
      link: { to: '/travel', label: ar ? 'ابحث عن رحلة' : 'Search flights' },
    };
  }
  if (has('travel', 'hotel', 'trip', 'tour', 'visa', 'umrah', 'ভ্রমণ', 'ট্রাভেল', 'উমরাহ', 'سفر', 'فندق', 'عمرة')) {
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
        ? 'منشورات فياوس تنشر الكتب على موقعنا. رواية «অজন্মা জীবনের ময়নাতদন্ত» بجزأيها الأول والثاني متاحة للقراءة والتحميل مجاناً.'
        : 'FIAUS Publication publishes books on this site. Fahad’s novel “অজন্মা জীবনের ময়নাতদন্ত”, in two volumes, is free to read and download.',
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

const STORE_KEY = 'fiaus-ai-chat';

export default function AiAssistant() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [slow, setSlow] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]');
      return Array.isArray(saved) ? saved.slice(-30) : [];
    } catch { return []; }
  });
  const scrollRef = useRef(null);

  useEffect(() => {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-30))); } catch { /* private mode */ }
  }, [messages]);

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

  const send = async (text) => {
    const value = (text ?? input).trim();
    if (!value || typing) return;
    const history = [...messages, { from: 'user', text: value }];
    setMessages(history);
    setInput('');
    setTyping(true);
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 8000);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 65000);
    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          page: location.pathname,
          messages: history.slice(-8).map((m) => ({ role: m.from === 'user' ? 'user' : 'model', text: m.text })),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.text) {
        setMessages((m) => [...m, { from: 'bot', text: data.text }]);
        return;
      }
      throw new Error('fallback');
    } catch {
      // No AI key yet, or AI unreachable: built-in knowledge answers instead.
      setMessages((m) => [...m, { from: 'bot', ...answerFor(value, ar) }]);
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(timeout);
      setTyping(false);
      setSlow(false);
    }
  };

  const path = location.pathname;
  const quick = ar
    ? path.startsWith('/travel')
      ? ['أحتاج تذكرة طيران', 'أسعار الشحن', 'رحلة عمرة', 'تأشيرة زيارة']
      : path.startsWith('/pos')
        ? ['هل يعمل دون اتصال؟', 'رمز ZATCA', 'أطلب عرضاً تجريبياً', 'كم السعر؟']
        : path.startsWith('/publications')
          ? ['عن الرواية', 'الجزء الأول', 'تحميل الكتاب', 'من الكاتب؟']
          : ['أحتاج موقعاً', 'نظام POS لمتجري', 'تذاكر وشحن', 'كم السعر؟']
    : path.startsWith('/travel')
      ? ['I need a flight ticket', 'Cargo rates', 'Umrah package', 'Visit visa help']
      : path.startsWith('/pos')
        ? ['Does it work offline?', 'ZATCA QR receipts', 'Book a demo', 'How much does it cost?']
        : path.startsWith('/publications')
          ? ['About the novel', 'First volume', 'Download the book', 'Who is the author?']
          : ['I need a website', 'POS for my store', 'Tickets & cargo', 'How much does it cost?'];

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={ar ? 'مساعد فياوس' : 'FIAUS assistant'}
        aria-expanded={open}
        className="fixed bottom-24 right-4 z-[60] flex items-center gap-2 rounded-full bg-ink-950 py-3 pe-4 ps-3.5 text-sm font-semibold text-white shadow-panel transition-colors hover:bg-brand-700 dark:border dark:border-slate-700 sm:right-6"
      >
        {open ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        <span className="hidden sm:inline">{ar ? 'المساعد' : 'Assistant'}</span>
        {!open && <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white dark:border-navy-900" />}
      </button>

      {open && (
        <div role="dialog" aria-label={ar ? 'مساعد فياوس' : 'FIAUS assistant'}
          className="fixed bottom-40 right-4 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-panel dark:border-slate-700 dark:bg-navy-850 sm:right-6">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-navy-900">
            <p className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
              <Bot className="h-4 w-4 text-brand-700 dark:text-brand-300" aria-hidden="true" /> {ar ? 'مساعد فياوس' : 'FIAUS Assistant'}
              <Link to="/ai" onClick={() => setOpen(false)}
                className="ms-auto inline-flex items-center gap-1 text-xs font-bold text-brand-700 dark:text-brand-300 underline underline-offset-2">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /> {ar ? 'صفحة كاملة' : 'Full page'}
              </Link>
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {ar ? 'يرد فوراً — وإنسان على واتساب عند الحاجة' : 'Instant answers — a human on WhatsApp when you need one'}
            </p>
          </div>

          <div ref={scrollRef} className="h-72 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4 dark:bg-navy-900">
            {messages.map((m, i) => (
              <div key={i} className={m.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={
                    m.from === 'user'
                      ? 'max-w-[85%] rounded-xl rounded-br-md bg-brand-600 px-4 py-2.5 text-sm text-white'
                      : 'max-w-[85%] rounded-xl rounded-bl-md border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-card dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100'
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

          {typing && (
            <div className="flex justify-start bg-slate-50 px-4 pb-3 dark:bg-navy-900" aria-live="polite">
              <div className="flex items-center gap-2.5 rounded-xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-navy-800">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {slow
                    ? (ar ? 'ما زلت أفكر… لحظات' : 'Still thinking… one moment')
                    : (ar ? 'يكتب…' : 'Typing…')}
                </span>
              </div>
            </div>
          )}

          <div className="px-4 pt-3 pb-2 flex flex-wrap gap-2 bg-white dark:bg-navy-850">
            {quick.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-600 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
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
              className="field-input min-w-0 flex-1"
            />
            <button
              type="submit"
              disabled={typing}
              aria-label={ar ? 'إرسال' : 'Send'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white transition-colors hover:bg-brand-700"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
