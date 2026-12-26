/* =========================================================
   AZER GUIDES — links from account emails (reset password, verify email)
   ========================================================= */
import { auth, verifyPasswordResetCode, confirmPasswordReset, applyActionCode, checkActionCode } from "./firebase-config.js";
import { T as T0, esc, currentLang, pwOK, pwScore, errText } from "./auth-common.js";

const PX = {
  en: { setTitle: "Choose a new password", setSub: "For", newPw: "New password", save: "Save new password",
    doneTitle: "Password changed", doneSub: "Your new password is saved. You can log in with it now.",
    goLogin: "Log in", badTitle: "This link has expired", badSub: "Reset links work once and expire after a short time. Request a new one and use it straight away.",
    newLink: "Request a new link", verTitle: "Email verified", verSub: "Thanks! Your email address is confirmed.", toAccount: "Go to my account",
    recTitle: "Email change undone", recSub: "Your account email was restored. For safety, reset your password now.",
    homeTitle: "Account links", homeSub: "This page opens from the links in Azer Guides emails. Did you just change your password? Log in with your new one.",
    verifying: "Checking your link…" },
  ar: { setTitle: "اختر كلمة مرور جديدة", setSub: "للحساب", newPw: "كلمة المرور الجديدة", save: "حفظ كلمة المرور الجديدة",
    doneTitle: "تم تغيير كلمة المرور", doneSub: "تم حفظ كلمة المرور الجديدة. يمكنك تسجيل الدخول بها الآن.",
    goLogin: "تسجيل الدخول", badTitle: "انتهت صلاحية هذا الرابط", badSub: "روابط إعادة التعيين تعمل مرة واحدة وتنتهي بعد وقت قصير. اطلب رابطًا جديدًا واستخدمه فورًا.",
    newLink: "طلب رابط جديد", verTitle: "تم تأكيد البريد", verSub: "شكرًا! تم تأكيد بريدك الإلكتروني.", toAccount: "الانتقال إلى حسابي",
    recTitle: "تم التراجع عن تغيير البريد", recSub: "تمت استعادة بريد حسابك. للأمان، أعد تعيين كلمة المرور الآن.",
    homeTitle: "روابط الحساب", homeSub: "تُفتح هذه الصفحة من الروابط في رسائل Azer Guides. هل غيّرت كلمة المرور للتو؟ سجّل الدخول بكلمتك الجديدة.",
    verifying: "جارٍ التحقق من الرابط…" }
};
function T(k) { var l = currentLang(); return (PX[l] && PX[l][k]) || PX.en[k] || T0(k); }

var app = document.getElementById("app");
var params = new URLSearchParams(location.search);
var mode = params.get("mode"), code = params.get("oobCode");
var stage = "checking", email = "";

function ok(title, sub, btns) {
  return '<div class="gate"><span class="big-ok"><i class="ico ico--check"></i></span><h1>' + esc(title) + '</h1><p class="muted">' + esc(sub) + '</p><div class="actions" style="justify-content:center">' + btns + "</div></div>";
}
function bad(title, sub, btns) {
  return '<div class="gate"><span class="big-ok big-err"><i class="ico ico--shield"></i></span><h1>' + esc(title) + '</h1><p class="muted">' + esc(sub) + '</p><div class="actions" style="justify-content:center">' + btns + "</div></div>";
}
var LOGIN = function () { return '<a class="btn btn--glow" href="index.html?auth=login">' + esc(T("goLogin")) + "</a>"; };
var FORGOT = function () { return '<a class="btn btn--glow" href="index.html?auth=forgot">' + esc(T("newLink")) + "</a>"; };

function render() {
  document.title = (stage === "form" ? T("setTitle") : "Azer Guides") + " — Azer Guides";
  if (stage === "checking") { app.innerHTML = '<p class="muted">' + esc(T("verifying")) + "</p>"; return; }
  if (stage === "form") {
    app.innerHTML = '<div class="auth__head"><p class="eyebrow"><span class="dot"></span> Azer Guides</p><h1 style="font-size:clamp(1.7rem,4vw,2.3rem)">' + esc(T("setTitle")) + "</h1>" +
      '<p class="auth__sub">' + esc(T("setSub")) + ' <b dir="ltr">' + esc(email) + "</b></p></div>" +
      '<form class="auth__form" data-form="reset" novalidate>' +
        '<div class="af"><label for="np1">' + esc(T("newPw")) + ' <span class="af__req">*</span></label><div class="pw"><input id="np1" type="password" autocomplete="new-password" maxlength="128" dir="ltr" required /><button type="button" class="pw__eye" data-eye="np1" aria-label="' + esc(T("showPw")) + '"><i class="ico ico--eye"></i></button></div>' +
          '<div class="meter" aria-hidden="true"><span></span></div><small class="af__hint">' + esc(T("pwRules")) + '</small><small class="af__err" id="np1-err"></small></div>' +
        '<div class="af"><label for="np2">' + esc(T("confirmPassword")) + ' <span class="af__req">*</span></label><div class="pw"><input id="np2" type="password" autocomplete="new-password" maxlength="128" dir="ltr" required /><button type="button" class="pw__eye" data-eye="np2" aria-label="' + esc(T("showPw")) + '"><i class="ico ico--eye"></i></button></div><small class="af__err" id="np2-err"></small></div>' +
        '<p class="auth__msg" role="alert"></p><button class="btn btn--glow btn--full" type="submit">' + esc(T("save")) + "</button></form>";
    setTimeout(function () { var i = document.getElementById("np1"); if (i) i.focus(); }, 50);
    return;
  }
  if (stage === "done") app.innerHTML = ok(T("doneTitle"), T("doneSub"), LOGIN());
  else if (stage === "bad") app.innerHTML = bad(T("badTitle"), T("badSub"), FORGOT());
  else if (stage === "verified") app.innerHTML = ok(T("verTitle"), T("verSub"), '<a class="btn btn--glow" href="account.html">' + esc(T("toAccount")) + "</a>");
  else if (stage === "recovered") app.innerHTML = ok(T("recTitle"), T("recSub"), FORGOT());
  else app.innerHTML = ok(T("homeTitle"), T("homeSub"), LOGIN());
}

async function start() {
  auth.languageCode = currentLang();
  if (!mode || !code) { stage = "home"; return render(); }
  try {
    if (mode === "resetPassword") { email = await verifyPasswordResetCode(auth, code); stage = "form"; }
    else if (mode === "verifyEmail") { await applyActionCode(auth, code); stage = "verified"; }
    else if (mode === "recoverEmail") { await checkActionCode(auth, code); await applyActionCode(auth, code); stage = "recovered"; }
    else stage = "home";
  } catch (e) { stage = "bad"; }
  // remove the one-time code from the address bar and history
  try { history.replaceState(null, "", location.pathname + (stage === "form" ? "?mode=resetPassword" : "")); } catch (e) {}
  render();
}

app.addEventListener("click", function (e) {
  var b = e.target.closest("[data-eye]"); if (!b) return;
  var i = document.getElementById(b.getAttribute("data-eye")); var show = i.type === "password";
  i.type = show ? "text" : "password"; b.classList.toggle("is-on", show); b.setAttribute("aria-label", show ? T("hidePw") : T("showPw"));
});
app.addEventListener("input", function (e) {
  if (e.target.id === "np1") { var s = pwScore(e.target.value), m = app.querySelector(".meter span"); m.style.width = s * 25 + "%"; m.dataset.s = s; }
});
app.addEventListener("submit", async function (e) {
  if (!e.target.matches('[data-form="reset"]')) return;
  e.preventDefault();
  var f = e.target, p1 = f.querySelector("#np1").value, p2 = f.querySelector("#np2").value;
  var e1 = !p1 ? "err_required" : !pwOK(p1) ? "err_pwRules" : "", e2 = !p2 ? "err_required" : p1 !== p2 ? "err_pwMatch" : "";
  f.querySelector("#np1-err").textContent = e1 ? T(e1) : ""; f.querySelector("#np2-err").textContent = e2 ? T(e2) : "";
  if (e1 || e2) return;
  var btn = f.querySelector('button[type="submit"]'); btn.disabled = true; btn.textContent = T("working");
  try { await confirmPasswordReset(auth, code, p1); code = null; stage = "done"; render(); }
  catch (er) {
    if (/expired|invalid-action-code/.test((er && er.code) || "")) { stage = "bad"; render(); return; }
    f.querySelector(".auth__msg").textContent = errText(er); btn.disabled = false; btn.textContent = T("save");
  }
});

if (window.AZER_I18N) { window.AZER_I18N.apply(); window.AZER_I18N.onChange(render); }
render(); start();
