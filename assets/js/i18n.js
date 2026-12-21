/* =========================================================
   AZER GUIDES — English / Arabic
   English is the default. The choice is remembered in the browser,
   and a link with ?lang=ar opens the Arabic site directly.
   ========================================================= */
window.AZER_I18N = (function () {
  "use strict";
  var KEY = "azerguides_lang";

  function initial() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (q === "ar" || q === "en") return q;
    try { var s = localStorage.getItem(KEY); if (s === "ar" || s === "en") return s; } catch (e) {}
    return "en";
  }
  var lang = initial();

  /* Words used by the scripts (buttons, cart, messages) */
  var UI = {
    en: {
      langBtn: "العربية", langBtnLang: "ar", langBtnLabel: "Switch to Arabic",
      addCart: "Add to cart", inCart: "In cart", buyNow: "Buy now", quickView: "Quick view",
      comingSoon: "Coming soon to the store", free: "Free", seePrice: "See price at checkout", digital: "Digital",
      alreadyIn: "This item is already in your cart. One copy is all you need.",
      added: "Added to cart. Keep browsing or check out anytime.",
      cartEmpty: "Your cart is empty. Add a product to get started.", browse: "Browse the products",
      total: "Total", oneCopy: "1 copy", remove: "Remove",
      cartNote: "You pay this total in one secure Payhip checkout. Payhip shows the final amount before you pay.",
      checkout: "Check out on Payhip", arrow: "→",
      cartItems: function (n) { return "Cart, " + n + (n === 1 ? " item" : " items"); },
      all: "All", cat_ebooks: "Ebooks", cat_templates: "Templates & logbooks",
      cat_calculators: "Engineering calculators", cat_greetings: "Digital greeting cards", cat_trading: "Trading tools",
      filterLabel: "Filter products",
      title: "Azer Guides — Practical Digital Guides by Engineers"
    },
    ar: {
      langBtn: "English", langBtnLang: "en", langBtnLabel: "Switch to English",
      addCart: "أضف إلى السلة", inCart: "في السلة", buyNow: "اشترِ الآن", quickView: "عرض سريع",
      comingSoon: "قريبًا في المتجر", free: "مجاني", seePrice: "السعر عند الدفع", digital: "رقمي",
      alreadyIn: "هذا المنتج موجود في سلتك بالفعل. نسخة واحدة تكفي.",
      added: "أُضيف إلى السلة. تابع التصفح أو ادفع متى شئت.",
      cartEmpty: "سلتك فارغة. أضف منتجًا للبدء.", browse: "تصفّح المنتجات",
      total: "الإجمالي", oneCopy: "نسخة واحدة", remove: "إزالة",
      cartNote: "تدفع هذا الإجمالي في عملية دفع واحدة آمنة عبر Payhip، ويعرض Payhip المبلغ النهائي قبل الدفع.",
      checkout: "ادفع عبر Payhip", arrow: "←",
      cartItems: function (n) { return "السلة، " + n + (n === 1 ? " منتج" : " منتجات"); },
      all: "الكل", cat_ebooks: "الكتب", cat_templates: "النماذج والسجلات",
      cat_calculators: "الحاسبات الهندسية", cat_greetings: "بطاقات التهنئة الرقمية", cat_trading: "أدوات التداول",
      filterLabel: "تصفية المنتجات",
      title: "Azer Guides — أدلة ونماذج رقمية عملية من مهندس ميداني"
    }
  };

  var MARQUEE_AR = ["تشغيل المحارق", "الصيانة الوقائية", "السلامة في المصانع", "إدارة النفايات",
    "إجراءات التشغيل القياسية", "سجلات التشغيل", "الاستشارات الهندسية", "مشاريع إنترنت الأشياء", "تشخيص الأعطال", "الالتزام البيئي"];
  var marqueeAr = MARQUEE_AR.concat(MARQUEE_AR).map(function (w) { return "<span>" + w + "</span><span>◆</span>"; }).join("");

  /* Page text in Arabic: [CSS selector, Arabic HTML]. English comes from the page itself. */
  var PAGE = [
    ['.nav__links a[href="#guides"]', "المنتجات"],
    ['.nav__links a[href="#why"]', "لماذا نحن"],
    ['.nav__links a[href="#author"]', "المؤلف"],
    ['.nav__links a[href="#faq"]', "الأسئلة الشائعة"],
    [".nav__cta", "تسوّق الآن"],
    [".hero .eyebrow", '<span class="dot"></span> أدلة ونماذج رقمية · تنزيل فوري'],
    [".hero__title", 'معرفة الخبراء،<br /><span class="text-crystal">صافية كالكريستال.</span>'],
    [".hero__lead", "أدلة ونماذج عملية واضحة أعدّها مهندس يعمل في الميدان، لتشغّل المعدات وتصونها وتصلح أعطالها بثقة. بلا حشو، فقط ما ينجح في الموقع."],
    [".hero__actions .btn--glow", 'تصفّح المنتجات <span aria-hidden="true">←</span>'],
    [".hero__actions [data-store-link]", "زيارة متجر Payhip"],
    [".hero__trust li:nth-child(1)", '<i class="ico ico--bolt"></i> تنزيل فوري'],
    [".hero__trust li:nth-child(2)", '<i class="ico ico--lock"></i> دفع آمن عبر Payhip'],
    [".hero__trust li:nth-child(3)", '<i class="ico ico--globe"></i> العربية والإنجليزية'],
    [".float-card--a .float-card__k", "الصيغة"],
    [".float-card--a .float-card__v", "PDF و Word و Excel"],
    [".float-card--b .float-card__k", "إعداد"],
    [".float-card--b .float-card__v", "مهندس ميداني"],
    [".marquee__track", marqueeAr],
    ["#guides .eyebrow", '<span class="dot"></span> المجموعة'],
    ["#guides h2", 'منتجات مبنية على <span class="text-crystal">خبرة ميدانية حقيقية</span>'],
    ["#guides .section__lead", "أضف عدة منتجات إلى السلة وادفع مرة واحدة. يتولى Payhip الدفع والتنزيل بأمان."],
    [".steps .step:nth-child(1) h3", "اختر منتجاتك"],
    [".steps .step:nth-child(1) p", "أضف منتجًا واحدًا أو أكثر إلى السلة."],
    [".steps .step:nth-child(3) h3", "ادفع بأمان"],
    [".steps .step:nth-child(3) p", "ادفع بالبطاقة أو PayPal عبر Payhip."],
    [".steps .step:nth-child(5) h3", "نزّل فورًا"],
    [".steps .step:nth-child(5) p", "تصلك ملفاتك بالبريد الإلكتروني وعلى الشاشة فورًا."],
    ["#why .eyebrow", '<span class="dot"></span> لماذا Azer Guides'],
    ["#why h2", 'وضوح يمكنك <span class="text-crystal">تطبيقه اليوم</span>'],
    [".feature:nth-child(1) h3", "مكتوب من الميدان"],
    [".feature:nth-child(1) p", "كل منتج نابع من سنوات من العمل في مصانع ومواقع حقيقية، لا من النظريات وحدها."],
    [".feature:nth-child(2) h3", "قوائم فحص جاهزة"],
    [".feature:nth-child(2) p", "إجراءات خطوة بخطوة وقوائم فحص يمكنك طباعتها وأخذها إلى الموقع مباشرة."],
    [".feature:nth-child(3) h3", "بالعربية والإنجليزية"],
    [".feature:nth-child(3) p", "منتجات رئيسية باللغتين، ليتعلم فريقك كله في الخليج من المادة نفسها."],
    [".feature:nth-child(4) h3", "فوري وعلى أي جهاز"],
    [".feature:nth-child(4) p", "نزّل الملفات بعد الشراء مباشرة واستخدمها على الهاتف أو الجهاز اللوحي أو الحاسوب."],
    ["#author .eyebrow", '<span class="dot"></span> تعرّف على المؤلف'],
    [".author__role", "مهندس ميكانيكي · مؤسس Azer Guides"],
    [".author__copy > p:nth-of-type(3)", "خريج هندسة ميكانيكية بخبرة تمتد منذ عام 2007، من صهر المعادن ومحطات الكهرباء العاملة بالفحم إلى أنظمة الحرق منذ عام 2010، واليوم الاستشارات الهندسية ومشاريع إنترنت الأشياء (IoT)."],
    [".author__copy > p:nth-of-type(4)", "تحوّل Azer Guides هذه الخبرة العملية إلى أدلة ونماذج قصيرة وعملية تساعد المشغّلين والفنيين والمهندسين على إنجاز العمل الصحيح من المرة الأولى."],
    [".stat:nth-child(1) span", "في المجال منذ"],
    [".stat:nth-child(2) span", "في أنظمة الحرق منذ"],
    [".stat:nth-child(3) span", "لغات المنتجات"],
    ["#faq .eyebrow", '<span class="dot"></span> أسئلة'],
    ["#faq h2", 'الأسئلة <span class="text-crystal">الشائعة</span>'],
    [".faq__item:nth-child(1) summary", "كيف أستلم المنتج؟"],
    [".faq__item:nth-child(1) p", "بعد الدفع مباشرة يعرض Payhip رابط التنزيل على الشاشة ويرسله إلى بريدك الإلكتروني، ويمكنك التنزيل مرة أخرى من تلك الرسالة في أي وقت."],
    [".faq__item:nth-child(2) summary", "ما طرق الدفع المتاحة؟"],
    [".faq__item:nth-child(2) p", "يتولى Payhip عملية الدفع، ويقبل بطاقات الائتمان والخصم الرئيسية وPayPal."],
    [".faq__item:nth-child(3) summary", "هل يمكنني شراء عدة منتجات معًا؟"],
    [".faq__item:nth-child(3) p", "نعم. اضغط «أضف إلى السلة» على كل منتج، ثم ادفع مرة واحدة من السلة."],
    [".faq__item:nth-child(4) summary", "ما صيغة الملفات؟"],
    [".faq__item:nth-child(4) p", "الكتب بصيغة PDF تفتح على أي هاتف أو جهاز لوحي أو حاسوب، والإجراءات بصيغة Word قابلة للتعديل، والسجلات بصيغة PDF للطباعة مع ملف Excel، والحاسبات بصيغة Excel، وحقيبة التدريب شرائح PowerPoint مع دليل مدرب بصيغة Word."],
    [".faq__item:nth-child(5) summary", "هل تقدّمون نسخًا لتدريب الشركات؟"],
    [".faq__item:nth-child(5) p", 'نعم، تواصل معنا للحصول على نسخ للفرق أو للاستخدام في التدريب. <span data-contact-line></span>'],
    [".cta h2", 'ابدأ العمل <span class="text-crystal">بالطريقة الصحيحة</span> اليوم.'],
    [".cta p", "اختر منتجًا، وادفع خلال ثوانٍ، واحصل عليه على جهازك في أقل من دقيقة."],
    [".cta .btn", 'تصفّح المنتجات <span aria-hidden="true">←</span>'],
    [".footer__links a:nth-child(1)", "المنتجات"],
    [".footer__links a:nth-child(2)", "لماذا نحن"],
    [".footer__links a:nth-child(3)", "المؤلف"],
    [".footer__links a:nth-child(4)", "الأسئلة الشائعة"],
    [".footer__links a:nth-child(5)", "متجر Payhip"],
    [".footer__links a:nth-child(6)", "تواصل معنا"],
    [".footer__note", '© <span id="year"></span> Azer Guides · azerguides.click · مدفوعات آمنة عبر Payhip'],
    [".cart__head .eyebrow", '<span class="dot"></span> سلتك'],
    ["#cart-title", "جاهز للدفع"]
  ];
  /* Labels read by screen readers: [selector, attribute, Arabic] */
  var ATTRS = [
    [".brand", "aria-label", "الصفحة الرئيسية لـ Azer Guides"],
    [".nav__burger", "aria-label", "فتح القائمة"],
    [".modal__close", "aria-label", "إغلاق"],
    [".nav__links", "aria-label", "القائمة الرئيسية"],
    [".marquee", "aria-label", "المواضيع"]
  ];

  var enHTML = null, enAttr = null, listeners = [];

  function t(key) {
    var d = UI[lang] || UI.en;
    return d[key] != null ? d[key] : (UI.en[key] != null ? UI.en[key] : key);
  }

  function applyPage() {
    if (!enHTML) { // remember the English page text the first time
      enHTML = PAGE.map(function (r) { return Array.prototype.map.call(document.querySelectorAll(r[0]), function (el) { return el.innerHTML; }); });
      enAttr = ATTRS.map(function (r) { return Array.prototype.map.call(document.querySelectorAll(r[0]), function (el) { return el.getAttribute(r[1]); }); });
    }
    PAGE.forEach(function (r, i) {
      Array.prototype.forEach.call(document.querySelectorAll(r[0]), function (el, j) {
        var html = lang === "ar" ? r[1] : enHTML[i][j];
        if (html != null && el.innerHTML !== html) el.innerHTML = html;
      });
    });
    ATTRS.forEach(function (r, i) {
      Array.prototype.forEach.call(document.querySelectorAll(r[0]), function (el, j) {
        var v = lang === "ar" ? r[2] : enAttr[i][j];
        if (v != null) el.setAttribute(r[1], v);
      });
    });
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-lang-toggle]").forEach(function (b) {
      b.textContent = t("langBtn"); b.setAttribute("lang", t("langBtnLang")); b.setAttribute("aria-label", t("langBtnLabel"));
    });
  }

  function set(l) {
    if (l !== "ar" && l !== "en") return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    try { // keep the address in step without reloading
      var u = new URL(location.href);
      if (l === "ar") u.searchParams.set("lang", "ar"); else u.searchParams.delete("lang");
      history.replaceState(null, "", u.toString());
    } catch (e) {}
    applyPage();
    listeners.forEach(function (f) { f(l); });
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-lang-toggle]")) set(lang === "ar" ? "en" : "ar");
  });

  return {
    get lang() { return lang; },
    t: t,
    set: set,
    apply: applyPage,
    onChange: function (f) { listeners.push(f); }
  };
})();
