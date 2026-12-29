import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, CheckCircle2, FileText, ImagePlus, Link2, Loader2, Plane,
  Printer, ReceiptText, RotateCcw, Sparkles, Ticket, X,
} from 'lucide-react';
import './ticket-autofill.css';

const AGENCY = {
  name: 'FIAUS Travel Agency',
  location: 'Al Ahsa, Hofuf',
  phone: '+966511269264',
  email: 'fiaustech@hotmail.com',
};

const money = (n) =>
  `SAR ${Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const num = (v) => (Number.isFinite(Number(v)) && v !== '' ? Number(v) : 0);
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const nice = (iso) => {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso
    : d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
};

const EMPTY = {
  passenger: '', pnr: '', ticketNo: '', airline: '', flightNo: '',
  fromCity: '', fromCode: '', toCity: '', toCode: '',
  departDate: '', departTime: '', arriveDate: '', arriveTime: '',
  cabin: 'Economy', baggage: '', seat: '',
  invoiceNo: '', issueDate: todayISO(),
  fare: '', taxes: '', other: '', paid: '',
  paymentMethod: 'Cash', notes: '',
};

// --- Auto-fill helpers -------------------------------------------------------
// Downscale a ticket photo/screenshot in the browser (max 1600px, JPEG) so the
// upload stays small; returns base64 without the data: prefix.
const MAX_IMAGE_EDGE = 1600;
const MAX_RAW_IMAGE_BYTES = 15 * 1024 * 1024;

async function imageFileToJpegBase64(file) {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = objectUrl;
    });
    const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    if (!blob) throw new Error('encode');
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function DocLogo({ className = 'h-14' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="flex items-center gap-2 text-[#0b2a5b]">
        <Plane className="h-7 w-7 rotate-45 text-sky-700" aria-hidden="true" />
        <span className="text-xl font-black tracking-tight">FIAUS <span className="font-bold text-sky-700">Travel Agency</span></span>
      </span>
    );
  }
  return (
    <span className={`travel-agency-logo ${className} w-auto`} aria-hidden="true">
      <img src="/assets/travel/agency-logo.png" alt="" width="348" height="188" onError={() => setFailed(true)} />
    </span>
  );
}

function DocWatermark() {
  return (
    <div className="travel-doc-watermark" aria-hidden="true">
      <img src="/assets/travel/agency-logo.png" alt="" />
      <span>FIAUS TRAVEL AGENCY</span>
    </div>
  );
}

function DocHeader({ title, sub }) {
  return (
    <div className="travel-doc-head">
      <div className="flex min-w-0 items-center gap-3">
        <DocLogo />
        <div className="min-w-0">
          <p className="text-[15px] font-black leading-tight text-[#082f49]">{AGENCY.name}</p>
          <p className="text-[11.5px] font-semibold leading-snug text-slate-600">{AGENCY.location}</p>
          <p className="text-[11.5px] leading-snug text-slate-500" dir="ltr">
            {AGENCY.phone} · {AGENCY.email}
          </p>
        </div>
      </div>
      <div className="shrink-0 text-end">
        <p className="text-lg font-black uppercase tracking-[0.14em] text-sky-800">{title}</p>
        {sub && <p className="text-[11.5px] font-semibold text-slate-500" dir="ltr">{sub}</p>}
      </div>
    </div>
  );
}

function Field({ label, value, mono = false, big = false }) {
  return (
    <div className="min-w-0">
      <dt className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-slate-400">{label}</dt>
      <dd className={`break-words font-bold text-slate-900 ${big ? 'text-[15px]' : 'text-[13px]'} ${mono ? 'font-mono tracking-wide' : ''}`}>
        {value || '—'}
      </dd>
    </div>
  );
}

// Ticket + bill/invoice template system: fill the form, watch the
// professional ticket & invoice update live, then print / save as PDF.
// Printing uses the travel print stylesheet — only the chosen document
// prints, on A4 (see index.css: html.travel-printing …).
export default function TicketInvoice({ t, ar, inputCls, labelCls, skyBtn }) {
  const [f, setF] = useState(() => ({
    ...EMPTY,
    invoiceNo: `FIAUS-${todayISO().replace(/-/g, '')}-001`,
  }));
  const [tab, setTab] = useState('ticket'); // ticket | invoice | both
  const set = (k, v) => {
    setF((s) => ({ ...s, [k]: v }));
    setFilledKeys((keys) => keys.filter((key) => key !== k));
  };

  // --- Auto-fill from ticket (image / pasted text / booking link) ---
  const [afImage, setAfImage] = useState(null); // { name, base64, previewUrl }
  const [afText, setAfText] = useState('');
  const [afUrl, setAfUrl] = useState('');
  const [afBusy, setAfBusy] = useState(false);
  const [afDrag, setAfDrag] = useState(false);
  const [afError, setAfError] = useState('');
  const [filledKeys, setFilledKeys] = useState([]);
  const afFileRef = useRef(null);
  const afReady = Boolean(afImage || afText.trim() || afUrl.trim());

  const afLabels = {
    passenger: t('Passenger', 'المسافر'), pnr: 'PNR',
    ticketNo: t('Ticket number', 'رقم التذكرة'), airline: t('Airline', 'شركة الطيران'),
    flightNo: t('Flight number', 'رقم الرحلة'),
    fromCity: t('From city', 'مدينة المغادرة'), fromCode: t('From code', 'رمز المغادرة'),
    toCity: t('To city', 'مدينة الوصول'), toCode: t('To code', 'رمز الوصول'),
    departDate: t('Departure date', 'تاريخ المغادرة'), departTime: t('Departure time', 'وقت المغادرة'),
    arriveDate: t('Arrival date', 'تاريخ الوصول'), arriveTime: t('Arrival time', 'وقت الوصول'),
    cabin: t('Cabin', 'الدرجة'), baggage: t('Baggage', 'الأمتعة'), seat: t('Seat', 'المقعد'),
    fare: t('Base fare', 'الأجرة الأساسية'), taxes: t('Taxes & fees', 'الضرائب والرسوم'),
    other: t('Other charges', 'رسوم أخرى'), paid: t('Amount paid', 'المبلغ المدفوع'),
    paymentMethod: t('Payment method', 'طريقة الدفع'), notes: t('Notes', 'الملاحظات'),
  };
  const afErrorText = (code) => ({
    'no-key': t('Auto-fill is not switched on yet (AI key missing on the server). Please fill the form manually for now.',
      'التعبئة التلقائية غير مفعّلة بعد (مفتاح الذكاء الاصطناعي غير موجود على الخادم). يرجى تعبئة النموذج يدوياً حالياً.'),
    'rate-limit': t('Too many auto-fill requests — please wait a minute and try again.',
      'طلبات تعبئة تلقائية كثيرة — يرجى الانتظار دقيقة ثم المحاولة مجدداً.'),
    'bad-url': t('That link cannot be opened. Use a public https booking link, or paste the booking text instead.',
      'لا يمكن فتح هذا الرابط. استخدم رابط حجز https عاماً، أو الصق نص الحجز بدلاً من ذلك.'),
    'url-fetch-failed': t('Could not read that link (it may need a login). Paste the booking text or upload a screenshot instead.',
      'تعذّرت قراءة هذا الرابط (قد يحتاج تسجيل دخول). الصق نص الحجز أو ارفع لقطة شاشة بدلاً من ذلك.'),
    'url-too-large': t('That link is too large to read. Paste the booking text or upload a screenshot instead.',
      'هذا الرابط كبير جداً للقراءة. الصق نص الحجز أو ارفع لقطة شاشة بدلاً من ذلك.'),
    'url-pdf': t('That link is a PDF, which auto-fill cannot read. Screenshot its first page as an image, or paste the booking text.',
      'هذا الرابط ملف PDF لا تستطيع التعبئة التلقائية قراءته. التقط صورة لصفحته الأولى أو الصق نص الحجز.'),
    'bad-image': t('That image could not be read. Use a JPG, PNG or WebP photo/screenshot of the ticket.',
      'تعذّرت قراءة هذه الصورة. استخدم صورة JPG أو PNG أو WebP للتذكرة.'),
    'no-fields': t('No booking details could be read from that. Try a clearer image, or paste the full booking text.',
      'لم يتم العثور على تفاصيل حجز في ذلك. جرّب صورة أوضح أو الصق نص الحجز كاملاً.'),
    timeout: t('Auto-fill took too long. Please try again.', 'استغرقت التعبئة التلقائية وقتاً طويلاً. يرجى المحاولة مجدداً.'),
  }[code] || t('Auto-fill failed. Please try again, or fill the form manually.',
    'فشلت التعبئة التلقائية. يرجى المحاولة مجدداً أو تعبئة النموذج يدوياً.'));

  const pickAfFile = async (file) => {
    if (!file) return;
    setAfError('');
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (isPdf) {
      // No PDF reader is bundled (it would add ~1 MB to the page), so be
      // honest instead of pretending: screenshot or pasted text works.
      setAfError(t('PDF files cannot be read here yet. Screenshot the ticket page as an image (JPG/PNG) and upload that, or copy-paste the booking text below.',
        'لا يمكن قراءة ملفات PDF هنا بعد. التقط صورة لصفحة التذكرة (JPG/PNG) وارفعها، أو انسخ نص الحجز والصقه بالأسفل.'));
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setAfError(afErrorText('bad-image'));
      return;
    }
    if (file.size > MAX_RAW_IMAGE_BYTES) {
      setAfError(t('That image is too large (max 15 MB). Use a screenshot instead.',
        'هذه الصورة كبيرة جداً (الحد الأقصى 15 ميغابايت). استخدم لقطة شاشة بدلاً من ذلك.'));
      return;
    }
    setAfBusy(true);
    try {
      const base64 = await imageFileToJpegBase64(file);
      setAfImage((prev) => {
        if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
        return { name: file.name, base64, previewUrl: URL.createObjectURL(file) };
      });
    } catch {
      setAfError(afErrorText('bad-image'));
    } finally {
      setAfBusy(false);
    }
  };

  const clearAfImage = () => setAfImage((prev) => {
    if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
    return null;
  });

  const runAutofill = async () => {
    if (!afReady || afBusy) return;
    setAfBusy(true);
    setAfError('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 75000);
    try {
      const res = await fetch('/api/ai-chat/extract-ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          ...(afText.trim() ? { text: afText.trim() } : {}),
          ...(afUrl.trim() ? { url: afUrl.trim() } : {}),
          ...(afImage ? { imageBase64: afImage.base64, mimeType: 'image/jpeg' } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.fields) {
        setAfError(afErrorText(res.status === 429 ? 'rate-limit' : data.error));
        return;
      }
      const filled = Object.keys(afLabels).filter(
        (k) => typeof data.fields[k] === 'string' && data.fields[k]
      );
      if (!filled.length) { setAfError(afErrorText('no-fields')); return; }
      setF((s) => {
        const next = { ...s };
        filled.forEach((k) => { next[k] = data.fields[k]; });
        return next;
      });
      setFilledKeys(filled);
    } catch (err) {
      setAfError(afErrorText(err?.name === 'AbortError' ? 'timeout' : 'network'));
    } finally {
      clearTimeout(timer);
      setAfBusy(false);
    }
  };
  const filledCls = (k) => (filledKeys.includes(k) ? ' ticket-autofill-filled' : '');

  const total = useMemo(() => num(f.fare) + num(f.taxes) + num(f.other), [f.fare, f.taxes, f.other]);
  const paid = num(f.paid);
  const due = Math.max(0, total - paid);
  const route = `${(f.fromCode || f.fromCity || '—').toUpperCase()} → ${(f.toCode || f.toCity || '—').toUpperCase()}`;

  useEffect(() => {
    const clear = () => document.documentElement.classList.remove(
      'travel-printing', 'travel-print-ticket', 'travel-print-invoice', 'travel-print-both'
    );
    window.addEventListener('afterprint', clear);
    return () => { window.removeEventListener('afterprint', clear); clear(); };
  }, []);

  const print = (mode) => {
    const root = document.documentElement;
    root.classList.add('travel-printing', `travel-print-${mode}`);
    // Let the print classes apply before opening the dialog.
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
    setTimeout(() => root.classList.remove(
      'travel-printing', 'travel-print-ticket', 'travel-print-invoice', 'travel-print-both'
    ), 1500);
  };

  const fields = [
    ['passenger', t('Passenger name', 'اسم المسافر'), 'text', 'e.g. MD FAHAD HOSSAIN', 'sm:col-span-2'],
    ['pnr', 'PNR / Booking ref', 'text', 'e.g. ABC123', ''],
    ['ticketNo', t('Ticket number', 'رقم التذكرة'), 'text', 'e.g. 997-1234567890', ''],
    ['airline', t('Airline', 'شركة الطيران'), 'text', 'e.g. Biman Bangladesh', ''],
    ['flightNo', t('Flight number', 'رقم الرحلة'), 'text', 'e.g. BG 040', ''],
    ['fromCity', t('From (city)', 'من (المدينة)'), 'text', 'Dammam', ''],
    ['fromCode', t('From code', 'رمز المغادرة'), 'text', 'DMM', ''],
    ['toCity', t('To (city)', 'إلى (المدينة)'), 'text', 'Dhaka', ''],
    ['toCode', t('To code', 'رمز الوصول'), 'text', 'DAC', ''],
    ['departDate', t('Departure date', 'تاريخ المغادرة'), 'date', '', ''],
    ['departTime', t('Departure time', 'وقت المغادرة'), 'time', '', ''],
    ['arriveDate', t('Arrival date', 'تاريخ الوصول'), 'date', '', ''],
    ['arriveTime', t('Arrival time', 'وقت الوصول'), 'time', '', ''],
    ['seat', t('Seat (optional)', 'المقعد (اختياري)'), 'text', 'e.g. 24A', ''],
    ['baggage', t('Baggage (optional)', 'الأمتعة (اختياري)'), 'text', 'e.g. 30 kg + 7 kg cabin', ''],
    ['invoiceNo', t('Invoice number', 'رقم الفاتورة'), 'text', '', ''],
    ['issueDate', t('Issue date', 'تاريخ الإصدار'), 'date', '', ''],
  ];
  const moneyFields = [
    ['fare', t('Base fare (SAR)', 'الأجرة الأساسية (ر.س)')],
    ['taxes', t('Taxes & fees (SAR)', 'الضرائب والرسوم (ر.س)')],
    ['other', t('Other charges (SAR)', 'رسوم أخرى (ر.س)')],
    ['paid', t('Amount paid (SAR)', 'المبلغ المدفوع (ر.س)')],
  ];

  const ticketDoc = (
    <article className="travel-doc travel-doc-ticket" aria-label={t('Ticket preview', 'معاينة التذكرة')}>
      <DocWatermark />
      <DocHeader title={t('E-Ticket', 'تذكرة إلكترونية')} sub={f.pnr ? `PNR ${f.pnr.toUpperCase()}` : 'PNR —'} />
      <div className="travel-ticket-route" dir="ltr">
        <div className="min-w-0">
          <p className="travel-ticket-code">{(f.fromCode || '—').toUpperCase()}</p>
          <p className="truncate text-[12px] font-semibold text-slate-500">{f.fromCity || t('Departure city', 'مدينة المغادرة')}</p>
          <p className="text-[12px] font-bold text-slate-800">{f.departTime || '--:--'}</p>
        </div>
        <div className="travel-ticket-arc" aria-hidden="true">
          <span className="travel-ticket-arc-line" />
          <Plane className="h-6 w-6 shrink-0 rotate-45 text-amber-500" />
          <span className="travel-ticket-arc-line" />
        </div>
        <div className="min-w-0 text-end">
          <p className="travel-ticket-code">{(f.toCode || '—').toUpperCase()}</p>
          <p className="truncate text-[12px] font-semibold text-slate-500">{f.toCity || t('Arrival city', 'مدينة الوصول')}</p>
          <p className="text-[12px] font-bold text-slate-800">{f.arriveTime || '--:--'}</p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-slate-300 pt-4 sm:grid-cols-4">
        <Field label={t('Passenger', 'المسافر')} value={f.passenger.toUpperCase()} big />
        <Field label={t('Airline / Flight', 'الشركة / الرحلة')} value={[f.airline, f.flightNo].filter(Boolean).join(' · ')} />
        <Field label={t('Departure', 'المغادرة')} value={`${nice(f.departDate)}${f.departTime ? ` · ${f.departTime}` : ''}`} />
        <Field label={t('Arrival', 'الوصول')} value={`${nice(f.arriveDate || f.departDate)}${f.arriveTime ? ` · ${f.arriveTime}` : ''}`} />
        <Field label="PNR" value={f.pnr.toUpperCase()} mono />
        <Field label={t('Ticket no.', 'رقم التذكرة')} value={f.ticketNo} mono />
        <Field label={t('Cabin', 'الدرجة')} value={f.cabin} />
        <Field label={t('Seat / Baggage', 'المقعد / الأمتعة')} value={[f.seat, f.baggage].filter(Boolean).join(' · ')} />
      </dl>
      <div className="travel-ticket-stub">
        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
            {t('Issued by', 'صادرة عن')} {AGENCY.name} · {AGENCY.location}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
            {t(
              'This is a computer-generated e-ticket issued by FIAUS Travel Agency — it is not a boarding pass. Your original boarding pass will be issued at the airport check-in counter. Please arrive at least 3 hours before departure and carry your passport and this ticket.',
              'هذه تذكرة إلكترونية صادرة عن وكالة فياوس للسفر — ليست بطاقة صعود. ستصدر بطاقة الصعود الأصلية في مكتب تسجيل الوصول بالمطار. يرجى الوصول قبل ٣ ساعات على الأقل وحمل جواز سفرك وهذه التذكرة.'
            )}
          </p>
        </div>
        <div className="shrink-0 text-center" aria-hidden="true">
          <div className="travel-barcode" />
          <p className="mt-1 font-mono text-[10px] font-bold tracking-[0.3em] text-slate-600">
            {(f.pnr || f.ticketNo || 'FIAUS').toUpperCase()}
          </p>
        </div>
      </div>
    </article>
  );

  const invoiceDoc = (
    <article className="travel-doc travel-doc-invoice" aria-label={t('Invoice preview', 'معاينة الفاتورة')}>
      <DocWatermark />
      <header className="travel-inv-head">
        <div className="flex min-w-0 items-center gap-4">
          <DocLogo className="h-16" />
          <div className="min-w-0">
            <p className="text-[19px] font-black leading-tight text-[#082f49]">{AGENCY.name}</p>
            <p className="text-[12.5px] font-bold text-sky-800">{AGENCY.location}</p>
            <p className="text-[12px] text-slate-500" dir="ltr">{AGENCY.phone} · {AGENCY.email}</p>
          </div>
        </div>
        <div className="shrink-0 text-end">
          <p className="travel-inv-title">{t('Invoice', 'فاتورة')}</p>
          <p className="font-mono text-[12.5px] font-bold text-slate-600" dir="ltr">{f.invoiceNo || '—'}</p>
          <p className="text-[12px] font-semibold text-slate-500">{nice(f.issueDate)}</p>
        </div>
      </header>

      <div className="travel-inv-meta">
        <dl>
          <Field label={t('Billed to / Passenger', 'المفوتر إليه / المسافر')} value={f.passenger.toUpperCase()} big />
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Field label="PNR" value={f.pnr.toUpperCase()} mono />
            <Field label={t('Ticket no.', 'رقم التذكرة')} value={f.ticketNo} mono />
          </div>
        </dl>
        <dl className="text-end">
          <Field label={t('Payment method', 'طريقة الدفع')} value={f.paymentMethod} big />
          <div className="mt-3">
            <Field label={t('Status', 'الحالة')} value={due > 0 ? t('Balance due', 'رصيد مستحق') : t('Paid in full', 'مدفوعة بالكامل')} />
          </div>
        </dl>
      </div>

      <div className="travel-inv-journey" dir="ltr">
        <div><p className="travel-inv-code">{(f.fromCode || '—').toUpperCase()}</p><p>{f.fromCity || 'Departure'}</p><p className="travel-inv-jtime">{nice(f.departDate)}{f.departTime ? ` · ${f.departTime}` : ''}</p></div>
        <div className="travel-inv-arc"><span /><Plane className="h-6 w-6 rotate-45 text-amber-500" /><span /></div>
        <div className="text-end"><p className="travel-inv-code">{(f.toCode || '—').toUpperCase()}</p><p>{f.toCity || 'Arrival'}</p><p className="travel-inv-jtime">{nice(f.arriveDate || f.departDate)}{f.arriveTime ? ` · ${f.arriveTime}` : ''}</p></div>
      </div>
      <p className="travel-inv-flightline">
        {[f.airline, f.flightNo, f.cabin, f.baggage].filter(Boolean).join('  ·  ') || t('Flight details as booked', 'تفاصيل الرحلة كما حُجزت')}
      </p>

      <table className="travel-invoice-table">
        <thead><tr>
          <th className="text-start">{t('Description', 'الوصف')}</th>
          <th className="text-end">{t('Amount (SAR)', 'المبلغ (ر.س)')}</th>
        </tr></thead>
        <tbody>
          <tr>
            <td><strong>{t('Air ticket', 'تذكرة طيران')}</strong>
              <span className="block text-[12.5px] font-medium text-slate-500">
                {[f.airline, f.flightNo].filter(Boolean).join(' ')}{f.airline || f.flightNo ? ' · ' : ''}
                <span dir="ltr">{route}</span>{f.departDate ? ` · ${nice(f.departDate)}` : ''}{f.cabin ? ` · ${f.cabin}` : ''}
              </span></td>
            <td className="text-end font-bold tabular-nums" dir="ltr">{money(f.fare)}</td>
          </tr>
          <tr><td>{t('Taxes & fees', 'الضرائب والرسوم')}</td>
            <td className="text-end tabular-nums" dir="ltr">{money(f.taxes)}</td></tr>
          {num(f.other) > 0 && (
            <tr><td>{t('Other charges', 'رسوم أخرى')}</td>
              <td className="text-end tabular-nums" dir="ltr">{money(f.other)}</td></tr>
          )}
        </tbody>
      </table>

      <div className="travel-inv-totals">
        <div className="travel-inv-notes">
          {f.notes && <p className="whitespace-pre-wrap">{f.notes}</p>}
          <p>{t('Please keep this invoice with your ticket. Fares, taxes and timings are as confirmed at the time of issue. Changes and refunds follow the airline fare rules.',
                 'يرجى الاحتفاظ بهذه الفاتورة مع التذكرة. الأسعار والضرائب والمواعيد كما تم تأكيدها وقت الإصدار.')}</p>
        </div>
        <dl className="travel-inv-sum">
          <div><dt>{t('Subtotal', 'المجموع الفرعي')}</dt><dd dir="ltr">{money(total)}</dd></div>
          <div><dt>{t('Paid', 'المدفوع')} ({f.paymentMethod})</dt><dd className="text-emerald-700" dir="ltr">{money(paid)}</dd></div>
          <div className="travel-inv-grand"><dt>{due > 0 ? t('Balance due', 'الرصيد المستحق') : t('Total paid', 'إجمالي المدفوع')}</dt>
            <dd dir="ltr">{money(due > 0 ? due : total)}</dd></div>
        </dl>
      </div>

      <div className="travel-inv-sign">
        <span className={`travel-stamp ${due > 0 ? 'travel-stamp-due' : 'travel-stamp-paid'}`} aria-hidden="true">
          {due > 0 ? t('Due', 'مستحق') : t('Paid', 'مدفوع')}
        </span>
        <div className="text-end">
          <p className="travel-inv-signline" />
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
            {t('Authorised signature', 'التوقيع المعتمد')} · {AGENCY.name}
          </p>
        </div>
      </div>

      <footer className="travel-inv-foot">
        <p><strong>{AGENCY.name}</strong> · {AGENCY.location}</p>
        <p dir="ltr">{AGENCY.phone} · {AGENCY.email} · www.fiaus.com/travel</p>
        <p>{t('Thank you for travelling with FIAUS. This is a computer-generated invoice.',
               'شكراً لسفرك مع فياوس. هذه فاتورة صادرة إلكترونياً.')}</p>
      </footer>
    </article>
  );

  return (
    <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* ---- Form ---- */}
      <form
        className="travel-no-print card min-w-0 p-5 shadow-[0_24px_50px_-28px_rgba(8,47,73,0.4)] sm:p-7 lg:col-span-5"
        onSubmit={(e) => e.preventDefault()}
        noValidate
      >
        <h3 className="flex items-center gap-2.5 text-lg font-bold text-slate-950 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-700 text-white">
            <ReceiptText className="h-5 w-5" aria-hidden="true" />
          </span>
          {t('Ticket & invoice details', 'تفاصيل التذكرة والفاتورة')}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t(
            'Type the booking details — the ticket and bill update live. Then print, or save as PDF from the print dialog.',
            'اكتب تفاصيل الحجز — ستتحدث التذكرة والفاتورة مباشرة. ثم اطبع أو احفظ كـ PDF من نافذة الطباعة.'
          )}
        </p>

        {/* ---- Auto-fill from ticket ---- */}
        <section
          className="ticket-autofill mt-5"
          aria-label={t('Auto-fill from ticket', 'التعبئة التلقائية من التذكرة')}
          onPaste={(e) => {
            const file = [...(e.clipboardData?.files || [])][0];
            if (file) { e.preventDefault(); pickAfFile(file); }
          }}
        >
          <h4 className="flex items-center gap-2 text-[15px] font-extrabold text-slate-950 dark:text-white">
            <Sparkles className="h-5 w-5 text-amber-500" aria-hidden="true" />
            {t('Auto-fill from ticket', 'التعبئة التلقائية من التذكرة')}
          </h4>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
            {t('Upload a ticket photo/screenshot, paste the booking text, or paste a booking link — the form fills itself for you to check.',
              'ارفع صورة أو لقطة شاشة للتذكرة، أو الصق نص الحجز، أو الصق رابط الحجز — وسيُعبّأ النموذج تلقائياً لتراجعه.')}
          </p>

          <input
            ref={afFileRef} type="file" className="hidden"
            accept="image/jpeg,image/png,image/webp,application/pdf,.pdf"
            onChange={(e) => { pickAfFile(e.target.files?.[0]); e.target.value = ''; }}
          />
          {afImage ? (
            <div className="ticket-autofill-drop mt-3 !cursor-default">
              <img src={afImage.previewUrl} alt="" className="ticket-autofill-thumb" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-slate-900 dark:text-white" dir="ltr">{afImage.name}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {t('Ready — press Auto-fill below.', 'جاهزة — اضغط «تعبئة تلقائية» بالأسفل.')}
                </span>
              </span>
              <button
                type="button" onClick={clearAfImage} disabled={afBusy}
                aria-label={t('Remove image', 'إزالة الصورة')}
                className="rounded-full p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button" disabled={afBusy}
              onClick={() => afFileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setAfDrag(true); }}
              onDragLeave={() => setAfDrag(false)}
              onDrop={(e) => { e.preventDefault(); setAfDrag(false); pickAfFile(e.dataTransfer.files?.[0]); }}
              className={`ticket-autofill-drop mt-3 ${afDrag ? 'is-dragging' : ''}`}
            >
              <ImagePlus className="h-6 w-6 flex-none text-sky-700 dark:text-sky-400" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-sm font-bold text-slate-900 dark:text-white">
                  {t('Upload ticket image', 'ارفع صورة التذكرة')}
                </span>
                <span className="block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {t('JPG, PNG or WebP — tap, drag & drop, or paste a screenshot here. PDF: screenshot its page instead.',
                    'JPG أو PNG أو WebP — اضغط أو اسحب وأفلت أو الصق لقطة شاشة هنا. ملف PDF: التقط صورة لصفحته بدلاً من ذلك.')}
                </span>
              </span>
            </button>
          )}

          <div className="mt-3">
            <label htmlFor="af-text" className={labelCls}>
              {t('Or paste booking text', 'أو الصق نص الحجز')}
            </label>
            <textarea
              id="af-text" rows="3" dir="auto" disabled={afBusy}
              className={`${inputCls} resize-y`}
              placeholder={t('Paste the e-ticket / booking confirmation text…', 'الصق نص التذكرة الإلكترونية / تأكيد الحجز…')}
              value={afText} onChange={(e) => setAfText(e.target.value)}
            />
          </div>
          <div className="mt-3">
            <label htmlFor="af-url" className={labelCls}>
              {t('Or paste ticket / booking link', 'أو الصق رابط التذكرة / الحجز')}
            </label>
            <div className="relative">
              <Link2 className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                id="af-url" type="url" inputMode="url" dir="ltr" disabled={afBusy}
                className={`${inputCls} ps-9`}
                placeholder="https://…"
                value={afUrl} onChange={(e) => setAfUrl(e.target.value)}
              />
            </div>
          </div>

          <button
            type="button" onClick={runAutofill} disabled={!afReady || afBusy}
            className={`${skyBtn} mt-4 w-full px-4 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {afBusy
              ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              : <Sparkles className="h-4 w-4" aria-hidden="true" />}
            {afBusy
              ? t('Reading your ticket…', 'جارٍ قراءة تذكرتك…')
              : t('Auto-fill the form', 'عبّئ النموذج تلقائياً')}
          </button>
          <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
            {t('Your ticket is sent securely just to read it — it is not stored.',
              'تُرسل تذكرتك بشكل آمن لقراءتها فقط — ولا يتم حفظها.')}
          </p>

          {afError && (
            <p className="ticket-autofill-notice ticket-autofill-notice-err mt-3 flex gap-2" role="alert">
              <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
              <span>{afError}</span>
            </p>
          )}
          {filledKeys.length > 0 && !afError && (
            <p className="ticket-autofill-notice ticket-autofill-notice-ok mt-3 flex gap-2" role="status">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
              <span>
                <strong>
                  {t(`Filled ${filledKeys.length} field${filledKeys.length === 1 ? '' : 's'}:`,
                    `تمت تعبئة ${filledKeys.length} من الحقول:`)}
                </strong>{' '}
                {filledKeys.map((k) => afLabels[k]).join(' · ')}.{' '}
                {t('Please check every field against your ticket before printing — auto-fill can misread.',
                  'يرجى مراجعة كل حقل مقابل تذكرتك قبل الطباعة — فقد تخطئ التعبئة التلقائية في القراءة.')}
              </span>
            </p>
          )}
        </section>

        <div className="mt-6 grid grid-cols-1 gap-4 [&>*]:min-w-0 sm:grid-cols-2">
          {fields.map(([k, label, type, ph, span]) => (
            <div key={k} className={span}>
              <label htmlFor={`doc-${k}`} className={labelCls}>{label}</label>
              <input
                id={`doc-${k}`} type={type} className={`${inputCls}${filledCls(k)}`} placeholder={ph}
                value={f[k]} onChange={(e) => set(k, e.target.value)}
                {...(['pnr', 'ticketNo', 'flightNo', 'fromCode', 'toCode', 'invoiceNo'].includes(k)
                  ? { dir: 'ltr', autoCapitalize: 'characters' } : {})}
              />
            </div>
          ))}
          <div>
            <label htmlFor="doc-cabin" className={labelCls}>{t('Cabin', 'الدرجة')}</label>
            <select id="doc-cabin" className={`${inputCls}${filledCls('cabin')}`} value={f.cabin} onChange={(e) => set('cabin', e.target.value)}>
              {['Economy', 'Premium Economy', 'Business', 'First'].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="doc-payment" className={labelCls}>{t('Payment method', 'طريقة الدفع')}</label>
            <select id="doc-payment" className={`${inputCls}${filledCls('paymentMethod')}`} value={f.paymentMethod} onChange={(e) => set('paymentMethod', e.target.value)}>
              {['Cash', 'Bank transfer', 'Card', 'Mada', 'STC Pay', 'Other'].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {moneyFields.map(([k, label]) => (
            <div key={k}>
              <label htmlFor={`doc-${k}`} className={labelCls}>{label}</label>
              <input
                id={`doc-${k}`} type="number" inputMode="decimal" min="0" step="0.01"
                className={`${inputCls}${filledCls(k)}`} placeholder="0.00" dir="ltr"
                value={f[k]} onChange={(e) => set(k, e.target.value)}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label htmlFor="doc-notes" className={labelCls}>{t('Notes on invoice (optional)', 'ملاحظات على الفاتورة (اختياري)')}</label>
            <textarea
              id="doc-notes" rows="2" className={`${inputCls} resize-y${filledCls('notes')}`}
              placeholder={t('e.g. Balance to be paid before ticket issue.', 'مثال: يُدفع الرصيد قبل إصدار التذكرة.')}
              value={f.notes} onChange={(e) => set('notes', e.target.value)}
            />
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-2.5 text-center" aria-live="polite">
          {[
            [t('Total', 'الإجمالي'), money(total), 'text-slate-950 dark:text-white'],
            [t('Paid', 'المدفوع'), money(paid), 'text-emerald-700 dark:text-emerald-400'],
            [t('Due', 'المستحق'), money(due), due > 0 ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'],
          ].map(([label, value, cls]) => (
            <div key={label} className="rounded-xl border border-sky-100 bg-sky-50/70 px-2 py-3 dark:border-slate-800 dark:bg-navy-900/60">
              <dt className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{label}</dt>
              <dd className={`mt-0.5 truncate text-sm font-extrabold tabular-nums sm:text-[15px] ${cls}`} dir="ltr">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button type="button" onClick={() => print('ticket')} className={`${skyBtn} flex-1 px-4 py-3 text-sm`}>
            <Ticket className="h-4 w-4" aria-hidden="true" />
            {t('Print ticket', 'اطبع التذكرة')}
          </button>
          <button type="button" onClick={() => print('invoice')} className={`${skyBtn} flex-1 px-4 py-3 text-sm`}>
            <FileText className="h-4 w-4" aria-hidden="true" />
            {t('Print invoice', 'اطبع الفاتورة')}
          </button>
          <button
            type="button" onClick={() => print('both')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#082f49] px-4 py-3 text-sm font-extrabold text-white transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:bg-sky-700"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {t('Print both / PDF', 'اطبع الكل / PDF')}
          </button>
          <button
            type="button"
            onClick={() => {
              setF({ ...EMPTY, invoiceNo: `FIAUS-${todayISO().replace(/-/g, '')}-001` });
              clearAfImage(); setAfText(''); setAfUrl(''); setAfError(''); setFilledKeys([]);
            }}
            className="btn-secondary px-4 py-3 text-sm"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t('Clear', 'مسح')}
          </button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t(
            'Only the document prints (A4) — choose “Save as PDF” in the print dialog to download it.',
            'تُطبع الوثيقة فقط (A4) — اختر «حفظ كـ PDF» في نافذة الطباعة لتنزيلها.'
          )}
        </p>
      </form>

      {/* ---- Live preview (this is what prints) ---- */}
      <div className="min-w-0 lg:col-span-7">
        <div className="travel-no-print mb-4 grid w-full max-w-md grid-cols-3 rounded-full border border-sky-200 bg-white p-1.5 shadow-sm dark:border-slate-700 dark:bg-navy-900/60" role="tablist" aria-label={t('Preview', 'المعاينة')}>
          {[
            ['ticket', t('Ticket', 'التذكرة')],
            ['invoice', t('Invoice', 'الفاتورة')],
            ['both', t('Both', 'الكل')],
          ].map(([k, label]) => (
            <button
              key={k} type="button" role="tab" aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`min-w-0 truncate rounded-full px-3 py-2.5 text-sm font-bold transition-all ${
                tab === k ? 'bg-[#082f49] text-white shadow-md' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="travel-print-area space-y-6">
          {(tab === 'ticket' || tab === 'both') && ticketDoc}
          {(tab === 'invoice' || tab === 'both') && invoiceDoc}
        </div>
        {/* When only one tab is previewed, the other doc still needs to
            exist for its print button — render it print-only. */}
        <div className="travel-print-area travel-print-only space-y-6" aria-hidden="true">
          {tab === 'invoice' && ticketDoc}
          {tab === 'ticket' && invoiceDoc}
        </div>
      </div>
    </div>
  );
}
