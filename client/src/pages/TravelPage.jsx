import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SectorSamples from '../components/common/SectorSamples';
import AirportAutocomplete from '../components/travel/AirportAutocomplete';
import CargoQuote from '../components/travel/CargoQuote';
import TicketInvoice from '../components/travel/TicketInvoice';
import { airportByCode } from '../components/travel/airports';
import TravelLogo from '../components/common/TravelLogo';
import { useLanguage } from '../context/LanguageContext';
import './travel-upgrade.css';
import {
  AlertTriangle, ArrowLeftRight, ArrowUpRight, BadgeCheck, BedDouble, Car,
  Check, ChevronDown, ChevronLeft, ChevronRight, Clock, ExternalLink, FileText, Globe,
  Loader2, Mail, MapPin, MessageCircle, Moon, Package, Palmtree, Phone, RefreshCcw, Stamp, Users,
  Luggage, PiggyBank, Plane, Search, ShieldCheck, SlidersHorizontal, Sparkles, Store, Tag, Ticket, Wallet, X, Zap,
} from 'lucide-react';

const WA_NUMBER = '966511269264';
const EMAIL = 'fiaustech@hotmail.com';
const PHONE_DISPLAY = '+966511269264';
const BIMAN_URL = 'https://www.biman-airlines.com/';
const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const wegoRoute = (from, to) =>
  `https://www.wego.com/flights/${from.toLowerCase()}/${to.toLowerCase()}`;


const CABINS = [
  { value: 'economy', en: 'Economy', ar: 'الدرجة السياحية' },
  { value: 'premium-economy', en: 'Premium economy', ar: 'السياحية المميزة' },
  { value: 'business', en: 'Business', ar: 'درجة الأعمال' },
  { value: 'first', en: 'First', ar: 'الدرجة الأولى' },
];

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const inputCls = 'field-input travel-field min-w-0 max-w-full';
const labelCls = 'field-label travel-label';
const skyBtn =
  'travel-search-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 px-6 py-3.5 text-[15px] font-extrabold text-[#082f49] shadow-[0_14px_30px_-10px_rgba(217,119,6,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-12px_rgba(217,119,6,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2';


/* ---------- Live fare helpers ---------- */
const fmtSAR = (n) => `SAR ${Number(n).toLocaleString('en-US')}`;
const yymmdd = (iso) => iso.replace(/-/g, '').slice(2);
const skyscannerUrl = (from, to, depart, ret) =>
  `https://www.skyscanner.net/transport/flights/${from.toLowerCase()}/${to.toLowerCase()}/${yymmdd(depart)}/${ret ? `${yymmdd(ret)}/` : ''}?currency=SAR`;
const googleFlightsUrl = (from, to, depart, ret) =>
  `https://www.google.com/travel/flights?q=${encodeURIComponent(
    `Flights from ${from} to ${to} on ${depart}${ret ? ` returning ${ret}` : ''}`
  )}`;
const niceDate = (iso, ar) => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString(ar ? 'ar-SA' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};
const addDaysISO = (iso, days) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const AVATAR_COLORS = ['bg-sky-700', 'bg-emerald-700', 'bg-indigo-700', 'bg-rose-700', 'bg-amber-600', 'bg-teal-700', 'bg-violet-700', 'bg-cyan-700'];
const avatarColor = (key) => AVATAR_COLORS[[...String(key || '?')].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];

// Original agency logo cropped from the FIAUS posters; falls back to the
// recreated SVG if the image is ever missing.
function AgencyLogo({ className = 'h-24 w-auto', fallbackClassName = 'h-24 w-auto text-white' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <TravelLogo className={fallbackClassName} />;
  // The source PNG has a ~10px black frame baked in; scale inside an
  // overflow-hidden mask so the real logo shows clean on white.
  return (
    <span className={`travel-agency-logo ${className}`}>
      <img
        src="/assets/travel/agency-logo.png"
        alt="FIAUS Travel Agency"
        width="348"
        height="188"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

/* Real airline logo: Aviasales CDN -> Kiwi CDN -> initials tile.
   Verified 200 for G9/BG/SV/EK/QR/EY/FZ/XY/UL/AI/PK/PR/6E/IX etc. */
function AirlineLogo({ code, name, size = 'md' }) {
  const iata = /^[A-Z0-9]{2}$/.test(String(code || '').toUpperCase())
    ? String(code).toUpperCase() : '';
  const [stage, setStage] = useState(0);
  useEffect(() => { setStage(0); }, [iata]);
  const dims = size === 'sm' ? 'h-7 w-10' : 'h-11 w-14';
  if (!iata || stage >= 2) {
    return (
      <span
        className={`flex ${dims} shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-sm ${avatarColor(iata || name)}`}
        aria-hidden="true"
      >
        {(iata || String(name || '?').slice(0, 2)).toUpperCase()}
      </span>
    );
  }
  const src = stage === 0
    ? `https://pics.avs.io/200/200/${iata}@2x.png`
    : `https://images.kiwi.com/airlines/64x64/${iata}.png`;
  return (
    <span className={`travel-airline-tile ${dims}`} title={name || iata}>
      <img
        src={src}
        alt={name ? `${name} logo` : `${iata} logo`}
        width="56"
        height="44"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setStage((n) => n + 1)}
      />
    </span>
  );
}

// Airline-direct homepages for the carriers on our core routes. Shown as
// an honest alternative ("price may differ") — the fare on the card is
// the Wego fare, never claimed to be the airline-direct price.
const AIRLINE_DIRECT = {
  BG: 'https://www.biman-airlines.com/', SV: 'https://www.saudia.com/',
  EK: 'https://www.emirates.com/', QR: 'https://www.qatarairways.com/',
  EY: 'https://www.etihad.com/', G9: 'https://www.airarabia.com/',
  FZ: 'https://www.flydubai.com/', XY: 'https://www.flynas.com/',
  UL: 'https://www.srilankan.com/', AI: 'https://www.airindia.com/',
  IX: 'https://www.airindiaexpress.com/', '6E': 'https://www.goindigo.in/',
  PK: 'https://www.piac.com.pk/', PR: 'https://www.philippineairlines.com/',
  WY: 'https://www.omanair.com/', KU: 'https://www.kuwaitairways.com/',
  GF: 'https://www.gulfair.com/', RJ: 'https://www.rj.com/',
  MS: 'https://www.egyptair.com/', TK: 'https://www.turkishairlines.com/',
  BS: 'https://www.usbair.com/', VQ: 'https://www.flynovoair.com/',
  OV: 'https://www.salamair.com/', J9: 'https://www.jazeeraairways.com/',
  SG: 'https://www.spicejet.com/', '5J': 'https://www.cebupacificair.com/',
  Z2: 'https://www.airasia.com/', PF: 'https://www.airsial.com/',
  ER: 'https://www.sereneair.com/', RA: 'https://www.nepalairlines.com.np/',
  H9: 'https://www.himalaya-airlines.com/', SM: 'https://www.aircairo.com/',
  AK: 'https://www.airasia.com/', '3L': 'https://www.airarabia.com/',
};

/* Low-cost / budget carriers on our core routes (IATA codes). BS/VQ/RA/H9
   are the home-country value carriers our travellers ask for by name. */
const LOW_COST_CODES = new Set([
  'G9', 'FZ', 'XY', 'OV', 'J9', '6E', 'IX', 'SG', '5J', 'Z2', 'PF', 'ER',
  'BS', 'VQ', 'RA', 'H9', 'SM', 'AK', '3L', '3O', 'E5', 'QP',
]);
const isLowCostResult = (r) =>
  LOW_COST_CODES.has(String(r?.airlineCode || '').toUpperCase()) ||
  (r?.legs || []).some((l) => LOW_COST_CODES.has(String(l?.airlineCode || '').toUpperCase()));

/* ---------- Compare-sources deep links ----------
   Honest by construction: we only LINK to other sites (no prices are
   claimed for them here). `prefill` says exactly what the link carries:
   'full' = route & dates, 'route' = route only, 'open' = homepage. */
const slugify = (v) => String(v || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');
const ddmm = (iso) => `${iso.slice(8, 10)}${iso.slice(5, 7)}`;
const ddmmyyyySlash = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;

function buildCompareSources(q, resultMeta, t) {
  const ret = q.trip === 'round-trip' ? q.returnDate : '';
  const pax = Math.max(1, q.adults || 1);
  const cabinSky = { economy: 'economy', 'premium-economy': 'premiumeconomy', business: 'business', first: 'first' }[q.cabin] || 'economy';
  const fromA = airportByCode(q.from);
  const toA = airportByCode(q.to);
  const kiwiSlug = (a, code) => (a ? `${slugify(a.city)}-${slugify(a.country)}` : code.toLowerCase());
  const tripClass = { economy: 'y', 'premium-economy': 'y', business: 'c', first: 'f' }[q.cabin] || 'y';
  const sites = [
    {
      name: 'Wego', initials: 'W', brand: '#00b14f', brand2: '#0b5d3b',
      tag: t('Live fares above come from Wego — open the same search there.', 'الأسعار المباشرة أعلاه من Wego — افتح نفس البحث هناك.'),
      href: resultMeta?.wegoUrl || wegoRoute(q.from, q.to),
      prefill: resultMeta?.wegoUrl ? 'full' : 'route',
    },
    {
      name: 'Skyscanner', initials: 'S', brand: '#0770e3', brand2: '#042759',
      tag: t('Metasearch across airlines and booking sites.', 'بحث شامل في شركات الطيران ومواقع الحجز.'),
      href: `${skyscannerUrl(q.from, q.to, q.depart, ret)}&adultsv2=${pax}&cabinclass=${cabinSky}`,
      prefill: 'full',
    },
    {
      name: 'Google Flights', initials: 'G', brand: '#4285f4', brand2: '#ea4335',
      tag: t('Google’s fare calendar and price tracking.', 'تقويم أسعار جوجل وتتبع الأسعار.'),
      href: googleFlightsUrl(q.from, q.to, q.depart, ret),
      prefill: 'full',
    },
    {
      name: 'Kayak', initials: 'K', brand: '#ff690f', brand2: '#c2410c',
      tag: t('Sorted cheapest-first on Kayak.', 'مرتب من الأرخص على Kayak.'),
      href: `https://www.kayak.com/flights/${q.from}-${q.to}/${q.depart}${ret ? `/${ret}` : ''}?sort=price_a`,
      prefill: 'full',
    },
    {
      name: 'Trip.com', initials: 'T', brand: '#287dfa', brand2: '#0b3d91',
      tag: t('Often strong on Asia routes, prices in SAR.', 'قوي غالباً على خطوط آسيا، والأسعار بالريال.'),
      href: `https://www.trip.com/flights/showfarefirst?dcity=${q.from}&acity=${q.to}&ddate=${q.depart}`
        + `${ret ? `&rdate=${ret}` : ''}&triptype=${ret ? 'rt' : 'ow'}&class=${tripClass}&quantity=${pax}`
        + `${q.children ? `&childqty=${q.children}` : ''}${q.infants ? `&infantqty=${q.infants}` : ''}`
        + '&locale=en-SA&curr=SAR',
      prefill: 'full',
    },
    {
      name: 'MakeMyTrip', initials: 'M', brand: '#eb2226', brand2: '#0b2a6b',
      tag: t('Popular for India, Bangladesh and Gulf routes.', 'شائع لخطوط الهند وبنغلاديش والخليج.'),
      href: 'https://www.makemytrip.com/flight/search?itinerary='
        + `${q.from}-${q.to}-${ddmmyyyySlash(q.depart)}${ret ? `_${q.to}-${q.from}-${ddmmyyyySlash(ret)}` : ''}`
        + `&tripType=${ret ? 'R' : 'O'}&paxType=A-${pax}_C-${q.children || 0}_I-${q.infants || 0}`
        + `&intl=true&cabinClass=${q.cabin === 'business' || q.cabin === 'first' ? 'B' : 'E'}&ccde=SA&lang=eng`,
      prefill: 'full',
    },
    {
      name: 'Kiwi.com', initials: 'Ki', brand: '#00a991', brand2: '#005f52',
      tag: t('Mixes airlines for cheaper combinations.', 'يمزج شركات الطيران لتركيبات أرخص.'),
      href: `https://www.kiwi.com/en/search/results/${kiwiSlug(fromA, q.from)}/${kiwiSlug(toA, q.to)}/${q.depart}${ret ? `/${ret}` : ''}`,
      prefill: 'full',
    },
    {
      name: 'Aviasales', initials: 'A', brand: '#0c73fe', brand2: '#063a8f',
      tag: t('Metasearch with a cheapest-dates calendar.', 'بحث شامل مع تقويم لأرخص التواريخ.'),
      href: `https://www.aviasales.com/search/${q.from}${ddmm(q.depart)}${q.to}${ret ? ddmm(ret) : ''}${Math.min(9, pax)}`,
      prefill: 'full',
    },
    {
      name: 'Almosafer', initials: 'Al', brand: '#7c3aed', brand2: '#3b1470',
      tag: t('Saudi travel site — route page, pick your dates there.', 'موقع سفر سعودي — صفحة الخط، اختر مواعيدك هناك.'),
      href: `https://global.almosafer.com/en/travel/flights/${slugify(fromA?.city || q.from)}-to-${slugify(toA?.city || q.to)}-flights-${q.from.toLowerCase()}-${q.to.toLowerCase()}`,
      prefill: 'route',
    },
    {
      name: 'Musafir', initials: 'Mu', brand: '#0e7490', brand2: '#083344',
      tag: t('Gulf travel site — search your route on their homepage.', 'موقع سفر خليجي — ابحث عن خطك في صفحته الرئيسية.'),
      href: 'https://www.musafir.com/',
      prefill: 'open',
    },
  ];

  /* Airline-direct, chosen by destination country (or origin country on
     the way back to Saudi) — low-cost first where our travellers save. */
  const AIRLINES_BY_COUNTRY = {
    Bangladesh: [
      ['BG', 'Biman Bangladesh'], ['BS', 'US-Bangla Airlines'], ['VQ', 'Novoair'],
      ['G9', 'Air Arabia'], ['FZ', 'flydubai'], ['XY', 'flynas'],
      ['OV', 'SalamAir'], ['J9', 'Jazeera Airways'],
    ],
    Pakistan: [
      ['PK', 'PIA'], ['PF', 'AirSial'], ['ER', 'Serene Air'],
      ['G9', 'Air Arabia'], ['FZ', 'flydubai'], ['XY', 'flynas'],
      ['OV', 'SalamAir'], ['J9', 'Jazeera Airways'],
    ],
    India: [
      ['6E', 'IndiGo'], ['IX', 'Air India Express'], ['SG', 'SpiceJet'],
      ['AI', 'Air India'], ['G9', 'Air Arabia'], ['FZ', 'flydubai'], ['XY', 'flynas'],
    ],
    Philippines: [
      ['5J', 'Cebu Pacific'], ['Z2', 'AirAsia Philippines'], ['PR', 'Philippine Airlines'],
    ],
    'Sri Lanka': [
      ['UL', 'SriLankan Airlines'], ['G9', 'Air Arabia'], ['FZ', 'flydubai'],
      ['XY', 'flynas'], ['OV', 'SalamAir'],
    ],
    Nepal: [
      ['RA', 'Nepal Airlines'], ['H9', 'Himalaya Airlines'],
      ['G9', 'Air Arabia'], ['FZ', 'flydubai'], ['J9', 'Jazeera Airways'],
    ],
  };
  const GULF_LOW_COST = [
    ['G9', 'Air Arabia'], ['FZ', 'flydubai'], ['XY', 'flynas'],
    ['OV', 'SalamAir'], ['J9', 'Jazeera Airways'],
  ];
  const country = AIRLINES_BY_COUNTRY[toA?.country] ? toA.country
    : AIRLINES_BY_COUNTRY[fromA?.country] ? fromA.country : null;
  const airlineList = country ? AIRLINES_BY_COUNTRY[country] : GULF_LOW_COST;
  const airlines = airlineList
    .filter(([code]) => AIRLINE_DIRECT[code])
    .map(([code, name]) => ({
      code, name, initials: code, href: AIRLINE_DIRECT[code], prefill: 'open',
      lowCost: LOW_COST_CODES.has(code),
      tag: LOW_COST_CODES.has(code)
        ? t('Low-cost airline — book direct, check baggage fees.', 'شركة طيران اقتصادية — احجز مباشرة وتحقق من رسوم الأمتعة.')
        : t('Book direct with the airline.', 'احجز مباشرة من شركة الطيران.'),
    }));
  return { sites, airlines, country };
}

/* Premium compare-sources grid. Shown after results and on error/empty —
   every card is just a link; prices on those sites may differ and none
   are invented here. */
function CompareSources({ query, resultMeta, t, flightWhatsApp }) {
  const { sites, airlines, country } = buildCompareSources(query, resultMeta, t);
  const prefillLabel = {
    full: t('Route & dates prefilled', 'الخط والمواعيد جاهزة'),
    route: t('Route prefilled', 'الخط جاهز'),
    open: t('Open site', 'افتح الموقع'),
  };
  const card = (s, brandStyle) => (
    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
      className="tu-source-card" style={brandStyle}
      aria-label={t(`Compare on ${s.name} (${prefillLabel[s.prefill]})`, `قارن على ${s.name} (${prefillLabel[s.prefill]})`)}>
      <ArrowUpRight className="tu-source-arrow h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
      <span className="tu-source-top">
        {s.code
          ? <AirlineLogo code={s.code} name={s.name} />
          : <span className="tu-source-tile" aria-hidden="true">{s.initials}</span>}
        <span className="tu-source-name">{s.name}</span>
      </span>
      <span className="tu-source-tag">{s.tag}</span>
      <span className="flex flex-wrap items-center gap-1.5">
        <span className={`tu-prefill tu-prefill-${s.prefill}`}>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />{prefillLabel[s.prefill]}
        </span>
        {s.lowCost && (
          <span className="tu-lowcost-badge"><Tag className="h-3 w-3" aria-hidden="true" />{t('Low-cost', 'اقتصادية')}</span>
        )}
      </span>
    </a>
  );
  return (
    <div className="card tu-compare mt-6 min-w-0 p-5 sm:p-6">
      <div className="tu-compare-head">
        <div className="min-w-0">
          <h4 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
            <Globe className="h-5 w-5 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
            {t('Compare this route everywhere', 'قارن هذا الخط في كل مكان')}
          </h4>
          <p className="tu-compare-sub">
            {t(
              `${sites.length} booking sites + ${airlines.length} airlines${country ? ` for ${country}` : ''}, opened with your route where the site allows it. Prices there may differ from the live Wego fares above — we don't invent prices for other sites.`,
              `${sites.length} مواقع حجز + ${airlines.length} شركات طيران${country ? ` لـ${country}` : ''}، تُفتح بخطك حيث يسمح الموقع. قد تختلف الأسعار هناك عن أسعار Wego المباشرة أعلاه — لا نخترع أسعاراً لمواقع أخرى.`
            )}
          </p>
        </div>
        <span className="tu-prefill tu-prefill-full">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {t(`${sites.length + airlines.length} sources`, `${sites.length + airlines.length} مصدراً`)}
        </span>
      </div>

      <p className="tu-group-label">{t('Booking & comparison sites', 'مواقع الحجز والمقارنة')}</p>
      <div className="tu-source-grid">
        {sites.map((s) => card(s, { '--tu-brand': s.brand, '--tu-brand-2': s.brand2 }))}
      </div>

      <p className="tu-group-label">
        {country
          ? t(`Airline-direct${country === 'Bangladesh' ? ' — Bangladesh & Gulf low-cost' : ` for ${country}`}`, 'مباشرة من شركات الطيران')
          : t('Airline-direct — Gulf low-cost', 'مباشرة من شركات الطيران الاقتصادية')}
      </p>
      <div className="tu-source-grid">
        {airlines.map((s) => card(s, undefined))}
      </div>

      <div className="tu-wa-card">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#128c4a] text-white">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          <strong className="block text-[15px] text-slate-950 dark:text-white">
            {t('Or let FIAUS book it for you', 'أو دع فياوس تحجز لك')}
          </strong>
          {t('Send your route on WhatsApp — we confirm availability and the total personally before issuing your ticket.',
            'أرسل خطك عبر واتساب — نؤكد التوفر والإجمالي شخصياً قبل إصدار تذكرتك.')}
        </p>
        <a href={flightWhatsApp} target="_blank" rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#128c4a] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0f7a3f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128c4a]">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t('Book through FIAUS on WhatsApp', 'احجز عبر فياوس على واتساب')}
        </a>
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        {t(
          'Live prices above via Wego metasearch, checked just now. Fares can change and the final price is confirmed at booking.',
          'الأسعار المباشرة أعلاه عبر محرك بحث Wego، تم التحقق منها الآن. قد تتغير الأسعار ويُؤكد السعر النهائي عند الحجز.'
        )}
      </p>
    </div>
  );
}

// Poster / photo with a graceful branded fallback — a broken image must
// never show the browser's broken-image icon on this page.
function SafeImg({ src, alt, className, width, height }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className={`travel-img-fallback ${className || ''}`} role="img" aria-label={alt}>
        <AgencyLogo className="h-16 w-auto" fallbackClassName="h-16 w-auto text-[#0b2a5b]" />
      </span>
    );
  }
  return (
    <img
      src={src} alt={alt} width={width} height={height}
      loading="lazy" decoding="async" className={className}
      onError={() => setFailed(true)}
    />
  );
}

/* MakeMyTrip-style searching animation: a plane flying the route arc
   between the two airport codes, with progress steps. Pure SVG/CSS. */
function SearchPlane({ from, to, step, t, compact = false }) {
  const steps = [
    t('Checking airlines & booking sites', 'نتحقق من شركات الطيران ومواقع الحجز'),
    t('Comparing direct & connecting flights', 'نقارن الرحلات المباشرة ورحلات التوقف'),
    t('Gathering cheaper fares', 'نجمع أسعاراً أرخص'),
    t('Final prices coming in', 'الأسعار النهائية قادمة'),
  ];
  const active = Math.min(step, steps.length - 1);
  return (
    <div className={compact ? 'travel-searching travel-searching-compact' : 'travel-searching'} dir="ltr">
      <svg viewBox="0 0 640 190" className="travel-arc-svg" role="img"
        aria-label={t(`Searching flights from ${from} to ${to}`, `نبحث عن رحلات من ${from} إلى ${to}`)}>
        <defs>
          <linearGradient id="travelArcGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <g className="travel-cloud travel-cloud-a" aria-hidden="true">
          <ellipse cx="150" cy="52" rx="34" ry="11" /><ellipse cx="172" cy="44" rx="22" ry="10" />
        </g>
        <g className="travel-cloud travel-cloud-b" aria-hidden="true">
          <ellipse cx="470" cy="36" rx="28" ry="9" /><ellipse cx="490" cy="29" rx="18" ry="8" />
        </g>
        <path id="travelArcPath" d="M56 148 Q 320 6 584 148" fill="none"
          stroke="url(#travelArcGrad)" strokeWidth="3" strokeLinecap="round"
          strokeDasharray="2 11" className="travel-arc-dash" />
        <circle cx="56" cy="148" r="7" className="travel-arc-dot" />
        <circle cx="56" cy="148" r="14" className="travel-arc-pulse" />
        <circle cx="584" cy="148" r="7" className="travel-arc-dot travel-arc-dot-end" />
        <g className="travel-plane-g">
          <path d="M6 -3 L-8 -19 L-15 -19 L-7 -3 Z" className="travel-plane-wing" />
          <path d="M6 3 L-8 19 L-15 19 L-7 3 Z" className="travel-plane-wing" />
          <path d="M28 0 C20 -4 2 -5 -12 -4 L-20 -9 L-17 0 L-20 9 L-12 4 C2 5 20 4 28 0 Z" className="travel-plane-body" />
          <animateMotion dur="3.2s" repeatCount="indefinite" rotate="auto"
            path="M56 148 Q 320 6 584 148" />
        </g>
        <text x="56" y="182" textAnchor="middle" className="travel-arc-code">{from}</text>
        <text x="584" y="182" textAnchor="middle" className="travel-arc-code">{to}</text>
      </svg>
      {!compact && (
        <ol className="travel-search-steps" dir={t('ltr', 'rtl')}>
          {steps.map((label, i) => (
            <li key={label} className={i < active ? 'is-done' : i === active ? 'is-active' : ''}>
              <span className="travel-step-dot" aria-hidden="true">
                {i < active ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function SkeletonCards() {
  return (
    <div className="mt-5 space-y-4" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="card travel-skeleton p-5 sm:p-6" style={{ animationDelay: `${i * 0.12}s` }}>
          <div className="flex items-center gap-4">
            <div className="travel-shimmer h-11 w-14 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="travel-shimmer h-4 w-1/3 rounded" />
              <div className="travel-shimmer h-4 w-2/3 rounded" />
              <div className="travel-shimmer h-3.5 w-1/2 rounded" />
            </div>
            <div className="hidden space-y-2 sm:block">
              <div className="travel-shimmer h-7 w-24 rounded" />
              <div className="travel-shimmer h-9 w-24 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


function LegRow({ leg, dateLabel, t }) {
  return (
    <div className="flex min-w-0 items-center gap-2 min-[400px]:gap-3 sm:gap-4" dir="ltr">
      <div className="w-[62px] shrink-0 text-end min-[400px]:w-[74px] sm:w-20">
        <p className="text-base min-[400px]:text-lg font-extrabold tabular-nums text-slate-950 dark:text-white sm:text-xl">{leg.departTime}</p>
        <p className="text-xs font-bold tracking-wide text-slate-500 dark:text-slate-400">{leg.from}</p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="break-words px-0.5 text-center text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
          {leg.durationText}{dateLabel ? ` · ${dateLabel}` : ''}
        </p>
        <div className="relative mt-1 flex items-center" aria-hidden="true">
          <span className="h-2 w-2 shrink-0 rounded-full border-2 border-sky-600 bg-white dark:bg-navy-900" />
          <span className="relative h-0.5 flex-1 bg-slate-300 dark:bg-slate-700">
            {leg.stopCities.map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500"
                style={{ left: `${((i + 1) / (leg.stopCities.length + 1)) * 100}%` }}
              />
            ))}
          </span>
          <Plane className="h-3.5 w-3.5 shrink-0 rotate-45 text-sky-600 dark:text-sky-400" />
        </div>
        <p className={`mt-1 break-words px-0.5 text-center text-[11px] font-semibold leading-snug ${leg.stops === 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
          {leg.stops === 0
            ? t('Direct', 'مباشرة')
            : `${leg.stops} ${t(leg.stops === 1 ? 'stop' : 'stops', 'توقف')} · ${leg.stopCities.join(', ')}`}
        </p>
      </div>
      <div className="w-[62px] shrink-0 min-[400px]:w-[74px] sm:w-20">
        <p className="text-base min-[400px]:text-lg font-extrabold tabular-nums text-slate-950 dark:text-white sm:text-xl">
          {leg.arriveTime}
          {leg.arrivePlusDays > 0 && <sup className="ms-0.5 text-[11px] font-bold text-rose-600 dark:text-rose-400">+{leg.arrivePlusDays}</sup>}
        </p>
        <p className="text-xs font-bold tracking-wide text-slate-500 dark:text-slate-400">{leg.to}</p>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, lead }) {
  return (
    <div data-reveal>
      <p className="flex items-center gap-3 text-eyebrow uppercase text-sky-700 dark:text-sky-300">
        <span className="h-px w-8 shrink-0 bg-amber-500" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

/* Auto-sliding destination ads — click goes to flight booking search. */
function AdSlider({ t }) {
  const ads = [
    ['dhaka', 'Dhaka', 'دكا'], ['istanbul', 'Istanbul', 'إسطنبول'], ['dubai', 'Dubai', 'دبي'],
    ['kuala-lumpur', 'Kuala Lumpur', 'كوالالمبور'], ['karachi', 'Karachi', 'كراتشي'],
    ['delhi', 'Delhi', 'دلهي'], ['manila', 'Manila', 'مانيلا'], ['kathmandu', 'Kathmandu', 'كاتماندو'],
    ['colombo', 'Colombo', 'كولومبو'], ['jakarta', 'Jakarta', 'جاكرتا'], ['cairo', 'Cairo', 'القاهرة'],
    ['london', 'London', 'لندن'],
  ];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % ads.length), 3500);
    return () => clearInterval(id);
  }, [paused, ads.length]);
  const go = (d) => setI((v) => (v + d + ads.length) % ads.length);
  return (
    <div className="mx-auto mt-10 max-w-md" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      <div className="mb-4 rounded-2xl bg-sky-700 px-5 py-3.5 text-center text-white shadow-lg">
        <p className="text-base font-extrabold sm:text-lg">{t('🎉 New Year Offer — 5% OFF on booking!', '🎉 عرض رأس السنة — خصم ٥٪ على الحجز!')}</p>
        <p className="mt-0.5 text-sm">{t('Use promo code', 'استخدم رمز العرض')} <span dir="ltr" className="rounded-md bg-white px-2 py-0.5 font-mono font-extrabold tracking-widest text-sky-800">FIAUS27</span></p>
      </div>
      <figure className="card travel-lift travel-poster relative min-w-0 overflow-hidden">
        <a href="#flight-search" aria-label={t('Book this flight — go to flight search', 'احجز هذه الرحلة — انتقل إلى بحث الطيران')} className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
          <div className="relative aspect-[9/16] w-full overflow-hidden">
            {ads.map(([slug, name, arName], idx) => (
              <SafeImg key={slug} src={`/assets/travel/ad-${slug}.jpg?v=6`} alt={t(`FIAUS Travel Agency ad: ${name}. Fly with FIAUS. New Year offer 5% off, promo code FIAUS27. Book now on WhatsApp +966511269264.`, `إعلان وكالة فياوس للسفر: ${arName}.`)} width="900" height="1600" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${idx === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
            ))}
          </div>
          <span className="absolute left-3 top-3 rounded-md bg-slate-900/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">{t('Ad', 'إعلان')}</span>
          <span className="absolute right-3 top-3 rounded-full bg-sky-700 px-3 py-1 text-xs font-extrabold text-white shadow">{t('5% OFF · FIAUS27', 'خصم ٥٪ · FIAUS27')}</span>
        </a>
        <button type="button" onClick={() => go(-1)} aria-label={t('Previous ad', 'الإعلان السابق')} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/55 p-2 text-white transition hover:bg-slate-900/80"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => go(1)} aria-label={t('Next ad', 'الإعلان التالي')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/55 p-2 text-white transition hover:bg-slate-900/80"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
        <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
          <span className="min-w-0">{t(`${ads[i][1]} — Fly with FIAUS`, `${ads[i][2]} — سافر مع فياوس`)}</span>
          <span dir="ltr" className="shrink-0 text-xs text-slate-400">{i + 1} / {ads.length}</span>
        </figcaption>
      </figure>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {ads.map(([slug, name], idx) => (
          <button key={slug} type="button" onClick={() => setI(idx)} aria-label={name} className={`h-2 rounded-full transition-all ${idx === i ? 'w-6 bg-sky-700' : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'}`} />
        ))}
      </div>
    </div>
  );
}

export default function TravelPage() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const t = (en, arText) => (ar ? arText : en);

  useEffect(() => {
    const prev = document.title;
    document.title = 'FIAUS Travel Agency | Air Tickets & Cargo — Saudi Arabia & Worldwide';
    return () => { document.title = prev; };
  }, []);

  /* ---------- Flight search state ---------- */
  const [trip, setTrip] = useState('round-trip');
  const [from, setFrom] = useState('DMM');
  const [to, setTo] = useState('DAC');
  const [depart, setDepart] = useState(() => addDaysISO(todayISO(), 14));
  const [returnDate, setReturnDate] = useState(() => addDaysISO(todayISO(), 28));
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabin, setCabin] = useState('economy');
  const [flightError, setFlightError] = useState('');
  const today = useMemo(todayISO, []);

  /* Live results (Wego metasearch via /api/flights/search) */
  const [searchState, setSearchState] = useState('idle'); // idle | loading | done | error
  const [results, setResults] = useState([]);
  const [resultMeta, setResultMeta] = useState(null);
  const [query, setQuery] = useState(null); // snapshot the results belong to
  const [sortTab, setSortTab] = useState('cheapest');
  const [sortBy, setSortBy] = useState('cheapest');
  const [cheapestFirst, setCheapestFirst] = useState(true);
  const [lowCostOnly, setLowCostOnly] = useState(false);
  const [stopFilter, setStopFilter] = useState([]);
  const [airlineFilter, setAirlineFilter] = useState([]);
  const [maxPrice, setMaxPrice] = useState(null);
  const [depBlock, setDepBlock] = useState('any');
  const [visibleCount, setVisibleCount] = useState(10);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cheapDates, setCheapDates] = useState([]);
  const [loadStep, setLoadStep] = useState(0);
  const [searchingMore, setSearchingMore] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const abortRef = useRef(null);
  const resultsRef = useRef(null);
  const cheapStripRef = useRef(null);

  // Keep the selected cheapest-date chip in view inside its own strip
  // (inline only — never scrolls the page vertically).
  useEffect(() => {
    const strip = cheapStripRef.current;
    if (!strip || !query?.depart) return;
    strip.querySelector(`[data-date="${query.depart}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [cheapDates, query?.depart]);

  useEffect(() => {
    if (searchState !== 'loading' && !searchingMore) return undefined;
    if (searchState === 'loading') setLoadStep(0);
    const id = setInterval(() => setLoadStep((n) => n + 1), 2600);
    return () => clearInterval(id);
  }, [searchState, searchingMore]);

  // Reveal-on-scroll for the marketing sections (progressive: content is
  // visible by default; JS only adds the pre-state right before observing).
  useEffect(() => {
    const els = [...document.querySelectorAll('.travel-premium [data-reveal]')];
    if (!els.length || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el, i) => {
      el.classList.add('travel-reveal');
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const resetSearch = () => { setFlightError(''); };

  const swap = () => { setFrom(to); setTo(from); resetSearch(); };

  const cabinLabel = CABINS.find((c) => c.value === cabin);
  const paxSummary = [
    `${adults} ${t(adults === 1 ? 'adult' : 'adults', 'بالغ')}`,
    children > 0 && `${children} ${t(children === 1 ? 'child' : 'children', 'طفل')}`,
    infants > 0 && `${infants} ${t(infants === 1 ? 'infant' : 'infants', 'رضيع')}`,
  ].filter(Boolean).join(', ');

  const flightWhatsApp = wa(
    [
      'Hello FIAUS Travel Agency, I want to book a flight.',
      `Route: ${airportByCode(from)?.city} (${from}) → ${airportByCode(to)?.city} (${to})`,
      `Trip: ${trip === 'round-trip' ? 'Round trip' : 'One way'}`,
      `Departure: ${depart || '—'}`,
      trip === 'round-trip' ? `Return: ${returnDate || '—'}` : null,
      `Passengers: ${adults} adult(s)${children ? `, ${children} child(ren)` : ''}${infants ? `, ${infants} infant(s)` : ''}`,
      `Cabin: ${cabinLabel.en}`,
      'Please confirm availability and the total price.',
    ].filter(Boolean).join('\n')
  );

  const runSearch = async (overrides = {}) => {
    const q = {
      trip, from, to, depart, returnDate, adults, children, infants, cabin,
      ...overrides,
    };
    if (q.from === q.to) {
      setFlightError(t('Departure and destination cannot be the same airport.', 'لا يمكن أن يكون مطار المغادرة والوجهة نفسه.'));
      return;
    }
    if (!q.depart) {
      setFlightError(t('Please choose a departure date.', 'يرجى اختيار تاريخ المغادرة.'));
      return;
    }
    if (q.trip === 'round-trip' && !q.returnDate) {
      setFlightError(t('Please choose a return date, or switch to one-way.', 'يرجى اختيار تاريخ العودة أو التبديل إلى ذهاب فقط.'));
      return;
    }
    if (q.trip === 'round-trip' && q.returnDate < q.depart) {
      setFlightError(t('Return date cannot be before the departure date.', 'لا يمكن أن يكون تاريخ العودة قبل تاريخ المغادرة.'));
      return;
    }
    setFlightError('');
    setQuery(q);
    setSearchState('loading');
    setResults([]);
    setResultMeta(null);
    setStopFilter([]);
    setAirlineFilter([]);
    setMaxPrice(null);
    setDepBlock('any');
    setVisibleCount(10);
    setSortTab('cheapest');
    setSortBy('cheapest');
    setCheapestFirst(true);
    setLowCostOnly(false);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timer = setTimeout(() => controller.abort(), 55000);
    setSearchingMore(false);
    setExpandedId(null);

    // Cheapest-dates calendar loads alongside; it never blocks results.
    fetch('/api/flights/cheapest-dates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: q.from, to: q.to, date: q.depart }),
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.prices?.length) setCheapDates(d.prices); })
      .catch(() => {});

    const queryBody = {
      from: q.from, to: q.to, departDate: q.depart,
      returnDate: q.trip === 'round-trip' ? q.returnDate : undefined,
      adults: q.adults, children: q.children, infants: q.infants, cabin: q.cabin,
    };
    const postJson = async (url, body) => {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.results) throw new Error(data?.error || 'search-failed');
      return data;
    };
    const mergeResults = (incoming) => {
      setResults((prev) => {
        const byKey = new Map();
        for (const r of [...prev, ...incoming]) {
          const key = r.id || `${r.airline}|${r.departTime}|${r.price}`;
          const old = byKey.get(key);
          if (!old || r.price < old.price) byKey.set(key, r);
        }
        return [...byKey.values()].sort(
          (a, b) => a.price - b.price || a.totalDurationMins - b.totalDurationMins
        );
      });
    };

    try {
      let data = await postJson('/api/flights/search', queryBody);
      // Stale-while-revalidate: show cached fares instantly, refresh behind.
      if (data.stale) {
        setResults(data.results);
        setResultMeta(data);
        setSearchState('done');
        setSearchingMore(true);
        data = await postJson('/api/flights/search', { ...queryBody, refresh: true });
      }
      // First (partial) results render immediately…
      setResults(data.results);
      setResultMeta(data);
      setSearchState('done');
      // …then keep polling while Wego gathers the rest, updating in place.
      // Partial fares are already on screen; poll only while they are
      // still growing — stop early instead of burning the full deadline.
      const deadline = Date.now() + 20000;
      let lastCount = data.results.length;
      let stalePolls = 0;
      while (!data.complete && data.searchId && Date.now() < deadline && stalePolls < 4) {
        setSearchingMore(true);
        const waitMs = Math.min(2500, Math.max(800, data.pollAfterMs || 1500));
        await new Promise((r) => setTimeout(r, waitMs));
        if (controller.signal.aborted) return;
        try {
          data = await postJson('/api/flights/search/status', {
            ...queryBody, searchId: data.searchId,
          });
        } catch {
          break; // partial results already on screen stand
        }
        mergeResults(data.results);
        setResultMeta(data);
        stalePolls = data.results.length > lastCount ? 0 : stalePolls + 1;
        lastCount = Math.max(lastCount, data.results.length);
      }
      setSearchingMore(false);
    } catch (err) {
      if (err?.name === 'AbortError' && abortRef.current !== controller) return;
      setSearchingMore(false);
      setSearchState((prev) => (prev === 'done' ? 'done' : 'error'));
    } finally {
      clearTimeout(timer);
    }
  };

  const onSearch = (e) => {
    e.preventDefault();
    runSearch();
  };

  const pickCheapDate = (date) => {
    setDepart(date);
    let ret = returnDate;
    if (trip === 'round-trip' && (!ret || ret <= date)) {
      ret = addDaysISO(date, 14);
      setReturnDate(ret);
    }
    runSearch({ depart: date, returnDate: ret });
  };

  /* Derived result views */
  const paxTotal = query ? query.adults + query.children + query.infants : adults + children + infants;
  const priceBounds = useMemo(() => {
    if (!results.length) return null;
    const prices = results.map((r) => r.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [results]);
  const airlineOptions = useMemo(() => {
    const map = new Map();
    for (const r of results) {
      const name = r.legs[0]?.airline || r.airline;
      if (!name) continue;
      const prev = map.get(name);
      if (!prev || r.price < prev.minPrice) map.set(name, { name, code: r.legs.find((l) => l.airline === name)?.airlineCode || r.airlineCode, minPrice: r.price });
    }
    return [...map.values()].sort((a, b) => a.minPrice - b.minPrice);
  }, [results]);
  const stopCounts = useMemo(() => {
    const counts = { 0: 0, 1: 0, 2: 0 };
    for (const r of results) counts[Math.min(2, r.legs[0]?.stops ?? 0)] += 1;
    return counts;
  }, [results]);
  const bestScore = (r) => {
    if (!priceBounds) return r.price;
    const durations = results.map((x) => x.totalDurationMins);
    const dMin = Math.min(...durations);
    const dMax = Math.max(...durations);
    const pNorm = priceBounds.max === priceBounds.min ? 0 : (r.price - priceBounds.min) / (priceBounds.max - priceBounds.min);
    const dNorm = dMax === dMin ? 0 : (r.totalDurationMins - dMin) / (dMax - dMin);
    return pNorm * 0.65 + dNorm * 0.35;
  };
  const filtered = useMemo(() => {
    let list = results.filter((r) => {
      const leg = r.legs[0];
      if (stopFilter.length && !stopFilter.includes(Math.min(2, leg?.stops ?? 0))) return false;
      if (airlineFilter.length && !airlineFilter.includes(leg?.airline || r.airline)) return false;
      if (maxPrice != null && r.price > maxPrice) return false;
      if (lowCostOnly && !isLowCostResult(r)) return false;
      if (depBlock !== 'any') {
        const hour = Number((leg?.departTime || '00:00').slice(0, 2));
        const block = hour < 6 ? 'midnight' : hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'night';
        if (block !== depBlock) return false;
      }
      return true;
    });
    const by = {
      cheapest: (a, b) => a.price - b.price || a.totalDurationMins - b.totalDurationMins,
      fastest: (a, b) => a.totalDurationMins - b.totalDurationMins || a.price - b.price,
      best: (a, b) => bestScore(a) - bestScore(b),
      'depart-asc': (a, b) => (a.departTime || '').localeCompare(b.departTime || ''),
      'depart-desc': (a, b) => (b.departTime || '').localeCompare(a.departTime || ''),
    }[sortBy] || (() => 0);
    list = [...list].sort(by);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results, stopFilter, airlineFilter, maxPrice, depBlock, sortBy, priceBounds, lowCostOnly]);
  const tabSummary = useMemo(() => {
    if (!results.length) return null;
    const cheapest = [...results].sort((a, b) => a.price - b.price)[0];
    const fastest = [...results].sort((a, b) => a.totalDurationMins - b.totalDurationMins)[0];
    const best = [...results].sort((a, b) => bestScore(a) - bestScore(b))[0];
    return { cheapest, fastest, best };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results, priceBounds]);
  const durLabel = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`;
  const lowCostCount = useMemo(() => results.filter(isLowCostResult).length, [results]);
  const compareSourceCount = useMemo(
    () => (query ? (() => { const c = buildCompareSources(query, resultMeta, t); return c.sites.length + c.airlines.length; })() : 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, resultMeta, ar]
  );
  const applySort = (key) => {
    setSortBy(key);
    setSortTab(['cheapest', 'fastest', 'best'].includes(key) ? key : '');
    setCheapestFirst(key === 'cheapest');
    setVisibleCount(10);
  };

  const flightWhatsAppFor = (r) => {
    if (!query) return flightWhatsApp;
    const lines = [
      'Hello FIAUS Travel Agency, I want to book this flight I found on fiaus.com:',
      ...r.legs.map((leg, i) => `${r.legs.length > 1 ? (i === 0 ? 'Outbound' : 'Return') + ': ' : ''}${leg.airline} ${leg.from} ${leg.departTime} → ${leg.to} ${leg.arriveTime}${leg.arrivePlusDays ? ` (+${leg.arrivePlusDays})` : ''}, ${leg.stops === 0 ? 'direct' : `${leg.stops} stop (${leg.stopCities.join(', ')})`}, ${leg.durationText}`),
            `Dates: ${r.fareDate || query.depart}${query.trip === 'round-trip' ? ` → ${r.returnFareDate || query.returnDate}` : ' (one way)'}${r.cachedFare ? ` (cached fare via Aviasales${r.sellerName ? `, seller ${r.sellerName}` : ''})` : ''}`,
      `Passengers: ${query.adults} adult(s)${query.children ? `, ${query.children} child(ren)` : ''}${query.infants ? `, ${query.infants} infant(s)` : ''} · ${CABINS.find((c) => c.value === query.cabin)?.en}`,
      `Price shown: ${fmtSAR(r.price)} per person (${fmtSAR(r.price * paxTotal)} total)`,
      'Please confirm availability and the final total price.',
    ];
    return wa(lines.join('\n'));
  };

  /* ---------- FAQ state ---------- */
  const [openFaq, setOpenFaq] = useState(0);

  const services = [
    { icon: Ticket, en: 'Air Ticketing', arTitle: 'حجز تذاكر الطيران', body: t('Domestic and international tickets on major airlines, with baggage and date options explained clearly before you pay.', 'تذاكر داخلية ودولية على كبرى شركات الطيران، مع شرح واضح للأمتعة والمواعيد قبل الدفع.') },
    { icon: Package, en: 'Cargo Service', arTitle: 'خدمة الشحن', body: t('Send personal effects and parcels home — aligned with Biman Bangladesh cargo, with an airway bill for tracking.', 'أرسل أغراضك الشخصية وطرودك إلى بلدك — بالتنسيق مع شحن بيمان بنغلاديش، مع بوليصة شحن للتتبع.') },
    { icon: Globe, en: 'Worldwide Ticketing', arTitle: 'تذاكر حول العالم', body: t('Bangladesh, India, Pakistan, Philippines and many other countries — one desk for every route.', 'بنغلاديش والهند وباكستان والفلبين ودول كثيرة أخرى — مكتب واحد لكل الوجهات.') },
    { icon: FileText, en: 'Visa Assistance', arTitle: 'مساعدة التأشيرات', body: t('Guidance on documents, application forms and appointment steps for your destination.', 'إرشاد حول المستندات ونماذج الطلب وخطوات المواعيد لوجهتك.') },
    { icon: BedDouble, en: 'Hotel Booking', arTitle: 'حجز الفنادق', body: t('Hotels near the Haram, family stays and business hotels, matched to your budget.', 'فنادق قرب الحرم وإقامات عائلية وفنادق أعمال تناسب ميزانيتك.') },
    { icon: Moon, en: 'Umrah Packages', arTitle: 'باقات العمرة', body: t('Flights, hotel, transfers and Ziyarat arranged door to door for individuals and families.', 'طيران وفندق وتنقلات وزيارات مرتبة من الباب إلى الباب للأفراد والعائلات.') },
    { icon: Palmtree, en: 'Holiday Packages', arTitle: 'باقات العطلات', body: t('Family holidays and group trips planned day by day — you just pack and go.', 'عطلات عائلية ورحلات جماعية مخططة يوماً بيوم — عليك فقط تجهيز حقيبتك.') },
    { icon: ShieldCheck, en: 'Travel Insurance', arTitle: 'تأمين السفر', body: t('Cover for medical emergencies, trip cancellation and lost baggage, arranged before you fly.', 'تغطية للطوارئ الطبية وإلغاء الرحلة وفقدان الأمتعة، تُرتب قبل سفرك.') },
    { icon: Car, en: 'Airport Transfer', arTitle: 'نقل المطار', body: t('Pickup and drop-off between the airport, your hotel and home — booked with your ticket.', 'استقبال وتوصيل بين المطار وفندقك ومنزلك — يُحجز مع تذكرتك.') },
    { icon: Stamp, en: 'Document Attestation', arTitle: 'تصديق المستندات', body: t('Degree, marriage and birth certificates and other documents attested and legalised for Saudi and embassy use.', 'تصديق الشهادات الجامعية وعقود الزواج وشهادات الميلاد وغيرها للاستخدام في السعودية والسفارات.') },
    { icon: RefreshCcw, en: 'Date Change & Refunds', arTitle: 'تغيير المواعيد والاسترداد', body: t('Plans changed? We reissue tickets for new dates and chase refunds with the airline for you.', 'تغيرت خططك؟ نعيد إصدار التذاكر بمواعيد جديدة ونتابع الاسترداد مع شركة الطيران نيابة عنك.') },
    { icon: Users, en: 'Group & Corporate Travel', arTitle: 'سفر المجموعات والشركات', body: t('Worker groups, company trips and family blocks — group fares, one invoice, one point of contact.', 'مجموعات العمال ورحلات الشركات والعائلات — أسعار جماعية وفاتورة واحدة وجهة تواصل واحدة.') },
    { icon: Luggage, en: 'Extra Baggage & Cargo', arTitle: 'أمتعة إضافية وشحن', body: t('Pre-book extra kilos on your ticket, or ship the overflow as cargo from the same desk.', 'احجز كيلوغرامات إضافية مسبقاً على تذكرتك، أو اشحن الفائض كبضائع من نفس المكتب.') },
  ];

  const destinations = [
    { code: 'BD', grad: 'from-emerald-800 via-emerald-700 to-teal-600', name: t('Bangladesh', 'بنغلاديش'), cities: 'Dhaka · Chattogram · Sylhet', note: t('Home trips, family visits and cargo to Bangladesh — our busiest route, including Biman Bangladesh flights.', 'رحلات الوطن وزيارات العائلة والشحن إلى بنغلاديش — أكثر خطوطنا نشاطاً، بما فيها رحلات بيمان بنغلاديش.') },
    { code: 'IN', grad: 'from-orange-700 via-amber-600 to-yellow-500', name: t('India', 'الهند'), cities: 'Delhi · Mumbai · Hyderabad · Kochi', note: t('Tickets and cargo for family, work and medical travel across India.', 'تذاكر وشحن للعائلة والعمل والسفر الطبي في أنحاء الهند.') },
    { code: 'PK', grad: 'from-green-900 via-emerald-800 to-green-600', name: t('Pakistan', 'باكستان'), cities: 'Karachi · Lahore · Islamabad', note: t('Direct and connecting options from Saudi cities to Pakistan, with baggage planning included.', 'خيارات مباشرة وبربط من مدن السعودية إلى باكستان، مع تخطيط الأمتعة.') },
    { code: 'PH', grad: 'from-sky-800 via-blue-700 to-cyan-500', name: t('Philippines', 'الفلبين'), cities: 'Manila · Cebu · Davao', note: t('Flights home and cargo for Filipino families and workers in the Kingdom.', 'رحلات إلى الوطن وشحن للعائلات والعمال الفلبينيين في المملكة.') },
  ];

  const popularRoutes = [
    ['DMM', 'DAC'], ['RUH', 'DAC'], ['JED', 'DAC'], ['DMM', 'CGP'],
    ['DMM', 'DEL'], ['DMM', 'KHI'], ['DMM', 'MNL'], ['RUH', 'MNL'], ['DMM', 'DXB'],
  ];

  const faqs = [
    {
      q: t('How do I book a ticket with FIAUS?', 'كيف أحجز تذكرة مع فياوس؟'),
      a: t('Use the flight search above, then tap “Book through FIAUS on WhatsApp” — your route, dates and passengers are filled in for you. We confirm availability and the total price personally before anything is issued. You can also visit us at Jharna Super Market · ঝর্ণা সুপার মার্কেট or call +966511269264.', 'استخدم بحث الطيران أعلاه ثم اضغط «احجز عبر فياوس على واتساب» — ستُملأ وجهتك ومواعيدك وعدد المسافرين تلقائياً. نؤكد التوفر والسعر الإجمالي شخصياً قبل إصدار أي شيء. يمكنك أيضاً زيارتنا في سوبرماركت جارنا أو الاتصال على ‎+966511269264.'),
    },
    {
      q: t('Are the prices on this page live?', 'هل الأسعار في هذه الصفحة مباشرة؟'),
      a: t('Yes — the flight search above shows live fares from Wego metasearch (hundreds of airlines and booking sites), checked at the moment you search. Fares can change, so the final price is confirmed at booking; FIAUS can also book for you and confirm the total personally on WhatsApp before issuing your ticket.', 'نعم — بحث الطيران أعلاه يعرض أسعاراً مباشرة من محرك Wego (مئات شركات الطيران ومواقع الحجز)، يتم التحقق منها لحظة البحث. قد تتغير الأسعار، لذا يُؤكد السعر النهائي عند الحجز؛ ويمكن لفياوس أيضاً الحجز لك وتأكيد الإجمالي شخصياً عبر واتساب قبل إصدار تذكرتك.'),
    },
    {
      q: t('How does cargo shipping work?', 'كيف يعمل شحن البضائع؟'),
      a: t('Send the cargo enquiry form above and we reply with a quote. Then drop your parcel at Jharna Super Market · ঝর্ণা সুপার মার্কেট, we issue the airway bill, and you can track it until delivery. Cargo is aligned with Biman Bangladesh cargo services.', 'أرسل نموذج استفسار الشحن أعلاه وسنرد عليك بعرض سعر. ثم سلّم طردك في سوبرماركت جارنا، ونصدر بوليصة الشحن، ويمكنك تتبعه حتى التسليم. الشحن بالتنسيق مع خدمات شحن بيمان بنغلاديش.'),
    },
    {
      q: t('What can I ship, and what is not allowed?', 'ماذا يمكنني شحنه وما الممنوع؟'),
      a: t('Personal effects, documents, garments, packaged food and declared electronics are normally fine. Dangerous goods — flammables, gases, loose lithium batteries and anything prohibited by the airline or customs — cannot be shipped. Always declare batteries and electronics so we can pack and label them correctly.', 'الأغراض الشخصية والمستندات والملابس والأغذية المغلفة والإلكترونيات المُعلنة مقبولة عادة. المواد الخطرة — القابلة للاشتعال والغازات وبطاريات الليثيوم السائبة وأي شيء تحظره شركة الطيران أو الجمارك — لا يمكن شحنها. أعلن دائماً عن البطاريات والإلكترونيات لنغلفها ونعلّمها بشكل صحيح.'),
    },
    {
      q: t('Can you help with Umrah and visa paperwork?', 'هل تساعدون في العمرة وأوراق التأشيرة؟'),
      a: t('Yes — Umrah packages (flights, hotel near the Haram, transfers, Ziyarat) and visa document guidance are part of our services. Message us on WhatsApp with your dates and group size and we will outline the options.', 'نعم — باقات العمرة (طيران وفندق قرب الحرم وتنقلات وزيارات) وإرشاد مستندات التأشيرة من خدماتنا. راسلنا على واتساب بمواعيدك وعدد المجموعة وسنعرض الخيارات.'),
    },
    {
      q: t('Where are you located, and how do I reach you?', 'أين موقعكم وكيف أتواصل معكم؟'),
      a: t('We are at Jharna Super Market · ঝর্ণা সুপার মার্কেট. Call or WhatsApp +966511269264, or email fiaustech@hotmail.com — one message is enough to start a ticket or cargo enquiry.', 'نحن في سوبرماركت جارنا. اتصل أو راسل واتساب على ‎+966511269264 أو البريد fiaustech@hotmail.com — رسالة واحدة تكفي لبدء استفسار تذكرة أو شحن.'),
    },
  ];

  const contactItems = [
    { icon: MapPin, label: t('Location', 'الموقع'), value: t('Jharna Super Market · ঝর্ণা সুপার মার্কেট', 'سوبرماركت جارنا'), href: null },
    { icon: Phone, label: t('Phone / WhatsApp', 'الهاتف / واتساب'), value: PHONE_DISPLAY, href: 'tel:+966511269264' },
    { icon: Mail, label: t('Email', 'البريد الإلكتروني'), value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: MessageCircle, label: 'WhatsApp', value: t('Chat with FIAUS Travel', 'تحدث مع فياوس للسفر'), href: wa('Hello FIAUS Travel Agency, I have a question.') },
  ];


  return (
    <main className="travel-premium overflow-x-clip bg-[#f4f8fb] transition-colors dark:bg-navy-900">
      {/* New Year offer — first thing on entry */}
      <a href="#flight-search" className="relative z-20 mt-[72px] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-sky-700 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-sky-800 sm:mt-20">
        <span>{t('🎉 New Year Offer — 5% discount on booking', '🎉 عرض السنة الجديدة — خصم ٥٪ على الحجز')}</span>
        <span dir="ltr" className="rounded-md bg-white px-2 py-0.5 font-mono font-extrabold tracking-widest text-sky-800">FIAUS27</span>
        <span className="underline underline-offset-2">{t('Book now', 'احجز الآن')}</span>
      </a>
      {/* ---------- 1. Hero ---------- */}
      <section className="travel-hero-cover relative overflow-hidden bg-[#082f49] text-white">
        <img src="/assets/travel/hero-fly.jpg?v=2" alt="" aria-hidden="true" className="travel-hero-plane pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center]" />
        {/* Decorative sky glow + dotted flight path */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 end-[-10%] h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="absolute bottom-0 start-[-6%] h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
          <svg className="absolute inset-x-0 top-16 h-64 w-full text-sky-300/25" viewBox="0 0 1200 260" fill="none" preserveAspectRatio="none">
            <path d="M-20 220 C 260 60, 520 240, 760 110 S 1120 40, 1240 90" stroke="currentColor" strokeWidth="2" strokeDasharray="3 10" strokeLinecap="round" />
          </svg>
          <Plane className="absolute end-[12%] top-24 hidden h-7 w-7 rotate-45 text-sky-200/50 lg:block" />
        </div>
        <div className="container-site relative pt-10 sm:pt-14 pb-24 sm:pb-28">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-sky-100/70">
            <Link to="/" className="transition-colors hover:text-white">{t('Home', 'الرئيسية')}</Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span aria-current="page" className="text-sky-100">{t('Travel Agency', 'وكالة السفر')}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="travel-hero-logo inline-block rounded-[22px] bg-white px-5 py-3 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)] ring-1 ring-white/60">
                <AgencyLogo className="h-20 w-auto sm:h-24" fallbackClassName="h-20 w-auto text-[#0b2a5b] sm:h-24" />
              </div>
              <p className="mt-6 flex items-center gap-3 text-eyebrow uppercase text-amber-300">
                <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
                {t('Your Travel Partner in Saudi Arabia & Worldwide', 'شريكك للسفر في السعودية وحول العالم')}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
                {t('Fly Smarter. Ship Faster.', 'سافر بذكاء. اشحن بسرعة.')}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-sky-50/85 sm:text-lg">
                {t(
                  'Air tickets, cargo service and worldwide ticketing — to Bangladesh, India, Pakistan, the Philippines and many other countries. One desk, honest prices, personal confirmation.',
                  'تذاكر طيران وخدمة شحن وتذاكر حول العالم — إلى بنغلاديش والهند وباكستان والفلبين ودول كثيرة أخرى. مكتب واحد وأسعار صادقة وتأكيد شخصي.'
                )}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#flight-search" className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 font-semibold text-[#082f49] transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  <Plane className="h-4 w-4" aria-hidden="true" />
                  {t('Search flights', 'ابحث عن رحلات')}
                </a>
                <a href="#cargo" className="btn-on-dark px-6 py-3.5 text-[15px]">
                  <Package className="h-4 w-4" aria-hidden="true" />
                  {t('Ship cargo', 'اشحن بضائع')}
                </a>
                <a href={wa('Hello FIAUS Travel Agency, I want to plan a trip.')} target="_blank" rel="noopener noreferrer" className="btn-on-dark px-6 py-3.5 text-[15px]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t('Ask on WhatsApp', 'اسأل عبر واتساب')}
                </a>
              </div>

              {/* Popular route chips — load straight into the search below */}
              <p className="mt-9 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200/80">
                {t('Popular routes', 'خطوط شائعة')}
              </p>
              <ul className="mt-3 flex max-w-xl flex-wrap gap-2">
                {popularRoutes.slice(0, 6).map(([a, b]) => (
                  <li key={`${a}-${b}`}>
                    <button
                      type="button"
                      onClick={() => {
                        setFrom(a); setTo(b); resetSearch();
                        document.getElementById('flight-search')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-300/35 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-sky-50 transition-colors hover:border-amber-300/70 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      <Plane className="h-3.5 w-3.5 rotate-45 text-amber-300" aria-hidden="true" />
                      <span dir="ltr" className="min-w-0 break-words text-start">{airportByCode(a)?.city} {a} → {airportByCode(b)?.city} {b}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-sky-50/90">
                {[
                  { icon: BadgeCheck, text: t('Personally confirmed before issuing', 'تأكيد شخصي قبل الإصدار') },
                  { icon: Ticket, text: t('Ticket + cargo, one desk', 'التذكرة والشحن من مكتب واحد') },
                  { icon: MapPin, text: t('Inside Jharna Super Market · ঝর্ণা সুপার মার্কেট', 'داخل سوبرماركت جارنا') },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />{text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:col-span-5">
              <div className="travel-route-card relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[28px] border border-white/20 bg-white/[0.07] p-6 shadow-[0_36px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:ms-auto">
                <div aria-hidden="true" className="absolute -top-20 end-0 h-52 w-52 rounded-full bg-sky-400/30 blur-3xl" />
                <div aria-hidden="true" className="absolute -bottom-24 start-0 h-52 w-52 rounded-full bg-amber-400/20 blur-3xl" />
                <div className="relative flex items-center justify-between gap-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-sky-200">{t('Live route search', 'بحث مباشر عن الخطوط')}</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-bold text-emerald-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />{t('Live fares', 'أسعار مباشرة')}</span>
                </div>
                <div className="relative mt-7 flex items-end justify-between" dir="ltr">
                  <div><p className="text-4xl font-black tracking-tight">DMM</p><p className="mt-1 text-sm font-semibold text-sky-100/80">Dammam</p></div>
                  <div className="mb-3 flex flex-1 items-center px-3" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="travel-route-line h-px flex-1" />
                    <Plane className="h-6 w-6 rotate-45 text-amber-300" />
                    <span className="travel-route-line h-px flex-1" />
                    <span className="h-2 w-2 rounded-full bg-sky-300" />
                  </div>
                  <div className="text-end"><p className="text-4xl font-black tracking-tight">DAC</p><p className="mt-1 text-sm font-semibold text-sky-100/80">Dhaka</p></div>
                </div>
                <div className="relative mt-7 grid grid-cols-3 gap-2.5 text-center">
                  {[
                    { icon: Ticket, label: t('Air tickets', 'تذاكر طيران') },
                    { icon: Package, label: t('Cargo', 'شحن') },
                    { icon: Globe, label: t('Worldwide', 'حول العالم') },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="rounded-2xl border border-white/12 bg-white/[0.06] px-2 py-3.5">
                      <Icon className="mx-auto h-5 w-5 text-amber-300" aria-hidden="true" />
                      <p className="mt-1.5 text-xs font-bold text-white">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="relative mt-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-slate-900 shadow-panel">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-700 text-white"><Zap className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="text-sm leading-snug"><strong className="block">{t('Compare live fares below', 'قارن الأسعار المباشرة بالأسفل')}</strong><span className="text-slate-600">{t('Personally confirmed on WhatsApp', 'تأكيد شخصي عبر واتساب')}</span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact strip */}
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-sky-200/25 bg-sky-200/25 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <Icon className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200/80">{label}</span>
                    <span className="block truncate text-[15px] font-semibold text-white" dir={value.includes('@') || value.startsWith('+') ? 'ltr' : undefined}>{value}</span>
                  </span>
                </>
              );
              const cls = 'flex min-w-0 items-center gap-3 bg-[#082f49] px-5 py-4';
              return href ? (
                <a key={label} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} transition-colors hover:bg-[#0b3d5e]`}>{inner}</a>
              ) : (
                <div key={label} className={cls}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- 2. Flight search ---------- */}
      <section id="flight-search" className="relative z-10 -mt-14 scroll-mt-24 pb-16 sm:-mt-16 sm:pb-20">
        <div className="container-site">
          <div className="travel-search-card min-w-0 rounded-[28px] border border-white bg-white p-4 min-[400px]:p-5 shadow-[0_36px_80px_-28px_rgba(8,47,73,0.45)] ring-1 ring-sky-900/5 dark:border-slate-800 dark:bg-navy-850 sm:p-8">
          <SectionHead
            eyebrow={t('Flight search', 'بحث الطيران')}
            title={t('Find your flight', 'ابحث عن رحلتك')}
            lead={t(
              'Pick your route and dates to see live fares right here — hundreds of airlines and booking sites compared in seconds. Book online, or let FIAUS confirm it personally on WhatsApp.',
              'اختر خطك ومواعيدك لرؤية الأسعار المباشرة هنا — مئات شركات الطيران ومواقع الحجز تُقارن في ثوانٍ. احجز عبر الإنترنت أو دع فياوس تؤكده شخصياً عبر واتساب.'
            )}
          />

          <form onSubmit={onSearch} className="travel-form mt-7 min-w-0 rounded-[22px] border border-sky-100 bg-gradient-to-b from-sky-50/90 to-white p-4 dark:border-slate-800 dark:from-navy-900/70 dark:to-navy-850 sm:p-6" noValidate>
            <fieldset>
              <legend className="sr-only">{t('Trip type', 'نوع الرحلة')}</legend>
              <div className="grid w-full max-w-sm grid-cols-2 rounded-full border border-sky-200 bg-white p-1.5 shadow-sm dark:border-slate-700 dark:bg-navy-900/60 sm:inline-grid" role="radiogroup" aria-label={t('Trip type', 'نوع الرحلة')}>
                {[
                  { value: 'round-trip', label: t('Round trip', 'ذهاب وعودة') },
                  { value: 'one-way', label: t('One way', 'ذهاب فقط') },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={trip === opt.value}
                    onClick={() => { setTrip(opt.value); resetSearch(); }}
                    className={`min-w-0 rounded-full px-3 py-2.5 text-sm font-bold transition-all sm:px-5 ${trip === opt.value ? 'bg-[#082f49] text-white shadow-md' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid grid-cols-1 gap-4 [&>*]:min-w-0 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <AirportAutocomplete
                id="flight-from" label={t('From', 'من')} value={from}
                onChange={(code) => { setFrom(code); resetSearch(); }}
                t={t} ar={ar} inputCls={inputCls} labelCls={labelCls}
              />
              <div className="flex items-end justify-center pb-0.5">
                <button
                  type="button"
                  onClick={swap}
                  aria-label={t('Swap departure and destination', 'تبديل المغادرة والوجهة')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sky-200 bg-white text-sky-700 shadow-sm transition-all hover:rotate-180 hover:border-sky-500 hover:bg-sky-50 dark:border-slate-700 dark:bg-navy-850 dark:text-sky-300"
                >
                  <ArrowLeftRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </div>
              <AirportAutocomplete
                id="flight-to" label={t('To', 'إلى')} value={to}
                onChange={(code) => { setTo(code); resetSearch(); }}
                t={t} ar={ar} inputCls={inputCls} labelCls={labelCls}
              />
              <div>
                <label htmlFor="flight-depart" className={labelCls}>{t('Departure date', 'تاريخ المغادرة')}</label>
                <input id="flight-depart" type="date" className={inputCls} min={today} value={depart} onChange={(e) => { setDepart(e.target.value); resetSearch(); }} />
              </div>
              <div>
                <label htmlFor="flight-return" className={labelCls}>{t('Return date', 'تاريخ العودة')}</label>
                <input
                  id="flight-return" type="date" className={`${inputCls} disabled:opacity-50`}
                  min={depart || today} value={returnDate} disabled={trip === 'one-way'}
                  onChange={(e) => { setReturnDate(e.target.value); resetSearch(); }}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 [&>*]:min-w-0 lg:grid-cols-5">
              {[
                { id: 'pax-adults', label: t('Adults (12+)', 'بالغون (12+)'), value: adults, set: setAdults, min: 1, max: 9 },
                { id: 'pax-children', label: t('Children (2–11)', 'أطفال (2–11)'), value: children, set: setChildren, min: 0, max: 8 },
                { id: 'pax-infants', label: t('Infants (under 2)', 'رضّع (أقل من 2)'), value: infants, set: setInfants, min: 0, max: 4 },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className={labelCls}>{f.label}</label>
                  <select id={f.id} className={inputCls} value={f.value} onChange={(e) => { f.set(Number(e.target.value)); resetSearch(); }}>
                    {Array.from({ length: f.max - f.min + 1 }, (_, i) => f.min + i).map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              ))}
              <div>
                <label htmlFor="flight-cabin" className={labelCls}>{t('Cabin', 'الدرجة')}</label>
                <select id="flight-cabin" className={inputCls} value={cabin} onChange={(e) => { setCabin(e.target.value); resetSearch(); }}>
                  {CABINS.map((c) => <option key={c.value} value={c.value}>{ar ? c.ar : c.en}</option>)}
                </select>
              </div>
              <div className="col-span-2 flex items-end lg:col-span-1">
                <button type="submit" className={`${skyBtn} w-full`}>
                  <Search className="h-4 w-4" aria-hidden="true" />
                  {t('Search flights', 'ابحث عن رحلات')}
                </button>
              </div>
            </div>

            {flightError && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {flightError}
              </p>
            )}

          </form>
          </div>

          {/* ---------- Live results ---------- */}
          <div ref={resultsRef} className="min-w-0 scroll-mt-24" aria-live="polite">
            {searchState === 'loading' && query && (
              <div className="mt-8" role="status">
                <div className="card travel-searching-card overflow-hidden px-4 py-7 text-center sm:px-8">
                  <p className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-xl">
                    {t('Searching hundreds of travel sites…', 'نبحث في مئات مواقع السفر…')}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    <span dir="ltr">{airportByCode(query.from)?.city || query.from} ({query.from}) → {airportByCode(query.to)?.city || query.to} ({query.to})</span>
                    {' · '}{niceDate(query.depart, ar)}
                    {query.trip === 'round-trip' ? ` → ${niceDate(query.returnDate, ar)}` : ''}
                  </p>
                  <SearchPlane from={query.from} to={query.to} step={loadStep} t={t} />
                  <p className="mx-auto mt-1 flex max-w-md items-center justify-center gap-2 text-[13px] text-slate-500 dark:text-slate-400">
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-sky-600" aria-hidden="true" />
                    {t('First fares usually appear in a few seconds — the rest keep loading below.', 'تظهر أول الأسعار عادة خلال ثوانٍ — والباقي يكمل التحميل بالأسفل.')}
                  </p>
                </div>
                <SkeletonCards />
              </div>
            )}

            {(searchState === 'done' || searchState === 'error') && query && (
              <div className="mt-8">
                <div className="flex min-w-0 flex-wrap items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="break-words text-xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                      <span dir="ltr">{airportByCode(query.from)?.city || query.from} ({query.from}) → {airportByCode(query.to)?.city || query.to} ({query.to})</span>
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {niceDate(query.depart, ar)}
                      {query.trip === 'round-trip' ? ` → ${niceDate(query.returnDate, ar)}` : ` · ${t('One way', 'ذهاب فقط')}`}
                      {' · '}{paxSummary} · {ar ? CABINS.find((c) => c.value === query.cabin)?.ar : CABINS.find((c) => c.value === query.cabin)?.en}
                    </p>
                  </div>
                  {searchState === 'done' && results.length > 0 && (
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {t(
                        `${filtered.length} of ${resultMeta?.totalCandidates?.toLocaleString('en-US') || results.length} flights`,
                        `${filtered.length} من ${resultMeta?.totalCandidates?.toLocaleString('en-US') || results.length} رحلة`
                      )}
                      {compareSourceCount > 0 && (
                        <span className="text-sky-700 dark:text-sky-300"> · {t(`compare on ${compareSourceCount} sources below`, `قارن في ${compareSourceCount} مصدراً أدناه`)}</span>
                      )}
                      {resultMeta?.cached && !searchingMore && (
                        <span className="text-sky-700 dark:text-sky-300"> · {t('cached fares, checked minutes ago', 'أسعار محفوظة تم التحقق منها قبل دقائق')}</span>
                      )}
                    </p>
                  )}
                </div>

                {searchingMore && (
                  <div className="travel-partial-banner mt-4" role="status">
                    <SearchPlane from={query.from} to={query.to} step={loadStep} t={t} compact />
                    <p className="min-w-0 text-sm font-semibold text-sky-950 dark:text-sky-100">
                      {results.length > 0
                        ? t(`Showing the first ${results.length} fares — still searching more sites for cheaper ones…`,
                            `نعرض أول ${results.length} سعراً — ما زلنا نبحث في مواقع أخرى عن أسعار أرخص…`)
                        : t('Refreshing fares…', 'نحدّث الأسعار…')}
                    </p>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-sky-700 dark:text-sky-300" aria-hidden="true" />
                  </div>
                )}

                {/* Cheapest dates strip */}
                {cheapDates.length > 0 && (
                  <div className="card travel-dates mt-5 min-w-0 overflow-hidden p-4 sm:p-5">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold text-slate-950 dark:text-white">
                      <Wallet className="h-4 w-4 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                      {t('Cheapest one-way fares by date', 'أرخص أسعار الذهاب حسب التاريخ')}
                      <span className="font-medium text-slate-500 dark:text-slate-400">
                        {t('— tap a date to search it', '— اضغط تاريخاً للبحث فيه')}
                      </span>
                    </p>
                    <div ref={cheapStripRef} className="mt-3 flex max-w-full snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:thin]" dir="ltr">
                      {cheapDates.map((d) => {
                        const isCheapest = d.price === Math.min(...cheapDates.map((x) => x.price));
                        const isSelected = d.date === query.depart;
                        const dt = new Date(`${d.date}T00:00:00`);
                        return (
                          <button
                            key={d.date}
                            type="button"
                            data-date={d.date}
                            onClick={() => pickCheapDate(d.date)}
                            aria-pressed={isSelected}
                            className={`travel-date w-[96px] flex-none snap-start rounded-2xl border px-2 py-3 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                              isSelected
                                ? 'border-sky-700 bg-sky-700 text-white'
                                : isCheapest
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200'
                            }`}
                          >
                            <span className="block text-[11px] font-semibold uppercase">
                              {dt.toLocaleDateString('en-GB', { weekday: 'short' })} {dt.getDate()} {dt.toLocaleDateString('en-GB', { month: 'short' })}
                            </span>
                            <span className="mt-0.5 block text-sm font-extrabold tabular-nums">{fmtSAR(d.price)}</span>
                            {isCheapest && <span className="block text-[10px] font-bold uppercase tracking-wide">{t('Cheapest', 'الأرخص')}</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {searchState === 'error' || results.length === 0 ? (
                  <div className="card mt-5 p-6 text-center sm:p-8">
                    <AlertTriangle className="mx-auto h-8 w-8 text-amber-500" aria-hidden="true" />
                    <p className="mt-3 font-bold text-slate-950 dark:text-white">
                      {searchState === 'error'
                        ? t('Live search is unavailable right now', 'البحث المباشر غير متاح حالياً')
                        : t('No flights found for these dates', 'لا توجد رحلات لهذه المواعيد')}
                    </p>
                    <p className="mx-auto mt-1 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(
                        'Try different dates above, compare on the sites below, or send FIAUS your route on WhatsApp and we will find options for you personally.',
                        'جرّب مواعيد مختلفة أعلاه، أو قارن في المواقع أدناه، أو أرسل خطك إلى فياوس عبر واتساب وسنجد لك خيارات شخصياً.'
                      )}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Cheapest-first + low-cost toggles (prominent toolbar) */}
                    <div className="tu-toolbar" role="group" aria-label={t('Result options', 'خيارات النتائج')}>
                      <button
                        type="button" role="switch" aria-checked={cheapestFirst}
                        onClick={() => applySort(cheapestFirst ? 'best' : 'cheapest')}
                        className="tu-toggle"
                      >
                        <span className="tu-switch" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5">
                            <PiggyBank className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {t('Cheapest first', 'الأرخص أولاً')}
                          </span>
                          <small>{cheapestFirst
                            ? t('Lowest fare on top', 'أقل سعر في الأعلى')
                            : t('Turn on for lowest fare on top', 'فعّله لوضع أقل سعر في الأعلى')}</small>
                        </span>
                      </button>
                      <button
                        type="button" role="switch" aria-checked={lowCostOnly}
                        onClick={() => { setLowCostOnly((v) => !v); setVisibleCount(10); }}
                        className="tu-toggle"
                      >
                        <span className="tu-switch" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5">
                            <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {t('Low-cost airlines only', 'شركات الطيران الاقتصادية فقط')}
                          </span>
                          <small>{t(
                            `${lowCostCount} low-cost ${lowCostCount === 1 ? 'fare' : 'fares'} in these results`,
                            `${lowCostCount} سعراً اقتصادياً في هذه النتائج`
                          )}</small>
                        </span>
                      </button>
                      <p className="tu-source-count">
                        {t(
                          `Live fares via Wego + Aviasales cached fares · compare on ${compareSourceCount} more sources below ↓`,
                          `أسعار مباشرة عبر Wego + أسعار Aviasales المحفوظة · قارن في ${compareSourceCount} مصدراً آخر أدناه ↓`
                        )}
                      </p>
                    </div>

                    {/* Cheapest / Fastest / Best tabs */}
                    {tabSummary && (
                      <div className="mt-5 grid w-full grid-cols-[repeat(3,minmax(0,1fr))] gap-2 sm:gap-3" role="tablist" aria-label={t('Sort results', 'ترتيب النتائج')}>
                        {[
                          { key: 'cheapest', icon: Wallet, label: t('Cheapest', 'الأرخص'), main: fmtSAR(tabSummary.cheapest.price), sub: durLabel(tabSummary.cheapest.totalDurationMins) },
                          { key: 'fastest', icon: Zap, label: t('Fastest', 'الأسرع'), main: durLabel(tabSummary.fastest.totalDurationMins), sub: fmtSAR(tabSummary.fastest.price) },
                          { key: 'best', icon: Sparkles, label: t('Best', 'الأفضل'), main: fmtSAR(tabSummary.best.price), sub: durLabel(tabSummary.best.totalDurationMins) },
                        ].map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            role="tab"
                            aria-selected={sortTab === tab.key}
                            onClick={() => applySort(tab.key)}
                            className={`travel-tab min-w-0 overflow-hidden rounded-2xl border px-2.5 py-3.5 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 min-[400px]:px-3 sm:px-5 sm:py-4 ${
                              sortTab === tab.key
                                ? 'border-sky-700 bg-gradient-to-br from-sky-700 to-[#082f49] text-white shadow-panel ring-1 ring-sky-700/40'
                                : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-800 dark:bg-navy-850 dark:text-slate-100'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-1 text-[11px] font-bold uppercase tracking-wide opacity-85 sm:gap-1.5 sm:text-xs">
                              <tab.icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> <span className="truncate">{tab.label}</span>
                            </span>
                            <span className="mt-1 block truncate text-sm font-extrabold tabular-nums tracking-tight min-[400px]:text-base sm:text-xl" dir="ltr">{tab.main}</span>
                            <span className="mt-0.5 block truncate text-[11px] tabular-nums opacity-75 sm:text-xs" dir="ltr">{tab.sub}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
                      {/* Filters */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setFiltersOpen((o) => !o)}
                          aria-expanded={filtersOpen}
                          className="btn-secondary w-full lg:hidden"
                        >
                          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                          {t('Filters', 'عوامل التصفية')}
                          {(stopFilter.length + airlineFilter.length + (maxPrice != null ? 1 : 0) + (depBlock !== 'any' ? 1 : 0) + (lowCostOnly ? 1 : 0)) > 0 &&
                            ` (${stopFilter.length + airlineFilter.length + (maxPrice != null ? 1 : 0) + (depBlock !== 'any' ? 1 : 0)})`}
                        </button>
                        <aside className={`${filtersOpen ? 'mt-4 block' : 'hidden'} card travel-filters min-w-0 overflow-hidden p-5 lg:sticky lg:top-24 lg:mt-0 lg:block`} aria-label={t('Filters', 'عوامل التصفية')}>
                          <div className="flex items-center justify-between">
                            <h4 className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
                              <SlidersHorizontal className="h-4 w-4 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                              {t('Filters', 'عوامل التصفية')}
                            </h4>
                            {(stopFilter.length || airlineFilter.length || maxPrice != null || depBlock !== 'any' || lowCostOnly) ? (
                              <button
                                type="button"
                                onClick={() => { setStopFilter([]); setAirlineFilter([]); setMaxPrice(null); setDepBlock('any'); setLowCostOnly(false); }}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" /> {t('Clear all', 'مسح الكل')}
                              </button>
                            ) : null}
                          </div>

                          <fieldset className="mt-5 min-w-0">
                            <legend className="text-sm font-bold text-slate-950 dark:text-white">{t('Stops', 'التوقفات')}</legend>
                            <div className="mt-2 space-y-1.5">
                              {[
                                { v: 0, label: t('Direct', 'مباشرة') },
                                { v: 1, label: t('1 stop', 'توقف واحد') },
                                { v: 2, label: t('2+ stops', 'توقفان فأكثر') },
                              ].map((o) => (
                                <label key={o.v} className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                                  <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded accent-sky-700"
                                    checked={stopFilter.includes(o.v)}
                                    onChange={(e) => setStopFilter((f) => (e.target.checked ? [...f, o.v] : f.filter((x) => x !== o.v)))}
                                  />
                                  <span className="min-w-0 flex-1">{o.label}</span>
                                  <span className="text-xs tabular-nums text-slate-400">{stopCounts[o.v]}</span>
                                </label>
                              ))}
                            </div>
                          </fieldset>

                          {priceBounds && priceBounds.max > priceBounds.min && (
                            <div className="mt-6">
                              <label htmlFor="max-price" className="text-sm font-bold text-slate-950 dark:text-white">
                                {t('Max price per person', 'أقصى سعر للشخص')}
                              </label>
                              <p className="mt-1 text-sm font-semibold tabular-nums text-sky-800 dark:text-sky-300" dir="ltr">
                                {fmtSAR(maxPrice ?? priceBounds.max)}
                              </p>
                              <input
                                id="max-price"
                                type="range"
                                min={priceBounds.min}
                                max={priceBounds.max}
                                step={10}
                                value={maxPrice ?? priceBounds.max}
                                onChange={(e) => setMaxPrice(Number(e.target.value) >= priceBounds.max ? null : Number(e.target.value))}
                                className="mt-1 w-full min-w-0 accent-sky-700"
                              />
                              <div className="flex justify-between text-[11px] tabular-nums text-slate-400" dir="ltr">
                                <span>{fmtSAR(priceBounds.min)}</span>
                                <span>{fmtSAR(priceBounds.max)}</span>
                              </div>
                            </div>
                          )}

                          <fieldset className="mt-6 min-w-0">
                            <legend className="text-sm font-bold text-slate-950 dark:text-white">{t('Airlines', 'شركات الطيران')}</legend>
                            <div className="mt-2 max-h-56 space-y-1.5 overflow-y-auto pe-1">
                              {airlineOptions.map((a) => (
                                <label key={a.name} className="flex min-w-0 cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                                  <input
                                    type="checkbox"
                                    className="h-4 w-4 shrink-0 rounded accent-sky-700"
                                    checked={airlineFilter.includes(a.name)}
                                    onChange={(e) => setAirlineFilter((f) => (e.target.checked ? [...f, a.name] : f.filter((x) => x !== a.name)))}
                                  />
                                  <AirlineLogo code={a.code} name={a.name} size="sm" />
                                  <span className="min-w-0 flex-1 truncate">{a.name}</span>
                                  {LOW_COST_CODES.has(String(a.code || '').toUpperCase()) && (
                                    <span className="tu-lowcost-mini">{t('Low-cost', 'اقتصادية')}</span>
                                  )}
                                  <span className="shrink-0 text-xs tabular-nums text-slate-400" dir="ltr">{fmtSAR(a.minPrice)}+</span>
                                </label>
                              ))}
                            </div>
                          </fieldset>

                          <div className="mt-6">
                            <label htmlFor="dep-block" className="text-sm font-bold text-slate-950 dark:text-white">
                              {t('Departure time', 'وقت المغادرة')}
                            </label>
                            <select id="dep-block" className={`${inputCls} mt-2`} value={depBlock} onChange={(e) => setDepBlock(e.target.value)}>
                              <option value="any">{t('Any time', 'أي وقت')}</option>
                              <option value="midnight">{t('Night (00:00–06:00)', 'ليلاً (00:00–06:00)')}</option>
                              <option value="morning">{t('Morning (06:00–12:00)', 'صباحاً (06:00–12:00)')}</option>
                              <option value="afternoon">{t('Afternoon (12:00–18:00)', 'بعد الظهر (12:00–18:00)')}</option>
                              <option value="night">{t('Evening (18:00–24:00)', 'مساءً (18:00–24:00)')}</option>
                            </select>
                          </div>
                        </aside>
                      </div>

                      {/* Result cards */}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                          <p className="text-sm text-slate-600 dark:text-slate-300">
                            {t(`${filtered.length} flights shown`, `عرض ${filtered.length} رحلة`)}
                          </p>
                          <div className="flex items-center gap-2">
                            <label htmlFor="sort-by" className="text-sm font-medium text-slate-600 dark:text-slate-300">{t('Sort', 'ترتيب')}</label>
                            <select
                              id="sort-by"
                              className="field-input w-auto min-w-0 max-w-full py-2"
                              value={sortBy}
                              onChange={(e) => applySort(e.target.value)}
                            >
                              <option value="best">{t('Best', 'الأفضل')}</option>
                              <option value="cheapest">{t('Cheapest first', 'الأرخص أولاً')}</option>
                              <option value="fastest">{t('Fastest first', 'الأسرع أولاً')}</option>
                              <option value="depart-asc">{t('Earliest departure', 'أبكر مغادرة')}</option>
                              <option value="depart-desc">{t('Latest departure', 'أحدث مغادرة')}</option>
                            </select>
                          </div>
                        </div>

                        {filtered.length === 0 ? (
                          <div className="card mt-4 p-6 text-center">
                            <p className="font-bold text-slate-950 dark:text-white">{t('No flights match these filters', 'لا توجد رحلات تطابق عوامل التصفية')}</p>
                            <button
                              type="button"
                              onClick={() => { setStopFilter([]); setAirlineFilter([]); setMaxPrice(null); setDepBlock('any'); setLowCostOnly(false); }}
                              className="mt-3 text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300"
                            >
                              {t('Clear all filters', 'مسح كل عوامل التصفية')}
                            </button>
                          </div>
                        ) : (
                          <ul className="mt-4 space-y-4">
                            {filtered.slice(0, visibleCount).map((r, idx) => (
                              <li key={r.id || `${r.airline}-${r.departTime}-${r.price}-${idx}`} className={`card travel-result tu-result-card min-w-0 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_56px_-24px_rgba(8,47,73,0.45)] ${idx === 0 && cheapestFirst ? 'tu-is-top' : ''}`}>
                                <div className="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,1fr)_190px]">
                                  <div className="min-w-0 p-4 min-[400px]:p-5 sm:p-6">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <AirlineLogo code={r.airlineCode} name={r.airline} />
                                      <span className="min-w-0 break-words text-[15px] font-bold leading-snug text-slate-950 dark:text-white sm:text-base">{r.airline}</span>
                                      {r.labels.includes('cheapest') && (
                                        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{t('Cheapest', 'الأرخص')}</span>
                                      )}
                                      {r.labels.includes('cheapest_direct') && (
                                        <span className="rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-sky-800 dark:bg-sky-950 dark:text-sky-300">{t('Cheapest direct', 'أرخص مباشرة')}</span>
                                      )}
                                      {isLowCostResult(r) && (
                                        <span className="tu-lowcost-badge"><Tag className="h-3 w-3" aria-hidden="true" />{t('Low-cost airline', 'طيران اقتصادي')}</span>
                                      )}
                                      {r.cachedFare && (
                                        <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-violet-800 dark:bg-violet-950 dark:text-violet-300">
                                          {t('Aviasales · cached fare', 'Aviasales · سعر محفوظ')}
                                          {r.fareDate && r.fareDate !== query.depart ? ` · ${niceDate(r.fareDate, ar)}` : ''}
                                        </span>
                                      )}
                                      {r.labels.includes('best_value') && (
                                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:bg-amber-950 dark:text-amber-300">{t('Best value', 'أفضل قيمة')}</span>
                                      )}
                                    </div>
                                    <div className="mt-4 space-y-4">
                                      {r.legs.map((leg, li) => (
                                        <LegRow
                                          key={li}
                                          leg={leg}
                                          t={t}
                                          dateLabel={r.legs.length > 1 ? niceDate(li === 0 ? (r.fareDate || query.depart) : (r.returnFareDate || query.returnDate), ar) : (r.fareDate && r.fareDate !== query.depart ? niceDate(r.fareDate, ar) : '')}
                                        />
                                      ))}
                                    </div>
                                    {/* Booking source — always visible, no click needed */}
                                    <div className="travel-source-strip">
                                      <Store className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                                      <p className="min-w-0 text-[13px] leading-snug text-slate-700 dark:text-slate-200">
                                        <strong className="font-bold text-slate-950 dark:text-white">
                                          {r.sellerName
                                            ? t(`Book via ${r.bookingSource || 'Wego'} · seller: ${r.sellerName}`, `احجز عبر ${r.bookingSource || 'Wego'} · البائع: ${r.sellerName}`)
                                            : t(`Book via ${r.bookingSource || 'Wego'}`, `احجز عبر ${r.bookingSource || 'Wego'}`)}
                                        </strong>
                                        {r.sourceHost && <span dir="ltr" className="text-slate-500 dark:text-slate-400"> ({r.sourceHost})</span>}
                                        {!r.sellerName && !r.cachedFare && (
                                          <span className="text-slate-500 dark:text-slate-400">
                                            {' — '}{t('Wego shows the final seller at checkout', 'يُظهر Wego البائع النهائي عند الدفع')}
                                          </span>
                                        )}
                                        {r.cachedFare && (
                                          <span className="text-slate-500 dark:text-slate-400">
                                            {' — '}{t('cached fare found recently, final price confirmed on Aviasales', 'سعر محفوظ وُجد مؤخراً، يُؤكد السعر النهائي على Aviasales')}
                                          </span>
                                        )}
                                        {AIRLINE_DIRECT[r.airlineCode] && (
                                          <>
                                            {' · '}
                                            <a href={AIRLINE_DIRECT[r.airlineCode]} target="_blank" rel="noopener noreferrer"
                                              className="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-900 dark:text-sky-300">
                                              {t(`or ${r.legs[0]?.airline || r.airline} direct`, `أو مباشرة من ${r.legs[0]?.airline || r.airline}`)}
                                            </a>
                                            <span className="text-slate-500 dark:text-slate-400"> ({t('price may differ', 'قد يختلف السعر')})</span>
                                          </>
                                        )}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      aria-expanded={expandedId === (r.id || idx)}
                                      onClick={() => setExpandedId(expandedId === (r.id || idx) ? null : (r.id || idx))}
                                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 transition-colors hover:text-sky-900 dark:text-sky-300"
                                    >
                                      {t('Flight details', 'تفاصيل الرحلة')}
                                      <ChevronDown className={`h-4 w-4 transition-transform ${expandedId === (r.id || idx) ? 'rotate-180' : ''}`} aria-hidden="true" />
                                    </button>
                                    {expandedId === (r.id || idx) && (
                                      <div className="travel-details">
                                        {r.legs.map((leg, li) => (
                                          <div key={li} className="min-w-0">
                                            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-300">
                                              <AirlineLogo code={leg.airlineCode} name={leg.airline} size="sm" />
                                              <span className="min-w-0 break-words normal-case tracking-normal text-sm font-bold text-slate-900 dark:text-white">
                                                {r.legs.length > 1 ? `${li === 0 ? t('Outbound', 'الذهاب') : t('Return', 'العودة')} · ` : ''}{leg.airline}{leg.flightNumber ? ` ${leg.flightNumber}` : ''}
                                              </span>
                                            </p>
                                            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] sm:grid-cols-3">
                                              <div><dt>{t('Route', 'الخط')}</dt><dd dir="ltr">{leg.from} {leg.departTime} → {leg.to} {leg.arriveTime}{leg.arrivePlusDays ? ` +${leg.arrivePlusDays}` : ''}</dd></div>
                                              <div><dt>{t('Date', 'التاريخ')}</dt><dd>{niceDate(li === 0 ? (r.fareDate || query.depart) : (r.returnFareDate || query.returnDate), ar)}</dd></div>
                                              <div><dt>{t('Duration', 'المدة')}</dt><dd dir="ltr">{leg.durationText}</dd></div>
                                              <div><dt>{t('Stops', 'التوقفات')}</dt><dd>{leg.stops === 0 ? t('Direct', 'مباشرة') : `${leg.stops} · ${leg.stopCities.join(', ')}${leg.layoverText ? ` (${leg.layoverText})` : ''}`}</dd></div>
                                              <div><dt>{t('Cabin', 'الدرجة')}</dt><dd>{ar ? CABINS.find((c) => c.value === query.cabin)?.ar : CABINS.find((c) => c.value === query.cabin)?.en}</dd></div>
                                              {leg.aircraft && <div><dt>{t('Aircraft', 'الطائرة')}</dt><dd>{leg.aircraft}</dd></div>}
                                              {(leg.baggage || r.baggage) && (
                                                <div><dt className="flex items-center gap-1"><Luggage className="h-3.5 w-3.5" aria-hidden="true" />{t('Baggage', 'الأمتعة')}</dt><dd>{leg.baggage || r.baggage}</dd></div>
                                              )}
                                            </dl>
                                          </div>
                                        ))}
                                        <p className="text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                                          {!(r.baggage || r.legs.some((l) => l.baggage)) && (
                                            <>{t('Baggage allowance is not included in this fare data — confirm it at Wego checkout, or ask FIAUS on WhatsApp and we will check before you pay.',
                                              'بدل الأمتعة غير مشمول في بيانات هذا السعر — أكّده عند الدفع في Wego أو اسأل فياوس عبر واتساب وسنتحقق قبل الدفع.')}{' '}</>
                                          )}
                                          {t(`Fare: ${fmtSAR(r.price)} per person via ${r.bookingSource || 'Wego'}${r.sellerName ? ` (seller: ${r.sellerName})` : ''}${r.cachedFare ? ' — cached fare, may have changed' : ''}. Final price is confirmed at booking.`,
                                            `السعر: ${fmtSAR(r.price)} للشخص عبر ${r.bookingSource || 'Wego'}. يُؤكد السعر النهائي عند الحجز.`)}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                  <div className="tu-price-panel flex min-w-0 flex-col justify-center gap-2 border-t border-slate-200 p-4 min-[400px]:p-5 dark:border-slate-800 sm:border-s sm:border-t-0">
                                    <p className="tu-price-from">{idx === 0 && cheapestFirst ? t('★ Cheapest fare', '★ أرخص سعر') : t(`Fare via ${r.bookingSource || 'Wego'}`, `السعر عبر ${r.bookingSource || 'Wego'}`)}</p>
                                    <p className="tu-price break-words tabular-nums" dir="ltr">{fmtSAR(r.price)}</p>
                                    <p className="-mt-1 text-xs text-slate-500 dark:text-slate-400">
                                      {t('per person', 'للشخص')}
                                      {paxTotal > 1 && <> · <span dir="ltr">{fmtSAR(r.price * paxTotal)}</span> {t(`total for ${paxTotal}`, `الإجمالي لـ ${paxTotal}`)}</>}
                                    </p>
                                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                      {r.sellerName
                                        ? t(`via ${r.bookingSource || 'Wego'} · ${r.sellerName}`, `عبر ${r.bookingSource || 'Wego'} · ${r.sellerName}`)
                                        : t(`via ${r.bookingSource || 'Wego'}`, `عبر ${r.bookingSource || 'Wego'}`)}
                                    </p>
                                    {r.bookUrl && (
                                      <a href={r.bookUrl} target="_blank" rel="noopener noreferrer" className={`${skyBtn} w-full px-4 py-2.5`}
                                        aria-label={t(`Select this ${r.airline} flight on ${r.bookingSource || 'Wego'} for ${fmtSAR(r.price)}`, `اختر رحلة ${r.airline} على ${r.bookingSource || 'Wego'} بسعر ${fmtSAR(r.price)}`)}>
                                        {t(`Select on ${r.bookingSource || 'Wego'}`, `اختر على ${r.bookingSource || 'Wego'}`)}
                                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                      </a>
                                    )}
                                    <a
                                      href={flightWhatsAppFor(r)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex w-full items-center justify-center gap-2 whitespace-normal rounded-lg bg-[#128c4a] px-3 py-2.5 text-center text-sm font-semibold leading-snug text-white transition-colors hover:bg-[#0f7a3f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128c4a]"
                                    >
                                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                                      {t('Book via FIAUS WhatsApp', 'احجز عبر واتساب فياوس')}
                                    </a>
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}

                        {visibleCount < filtered.length && (
                          <button type="button" onClick={() => setVisibleCount((n) => n + 10)} className="btn-secondary mt-5 w-full">
                            {t(`Show more flights (${filtered.length - visibleCount} remaining)`, `عرض المزيد من الرحلات (${filtered.length - visibleCount} متبقية)`)}
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* Compare everywhere (after results AND on error/empty) */}
                <CompareSources query={query} resultMeta={resultMeta} t={t} flightWhatsApp={flightWhatsApp} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- 3. Services ---------- */}
      <section className="section-y bg-slate-50 dark:bg-navy-950/60">
        <div className="container-site">
          <SectionHead
            eyebrow={t('What we do', 'ماذا نقدم')}
            title={t('Travel services', 'خدمات السفر')}
            lead={t('Tap any service to start a WhatsApp enquiry — tell us your dates and we reply with real options and prices.', 'اضغط أي خدمة لبدء استفسار واتساب — أخبرنا بمواعيدك وسنرد بخيارات وأسعار حقيقية.')}
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, en, arTitle, body }, i) => (
              <article key={en} data-reveal className="card travel-lift travel-service flex min-w-0 flex-col p-6">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_14px_28px_-12px_rgba(8,47,73,0.55)] ${['from-sky-600 to-[#082f49]', 'from-amber-500 to-amber-700', 'from-teal-600 to-emerald-800', 'from-indigo-600 to-violet-800'][i % 4]}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{ar ? arTitle : en}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
                <a
                  href={wa(`Hello FIAUS Travel Agency, I want to enquire about ${en}.`)}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t('Enquire on WhatsApp', 'استفسر عبر واتساب')}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 4. Cargo ---------- */}
      <section id="cargo" className="section-y scroll-mt-24">
        <div className="container-site">
          <SectionHead
            eyebrow={t('Cargo service', 'خدمة الشحن')}
            title={t('Ship it home, safely', 'اشحن إلى بلدك بأمان')}
            lead={t(
              'Personal effects and parcels sent with Biman Bangladesh cargo alignment — drop off at Jharna Super Market · ঝর্ণা সুপার মার্কেট, get an airway bill, and track it to delivery.',
              'أغراض شخصية وطرود تُشحن بالتنسيق مع شحن بيمان بنغلاديش — سلّمها في سوبرماركت جارنا واحصل على بوليصة شحن وتتبعها حتى التسليم.'
            )}
          />

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <CargoQuote t={t} ar={ar} wa={wa} inputCls={inputCls} labelCls={labelCls} skyBtn={skyBtn} />
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                {t('Shipping with Biman Bangladesh? See official cargo information at', 'تشحن مع بيمان بنغلاديش؟ اطّلع على معلومات الشحن الرسمية في')}{' '}
                <a href={BIMAN_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-900 dark:text-sky-300">
                  biman-airlines.com
                </a>.
              </p>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">{t('How cargo works', 'كيف يعمل الشحن')}</h3>
              <ol className="mt-5 space-y-0">
                {[
                  { title: t('Enquiry', 'الاستفسار'), body: t('Send the form above or message us with route, weight and contents.', 'أرسل النموذج أعلاه أو راسلنا بالخط والوزن والمحتويات.') },
                  { title: t('Quote', 'عرض السعر'), body: t('We reply with the price and the next available flight — no surprises later.', 'نرد بالسعر وأقرب رحلة متاحة — دون مفاجآت لاحقاً.') },
                  { title: t('Drop-off', 'التسليم'), body: t('Bring your parcel to Jharna Super Market · ঝর্ণা সুপার মার্কেট; we check, weigh and pack it with you.', 'أحضر طردك إلى سوبرماركت جارنا؛ نفحصه ونزنه ونغلفه معك.') },
                  { title: t('Airway bill', 'بوليصة الشحن'), body: t('You receive the airway bill number to track your shipment.', 'تستلم رقم بوليصة الشحن لتتبع شحنتك.') },
                  { title: t('Delivery', 'التسليم النهائي'), body: t('Your cargo arrives at destination for collection or onward delivery as arranged.', 'تصل شحنتك إلى الوجهة للاستلام أو التوصيل كما تم الاتفاق.') },
                ].map((step, i) => (
                  <li key={step.title} className="flex gap-4 border-t border-slate-200 py-4 first:border-t-0 dark:border-slate-800">
                    <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="font-bold text-slate-950 dark:text-white">{step.title}</p>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <p className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200">
                    <Check className="h-4 w-4" aria-hidden="true" /> {t('Usually accepted', 'مقبول عادة')}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 ps-5 text-sm leading-relaxed text-emerald-900/80 dark:text-emerald-100/80">
                    <li>{t('Personal effects & garments', 'أغراض شخصية وملابس')}</li>
                    <li>{t('Documents', 'مستندات')}</li>
                    <li>{t('Packaged, non-perishable food', 'أغذية مغلفة غير قابلة للتلف')}</li>
                    <li>{t('Declared electronics', 'إلكترونيات مُعلنة')}</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
                  <p className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" /> {t('Restrictions', 'قيود')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
                    {t(
                      'No dangerous goods: flammables, gases, loose lithium batteries, or anything prohibited by the airline or customs. Always declare batteries and electronics so they are packed and labelled correctly.',
                      'لا مواد خطرة: قابلة للاشتعال أو غازات أو بطاريات ليثيوم سائبة أو أي شيء تحظره شركة الطيران أو الجمارك. أعلن دائماً عن البطاريات والإلكترونيات لتُغلف وتُعلّم بشكل صحيح.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 5. Destinations ---------- */}
      <section className="section-y bg-slate-50 dark:bg-navy-950/60">
        <div className="container-site">
          <SectionHead
            eyebrow={t('Destinations', 'الوجهات')}
            title={t('Where do you want to travel?', 'إلى أين تريد السفر؟')}
            lead={t('Our core routes serve Bangladesh, India, Pakistan and the Philippines — and many other countries on request.', 'خطوطنا الأساسية تخدم بنغلاديش والهند وباكستان والفلبين — ودولاً كثيرة أخرى عند الطلب.')}
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((d) => (
              <article key={d.code} data-reveal className="card travel-lift flex min-w-0 flex-col overflow-hidden">
                <div className={`travel-dest-head bg-gradient-to-br ${d.grad}`}>
                  <svg viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true" className="travel-dest-arc">
                    <path d="M8 78 Q 160 -18 312 62" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
                  </svg>
                  <Plane className="absolute end-5 top-5 h-6 w-6 rotate-45 text-white/85" aria-hidden="true" />
                  <span className="relative font-mono text-4xl font-black tracking-[0.18em] text-white drop-shadow">{d.code}</span>
                  <p className="relative mt-1 text-[13px] font-bold text-white/90" dir="ltr">{d.cities}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">{d.name}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{d.note}</p>
                  <a href={wa(`Hello FIAUS Travel Agency, I want to travel to ${d.name}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {t('Ask about this route', 'اسأل عن هذا الخط')}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div data-reveal className="card mt-8 min-w-0 overflow-hidden p-6 sm:p-8">
            <h3 className="font-bold text-slate-950 dark:text-white">{t('Popular routes — live fares', 'خطوط شائعة — أسعار مباشرة')}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {t('Tap a route to load it into the flight search above, then pick your dates.', 'اضغط خطاً لتحميله في بحث الطيران أعلاه، ثم اختر مواعيدك.')}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {popularRoutes.map(([a, b]) => (
                <li key={`${a}-${b}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setFrom(a); setTo(b); resetSearch();
                      document.getElementById('flight-search')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-start text-sm font-semibold text-slate-800 transition-colors hover:border-sky-500 hover:text-sky-800 dark:border-slate-700 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:text-sky-300"
                  >
                    <span dir="ltr">{airportByCode(a)?.city} {a} → {airportByCode(b)?.city} {b}</span>
                    <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-800 dark:text-slate-100">{t('Also serving:', 'نخدم أيضاً:')}</span>
              {['AE', 'QA', 'KW', 'OM', 'EG', 'NP', 'LK', 'ID', 'MY', 'GB', 'US'].map((c) => (
                <span key={c} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300">{c}</span>
              ))}
              <span>{t('and many other countries…', 'ودولاً كثيرة أخرى…')}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 7. Posters ---------- */}
      <section className="py-12 sm:py-16">
        <div className="container-site">
          <SectionHead
            eyebrow={t('FIAUS Travel Agency', 'وكالة فياوس للسفر')}
            title={t('Ticket or cargo — one desk', 'تذكرة أو شحن — مكتب واحد')}
            lead={t('Your ticket and cargo, all solutions under one roof at Jharna Super Market · ঝর্ণা সুপার মার্কেট.', 'تذكرتك وشحنك، كل الحلول تحت سقف واحد في سوبرماركت جارنا.')}
          />
          <AdSlider t={t} />
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                src: '/assets/travel/poster-1.jpg',
                alt: t(
                  'FIAUS Travel Agency poster: Air Ticket, Cargo Service and Worldwide Ticketing to Bangladesh, India, Pakistan, Philippines and many other countries. Fly Smarter. Ship Faster.',
                  'ملصق وكالة فياوس للسفر: تذاكر طيران وخدمة شحن وتذاكر حول العالم إلى بنغلاديش والهند وباكستان والفلبين ودول كثيرة أخرى.'
                ),
                caption: t('Air Ticket · Cargo Service · Worldwide Ticketing', 'تذاكر طيران · خدمة شحن · تذاكر حول العالم'),
              },
              {
                src: '/assets/travel/poster-2.jpg',
                alt: t(
                  'FIAUS Travel Agency poster: Where do you want to travel? Bangladesh, India, Pakistan, Philippines and many other countries. Your ticket and cargo — all solutions under one roof.',
                  'ملصق وكالة فياوس للسفر: إلى أين تريد السفر؟ بنغلاديش والهند وباكستان والفلبين ودول كثيرة أخرى. تذكرتك وشحنك تحت سقف واحد.'
                ),
                caption: t('Where do you want to travel?', 'إلى أين تريد السفر؟'),
              },
            ].map((p) => (
              <figure key={p.src} data-reveal className="card travel-lift travel-poster min-w-0 overflow-hidden">
                <a href={p.ad ? '#flight-search' : p.src} {...(p.ad ? {} : { target: '_blank', rel: 'noopener noreferrer' })} aria-label={p.ad ? t('Book this flight — go to flight search', 'احجز هذه الرحلة — انتقل إلى بحث الطيران') : t('Open full poster', 'افتح الملصق كاملاً')} className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
                  <SafeImg src={p.src} alt={p.alt} width="900" height="1600" className="aspect-[9/16] h-auto w-full object-cover" />
                  {p.ad && <span className="absolute left-3 top-3 rounded-md bg-slate-900/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">{t('Ad', 'إعلان')}</span>}
                </a>
                <figcaption className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
                  <span className="min-w-0">{p.caption}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" aria-hidden="true" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>


      {/* ---------- 5b. Ticket & invoice templates ---------- */}
      <section id="ticket-invoice" className="travel-doc-section section-y scroll-mt-24 bg-gradient-to-b from-sky-50/80 to-transparent dark:from-navy-950/70">
        <div className="container-site">
          <div className="travel-no-print">
            <SectionHead
              eyebrow={t('Ticket & bill templates', 'قوالب التذكرة والفاتورة')}
              title={t('Your ticket and invoice, ready to print', 'تذكرتك وفاتورتك جاهزتان للطباعة')}
              lead={t(
                'Booked with FIAUS? Fill in the booking details to preview your professional e-ticket and bill — with our logo, Jharna Super Market · ঝর্ণা সুপার মার্কেট address and contacts — then print or download as PDF.',
                'حجزت مع فياوس؟ املأ تفاصيل الحجز لمعاينة تذكرتك الإلكترونية وفاتورتك الاحترافية — بشعارنا وعنوان سوبرماركت جارنا وجهات التواصل — ثم اطبع أو نزّل كـ PDF.'
              )}
            />
          </div>
          <TicketInvoice t={t} ar={ar} inputCls={inputCls} labelCls={labelCls} skyBtn={skyBtn} />
        </div>
      </section>

      {/* ---------- 6a. Why FIAUS ---------- */}
      <section className="section-y bg-[#082f49] text-white">
        <div className="container-site">
          <p className="flex items-center gap-3 text-eyebrow uppercase text-amber-300">
            <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
            {t('Why FIAUS', 'لماذا فياوس')}
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-h2">
            {t('A real desk, real people, honest dealing', 'مكتب حقيقي وأناس حقيقيون وتعامل صادق')}
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: MapPin, title: t('Walk in, talk to us', 'زرنا وتحدث معنا'), body: t('Find us inside Jharna Super Market · ঝর্ণা সুপার মার্কেট — book your ticket or drop your cargo while you shop.', 'جدنا داخل سوبرماركت جارنا — احجز تذكرتك أو سلّم شحنتك أثناء تسوقك.') },
              { icon: BadgeCheck, title: t('Personally confirmed', 'تأكيد شخصي'), body: t('Every booking is checked and confirmed by a person before it is issued — names, dates, baggage.', 'كل حجز يُفحص ويُؤكد من شخص قبل إصداره — الأسماء والمواعيد والأمتعة.') },
              { icon: Ticket, title: t('Ticket + cargo together', 'التذكرة والشحن معاً'), body: t('Fly home and ship your extra luggage as cargo from the same desk, in one visit.', 'سافر إلى بلدك واشحن أمتعتك الزائدة من نفس المكتب في زيارة واحدة.') },
              { icon: MessageCircle, title: t('One message away', 'رسالة واحدة تفصلك'), body: t('WhatsApp us your route or parcel details and get a clear answer — no call centres, no queues.', 'راسلنا على واتساب بخطك أو تفاصيل طردك واحصل على إجابة واضحة — دون مراكز اتصال أو انتظار.') },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} data-reveal className="travel-why border-t border-sky-200/25 pt-6">
                <Icon className="h-6 w-6 text-amber-300" aria-hidden="true" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-sky-50/80">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectorSamples sector="travel" />

      {/* ---------- 6b. FAQ ---------- */}
      <section className="section-y bg-slate-50 dark:bg-navy-950/60">
        <div className="container-site">
          <SectionHead
            eyebrow={t('Questions', 'الأسئلة')}
            title={t('Frequently asked questions', 'الأسئلة الشائعة')}
          />
          <div data-reveal className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_24px_50px_-30px_rgba(8,47,73,0.45)] dark:divide-slate-800 dark:border-slate-800 dark:bg-navy-850">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`travel-faq-panel-${i}`}
                      id={`travel-faq-button-${i}`}
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      className="flex w-full min-w-0 items-center justify-between gap-4 px-5 py-4 text-start font-bold leading-snug text-slate-950 transition-colors hover:text-sky-800 dark:text-white dark:hover:text-sky-300 sm:px-6"
                    >
                      {f.q}
                      <ChevronDown className={`h-5 w-5 shrink-0 text-sky-700 transition-transform dark:text-sky-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  {open && (
                    <div id={`travel-faq-panel-${i}`} role="region" aria-labelledby={`travel-faq-button-${i}`} className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:px-6">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- 6c. Contact ---------- */}
      <section className="section-y">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-block rounded-2xl bg-white px-4 py-2 ring-1 ring-slate-200 dark:ring-slate-700">
                <AgencyLogo className="h-16 w-auto" fallbackClassName="h-16 w-auto text-[#0b2a5b]" />
              </div>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                {t('Start with one message', 'ابدأ برسالة واحدة')}
              </h2>
              <p className="mt-3 max-w-md leading-relaxed text-slate-600 dark:text-slate-300">
                {t(
                  'Tell us where you want to go — or what you want to ship — and FIAUS Travel Agency will take it from there.',
                  'أخبرنا إلى أين تريد الذهاب — أو ماذا تريد أن تشحن — ووكالة فياوس للسفر تتولى الباقي.'
                )}
              </p>
              <a href={wa('Hello FIAUS Travel Agency, I want to enquire about a ticket / cargo.')} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#128c4a] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#0f7a3f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#128c4a] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-navy-900">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t('Chat on WhatsApp', 'تحدث على واتساب')}
              </a>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{label}</span>
                      <span className="block break-words font-semibold text-slate-950 dark:text-white" dir={value.includes('@') || value.startsWith('+') ? 'ltr' : undefined}>{value}</span>
                    </span>
                  </>
                );
                const cls = 'card travel-lift flex items-center gap-4 p-5';
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} card-hover h-full`}>{inner}</a>
                    ) : (
                      <div className={`${cls} h-full`}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
