// Real articles from FIAUS Tech's own operations. Used as fallback when the
// CMS API has no posts yet, so the blog always shows genuine content.
export const localBlogPosts = [
  {
    _id: 'local_pos_speed',
    title: 'From 8 Seconds to Under 1: How We Made Our Supermarket POS Fast',
    titleAr: 'من 8 ثوانٍ إلى أقل من ثانية: كيف جعلنا نظام نقاط البيع سريعاً',
    slug: 'pos-speed-8-seconds-to-1',
    category: 'Retail POS',
    categoryAr: 'نقاط البيع',
    tags: ['POS', 'Performance', 'Supermarket'],
    coverImage: 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044899/FIAUS/projects/p2/main.png',
    author: { name: 'Fahad Hossain', role: 'Founder, FIAUS Tech' },
    excerpt: 'Our billing screen took 8 seconds to open with 15,385 products. Here is what was actually slow, and the fixes that brought search and billing under one second.',
    excerptAr: 'كانت شاشة الفوترة تستغرق 8 ثوانٍ مع 15,385 منتجاً. إليك ما كان بطيئاً فعلاً والإصلاحات التي جعلت البحث والفوترة أقل من ثانية.',
    readTime: '4 min read',
    publishedAt: '2026-12-28T00:00:00.000Z',
    content: `When a queue is waiting, 8 seconds is not a loading time — it is lost customers. Our own supermarket POS had exactly that problem: the billing terminal took around 8 seconds to open, and product search took 2–5 seconds with a catalog of 15,385 products across two branches.

The login page was fast. The data was not. Three things were wrong. First, the dashboard was aggregating sales in application code instead of in the database, pulling far more rows than it needed. Second, the app server and the database were on different continents, so every query paid an ocean-crossing delay. Third, the terminal loaded the whole catalog before letting the cashier scan anything.

The fixes were boring and effective: move aggregation into the database with parallel queries and caching, co-locate the server region with the database region, add the missing indexes, and stream the catalog so scanning works immediately. Result: dashboard data under half a second, billing terminal under 0.8 seconds, product search under half a second.

The lesson we now apply to every client system: measure where the time actually goes before rewriting anything. Most "slow software" is one or two bad queries and a badly placed server — not a bad framework.`,
  },
  {
    _id: 'local_offline_pos',
    title: 'Offline Billing: Your Supermarket Should Never Stop Selling',
    titleAr: 'الفوترة دون اتصال: متجرك يجب ألا يتوقف عن البيع أبداً',
    slug: 'offline-pos-billing-saudi-supermarket',
    category: 'Retail POS',
    categoryAr: 'نقاط البيع',
    tags: ['POS', 'Offline', 'Saudi Arabia'],
    coverImage: 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044888/FIAUS/projects/p2/backend.png',
    author: { name: 'Fahad Hossain', role: 'Founder, FIAUS Tech' },
    excerpt: 'Internet drops happen. Queues do not wait. How our POS keeps scanning, billing and printing with no connection, then syncs without duplicates.',
    excerptAr: 'انقطاع الإنترنت يحدث، والطوابير لا تنتظر. كيف يواصل نظامنا المسح والفوترة والطباعة دون اتصال ثم يزامن دون تكرار.',
    readTime: '4 min read',
    publishedAt: '2026-12-28T00:00:00.000Z',
    content: `Every supermarket owner in Saudi Arabia knows the moment: the internet drops, the queue grows, and the cashier starts writing prices on paper. A modern POS should make that moment impossible.

Our FIAUS TECH POS was built offline-first because we run it in our own store. After one online login, the sale page, product catalog, barcode scanning, billing and receipt printing all work with no connection at all. Press F8, choose cash or card, press Enter — the bill prints with its ZATCA QR code, online or not.

When the connection returns, offline bills sync to the server automatically. Each bill carries a unique identity created on the device, so syncing can never create a duplicate sale, and stock levels reconcile across branches.

What still needs a connection: adding brand-new products and editing prices. That is deliberate — catalog changes should be controlled and visible everywhere at once.

If your current system stops when the internet stops, it is not a POS. It is a website with a barcode scanner attached.`,
  },
  {
    _id: 'local_zatca_qr',
    title: 'ZATCA QR on Every Receipt: What Saudi Shops Actually Need',
    titleAr: 'رمز ZATCA على كل فاتورة: ما تحتاجه المتاجر السعودية فعلاً',
    slug: 'zatca-qr-receipts-explained',
    category: 'Retail POS',
    categoryAr: 'نقاط البيع',
    tags: ['ZATCA', 'E-invoicing', 'Compliance'],
    coverImage: 'https://res.cloudinary.com/n5yq0whs/image/upload/v1789044874/FIAUS/branding/logo.jpg',
    author: { name: 'FIAUS Tech', role: 'Retail Systems Team' },
    excerpt: 'The QR code on a Saudi receipt is not decoration — it encodes seller, VAT number, timestamp and totals. What Phase 1 requires and how we built it into every bill.',
    excerptAr: 'رمز QR على الفاتورة السعودية ليس زينة — إنه يشفّر البائع والرقم الضريبي والوقت والمجاميع. ما تتطلبه المرحلة الأولى وكيف بنيناه في كل فاتورة.',
    readTime: '3 min read',
    publishedAt: '2026-12-28T00:00:00.000Z',
    content: `Scan the QR code on any proper Saudi retail receipt and you will not get a website. You get structured data: the seller name, VAT registration number, invoice timestamp, total amount and VAT amount — encoded in a standard format defined by ZATCA, the Zakat, Tax and Customs Authority.

This is Phase 1 of Saudi e-invoicing (Fatoora): every simplified tax invoice must carry that QR code. It lets any customer or inspector verify the bill on the spot, and it means your POS must generate the code correctly on every single receipt — including when the internet is down.

We built ZATCA QR generation directly into our billing flow, with unit tests covering the encoding, so the code prints correctly offline and the VAT number flows in automatically once it is entered in settings. No third-party service, no per-receipt fee, no dependency.

If you run a shop in Saudi Arabia and your receipts have no QR code — or a QR that just opens a website — your system is behind. It is a small feature with legal weight, and it should simply be there.`,
  },
];
