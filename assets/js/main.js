/* =========================================================
   AZER GUIDES — interactions
   ========================================================= */
(function () {
  "use strict";
  var CFG = window.AZER_CONFIG || {};
  var PRODUCTS = window.AZER_PRODUCTS || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var I18N = window.AZER_I18N || { lang: "en", t: function (k) { return k; }, apply: function () {}, onChange: function () {} };
  function t(k) { return I18N.t(k); }
  function isFree(p) { return /^\$?0+(\.0+)?$/.test(String(p.price || "").trim()); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Seeded random for repeatable crystal covers ---------- */
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h += 0x6d2b79f5; var t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function facets(id, hue) {
    var r = seeded(id), pts = [], cols = 6, rows = 5, w = 400, h = 300, i, j;
    for (j = 0; j <= rows; j++) for (i = 0; i <= cols; i++) {
      var edgeX = i === 0 || i === cols, edgeY = j === 0 || j === rows;
      pts.push([ (i / cols) * w + (edgeX ? 0 : (r() - .5) * 50), (j / rows) * h + (edgeY ? 0 : (r() - .5) * 45) ]);
    }
    var polys = "";
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var a = pts[j * (cols + 1) + i], b = pts[j * (cols + 1) + i + 1], c = pts[(j + 1) * (cols + 1) + i], d = pts[(j + 1) * (cols + 1) + i + 1];
      [[a, b, d], [a, d, c]].forEach(function (t) {
        var l = 30 + r() * 45, o = (0.05 + r() * 0.28).toFixed(2), hh = hue + (r() - .5) * 50;
        polys += '<polygon points="' + t.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") +
          '" fill="hsla(' + hh.toFixed(0) + ',90%,' + l.toFixed(0) + '%,' + o + ')" stroke="rgba(220,235,255,.10)" stroke-width=".6"/>';
      });
    }
    return '<svg class="cover__facets" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + polys + "</svg>";
  }

  function coverHTML(p, extraClass) {
    var soon = !p.payhipKey;
    var badge = p.badge ? '<span class="cover__badge' + (soon ? " cover__badge--soon" : "") + '">' + esc(soon ? t("comingSoon") : p.badge) + "</span>" : "";
    var inner = p.image
      ? '<img class="cover__img" src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" />'
      : facets(p.id, p.hue || 210) +
        '<div class="cover__book"><span class="cover__brand">Azer Guides</span><span class="cover__title">' + esc(p.title) +
        '</span><span class="cover__lang">' + esc(p.language || "") + "</span></div>";
    return '<div class="cover ' + (extraClass || "") + '" style="--h:' + (p.hue || 210) + '">' + badge + inner + "</div>";
  }

  function buyButtons(p) {
    if (!p.payhipKey) {
      return '<span class="btn btn--ghost is-disabled" aria-disabled="true" style="grid-column:1/-1" data-t="comingSoon">' + esc(t("comingSoon")) + '</span>';
    }
    var k = esc(p.payhipKey), href = "https://payhip.com/b/" + k;
    return '<button type="button" class="btn btn--ghost" data-add-cart="' + esc(p.id) + '"><i class="ico ico--cart"></i> <span data-cart-label>' + esc(t("addCart")) + '</span></button>' +
           '<a href="' + href + '" class="btn btn--glow payhip-buy-button" data-theme="none" data-product="' + k + '" data-t="buyNow">' + esc(t("buyNow")) + '</a>';
  }

  /* ---------- Render products (all at once; language and filters only hide/show them) ---------- */
  function priceHTML(p) {
    if (isFree(p)) return '<span class="price" data-t="free">' + esc(t("free")) + "</span>";
    if (p.price) return '<span class="price">' + esc(p.price) + "</span>";
    return '<span class="price price--muted" data-t="seePrice">' + esc(t("seePrice")) + "</span>";
  }
  var grid = document.getElementById("product-grid");
  if (grid) {
    grid.innerHTML = PRODUCTS.map(function (p, idx) {
      var plang = p.lang === "ar" ? "ar" : "en";
      return '<article class="card glass reveal tilt" lang="' + plang + '" dir="' + (plang === "ar" ? "rtl" : "ltr") + '" data-lang="' + plang + '" data-cat="' + esc((p.category || []).join(" ")) + '" data-idx="' + idx + '">' +
        '<div class="card__spot"></div>' + coverHTML(p) +
        '<div class="card__body">' +
          '<div class="card__meta">' + [p.format, p.pages].filter(Boolean).map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</div>" +
          '<h3 class="card__title">' + esc(p.title) + "</h3>" +
          '<p class="card__sub">' + esc(p.subtitle) + "</p>" +
          '<p class="card__blurb">' + esc(p.blurb) + "</p>" +
          '<div class="card__foot">' +
            '<div class="card__price-row">' + priceHTML(p) + '<button class="linkbtn" data-quick="' + idx + '"><i class="ico ico--eye"></i> <span data-t="quickView">' + esc(t("quickView")) + '</span></button></div>' +
            '<div class="card__actions">' + buyButtons(p) + "</div>" +
          "</div>" +
        "</div></article>";
    }).join("");
  }

  /* ---------- Load Payhip after buttons exist ---------- */
  if (PRODUCTS.some(function (p) { return p.payhipKey; })) {
    var s = document.createElement("script");
    s.src = "https://payhip.com/payhip.js";
    s.async = true;
    document.body.appendChild(s);
  }

  /* ---------- Language + filters (hide/show so Payhip bindings stay intact) ---------- */
  var CATS = ["ebooks", "templates", "calculators", "greetings", "trading"];
  var filtersEl = document.getElementById("filters");
  var activeFilter = "all";
  function cardsInLang() {
    return Array.prototype.filter.call(document.querySelectorAll(".card"), function (c) { return c.getAttribute("data-lang") === I18N.lang; });
  }
  function hasCat(card, f) { return (" " + card.getAttribute("data-cat") + " ").indexOf(" " + f + " ") > -1; }
  function buildFilters() {
    if (!filtersEl) return;
    var mine = cardsInLang();
    var cats = CATS.filter(function (c) { return mine.some(function (card) { return hasCat(card, c); }); });
    var list = ["all"].concat(cats);
    filtersEl.setAttribute("aria-label", t("filterLabel"));
    filtersEl.hidden = cats.length < 2;
    filtersEl.innerHTML = list.map(function (c) {
      var on = c === activeFilter;
      return '<button class="chip' + (on ? " is-active" : "") + '" data-filter="' + c + '" role="tab" aria-selected="' + on + '">' + esc(t(c === "all" ? "all" : "cat_" + c)) + "</button>";
    }).join("");
  }
  function showCards() {
    document.querySelectorAll(".card").forEach(function (card) {
      var inLang = card.getAttribute("data-lang") === I18N.lang;
      var show = inLang && (activeFilter === "all" || hasCat(card, activeFilter));
      card.classList.toggle("is-hidden", !show);
      if (show) { card.classList.remove("is-in"); requestAnimationFrame(function () { card.classList.add("is-in"); }); }
    });
  }
  if (filtersEl) filtersEl.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip"); if (!chip) return;
    activeFilter = chip.getAttribute("data-filter");
    buildFilters(); showCards();
  });
  function translateBits() {
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
  }
  function applyLang() {
    I18N.apply();
    document.title = t("title");
    activeFilter = "all";
    buildFilters(); showCards(); translateBits();
    if (typeof renderCart === "function") renderCart();
    fillContactAndYear();
  }

  /* ---------- Buying needs an account: log in first, then carry on ---------- */
  var GATED = ".payhip-buy-button, [data-proxy], [data-add-cart], [data-cart-checkout]";
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(GATED); if (!b) return;
    var A = window.AZER_AUTH;
    if (A && A.user) return; // logged in: let the click through
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var again = function () { if (document.body.contains(b)) b.click(); };
    if (A && A.open) {
      if (cartModal && cartModal.classList.contains("is-open")) closeCart();
      if (modal.classList.contains("is-open")) closeModal();
      A.open("login", again);
    } else { window.__authWanted = again; }
  }, true);

  /* ---------- Quick view modal ---------- */
  var modal = document.getElementById("modal"), body = document.getElementById("modal-body"), lastFocus;
  function openModal(idx) {
    var p = PRODUCTS[idx]; if (!p) return;
    var plang = p.lang === "ar" ? "ar" : "en";
    var card = document.querySelector('.card[data-idx="' + idx + '"]');
    body.setAttribute("lang", plang); body.setAttribute("dir", plang === "ar" ? "rtl" : "ltr");
    body.innerHTML = coverHTML(p) +
      '<div class="modal__info">' +
        '<p class="eyebrow"><span class="dot"></span> ' + esc(p.format || t("digital")) + "</p>" +
        '<h3 id="modal-title">' + esc(p.title) + "</h3>" +
        '<p class="card__sub">' + esc(p.subtitle) + "</p>" +
        '<p class="card__blurb">' + esc(p.blurb) + "</p>" +
        '<ul class="checks">' + (p.features || []).map(function (f) { return '<li><i class="ico ico--check"></i><span>' + esc(f) + "</span></li>"; }).join("") + "</ul>" +
        priceHTML(p) +
        '<div class="card__actions">' + (p.payhipKey
          ? '<button type="button" class="btn btn--ghost" data-add-cart="' + esc(p.id) + '"><i class="ico ico--cart"></i> <span data-cart-label>' + esc(t("addCart")) + '</span></button><button class="btn btn--glow" data-proxy="buy">' + esc(t("buyNow")) + '</button>'
          : '<span class="btn btn--ghost is-disabled">' + esc(t("comingSoon")) + '</span>') +
        "</div></div>";
    // Buy now in the modal triggers the real Payhip button on the card
    body.querySelectorAll("[data-proxy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var target = card && card.querySelector(".payhip-buy-button");
        closeModal();
        if (target) setTimeout(function () { target.click(); }, 250);
      });
    });
    syncCartButtons();
    lastFocus = document.activeElement;
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close").focus();
  }
  function closeModal() {
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-quick]"); if (q) openModal(+q.getAttribute("data-quick"));
    if (e.target.closest("[data-close]")) closeModal();
    var add = e.target.closest("[data-add-cart]");
    if (add) addToCart(add.getAttribute("data-add-cart"));
    if (e.target.closest("[data-cart-open]")) openCart();
    if (e.target.closest("[data-cart-close]")) closeCart();
    var rm = e.target.closest("[data-cart-remove]");
    if (rm) removeFromCart(rm.getAttribute("data-cart-remove"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (cartModal && cartModal.classList.contains("is-open")) closeCart();
    else if (modal.classList.contains("is-open")) closeModal();
  });

  /* ---------- Cart (one copy of each guide, one Payhip checkout) ---------- */
  var CART_KEY = "azerguides_cart";
  var cartModal = document.getElementById("cart"), cartBody = document.getElementById("cart-body"), cartLastFocus;
  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id && PRODUCTS[i].payhipKey) return PRODUCTS[i];
    return null;
  }
  function readCart() {
    var ids = [];
    try { ids = JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch (err) { ids = []; }
    if (!Array.isArray(ids)) ids = [];
    // keep only real, buyable products, each once
    return ids.filter(function (id, i) { return productById(id) && ids.indexOf(id) === i; });
  }
  var cart = readCart();
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) {}
  }
  function priceNumber(p) {
    var n = parseFloat(String(p.price || "").replace(/[^0-9.]/g, ""));
    return isNaN(n) ? 0 : n;
  }
  function money(n) { return "$" + n.toFixed(2); }
  function checkoutUrl() {
    // Payhip direct checkout for several products: /buy?cart_links[]=KEY&cart_links[]=KEY
    return "https://payhip.com/buy?" + cart.map(function (id) {
      return "cart_links[]=" + encodeURIComponent(productById(id).payhipKey);
    }).join("&");
  }
  function addToCart(id) {
    var p = productById(id); if (!p) return;
    if (cart.indexOf(id) > -1) { toast(t("alreadyIn")); return; }
    cart.push(id); saveCart(); renderCart();
    toast(t("added"));
  }
  function removeFromCart(id) {
    cart = cart.filter(function (c) { return c !== id; });
    saveCart(); renderCart();
  }
  function syncCartButtons() {
    document.querySelectorAll("[data-add-cart]").forEach(function (b) {
      var inCart = cart.indexOf(b.getAttribute("data-add-cart")) > -1;
      b.classList.toggle("is-added", inCart);
      b.disabled = inCart;
      b.setAttribute("aria-pressed", inCart ? "true" : "false");
      var label = b.querySelector("[data-cart-label]");
      if (label) label.textContent = inCart ? t("inCart") : t("addCart");
    });
  }
  function renderCart() {
    var n = cart.length;
    document.querySelectorAll("[data-cart-count]").forEach(function (c) {
      c.textContent = n; c.hidden = n === 0;
    });
    document.querySelectorAll("[data-cart-open]").forEach(function (b) {
      b.setAttribute("aria-label", t("cartItems")(n));
      b.classList.toggle("has-items", n > 0);
    });
    document.title = (n ? "(" + n + ") " : "") + t("title");
    syncCartButtons();
    if (!cartBody) return;
    if (!n) {
      cartBody.innerHTML = '<p class="cart__empty">' + esc(t("cartEmpty")) + '</p>' +
        '<button type="button" class="btn btn--ghost btn--full" data-cart-close>' + esc(t("browse")) + '</button>';
      return;
    }
    var total = 0;
    var rows = cart.map(function (id) {
      var p = productById(id); total += priceNumber(p);
      return '<li class="cart__item" lang="' + (p.lang === "ar" ? "ar" : "en") + '">' +
        '<div class="cart__info"><span class="cart__title">' + esc(p.title) + '</span><span class="cart__lang">' + esc(p.badge || "") + " · " + esc(t("oneCopy")) + "</span></div>" +
        '<span class="cart__price">' + esc(isFree(p) ? t("free") : (p.price || "")) + "</span>" +
        '<button type="button" class="cart__remove" data-cart-remove="' + esc(p.id) + '" aria-label="' + esc(t("remove")) + " " + esc(p.title) + '">×</button>' +
        "</li>";
    }).join("");
    cartBody.innerHTML = '<ul class="cart__list">' + rows + "</ul>" +
      '<div class="cart__total"><span>' + esc(t("total")) + '</span><span class="price">' + money(total) + "</span></div>" +
      '<p class="cart__note">' + esc(t("cartNote")) + '</p>' +
      '<a class="btn btn--glow btn--full" href="' + esc(checkoutUrl()) + '" data-cart-checkout>' + esc(t("checkout")) + ' <span aria-hidden="true">' + t("arrow") + '</span></a>';
  }
  function openCart() {
    if (!cartModal) return;
    if (modal.classList.contains("is-open")) closeModal();
    renderCart();
    cartLastFocus = document.activeElement;
    cartModal.classList.add("is-open"); cartModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    cartModal.querySelector(".modal__close").focus();
  }
  function closeCart() {
    if (!cartModal) return;
    cartModal.classList.remove("is-open"); cartModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (cartLastFocus) cartLastFocus.focus();
  }
  // keep several open tabs in step
  window.addEventListener("storage", function (e) { if (e.key === CART_KEY) { cart = readCart(); renderCart(); } });
  renderCart();

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById("toast"), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("is-show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("is-show"); }, 2600);
  }

  /* ---------- Store link, contact, year ---------- */
  document.querySelectorAll("[data-store-link]").forEach(function (a) {
    a.href = CFG.storeUrl || "#guides";
    if (CFG.storeUrl) { a.target = "_blank"; a.rel = "noopener"; }
  });
  function fillContactAndYear() {
    if (CFG.contactEmail) {
      document.querySelectorAll("[data-contact-link]").forEach(function (a) { a.href = "mailto:" + CFG.contactEmail; a.hidden = false; });
      document.querySelectorAll("[data-contact-line]").forEach(function (s) { s.innerHTML = (I18N.lang === "ar" ? "راسلنا على " : "Email ") + '<a href="mailto:' + esc(CFG.contactEmail) + '">' + esc(CFG.contactEmail) + "</a>."; });
    }
    var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  }
  fillContactAndYear();

  /* ---------- Language: start in the saved language, and follow the switch ---------- */
  applyLang();
  I18N.onChange(function () { applyLang(); });

  /* ---------- Nav ---------- */
  var nav = document.querySelector(".nav"), burger = document.querySelector(".nav__burger");
  window.addEventListener("scroll", function () { nav.classList.toggle("is-scrolled", window.scrollY > 20); }, { passive: true });
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open"); burger.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav__links a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add("is-in"); }); }

  /* ---------- Tilt + spotlight ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = "perspective(900px) rotateX(" + ((.5 - y) * 7).toFixed(2) + "deg) rotateY(" + ((x - .5) * 9).toFixed(2) + "deg) translateY(-4px)";
        el.style.setProperty("--mx", (x * 100) + "%"); el.style.setProperty("--my", (y * 100) + "%");
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });

    var glow = document.querySelector(".cursor-glow"), prism = document.getElementById("prism");
    window.addEventListener("pointermove", function (e) {
      glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
      if (prism) {
        var dx = e.clientX / window.innerWidth - .5, dy = e.clientY / window.innerHeight - .5;
        prism.style.transform = "rotateY(" + (dx * 14).toFixed(2) + "deg) rotateX(" + (-dy * 10).toFixed(2) + "deg)";
      }
    }, { passive: true });
  } else {
    var g = document.querySelector(".cursor-glow"); if (g) g.style.display = "none";
  }

  /* ---------- Crystal field background ---------- */
  var cvs = document.getElementById("crystal-field");
  if (cvs && cvs.getContext) {
    var ctx = cvs.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, nodes = [], mouse = { x: -999, y: -999 };
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      cvs.width = W * dpr; cvs.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(90, (W * H) / 16000));
      nodes = [];
      for (var i = 0; i < count; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22, r: Math.random() * 1.6 + .4 });
    }
    window.addEventListener("resize", size); size();
    window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

    var LINK = 150;
    function frame() {
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, dx, dy, d;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        if (!reduceMotion) { a.x += a.vx; a.y += a.vy; }
        if (a.x < -20) a.x = W + 20; if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20; if (a.y > H + 20) a.y = -20;
      }
      // faint crystal triangles
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            var t = 1 - Math.sqrt(d) / LINK;
            var mx = (a.x + b.x) / 2 - mouse.x, my = (a.y + b.y) / 2 - mouse.y;
            var near = Math.max(0, 1 - Math.sqrt(mx * mx + my * my) / 260);
            ctx.strokeStyle = "rgba(" + (120 + near * 0) + "," + (165 + near * 60) + ",255," + (t * .16 + near * t * .45).toFixed(3) + ")";
            ctx.lineWidth = .7;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        ctx.fillStyle = "rgba(180,215,255,.55)";
        ctx.beginPath();
        // tiny diamond instead of a dot
        ctx.moveTo(a.x, a.y - a.r * 1.8); ctx.lineTo(a.x + a.r, a.y); ctx.lineTo(a.x, a.y + a.r * 1.8); ctx.lineTo(a.x - a.r, a.y); ctx.closePath();
        ctx.fill();
      }
      if (!reduceMotion) requestAnimationFrame(frame);
    }
    frame();
  }
})();
