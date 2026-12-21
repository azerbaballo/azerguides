/* ==========================================================================
   AZER GUIDES — STORE SETTINGS & PRODUCT LIST
   This is the only file you need to edit to add or change products.
   ========================================================================== */

window.AZER_CONFIG = {
  // Your Payhip store page (shown on "Visit store" buttons).
  storeUrl: "https://payhip.com/AzerBaballo",

  // Contact email shown in the footer and FAQ. Leave "" to hide it.
  contactEmail: ""
};

/*
  HOW TO ADD A PRODUCT
  - lang: "en" shows it on the English site, "ar" on the Arabic site.
      Write the title, blurb and features of an "ar" product in Arabic.
  - payhipKey: the code at the end of your Payhip product link.
      e.g. link https://payhip.com/b/AbC1  ->  payhipKey: "AbC1"
      Leave "" and the card shows "Coming soon" with the buttons turned off.
  - price: text shown on the card, e.g. "$12.99". "$0.00" shows as Free.
  - image: cover image (a path in assets/img or a full https link).
  - category: one or more of "ebooks", "templates", "calculators", "greetings", "trading".
      The filter buttons above the products only show categories that have products.
*/
var PAYHIP_IMG = "https://payhip.com/cdn-cgi/image/format=auto/https://pe56d.s3.amazonaws.com/";

window.AZER_PRODUCTS = [
  /* ---------------- ENGLISH ---------------- */
  {
    id: "burn-it-right-en",
    lang: "en",
    title: "Burn It Right",
    subtitle: "Incinerator Operation & Maintenance Guide",
    category: ["ebooks"],
    format: "PDF ebook",
    pages: "62 pages",
    price: "$12.99",
    payhipKey: "Ob8Bk",
    image: PAYHIP_IMG + "o_1k9jginqpc7h10e6gkj1o761uce1h.jpg",
    badge: "Ebook",
    blurb:
      "Black smoke, high fuel use or a cracking refractory lining? A plain-language field guide for operators, technicians, supervisors, HSE officers and managers who run small and medium incinerators.",
    features: [
      "How combustion works: the 3 Ts, excess air and the heat value of waste",
      "Main incinerator types and what each can safely burn",
      "Sorting, blending and loading waste, and what must never go in",
      "What every part does: chambers, refractory, burners, scrubbers, sensors and PLCs",
      "Step-by-step start-up, operation and shutdown procedures",
      "Maintenance schedules and troubleshooting tables",
      "Licensed for personal use and in-house training"
    ]
  },
  {
    id: "operator-kit-en",
    lang: "en",
    title: "Complete Incinerator Operator Kit",
    subtitle: "Ebook + Logbook + SOP Pack in one download",
    category: ["ebooks", "templates"],
    format: "PDF + Excel + Word",
    pages: "3 products",
    price: "$34.99",
    payhipKey: "Nabj6",
    image: PAYHIP_IMG + "o_1ka2p44ngcbd1mal11asvu10vv1u.png",
    badge: "Bundle · save 27%",
    blurb:
      "Everything a small or medium incinerator site needs: the guide, the records and the procedures, for less than buying them separately ($47.97 separately, $34.99 as a kit).",
    features: [
      "Burn It Right ebook (PDF, 62 pages)",
      "Incinerator Operator Logbook & Checklists: 18-page printable PDF plus an auto-calculating Excel workbook",
      "Small Incinerator SOP Template Pack: 11 editable Word procedures",
      "Templates and forms licensed for use at one facility",
      "Always follow your manufacturer's instructions, your permit and local regulations"
    ]
  },
  {
    id: "animal-carcasses-en",
    lang: "en",
    title: "Burn It Right: Animal Carcasses",
    subtitle: "Burn-time formula & field techniques",
    category: ["ebooks"],
    format: "PDF ebook",
    pages: "46 pages",
    price: "$19.99",
    payhipKey: "B6PRb",
    image: PAYHIP_IMG + "o_1ka30scgl1phlhml1hcok031itf1f.jpg",
    badge: "New ebook",
    blurb:
      "How long should the timer run for 100 kg of chickens, three sheep, a cow or a camel? A field-tested method for burning animal carcasses in small and medium incinerators, with the engineering behind it.",
    features: [
      "The fast burn-time formula: weight ÷ burn rate + 4 hours, with worked examples",
      "The 4 burn states every carcass passes through",
      "Why carcasses burn slower than general waste: moisture, latent heat and heat penetration",
      "Direct-fire vs sub-hearth incinerators, and where to place the load",
      "Finding cold spots, and when and how to cut large carcasses",
      "The 850 °C / 2-second rule and a troubleshooting table",
      "Printable timer chart, pre-burn checklist and burn logbook"
    ]
  },
  {
    id: "burn-time-calc-en",
    lang: "en",
    title: "Burn Time & Fuel Cost Calculator",
    subtitle: "For incinerators · Excel",
    category: ["calculators"],
    format: "Excel",
    pages: "7 tools",
    price: "$29.99",
    payhipKey: "Mcf1N",
    image: PAYHIP_IMG + "o_1kac9iv2378i1lk91jeufp9gnh1f.png",
    badge: "New · Excel tool",
    blurb:
      "How long should this load burn, and what will it cost? Type the weight and burn rate and get the timer setting, finish time, fuel, and cost per kilogram for your incinerator.",
    features: [
      "Built on the field rule: weight ÷ burn rate + 4 hours for the 4 burn states",
      "Fuel, power and labour cost per burn, per kg, per month and per year",
      "Works with diesel, LPG, natural gas and kerosene, in any currency",
      "Batch planner for 14 loads and a printable timer chart",
      "Calibration sheet finds your real burn rate from your own burns",
      "Compare two setups with saving and payback",
      "No macros. Licensed for one facility"
    ]
  },
  {
    id: "sizing-kit-en",
    lang: "en",
    title: "Incinerator Sizing & Selection Kit",
    subtitle: "Sizing workbook + buyer's guide and RFQ",
    category: ["calculators", "templates"],
    format: "Excel + Word",
    pages: "2 files",
    price: "$34.99",
    payhipKey: "DLV47",
    image: PAYHIP_IMG + "o_1kac9k6dj1ij99toogrnv71ecd1k.png",
    badge: "New · Buyer kit",
    blurb:
      "Buying an incinerator? Work out the capacity you really need, ask suppliers the right questions, and compare offers on facts and 10-year cost, not only on price.",
    features: [
      "Waste survey for 12 streams: weight, energy, moisture, volume",
      "Required burn rate, load size and secondary chamber volume",
      "Weighted scoring for 3 suppliers and a 10-year cost comparison",
      "Editable request for quotation (Word)",
      "40 questions to ask, red flags and contract points",
      "Factory test, site test and 25-point site checklists",
      "Preliminary sizing: the supplier and a qualified engineer must confirm the design"
    ]
  },
  {
    id: "training-kit-en",
    lang: "en",
    title: "Incinerator Operator Training Kit",
    subtitle: "Slides, trainer guide, test & certificate",
    category: ["templates"],
    format: "PowerPoint + Word",
    pages: "1-day course",
    price: "$99.00",
    payhipKey: "XiI4U",
    image: PAYHIP_IMG + "o_1kac9lkbe1dqd1jd911q6b441cml1j.png",
    badge: "New · Training",
    blurb:
      "Train your own operators in one day. Ready-to-teach slides with speaker notes, a trainer guide, a written test, a practical check and an editable certificate of completion.",
    features: [
      "25 editable slides in 6 modules, with speaker notes",
      "Trainer guide with a one-day plan and group exercises",
      "25-question test with answer key",
      "15-point practical check at the machine",
      "Attendance and refresher record",
      "Editable certificate for in-house training, not a licence or accredited qualification",
      "Licensed for one company to train its own staff"
    ]
  },
  {
    id: "boiler-furnace-pack-en",
    lang: "en",
    title: "Boiler & Furnace Maintenance Pack",
    subtitle: "Excel workbook + printable checklists",
    category: ["templates", "calculators"],
    format: "Excel + PDF",
    pages: "9 tools + 10 pages",
    price: "$29.99",
    payhipKey: "A9OK7",
    image: PAYHIP_IMG + "o_1kac9m6915i57a767tq0lbld1k.png",
    badge: "New · Maintenance",
    blurb:
      "Know what is due, what is out of limits and where you are losing fuel. A complete maintenance workbook and printable checklists for small and medium boilers and industrial furnaces.",
    features: [
      "48 maintenance jobs with due dates and overdue alerts",
      "Boiler, water and furnace logs that flag readings outside your limits",
      "Boiler efficiency and blowdown calculators with savings",
      "Breakdown log with MTBF, MTTR and availability",
      "Spare parts list with reorder alarm",
      "10-page PDF: daily to yearly checks, refractory and burner records",
      "Does not replace the statutory boiler inspection. Licensed for one facility"
    ]
  },
  {
    id: "logbook-en",
    lang: "en",
    title: "Incinerator Operator Logbook & Checklists",
    subtitle: "Printable PDF + auto-calculating Excel",
    category: ["templates"],
    format: "PDF + Excel",
    pages: "16 logs",
    price: "$14.99",
    payhipKey: "tSvLZ",
    image: PAYHIP_IMG + "o_1ka2onaf41lec42f15utij71ur01h.png",
    badge: "Template",
    blurb:
      "Keep complete, inspection-ready records for your incinerator: every burn, every check and every maintenance job, on paper or in Excel.",
    features: [
      "Printable PDF (18 pages): 16 logs and checklists",
      "Daily pre-start inspection, start-up & shutdown, burn log, temperature monitoring",
      "Waste receiving, ash disposal, maintenance, refractory inspection, incident report",
      "Excel workbook calculates burn hours, fuel per kg and ash %",
      "Flags low secondary-chamber temperatures and tracks maintenance due dates",
      "Monthly summary with a 12-month chart",
      "Licensed for use at one facility"
    ]
  },
  {
    id: "sop-pack-en",
    lang: "en",
    title: "Small Incinerator SOP Template Pack",
    subtitle: "11 editable Word procedures",
    category: ["templates"],
    format: "Word (.docx)",
    pages: "17 pages",
    price: "$19.99",
    payhipKey: "2AQlL",
    image: PAYHIP_IMG + "o_1ka2oovck1j9ko1d9flhd77jd1f.png",
    badge: "Template",
    blurb:
      "11 ready-to-edit standard operating procedures for small and medium incinerators. Add your site details and have them approved in an afternoon instead of writing them from scratch.",
    features: [
      "Waste receiving, pre-start inspection, start-up, charging and normal operation",
      "Shutdown, ash disposal and emergency response",
      "Preventive maintenance, PPE & hygiene, and lock-out / tag-out",
      "Each SOP has document control, purpose, scope, responsibilities and steps",
      "Site-specific details highlighted in yellow",
      "Works with the Operator Logbook",
      "Licensed for use at one facility"
    ]
  },
  {
    id: "incinerator-calc-pack-en",
    lang: "en",
    title: "Incinerator Calculator Pack",
    subtitle: "8 Excel calculators for animal carcass incineration",
    category: ["calculators"],
    format: "Excel",
    pages: "8 calculators",
    price: "$29.00",
    payhipKey: "LkOCq",
    image: PAYHIP_IMG + "o_1ka6npb0h1ajersggkbjd1rk41f.png",
    badge: "Excel tools",
    blurb:
      "Size it, fuel it, cost it. Eight Excel calculators for animal carcass incineration, and the practical companion to the ebook Burn It Right: Animal Carcasses.",
    features: [
      "Batch sizing and capacity, burn time and full cycle",
      "Heat balance and fuel consumption for diesel, kerosene, LPG and natural gas",
      "Combustion air, fan capacity, flue gas and stack size",
      "Secondary-chamber residence time with a 2-second check",
      "Ash and residue, and operating cost per kg",
      "Works in Microsoft Excel and LibreOffice, no macros",
      "Preliminary estimates only. Single-user licence"
    ]
  },
  {
    id: "maintenance-planner-2027-en",
    lang: "en",
    title: "2027 Maintenance Planner & KPI Tracker",
    subtitle: "Excel planner for maintenance & reliability engineers",
    category: ["templates"],
    format: "Excel",
    pages: "10 sheets",
    price: "$19.00",
    payhipKey: "SQL7V",
    image: PAYHIP_IMG + "o_1kabj674ro0n5mp12e81rji041i.png",
    badge: "2027",
    blurb:
      "Plan your whole maintenance year in one workbook: schedule preventive maintenance, track work orders and report KPIs without expensive CMMS software.",
    features: [
      "Annual calendar, monthly planner and weekly work order log for 2027",
      "PM schedule with overdue flags",
      "KPI dashboard: MTBF, MTTR and OEE calculated for you",
      "Breakdown log, spare parts tracker and 2027 budget",
      "Works in Microsoft Excel and LibreOffice, no macros",
      "Single-user licence"
    ]
  },
  {
    id: "calc-pack-en",
    lang: "en",
    title: "Mechanical Engineering Calculator Pack",
    subtitle: "8 Excel calculators for maintenance & project engineers",
    category: ["calculators"],
    format: "Excel",
    pages: "8 calculators",
    price: "$29.00",
    payhipKey: "LlxiM",
    image: PAYHIP_IMG + "o_1ka2hjk4mcpb2tm13ni1kcpt2f1f.png",
    badge: "Excel tools",
    blurb:
      "Stop rebuilding the same formulas. Type your numbers into the yellow cells and the results update instantly, with units and notes on every row.",
    features: [
      "Pump power & head, with annual energy use and running cost",
      "Pipe pressure drop (Darcy–Weisbach with fitting losses)",
      "Bearing life (L10), shaft torque and belt drives",
      "Bolt torque and a unit converter",
      "Maintenance KPI / OEE",
      "Works in Microsoft Excel and LibreOffice, no macros"
    ]
  },
  {
    id: "pump-calc-free-en",
    lang: "en",
    title: "Pump Power Calculator",
    subtitle: "Free Excel template",
    category: ["calculators"],
    format: "Excel",
    pages: "Free sample",
    price: "$0.00",
    payhipKey: "XNnVJ",
    image: PAYHIP_IMG + "o_1ka2jo53q19jmp8289ouj0rd11f.png",
    badge: "Free",
    blurb:
      "A free sample from the Calculator Pack: work out pump hydraulic power, shaft power and motor input in seconds, plus annual energy use and running cost.",
    features: [
      "Enter flow, total head, density and efficiencies",
      "Hydraulic power, shaft power and motor input",
      "Annual energy use, running cost and specific energy (kWh/m³)",
      "Reference sheet with fluid densities and pipe roughness",
      "Preliminary engineering estimate only"
    ]
  },
  {
    id: "fuel-calc-free-en",
    lang: "en",
    title: "Incinerator Fuel Calculator",
    subtitle: "Free Excel template",
    category: ["calculators"],
    format: "Excel",
    pages: "Free sample",
    price: "$0.00",
    payhipKey: "MLbaO",
    image: PAYHIP_IMG + "o_1ka6o3bue1u6a1su61esb1mn11v031f.png",
    badge: "Free",
    blurb:
      "A free sample from the Incinerator Calculator Pack: work out the fuel for each batch in kg and litres, the average fuel rate and the fuel cost.",
    features: [
      "Fuel per batch, L/h, cost per batch and litres per kg",
      "Reference sheet for diesel, kerosene, LPG and natural gas",
      "Typical carcass moisture and ash ranges by animal type",
      "Preliminary estimates only"
    ]
  },
  {
    id: "planner-2027-free-en",
    lang: "en",
    title: "2027 Maintenance Planner Sample",
    subtitle: "Free January planner + KPI dashboard",
    category: ["templates"],
    format: "Excel",
    pages: "Free sample",
    price: "$0.00",
    payhipKey: "LNrzp",
    image: PAYHIP_IMG + "o_1kabjc15vrpg1klr1hkve8f1mf51g.png",
    badge: "Free",
    blurb:
      "Try the 2027 Maintenance Planner & KPI Tracker before you buy, with the January planner and the full KPI dashboard.",
    features: [
      "January 2027 monthly planner",
      "MTBF, MTTR and OEE calculated for you",
      "Works in Microsoft Excel and LibreOffice, no macros",
      "Single-user licence"
    ]
  },
  {
    id: "fireworks-greeting-en",
    lang: "en",
    title: "Christmas & New Year Fireworks Greeting Card",
    subtitle: "Personalised digital card to send by email or WhatsApp",
    category: ["greetings"],
    format: "HTML card",
    pages: "Unlimited cards",
    price: "$9.00",
    payhipKey: "7SDrt",
    image: "assets/img/greeting-fireworks.svg",
    badge: "New · Greeting card",
    blurb:
      "Send a greeting that bursts into fireworks when opened. Type the receiver's name, your name and your message, download the personalised card, and send it by email, WhatsApp or Messenger.",
    features: [
      "Fireworks, snow and your greeting play automatically when the receiver opens the card",
      "Shows the receiver's name and your name as sender",
      "Works in any browser on phone or computer — no app, internet or account needed for the receiver",
      "Create unlimited personalised cards for family, friends, clients and colleagues",
      "Single-user licence: please do not resell or share the generator file"
    ]
  },
  {
    id: "fireworks-greeting-free-en",
    lang: "en",
    title: "Fireworks Greeting Sample",
    subtitle: "Free Christmas & New Year sample — personalisation locked",
    category: ["greetings"],
    format: "HTML card",
    pages: "Free sample",
    price: "$0.00",
    payhipKey: "RxHpz",
    image: "assets/img/greeting-fireworks.svg",
    badge: "Free",
    blurb:
      "Try the fireworks greeting free. The sample shows the animation and greeting exactly as your receiver will see them, with sample names and personalisation locked.",
    features: [
      "Full fireworks and snow animation",
      "Names fixed as Sample Receiver and Sample Sender",
      "Buy the full version to add any names and your own message",
      "Opens in any browser, no app needed"
    ]
  },
  {
    id: "mini-3tf-ea",
    lang: "en",
    title: "Mini 3TF EA",
    subtitle: "MT5 Expert Advisor · 1-Month License",
    category: ["trading"],
    format: "MT5 EA (.ex5)",
    pages: "1 MT5 account",
    price: "$199.00",
    payhipKey: "Hb7YF",
    image: PAYHIP_IMG + "o_1k9ubtf4cp051hggjc1poh2j71a.png",
    badge: "Trading tool",
    blurb:
      "An automated Expert Advisor for MetaTrader 5, built for scalping and intraday trading. Three Hull Moving Averages handle entries, exits and the trend filter, with an on-chart dashboard. Trading is high risk; this is a tool, not financial advice.",
    features: [
      "HMA 1 finds entries, HMA 2 closes or blocks trades, HMA 3 filters the main trend",
      "On-chart dashboard: trend status, open positions, 24h P/L, manual Buy/Sell/Close",
      "Partial Take Profit, Break-Even, Trailing Stop, ATR filter and Price Guard",
      "Optimized set file for BTCUSD included",
      "License key sent within 24 hours: reply to your order email with your MT5 account number",
      "Runs in the MT5 Strategy Tester without a key, so you can test it first",
      "No refunds after the license key has been delivered"
    ]
  },

  /* ---------------- العربية ---------------- */
  {
    id: "burn-it-right-ar",
    lang: "ar",
    title: "الحرق الصحيح",
    subtitle: "دليل تشغيل وصيانة المحارق — الطبعة العربية",
    category: ["ebooks"],
    format: "كتاب PDF",
    pages: "60 صفحة",
    price: "$12.99",
    payhipKey: "x4Gan",
    image: PAYHIP_IMG + "o_1k9jnigt96pa51h9k1hcqnlv1f.jpg",
    badge: "كتاب إلكتروني",
    blurb:
      "دليل عملي بلغة عربية واضحة لكل من يشغّل محرقة أو يشرف عليها أو يملكها: كيف تشغّل المحارق الصغيرة والمتوسطة بأمان، وتحرق النفايات حرقًا كاملًا، وتطيل عمر الآلة، وتلتزم بالأنظمة البيئية.",
    features: [
      "قاعدة «الثلاثة T» للاحتراق: الزمن ودرجة الحرارة والاضطراب، والتحكم في الهواء الزائد",
      "أنواع المحارق وما تصلح لحرقه",
      "تجهيز النفايات، والمواد المحظورة، والوقاية من الانفجارات",
      "البطانة الحرارية والحوارق والمراوح ومعدات مكافحة التلوث وأجهزة القياس",
      "إجراءات تشغيل قياسية للبدء والتشغيل والإيقاف العادي والطارئ",
      "جداول صيانة يومية وأسبوعية وشهرية وسنوية",
      "الالتزام بأنظمة المركز الوطني للرقابة على الالتزام البيئي و«موان»"
    ]
  },
  {
    id: "sop-pack-ar",
    lang: "ar",
    title: "إجراءات التشغيل القياسية للمحارق",
    subtitle: "11 نموذجًا قابلًا للتعديل بصيغة Word",
    category: ["templates"],
    format: "Word (.docx)",
    pages: "11 إجراءً",
    price: "$19.99",
    payhipKey: "zCbDY",
    image: PAYHIP_IMG + "o_1ka2orkniol8lpj1oat15c6127l1f.png",
    badge: "نماذج",
    blurb:
      "11 إجراء تشغيل قياسيًا (SOP) جاهزًا للتعديل للمحارق الصغيرة والمتوسطة. خصّصها ببيانات موقعك واعتمدها خلال ساعات بدل كتابتها من الصفر.",
    features: [
      "استلام النفايات وفرزها، والفحص اليومي، وبدء التشغيل والتسخين المسبق",
      "تحميل النفايات، والتشغيل العادي والمراقبة، والإيقاف والتبريد",
      "إزالة الرماد والتخلص منه، والاستجابة للطوارئ",
      "الصيانة الوقائية، ومعدات الوقاية الشخصية، والعزل والتعليق (LOTO)",
      "كل إجراء يتضمن ضبط الوثيقة والغرض والنطاق والمسؤوليات والخطوات",
      "تنسيق من اليمين إلى اليسار، والبيانات الخاصة بالموقع مظللة بالأصفر",
      "مرخّص للاستخدام في منشأة واحدة"
    ]
  },
  {
    id: "logbook-ar",
    lang: "ar",
    title: "سجل تشغيل المحرقة وقوائم الفحص",
    subtitle: "ملف PDF للطباعة وملف Excel",
    category: ["templates"],
    format: "PDF + Excel",
    pages: "16 سجلًا",
    price: "$14.99",
    payhipKey: "QvlLN",
    image: PAYHIP_IMG + "o_1ka2oqadv54117cj2q1tua1d0c1h.png",
    badge: "نماذج",
    blurb:
      "احتفظ بسجلات كاملة وجاهزة للتفتيش لمحرقتك: كل عملية حرق وكل فحص وكل عمل صيانة، ورقيًا أو في Excel.",
    features: [
      "ملف PDF للطباعة (18 صفحة) يضم 16 سجلًا وقائمة فحص",
      "الفحص اليومي، وبدء التشغيل والإيقاف، وسجل الحرق، ومراقبة الحرارة",
      "استلام النفايات، والتخلص من الرماد، والصيانة، وتقرير العطل أو الحادث",
      "ملف Excel يحسب ساعات الحرق والوقود لكل كجم ونسبة الرماد",
      "يتابع مواعيد الصيانة ويُعدّ ملخصًا شهريًا مع رسم بياني لـ 12 شهرًا",
      "مرخّص للاستخدام في منشأة واحدة"
    ]
  },
  {
    id: "burn-time-calc-ar",
    lang: "ar",
    title: "حاسبة زمن الحرق وتكلفة الوقود",
    subtitle: "للمحارق · ملف Excel",
    category: ["calculators"],
    format: "Excel",
    pages: "7 أدوات",
    price: "$29.99",
    payhipKey: "1UjvM",
    image: PAYHIP_IMG + "o_1kac9nraj4sds5u1772vte1d2d1f.png",
    badge: "جديد · أداة Excel",
    blurb:
      "كم يجب أن تستغرق هذه الحمولة وكم ستكلف؟ اكتب الوزن ومعدل الحرق لتحصل على ضبط المؤقت ووقت الانتهاء والوقود والتكلفة لكل كيلوجرام.",
    features: [
      "مبنية على القاعدة الميدانية: الوزن ÷ معدل الحرق + 4 ساعات لمراحل الحرق الأربع",
      "تكلفة الوقود والكهرباء والعمالة لكل حرق ولكل كجم وشهريًا وسنويًا",
      "تدعم الديزل والغاز المسال والغاز الطبيعي والكيروسين وبأي عملة",
      "مخطط لـ 14 دفعة وجدول مؤقت للطباعة",
      "ورقة معايرة تستخرج معدل الحرق الفعلي من عملياتك",
      "مقارنة خيارين مع التوفير وفترة الاسترداد",
      "دون وحدات ماكرو. مرخّصة لمنشأة واحدة"
    ]
  },
  {
    id: "sizing-kit-ar",
    lang: "ar",
    title: "حقيبة اختيار المحرقة وتحديد سعتها",
    subtitle: "ملف حساب السعة ودليل المشتري وطلب السعر",
    category: ["calculators", "templates"],
    format: "Excel + Word",
    pages: "ملفان",
    price: "$34.99",
    payhipKey: "dVlOK",
    image: PAYHIP_IMG + "o_1kac9odnbg4k1njgu4t1hmpv7c1k.png",
    badge: "جديد · للمشترين",
    blurb:
      "هل ستشتري محرقة؟ احسب السعة التي تحتاجها فعلًا، واطرح الأسئلة الصحيحة على الموردين، وقارن العروض بالحقائق وبتكلفة 10 سنوات لا بالسعر وحده.",
    features: [
      "مسح 12 نوعًا من النفايات: الوزن والطاقة والرطوبة والحجم",
      "معدل الحرق المطلوب وحجم الدفعة وحجم الحجرة الثانوية",
      "تقييم موزون لثلاثة موردين ومقارنة تكلفة 10 سنوات",
      "نموذج طلب عرض سعر قابل للتعديل (Word)",
      "40 سؤالًا وعلامات تحذير ونقاط للعقد",
      "قوائم اختبار المصنع والموقع و25 فحصًا للموقع",
      "تحديد أولي: يجب أن يؤكد التصميم المورد ومهندس مؤهل"
    ]
  },
  {
    id: "training-kit-ar",
    lang: "ar",
    title: "حقيبة تدريب مشغّلي المحارق",
    subtitle: "شرائح ودليل مدرب واختبار وشهادة",
    category: ["templates"],
    format: "PowerPoint + Word",
    pages: "دورة ليوم واحد",
    price: "$99.00",
    payhipKey: "HJ3b6",
    image: PAYHIP_IMG + "o_1kac9p09m1v6mj2b1cot17r516531m.png",
    badge: "جديد · تدريب",
    blurb:
      "درّب مشغّليك بنفسك في يوم واحد: شرائح جاهزة مع ملاحظات المتحدث ودليل للمدرب واختبار كتابي وتقييم عملي وشهادة إتمام قابلة للتعديل.",
    features: [
      "25 شريحة قابلة للتعديل في 6 وحدات مع ملاحظات المتحدث",
      "دليل المدرب مع خطة يوم واحد وتمارين جماعية",
      "اختبار من 25 سؤالًا مع نموذج الإجابة",
      "تقييم عملي من 15 بندًا عند المحرقة",
      "سجل الحضور والتدريب التنشيطي",
      "شهادة قابلة للتعديل للتدريب الداخلي، وليست رخصة أو مؤهلًا معتمدًا",
      "مرخّصة لشركة واحدة لتدريب موظفيها"
    ]
  },
  {
    id: "boiler-furnace-pack-ar",
    lang: "ar",
    title: "حقيبة صيانة الغلايات والأفران",
    subtitle: "ملف Excel وقوائم فحص للطباعة",
    category: ["templates", "calculators"],
    format: "Excel + PDF",
    pages: "9 أدوات + 10 صفحات",
    price: "$29.99",
    payhipKey: "7QcCU",
    image: PAYHIP_IMG + "o_1kac9pildp0t1h3g1cpq16aomrd1k.png",
    badge: "جديد · صيانة",
    blurb:
      "اعرف ما هو مستحق وما تجاوز الحدود وأين يضيع الوقود. ملف صيانة متكامل وقوائم فحص للطباعة للغلايات الصغيرة والمتوسطة والأفران الصناعية.",
    features: [
      "48 عمل صيانة مع المواعيد وتنبيهات التأخير",
      "سجلات الغلاية والمياه والفرن مع تنبيه عند تجاوز حدودك",
      "حاسبتا كفاءة الغلاية والتصريف مع حساب التوفير",
      "سجل الأعطال مع MTBF وMTTR والتوافر",
      "قائمة قطع الغيار مع تنبيه إعادة الطلب",
      "ملف PDF من 10 صفحات: فحوصات يومية إلى سنوية وسجلات البطانة والحارق",
      "لا تغني عن الفحص النظامي للغلاية. مرخّصة لمنشأة واحدة"
    ]
  }
];
