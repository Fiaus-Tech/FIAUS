import React, { useEffect, useMemo, useState } from 'react';
import {
  FileText, Plane, Printer, ReceiptText, RotateCcw, Ticket,
} from 'lucide-react';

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
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));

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

        <div className="mt-6 grid grid-cols-1 gap-4 [&>*]:min-w-0 sm:grid-cols-2">
          {fields.map(([k, label, type, ph, span]) => (
            <div key={k} className={span}>
              <label htmlFor={`doc-${k}`} className={labelCls}>{label}</label>
              <input
                id={`doc-${k}`} type={type} className={inputCls} placeholder={ph}
                value={f[k]} onChange={(e) => set(k, e.target.value)}
                {...(['pnr', 'ticketNo', 'flightNo', 'fromCode', 'toCode', 'invoiceNo'].includes(k)
                  ? { dir: 'ltr', autoCapitalize: 'characters' } : {})}
              />
            </div>
          ))}
          <div>
            <label htmlFor="doc-cabin" className={labelCls}>{t('Cabin', 'الدرجة')}</label>
            <select id="doc-cabin" className={inputCls} value={f.cabin} onChange={(e) => set('cabin', e.target.value)}>
              {['Economy', 'Premium Economy', 'Business', 'First'].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="doc-payment" className={labelCls}>{t('Payment method', 'طريقة الدفع')}</label>
            <select id="doc-payment" className={inputCls} value={f.paymentMethod} onChange={(e) => set('paymentMethod', e.target.value)}>
              {['Cash', 'Bank transfer', 'Card', 'Mada', 'STC Pay', 'Other'].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {moneyFields.map(([k, label]) => (
            <div key={k}>
              <label htmlFor={`doc-${k}`} className={labelCls}>{label}</label>
              <input
                id={`doc-${k}`} type="number" inputMode="decimal" min="0" step="0.01"
                className={inputCls} placeholder="0.00" dir="ltr"
                value={f[k]} onChange={(e) => set(k, e.target.value)}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label htmlFor="doc-notes" className={labelCls}>{t('Notes on invoice (optional)', 'ملاحظات على الفاتورة (اختياري)')}</label>
            <textarea
              id="doc-notes" rows="2" className={`${inputCls} resize-y`}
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
            onClick={() => setF({ ...EMPTY, invoiceNo: `FIAUS-${todayISO().replace(/-/g, '')}-001` })}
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
