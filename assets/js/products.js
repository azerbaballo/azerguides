/* ==========================================================================
   AZER GUIDES — STORE SETTINGS & PRODUCT LIST
   This is the only file you need to edit to add or change products.
   ========================================================================== */

window.AZER_CONFIG = {
  // Your Payhip store page (shown on "Visit store" buttons).
  // Example: "https://payhip.com/AzerGuides"
  storeUrl: "https://payhip.com/AzerBaballo",

  // Contact email shown in the footer and FAQ. Leave "" to hide it.
  contactEmail: "",

  // CSS class Payhip uses for its "Add to Cart" embed button.
  // To check it: Payhip > Products > Share / Embed > Embed Button >
  // choose "Add to Cart" > Get Your Embed Code, and copy the class="..." value here.
  cartButtonClass: "payhip-add-to-cart-button"
};

/*
  HOW TO ADD A PRODUCT
  - payhipKey: the code at the end of your Payhip product link.
      e.g. link https://payhip.com/b/AbC1  ->  payhipKey: "AbC1"
      Leave "" and the card shows "Coming soon" with the buttons turned off.
  - price: text shown on the card, e.g. "$12.99". Leave "" to hide it.
  - image: optional cover image path, e.g. "assets/img/covers/burn-it-right.jpg".
      Without an image, a crystal-style cover is generated from the title.
  - hue: colour of the generated cover (0–360). 210 = blue, 25 = flame orange.
  - category: used by the filter chips — "engineering", "arabic", "tech".
*/
window.AZER_PRODUCTS = [
  {
    id: "burn-it-right-en",
    title: "Burn It Right",
    subtitle: "Operating & Maintaining Small and Medium Incinerators",
    language: "English",
    dir: "ltr",
    category: ["engineering"],
    format: "PDF eBook",
    pages: "30–40 pages",
    price: "$12.99",
    payhipKey: "Ob8Bk",
    image: "",
    hue: 22,
    badge: "English edition",
    blurb:
      "A plain-language field guide to running incinerators safely and efficiently — start-up, burn cycles, temperature control, ash handling, daily checks and maintenance routines.",
    features: [
      "Step-by-step start-up and shutdown",
      "Temperature and combustion control",
      "Daily, weekly and monthly maintenance checklists",
      "Troubleshooting common faults",
      "Safety and ash-handling practices"
    ]
  },
  {
    id: "burn-it-right-ar",
    title: "Burn It Right",
    subtitle: "الدليل العربي لتشغيل وصيانة المحارق الصغيرة والمتوسطة",
    language: "العربية",
    dir: "rtl",
    category: ["engineering", "arabic"],
    format: "PDF eBook",
    pages: "30–40 pages",
    price: "$12.99",
    payhipKey: "x4Gan",
    image: "",
    hue: 200,
    badge: "Arabic edition",
    blurb:
      "The Arabic edition of Burn It Right, written for operators and supervisors in Saudi Arabia and the Gulf — the same practical guide in clear Arabic.",
    features: [
      "Full Arabic edition",
      "Written for Saudi and Gulf operators",
      "Same checklists and procedures as the English guide",
      "Ideal for training site teams"
    ]
  },
  {
    id: "smart-home-guide",
    title: "Smart Home Setup",
    subtitle: "Wi-Fi, cameras and smart devices — done right the first time",
    language: "English",
    dir: "ltr",
    category: ["tech"],
    format: "PDF Guide",
    pages: "In progress",
    price: "",
    payhipKey: "",
    image: "",
    hue: 250,
    badge: "Coming soon",
    blurb:
      "A practical guide drawn from real installation work: planning home Wi-Fi coverage, setting up CCTV and Wi-Fi cameras, doorphones and smart devices, and fixing the usual problems.",
    features: [
      "Wi-Fi coverage planning",
      "CCTV and Wi-Fi camera setup",
      "Doorphone and smart device pairing",
      "Common fixes and troubleshooting"
    ]
  }
];
