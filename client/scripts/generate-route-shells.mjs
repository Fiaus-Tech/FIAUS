// Per-route static shells for social/SEO meta.
//
// The SPA serves one index.html for every route, so link crawlers
// (Facebook, WhatsApp, X, ...) saw the same og:image everywhere —
// previously the book cover, even for the homepage. After `vite build`
// this script copies dist/index.html to dist/<route>.html with that
// route's title/description/canonical/OG/Twitter tags swapped in.
// vercel.json rewrites /travel -> /travel.html etc. (before the SPA
// fallback), so crawlers get correct meta while React Router still
// boots from the same bundle and renders the matching page.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const SITE = 'https://www.fiaus.com';
const OG = (name) => `${SITE}/assets/og/${name}.jpg`;

const HOME_DESC =
  'FIAUS Tech designs and builds websites, web apps and mobile apps in English and Arabic. Specialist sectors: POS systems for retail, FIAUS Travel Agency, and FIAUS Publication books.';

// Book structured data + static cover markup for /publications.
// The page is a React SPA, so the initial HTML Google/AI crawlers fetch
// contained no <img> and no Book schema — search image panels filled the
// gap with unrelated Bengali book covers. These give crawlers the real
// covers, titles and author without needing JS rendering.
const BOOK = (volume, label, subtitle, pages) => ({
  '@type': 'Book',
  name: `অজন্মা জীবনের ময়নাতদন্ত — ${label}: ${subtitle}`,
  alternateName: `Ojonma Jiboner Moyontodonto — ${volume === 1 ? 'First' : volume === 2 ? 'Second' : 'Third'} Volume`,
  author: { '@type': 'Person', name: 'ফাহাদ', alternateName: 'Fahad' },
  publisher: { '@type': 'Organization', name: 'FIAUS Publication', url: `${SITE}/publications` },
  inLanguage: 'bn',
  bookFormat: 'https://schema.org/EBook',
  genre: 'বাংলা উপন্যাস',
  numberOfPages: pages,
  image: `${SITE}/books/ojonma-${volume === 1 ? 'first' : volume === 2 ? 'second' : 'third'}-volume-cover.jpg`,
  url: `${SITE}/publications#volume-${volume}`,
  isPartOf: { '@type': 'BookSeries', name: 'অজন্মা জীবনের ময়নাতদন্ত', url: `${SITE}/publications` },
  position: volume,
  workExample: {
    '@type': 'Book',
    bookFormat: 'https://schema.org/EBook',
    url: `${SITE}/books/ojonma-${volume === 1 ? 'first' : volume === 2 ? 'second' : 'third'}-volume.pdf`,
  },
});
const PUBLICATIONS_HEAD = `
    <meta property="og:image:secure_url" content="${SITE}/assets/og/publications.jpg" />
    <link rel="image_src" href="${SITE}/books/ojonma-second-volume-cover.jpg" />
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BookSeries',
          name: 'অজন্মা জীবনের ময়নাতদন্ত',
          alternateName: 'Ojonma Jiboner Moyontodonto',
          author: { '@type': 'Person', name: 'ফাহাদ', alternateName: 'Fahad' },
          publisher: { '@type': 'Organization', name: 'FIAUS Publication' },
          inLanguage: 'bn',
          url: `${SITE}/publications`,
          image: [
            `${SITE}/books/ojonma-first-volume-cover.jpg`,
                        `${SITE}/books/ojonma-second-volume-cover.jpg`,
            `${SITE}/books/ojonma-third-volume-cover.jpg`,
          ],
          hasPart: [
            BOOK(1, 'প্রথম খণ্ড', 'যে জীবন জন্মায়নি', 169),
            BOOK(2, 'দ্বিতীয় খণ্ড', 'যে জীবন কখনো মরেনি', 124),
            BOOK(3, 'তৃতীয় খণ্ড', 'ময়নাতদন্তই শেষ', 123),
          ],
        },
        {
          '@type': 'Book',
          name: 'প্রাপকের বয়স ষোলো',
          alternateName: 'Prapoker Boyosh Sholo',
          author: { '@type': 'Person', name: 'ফাহাদ', alternateName: 'Fahad' },
          publisher: { '@type': 'Organization', name: 'FIAUS Publication', url: `${SITE}/publications` },
          inLanguage: 'bn',
          bookFormat: 'https://schema.org/EBook',
          genre: 'বাংলা উপন্যাস',
          numberOfPages: 85,
          image: `${SITE}/books/prapoker-boyosh-sholo-cover.jpg`,
          url: `${SITE}/publications#prapoker-boyosh-sholo`,
          workExample: {
            '@type': 'Book',
            bookFormat: 'https://schema.org/EBook',
            url: `${SITE}/books/prapoker-boyosh-sholo.pdf`,
          },
        },
      ],
    })}</script>`;
const PUBLICATIONS_NOSCRIPT = `<noscript><main><h1>অজন্মা জীবনের ময়নাতদন্ত — ফাহাদ</h1><p>ফাহাদ-এর বাংলা উপন্যাস অজন্মা জীবনের ময়নাতদন্তের তিন খণ্ড ও নতুন বই প্রাপকের বয়স ষোলো, FIAUS Publication থেকে বিনামূল্যে পড়ুন।</p><figure><img src="/books/ojonma-first-volume-cover.jpg" alt="অজন্মা জীবনের ময়নাতদন্ত — প্রথম খণ্ড বইয়ের প্রচ্ছদ, লেখক ফাহাদ" width="660" height="1020" /><figcaption>অজন্মা জীবনের ময়নাতদন্ত — প্রথম খণ্ড: যে জীবন জন্মায়নি</figcaption></figure><figure><img src="/books/ojonma-second-volume-cover.jpg" alt="অজন্মা জীবনের ময়নাতদন্ত — দ্বিতীয় খণ্ড বইয়ের প্রচ্ছদ, লেখক ফাহাদ" width="660" height="1020" /><figcaption>অজন্মা জীবনের ময়নাতদন্ত — দ্বিতীয় খণ্ড: যে জীবন কখনো মরেনি</figcaption></figure><figure><img src="/books/ojonma-third-volume-cover.jpg" alt="অজন্মা জীবনের ময়নাতদন্ত — তৃতীয় খণ্ড বইয়ের প্রচ্ছদ, লেখক ফাহাদ" width="660" height="1020" /><figcaption>অজন্মা জীবনের ময়নাতদন্ত — তৃতীয় খণ্ড: ময়নাতদন্তই শেষ</figcaption></figure><figure><img src="/books/prapoker-boyosh-sholo-cover.jpg" alt="প্রাপকের বয়স ষোলো বইয়ের প্রচ্ছদ, লেখক ফাহাদ" width="660" height="1020" /><figcaption>প্রাপকের বয়স ষোলো — একটি না-খোলা চিঠির উপন্যাস, লেখক ফাহাদ</figcaption></figure></main></noscript>`;

// route -> meta. og defaults to the home image; sector routes use their own.
const ROUTES = {
  travel: {
    title: 'FIAUS Travel Agency | Air Tickets & Cargo — Saudi Arabia & Worldwide',
    description:
      'FIAUS Travel Agency — air tickets and cargo from Saudi Arabia to Bangladesh, India, Pakistan, the Philippines and worldwide. Fly smarter. Ship faster.',
    og: OG('travel'),
    ogAlt: 'FIAUS Travel Agency — Air Tickets & Cargo',
    themeColor: '#062a5e',
  },
  pos: {
    title: 'FIAUS POS System | Retail POS for Supermarkets & Shops',
    description:
      'FIAUS POS System — fast retail billing for supermarkets and shops, with full offline selling and a ZATCA QR on every bill. The POS that never stops selling.',
    og: OG('pos'),
    ogAlt: 'FIAUS POS System — the POS that never stops selling',
    themeColor: '#064e3b',
  },
  publications: {
    title: 'FIAUS Publication | প্রাপকের বয়স ষোলো ও অজন্মা জীবনের ময়নাতদন্ত — ফাহাদ',
    description:
      'প্রাপকের বয়স ষোলো ও অজন্মা জীবনের ময়নাতদন্ত — ফাহাদ-এর বাংলা উপন্যাস। Read free online at FIAUS Publication.',
    og: OG('publications'),
    ogAlt: 'FIAUS Publication — প্রাপকের বয়স ষোলো ও অজন্মা জীবনের ময়নাতদন্ত',
    themeColor: '#083a3e',
    lang: 'bn',
    extraHead: PUBLICATIONS_HEAD,
    noscript: PUBLICATIONS_NOSCRIPT,
  },
  services: {
    title: 'Services | FIAUS Tech — Website & App Development',
    description:
      'Website, web app and mobile app development services from FIAUS Tech — designed and built in English and Arabic with full RTL support.',
  },
  projects: {
    title: 'Projects | FIAUS Tech — Websites & Apps We Built',
    description:
      'Selected FIAUS Tech work: e-commerce stores, healthcare platforms, contracting sites and more, built in English and Arabic.',
  },
  about: {
    title: 'About | FIAUS Tech',
    description:
      'FIAUS Tech is a website and app development company with specialist sectors: POS systems for retail, FIAUS Travel Agency, and FIAUS Publication.',
  },
  ai: {
    title: 'FIAUS AI Assistant | Chat with FIAUS',
    description:
      'Chat with the FIAUS AI assistant — websites and apps, POS system, air tickets and cargo, and FIAUS Publication books, in English, Arabic and Bengali.',
  },
  'ai-solutions': {
    title: 'AI Solutions | FIAUS Tech',
    description:
      'AI assistants and automation for your website or shop, built by FIAUS Tech in English and Arabic.',
  },
  process: {
    title: 'Our Process | FIAUS Tech',
    description:
      'How FIAUS Tech designs, builds and launches websites, web apps and mobile apps — step by step.',
  },
  faq: {
    title: 'FAQ | FIAUS Tech',
    description:
      'Answers about FIAUS Tech website and app development, the FIAUS POS System, travel agency and publications.',
  },
  contact: {
    title: 'Contact | FIAUS Tech',
    description:
      'Contact FIAUS Tech for website and app development, the FIAUS POS System, air tickets and cargo, or FIAUS Publication books.',
  },
  'start-a-project': {
    title: 'Start a Project | FIAUS Tech',
    description:
      'Tell FIAUS Tech about your website, web app or mobile app project and get a quote in English or Arabic.',
  },
  blog: {
    title: 'Blog | FIAUS Tech',
    description:
      'Notes from FIAUS Tech on building websites and apps, running a supermarket POS in Saudi Arabia, and ZATCA receipts.',
  },
  privacy: {
    title: 'Privacy Policy | FIAUS Tech',
    description: 'How FIAUS Tech handles your information on fiaus.com.',
  },
  terms: {
    title: 'Terms of Service | FIAUS Tech',
    description: 'Terms for using fiaus.com and FIAUS Tech services.',
  },
};


const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`generate-route-shells: pattern not found for ${label}`);
  }
  return html.replace(pattern, replacement);
}

const meta = (attr, key, value) =>
  new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);

function shell(template, route, cfg) {
  const url = `${SITE}/${route}`;
  const og = cfg.og ?? OG('home');
  const ogAlt = cfg.ogAlt ?? 'FIAUS Tech — Website & App Development';
  const description = cfg.description ?? HOME_DESC;
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(cfg.title)}</title>`, 'title');
  html = replaceOnce(html, meta('name', 'description'), `$1${esc(description)}$2`, 'description');
  html = replaceOnce(
    html,
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${url}$2`,
    'canonical',
  );
  if (cfg.themeColor) {
    html = replaceOnce(html, meta('name', 'theme-color'), `$1${cfg.themeColor}$2`, 'theme-color');
  }
  for (const [key, value] of [
    ['og:url', url],
    ['og:title', cfg.title],
    ['og:description', description],
    ['og:image', og],
    ['og:image:alt', ogAlt],
  ]) {
    html = replaceOnce(html, meta('property', key), `$1${esc(value)}$2`, key);
  }
  for (const [key, value] of [
    ['twitter:url', url],
    ['twitter:title', cfg.title],
    ['twitter:description', description],
    ['twitter:image', og],
    ['twitter:image:alt', ogAlt],
  ]) {
    html = replaceOnce(html, meta('name', key), `$1${esc(value)}$2`, key);
  }
  if (cfg.lang) {
    html = html.replace('<html lang="en" dir="ltr">', `<html lang="${cfg.lang}" dir="ltr">`);
  }
  if (cfg.extraHead) {
    html = replaceOnce(html, /<\/head>/, `${cfg.extraHead}\n  </head>`, 'extraHead');
  }
  if (cfg.noscript) {
    html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root"></div>${cfg.noscript}`, 'noscript');
  }
  return html;
}

const indexPath = join(dist, 'index.html');
if (!existsSync(indexPath)) {
  throw new Error(`generate-route-shells: ${indexPath} missing — run vite build first`);
}
const template = readFileSync(indexPath, 'utf8');

for (const [route, cfg] of Object.entries(ROUTES)) {
  writeFileSync(join(dist, `${route}.html`), shell(template, route, cfg));
  console.log(`route shell: /${route} -> dist/${route}.html`);
}

// Third-volume PDF/cover are stored base64 (binary upload route is
// unavailable) and decoded into dist/books at build time, same
// pattern as generate-favicons.mjs.
const bookAssets = join(dirname(fileURLToPath(import.meta.url)), 'book-assets');
mkdirSync(join(dist, 'books'), { recursive: true });
for (const name of ['ojonma-third-volume.pdf', 'ojonma-third-volume-cover.jpg', 'prapoker-boyosh-sholo.pdf', 'prapoker-boyosh-sholo-cover.jpg']) {
  const parts = readdirSync(bookAssets)
    .filter((f) => f === `${name}.b64` || f.startsWith(`${name}.b64.part-`))
    .sort();
  const b64 = parts.map((f) => readFileSync(join(bookAssets, f), 'utf8')).join('');
  writeFileSync(join(dist, 'books', name), Buffer.from(b64, 'base64'));
  console.log(`book asset: /books/${name}`);
}

// Clean FIAUS travel ads stored base64, decoded into dist at build time.
const adAssets = join(dirname(fileURLToPath(import.meta.url)), 'ad-assets');
mkdirSync(join(dist, 'assets', 'travel'), { recursive: true });
for (const name of ['ad-dhaka.jpg', 'ad-istanbul.jpg', 'ad-dubai.jpg', 'ad-kuala-lumpur.jpg', 'ad-karachi.jpg', 'ad-delhi.jpg', 'ad-manila.jpg', 'ad-kathmandu.jpg', 'ad-colombo.jpg', 'ad-jakarta.jpg', 'ad-cairo.jpg', 'ad-london.jpg']) {
  const b64 = readFileSync(join(adAssets, `${name}.b64`), 'utf8');
  writeFileSync(join(dist, 'assets', 'travel', name), Buffer.from(b64, 'base64'));
  console.log(`travel ad: /assets/travel/${name}`);
}
