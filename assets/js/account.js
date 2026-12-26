/* =========================================================
   AZER GUIDES — My account
   ========================================================= */
import {
  auth, db, ACTION_URL, isAdminUser, onAuthStateChanged, sendPasswordResetEmail, sendEmailVerification, signOut,
  doc, getDoc, updateDoc, collection, getDocs, query, where, limit, serverTimestamp
} from "./firebase-config.js";
import {
  T as T0, esc, currentLang, countryOptions, countryName, mobileOK, normMobile, zipOK, fmtDate, deviceName, recordLogin
} from "./auth-common.js";

const PX = {
  en: { title: "My account", hello: "Hello", sub: "Your profile, security and sign-in history.", profile: "Profile", edit: "Edit details", save: "Save changes", cancel: "Cancel",
    saved: "Your details were saved.", security: "Security", emailStatus: "Email", verified: "Verified", notVerified: "Not verified yet",
    changePw: "Change password", changePwSub: "We'll email you a secure link. It opens a page where you choose a new password.",
    pwLinkSent: "Password link sent to your email. Check your inbox and spam folder.",
    history: "Sign-in history", historySub: "Recent sign-ins to your account, with approximate location. If you see one that wasn't you, change your password now.",
    none: "No sign-ins recorded yet.", ev_login: "Logged in", ev_signup: "Account created", ev_logout: "Logged out",
    member: "Member since", lastLogin: "Last sign-in", gate: "Please log in to see your account.", goLogin: "Log in or sign up",
    name: "Name", noProfile: "We couldn't find your profile details.", loading: "Loading your account…", shop: "Shop", back: "Back to the store",
    adminLink: "Open admin dashboard" },
  ar: { title: "حسابي", hello: "مرحبًا", sub: "ملفك الشخصي والأمان وسجل تسجيلات الدخول.", profile: "الملف الشخصي", edit: "تعديل البيانات", save: "حفظ التغييرات", cancel: "إلغاء",
    saved: "تم حفظ بياناتك.", security: "الأمان", emailStatus: "البريد الإلكتروني", verified: "مؤكَّد", notVerified: "غير مؤكَّد بعد",
    changePw: "تغيير كلمة المرور", changePwSub: "سنرسل لك رابطًا آمنًا بالبريد الإلكتروني يفتح صفحة لاختيار كلمة مرور جديدة.",
    pwLinkSent: "تم إرسال رابط كلمة المرور إلى بريدك. تحقق من البريد الوارد والرسائل غير المرغوب فيها.",
    history: "سجل تسجيلات الدخول", historySub: "آخر عمليات الدخول إلى حسابك مع الموقع التقريبي. إذا رأيت عملية لم تقم بها، فغيّر كلمة المرور فورًا.",
    none: "لا توجد تسجيلات دخول بعد.", ev_login: "تسجيل دخول", ev_signup: "إنشاء الحساب", ev_logout: "تسجيل خروج",
    member: "عضو منذ", lastLogin: "آخر تسجيل دخول", gate: "يرجى تسجيل الدخول لعرض حسابك.", goLogin: "الدخول أو التسجيل",
    name: "الاسم", noProfile: "تعذّر العثور على بيانات ملفك الشخصي.", loading: "جارٍ تحميل حسابك…", shop: "المتجر", back: "العودة إلى المتجر",
    adminLink: "فتح لوحة الإدارة" }
};
function T(k) { var l = currentLang(); return (PX[l] && PX[l][k]) || (PX.en[k]) || T0(k); }

var app = document.getElementById("app"), toastEl = document.getElementById("toast");
var user = null, profile = null, logs = [], editing = false;
function toast(m) { toastEl.textContent = m; toastEl.classList.add("is-show"); clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove("is-show"); }, 3200); }
function bits() { document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = T(e.getAttribute("data-t")); }); document.title = T("title") + " — Azer Guides"; }

function gate() {
  app.innerHTML = '<div class="panel glass gate"><span class="big-ok big-err"><i class="ico ico--user"></i></span><h1>' + esc(T("title")) + "</h1>" +
    '<p class="muted">' + esc(T("gate")) + '</p><a class="btn btn--glow" href="index.html?auth=login">' + esc(T("goLogin")) + "</a></div>";
}

function kv(label, val, dir) { return "<dt>" + esc(label) + "</dt><dd" + (dir ? ' dir="' + dir + '"' : "") + ">" + (val ? esc(val) : "—") + "</dd>"; }

function profileView() {
  var p = profile || {};
  var lang = currentLang();
  var name = [p.firstName, p.middleName, p.lastName].filter(Boolean).join(" ");
  return '<dl class="kv">' + kv(T("name"), name) + kv(T("email"), user.email, "ltr") + kv(T("mobile"), p.mobile, "ltr") +
    kv(T("country"), p.countryCode ? countryName(p.countryCode, lang) : p.country) + kv(T("street"), p.street) + kv(T("zip"), p.zip, "ltr") +
    kv(T("birthday"), p.birthday, "ltr") + kv(T("gender"), p.gender ? T(p.gender) : "") + kv(T("member"), fmtDate(p.createdAt)) + "</dl>" +
    '<div class="actions"><button type="button" class="btn btn--ghost btn--sm" data-act="edit">' + esc(T("edit")) + "</button></div>";
}
function inp(id, label, val, extra, cls) {
  return '<div class="af' + (cls ? " " + cls : "") + '"><label for="' + id + '">' + esc(label) + "</label>" + '<input id="' + id + '" value="' + esc(val || "") + '" ' + (extra || "") + " />" +
    '<small class="af__err" id="' + id + '-err"></small></div>';
}
function profileEdit() {
  var p = profile || {};
  return '<form class="auth__form auth__form--grid" data-form="profile" novalidate>' +
    inp("pf-first", T("firstName") + " *", p.firstName, 'maxlength="60" required') +
    inp("pf-middle", T("middleName") + " (" + T("optional") + ")", p.middleName, 'maxlength="60"') +
    inp("pf-last", T("lastName") + " *", p.lastName, 'maxlength="60" required', "af--wide") +
    inp("pf-mobile", T("mobile") + " *", p.mobile, 'type="tel" maxlength="24" dir="ltr" required') +
    '<div class="af"><label for="pf-country">' + esc(T("country")) + ' *</label><select id="pf-country">' + countryOptions(p.countryCode || "") + '</select><small class="af__err" id="pf-country-err"></small></div>' +
    '<div class="af af--wide"><label for="pf-street">' + esc(T("street")) + ' *</label><input id="pf-street" value="' + esc(p.street || "") + '" maxlength="200" /><small class="af__err" id="pf-street-err"></small></div>' +
    inp("pf-zip", T("zip") + " *", p.zip, 'maxlength="12" dir="ltr"') +
    '<div class="af"><label>' + esc(T("birthday")) + '</label><input value="' + esc(p.birthday || "") + '" disabled dir="ltr" /></div>' +
    '<p class="auth__msg af--wide" role="alert"></p>' +
    '<div class="actions af--wide"><button class="btn btn--glow btn--sm" type="submit">' + esc(T("save")) + '</button><button class="btn btn--ghost btn--sm" type="button" data-act="cancel">' + esc(T("cancel")) + "</button></div></form>";
}

function historyHTML() {
  if (!logs.length) return '<p class="muted">' + esc(T("none")) + "</p>";
  return '<ul class="logs">' + logs.slice(0, 25).map(function (l) {
    var place = [l.city, l.country].filter(Boolean).join(", ");
    return '<li><i class="ico ico--pin"></i><div><b>' + esc(place || "Unknown") + '</b><small dir="ltr">' + esc(l.ip || "") + " · " + esc(deviceName(l.userAgent)) + "</small><small>" + esc(fmtDate(l.at)) + "</small></div>" +
      '<span class="pill pill--' + esc(l.event) + '">' + esc(T("ev_" + l.event)) + "</span></li>";
  }).join("") + "</ul>";
}

function render() {
  bits();
  if (!user) return gate();
  var p = profile || {};
  var verified = user.emailVerified;
  app.innerHTML =
    '<div class="page__head"><a class="backlink" href="index.html">← ' + esc(T("back")) + '</a><p class="eyebrow"><span class="dot"></span> ' + esc(T("title")) + "</p>" +
    "<h1>" + esc(T("hello")) + ", " + esc(p.firstName || (user.displayName || "").split(" ")[0] || "") + "</h1><p>" + esc(T("sub")) + "</p></div>" +
    (verified ? "" : '<div class="banner"><span>' + esc(T("verifyBanner")) + '</span><button type="button" class="btn btn--ghost btn--sm" data-act="verify">' + esc(T("resendVerify")) + "</button></div>") +
    (isAdminUser(user) ? '<div class="banner banner--ok"><span class="pill pill--admin">Admin</span><a class="btn btn--ghost btn--sm" href="admin.html">' + esc(T("adminLink")) + "</a></div>" : "") +
    '<div class="cols"><section class="panel glass"><h2><i class="ico ico--user"></i> ' + esc(T("profile")) + "</h2>" +
      (profile ? (editing ? profileEdit() : profileView()) : '<p class="muted">' + esc(T("noProfile")) + "</p>") + "</section>" +
    '<div><section class="panel glass"><h2><i class="ico ico--shield"></i> ' + esc(T("security")) + "</h2>" +
      '<dl class="kv">' + kv(T("emailStatus"), verified ? T("verified") : T("notVerified")) + kv(T("lastLogin"), p.lastLoginAt ? fmtDate(p.lastLoginAt) + (p.lastLoginCountry ? " · " + p.lastLoginCountry : "") : "") + "</dl>" +
      '<p class="muted" style="margin-top:14px">' + esc(T("changePwSub")) + "</p>" +
      '<div class="actions"><button type="button" class="btn btn--glow btn--sm" data-act="pw">' + esc(T("changePw")) + '</button><button type="button" class="btn btn--ghost btn--sm" data-act="logout">' + esc(T("logout")) + "</button></div></section>" +
    '<section class="panel glass"><h2><i class="ico ico--pin"></i> ' + esc(T("history")) + '</h2><p class="muted" style="margin-bottom:14px">' + esc(T("historySub")) + "</p>" + historyHTML() + "</section></div></div>";
}

async function load() {
  try { var s = await getDoc(doc(db, "users", user.uid)); profile = s.exists() ? s.data() : null; } catch (e) { profile = null; }
  try {
    var q = await getDocs(query(collection(db, "logins"), where("uid", "==", user.uid), limit(60)));
    logs = q.docs.map(function (d) { return d.data(); }).sort(function (a, b) { return ((b.at && b.at.seconds) || 0) - ((a.at && a.at.seconds) || 0); });
  } catch (e) { logs = []; }
  render();
}

app.addEventListener("click", async function (e) {
  var b = e.target.closest("[data-act]"); if (!b) return;
  var a = b.getAttribute("data-act");
  if (a === "edit") { editing = true; render(); }
  else if (a === "cancel") { editing = false; render(); }
  else if (a === "verify") { try { await sendEmailVerification(user, { url: ACTION_URL.replace("auth-action.html", "account.html") }); toast(T("verifySent")); } catch (er) { toast(T("err_many")); } }
  else if (a === "pw") {
    b.disabled = true;
    try { auth.languageCode = currentLang(); await sendPasswordResetEmail(auth, user.email, { url: ACTION_URL, handleCodeInApp: true }); toast(T("pwLinkSent")); }
    catch (er) { toast(T("err_many")); }
    setTimeout(function () { b.disabled = false; }, 30000);
  }
  else if (a === "logout") { try { await recordLogin(user, "logout"); } catch (er) {} await signOut(auth); location.href = "index.html"; }
});
app.addEventListener("submit", async function (e) {
  if (!e.target.matches('[data-form="profile"]')) return;
  e.preventDefault();
  var f = e.target, g = function (id) { return (f.querySelector("#" + id).value || "").trim(); };
  var d = { firstName: g("pf-first"), middleName: g("pf-middle"), lastName: g("pf-last"), mobile: g("pf-mobile"), countryCode: g("pf-country"), street: g("pf-street"), zip: g("pf-zip") };
  var errs = { "pf-first": !d.firstName ? "err_required" : "", "pf-last": !d.lastName ? "err_required" : "",
    "pf-mobile": !mobileOK(d.mobile) ? "err_mobile" : "", "pf-country": !d.countryCode ? "err_required" : "",
    "pf-street": d.street.length < 3 ? "err_required" : "", "pf-zip": !zipOK(d.zip) ? "err_zip" : "" };
  var ok = true;
  Object.keys(errs).forEach(function (k) { var el = f.querySelector("#" + k + "-err"); if (el) el.textContent = errs[k] ? T(errs[k]) : ""; if (errs[k]) ok = false; });
  if (!ok) return;
  try {
    await updateDoc(doc(db, "users", user.uid), { firstName: d.firstName, middleName: d.middleName, lastName: d.lastName, mobile: normMobile(d.mobile),
      countryCode: d.countryCode, country: countryName(d.countryCode, "en"), street: d.street, zip: d.zip.toUpperCase(), updatedAt: serverTimestamp() });
    editing = false; toast(T("saved")); load();
  } catch (er) { f.querySelector(".auth__msg").textContent = T("err_generic"); }
});

if (window.AZER_I18N) { window.AZER_I18N.apply(); window.AZER_I18N.onChange(render); }
bits();
onAuthStateChanged(auth, function (u) { user = u; if (!u) { profile = null; logs = []; render(); } else load(); });
