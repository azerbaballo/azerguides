/* =========================================================
   AZER GUIDES — shared account helpers (EN / AR)
   ========================================================= */
import {
  auth, db, MAILER_URL, ACTION_URL, firebaseConfig,
  addDoc, collection, doc, updateDoc, serverTimestamp, sendEmailVerification, sendPasswordResetEmail
} from "./firebase-config.js";

/* ---------- language ---------- */
export function currentLang() {
  if (window.AZER_I18N && window.AZER_I18N.lang) return window.AZER_I18N.lang;
  try {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ar" || q === "en") return q;
    var s = localStorage.getItem("azerguides_lang");
    if (s === "ar" || s === "en") return s;
  } catch (e) {}
  return "en";
}

export const TXT = {
  en: {
    login: "Log in", signup: "Sign up", loginOrSignup: "Log in / Sign up", account: "My account", admin: "Admin dashboard", logout: "Log out",
    welcomeBack: "Welcome back", welcomeSub: "Log in to buy guides and add them to your cart.",
    createTitle: "Create your account", createSub: "It takes a minute. Fields marked * are required.",
    loginNeeded: "Please log in or create an account to buy or add to cart.",
    email: "Email address", password: "Password", confirmPassword: "Confirm password",
    forgot: "Forgot password?", remember: "Keep me logged in on this device",
    noAccount: "New to Azer Guides?", haveAccount: "Already have an account?",
    createAccount: "Create an account", backToLogin: "Back to log in",
    firstName: "First name", middleName: "Middle name", lastName: "Last name", optional: "optional",
    mobile: "Mobile number", mobileHint: "Include country code, e.g. +966 5x xxx xxxx",
    country: "Country", chooseCountry: "Choose your country", street: "Street address", zip: "ZIP / postal code",
    birthday: "Date of birth", gender: "Gender", male: "Male", female: "Female",
    consent: "I agree that Azer Guides stores these details to run my account, as described in the",
    privacy: "privacy notice",
    pwRules: "At least 8 characters, with an upper-case letter, a lower-case letter and a number.",
    pwWeak: "Weak", pwOk: "Good", pwStrong: "Strong",
    forgotTitle: "Reset your password", forgotSub: "Enter the email you signed up with. If it's registered, we'll email you a link to set a new password.",
    sendLink: "Send reset link", linkSent: "If that email is registered, a reset link is on its way. Check your inbox and spam folder. The link opens a page where you choose a new password.",
    working: "Please wait…", showPw: "Show password", hidePw: "Hide password", close: "Close",
    signedInAs: "Signed in as", verifyBanner: "Please verify your email. We sent you a link when you signed up.",
    resendVerify: "Resend verification email", verifySent: "Verification email sent.",
    loggedIn: "You're logged in. Welcome!", accountCreated: "Account created. Check your email to verify your address.",
    loggedOut: "You've been logged out.",
    err_required: "Please fill in this field.", err_email: "Please enter a valid email address.",
    err_pwRules: "Password needs 8+ characters, an upper-case letter, a lower-case letter and a number.",
    err_pwMatch: "Passwords don't match.", err_mobile: "Enter a valid mobile number with country code (e.g. +966...).",
    err_zip: "Enter a valid ZIP / postal code.", err_age: "You must be at least 16 years old.",
    err_birthday: "Enter a valid date of birth.", err_consent: "Please accept to continue.",
    err_login: "Email or password is incorrect.", err_exists: "An account with this email already exists. Try logging in.",
    err_many: "Too many attempts. Please wait a few minutes and try again.", err_network: "Network problem. Check your connection and try again.",
    err_generic: "Something went wrong. Please try again.", err_weakServer: "That password doesn't meet the rules. Use 8+ characters with upper-case, lower-case and a number."
  },
  ar: {
    login: "تسجيل الدخول", signup: "إنشاء حساب", loginOrSignup: "الدخول / التسجيل", account: "حسابي", admin: "لوحة الإدارة", logout: "تسجيل الخروج",
    welcomeBack: "مرحبًا بعودتك", welcomeSub: "سجّل الدخول لشراء المنتجات وإضافتها إلى السلة.",
    createTitle: "أنشئ حسابك", createSub: "يستغرق دقيقة واحدة. الحقول المعلّمة بـ * مطلوبة.",
    loginNeeded: "يرجى تسجيل الدخول أو إنشاء حساب للشراء أو الإضافة إلى السلة.",
    email: "البريد الإلكتروني", password: "كلمة المرور", confirmPassword: "تأكيد كلمة المرور",
    forgot: "نسيت كلمة المرور؟", remember: "إبقائي مسجّلًا على هذا الجهاز",
    noAccount: "جديد في Azer Guides؟", haveAccount: "لديك حساب بالفعل؟",
    createAccount: "إنشاء حساب", backToLogin: "العودة لتسجيل الدخول",
    firstName: "الاسم الأول", middleName: "الاسم الأوسط", lastName: "اسم العائلة", optional: "اختياري",
    mobile: "رقم الجوال", mobileHint: "مع رمز الدولة، مثل ‎+966 5x xxx xxxx",
    country: "الدولة", chooseCountry: "اختر دولتك", street: "عنوان الشارع", zip: "الرمز البريدي",
    birthday: "تاريخ الميلاد", gender: "الجنس", male: "ذكر", female: "أنثى",
    consent: "أوافق على أن تحفظ Azer Guides هذه البيانات لإدارة حسابي كما هو موضح في",
    privacy: "إشعار الخصوصية",
    pwRules: "8 أحرف على الأقل، تتضمن حرفًا كبيرًا وحرفًا صغيرًا ورقمًا.",
    pwWeak: "ضعيفة", pwOk: "جيدة", pwStrong: "قوية",
    forgotTitle: "إعادة تعيين كلمة المرور", forgotSub: "أدخل البريد الذي سجّلت به. إذا كان مسجّلًا، سنرسل لك رابطًا لتعيين كلمة مرور جديدة.",
    sendLink: "إرسال رابط إعادة التعيين", linkSent: "إذا كان هذا البريد مسجّلًا، فرابط إعادة التعيين في طريقه إليك. تحقق من البريد الوارد ومجلد الرسائل غير المرغوب فيها. يفتح الرابط صفحة لاختيار كلمة مرور جديدة.",
    working: "يرجى الانتظار…", showPw: "إظهار كلمة المرور", hidePw: "إخفاء كلمة المرور", close: "إغلاق",
    signedInAs: "مسجّل باسم", verifyBanner: "يرجى تأكيد بريدك الإلكتروني. أرسلنا لك رابطًا عند التسجيل.",
    resendVerify: "إعادة إرسال رسالة التأكيد", verifySent: "تم إرسال رسالة التأكيد.",
    loggedIn: "تم تسجيل الدخول. أهلًا بك!", accountCreated: "تم إنشاء الحساب. تحقق من بريدك لتأكيد عنوانك.",
    loggedOut: "تم تسجيل الخروج.",
    err_required: "يرجى تعبئة هذا الحقل.", err_email: "يرجى إدخال بريد إلكتروني صحيح.",
    err_pwRules: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل وتتضمن حرفًا كبيرًا وحرفًا صغيرًا ورقمًا.",
    err_pwMatch: "كلمتا المرور غير متطابقتين.", err_mobile: "أدخل رقم جوال صحيحًا مع رمز الدولة (مثل ‎+966...).",
    err_zip: "أدخل رمزًا بريديًا صحيحًا.", err_age: "يجب ألا يقل عمرك عن 16 عامًا.",
    err_birthday: "أدخل تاريخ ميلاد صحيحًا.", err_consent: "يرجى الموافقة للمتابعة.",
    err_login: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", err_exists: "يوجد حساب بهذا البريد بالفعل. جرّب تسجيل الدخول.",
    err_many: "محاولات كثيرة. يرجى الانتظار بضع دقائق ثم المحاولة مرة أخرى.", err_network: "مشكلة في الاتصال. تحقق من الإنترنت وحاول مجددًا.",
    err_generic: "حدث خطأ ما. يرجى المحاولة مرة أخرى.", err_weakServer: "كلمة المرور لا تستوفي الشروط. استخدم 8 أحرف أو أكثر مع حرف كبير وحرف صغير ورقم."
  }
};
export function T(key) { var l = currentLang(); return (TXT[l] && TXT[l][key]) || TXT.en[key] || key; }

export function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* ---------- countries (names come from the browser, in English or Arabic) ---------- */
const CODES = "AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW".split(" ");
export function countryName(code, lang) {
  try { return new Intl.DisplayNames([lang || currentLang()], { type: "region" }).of(code) || code; } catch (e) { return code; }
}
export function countryOptions(selected) {
  var lang = currentLang();
  var list = CODES.map(function (c) { return { c: c, n: countryName(c, lang) }; });
  list.sort(function (a, b) { return a.n.localeCompare(b.n, lang); });
  var top = ["SA", "AE", "QA", "KW", "BH", "OM", "PH"]; // common for this store
  var head = top.map(function (c) { return { c: c, n: countryName(c, lang) }; });
  function opt(o) { return '<option value="' + o.c + '"' + (o.c === selected ? " selected" : "") + ">" + esc(o.n) + "</option>"; }
  return '<option value="">' + esc(T("chooseCountry")) + "</option>" + head.map(opt).join("") + '<option disabled>──────────</option>' + list.map(opt).join("");
}

/* ---------- validation ---------- */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function pwOK(p) { return typeof p === "string" && p.length >= 8 && p.length <= 128 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p); }
export function pwScore(p) {
  var s = 0; if (!p) return 0;
  if (p.length >= 8) s++; if (p.length >= 12) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++; if (/[0-9]/.test(p)) s++; if (/[^A-Za-z0-9]/.test(p)) s++;
  return Math.min(4, s);
}
export function mobileOK(m) { var d = String(m || "").replace(/[\s\-().]/g, ""); return /^\+?[0-9]{7,15}$/.test(d); }
export function normMobile(m) { var d = String(m || "").replace(/[\s\-().]/g, ""); return d.charAt(0) === "+" ? d : "+" + d.replace(/^00/, ""); }
export function zipOK(z) { return /^[A-Za-z0-9][A-Za-z0-9 \-]{1,10}$/.test(String(z || "").trim()); }
export function ageOK(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return "err_birthday";
  var b = new Date(iso + "T00:00:00"), now = new Date();
  if (isNaN(b) || b > now || b.getFullYear() < 1900) return "err_birthday";
  var a = now.getFullYear() - b.getFullYear(); var m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) a--;
  return a >= 16 ? "" : "err_age";
}

export function errText(e) {
  var c = (e && e.code) || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-email|invalid-login/.test(c)) return T("err_login");
  if (/email-already-in-use/.test(c)) return T("err_exists");
  if (/too-many-requests/.test(c)) return T("err_many");
  if (/network-request-failed/.test(c)) return T("err_network");
  if (/password-does-not-meet-requirements|weak-password/.test(c)) return T("err_weakServer");
  return T("err_generic");
}

/* ---------- where the visitor is (approximate, from their public IP) ---------- */
export async function lookupIP() {
  var tries = [
    ["https://ipapi.co/json/", function (j) { return { ip: j.ip, country: j.country_name, countryCode: j.country_code, city: j.city, region: j.region }; }],
    ["https://ipwho.is/", function (j) { return j.success === false ? null : { ip: j.ip, country: j.country, countryCode: j.country_code, city: j.city, region: j.region }; }],
    ["https://api.country.is/", function (j) { return { ip: j.ip, country: countryName(j.country, "en"), countryCode: j.country, city: "", region: "" }; }]
  ];
  for (var i = 0; i < tries.length; i++) {
    try {
      var ctrl = new AbortController(); var tmr = setTimeout(function () { ctrl.abort(); }, 4000);
      var r = await fetch(tries[i][0], { signal: ctrl.signal, cache: "no-store" }); clearTimeout(tmr);
      if (!r.ok) continue;
      var v = tries[i][1](await r.json());
      if (v && v.ip) {
        return { ip: String(v.ip).slice(0, 45), country: String(v.country || "Unknown").slice(0, 60),
          countryCode: String(v.countryCode || "").slice(0, 2).toUpperCase(), city: String(v.city || "").slice(0, 60), region: String(v.region || "").slice(0, 60) };
      }
    } catch (e) {}
  }
  return { ip: "unknown", country: "Unknown", countryCode: "", city: "", region: "" };
}

/* ---------- login record + email alert ---------- */
export async function recordLogin(user, event) {
  var where = await lookupIP();
  var ua = String(navigator.userAgent || "").slice(0, 300);
  try {
    await addDoc(collection(db, "logins"), {
      uid: user.uid, email: String(user.email || "").toLowerCase(), event: event,
      at: serverTimestamp(), ip: where.ip, country: where.country, countryCode: where.countryCode,
      city: where.city, region: where.region, userAgent: ua, lang: currentLang()
    });
  } catch (e) { console.warn("[auth] login record failed", e && e.code); }
  if (event !== "logout") {
    try {
      await updateDoc(doc(db, "users", user.uid), { lastLoginAt: serverTimestamp(), lastLoginIp: where.ip, lastLoginCountry: where.country });
    } catch (e) { /* profile may not exist yet during sign-up */ }
    sendLoginAlert(user, where, ua, event);
  }
  return where;
}

/* ---------- account emails (branded, with a button) ---------- */
async function callMailer(payload) {
  var r = await fetch(MAILER_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
  var j = await r.json();
  if (!j || !j.ok) throw new Error("mailer " + ((j && j.why) || r.status));
  return j;
}

export async function sendLoginAlert(user, where, ua, event) {
  if (!MAILER_URL) return;
  try {
    var token = await user.getIdToken();
    await callMailer({ action: "alert", idToken: token, event: event, ip: where.ip, country: where.country,
      city: where.city, region: where.region, userAgent: ua, lang: currentLang(),
      time: new Date().toISOString(), tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || "") });
  } catch (e) { console.warn("[auth] login alert not sent"); }
}

/* "Verify my email" — the mailer's button email, or Firebase's own email as a fallback */
export async function mailVerify(user) {
  if (MAILER_URL) {
    try { await callMailer({ action: "verify", idToken: await user.getIdToken(), lang: currentLang() }); return; }
    catch (e) { console.warn("[auth] mailer verify failed, using Firebase email"); }
  }
  await sendEmailVerification(user, { url: ACTION_URL.replace("auth-action.html", "account.html") });
}

/* "Set a new password" — same answer whether or not the email is registered */
export async function mailReset(email) {
  if (MAILER_URL) {
    try { await callMailer({ action: "reset", email: email, lang: currentLang() }); return; }
    catch (e) { console.warn("[auth] mailer reset failed, using Firebase email"); }
  }
  auth.languageCode = currentLang();
  await sendPasswordResetEmail(auth, email, { url: ACTION_URL, handleCodeInApp: true });
}

export function fmtDate(ts) {
  try {
    var d = ts && ts.toDate ? ts.toDate() : (ts instanceof Date ? ts : null);
    if (!d) return "—";
    return d.toLocaleString(currentLang() === "ar" ? "ar" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  } catch (e) { return "—"; }
}

export function deviceName(ua) {
  ua = String(ua || "");
  var os = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Mac OS X/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Unknown OS";
  var br = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Browser";
  return br + " · " + os;
}
