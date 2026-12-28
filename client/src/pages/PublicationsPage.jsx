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
];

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
      className={`scroll-mt-28 py-16 sm:py-20 ${shaded ? 'bg-slate-50 dark:bg-navy-900/60 border-y border-slate-200/70 dark:border-slate-800/70' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Cover */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <a href={volume.pdf} target="_blank" rel="noopener noreferrer" aria-label={`${volume.label} পড়ুন`} className="block border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-3 shadow-[0_18px_40px_rgba(4,34,42,0.18)]">
              <img
                src={volume.cover}
                alt={`অজন্মা জীবনের ময়নাতদন্ত — ${volume.label} বইয়ের প্রচ্ছদ`}
                width="660"
                height="1020"
                className="w-56 sm:w-64 h-auto"
                loading="lazy"
                decoding="async"
              />
            </a>
            <span
              style={bnSans}
              className="mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-semibold text-[#7c5c22] dark:text-[#e2c484] border border-[#c6a05c]/60"
            >
              খণ্ড {volume.order} / ২
            </span>
          </div>

          {/* Details */}
          <div className="lg:col-span-8 text-center lg:text-left">
            <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-[#8a6a2f] dark:text-[#d8c49a]">
              FIAUS Publication
            </p>
            <h2 style={bnSerif} className="mt-4 text-3xl sm:text-4xl font-bold leading-snug text-slate-900 dark:text-white">
              অজন্মা জীবনের ময়নাতদন্ত
            </h2>
            <p style={bnSerif} className="mt-3 text-2xl text-[#a8843f] dark:text-[#e2c484]">{volume.label}</p>
            <p style={bnSerif} className="mt-1 text-lg text-slate-600 dark:text-slate-300">{volume.subtitle}</p>

            <p style={bnSans} className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
              {volume.description}
            </p>
            <p style={bnSerif} className="mt-5 text-lg text-slate-900 dark:text-white">ফাহাদ</p>

            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href={volume.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-semibold text-[#231a08] bg-[#c6a05c] hover:bg-[#d3ae6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-950 transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                <span style={bnSans}>এখনই পড়ুন</span>
              </a>
              <a
                href={volume.pdf}
                download={volume.downloadName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-semibold text-[#0a3d47] dark:text-[#f3e5c3] border border-[#a8843f]/70 hover:bg-[#c6a05c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f] transition-colors"
              >
                <Download className="w-5 h-5" />
                <span style={bnSans}>PDF ডাউনলোড</span>
              </a>
            </div>

            <div style={bnSans} className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
              <span className="px-3 py-1.5 border border-slate-300 dark:border-slate-700">{volume.pages}</span>
              <span className="px-3 py-1.5 border border-slate-300 dark:border-slate-700">{volume.chapterCount}</span>
              <span className="px-3 py-1.5 border border-slate-300 dark:border-slate-700">{volume.extra}</span>
            </div>

            {/* Dedication */}
            <div className="mt-10 border-s-2 border-[#c6a05c] ps-6 py-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-[#8a6a2f] dark:text-[#d8c49a]">
                <Feather className="w-5 h-5" />
                <h3 style={bnSerif} className="text-lg font-bold">উৎসর্গ</h3>
              </div>
              <div style={bnSerif} className="mt-4 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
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
            <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1 text-left">
              {volume.chapters.map((ch) => (
                <li key={ch.page}>
                  <a
                    href={`${volume.pdf}#page=${ch.page}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline gap-3 px-3 py-2.5 hover:bg-[#c6a05c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f] transition-colors"
                  >
                    <span style={bnSerif} className="shrink-0 w-8 text-right font-bold text-[#8a6a2f] dark:text-[#d8c49a]">
                      {ch.n}
                    </span>
                    <span style={bnSerif} className="text-base sm:text-lg text-slate-800 dark:text-slate-100 group-hover:text-[#8a6a2f] dark:group-hover:text-[#e2c484] transition-colors">
                      {ch.title}
                    </span>
                    <span className="flex-1 border-b border-dotted border-slate-300 dark:border-slate-700 translate-y-[-4px]" />
                    <span style={bnSans} className="shrink-0 text-sm text-slate-500 dark:text-slate-400">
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
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-white bg-[#0a3d47] hover:bg-[#0d4c59] dark:bg-[#c6a05c] dark:text-[#231a08] dark:hover:bg-[#d3ae6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8843f] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-950 transition-colors"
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
    document.title = 'FIAUS Publication | অজন্মা জীবনের ময়নাতদন্ত — প্রথম ও দ্বিতীয় খণ্ড';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="bg-white dark:bg-navy-950 transition-colors">
      {/* Series hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#03181e] via-[#04222a] to-[#07303a]">
        {/* Literary backdrop: gold glow + oversized Bengali watermark */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-24 h-80 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-[#c6a05c]/15 blur-3xl" />
          <span style={bnSerif} className="absolute -top-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[11rem] font-bold leading-none text-white/[0.04] sm:text-[15rem]">
            অজন্মা
          </span>
          <span className="absolute inset-x-8 top-24 hidden h-px bg-gradient-to-r from-transparent via-[#c6a05c]/40 to-transparent sm:block" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-10 sm:pb-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#d9e2e0]/70">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            <span aria-current="page" className="text-[#e8dab8]">Publications</span>
          </nav>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.35em] uppercase text-[#d8c49a]">
            FIAUS Publication
          </p>
          <div className="mt-4">
            <GoldDivider />
          </div>

          <h1 style={bnSerif} className="mt-7 text-4xl sm:text-5xl xl:text-6xl font-bold leading-snug text-[#f3e5c3]">
            অজন্মা জীবনের
            <br />
            ময়নাতদন্ত
          </h1>
          <p style={bnSerif} className="mt-5 text-xl sm:text-2xl text-[#e2c484]">
            দুই খণ্ডের উপন্যাস
          </p>
          <p style={bnSans} className="mt-6 text-base sm:text-lg leading-relaxed text-[#d9e2e0]/85 max-w-2xl mx-auto">
            যে জীবন জন্মায়নি, তার গল্প থেকে শুরু — আর যে জীবন কখনো মরেনি,
            সেখানে গিয়ে শেষ। প্রথম খণ্ড থেকে পড়া শুরু করুন, তারপর দ্বিতীয় খণ্ড।
          </p>
          <p style={bnSerif} className="mt-6 text-lg text-[#f3e5c3]">— ফাহাদ —</p>
          <blockquote style={bnSerif} className="mx-auto mt-8 max-w-xl text-lg italic leading-relaxed text-[#e8dab8]/90 sm:text-xl">
            “কিছু মানুষ জীবনে আসে থেকে যাওয়ার জন্য নয়,
            সারা জীবন মনে থেকে যাওয়ার জন্য।”
          </blockquote>
          <ul style={bnSans} className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-sm font-semibold text-[#e8dab8]">
            {['২ খণ্ড', '৩৮টি অধ্যায়', '২৯৩ পৃষ্ঠা', 'PDF — বিনামূল্যে পড়ুন'].map((chip) => (
              <li key={chip} className="border border-[#c6a05c]/50 bg-white/[0.03] px-3.5 py-1.5">{chip}</li>
            ))}
          </ul>

          {/* Both covers, in order */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-8 lg:gap-14">
            {volumes.map((volume, idx) => (
              <React.Fragment key={volume.id}>
                {idx > 0 && (
                  <ArrowRight className="hidden sm:block w-8 h-8 shrink-0 text-[#c6a05c]/80 rotate-90 sm:rotate-0" />
                )}
                <a href={`#${volume.id}`} className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a05c] focus-visible:ring-offset-4 focus-visible:ring-offset-[#04222a]">
                  <span className={`block border border-[#c6a05c]/60 bg-[#07303a] p-2.5 shadow-[0_35px_60px_rgba(0,0,0,0.55)] ring-1 ring-black/40 transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-1.5 ${idx === 0 ? '-rotate-2' : 'rotate-2'}`}>
                    <span className="block border border-[#c6a05c]/30 p-1">
                      <img
                        src={volume.cover}
                        alt={`অজন্মা জীবনের ময়নাতদন্ত — ${volume.label} বইয়ের প্রচ্ছদ`}
                        width="660"
                        height="1020"
                        className="w-52 sm:w-64 xl:w-72 h-auto"
                        loading="eager"
                        decoding="async"
                      />
                    </span>
                  </span>
                  <span aria-hidden="true" className="mt-5 h-px w-56 bg-gradient-to-r from-transparent via-[#c6a05c]/70 to-transparent sm:w-72" />
                  <span style={bnSerif} className="mt-6 text-xl font-bold text-[#f3e5c3] group-hover:text-[#e2c484] transition-colors">
                    {volume.label}
                  </span>
                  <span style={bnSerif} className="mt-1 text-base text-[#e8dab8]/90">{volume.subtitle}</span>
                  <span style={bnSans} className="mt-3 text-sm text-[#d8c49a]">
                    {volume.pages} · {volume.chapterCount}
                  </span>
                </a>
              </React.Fragment>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
            <a
              href={volumes[0].pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-semibold text-[#231a08] bg-[#c6a05c] hover:bg-[#d3ae6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              <span style={bnSans}>প্রথম খণ্ড থেকে পড়া শুরু করুন</span>
            </a>
            <a
              href="#volume-2"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-semibold text-[#f3e5c3] border border-[#c6a05c]/70 hover:bg-[#c6a05c]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            >
              <span style={bnSans}>দ্বিতীয় খণ্ডে যান</span>
            </a>
          </div>
        </div>
      </section>

      {/* Volumes in reading order */}
      <VolumeSection volume={volumes[0]} shaded={false} />
      <VolumeSection volume={volumes[1]} shaded />

      <SectorSamples sector="publications" />

      {/* About the publication */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-t-2 border-[#0a3d47] dark:border-[#c6a05c] pt-7">
            <BookOpen className="w-6 h-6 text-[#8a6a2f] dark:text-[#d8c49a]" />
            <h3 className="mt-4 font-bold text-slate-900 dark:text-white tracking-wide">FIAUS PUBLICATION</h3>
            <p style={bnSans} className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              FIAUS-এর সাহিত্য প্রকাশনা বিভাগ। গল্প, উপন্যাস আর মানুষের
              অদৃশ্য জীবনের কথা পাঠকের কাছে পৌঁছে দেওয়াই এর কাজ।
            </p>
          </div>
          <div className="border-t-2 border-[#0a3d47] dark:border-[#c6a05c] pt-7">
            <Feather className="w-6 h-6 text-[#8a6a2f] dark:text-[#d8c49a]" />
            <h3 style={bnSerif} className="mt-4 font-bold text-slate-900 dark:text-white">
              লেখক: ফাহাদ
            </h3>
            <p style={bnSans} className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              প্রযুক্তি আর সাহিত্য — দুই জগতেই কাজ করেন। এই উপন্যাসে তিনি
              লিখেছেন স্মৃতি বদলে দেওয়ার অধিকার কার, সেই প্রশ্নের গল্প।
            </p>
          </div>
          <div className="border-t-2 border-[#0a3d47] dark:border-[#c6a05c] pt-7">
            <FileText className="w-6 h-6 text-[#8a6a2f] dark:text-[#d8c49a]" />
            <h3 style={bnSerif} className="mt-4 font-bold text-slate-900 dark:text-white">
              বইয়ের তথ্য
            </h3>
            <ul style={bnSans} className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <li>প্রথম খণ্ড: অধ্যায় ১–১৮ · পৃষ্ঠা ১৬৯</li>
              <li>দ্বিতীয় খণ্ড: অধ্যায় ১–২০ · পৃষ্ঠা ১২৪</li>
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
