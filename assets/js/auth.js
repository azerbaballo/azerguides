/* =========================================================
   AZER GUIDES — log in / sign up window, account menu, buy gating
   ========================================================= */
import {
  auth, db, ACTION_URL, isAdminUser,
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendPasswordResetEmail, sendEmailVerification, signOut, updateProfile,
  setPersistence, browserLocalPersistence, browserSessionPersistence,
  doc, setDoc, serverTimestamp
} from "./firebase-config.js";
import {
  T, esc, currentLang, countryOptions, countryName, EMAIL_RE, pwOK, pwScore, mobileOK, normMobile,
  zipOK, ageOK, errText, recordLogin
} from "./auth-common.js";

var state = { user: null, ready: false, view: "login", pending: null, busy: false };
var root, toastEl = document.getElementById("toast");

function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg; toastEl.classList.add("is-show");
  clearTimeout(toast._t); toast._t = setTimeout(function () { toastEl.classList.remove("is-show"); }, 3200);
}

/* ---------- nav button ---------- */
function navButton() {
  var slot = document.querySelector("[data-auth-slot]");
  if (!slot) return;
  var u = state.user;
  if (!u) {
    slot.innerHTML = '<button type="button" class="auth-nav-btn" data-auth-open="login" aria-label="' + esc(T("loginOrSignup")) + '">' +
      '<i class="ico ico--user"></i><span class="auth-nav-btn__txt">' + esc(T("loginOrSignup")) + "</span></button>";
    return;
  }
  var name = (u.displayName || u.email || "?").trim();
  var initials = name.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(function (s) { return s.charAt(0).toUpperCase(); }).join("") || "?";
  slot.innerHTML = '<div class="acct">' +
    '<button type="button" class="acct__btn" aria-haspopup="menu" aria-expanded="false" data-acct-toggle aria-label="' + esc(T("account")) + '">' +
      '<span class="acct__avatar">' + esc(initials) + "</span></button>" +
    '<div class="acct__menu glass" role="menu" hidden>' +
      '<p class="acct__who"><span>' + esc(T("signedInAs")) + '</span><b dir="ltr">' + esc(u.email) + "</b></p>" +
      '<a role="menuitem" href="account.html">' + esc(T("account")) + "</a>" +
      (isAdminUser(u) ? '<a role="menuitem" href="admin.html">' + esc(T("admin")) + "</a>" : "") +
      '<button type="button" role="menuitem" data-auth-logout>' + esc(T("logout")) + "</button>" +
    "</div></div>";
}

/* ---------- the window ---------- */
function field(id, label, input, opts) {
  opts = opts || {};
  return '<div class="af' + (opts.cls ? " " + opts.cls : "") + '"><label for="' + id + '">' + esc(label) +
    (opts.req ? ' <span class="af__req" aria-hidden="true">*</span>' : (opts.optional ? ' <span class="af__opt">(' + esc(T("optional")) + ")</span>" : "")) +
    "</label>" + input + (opts.hint ? '<small class="af__hint">' + esc(opts.hint) + "</small>" : "") +
    '<small class="af__err" id="' + id + '-err" aria-live="polite"></small></div>';
}
function pwInput(id, auto) {
  return '<div class="pw"><input id="' + id + '" name="' + id + '" type="password" autocomplete="' + auto + '" required maxlength="128" dir="ltr" />' +
    '<button type="button" class="pw__eye" data-pw-eye="' + id + '" aria-label="' + esc(T("showPw")) + '"><i class="ico ico--eye"></i></button></div>';
}

function viewLogin() {
  return '<div class="auth__head"><p class="eyebrow"><span class="dot"></span> Azer Guides</p><h2 id="auth-title">' + esc(T("welcomeBack")) + "</h2>" +
    '<p class="auth__sub">' + esc(state.pending ? T("loginNeeded") : T("welcomeSub")) + "</p></div>" +
    '<form class="auth__form" data-form="login" novalidate>' +
      field("li-email", T("email"), '<input id="li-email" name="email" type="email" autocomplete="username" required maxlength="254" dir="ltr" />', { req: true }) +
      field("li-pass", T("password"), pwInput("li-pass", "current-password"), { req: true }) +
      '<div class="auth__row"><label class="chk"><input type="checkbox" name="remember" checked /> <span>' + esc(T("remember")) + "</span></label>" +
      '<button type="button" class="linkbtn" data-auth-view="forgot">' + esc(T("forgot")) + "</button></div>" +
      '<p class="auth__msg" role="alert"></p>' +
      '<button class="btn btn--glow btn--full" type="submit">' + esc(T("login")) + "</button>" +
    "</form>" +
    '<p class="auth__switch">' + esc(T("noAccount")) + ' <button type="button" class="linkbtn" data-auth-view="signup">' + esc(T("createAccount")) + "</button></p>";
}

function viewSignup() {
  var g = '<div class="seg" role="radiogroup" aria-label="' + esc(T("gender")) + '">' +
    '<label><input type="radio" name="gender" value="male" required /> <span>' + esc(T("male")) + "</span></label>" +
    '<label><input type="radio" name="gender" value="female" /> <span>' + esc(T("female")) + "</span></label></div>";
  var maxDate = new Date(); maxDate.setFullYear(maxDate.getFullYear() - 16);
  return '<div class="auth__head"><p class="eyebrow"><span class="dot"></span> Azer Guides</p><h2 id="auth-title">' + esc(T("createTitle")) + "</h2>" +
    '<p class="auth__sub">' + esc(T("createSub")) + "</p></div>" +
    '<form class="auth__form auth__form--grid" data-form="signup" novalidate>' +
      field("su-first", T("firstName"), '<input id="su-first" name="firstName" autocomplete="given-name" required maxlength="60" />', { req: true }) +
      field("su-middle", T("middleName"), '<input id="su-middle" name="middleName" autocomplete="additional-name" maxlength="60" />', { optional: true }) +
      field("su-last", T("lastName"), '<input id="su-last" name="lastName" autocomplete="family-name" required maxlength="60" />', { req: true, cls: "af--wide" }) +
      field("su-email", T("email"), '<input id="su-email" name="email" type="email" autocomplete="email" required maxlength="254" dir="ltr" />', { req: true, cls: "af--wide" }) +
      field("su-pass", T("password"), pwInput("su-pass", "new-password") + '<div class="meter" aria-hidden="true"><span></span></div>', { req: true, hint: T("pwRules") }) +
      field("su-pass2", T("confirmPassword"), pwInput("su-pass2", "new-password"), { req: true }) +
      field("su-mobile", T("mobile"), '<input id="su-mobile" name="mobile" type="tel" autocomplete="tel" required maxlength="24" dir="ltr" placeholder="+966 5x xxx xxxx" />', { req: true, hint: T("mobileHint") }) +
      field("su-country", T("country"), '<select id="su-country" name="country" autocomplete="country" required>' + countryOptions("") + "</select>", { req: true }) +
      field("su-street", T("street"), '<input id="su-street" name="street" autocomplete="street-address" required maxlength="200" />', { req: true, cls: "af--wide" }) +
      field("su-zip", T("zip"), '<input id="su-zip" name="zip" autocomplete="postal-code" required maxlength="12" dir="ltr" />', { req: true }) +
      field("su-bday", T("birthday"), '<input id="su-bday" name="birthday" type="date" autocomplete="bday" required min="1900-01-01" max="' + maxDate.toISOString().slice(0, 10) + '" dir="ltr" />', { req: true }) +
      field("su-gender", T("gender"), g, { req: true, cls: "af--wide" }) +
      '<div class="af af--wide"><label class="chk"><input type="checkbox" name="consent" id="su-consent" /> <span>' + esc(T("consent")) +
        ' <a href="privacy.html" target="_blank" rel="noopener">' + esc(T("privacy")) + "</a>.</span></label>" +
        '<small class="af__err" id="su-consent-err" aria-live="polite"></small></div>' +
      '<p class="auth__msg af--wide" role="alert"></p>' +
      '<button class="btn btn--glow btn--full af--wide" type="submit">' + esc(T("createAccount")) + "</button>" +
    "</form>" +
    '<p class="auth__switch">' + esc(T("haveAccount")) + ' <button type="button" class="linkbtn" data-auth-view="login">' + esc(T("login")) + "</button></p>";
}

function viewForgot() {
  return '<div class="auth__head"><p class="eyebrow"><span class="dot"></span> Azer Guides</p><h2 id="auth-title">' + esc(T("forgotTitle")) + "</h2>" +
    '<p class="auth__sub">' + esc(T("forgotSub")) + "</p></div>" +
    '<form class="auth__form" data-form="forgot" novalidate>' +
      field("fp-email", T("email"), '<input id="fp-email" name="email" type="email" autocomplete="email" required maxlength="254" dir="ltr" />', { req: true }) +
      '<p class="auth__msg" role="alert"></p>' +
      '<button class="btn btn--glow btn--full" type="submit">' + esc(T("sendLink")) + "</button>" +
    "</form>" +
    '<p class="auth__switch"><button type="button" class="linkbtn" data-auth-view="login">' + esc(T("backToLogin")) + "</button></p>";
}

function render() {
  if (!root) return;
  var body = root.querySelector(".auth__body");
  body.innerHTML = state.view === "signup" ? viewSignup() : state.view === "forgot" ? viewForgot() : viewLogin();
  root.querySelector(".auth__panel").classList.toggle("auth__panel--wide", state.view === "signup");
  root.setAttribute("dir", currentLang() === "ar" ? "rtl" : "ltr");
  root.querySelector(".modal__close").setAttribute("aria-label", T("close"));
}

function build() {
  root = document.createElement("div");
  root.className = "modal auth"; root.id = "auth"; root.setAttribute("aria-hidden", "true");
  root.innerHTML = '<div class="modal__backdrop" data-auth-close></div>' +
    '<div class="modal__panel glass auth__panel" role="dialog" aria-modal="true" aria-labelledby="auth-title">' +
    '<div class="auth__glow" aria-hidden="true"></div>' +
    '<button class="modal__close" data-auth-close aria-label="Close">×</button><div class="auth__body"></div></div>';
  document.body.appendChild(root);
  render();
}

var lastFocus = null;
function open(view, action) {
  if (action) state.pending = action;
  state.view = view || "login";
  render();
  lastFocus = document.activeElement;
  root.classList.add("is-open"); root.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(function () { var f = root.querySelector(".auth__form input"); if (f) f.focus(); }, 60);
}
function close(keepPending) {
  if (!root) return;
  root.classList.remove("is-open"); root.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (!keepPending) state.pending = null;
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
function runPending() {
  var a = state.pending; state.pending = null;
  if (typeof a === "function") setTimeout(a, 250);
}

/* ---------- form helpers ---------- */
function setErr(form, id, key) {
  var el = form.querySelector("#" + id + "-err"); var inp = form.querySelector("#" + id);
  if (el) el.textContent = key ? T(key) : "";
  if (inp) inp.setAttribute("aria-invalid", key ? "true" : "false");
  return !key;
}
function setMsg(form, text, ok) {
  var m = form.querySelector(".auth__msg"); if (!m) return;
  m.textContent = text || ""; m.classList.toggle("is-ok", !!ok);
}
function setBusy(form, on) {
  state.busy = on;
  var b = form.querySelector('button[type="submit"]');
  if (b) { if (on) { b.dataset.label = b.textContent; b.textContent = T("working"); } else if (b.dataset.label) b.textContent = b.dataset.label; b.disabled = on; }
}

async function doLogin(form) {
  var email = form.email.value.trim().toLowerCase(), pass = form.querySelector("#li-pass").value;
  var ok = setErr(form, "li-email", !email ? "err_required" : !EMAIL_RE.test(email) ? "err_email" : "");
  ok = setErr(form, "li-pass", !pass ? "err_required" : "") && ok;
  if (!ok) return;
  setBusy(form, true); setMsg(form, "");
  try {
    await setPersistence(auth, form.remember.checked ? browserLocalPersistence : browserSessionPersistence);
    var cred = await signInWithEmailAndPassword(auth, email, pass);
    recordLogin(cred.user, "login");
    close(true); toast(T("loggedIn")); runPending();
  } catch (e) { setMsg(form, errText(e)); }
  setBusy(form, false);
}

async function doSignup(form) {
  var v = function (n) { return (form.elements[n] && form.elements[n].value || "").trim(); };
  var d = {
    firstName: v("firstName"), middleName: v("middleName"), lastName: v("lastName"), email: v("email").toLowerCase(),
    mobile: v("mobile"), countryCode: v("country"), street: v("street"), zip: v("zip"), birthday: v("birthday"),
    gender: (form.querySelector('input[name="gender"]:checked') || {}).value || ""
  };
  var p1 = form.querySelector("#su-pass").value, p2 = form.querySelector("#su-pass2").value;
  var ok = true;
  ok = setErr(form, "su-first", d.firstName ? "" : "err_required") && ok;
  ok = setErr(form, "su-last", d.lastName ? "" : "err_required") && ok;
  ok = setErr(form, "su-email", !d.email ? "err_required" : !EMAIL_RE.test(d.email) ? "err_email" : "") && ok;
  ok = setErr(form, "su-pass", !p1 ? "err_required" : !pwOK(p1) ? "err_pwRules" : "") && ok;
  ok = setErr(form, "su-pass2", !p2 ? "err_required" : p1 !== p2 ? "err_pwMatch" : "") && ok;
  ok = setErr(form, "su-mobile", !d.mobile ? "err_required" : !mobileOK(d.mobile) ? "err_mobile" : "") && ok;
  ok = setErr(form, "su-country", d.countryCode ? "" : "err_required") && ok;
  ok = setErr(form, "su-street", d.street.length >= 3 ? "" : "err_required") && ok;
  ok = setErr(form, "su-zip", !d.zip ? "err_required" : !zipOK(d.zip) ? "err_zip" : "") && ok;
  ok = setErr(form, "su-bday", !d.birthday ? "err_required" : ageOK(d.birthday)) && ok;
  ok = setErr(form, "su-gender", d.gender ? "" : "err_required") && ok;
  ok = setErr(form, "su-consent", form.querySelector("#su-consent").checked ? "" : "err_consent") && ok;
  if (!ok) { var bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return; }

  setBusy(form, true); setMsg(form, "");
  try {
    await setPersistence(auth, browserLocalPersistence);
    var cred = await createUserWithEmailAndPassword(auth, d.email, p1);
    var u = cred.user;
    var profile = {
      firstName: d.firstName, middleName: d.middleName, lastName: d.lastName, email: d.email,
      mobile: normMobile(d.mobile), country: countryName(d.countryCode, "en"), countryCode: d.countryCode,
      street: d.street, zip: d.zip.toUpperCase(), birthday: d.birthday, gender: d.gender, lang: currentLang(),
      createdAt: serverTimestamp(), updatedAt: serverTimestamp()
    };
    await setDoc(doc(db, "users", u.uid), profile);
    try { await updateProfile(u, { displayName: d.firstName + " " + d.lastName }); } catch (e) {}
    try { await sendEmailVerification(u, { url: ACTION_URL.replace("auth-action.html", "account.html") }); } catch (e) {}
    recordLogin(u, "signup");
    navButton();
    close(true); toast(T("accountCreated")); runPending();
  } catch (e) { setMsg(form, errText(e)); console.warn("[auth] sign-up", e && e.code); }
  setBusy(form, false);
}

async function doForgot(form) {
  var email = form.email.value.trim().toLowerCase();
  if (!setErr(form, "fp-email", !email ? "err_required" : !EMAIL_RE.test(email) ? "err_email" : "")) return;
  setBusy(form, true); setMsg(form, "");
  try {
    auth.languageCode = currentLang();
    await sendPasswordResetEmail(auth, email, { url: ACTION_URL, handleCodeInApp: true });
    setMsg(form, T("linkSent"), true);
  } catch (e) {
    if (/too-many-requests|network/.test((e && e.code) || "")) setMsg(form, errText(e));
    else setMsg(form, T("linkSent"), true); // same answer either way, so no one can test which emails exist
  }
  setBusy(form, false);
}

/* ---------- events ---------- */
document.addEventListener("click", function (e) {
  var t = e.target;
  var o = t.closest("[data-auth-open]"); if (o) { e.preventDefault(); open(o.getAttribute("data-auth-open")); return; }
  if (t.closest("[data-auth-close]")) { close(); return; }
  var vw = t.closest("[data-auth-view]"); if (vw) { state.view = vw.getAttribute("data-auth-view"); render(); var f = root.querySelector(".auth__form input"); if (f) f.focus(); return; }
  var eye = t.closest("[data-pw-eye]");
  if (eye) {
    var inp = document.getElementById(eye.getAttribute("data-pw-eye"));
    var show = inp.type === "password"; inp.type = show ? "text" : "password";
    eye.setAttribute("aria-label", show ? T("hidePw") : T("showPw")); eye.classList.toggle("is-on", show); return;
  }
  var tg = t.closest("[data-acct-toggle]");
  var menu = document.querySelector(".acct__menu");
  if (tg && menu) { var openNow = menu.hidden; menu.hidden = !openNow; tg.setAttribute("aria-expanded", String(openNow)); return; }
  if (menu && !menu.hidden && !t.closest(".acct")) { menu.hidden = true; var b = document.querySelector("[data-acct-toggle]"); if (b) b.setAttribute("aria-expanded", "false"); }
  if (t.closest("[data-auth-logout]")) { logout(); }
});
document.addEventListener("submit", function (e) {
  var f = e.target.closest && e.target.closest("[data-form]"); if (!f) return;
  e.preventDefault(); if (state.busy) return;
  var k = f.getAttribute("data-form");
  if (k === "login") doLogin(f); else if (k === "signup") doSignup(f); else if (k === "forgot") doForgot(f);
});
document.addEventListener("input", function (e) {
  if (e.target.id === "su-pass") {
    var s = pwScore(e.target.value), m = root.querySelector(".meter span");
    if (m) { m.style.width = (s * 25) + "%"; m.dataset.s = s; m.parentElement.setAttribute("data-label", s <= 1 ? T("pwWeak") : s <= 3 ? T("pwOk") : T("pwStrong")); }
  }
  if (e.target.getAttribute && e.target.getAttribute("aria-invalid") === "true") {
    e.target.setAttribute("aria-invalid", "false");
    var er = document.getElementById(e.target.id + "-err"); if (er) er.textContent = "";
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && root && root.classList.contains("is-open")) close();
});

async function logout() {
  var u = state.user;
  try { if (u) await recordLogin(u, "logout"); } catch (e) {}
  await signOut(auth);
  toast(T("loggedOut"));
}

/* ---------- start ---------- */
build();
onAuthStateChanged(auth, function (user) {
  state.user = user; state.ready = true;
  window.AZER_AUTH.user = user;
  navButton();
  document.documentElement.classList.toggle("is-authed", !!user);
  if (user && root.classList.contains("is-open") && state.pending && state.view !== "signup") { close(true); runPending(); }
});
if (window.AZER_I18N && window.AZER_I18N.onChange) window.AZER_I18N.onChange(function () { navButton(); render(); });

window.AZER_AUTH = {
  user: null,
  get ready() { return state.ready; },
  open: open,
  isAdmin: function () { return isAdminUser(state.user); }
};
/* a click that happened before this file loaded */
if (window.__authWanted) { var w = window.__authWanted; window.__authWanted = null; open("login", w); }
/* links like https://azerguides.click/?auth=login or ?auth=forgot */
try {
  var want = new URLSearchParams(location.search).get("auth");
  if (want === "login" || want === "signup" || want === "forgot") setTimeout(function () { if (!state.user || want === "forgot") open(want); }, 400);
} catch (e) {}
