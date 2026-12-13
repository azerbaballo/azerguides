/* =========================================================
   AZER GUIDES — interactions
   ========================================================= */
(function () {
  "use strict";
  var CFG = window.AZER_CONFIG || {};
  var PRODUCTS = window.AZER_PRODUCTS || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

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
    var badge = p.badge ? '<span class="cover__badge' + (soon ? " cover__badge--soon" : "") + '">' + esc(soon && p.badge !== "Coming soon" ? "Coming soon" : p.badge) + "</span>" : "";
    var inner = p.image
      ? '<img class="cover__img" src="' + esc(p.image) + '" alt="' + esc(p.title) + ' cover" loading="lazy" />'
      : facets(p.id, p.hue || 210) +
        '<div class="cover__book"><span class="cover__brand">Azer Guides</span><span class="cover__title">' + esc(p.title) +
        '</span><span class="cover__lang">' + esc(p.language || "") + "</span></div>";
    return '<div class="cover ' + (extraClass || "") + '" style="--h:' + (p.hue || 210) + '">' + badge + inner + "</div>";
  }

  function buyButtons(p) {
    if (!p.payhipKey) {
      return '<span class="btn btn--ghost is-disabled" aria-disabled="true" style="grid-column:1/-1">Coming soon to the store</span>';
    }
    var k = esc(p.payhipKey), href = "https://payhip.com/b/" + k;
    return '<a href="' + href + '" class="btn btn--ghost ' + esc(CFG.cartButtonClass || "payhip-add-to-cart-button") + '" data-theme="none" data-product="' + k + '" data-add-cart><i class="ico ico--cart"></i> Add to cart</a>' +
           '<a href="' + href + '" class="btn btn--glow payhip-buy-button" data-theme="none" data-product="' + k + '">Buy now</a>';
  }

  /* ---------- Render products ---------- */
  var grid = document.getElementById("product-grid");
  if (grid) {
    grid.innerHTML = PRODUCTS.map(function (p, idx) {
      var rtl = p.dir === "rtl";
      var price = p.price ? '<span class="price">' + esc(p.price) + "</span>" : '<span class="price price--muted">' + (p.payhipKey ? "See price at checkout" : "Launching soon") + "</span>";
      return '<article class="card glass reveal tilt" data-cat="' + esc((p.category || []).join(" ")) + '" data-idx="' + idx + '" style="transition-delay:' + (idx * 80) + 'ms">' +
        '<div class="card__spot"></div>' + coverHTML(p) +
        '<div class="card__body">' +
          '<div class="card__meta"><span class="tag">' + esc(p.format || "Digital") + '</span><span class="tag">' + esc(p.pages || "") + '</span><span class="tag' + (rtl ? " rtl" : "") + '">' + esc(p.language || "") + "</span></div>" +
          '<h3 class="card__title">' + esc(p.title) + "</h3>" +
          '<p class="card__sub"' + (rtl ? ' dir="rtl"' : "") + ">" + esc(p.subtitle) + "</p>" +
          '<p class="card__blurb">' + esc(p.blurb) + "</p>" +
          '<div class="card__foot">' +
            '<div class="card__price-row">' + price + '<button class="linkbtn" data-quick="' + idx + '"><i class="ico ico--eye"></i> Quick view</button></div>' +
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

  /* ---------- Filters (hide/show so Payhip bindings stay intact) ---------- */
  var chips = document.querySelectorAll(".chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
      chip.classList.add("is-active"); chip.setAttribute("aria-selected", "true");
      var f = chip.getAttribute("data-filter");
      document.querySelectorAll(".card").forEach(function (card) {
        var show = f === "all" || (" " + card.getAttribute("data-cat") + " ").indexOf(" " + f + " ") > -1;
        card.classList.toggle("is-hidden", !show);
        if (show) { card.classList.remove("is-in"); requestAnimationFrame(function () { card.classList.add("is-in"); }); }
      });
    });
  });

  /* ---------- Quick view modal ---------- */
  var modal = document.getElementById("modal"), body = document.getElementById("modal-body"), lastFocus;
  function openModal(idx) {
    var p = PRODUCTS[idx]; if (!p) return;
    var rtl = p.dir === "rtl";
    var card = document.querySelector('.card[data-idx="' + idx + '"]');
    body.innerHTML = coverHTML(p) +
      '<div class="modal__info">' +
        '<p class="eyebrow"><span class="dot"></span> ' + esc(p.format || "Digital guide") + "</p>" +
        '<h3 id="modal-title">' + esc(p.title) + "</h3>" +
        '<p class="card__sub"' + (rtl ? ' dir="rtl"' : "") + ">" + esc(p.subtitle) + "</p>" +
        '<p class="card__blurb">' + esc(p.blurb) + "</p>" +
        '<ul class="checks">' + (p.features || []).map(function (f) { return '<li><i class="ico ico--check"></i><span>' + esc(f) + "</span></li>"; }).join("") + "</ul>" +
        (p.price ? '<span class="price">' + esc(p.price) + "</span>" : "") +
        '<div class="card__actions">' + (p.payhipKey
          ? '<button class="btn btn--ghost" data-proxy="cart"><i class="ico ico--cart"></i> Add to cart</button><button class="btn btn--glow" data-proxy="buy">Buy now</button>'
          : '<span class="btn btn--ghost is-disabled">Coming soon</span>') +
        "</div></div>";
    // Modal buttons trigger the real Payhip buttons on the card
    body.querySelectorAll("[data-proxy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var target = card && card.querySelector(b.getAttribute("data-proxy") === "buy" ? ".payhip-buy-button" : "[data-add-cart]");
        closeModal();
        if (target) setTimeout(function () { target.click(); }, 250);
      });
    });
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
    if (e.target.closest("[data-add-cart]")) toast("Added to cart — keep browsing or check out anytime.");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });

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
  if (CFG.contactEmail) {
    document.querySelectorAll("[data-contact-link]").forEach(function (a) { a.href = "mailto:" + CFG.contactEmail; a.hidden = false; });
    document.querySelectorAll("[data-contact-line]").forEach(function (s) { s.innerHTML = 'Email <a href="mailto:' + esc(CFG.contactEmail) + '">' + esc(CFG.contactEmail) + "</a>."; });
  }
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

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
