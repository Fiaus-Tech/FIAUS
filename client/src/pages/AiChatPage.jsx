import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp, BookOpen, Check, Code2, Copy, Mic, MicOff, MonitorSmartphone,
  Plane, Sparkles, Trash2,
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useLanguage } from '../context/LanguageContext';
import './ai-chat.css';

const WHATSAPP = 'https://wa.me/966511269264';
// Same key/format as the floating AiAssistant, so a conversation started
// there continues here (and vice versa).
const STORE_KEY = 'fiaus-ai-chat';
const MAX_HISTORY = 50;

const SECTORS = [
  {
    id: 'dev', icon: Code2, accent: '#4338ca', to: '/services',
    label: { en: 'Development quote', ar: 'عرض سعر تطوير' },
    sub: { en: 'Websites & apps', ar: 'مواقع وتطبيقات' },
    chips: {
      en: ['I need a website for my company — what do you need from me for a quote?',
        'How much does an e-commerce store cost?',
        'Can you build a mobile app in Arabic and English?',
        'How long does a company website take?'],
      ar: ['أحتاج موقعاً لشركتي — ما الذي تحتاجونه مني لعرض السعر؟',
        'كم تكلفة متجر إلكتروني؟',
        'هل تبنون تطبيق جوال بالعربية والإنجليزية؟',
        'كم تستغرق مدة بناء موقع شركة؟'],
    },
  },
  {
    id: 'pos', icon: MonitorSmartphone, accent: '#047857', to: '/pos',
    label: { en: 'POS demo', ar: 'عرض نظام POS' },
    sub: { en: 'For supermarkets & stores', ar: 'للسوبرماركت والمتاجر' },
    chips: {
      en: ['Book a POS demo for my store',
        'Does the POS work offline?',
        'How do ZATCA QR receipts work?',
        'Can staff search products in Arabic and English?'],
      ar: ['أطلب عرضاً تجريبياً لنظام POS لمتجري',
        'هل يعمل نظام POS دون اتصال؟',
        'كيف تعمل فواتير رمز ZATCA؟',
        'هل يستطيع الموظفون البحث عن المنتجات بالعربية والإنجليزية؟'],
    },
  },
  {
    id: 'travel', icon: Plane, accent: '#0369a1', to: '/travel',
    label: { en: 'Travel ticket / cargo', ar: 'تذاكر سفر / شحن' },
    sub: { en: 'Flights, cargo, trips', ar: 'طيران وشحن ورحلات' },
    chips: {
      en: ['I need a flight ticket — what details do you need?',
        'Cargo rates from Saudi Arabia to Bangladesh',
        'Umrah package options',
        'Visit visa help'],
      ar: ['أحتاج تذكرة طيران — ما التفاصيل المطلوبة؟',
        'أسعار الشحن من السعودية إلى بنغلاديش',
        'خيارات رحلات العمرة',
        'مساعدة في تأشيرة الزيارة'],
    },
  },
  {
    id: 'pub', icon: BookOpen, accent: '#a8843f', to: '/publications',
    label: { en: 'Publications books', ar: 'كتب المنشورات' },
    sub: { en: 'Read & download free', ar: 'قراءة وتحميل مجاناً' },
    chips: {
      en: ['Tell me about the novel অজন্মা জীবনের ময়নাতদন্ত',
        'Where can I read the first volume?',
        'How do I download the book?',
        'Who is the author?'],
      ar: ['حدثني عن رواية «অজন্মা জীবনের ময়নাতদন্ত»',
        'أين أقرأ الجزء الأول؟',
        'كيف أحمّل الكتاب؟',
        'من هو الكاتب؟'],
    },
  },
];

function loadHistory() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]');
    return Array.isArray(saved)
      ? saved.filter((m) => m && typeof m.text === 'string').slice(-MAX_HISTORY)
      : [];
  } catch { return []; }
}

/* Tiny safe renderer: **bold**, `code`, "- " bullets, line breaks.
   No HTML injection — everything stays React text nodes. */
function renderRich(text) {
  const inline = (line, key) => line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={`${key}-${i}`}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={`${key}-${i}`}>{part.slice(1, -1)}</code>;
    return part;
  });
  return text.split('\n').map((line, i) => {
    const bullet = line.match(/^\s*[-•]\s+(.*)$/);
    if (bullet) return <span key={i} className="ai-bullet">{inline(bullet[1], i)}</span>;
    if (!line.trim()) return <span key={i} className="ai-gap" aria-hidden="true" />;
    return <span key={i} className="ai-line">{inline(line, i)}</span>;
  });
}

export default function AiChatPage() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [messages, setMessages] = useState(loadHistory);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [slow, setSlow] = useState(false);
  const [sector, setSector] = useState(null);
  const [stream, setStream] = useState(null); // { index, shown } typewriter reveal
  const [copied, setCopied] = useState(-1);
  const [listening, setListening] = useState(false);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamTimer = useRef(null);

  const speechSupported = useMemo(
    () => typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    [],
  );

  useEffect(() => {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-MAX_HISTORY))); } catch { /* private mode */ }
  }, [messages]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: stream ? 'auto' : 'smooth' });
  }, [messages, typing, stream]);

  useEffect(() => () => {
    clearInterval(streamTimer.current);
    recognitionRef.current?.abort?.();
  }, []);

  // Streaming-feel reveal of a finished answer (full text is stored at once,
  // so copy/persistence never see a partial message).
  const reveal = useCallback((index, fullText) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || fullText.length < 40) return;
    clearInterval(streamTimer.current);
    let shown = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 90));
    setStream({ index, shown: 0 });
    streamTimer.current = setInterval(() => {
      shown += step;
      if (shown >= fullText.length) {
        clearInterval(streamTimer.current);
        setStream(null);
      } else {
        setStream({ index, shown });
      }
    }, 16);
  }, []);

  const send = useCallback(async (raw) => {
    const value = (raw ?? input).trim();
    if (!value || typing) return;
    clearInterval(streamTimer.current);
    setStream(null);
    const history = [...messages, { from: 'user', text: value }];
    setMessages(history);
    setInput('');
    if (inputRef.current) inputRef.current.style.height = 'auto';
    setTyping(true);
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 8000);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 65000);

    const pushBot = (msg) => {
      setMessages((m) => {
        reveal(m.length, msg.text);
        return [...m, msg];
      });
    };

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          page: '/ai',
          messages: history.slice(-8).map((m) => ({ role: m.from === 'user' ? 'user' : 'model', text: m.text })),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.text) {
        pushBot({ from: 'bot', text: data.text });
        return;
      }
      throw new Error('fallback');
    } catch {
      // AiAssistant's local answerFor() isn't exported, so: simple fallback
      // pointing at the four sectors + a WhatsApp handoff to a human.
      pushBot({
        from: 'bot',
        text: ar
          ? 'المساعد الذكي غير متاح لحظياً، لكن أستطيع توجيهك: اختر أحد الأقسام الأربعة — التطوير، نظام POS، السفر والشحن، أو المنشورات — أو راسلنا على واتساب ‎+966511269264‎ وسيرد عليك إنسان في نفس اليوم غالباً.'
          : 'The AI assistant is briefly unavailable, but I can still point you the right way: pick one of the four sectors — Development, POS, Travel & cargo, or Publications — or message us on WhatsApp +966511269264 and a human will reply, usually the same day.',
        link: { href: WHATSAPP, label: 'WhatsApp' },
      });
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(timeout);
      setTyping(false);
      setSlow(false);
    }
  }, [ar, input, messages, reveal, typing]);

  const clearChat = () => {
    clearInterval(streamTimer.current);
    setStream(null);
    setMessages([]);
    setSector(null);
    try { sessionStorage.removeItem(STORE_KEY); } catch { /* private mode */ }
    inputRef.current?.focus();
  };

  const copyAnswer = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(index);
    setTimeout(() => setCopied(-1), 1600);
  };

  const toggleVoice = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return;
    const rec = new Recognition();
    rec.lang = ar ? 'ar-SA' : 'en-US';
    rec.interimResults = true;
    rec.onresult = (e) => {
      const transcript = Array.from(e.results).map((r) => r[0].transcript).join('');
      setInput(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const lastUser = [...messages].reverse().find((m) => m.from === 'user')?.text;
  const whatsappHref = lastUser
    ? `${WHATSAPP}?text=${encodeURIComponent(`Assalamu alaikum FIAUS, I was asking your AI assistant: "${lastUser}"`)}`
    : WHATSAPP;
  const activeSector = SECTORS.find((s) => s.id === sector);
  const chips = activeSector ? activeSector.chips[ar ? 'ar' : 'en'] : [];

  const autoGrow = (e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
  };

  return (
    <main className="ai-page">
      <div className="ai-shell">
        {/* ── Rail: identity + sector quick actions ─────────────────── */}
        <aside className="ai-rail">
          <div className="ai-identity">
            <span className="ai-logo-wrap"><Logo className="ai-logo" /></span>
            <div className="ai-identity-text">
              <h1>{ar ? 'مساعد فياوس الذكي' : 'FIAUS AI Assistant'}</h1>
              <p>
                <span className="ai-online-dot" aria-hidden="true" />
                {ar ? 'يرد فوراً — بالعربية والإنجليزية والبنغالية' : 'Instant answers — English, Arabic & Bengali'}
              </p>
            </div>
          </div>

          <p className="ai-rail-label">{ar ? 'اختر قسماً للبدء' : 'Start with a sector'}</p>
          <div className="ai-sectors" role="group" aria-label={ar ? 'أقسام فياوس' : 'FIAUS sectors'}>
            {SECTORS.map((s) => {
              const Icon = s.icon;
              const active = sector === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSector(active ? null : s.id)}
                  aria-pressed={active}
                  className={`ai-sector${active ? ' is-active' : ''}`}
                  style={{ '--accent': s.accent }}
                >
                  <span className="ai-sector-icon"><Icon aria-hidden="true" /></span>
                  <span className="ai-sector-text">
                    <strong>{s.label[ar ? 'ar' : 'en']}</strong>
                    <small>{s.sub[ar ? 'ar' : 'en']}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ai-rail-actions">
            <a className="ai-wa-btn" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26C2.16 6.45 6.6 2 12.06 2a9.82 9.82 0 0 1 6.94 2.88 9.82 9.82 0 0 1 2.88 6.95c0 5.45-4.44 9.97-9.83 9.97m8.42-18.3A11.8 11.8 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.4" /></svg>
              {ar ? 'تحدث مع إنسان على واتساب' : 'Talk to a human on WhatsApp'}
            </a>
            {messages.length > 0 && (
              <button type="button" className="ai-clear-btn" onClick={clearChat}>
                <Trash2 aria-hidden="true" /> {ar ? 'مسح المحادثة' : 'Clear chat'}
              </button>
            )}
          </div>
        </aside>

        {/* ── Chat column ───────────────────────────────────────────── */}
        <section className="ai-chat" aria-label={ar ? 'محادثة المساعد الذكي' : 'AI assistant chat'}>
          <div className="ai-messages" ref={scrollRef} role="log" aria-label={ar ? 'الرسائل' : 'Messages'}>
            {messages.length === 0 && (
              <div className="ai-empty">
                <span className="ai-empty-badge"><Sparkles aria-hidden="true" /></span>
                <h2>{ar ? 'كيف أقدر أساعدك اليوم؟' : 'How can I help you today?'}</h2>
                <p>
                  {ar
                    ? 'اسأل عن موقع أو تطبيق، نظام POS لمتجرك، تذكرة أو شحنة، أو كتبنا. اكتب بالعربية أو الإنجليزية أو البنغالية (বাংলা) — سأرد بنفس لغتك.'
                    : 'Ask about a website or app, a POS for your store, a ticket or cargo, or our books. Write in English, Arabic (العربية) or Bengali (বাংলা) — I reply in your language.'}
                </p>
              </div>
            )}

            {messages.map((m, i) => {
              const isStreaming = stream?.index === i;
              const visible = isStreaming ? m.text.slice(0, stream.shown) : m.text;
              return (
                <div key={i} className={`ai-row ${m.from === 'user' ? 'is-user' : 'is-bot'}`}>
                  {m.from === 'bot' && <span className="ai-avatar"><Logo className="ai-avatar-logo" /></span>}
                  <div className="ai-bubble-wrap">
                    <div className="ai-bubble">
                      {renderRich(visible)}
                      {isStreaming && <span className="ai-caret" aria-hidden="true" />}
                      {m.link && !isStreaming && (
                        m.link.href ? (
                          <a className="ai-msg-link" href={m.link.href} target="_blank" rel="noopener noreferrer">{m.link.label}</a>
                        ) : (
                          <Link className="ai-msg-link" to={m.link.to}>{m.link.label}</Link>
                        )
                      )}
                    </div>
                    {m.from === 'bot' && !isStreaming && (
                      <button
                        type="button"
                        className="ai-copy-btn"
                        onClick={() => copyAnswer(m.text, i)}
                        aria-label={ar ? 'نسخ الإجابة' : 'Copy answer'}
                      >
                        {copied === i ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                        {copied === i ? (ar ? 'تم النسخ' : 'Copied') : (ar ? 'نسخ' : 'Copy')}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {typing && (
              <div className="ai-row is-bot" aria-live="polite">
                <span className="ai-avatar"><Logo className="ai-avatar-logo" /></span>
                <div className="ai-bubble ai-typing">
                  <span className="ai-dots"><i /><i /><i /></span>
                  <span className="ai-typing-label">
                    {slow
                      ? (ar ? 'ما زلت أفكر… لحظات' : 'Still thinking… one moment')
                      : (ar ? 'يكتب…' : 'Typing…')}
                  </span>
                </div>
              </div>
            )}
          </div>

          {chips.length > 0 && (
            <div className="ai-chips" aria-label={ar ? 'أسئلة مقترحة' : 'Suggested questions'}>
              {chips.map((chip) => (
                <button key={chip} type="button" className="ai-chip" onClick={() => send(chip)} disabled={typing}>
                  {chip}
                </button>
              ))}
              {activeSector && (
                <Link className="ai-chip ai-chip-link" to={activeSector.to}>
                  {ar ? 'افتح صفحة القسم ←' : 'Open sector page →'}
                </Link>
              )}
            </div>
          )}

          <form
            className="ai-composer"
            onSubmit={(e) => { e.preventDefault(); send(); }}
          >
            <div className={`ai-input-box${listening ? ' is-listening' : ''}`}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={autoGrow}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                maxLength={2000}
                placeholder={listening
                  ? (ar ? 'أستمع… تحدث الآن' : 'Listening… speak now')
                  : (ar ? 'اسأل أي شيء… عربي / English / বাংলা' : 'Ask anything… English / العربية / বাংলা')}
                aria-label={ar ? 'اكتب سؤالك' : 'Type your question'}
              />
              {speechSupported && (
                <button
                  type="button"
                  className={`ai-icon-btn${listening ? ' is-on' : ''}`}
                  onClick={toggleVoice}
                  aria-label={listening ? (ar ? 'إيقاف الاستماع' : 'Stop listening') : (ar ? 'إدخال صوتي' : 'Voice input')}
                  aria-pressed={listening}
                >
                  {listening ? <MicOff aria-hidden="true" /> : <Mic aria-hidden="true" />}
                </button>
              )}
              <button
                type="submit"
                className="ai-send-btn"
                disabled={typing || !input.trim()}
                aria-label={ar ? 'إرسال' : 'Send'}
              >
                <ArrowUp aria-hidden="true" />
              </button>
            </div>
            <p className="ai-hint">
              {ar
                ? 'مساعد ذكي — قد يخطئ أحياناً. للأسعار والحجوزات المؤكدة، واتساب ‎+966511269264‎'
                : 'AI assistant — answers can occasionally be wrong. For confirmed prices & bookings: WhatsApp +966511269264'}
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
