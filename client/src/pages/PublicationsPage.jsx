import React, { useEffect } from 'react';
import SectorSamples from '../components/common/SectorSamples';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, Download, Eye, Feather, FileText, ArrowRight } from 'lucide-react';

const bnSerif = { fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" };
const bnSans = { fontFamily: "'Hind Siliguri', 'Noto Serif Bengali', sans-serif" };

const volumes = [
  {
    id: 'volume-1',
    order: '১',
    label: 'প্রথম খণ্ড',
    subtitle: 'যে জীবন জন্মায়নি',
    pdf: '/books/ojonma-first-volume.pdf',
    cover: '/books/ojonma-first-volume-cover.jpg',
    downloadName: 'FIAUS_Ojonma_First_Volume_Fahad.pdf',
    pages: '১৬৯ পৃষ্ঠা',
    chapterCount: '১৮টি অধ্যায়',
    extra: 'বাংলা উপন্যাস',
    description:
      'দপ্তরে আরশাদের চাকরি, আয়নার ওপারের আরেক আরশাদ, মায়ের স্থগিত শিল্পীজীবন আর ইদ্রিসের তালিকা থেকে জন্ম নেওয়া এক অদ্ভুত দপ্তর — গল্পের শুরু এখানেই, যেখানে সিদ্ধান্ত হয়: কাউকে ফিরে পাওয়ার জন্য অন্য কাউকে মুছে দেওয়া যাবে না।',
    dedication: [
      'আমার প্রথম ভালোবাসাকে—',
      '',
      'এই গল্পের শুরুটা তোমাকে দিয়েই।',
      '',
      'তখন জানতাম না, কিছু মানুষ জীবনে আসে',
      'থেকে যাওয়ার জন্য নয়,',
      'সারা জীবন মনে থেকে যাওয়ার জন্য।',
    ],
    chapters: [
      { n: '১', title: 'নথি সংশোধনের কালি', page: 3 },
      { n: '২', title: 'যে জীবন জন্মায়নি', page: 12 },
      { n: '৩', title: 'বাবার খাতা', page: 21 },
      { n: '৪', title: 'মায়ের ছবি', page: 29 },
      { n: '৫', title: 'আয়নার ওপারের আরশাদ', page: 39 },
      { n: '৬', title: 'মৃত্যুসনদ', page: 48 },
      { n: '৭', title: 'মহরীন', page: 57 },
      { n: '৮', title: 'দুটি কাপ', page: 67 },
      { n: '৯', title: 'অদৃশ্য বাসিন্দারা', page: 76 },
      { n: '১০', title: 'তৃতীয় নাম', page: 85 },
      { n: '১১', title: 'ইদ্রিসের তালিকা', page: 93 },
      { n: '১২', title: 'স্থগিত শিল্পীজীবন', page: 100 },
      { n: '১৩', title: 'যে স্মৃতি আমার নয়', page: 109 },
      { n: '১৪', title: 'দুই দরজা', page: 120 },
      { n: '১৫', title: 'সাক্ষীরা', page: 131 },
      { n: '১৬', title: 'বিচারসভা', page: 142 },
      { n: '১৭', title: 'শেষ সিদ্ধান্ত', page: 152 },
      { n: '১৮', title: 'এক বছর নীরবতা', page: 161 },
    ],
  },
  {
    id: 'volume-2',
    order: '২',
    label: 'দ্বিতীয় খণ্ড',
    subtitle: 'যে জীবন কখনো মরেনি',
    pdf: '/books/ojonma-second-volume.pdf',
    cover: '/books/ojonma-second-volume-cover.jpg',
    downloadName: 'FIAUS_Ojonma_Second_Volume_Complete_Fahad.pdf',
    pages: '১২৪ পৃষ্ঠা',
    chapterCount: '২০টি অধ্যায়',
    extra: 'PDF · ১.৩ MB',
    description:
      'দপ্তর বিলুপ্ত হওয়ার ঠিক এক বছর পর আরশাদ নিজের মৃত্যুর সংবাদ পেল — মৃত্যুর তারিখ আগামীকালের। সেখান থেকে শুরু স্মৃতি, পরিচয় আর সম্মতির এক অদ্ভুত যাত্রা, যেখানে প্রতিটি দরজার ওপারে অপেক্ষা করে এমন এক জীবন, যা কখনো জন্মায়নি — অথচ কখনো মরেওনি।',
    dedication: [
      'আমার প্রথম ভালোবাসাকে—',
      '',
      'তোমাকে নিয়ে লেখা কোনো গল্পেরই',
      'শেষ অধ্যায় লিখতে পারিনি।',
      '',
      'কিছু অনুভূতি হয়তো পূর্ণতা পাওয়ার জন্য নয়,',
      'অনন্তকাল বেঁচে থাকার জন্য জন্মায়।',
    ],
    chapters: [
      { n: '১', title: 'মৃত দপ্তরের শেষ চিঠি', page: 3 },
      { n: '২', title: 'অপরিচিত মানুষের প্রতিকৃতি', page: 7 },
      { n: '৩', title: 'যে স্মৃতি আমার নয়', page: 13 },
      { n: '৪', title: 'মেহরীনের দ্বিতীয় জন্ম', page: 19 },
      { n: '৫', title: 'নীরার গোপন অতীত', page: 26 },
      { n: '৬', title: 'একটি শহরের অদৃশ্য বাসিন্দারা', page: 32 },
      { n: '৭', title: 'মায়ের শেষ চিত্রকর্ম', page: 38 },
      { n: '৮', title: 'ইদ্রিসের প্রত্যাবর্তন', page: 44 },
      { n: '৯', title: 'প্রথম ভালোবাসার অপ্রেরিত চিঠি', page: 51 },
      { n: '১০', title: 'যে মানুষটি জন্মাতে চায়নি', page: 57 },
      { n: '১১', title: 'স্মৃতির উত্তরাধিকার', page: 64 },
      { n: '১২', title: 'অস্তিত্বের বিচারসভা', page: 70 },
      { n: '১৩', title: 'হারিয়ে যাওয়া আগামীকাল', page: 78 },
      { n: '১৪', title: 'ভালোবাসার কোনো বিকল্প নেই', page: 84 },
      { n: '১৫', title: 'নিজের কাছে অপরিচিত', page: 90 },
      { n: '১৬', title: 'পৃথিবীর দ্বিতীয় সংস্করণ', page: 96 },
      { n: '১৭', title: 'অজন্মাদের শেষ সাক্ষ্য', page: 103 },
      { n: '১৮', title: 'ফিরে না আসার প্রতিশ্রুতি', page: 109 },
      { n: '১৯', title: 'মৃত্যুর পরও যে জীবন', page: 115 },
      { n: '২০', title: 'অনন্ত অসমাপ্তি', page: 120 },
    ],
  },
  {
    id: 'volume-3',
    order: '৩',
    label: 'তৃতীয় খণ্ড',
    subtitle: 'ময়নাতদন্তই শেষ',
    pdf: '/books/ojonma-third-volume.pdf',
    cover: '/books/ojonma-third-volume-cover.jpg',
    downloadName: 'FIAUS_Ojonma_Third_Volume_Fahad.pdf',
    pages: '১২৩ পৃষ্ঠা',
    chapterCount: '১২টি অধ্যায়',
    extra: 'শেষ খণ্ড',
    description:
      'দুই বছর পর এক শুক্রবার ইদ্রিস সাহেব এলেন না। যে মানুষ সবার ফাইল ঠিক করতেন, তাঁর নিজের নামের দুই বানান, বয়স অনুমান মাত্র, জন্মতারিখের ঘর ফাঁকা — আর শেষ পর্যন্ত সত্যিকারের এক ময়নাতদন্ত দিয়েই শেষ হয় অজন্মা জীবনের গল্প।',
    dedication: [
      'আমার প্রথম ভালোবাসাকে—',
      '',
      'এই গল্পের শুরুটা তোমাকে দিয়েই।',
      '',
      'তখন জানতাম না, কিছু মানুষ জীবনে আসে',
      'থেকে যাওয়ার জন্য নয়,',
      'সারা জীবন মনে থেকে যাওয়ার জন্য।',
    ],
    chapters: [
      { n: '১', title: 'শুক্রবারের খালি চেয়ার', page: 3 },
      { n: '২', title: 'হাসপাতালের ফোন', page: 14 },
      { n: '৩', title: 'লাশঘরের খাতা', page: 25 },
      { n: '৪', title: 'বয়স অনুমান মাত্র', page: 35 },
      { n: '৫', title: 'দুটি বানান', page: 46 },
      { n: '৬', title: 'মায়ের ছবিতে মুখ', page: 57 },
      { n: '৭', title: 'আলোর শেষ গল্প', page: 66 },
      { n: '৮', title: 'নীরার আপত্তি', page: 75 },
      { n: '৯', title: 'মহরীনের সাক্ষ্য', page: 84 },
      { n: '১০', title: 'অন্য শহর থেকে', page: 95 },
      { n: '১১', title: 'ময়নাতদন্তের প্রতিবেদন', page: 105 },
      { n: '১২', title: 'শেষ পৃষ্ঠা', page: 115 },
    ],
  },
];

const newBook = {
  id: 'prapoker-boyosh-sholo',
  title: 'প্রাপকের বয়স ষোলো',
  label: 'নতুন উপন্যাস',
  subtitle: 'একটি না-খোলা চিঠির গল্প',
  badge: 'নতুন বই · এক খণ্ডে শেষ',
  pdf: '/books/prapoker-boyosh-sholo.pdf',
  cover: '/books/prapoker-boyosh-sholo-cover.jpg',
  downloadName: 'FIAUS_Prapoker_Boyosh_Sholo_Fahad.pdf',
  pages: '৮৫ পৃষ্ঠা',
  chapterCount: '১২টি অধ্যায়',
  extra: 'বাংলা উপন্যাস',
  description:
    'খামের ওপর নাম নেই, ঠিকানা নেই — শুধু এক লাইন: প্রাপকের বয়স: ষোলো। আট বছর ধরে না-খোলা সেই চিঠি, নবম শ্রেণির প্রথম ভালোবাসা, আর একটা প্রশ্ন — চিঠির মালিক আসলে কে? যে লিখেছে, যাকে লেখা, নাকি সেই ষোলো বছর বয়সটা, যেটা আর কোনোদিন ফিরবে না?',
  dedication: [
    'ষোলো বছর বয়সটাকে—',
    '',
    'যে বয়সটা আর ফিরবে না,',
    'কিন্তু যার নামে লেখা চিঠিটা',
    'আজও খোলা হয়নি।',
  ],
  chapters: [
    { n: '১', title: 'খামের ওপর বয়স', page: 3 },
    { n: '২', title: 'নবম শ্রেণির জানুয়ারি', page: 10 },
    { n: '৩', title: 'ঝগড়ার পরের বন্ধুত্ব', page: 17 },
    { n: '৪', title: 'যে চিঠি লেখা হলো', page: 25 },
    { n: '৫', title: 'কাছের মানুষ', page: 31 },
    { n: '৬', title: 'অন্য নাম', page: 38 },
    { n: '৭', title: 'চিঠিটা দেওয়া হলো না', page: 46 },
    { n: '৮', title: 'আট বছর', page: 53 },
    { n: '৯', title: 'ফেরা', page: 59 },
    { n: '১০', title: 'দেখা', page: 66 },
    { n: '১১', title: 'মালিক কে', page: 74 },
    { n: '১২', title: 'প্রাপকের বয়স ষোলো', page: 80 },
  ],
};

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-10 bg-[#c6a05c]/70" />
      <span className="block w-2 h-2 rotate-45 bg-[#c6a05c]" />
      <span className="h-px w-10 bg-[#c6a05c]/70" />
    </div>
  );
}

function VolumeSection({ volume, shaded }) {
  return (
    <section
      id={volume.id}
      className={`scroll-mt-24 py-14 sm:py-20 ${shaded ? 'border-y border-[#e7dcc3] bg-[#f7f1e3] dark:border-slate-800/70 dark:bg-navy-900/60' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Cover */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <a href={volume.pdf} target="_blank" rel="noopener noreferrer" aria-label={`${volume.title || 'অজন্মা জীবনের ময়নাতদন্ত'} ${volume.label} পড়ুন`} className="group block rounded-[4px] border border-[#d9c9a3] bg-gradient-to-b from-white to-[#f7f1e3] p-2.5 shadow-[0_24px_48px_-16px_rgba(4,34,42,0.35)] transition duration-300 ease-standard hover:-translate-y-1 hover:shadow-[0_32px_56px_-18px_rgba(4,34,42,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f] focus-visible:ring-offset-4 dark:border-[#c6a05c]/40 dark:from-navy-850 dark:to-navy-900 dark:focus-visible:ring-offset-navy-950">
              <span className="book-cover block overflow-hidden">
                <img
                  src={volume.cover}
                  alt={`${volume.title || 'অজন্মা জীবনের ময়নাতদন্ত'} — ${volume.label} বইয়ের প্রচ্ছদ, লেখক ফাহাদ`}
                  width="660"
                  height="1020"
                  className="aspect-[11/17] w-56 object-cover sm:w-64"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </a>
            <span
              style={bnSans}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#c6a05c]/10 px-4 py-1.5 text-sm font-semibold text-[#7c5c22] ring-1 ring-inset ring-[#c6a05c]/50 dark:text-[#e2c484]"
            >
              {volume.badge || `খণ্ড ${volume.order} / ৩`}
            </span>
          </div>

          {/* Details */}
          <div className="lg:col-span-8 text-center lg:text-left">
            <p className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#8a6a2f] dark:text-[#d8c49a]">
              FIAUS Publication
            </p>
            <h2 style={bnSerif} className="mt-4 text-3xl sm:text-[2.6rem] font-bold leading-[1.35] text-slate-900 dark:text-white">
              {volume.title || 'অজন্মা জীবনের ময়নাতদন্ত'}
            </h2>
            <p style={bnSerif} className="mt-3 text-2xl text-[#a8843f] dark:text-[#e2c484]">{volume.label}</p>
            <p style={bnSerif} className="mt-1 text-lg text-slate-600 dark:text-slate-300">{volume.subtitle}</p>

            <p style={bnSans} className="mt-5 text-base sm:text-lg leading-[1.85] text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
              {volume.description}
            </p>
            <p style={bnSerif} className="mt-6 flex items-center justify-center gap-3 text-lg font-semibold text-slate-900 dark:text-white lg:justify-start">
              <span className="h-px w-8 bg-[#c6a05c]" aria-hidden="true" /> ফাহাদ
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
              <a
                href={volume.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold btn-lg w-full sm:w-auto"
              >
                <BookOpen className="w-5 h-5" />
                <span style={bnSans}>এখনই পড়ুন</span>
              </a>
              <a
                href={volume.pdf}
                download={volume.downloadName}
                className="btn-gold-outline btn-lg w-full sm:w-auto"
              >
                <Download className="w-5 h-5" />
                <span style={bnSans}>PDF ডাউনলোড</span>
              </a>
            </div>

            <div style={bnSans} className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              {[volume.pages, volume.chapterCount, volume.extra].map((meta) => (
                <span key={meta} className="rounded-full border border-[#d9c9a3] bg-white/70 px-3.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-navy-900/60">{meta}</span>
              ))}
            </div>

            {/* Dedication */}
            <div className="mt-10 max-w-2xl rounded-e-2xl border-s-2 border-[#c6a05c] bg-[#c6a05c]/[0.06] px-6 py-6 text-left dark:bg-[#c6a05c]/[0.05]">
              <div className="flex items-center gap-2 text-[#8a6a2f] dark:text-[#d8c49a]">
                <Feather className="w-5 h-5" />
                <h3 style={bnSerif} className="text-lg font-bold">উৎসর্গ</h3>
              </div>
              <div style={bnSerif} className="mt-4 text-base sm:text-lg leading-[1.9] text-slate-700 dark:text-slate-300">
                {volume.dedication.map((line, i) =>
                  line === '' ? <div key={i} className="h-3" /> : <p key={i}>{line}</p>
                )}
              </div>
            </div>

            {/* Chapters */}
            <h3 style={bnSerif} className="mt-12 text-2xl font-bold text-slate-900 dark:text-white">
              অধ্যায়সমূহ
            </h3>
            <p style={bnSans} className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              যেকোনো অধ্যায়ে ক্লিক করলেই বইয়ের সেই পৃষ্ঠা থেকে পড়া শুরু হবে।
            </p>
            <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-left">
              {volume.chapters.map((ch) => (
                <li key={ch.page}>
                  <a
                    href={`${volume.pdf}#page=${ch.page}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-baseline gap-3 rounded-lg px-3 py-2.5 transition duration-200 ease-standard hover:translate-x-1 hover:bg-[#c6a05c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f]"
                  >
                    <span style={bnSerif} className="shrink-0 w-8 text-right font-bold text-[#8a6a2f] dark:text-[#d8c49a]">
                      {ch.n}
                    </span>
                    <span style={bnSerif} className="text-base sm:text-lg text-slate-800 dark:text-slate-100 group-hover:text-[#8a6a2f] dark:group-hover:text-[#e2c484] transition-colors">
                      {ch.title}
                    </span>
                    <span className="min-w-4 flex-1 border-b border-dotted border-[#c6a05c]/50 dark:border-slate-700 translate-y-[-4px]" />
                    <span style={bnSans} className="shrink-0 text-sm tabular-nums text-slate-500 dark:text-slate-400">
                      পৃ. {ch.page.toLocaleString('bn-BD')}
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-10 text-center lg:text-left">
              <a
                href={volume.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg w-full bg-[#0a3d47] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_14px_30px_-16px_rgba(10,61,71,0.8)] hover:-translate-y-px hover:bg-[#0d4c59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f] focus-visible:ring-offset-2 dark:bg-[#c6a05c] dark:text-[#231a08] dark:hover:bg-[#d3ae6b] dark:focus-visible:ring-offset-navy-950 sm:w-auto"
              >
                <Eye className="w-5 h-5" />
                <span style={bnSans}>পুরো বইটি পড়ুন</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PublicationsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'FIAUS Publication | প্রাপকের বয়স ষোলো ও অজন্মা জীবনের ময়নাতদন্ত — ফাহাদ';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="bg-[#fffdf7] dark:bg-navy-950 transition-colors">
      {/* Publications banner — unique to this page */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0b0f1e] via-[#101736] to-[#1a1033]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#c6a05c]/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#7c3aed]/25 blur-3xl" />
          <span style={bnSerif} className="absolute top-20 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[7rem] font-bold leading-none text-white/[0.04] sm:text-[11rem]">
            প্রকাশনা
          </span>
          <span className="absolute inset-x-8 top-28 hidden h-px bg-gradient-to-r from-transparent via-[#c6a05c]/40 to-transparent sm:block" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-2 sm:pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#d9e2e0]/70">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            <span aria-current="page" className="text-[#e8dab8]">Publications</span>
          </nav>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-10 sm:pb-16 text-center">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.38em] uppercase text-[#d8c49a]">
            FIAUS Publication
          </p>
          <div className="mt-4"><GoldDivider /></div>
          <h1 style={bnSerif} className="mt-6 text-[2.7rem] sm:text-6xl xl:text-[4.4rem] font-bold leading-[1.32] text-[#f3e5c3] [text-shadow:0_2px_30px_rgba(198,160,92,0.25)]">
            গল্পের ঠিকানা
          </h1>
          <p style={bnSans} className="mt-5 text-base sm:text-lg leading-[1.85] text-[#e6e2f2]/90 max-w-2xl mx-auto">
            ফাহাদ-এর দুটি উপন্যাস, আলাদা আলাদা জগৎ — একদিকে তিন খণ্ডের
            অজন্মা জীবনের ময়নাতদন্ত, অন্যদিকে নতুন বই প্রাপকের বয়স ষোলো।
            যেটা পড়তে চান, সেটা বেছে নিন।
          </p>
          <p style={bnSerif} className="mt-5 text-lg text-[#f3e5c3]">— ফাহাদ —</p>
          <ul style={bnSans} className="mx-auto mt-7 flex max-w-xl flex-wrap items-center justify-center gap-2.5 text-sm font-semibold text-[#e8dab8]">
            {['২টি বই', '৬২টি অধ্যায়', '৫০১ পৃষ্ঠা', 'PDF — বিনামূল্যে পড়ুন'].map((chip) => (
              <li key={chip} className="rounded-full border border-[#c6a05c]/45 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm">{chip}</li>
            ))}
          </ul>

          {/* Book selector — separate option per book */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 text-left sm:grid-cols-2">
            <a href="#ojonma" className="group rounded-3xl border border-[#c6a05c]/40 bg-white/[0.05] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#c6a05c]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a05c]">
              <div className="flex items-end gap-3">
                {volumes.map((v) => (
                  <img key={v.id} src={v.cover} alt={`অজন্মা জীবনের ময়নাতদন্ত — ${v.label} বইয়ের প্রচ্ছদ`} width="660" height="1020" loading="eager" className="aspect-[11/17] w-20 rounded object-cover shadow-[0_18px_36px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/20 sm:w-24" />
                ))}
              </div>
              <h2 style={bnSerif} className="mt-6 text-2xl font-bold leading-snug text-[#f3e5c3]">অজন্মা জীবনের ময়নাতদন্ত</h2>
              <p style={bnSans} className="mt-2 text-sm leading-relaxed text-[#e6e2f2]/85">তিন খণ্ডের উপন্যাস · ৫০টি অধ্যায় · ৪১৬ পৃষ্ঠা</p>
              <span style={bnSans} className="mt-5 inline-flex items-center gap-2 font-bold text-[#e2c484]">এই বইটা পড়ুন <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
            </a>
            <a href="#prapoker-boyosh-sholo" className="group relative rounded-3xl border border-white/25 bg-white/[0.05] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#e2c484]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a05c]">
              <span style={bnSans} className="absolute right-5 top-5 rounded-full bg-[#b91c1c] px-3 py-1 text-xs font-bold text-white shadow">নতুন বই</span>
              <img src={newBook.cover} alt="প্রাপকের বয়স ষোলো বইয়ের প্রচ্ছদ, লেখক ফাহাদ" width="660" height="1020" loading="eager" fetchPriority="high" className="aspect-[11/17] w-28 rounded object-cover shadow-[0_18px_36px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/20 sm:w-32" />
              <h2 style={bnSerif} className="mt-6 text-2xl font-bold leading-snug text-white">প্রাপকের বয়স ষোলো</h2>
              <p style={bnSans} className="mt-2 text-sm leading-relaxed text-[#e6e2f2]/85">এক খণ্ডে শেষ · ১২টি অধ্যায় · ৮৫ পৃষ্ঠা · একটি না-খোলা চিঠির গল্প</p>
              <span style={bnSans} className="mt-5 inline-flex items-center gap-2 font-bold text-[#e2c484]">নতুন বইটা পড়ুন <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
            </a>
          </div>
        </div>
      </section>

      {/* Book 1: Ojonma trilogy — its own covers */}
      <section id="ojonma" className="scroll-mt-24 bg-[#04222a] py-12 text-center">
        <p className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#d8c49a]">FIAUS Publication · বই ১</p>
        <h2 style={bnSerif} className="mt-3 px-4 text-3xl sm:text-4xl font-bold text-[#f3e5c3]">অজন্মা জীবনের ময়নাতদন্ত</h2>
        <p style={bnSans} className="mx-auto mt-3 max-w-xl px-4 text-[#d9e2e0]/85">তিন খণ্ডের উপন্যাস — প্রথম খণ্ড থেকে পড়া শুরু করুন।</p>
      </section>
      <VolumeSection volume={volumes[0]} shaded={false} />
      <VolumeSection volume={volumes[1]} shaded />
      <VolumeSection volume={volumes[2]} shaded={false} />

      {/* Book 2: Prapoker Boyosh Sholo — its own cover */}
      <section className="bg-[#0b0f1e] py-12 text-center">
        <p className="text-[11px] font-bold tracking-[0.35em] uppercase text-[#d8c49a]">FIAUS Publication · বই ২ · নতুন</p>
        <h2 style={bnSerif} className="mt-3 px-4 text-3xl sm:text-4xl font-bold text-white">প্রাপকের বয়স ষোলো</h2>
        <p style={bnSans} className="mx-auto mt-3 max-w-xl px-4 text-[#e6e2f2]/85">এক খণ্ডেই শেষ — একটি না-খোলা চিঠির গল্প।</p>
      </section>
      <VolumeSection volume={newBook} shaded />

      <SectorSamples sector="publications" />

      {/* About the publication */}
      <section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="group rounded-2xl border border-[#e7dcc3] bg-gradient-to-b from-white to-[#fbf6ea] p-7 shadow-[0_1px_2px_rgba(10,61,71,0.05),0_16px_36px_-24px_rgba(10,61,71,0.35)] transition duration-300 ease-standard hover:-translate-y-[3px] hover:border-[#c6a05c]/60 dark:border-slate-800 dark:from-navy-850 dark:to-navy-900">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a05c]/40 bg-[#c6a05c]/10 text-[#8a6a2f] dark:text-[#d8c49a]">
              <BookOpen className="w-5 h-5" />
            </span>
            <h3 className="mt-5 text-sm font-extrabold uppercase tracking-[0.14em] text-slate-900 dark:text-white">FIAUS Publication</h3>
            <p style={bnSans} className="mt-2.5 text-sm leading-[1.85] text-slate-600 dark:text-slate-300">
              FIAUS-এর সাহিত্য প্রকাশনা বিভাগ। গল্প, উপন্যাস আর মানুষের
              অদৃশ্য জীবনের কথা পাঠকের কাছে পৌঁছে দেওয়াই এর কাজ।
            </p>
          </div>
          <div className="group rounded-2xl border border-[#e7dcc3] bg-gradient-to-b from-white to-[#fbf6ea] p-7 shadow-[0_1px_2px_rgba(10,61,71,0.05),0_16px_36px_-24px_rgba(10,61,71,0.35)] transition duration-300 ease-standard hover:-translate-y-[3px] hover:border-[#c6a05c]/60 dark:border-slate-800 dark:from-navy-850 dark:to-navy-900">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a05c]/40 bg-[#c6a05c]/10 text-[#8a6a2f] dark:text-[#d8c49a]">
              <Feather className="w-5 h-5" />
            </span>
            <h3 style={bnSerif} className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              লেখক: ফাহাদ
            </h3>
            <p style={bnSans} className="mt-2.5 text-sm leading-[1.85] text-slate-600 dark:text-slate-300">
              প্রযুক্তি আর সাহিত্য — দুই জগতেই কাজ করেন। এই উপন্যাসে তিনি
              লিখেছেন স্মৃতি বদলে দেওয়ার অধিকার কার, সেই প্রশ্নের গল্প।
            </p>
          </div>
          <div className="group rounded-2xl border border-[#e7dcc3] bg-gradient-to-b from-white to-[#fbf6ea] p-7 shadow-[0_1px_2px_rgba(10,61,71,0.05),0_16px_36px_-24px_rgba(10,61,71,0.35)] transition duration-300 ease-standard hover:-translate-y-[3px] hover:border-[#c6a05c]/60 dark:border-slate-800 dark:from-navy-850 dark:to-navy-900">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a05c]/40 bg-[#c6a05c]/10 text-[#8a6a2f] dark:text-[#d8c49a]">
              <FileText className="w-5 h-5" />
            </span>
            <h3 style={bnSerif} className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              বইয়ের তথ্য
            </h3>
            <ul style={bnSans} className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <li>প্রথম খণ্ড: অধ্যায় ১–১৮ · পৃষ্ঠা ১৬৯</li>
              <li>দ্বিতীয় খণ্ড: অধ্যায় ১–২০ · পৃষ্ঠা ১২৪</li>
              <li>তৃতীয় খণ্ড: অধ্যায় ১–১২ · পৃষ্ঠা ১২৩</li>
              <li>প্রাপকের বয়স ষোলো: অধ্যায় ১–১২ · পৃষ্ঠা ৮৫</li>
              <li>ফরম্যাট: PDF</li>
              <li>প্রকাশক: FIAUS Publication</li>
              <li>ওয়েবসাইট: www.fiaus.com</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
