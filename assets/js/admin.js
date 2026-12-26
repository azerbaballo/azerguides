/* =========================================================
   AZER GUIDES — Admin dashboard (max 2 admins, enforced by Firestore rules)
   ========================================================= */
import {
  auth, db, isAdminUser, ADMIN_UIDS, onAuthStateChanged,
  collection, getDocs, query, orderBy, limit, where, doc, deleteDoc
} from "./firebase-config.js";
import { esc, countryName, fmtDate, deviceName } from "./auth-common.js";

var app = document.getElementById("app"), drawer = document.getElementById("drawer"), dbody = document.getElementById("drawer-body");
var cf = document.getElementById("confirm"), toastEl = document.getElementById("toast");
var users = [], logins = [], tab = "users", search = "", pendingDelete = null;
function toast(m) { toastEl.textContent = m; toastEl.classList.add("is-show"); clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove("is-show"); }, 3000); }
function secs(t) { return (t && t.seconds) || 0; }

function gate(msg) {
  app.innerHTML = '<div class="panel glass gate"><span class="big-ok big-err"><i class="ico ico--shield"></i></span><h1>Admins only</h1><p class="muted">' + esc(msg) +
    '</p><a class="btn btn--glow" href="index.html?auth=login">Log in</a></div>';
}

function fullName(u) { return [u.firstName, u.middleName, u.lastName].filter(Boolean).join(" "); }

function statsHTML() {
  var now = Date.now() / 1000;
  var newWeek = users.filter(function (u) { return now - secs(u.createdAt) < 7 * 86400; }).length;
  var day = logins.filter(function (l) { return l.event === "login" && now - secs(l.at) < 86400; }).length;
  var countries = {}; users.forEach(function (u) { if (u.countryCode) countries[u.countryCode] = 1; });
  return '<div class="stats4">' +
    '<div class="stat4 glass"><b>' + users.length + '</b><span>Registered users</span></div>' +
    '<div class="stat4 glass"><b>' + newWeek + '</b><span>New in the last 7 days</span></div>' +
    '<div class="stat4 glass"><b>' + day + '</b><span>Logins in the last 24 h</span></div>' +
    '<div class="stat4 glass"><b>' + Object.keys(countries).length + '</b><span>Countries</span></div></div>';
}

function usersTable() {
  var s = search.toLowerCase();
  var rows = users.filter(function (u) {
    return !s || [fullName(u), u.email, u.mobile, u.country, u.city, u.zip].join(" ").toLowerCase().indexOf(s) > -1;
  }).sort(function (a, b) { return secs(b.createdAt) - secs(a.createdAt); });
  if (!rows.length) return '<p class="muted">No users match.</p>';
  return '<div class="scroll"><table class="tbl"><thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>Country</th><th>Joined</th><th>Last login</th></tr></thead><tbody>' +
    rows.map(function (u) {
      return '<tr data-uid="' + esc(u.id) + '" tabindex="0"><td>' + esc(fullName(u)) + '</td><td dir="ltr">' + esc(u.email) + '</td><td dir="ltr">' + esc(u.mobile) +
        "</td><td>" + esc(u.country) + "</td><td>" + esc(fmtDate(u.createdAt)) + "</td><td>" + esc(u.lastLoginAt ? fmtDate(u.lastLoginAt) + " · " + (u.lastLoginCountry || "") : "—") + "</td></tr>";
    }).join("") + "</tbody></table></div>";
}

function loginsTable(list) {
  var s = search.toLowerCase();
  var rows = (list || logins).filter(function (l) { return !s || [l.email, l.ip, l.country, l.city, l.event].join(" ").toLowerCase().indexOf(s) > -1; });
  if (!rows.length) return '<p class="muted">No sign-in records.</p>';
  return '<div class="scroll"><table class="tbl"><thead><tr><th>When</th><th>Event</th><th>Email</th><th>Country</th><th>City</th><th>IP address</th><th>Device</th></tr></thead><tbody>' +
    rows.map(function (l) {
      return '<tr data-uid="' + esc(l.uid) + '"><td>' + esc(fmtDate(l.at)) + '</td><td><span class="pill pill--' + esc(l.event) + '">' + esc(l.event) + '</span></td><td dir="ltr">' + esc(l.email) +
        "</td><td>" + esc(l.country) + "</td><td>" + esc(l.city || "") + '</td><td dir="ltr">' + esc(l.ip) + "</td><td>" + esc(deviceName(l.userAgent)) + "</td></tr>";
    }).join("") + "</tbody></table></div>";
}

function render() {
  app.innerHTML = '<div class="page__head"><p class="eyebrow"><span class="dot"></span> Admin dashboard</p><h1>Customers &amp; sign-ins</h1>' +
    '<p>Admin accounts: ' + ADMIN_UIDS.length + ' of 2 maximum. Signed in as <b dir="ltr">' + esc((auth.currentUser || {}).email || "") + "</b></p></div>" + statsHTML() +
    '<section class="panel glass"><div class="tabs">' +
      '<button class="chip' + (tab === "users" ? " is-active" : "") + '" data-tab="users">Users (' + users.length + ")</button>" +
      '<button class="chip' + (tab === "logins" ? " is-active" : "") + '" data-tab="logins">Sign-in activity (' + logins.length + ")</button></div>" +
    '<div class="toolbar"><input type="search" id="q" placeholder="Search name, email, mobile, country, IP…" value="' + esc(search) + '" aria-label="Search" />' +
      '<button class="btn btn--ghost btn--sm" data-export="' + tab + '">Download CSV</button><button class="btn btn--ghost btn--sm" data-reload>Refresh</button></div>' +
    '<div id="list">' + (tab === "users" ? usersTable() : loginsTable()) + "</div></section>";
}

function openUser(uid) {
  var u = users.find(function (x) { return x.id === uid; });
  var mine = logins.filter(function (l) { return l.uid === uid; });
  dbody.innerHTML = '<p class="eyebrow"><span class="dot"></span> Customer</p><h2 id="dr-title" style="font-size:1.6rem;margin:12px 0 16px">' + esc(u ? fullName(u) : uid) + "</h2>" +
    (u ? '<dl class="kv">' +
      [["Email", u.email, "ltr"], ["Mobile", u.mobile, "ltr"], ["Country", u.country], ["Street address", u.street], ["ZIP / postal code", u.zip, "ltr"],
       ["Date of birth", u.birthday, "ltr"], ["Gender", u.gender], ["Language", u.lang], ["Joined", fmtDate(u.createdAt)], ["Profile updated", fmtDate(u.updatedAt)],
       ["Last login", u.lastLoginAt ? fmtDate(u.lastLoginAt) : "—"], ["Last IP", u.lastLoginIp, "ltr"], ["User ID", u.id, "ltr"]]
      .map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd" + (r[2] ? ' dir="ltr"' : "") + ">" + esc(r[1] || "—") + "</dd>"; }).join("") + "</dl>"
      : '<p class="muted">No profile document (sign-in records only).</p>') +
    '<h3 style="margin:24px 0 12px">Sign-in history</h3>' + (mine.length ? '<ul class="logs">' + mine.slice(0, 40).map(function (l) {
      return '<li><i class="ico ico--pin"></i><div><b>' + esc([l.city, l.country].filter(Boolean).join(", ") || "Unknown") + '</b><small dir="ltr">' + esc(l.ip) + " · " + esc(deviceName(l.userAgent)) +
        "</small><small>" + esc(fmtDate(l.at)) + '</small></div><span class="pill pill--' + esc(l.event) + '">' + esc(l.event) + "</span></li>";
    }).join("") + "</ul>" : '<p class="muted">None recorded.</p>') +
    (u ? '<div class="actions"><button class="btn btn--ghost btn--sm" data-del="' + esc(u.id) + '">Delete profile data</button></div>' : "");
  drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false");
  drawer.querySelector(".drawer__close").focus();
}
function closeDrawer() { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); }

function csv(rows, cols) {
  var q = function (v) { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return "\ufeff" + cols.map(function (c) { return q(c[0]); }).join(",") + "\n" + rows.map(function (r) { return cols.map(function (c) { return q(c[1](r)); }).join(","); }).join("\n");
}
function download(name, text) {
  var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
var D = function (t) { return t && t.toDate ? t.toDate().toISOString() : ""; };

async function load() {
  app.innerHTML = '<p class="muted">Loading data…</p>';
  try {
    var us = await getDocs(collection(db, "users"));
    users = us.docs.map(function (d) { var x = d.data(); x.id = d.id; return x; });
    var ls = await getDocs(query(collection(db, "logins"), orderBy("at", "desc"), limit(500)));
    logins = ls.docs.map(function (d) { return d.data(); });
    render();
  } catch (e) {
    gate("This account can't read the customer data. Check that this account's user ID is one of the two admin IDs in the Firestore rules and that its email is verified. (" + esc(e.code || "") + ")");
  }
}

app.addEventListener("click", function (e) {
  var t = e.target.closest("[data-tab]"); if (t) { tab = t.getAttribute("data-tab"); render(); return; }
  if (e.target.closest("[data-reload]")) { load(); return; }
  var x = e.target.closest("[data-export]");
  if (x) {
    var stamp = new Date().toISOString().slice(0, 10);
    if (x.getAttribute("data-export") === "users") download("azerguides-users-" + stamp + ".csv", csv(users, [
      ["First name", function (u) { return u.firstName; }], ["Middle name", function (u) { return u.middleName; }], ["Last name", function (u) { return u.lastName; }],
      ["Email", function (u) { return u.email; }], ["Mobile", function (u) { return u.mobile; }], ["Country", function (u) { return u.country; }],
      ["Street address", function (u) { return u.street; }], ["ZIP", function (u) { return u.zip; }], ["Birthday", function (u) { return u.birthday; }],
      ["Gender", function (u) { return u.gender; }], ["Joined", function (u) { return D(u.createdAt); }], ["Last login", function (u) { return D(u.lastLoginAt); }],
      ["Last IP", function (u) { return u.lastLoginIp; }], ["Last login country", function (u) { return u.lastLoginCountry; }], ["User ID", function (u) { return u.id; }]]));
    else download("azerguides-signins-" + stamp + ".csv", csv(logins, [
      ["Time (UTC)", function (l) { return D(l.at); }], ["Event", function (l) { return l.event; }], ["Email", function (l) { return l.email; }],
      ["Country", function (l) { return l.country; }], ["City", function (l) { return l.city; }], ["IP", function (l) { return l.ip; }],
      ["Device", function (l) { return deviceName(l.userAgent); }], ["User ID", function (l) { return l.uid; }]]));
    return;
  }
  var row = e.target.closest("tr[data-uid]"); if (row) openUser(row.getAttribute("data-uid"));
});
app.addEventListener("keydown", function (e) { var row = e.target.closest && e.target.closest("tr[data-uid]"); if (row && e.key === "Enter") openUser(row.getAttribute("data-uid")); });
app.addEventListener("input", function (e) {
  if (e.target.id !== "q") return; search = e.target.value;
  document.getElementById("list").innerHTML = tab === "users" ? usersTable() : loginsTable();
});
drawer.addEventListener("click", function (e) {
  if (e.target.closest("[data-close]")) closeDrawer();
  var d = e.target.closest("[data-del]");
  if (d) {
    pendingDelete = d.getAttribute("data-del");
    var u = users.find(function (x) { return x.id === pendingDelete; });
    document.getElementById("cf-text").textContent = "This removes the stored profile of " + (u ? fullName(u) + " (" + u.email + ")" : pendingDelete) +
      " from the database. Their login account itself stays until you delete it in Firebase Authentication.";
    cf.classList.add("is-open"); cf.setAttribute("aria-hidden", "false");
  }
});
cf.addEventListener("click", async function (e) {
  if (e.target.closest("[data-cancel]")) { cf.classList.remove("is-open"); cf.setAttribute("aria-hidden", "true"); return; }
  if (e.target.closest("[data-yes]") && pendingDelete) {
    try { await deleteDoc(doc(db, "users", pendingDelete)); toast("Profile deleted."); users = users.filter(function (x) { return x.id !== pendingDelete; }); closeDrawer(); render(); }
    catch (er) { toast("Couldn't delete: " + (er.code || "error")); }
    pendingDelete = null; cf.classList.remove("is-open"); cf.setAttribute("aria-hidden", "true");
  }
});
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDrawer(); cf.classList.remove("is-open"); } });

onAuthStateChanged(auth, function (u) {
  if (!u) return gate("Please log in with an admin account.");
  if (!isAdminUser(u)) return gate(u.emailVerified ? "This account isn't an admin." : "Verify this account's email first, then reload this page.");
  load();
});
