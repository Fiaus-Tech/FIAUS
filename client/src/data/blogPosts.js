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
    coverLabel: '8s → <1s',
    coverSub: 'Billing speed, measured in our own store',
    coverAccent: 'emerald',
    tags: ['POS', 'Performance', 'Supermarket'],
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
    coverLabel: 'Offline-first',
    coverSub: 'Scanning, billing and printing with no connection',
    coverAccent: 'emerald',
    tags: ['POS', 'Offline', 'Saudi Arabia'],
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
    coverLabel: 'ZATCA QR',
    coverSub: 'On every receipt, online or offline',
    coverAccent: 'emerald',
    tags: ['ZATCA', 'E-invoicing', 'Compliance'],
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
  {
    _id: 'local_ai_automation',
    title: 'AI automation in practice: agents that handle routine operations',
    titleAr: 'أتمتة الذكاء الاصطناعي للشركات الحديثة: تحويل العمليات باستخدام الوكلاء المستقلين',
    slug: 'ai-automation-modern-business',
    category: 'AI & Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    coverLabel: 'AI agents',
    coverSub: 'Routine work handled, humans approve',
    coverAccent: 'brand',
    tags: ['AI Agents', 'Automation', 'Productivity', 'Business'],
    author: { name: 'FIAUS Tech', role: 'AI & automation' },
    excerpt: 'How companies in Saudi Arabia and elsewhere are handing repetitive back-office tasks to AI workflow agents — and where a human still needs to approve.',
    excerptAr: 'كيف تستبدل الشركات الحديثة في المملكة العربية السعودية والأسواق العالمية المهام اليدوية بوكلاء أذكياء ومسارات أتمتة دقيقة.',
    readTime: '5 min read',
    publishedAt: '2026-12-25T00:00:00.000Z',
    content: `The useful question is not "can AI do this?" but "which task eats the most hours, follows clear rules, and ends in a system we can connect to?" Lead routing, invoice data entry, answering the same ten customer questions, and preparing weekly reports all fit that description.

A practical agent setup has three parts: a trigger (a form, a WhatsApp message, a new document), the model doing the reading and drafting, and an approval step where a person checks anything that leaves the company or moves money. That approval step is not a weakness — it is what makes the system safe to run every day.

We connect agents to the tools already in place — CRM, spreadsheets, WhatsApp Business, accounting — through official APIs and webhooks, so there is no second system to maintain. Start with one workflow, measure the hours saved, then expand. Automation that cannot show its saving in a month is a hobby, not a system.`,
  },
  {
    _id: 'local_custom_vs_templates',
    title: 'Custom-built websites vs. off-the-shelf themes',
    titleAr: 'لماذا تحتاج الشركات الحديثة إلى بنية برمجية مخصصة بدلاً من القوالب الجاهزة',
    slug: 'bespoke-web-architecture-vs-templates',
    category: 'Web Engineering',
    categoryAr: 'هندسة الويب والتطبيقات',
    coverLabel: 'Built, not themed',
    coverSub: 'When custom code pays for itself',
    coverAccent: 'brand',
    tags: ['React', 'Next.js', 'Core Web Vitals', 'Performance'],
    author: { name: 'FIAUS Tech', role: 'Web development' },
    excerpt: 'Where ready-made templates hold a growing company back: speed, security, and search visibility — and when a template is still the right choice.',
    excerptAr: 'لماذا تفشل القوالب الجاهزة في تلبية طموحات الشركات سريعة النمو من حيث الأمان والسرعة وتصدر محركات البحث العالمية.',
    readTime: '6 min read',
    publishedAt: '2026-12-21T00:00:00.000Z',
    content: `A theme is a reasonable starting point for a brochure site. The problems appear when the site becomes part of how the company operates: Arabic and English with real RTL layout, a client portal, online payments, a catalogue of thousands of products, or integrations with WhatsApp and a CRM.

Themes carry code for every feature anyone might want, so pages load slower than they should — and speed is both a ranking factor and a conversion factor. Plugins multiply the security surface. And when the design must match a brand precisely, fighting a theme often costs more than building the page directly.

Our rule: if the site only informs, a good template can be enough. If it sells, books, bills, or manages data, build it properly — designed around your brand, fast on mobile, and maintainable by whoever comes next. That is the work we do, and it is why our own systems run on code we wrote.`,
  },
  {
    _id: 'local_whatsapp_api',
    title: 'WhatsApp Business Cloud API & AI: Automating Client Acquisition',
    titleAr: 'واجهة واتساب السحابية للأعمال والذكاء الاصطناعي: أتمتة اكتساب العملاء',
    slug: 'whatsapp-cloud-api-ai-chatbots',
    category: 'AI & Automation',
    categoryAr: 'الذكاء الاصطناعي والأتمتة',
    coverLabel: 'WhatsApp API',
    coverSub: 'Answer, qualify, follow up — automatically',
    coverAccent: 'emerald',
    tags: ['WhatsApp API', 'Chatbots', 'Meta Cloud API', 'Conversion'],
    author: { name: 'FIAUS Tech', role: 'Automation' },
    excerpt: 'Using the official Meta WhatsApp Cloud API to answer, qualify, and follow up with customers automatically.',
    excerptAr: 'تحويل تطبيق واتساب إلى قناة مبيعات وتواصل مؤتمتة على مدار الساعة باستخدام واجهة Meta السحابية والذكاء الاصطناعي.',
    readTime: '5 min read',
    publishedAt: '2026-12-16T00:00:00.000Z',
    content: `In Saudi Arabia, customers already message businesses on WhatsApp. The official WhatsApp Business Cloud API turns that habit into a system: instant replies outside working hours, structured questions that qualify a lead before a salesperson sees it, and follow-ups that do not depend on someone remembering.

The setup that works is modest: a greeting and menu in Arabic and English, answers to the common questions drawn from your own price list and policies, and a clean handover to a person the moment the conversation needs judgement. Every lead lands in your CRM or sheet with the full conversation attached.

Use the official Meta API, not unofficial automation tools that risk your number being banned. Done properly, WhatsApp becomes your fastest front desk — and it never sleeps.`,
  },
];

