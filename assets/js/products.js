/* ==========================================================================
   AZER GUIDES — STORE SETTINGS & PRODUCT LIST
   This is the only file you need to edit to add or change products.
   ========================================================================== */

window.AZER_CONFIG = {
  // Your Payhip store page (shown on "Visit store" buttons).
  storeUrl: "https://payhip.com/AzerBaballo",

  // Contact email shown in the footer and FAQ. Leave "" to hide it.
  contactEmail: "",

  // CSS class Payhip uses for its "Add to Cart" embed button (checked against payhip.js).
  cartButtonClass: "payhip-add-to-cart-button"
};

/*
  HOW TO ADD A PRODUCT
  - payhipKey: the code at the end of your Payhip product link.
      e.g. link https://payhip.com/b/AbC1  ->  payhipKey: "AbC1"
      Leave "" and the card shows "Coming soon" with the buttons turned off.
  - price: text shown on the card, e.g. "$12.99". Leave "" to hide it.
  - image: cover image (a path in assets/img or a full https link).
      Without an image, a crystal-style cover is generated from the title.
  - hue: colour of the cover background (0–360). 210 = blue, 25 = flame orange.
  - category: used by the filter chips — "engineering", "arabic", "trading".
*/
window.AZER_PRODUCTS = [
  {
    id: "burn-it-right-en",
    title: "Burn It Right",
    subtitle: "Incinerator Operation & Maintenance Guide",
    language: "English",
    dir: "ltr",
    category: ["engineering"],
    format: "PDF eBook",
    pages: "Field guide",
    price: "$12.99",
    payhipKey: "Ob8Bk",
    image: "https://payhip.com/cdn-cgi/image/format=auto/https://pe56d.s3.amazonaws.com/o_1k9jginqpc7h10e6gkj1o761uce1h.jpg",
    hue: 22,
    badge: "English edition",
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
    id: "burn-it-right-ar",
    title: "Burn It Right",
    subtitle: "دليل تشغيل وصيانة المحارق — الطبعة العربية من Burn It Right",
    language: "العربية",
    dir: "rtl",
    category: ["engineering", "arabic"],
    format: "PDF eBook",
    pages: "60 pages",
    price: "$12.99",
    payhipKey: "x4Gan",
    image: "https://payhip.com/cdn-cgi/image/format=auto/https://pe56d.s3.amazonaws.com/o_1k9jnigt96pa51h9k1hcqnlv1f.jpg",
    hue: 200,
    badge: "Arabic edition",
    blurb:
      "The Arabic edition of Burn It Right: a clear, practical guide for everyone who operates, supervises or owns an incinerator, including compliance with NCEC and MWAN requirements in Saudi Arabia.",
    features: [
      "The 3 Ts of combustion and excess-air control",
      "Incinerator types and what each can burn",
      "Waste preparation, banned items and explosion prevention",
      "Standard procedures for start-up, operation and shutdown",
      "Daily, weekly, monthly and yearly maintenance tables",
      "Fault-finding tables for black smoke, high CO, slag and burner flame-out",
      "Compliance with NCEC and MWAN rules in Saudi Arabia"
    ]
  },
  {
    id: "mini-3tf-ea",
    title: "Mini 3TF EA",
    subtitle: "MT5 Expert Advisor · 1-Month License",
    language: "MetaTrader 5",
    dir: "ltr",
    category: ["trading"],
    format: "MT5 EA (.ex5)",
    pages: "1 MT5 account",
    price: "$350.00",
    payhipKey: "Hb7YF",
    image: "https://payhip.com/cdn-cgi/image/format=auto/https://pe56d.s3.amazonaws.com/o_1k9ubtf4cp051hggjc1poh2j71a.png",
    hue: 210,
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
  }
];
