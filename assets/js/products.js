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
  - category: one or more of "ebooks", "templates", "calculators", "trading".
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
  }
];
