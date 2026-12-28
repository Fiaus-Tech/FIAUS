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
const SEARCH_BUDGET_MS = 34000; // Vercel-safe; partial results after this
const POLL_MS = 3000;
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
function cacheGet(key) {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expires) { cache.delete(key); return null; }
  return hit.value;
}
function cacheSet(key, value, ttlMs) {
  if (cache.size > 200) cache.clear();
  cache.set(key, { value, expires: Date.now() + ttlMs });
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
  };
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
      .join('=');
    const prev = byKey.get(key);
    if (!prev || t.price < prev.price) byKey.set(key, t);
  }
  return [...byKey.values()].sort((a, b) => a.price - b.price || a.totalDurationMins - b.totalDurationMins);
}

/* ---------------- POST /api/flights/search ---------------- */
router.post('/search', async (req, res) => {
  const body = req.body || {};
  const from = String(body.from || '').toUpperCase();
  const to = String(body.to || '').toUpperCase();
  const departDate = body.departDate || body.fromDate || '';
  const returnDate = body.returnDate || body.toDate || '';
  const adults = intIn(body.adults, 1, 9, 1);
  const children = intIn(body.children, 0, 8, 0);
  const infants = intIn(body.infants, 0, 8, 0);
  const cabin = CABINS[String(body.cabin || 'economy').toLowerCase()];

  if (!IATA.test(from) || !IATA.test(to) || from === to) {
    return res.status(400).json({ error: 'invalid-route' });
  }
  if (!validDate(departDate)) return res.status(400).json({ error: 'invalid-date' });
  if (returnDate && (!validDate(returnDate) || returnDate < departDate)) {
    return res.status(400).json({ error: 'invalid-return-date' });
  }
  if (!cabin) return res.status(400).json({ error: 'invalid-cabin' });
  if (infants > adults) return res.status(400).json({ error: 'invalid-passengers' });

  const cacheKey = `s:${from}-${to}-${departDate}-${returnDate}-${adults}-${children}-${infants}-${cabin}`;
  const cached = cacheGet(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

  const started = Date.now();
  try {
    const newSearch = {
      from,
      to,
      fromDate: departDate,
      adultsCount: adults,
      childrenCount: children,
      infantsCount: infants,
      cabinClass: cabin,
    };
    if (returnDate) newSearch.toDate = returnDate;

    const created = await mcpCall('flights_search', {
      currencyCode: CURRENCY,
      siteCode: SITE,
      locale: 'en',
      newSearch,
    });
    const searchId =
      created.structured?.search?.id ||
      created.text.match(/searchId\s+"([^"]+)"/)?.[1] ||
      created.text.match(/searchId["\s:]+([A-Za-z0-9_-]+)/)?.[1];
    if (!searchId) throw new Error('wego-no-search-id');

    let latest = null;
    let complete = false;
    // Poll until Wego says complete or the budget runs out; whatever we
    // have by then is returned with complete:false.
    while (Date.now() - started < SEARCH_BUDGET_MS) {
      await sleep(POLL_MS);
      latest = await mcpCall('flights_search', {
        searchId,
        currencyCode: CURRENCY,
        siteCode: SITE,
        locale: 'en',
        sorting: 'price_asc',
        page: 1,
        pageSize: 50,
      });
      complete =
        latest.structured?.status === 'complete' ||
        (latest.structured ? false : !/INCOMPLETE/i.test(latest.text));
      if (complete) break;
      if (Date.now() - started > SEARCH_BUDGET_MS - 6000) break;
    }
    if (!latest) throw new Error('wego-no-results');

    let trips = (latest.structured?.trips || []).map(normalizeTrip).filter(Boolean);
    if (!trips.length) trips = parseTripText(latest.text);

    // One extra read sorted by duration so the "Fastest" tab is honest
    // even when the cheapest 50 are all long layovers.
    if (complete && Date.now() - started < 30000) {
      try {
        const fastest = await mcpCall('flights_search', {
          searchId,
          currencyCode: CURRENCY,
          siteCode: SITE,
          locale: 'en',
          sorting: 'duration_asc',
          page: 1,
          pageSize: 20,
        });
        const extra = (fastest.structured?.trips || []).map(normalizeTrip).filter(Boolean);
        trips = trips.concat(extra);
      } catch { /* cheapest results still stand */ }
    }

    const results = dedupeAndSort(trips);
    const payload = {
      ok: true,
      complete,
      currency: CURRENCY,
      totalCandidates: latest.structured?.metadata?.totalCandidates ?? results.length,
      wegoUrl: safeBookUrl(latest.structured?.search?.resultUrl || ''),
      search: { from, to, departDate, returnDate: returnDate || null, adults, children, infants, cabin: body.cabin || 'economy' },
      results,
      fetchedAt: new Date().toISOString(),
    };
    if (results.length) cacheSet(cacheKey, payload, complete ? 5 * 60 * 1000 : 60 * 1000);
    return res.json(payload);
  } catch (err) {
    console.error('[flights/search]', err?.message || err);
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
  const cached = cacheGet(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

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
