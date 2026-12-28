import React, { useEffect } from 'react';
import SectorSamples from '../components/common/SectorSamples';
import { BookOpen, Download, Eye, Feather, FileText, Sparkles } from 'lucide-react';

const BOOK_PDF = '/books/ojonma-second-volume.pdf';
const BOOK_COVER = '/books/ojonma-second-volume-cover.jpg';
const BOOK1_PDF = '/books/ojonma-first-volume.pdf';
const BOOK1_COVER = '/books/ojonma-first-volume-cover.jpg';

const bnSerif = { fontFamily: "'Noto Serif Bengali', 'Hind Siliguri', serif" };
const bnSans = { fontFamily: "'Hind Siliguri', 'Noto Serif Bengali', sans-serif" };

const chapters = [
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
];

const chapters1 = [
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
];

export default function PublicationsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'FIAUS Publication | অজন্মা জীবনের ময়নাতদন্ত — দ্বিতীয় খণ্ড';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="bg-white dark:bg-navy-950 transition-colors">
      {/* Hero */}
      <section
        className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 72% 38%, rgba(198,160,92,0.16) 0%, rgba(198,160,92,0) 60%), linear-gradient(160deg, #07303a 0%, #04222a 45%, #02141a 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#c6a05c]/25" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            {/* Text */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.35em] uppercase text-[#d8c49a]">
                FIAUS Publication
              </p>
              <div className="mt-4 flex items-center justify-center lg:justify-start gap-3">
                <span className="h-px w-10 bg-[#c6a05c]/70" />
                <span className="block w-2 h-2 rotate-45 bg-[#c6a05c]" />
                <span className="h-px w-10 bg-[#c6a05c]/70" />
              </div>

              <h1
                style={bnSerif}
                className="mt-7 text-4xl sm:text-5xl xl:text-6xl font-bold leading-snug text-[#f3e5c3]"
              >
                অজন্মা জীবনের
                <br />
                ময়নাতদন্ত
              </h1>
              <p style={bnSerif} className="mt-5 text-xl sm:text-2xl text-[#e2c484]">
                দ্বিতীয় খণ্ড
              </p>
              <p style={bnSerif} className="mt-2 text-lg sm:text-xl text-[#e8dab8]/90">
                যে জীবন কখনো মরেনি
              </p>

              <p
                style={bnSans}
                className="mt-7 text-base sm:text-lg leading-relaxed text-[#d9e2e0]/85 max-w-xl mx-auto lg:mx-0"
              >
                দপ্তর বিলুপ্ত হওয়ার ঠিক এক বছর পর আরশাদ নিজের মৃত্যুর সংবাদ পেল —
                মৃত্যুর তারিখ আগামীকালের। সেখান থেকে শুরু স্মৃতি, পরিচয় আর
                সম্মতির এক অদ্ভুত যাত্রা, যেখানে প্রতিটি দরজার ওপারে অপেক্ষা করে
                এমন এক জীবন, যা কখনো জন্মায়নি — অথচ কখনো মরেওনি।
              </p>

              <p style={bnSerif} className="mt-6 text-lg text-[#f3e5c3]">
                ফাহাদ
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href={BOOK_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[#231a08] bg-gradient-to-b from-[#e6c98c] to-[#c6a05c] hover:from-[#efd49c] hover:to-[#d3ae6b] shadow-lg shadow-black/30 transition-all"
                >
                  <BookOpen className="w-5 h-5" />
                  <span style={bnSans}>এখনই পড়ুন</span>
                </a>
                <a
                  href={BOOK_PDF}
                  download="FIAUS_Ojonma_Second_Volume_Complete_Fahad.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[#f3e5c3] border border-[#c6a05c]/60 hover:bg-[#c6a05c]/10 transition-colors"
                >
                  <Download className="w-5 h-5" />
                  <span style={bnSans}>PDF ডাউনলোড</span>
                </a>
              </div>

              <div
                style={bnSans}
                className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm text-[#d8c49a]"
              >
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35 bg-white/5">১২৪ পৃষ্ঠা</span>
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35 bg-white/5">২০টি অধ্যায়</span>
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35 bg-white/5">বাংলা উপন্যাস</span>
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35 bg-white/5">PDF · ১.৩ MB</span>
              </div>
            </div>

            {/* Cover */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative group" style={{ perspective: '1200px' }}>
                <div className="absolute -inset-6 bg-[#c6a05c]/15 blur-3xl rounded-full pointer-events-none" />
                <img
                  src={BOOK_COVER}
                  alt="অজন্মা জীবনের ময়নাতদন্ত — দ্বিতীয় খণ্ড বইয়ের প্রচ্ছদ"
                  className="relative w-64 sm:w-80 xl:w-[22rem] rounded-r-md rounded-l-sm shadow-[24px_32px_60px_rgba(0,0,0,0.55)] ring-1 ring-[#c6a05c]/40 transition-transform duration-500 group-hover:-rotate-y-6"
                  style={{ transform: 'rotateY(-8deg)' }}
                  loading="eager"
                />
                <div className="absolute top-0 bottom-0 left-0 w-[6px] bg-gradient-to-r from-black/50 via-white/10 to-transparent rounded-l-sm pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedication */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Feather className="w-6 h-6 mx-auto text-[#c6a05c]" />
          <h2 style={bnSerif} className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
            উৎসর্গ
          </h2>
          <div style={bnSerif} className="mt-6 space-y-3 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            <p>আমার প্রথম ভালোবাসাকে—</p>
            <p>
              তোমাকে নিয়ে লেখা কোনো গল্পেরই
              <br />
              শেষ অধ্যায় লিখতে পারিনি।
            </p>
            <p>
              কিছু অনুভূতি হয়তো পূর্ণতা পাওয়ার জন্য নয়,
              <br />
              অনন্তকাল বেঁচে থাকার জন্য জন্মায়।
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-navy-900/60 border-y border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-[#a8843f] dark:text-[#d8c49a]">
              Contents
            </p>
            <h2 style={bnSerif} className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              অধ্যায়সমূহ
            </h2>
            <p style={bnSans} className="mt-3 text-slate-600 dark:text-slate-400">
              যেকোনো অধ্যায়ে ক্লিক করলেই বইয়ের সেই পৃষ্ঠা থেকে পড়া শুরু হবে।
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1">
            {chapters.map((ch) => (
              <li key={ch.page}>
                <a
                  href={`${BOOK_PDF}#page=${ch.page}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline gap-3 px-3 py-3 rounded-lg hover:bg-white dark:hover:bg-navy-850 hover:shadow-sm transition-all"
                >
                  <span style={bnSerif} className="shrink-0 w-8 text-right font-bold text-[#a8843f] dark:text-[#d8c49a]">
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

          <div className="mt-14 text-center">
            <a
              href={BOOK_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-[#0a3d47] hover:bg-[#0d4c59] dark:bg-[#c6a05c] dark:text-[#231a08] dark:hover:bg-[#d3ae6b] shadow-md transition-colors"
            >
              <Eye className="w-5 h-5" />
              <span style={bnSans}>পুরো বইটি পড়ুন</span>
            </a>
          </div>
        </div>
      </section>

      
      {/* First volume */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 flex justify-center">
              <img src={BOOK1_COVER} alt="অজন্মা জীবনের ময়নাতদন্ত — প্রথম খণ্ড বইয়ের প্রচ্ছদ" className="w-60 sm:w-72 rounded-r-md rounded-l-sm shadow-2xl ring-1 ring-[#c6a05c]/40" loading="lazy" />
            </div>
            <div className="lg:col-span-8 text-center lg:text-left">
              <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-[#a8843f] dark:text-[#d8c49a]">FIAUS Publication</p>
              <h2 style={bnSerif} className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">অজন্মা জীবনের ময়নাতদন্ত</h2>
              <p style={bnSerif} className="mt-3 text-xl text-[#a8843f] dark:text-[#e2c484]">প্রথম খণ্ড</p>
              <p style={bnSerif} className="mt-1 text-lg text-slate-600 dark:text-slate-300">যে জীবন জন্মায়নি</p>
              <p style={bnSans} className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0">
                দপ্তরে আরশাদের চাকরি, আয়নার ওপারের আরেক আরশাদ, মায়ের স্থগিত
                শিল্পীজীবন আর ইদ্রিসের তালিকা থেকে জন্ম নেওয়া এক অদ্ভুত দপ্তর —
                দ্বিতীয় খণ্ডের আগের গল্প, যেখানে সিদ্ধান্ত হয়: কাউকে ফিরে পাওয়ার
                জন্য অন্য কাউকে মুছে দেওয়া যাবে না।
              </p>
              <p style={bnSerif} className="mt-5 text-lg text-slate-900 dark:text-white">ফাহাদ</p>
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a href={BOOK1_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#0a3d47] hover:bg-[#0d4c59] dark:bg-[#c6a05c] dark:text-[#231a08] transition-colors">
                  <BookOpen className="w-5 h-5" /><span style={bnSans}>এখনই পড়ুন</span>
                </a>
                <a href={BOOK1_PDF} download="FIAUS_Ojonma_First_Volume_Fahad.pdf" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-[#f3e5c3] border border-[#c6a05c]/60 hover:bg-[#c6a05c]/10 transition-colors">
                  <Download className="w-5 h-5" /><span style={bnSans}>PDF ডাউনলোড</span>
                </a>
              </div>
              <div style={bnSans} className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35">১৬৯ পৃষ্ঠা</span>
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35">১৮টি অধ্যায়</span>
                <span className="px-3 py-1.5 rounded-full border border-[#c6a05c]/35">বাংলা উপন্যাস</span>
              </div>
              <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1 text-left">
                {chapters1.map((ch) => (
                  <li key={ch.page}>
                    <a href={`${BOOK1_PDF}#page=${ch.page}`} target="_blank" rel="noopener noreferrer" className="group flex items-baseline gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-850 transition-all">
                      <span style={bnSerif} className="shrink-0 w-8 text-right font-bold text-[#a8843f] dark:text-[#d8c49a]">{ch.n}</span>
                      <span style={bnSerif} className="text-base text-slate-800 dark:text-slate-100">{ch.title}</span>
                      <span className="flex-1 border-b border-dotted border-slate-300 dark:border-slate-700 translate-y-[-4px]" />
                      <span style={bnSans} className="shrink-0 text-sm text-slate-500 dark:text-slate-400">পৃ. {ch.page.toLocaleString('bn-BD')}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <SectorSamples sector="publications" />
      {/* About the publication */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-7 shadow-sm">
            <Sparkles className="w-6 h-6 text-[#a8843f] dark:text-[#d8c49a]" />
            <h3 className="mt-4 font-bold text-slate-900 dark:text-white tracking-wide">FIAUS PUBLICATION</h3>
            <p style={bnSans} className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              FIAUS-এর সাহিত্য প্রকাশনা বিভাগ। গল্প, উপন্যাস আর মানুষের
              অদৃশ্য জীবনের কথা পাঠকের কাছে পৌঁছে দেওয়াই এর কাজ।
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-7 shadow-sm">
            <Feather className="w-6 h-6 text-[#a8843f] dark:text-[#d8c49a]" />
            <h3 style={bnSerif} className="mt-4 font-bold text-slate-900 dark:text-white">
              লেখক: ফাহাদ
            </h3>
            <p style={bnSans} className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              প্রযুক্তি আর সাহিত্য — দুই জগতেই কাজ করেন। এই খণ্ডে তিনি
              লিখেছেন স্মৃতি বদলে দেওয়ার অধিকার কার, সেই প্রশ্নের গল্প।
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-7 shadow-sm">
            <FileText className="w-6 h-6 text-[#a8843f] dark:text-[#d8c49a]" />
            <h3 style={bnSerif} className="mt-4 font-bold text-slate-900 dark:text-white">
              বইয়ের তথ্য
            </h3>
            <ul style={bnSans} className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              <li>খণ্ড: দ্বিতীয় · অধ্যায় ১–২০</li>
              <li>পৃষ্ঠা: ১২৪ · ফরম্যাট: PDF</li>
              <li>প্রকাশক: FIAUS Publication</li>
              <li>ওয়েবসাইট: www.fiaus.com</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
