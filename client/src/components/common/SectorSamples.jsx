import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

const SAMPLES = {
  dev: {
    accent: 'text-brand-700 dark:text-brand-300',
    items: [
      {
        name: 'CareSync',
        kind: { en: 'Healthcare booking platform', ar: 'منصة حجز رعاية صحية' },
        body: {
          en: 'Specialist appointment booking and telehealth with admin dashboard — scored a full 60/60.',
          ar: 'حجز مواعيد أخصائيين واستشارات عن بعد مع لوحة تحكم — حصلت على 60/60 كاملة.',
        },
        stack: 'Next.js · TypeScript · MongoDB',
        href: 'https://caresync-specialists.vercel.app',
      },
      {
        name: 'Rabiora E-Commerce',
        kind: { en: 'Online store', ar: 'متجر إلكتروني' },
        body: {
          en: 'Full e-commerce storefront with admin backend, light/dark themes and audience manager.',
          ar: 'متجر إلكتروني كامل مع لوحة إدارة ومظهر فاتح/داكن وإدارة جمهور.',
        },
        stack: 'TypeScript · E-commerce',
        href: 'https://rabiora-ecommerce.vercel.app',
      },
      {
        name: 'ACC EST',
        kind: { en: 'Corporate website', ar: 'موقع شركة' },
        body: {
          en: 'Corporate presence for a Saudi establishment — overview, capabilities, facilities and portfolio.',
          ar: 'حضور مؤسسي لمنشأة سعودية — نظرة عامة وقدرات ومرافق وأعمال.',
        },
        stack: 'React · Corporate',
        href: 'https://acc-est.vercel.app',
      },
      {
        name: 'TECH-GURD',
        kind: { en: 'Cybersecurity tool', ar: 'أداة أمن سيبراني' },
        body: {
          en: 'Security overview with live telemetry dashboard and ad-blocking extension flow.',
          ar: 'نظرة أمنية مع لوحة قياس حية وتدفق إضافة حجب إعلانات.',
        },
        stack: 'TypeScript · Dashboard',
        href: 'https://tech-gurd.vercel.app',
      },
    ],
  },
  pos: {
    accent: 'text-emerald-700 dark:text-emerald-300',
    items: [
      {
        name: 'FIAUS TECH POS — Live',
        kind: { en: 'Running in our supermarket', ar: 'يعمل في سوبرماركتنا' },
        body: {
          en: 'The real system, live today: two branches, 15,385 products, barcode billing under one second.',
          ar: 'النظام الحقيقي يعمل اليوم: فرعان و15,385 منتجاً وفوترة بالباركود بأقل من ثانية.',
        },
        stack: 'Next.js · Prisma · MongoDB',
        href: 'https://fiaus-tech-pos.vercel.app/login',
      },
      {
        name: { en: 'Offline Billing Sample', ar: 'نموذج الفوترة دون اتصال' },
        kind: { en: 'How it works', ar: 'كيف يعمل' },
        body: {
          en: 'Sell, print and sync with zero internet — the exact flow our cashiers use daily.',
          ar: 'بيع وطباعة ومزامنة دون إنترنت — نفس التدفق الذي يستخدمه الكاشير يومياً.',
        },
        stack: 'Offline-first · Auto-sync',
        to: '/blog/offline-pos-billing-saudi-supermarket',
      },
      {
        name: { en: 'Speed Case Study', ar: 'دراسة حالة السرعة' },
        kind: { en: '8s → under 1s', ar: 'من 8 ثوانٍ إلى أقل من ثانية' },
        body: {
          en: 'How we cut billing load from 8 seconds to under 1 on a 15k-product catalog.',
          ar: 'كيف خفضنا زمن الفوترة من 8 ثوانٍ إلى أقل من ثانية مع كتالوج 15 ألف منتج.',
        },
        stack: 'Performance · Database',
        to: '/blog/pos-speed-8-seconds-to-1',
      },
      {
        name: { en: 'ZATCA QR Receipts', ar: 'فواتير ZATCA' },
        kind: { en: 'Saudi compliance', ar: 'امتثال سعودي' },
        body: {
          en: 'Compliant QR encoding on every receipt, generated offline with tested code.',
          ar: 'تشفير QR متوافق على كل فاتورة، يُولَّد دون اتصال بكود مختبَر.',
        },
        stack: 'ZATCA Phase 1 · QR',
        to: '/blog/zatca-qr-receipts-explained',
      },
    ],
  },
  travel: {
    accent: 'text-sky-700 dark:text-sky-300',
    items: [
      {
        name: 'Car 2 Go',
        kind: { en: 'Car rental booking platform', ar: 'منصة حجز تأجير سيارات' },
        body: {
          en: 'Our travel-adjacent build: vehicle search and booking flow for rental customers.',
          ar: 'بناؤنا القريب من السفر: بحث مركبات وتدفق حجز لعملاء التأجير.',
        },
        stack: 'TypeScript · Booking',
        href: 'https://github.com/fahad1420/car-2-go',
      },
      {
        name: { en: 'Umrah Trip — Sample Plan', ar: 'رحلة عمرة — خطة نموذجية' },
        kind: { en: 'Sample itinerary', ar: 'برنامج نموذجي' },
        body: {
          en: 'Flights, hotel near Haram, transfers and Ziyarat — arranged door to door.',
          ar: 'طيران وفندق قرب الحرم وتنقلات وزيارات — مرتبة من الباب إلى الباب.',
        },
        stack: 'Makkah · Madinah',
      },
      {
        name: { en: 'Dubai Family Trip — Sample', ar: 'رحلة دبي العائلية — نموذج' },
        kind: { en: 'Sample itinerary', ar: 'برنامج نموذجي' },
        body: {
          en: 'Family hotel, city tour, desert safari and aquarium day — paced for kids.',
          ar: 'فندق عائلي وجولة مدينة وسفاري صحراوي ويوم أكواريوم — بإيقاع يناسب الأطفال.',
        },
        stack: 'Dubai · Family',
      },
      {
        name: { en: 'Bangladesh Home Trip — Sample', ar: 'رحلة بنغلاديش — نموذج' },
        kind: { en: 'Sample itinerary', ar: 'برنامج نموذجي' },
        body: {
          en: 'Saudi–Dhaka flights with baggage planning and family visit scheduling.',
          ar: 'طيران السعودية–دكا مع تخطيط أمتعة وجدولة زيارات عائلية.',
        },
        stack: 'Saudi ⇄ Dhaka',
      },
    ],
  },
  publications: {
    accent: 'text-[#a8843f] dark:text-[#d8c49a]',
    items: [
      {
        name: 'অজন্মা জীবনের ময়নাতদন্ত — দ্বিতীয় খণ্ড',
        kind: { en: 'Full novel · 124 pages', ar: 'رواية كاملة · 124 صفحة' },
        body: {
          en: 'The complete second volume, free to read online or download as PDF.',
          ar: 'الجزء الثاني كاملاً، للقراءة على الموقع أو التحميل PDF مجاناً.',
        },
        stack: 'Bengali · PDF',
        href: '/books/ojonma-second-volume.pdf',
      },
      {
        name: { en: 'Chapter 1 — মৃত দপ্তরের শেষ চিঠি', ar: 'الفصل 1 — মৃত দপ্তরের শেষ চিঠি' },
        kind: { en: 'Start reading', ar: 'ابدأ القراءة' },
        body: {
          en: 'Arshad receives news of his own death — dated tomorrow. Read from page 3.',
          ar: 'يتلقى أرشاد خبر وفاته — بتاريخ الغد. اقرأ من الصفحة 3.',
        },
        stack: 'Page 3',
        href: '/books/ojonma-second-volume.pdf#page=3',
      },
      {
        name: { en: 'Chapter 10 — যে মানুষটি জন্মাতে চায়নি', ar: 'الفصل 10 — যে মানুষটি জন্মাতে চায়নি' },
        kind: { en: 'Mid-book sample', ar: 'نموذج منتصف الكتاب' },
        body: {
          en: 'The man who never wanted to be born. Read from page 57.',
          ar: 'الرجل الذي لم يرد أن يولد أبداً. اقرأ من الصفحة 57.',
        },
        stack: 'Page 57',
        href: '/books/ojonma-second-volume.pdf#page=57',
      },
      {
        name: { en: 'Final Chapter — অনন্ত অসমাপ্তি', ar: 'الفصل الأخير — অনন্ত অসমাপ্তি' },
        kind: { en: 'The ending', ar: 'النهاية' },
        body: {
          en: 'Endless incompleteness — the closing chapter, from page 120.',
          ar: 'اللااكتمال الأبدي — الفصل الختامي من الصفحة 120.',
        },
        stack: 'Page 120',
        href: '/books/ojonma-second-volume.pdf#page=120',
      },
    ],
  },
};

export default function SectorSamples({ sector }) {
  const { language, isRTL } = useLanguage();
  const ar = language === 'ar';
  const data = SAMPLES[sector];
  if (!data) return null;
  const pick = (v) => (typeof v === 'string' ? v : ar ? v.ar : v.en);
  const bar = {
    dev: 'bg-sector-dev',
    pos: 'bg-sector-pos',
    travel: 'bg-sector-travel',
    publications: 'bg-gold-600',
  }[sector];

  return (
    <section className="py-14 sm:py-16">
      <div className="container-site">
        <p className={`flex items-center gap-3 text-eyebrow uppercase ${data.accent}`}>
          <span className={`h-px w-8 shrink-0 ${bar}`} aria-hidden="true" />
          {ar ? 'نماذج من أعمالنا' : 'Project samples'}
        </p>
        <h2 className="section-title">{ar ? 'شاهد بنفسك' : 'See it yourself'}</h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.items.map((item) => {
            const inner = (
              <>
                <span className={`h-1 w-10 rounded-full ${bar}`} aria-hidden="true" />
                <p className={`mt-5 text-[11px] font-bold uppercase tracking-[0.16em] ${data.accent}`}>
                  {pick(item.kind)}
                </p>
                <h3 className="mt-1.5 font-bold leading-snug text-slate-950 dark:text-white">
                  {pick(item.name)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pick(item.body)}
                </p>
                <p className="mt-5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                  {item.stack}
                </p>
                {(item.href || item.to) && (
                  <span className={`mt-2 inline-flex items-center gap-1.5 text-sm font-semibold ${data.accent}`}>
                    {ar ? 'افتح النموذج' : 'Open sample'}
                    {item.href ? (
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className={`h-4 w-4 ${isRTL ? '-scale-x-100' : ''}`} aria-hidden="true" />
                    )}
                  </span>
                )}
              </>
            );
            const cls = 'card card-hover flex flex-col p-6';
            if (item.to)
              return (
                <Link key={pick(item.name)} to={item.to} className={cls}>
                  {inner}
                </Link>
              );
            if (item.href)
              return (
                <a key={pick(item.name)} href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              );
            return (
              <div key={pick(item.name)} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
