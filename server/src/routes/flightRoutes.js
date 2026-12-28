import express from 'express';

const router = express.Router();

// Live flight metasearch for FIAUS Travel Agency, via Wego's public MCP
// endpoint (no key required). The browser never talks to Wego directly:
// this route validates the request, creates the search, polls it
// server-side until it completes (or the time budget runs out), and
// returns clean JSON. On any upstream failure it replies { error } and
// the page falls back to compare links + WhatsApp — never fake fares.

const MCP_URL = 'https://mcp.wego.com/public-app/v1/mcp';
const CURRENCY = 'SAR';
const SITE = 'SA';
const SEARCH_BUDGET_MS = 34000; // Vercel-safe full-wait budget (wait:true)
const PARTIAL_BUDGET_MS = 9000; // first-results budget: return as soon as trips exist
const POLL_MS = 1500;
const CACHE_TTL_MS = 10 * 60 * 1000;
const CACHE_STALE_MS = 30 * 60 * 1000; // stale-while-revalidate window
const CALL_TIMEOUT_MS = 12000;

const CABINS = {
  economy: 'economy',
  'premium-economy': 'premium_economy',
  premium_economy: 'premium_economy',
  business: 'business',
  first: 'first',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- tiny in-memory cache (per serverless instance) ---------------- */
const cache = new Map();
// Returns { value, stale } — stale entries (past TTL, inside the SWR
// window) are served instantly with stale:true and the client refreshes.
function cacheGet(key) {
  const hit = cache.get(key);
  if (!hit) return null;
  const now = Date.now();
  if (now > hit.staleUntil) { cache.delete(key); return null; }
  return { value: hit.value, stale: now > hit.expires };
}
function cacheSet(key, value, ttlMs = CACHE_TTL_MS) {
  if (cache.size > 200) cache.clear();
  const now = Date.now();
  cache.set(key, { value, expires: now + ttlMs, staleUntil: now + ttlMs + CACHE_STALE_MS });
}

/* ---------------- Wego MCP client ---------------- */
let rpcId = 1;
async function mcpCall(name, args) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);
  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      },
      signal: controller.signal,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: rpcId++,
        method: 'tools/call',
        params: { name, arguments: args },
      }),
    });
    if (!res.ok) throw new Error(`wego-http-${res.status}`);
    const raw = await res.text();
    let payload = null;
    for (const line of raw.split('\n')) {
      if (line.startsWith('data:')) {
        try { payload = JSON.parse(line.slice(5).trim()); } catch { /* keep looking */ }
      }
    }
    if (!payload) {
      try { payload = JSON.parse(raw); } catch { throw new Error('wego-bad-response'); }
    }
    if (payload.error) throw new Error('wego-rpc-error');
    const result = payload.result || {};
    const text = (result.content || []).map((c) => c.text || '').join('\n');
    if (result.isError || /^MCP error/i.test(text)) throw new Error('wego-tool-error');
    return { text, structured: result.structuredContent || null };
  } finally {
    clearTimeout(timer);
  }
}

/* ---------------- validation helpers ---------------- */
const IATA = /^[A-Z]{3}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
function validDate(s) {
  if (!DATE.test(s || '')) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}
function intIn(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}
const isoDay = (d) => d.toISOString().slice(0, 10);
function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return isoDay(d);
}

/* ---------------- trip normalisation ---------------- */
function durationText(mins) {
  if (!Number.isFinite(mins)) return '';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

function normalizeLeg(leg) {
  const stops = Number(leg.stopsCount) || 0;
  return {
    airline: String(leg.airlineName || '').trim(),
    airlineCode: leg.airlineCode || '',
    from: leg.departureAirportCode || '',
    to: leg.arrivalAirportCode || '',
    departTime: leg.departureTime || '',
    arriveTime: leg.arrivalTime || '',
    arrivePlusDays: Number(leg.dayOffset) || 0,
    stops,
    stopCities: Array.isArray(leg.stopoverAirports) ? leg.stopoverAirports : [],
    stopCity: Array.isArray(leg.stopoverAirports) ? leg.stopoverAirports.join(', ') : '',
    durationMins: Number(leg.durationMinutes) || 0,
    durationText: durationText(Number(leg.durationMinutes) || 0),
    // Only present if Wego ever sends them — never invented client-side.
    flightNumber: leg.flightNumber || leg.flightNo || '',
    aircraft: leg.aircraft || leg.aircraftType || leg.equipment || '',
    baggage: leg.baggage || leg.baggageAllowance || leg.checkedBaggage || '',
    layoverText: leg.layoverDuration || leg.layoverText || '',
  };
}

// Wego's structured trip (verified live 2026-12-29) carries NO
// seller/provider/merchant field — only handoffUrl on a Wego host with
// placement_type=integrated_booking. Extract generically so a seller
// appears automatically if Wego starts sending one; until then the UI
// honestly says "Book via Wego · seller shown at checkout".
const SELLER_KEYS = [
  'providerName', 'sellerName', 'merchantName', 'agencyName', 'vendorName',
  'bookingSite', 'bookingProvider', 'provider', 'seller', 'merchant',
  'agency', 'vendor', 'partnerName', 'partner', 'siteName', 'sourceName',
];
function sellerFromTrip(trip) {
  for (const src of [trip, trip?.booking, trip?.offer, trip?.price]) {
    if (!src || typeof src !== 'object') continue;
    for (const k of SELLER_KEYS) {
      const v = src[k];
      const name = typeof v === 'string' ? v : v?.name || v?.displayName || '';
      if (name && !/^wego$/i.test(String(name).trim())) return String(name).trim();
    }
  }
  return '';
}
function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

function safeBookUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.toString() : '';
  } catch {
    return '';
  }
}

function normalizeTrip(trip) {
  const legs = (trip.legs || []).map(normalizeLeg).filter((l) => l.from && l.to);
  if (!legs.length || !Number.isFinite(Number(trip.pricePerPerson))) return null;
  const airlines = [...new Set(legs.map((l) => l.airline).filter(Boolean))];
  const first = legs[0];
  return {
    id: trip.tripId || '',
    airline: airlines.join(' + '),
    airlineCode: first.airlineCode,
    from: first.from,
    to: first.to,
    departTime: first.departTime,
    arriveTime: first.arriveTime,
    arrivePlusDays: first.arrivePlusDays,
    stops: first.stops,
    stopCity: first.stopCity,
    durationText: first.durationText,
    durationMins: first.durationMins,
    totalDurationMins: legs.reduce((sum, l) => sum + l.durationMins, 0),
    legs,
    price: Math.round(Number(trip.pricePerPerson)),
    currency: trip.currencySymbol || CURRENCY,
    bookUrl: safeBookUrl(trip.handoffUrl),
    bookingSource: 'Wego',
    sellerName: sellerFromTrip(trip),
    sourceHost: hostOf(trip.handoffUrl),
    baggage: trip.baggage || trip.baggageAllowance || trip.checkedBaggage || '',
    labels: Array.isArray(trip.labels) ? trip.labels : [],
  };
}

// Fallback: parse the human-readable trip lines if structuredContent is
// ever missing. Handles one-way and "Outbound … Return …" round trips.
function parseTripText(text) {
  const trips = [];
  const legRe = /(?:Outbound |Return )?(.+?),\s*([A-Z]{3}) (\d{2}:\d{2}) to ([A-Z]{3}) (\d{2}:\d{2})(?: \(\+(\d+)\))?,\s*(direct|(\d+) stops? in ([A-Z]{3}(?:, [A-Z]{3})*)),\s*(?:(\d+)h\s*)?(?:(\d+)m)?\./g;
  for (const line of String(text || '').split('\n')) {
    if (!/^\d+\.\s/.test(line)) continue;
    const priceM = line.match(/([A-Z]{3}) ([\d,]+) per person/);
    const bookM = line.match(/Book: (https:\/\/\S+)/);
    if (!priceM) continue;
    const legs = [];
    let m;
    legRe.lastIndex = 0;
    while ((m = legRe.exec(line)) !== null) {
      const mins = (Number(m[10]) || 0) * 60 + (Number(m[11]) || 0);
      legs.push({
        airline: m[1].trim(),
        airlineCode: '',
        from: m[2],
        to: m[4],
        departTime: m[3],
        arriveTime: m[5],
        arrivePlusDays: Number(m[6]) || 0,
        stops: m[7] === 'direct' ? 0 : Number(m[8]) || 0,
        stopCities: m[9] ? m[9].split(', ') : [],
        stopCity: m[9] || '',
        durationMins: mins,
        durationText: durationText(mins),
      });
    }
    if (!legs.length) continue;
    const first = legs[0];
    trips.push({
      id: '',
      airline: [...new Set(legs.map((l) => l.airline))].join(' + '),
      airlineCode: '',
      from: first.from,
      to: first.to,
      departTime: first.departTime,
      arriveTime: first.arriveTime,
      arrivePlusDays: first.arrivePlusDays,
      stops: first.stops,
      stopCity: first.stopCity,
      durationText: first.durationText,
      durationMins: first.durationMins,
      totalDurationMins: legs.reduce((s, l) => s + l.durationMins, 0),
      legs,
      price: Number(priceM[2].replace(/,/g, '')),
      currency: priceM[1],
      bookUrl: bookM ? safeBookUrl(bookM[1]) : '',
      bookingSource: 'Wego',
      sellerName: '',
      sourceHost: bookM ? hostOf(bookM[1]) : '',
      baggage: '',
      labels: [],
    });
  }
  return trips;
}

function dedupeAndSort(trips) {
  const byKey = new Map();
  for (const t of trips) {
    const key = t.legs
      .map((l) => `${l.airline}|${l.from}${l.departTime}-${l.to}${l.arriveTime}|${l.stops}`)
      .join('=') + `|${t.sellerName || t.sourceHost || ''}`;
    const prev = byKey.get(key);
    if (!prev || t.price < prev.price) byKey.set(key, t);
  }
  return [...byKey.values()].sort((a, b) => a.price - b.price || a.totalDurationMins - b.totalDurationMins);
}

/* ---------------- search plumbing ---------------- */
function parseSearchBody(body) {
  const from = String(body.from || '').toUpperCase();
  const to = String(body.to || '').toUpperCase();
  const departDate = body.departDate || body.fromDate || '';
  const returnDate = body.returnDate || body.toDate || '';
  const adults = intIn(body.adults, 1, 9, 1);
  const children = intIn(body.children, 0, 8, 0);
  const infants = intIn(body.infants, 0, 8, 0);
  const cabin = CABINS[String(body.cabin || 'economy').toLowerCase()];
  if (!IATA.test(from) || !IATA.test(to) || from === to) return { error: 'invalid-route' };
  if (!validDate(departDate)) return { error: 'invalid-date' };
  if (returnDate && (!validDate(returnDate) || returnDate < departDate)) return { error: 'invalid-return-date' };
  if (!cabin) return { error: 'invalid-cabin' };
  if (infants > adults) return { error: 'invalid-passengers' };
  return { from, to, departDate, returnDate, adults, children, infants, cabin, cabinInput: body.cabin || 'economy' };
}
const cacheKeyFor = (q) =>
  `s:${q.from}-${q.to}-${q.departDate}-${q.returnDate}-${q.adults}-${q.children}-${q.infants}-${q.cabin}`;

async function pollSearch(searchId, sorting = 'price_asc', pageSize = 50) {
  const latest = await mcpCall('flights_search', {
    searchId, currencyCode: CURRENCY, siteCode: SITE, locale: 'en', sorting, page: 1, pageSize,
  });
  const complete =
    latest.structured?.status === 'complete' ||
    (latest.structured ? false : !/INCOMPLETE/i.test(latest.text));
  let trips = (latest.structured?.trips || []).map(normalizeTrip).filter(Boolean);
  if (!trips.length) trips = parseTripText(latest.text);
  return { latest, complete, trips };
}

function buildPayload(q, searchId, latest, complete, trips, started) {
  return {
    ok: true,
    complete,
    partial: !complete,
    searchId,
    pollAfterMs: complete ? 0 : POLL_MS,
    currency: CURRENCY,
    totalCandidates: latest.structured?.metadata?.totalCandidates ?? trips.length,
    wegoUrl: safeBookUrl(latest.structured?.search?.resultUrl || ''),
    search: {
      from: q.from, to: q.to, departDate: q.departDate, returnDate: q.returnDate || null,
      adults: q.adults, children: q.children, infants: q.infants, cabin: q.cabinInput,
    },
    results: dedupeAndSort(trips),
    fetchedAt: new Date().toISOString(),
    elapsedMs: Date.now() - started,
  };
}

// Once complete, one duration-sorted read so "Fastest" is honest even
// when the cheapest 50 are all long layovers. Best-effort.
async function withFastest(searchId, trips) {
  try {
    const extra = await pollSearch(searchId, 'duration_asc', 20);
    return trips.concat(extra.trips);
  } catch { return trips; }
}

/* ---------------- POST /api/flights/search ---------------- */
// Two-phase: returns as soon as the first trips exist (first poll is
// immediate — Wego usually has fares in <2s) with complete:false and a
// searchId; the client then polls /search/status every pollAfterMs and
// renders updates in place. Pass wait:true for the old block-until-
// complete behaviour. Fresh cache (10 min) and stale-while-revalidate
// entries return instantly with cached/stale flags.
router.post('/search', async (req, res) => {
  const body = req.body || {};
  const q = parseSearchBody(body);
  if (q.error) return res.status(400).json({ error: q.error });
  const cacheKey = cacheKeyFor(q);
  if (!body.refresh) {
    const hit = cacheGet(cacheKey);
    if (hit) return res.json({ ...hit.value, cached: true, stale: hit.stale });
  }

  const started = Date.now();
  const budget = body.wait ? SEARCH_BUDGET_MS : PARTIAL_BUDGET_MS;
  try {
    const newSearch = {
      from: q.from, to: q.to, fromDate: q.departDate,
      adultsCount: q.adults, childrenCount: q.children, infantsCount: q.infants,
      cabinClass: q.cabin,
    };
    if (q.returnDate) newSearch.toDate = q.returnDate;
    const created = await mcpCall('flights_search', {
      currencyCode: CURRENCY, siteCode: SITE, locale: 'en', newSearch,
    });
    const searchId =
      created.structured?.search?.id ||
      created.text.match(/searchId\s+"([^"]+)"/)?.[1] ||
      created.text.match(/searchId["\s:]+([A-Za-z0-9_-]+)/)?.[1];
    if (!searchId) throw new Error('wego-no-search-id');

    // First poll immediately (no sleep): partial results render fast.
    let { latest, complete, trips } = await pollSearch(searchId);
    while (!complete && (body.wait || !trips.length) && Date.now() - started < budget) {
      await sleep(POLL_MS);
      ({ latest, complete, trips } = await pollSearch(searchId));
    }
    if (complete && Date.now() - started < 30000) trips = await withFastest(searchId, trips);

    const payload = buildPayload(q, searchId, latest, complete, trips, started);
    if (complete && payload.results.length) cacheSet(cacheKey, payload);
    return res.json(payload);
  } catch (err) {
    console.error('[flights/search]', err?.message || err);
    return res.status(502).json({ error: 'live-search-unavailable' });
  }
});

/* ---------------- POST /api/flights/search/status ---------------- */
// One immediate poll of an in-flight search. Body: { searchId, ...same
// query fields as /search } so the completed payload can be cached.
router.post('/search/status', async (req, res) => {
  const body = req.body || {};
  const searchId = String(body.searchId || '');
  if (!/^[A-Za-z0-9_-]{6,80}$/.test(searchId)) {
    return res.status(400).json({ error: 'invalid-search-id' });
  }
  const q = parseSearchBody(body);
  if (q.error) return res.status(400).json({ error: q.error });
  const started = Date.now();
  try {
    let { latest, complete, trips } = await pollSearch(searchId);
    if (complete) trips = await withFastest(searchId, trips);
    const payload = buildPayload(q, searchId, latest, complete, trips, started);
    if (complete && payload.results.length) cacheSet(cacheKeyFor(q), payload);
    return res.json(payload);
  } catch (err) {
    console.error('[flights/search/status]', err?.message || err);
    return res.status(502).json({ error: 'live-search-unavailable' });
  }
});

/* ---------------- POST /api/flights/cheapest-dates ---------------- */
// Cheapest one-way fare per day around the chosen departure date
// (flights_one_way_price). Indicative calendar; the search itself is
// the real price check.
router.post('/cheapest-dates', async (req, res) => {
  const body = req.body || {};
  const from = String(body.from || '').toUpperCase();
  const to = String(body.to || '').toUpperCase();
  const center = body.date || body.departDate || '';
  if (!IATA.test(from) || !IATA.test(to) || from === to || !validDate(center)) {
    return res.status(400).json({ error: 'invalid-request' });
  }
  const today = isoDay(new Date());
  let startDate = addDays(center, -7);
  if (startDate < today) startDate = today;
  const endDate = addDays(startDate, 20);

  const cacheKey = `c:${from}-${to}-${startDate}-${endDate}`;
  const hit = cacheGet(cacheKey);
  if (hit && !hit.stale) return res.json({ ...hit.value, cached: true });

  try {
    const { structured } = await mcpCall('flights_one_way_price', {
      origin: from,
      destination: to,
      startDate,
      endDate,
      currencyCode: CURRENCY,
      locale: 'en',
    });
    const prices = (structured?.prices || [])
      .filter((p) => validDate(p.date) && Number.isFinite(Number(p.amount)))
      .map((p) => ({ date: p.date, price: Math.round(Number(p.amount)) }));
    if (!prices.length) throw new Error('wego-no-prices');
    const payload = {
      ok: true,
      currency: structured?.currencyCode || CURRENCY,
      from,
      to,
      prices,
      cheapest: prices.reduce((a, b) => (b.price < a.price ? b : a)),
    };
    cacheSet(cacheKey, payload, 30 * 60 * 1000);
    return res.json(payload);
  } catch (err) {
    console.error('[flights/cheapest-dates]', err?.message || err);
    return res.status(502).json({ error: 'live-search-unavailable' });
  }
});

export default router;
