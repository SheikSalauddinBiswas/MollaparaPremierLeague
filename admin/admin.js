/* MPL Admin Panel — site-er sob data ekhane edit kora jay.
   Save korle ei browser-er localStorage-e jome (site-e sathe sathe preview),
   "data.js ডাউনলোড" korle live site-er jonno file-ta pawa jay. */
(function () {
"use strict";

var GRADIENTS = [
  ["লাল–কমলা", "linear-gradient(135deg,#e4003b,#ff7a00)"],
  ["নেভি–নীল", "linear-gradient(135deg,#0a0a23,#2563eb)"],
  ["বেগুনি–আকাশি", "linear-gradient(135deg,#7c3aed,#00a9e0)"],
  ["সবুজ–টিল", "linear-gradient(135deg,#12a150,#00a3b4)"],
  ["কমলা–হলুদ", "linear-gradient(135deg,#ff7a00,#ffc400)"],
  ["লাল–বেগুনি", "linear-gradient(135deg,#e4003b,#7c3aed)"],
  ["আকাশি–নেভি", "linear-gradient(135deg,#00a9e0,#0a0a23)"],
  ["সোনালি–বাদামি", "linear-gradient(135deg,#f2a516,#7a4a00)"]
];

var LOADER = [
  "",
  "/* Admin panel override: admin theke \"Save\" korle ei browser-e bodle jawa",
  "   data ekhane theke load hobe. Live site-e (GitHub Pages) data.js file-tai asol. */",
  "try {",
  "  var __ov = JSON.parse(localStorage.getItem(\"mpl-admin-data\") || \"null\");",
  "  if (__ov) {",
  "    [\"SITE\", \"DATA\", \"ROUND_META\", \"TIMES\", \"TIMES_EN\", \"NEWS\", \"GALLERY\", \"CHAMPS\"].forEach(function (k) {",
  "      if (__ov[k] !== undefined) window[k] = __ov[k];",
  "    });",
  "  }",
  "} catch (e) {}",
  ""
].join("\n");

var body = document.getElementById("tabBody");
var statusEl = document.getElementById("status");

if (typeof DATA === "undefined" || typeof SITE === "undefined") {
  body.innerHTML = '<div class="card"><h2>ডেটা লোড হয়নি</h2><p class="hint">assets/js/data.js পাওয়া যায়নি। ফাইলগুলো ঠিকমতো আছে কি না দেখুন।</p></div>';
  return;
}

/* ---------------- state ---------------- */
function clone(o) { return JSON.parse(JSON.stringify(o)); }
var state = {
  SITE: clone(SITE), DATA: clone(DATA), ROUND_META: clone(ROUND_META),
  TIMES: clone(TIMES), TIMES_EN: clone(TIMES_EN),
  NEWS: clone(NEWS), GALLERY: clone(GALLERY), CHAMPS: clone(CHAMPS)
};
var curTab = "general", curRound = 1, curTeam = state.DATA.teams[0].code;
var motmSel = {}; /* "roundIdx-matchIdx" -> player id */

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function getPath(obj, path) {
  return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
}
function setPath(obj, path, val) {
  var parts = path.split("."), o = obj;
  for (var i = 0; i < parts.length - 1; i++) o = o[parts[i]];
  o[parts[parts.length - 1]] = val;
}
function teamByCode(code) {
  for (var i = 0; i < state.DATA.teams.length; i++)
    if (state.DATA.teams[i].code === code) return state.DATA.teams[i];
  return { code: code, name: code, short: code, c1: "#888888", c2: "#555555" };
}
function playerTeam(playerId) {
  var codes = Object.keys(state.DATA.squads);
  for (var i = 0; i < codes.length; i++) {
    var arr = state.DATA.squads[codes[i]];
    for (var j = 0; j < arr.length; j++) if (arr[j].id === playerId) return codes[i];
  }
  return "";
}
function playedRounds() {
  var n = 0, ok = true;
  state.DATA.rounds.forEach(function (rd) {
    if (!ok) return;
    if (rd.length && rd.every(function (m) { return m.played; })) n++; else ok = false;
  });
  return n;
}
function setStatus(msg, err) {
  statusEl.textContent = msg;
  statusEl.className = "status" + (err ? " err" : "");
}

/* ---------------- form helpers ---------------- */
function F(label, path, opts) {
  opts = opts || {};
  var v = getPath(state, path);
  var type = opts.type || "text";
  var extra = opts.readonly ? " readonly" : "";
  var input;
  if (type === "textarea")
    input = '<textarea data-p="' + path + '"' + extra + '>' + esc(v) + '</textarea>';
  else if (type === "color")
    input = '<input type="color" data-p="' + path + '" value="' + esc(v) + '"' + extra + '>';
  else if (type === "number")
    input = '<input type="number" data-p="' + path + '" value="' + (v == null ? "" : v) + '" min="' + (opts.min != null ? opts.min : 0) + '" max="' + (opts.max != null ? opts.max : 99) + '"' + extra + '>';
  else
    input = '<input type="' + type + '" data-p="' + path + '" value="' + esc(v) + '"' + extra + '>';
  return '<div class="field"><label>' + label + '</label>' + input + '</div>';
}
function teamOptions(sel) {
  return state.DATA.teams.map(function (t) {
    return '<option value="' + t.code + '"' + (t.code === sel ? " selected" : "") + '>' + esc(t.name) + ' (' + t.code + ')</option>';
  }).join("");
}
function gradOptions(sel) {
  var opts = GRADIENTS.map(function (g) {
    return '<option value="' + esc(g[1]) + '"' + (g[1] === sel ? " selected" : "") + '>' + g[0] + '</option>';
  }).join("");
  if (sel && !GRADIENTS.some(function (g) { return g[1] === sel; }))
    opts = '<option value="' + esc(sel) + '" selected>বর্তমান রং</option>' + opts;
  return opts;
}
function section(title, inner) {
  return '<div class="sec-title">' + title + '</div>' + inner;
}

/* ---------------- tabs ---------------- */
function renderGeneral() {
  var S = state.SITE;
  function pair(bnLabel, enLabel, bnPath, enPath, textarea) {
    var t = textarea ? "textarea" : "text";
    return '<div class="grid2">' + F(bnLabel, bnPath, { type: t }) + F(enLabel, enPath, { type: t }) + '</div>';
  }
  body.innerHTML =
    '<div class="card"><h2>সাধারণ তথ্য</h2><p class="hint">সাইটে মোট ' + state.DATA.teams.length + 'টি টিম · ' +
    state.DATA.rounds.length + ' রাউন্ড · ' + (state.DATA.rounds.length * (state.DATA.rounds[0] || []).length) +
    'টি ম্যাচ · ' + Object.keys(state.DATA.squads).reduce(function (s, c) { return s + state.DATA.squads[c].length; }, 0) +
    ' জন খেলোয়াড়। বাংলা (bn) ও ইংরেজি (en) দুটোই বদলাতে পারবেন।</p>' +
    section("লিগের নাম ও হিরো", pair("লিগের নাম (বাংলা)", "League name (English)", "SITE.brandNameBn", "SITE.brandNameEn") +
      pair("হিরো টাইটেল (বাংলা)", "Hero title (English)", "SITE.heroTitleBn", "SITE.heroTitleEn", true) +
      pair("হিরো লেখা (বাংলা)", "Hero text (English)", "SITE.heroTextBn", "SITE.heroTextEn", true) +
      pair("হিরো ব্যাজ (বাংলা)", "Hero badge (English)", "SITE.heroBadgeBn", "SITE.heroBadgeEn")) +
    section("মাঠ ও সময়", pair("মাঠ (বাংলা)", "Ground (English)", "SITE.heroGroundBn", "SITE.heroGroundEn") +
      pair("শুরুর তারিখ (বাংলা)", "Start date (English)", "SITE.heroStartBn", "SITE.heroStartEn") +
      pair("ট্রফি (বাংলা)", "Trophy (English)", "SITE.heroTrophyBn", "SITE.heroTrophyEn") +
      pair("ফুটার — ভেন্যু (বাংলা)", "Footer — venue (English)", "SITE.footerVenueBn", "SITE.footerVenueEn")) +
    section("ফুটার ও কপিরাইট", pair("ফুটার লেখা (বাংলা)", "Footer text (English)", "SITE.footerAboutBn", "SITE.footerAboutEn", true) +
      pair("কপিরাইট (বাংলা)", "Copyright (English)", "SITE.copyrightBn", "SITE.copyrightEn")) +
    section("লাইভ ব্যানার (টিকার)", pair("ঘোষণা (বাংলা)", "Announcement (English)", "SITE.announcementBn", "SITE.announcementEn", true) +
      '<p class="hint">উপরের ঘোষণা লিখলে সাইটের উপরের লাইভ ব্যানারে (টিকার) সবার আগে দেখাবে। খালি রাখলে দেখাবে না।</p>' +
      pair("টিকার শেষ লেখা (বাংলা)", "Ticker line (English)", "SITE.tickerSeasonBn", "SITE.tickerSeasonEn")) +
    '</div>';
}

function renderTeams() {
  var html = '<div class="card"><h2>টিম</h2><p class="hint">টিমের নাম, রং ও বাংলা নাম বদলান। টিম কোড (GPU, SSC…) বদলানো যাবে না — এতে ম্যাচ ও খেলোয়াড়ের হিসাব ভেঙে যাবে।</p>';
  state.DATA.teams.forEach(function (t, i) {
    html += '<div class="match"><div class="match__head"><span class="team-tag"><span class="dot" style="background:' + esc(t.c1) + '"></span>' +
      esc(t.name) + ' <span class="pill">' + t.code + '</span></span></div>' +
      '<div class="grid3">' +
      F("টিমের নাম", "DATA.teams." + i + ".name") +
      F("ছোট নাম (ইংরেজি)", "DATA.teams." + i + ".short") +
      F("বাংলা নাম", "DATA.teams." + i + ".est") +
      F("টিম কোড", "DATA.teams." + i + ".code", { readonly: true }) +
      F("মূল রং", "DATA.teams." + i + ".c1", { type: "color" }) +
      F("দ্বিতীয় রং", "DATA.teams." + i + ".c2", { type: "color" }) +
      '</div></div>';
  });
  body.innerHTML = html + '</div>';
}

function motmEntryFor(ri, mi, m) {
  var list = state.DATA.motm || [];
  for (var i = 0; i < list.length; i++)
    if (list[i].round === ri + 1 && list[i].home === m.h && list[i].away === m.a) return list[i];
  return null;
}
function motmOptions(selId, home, away) {
  var html = '<option value="">— বেছে নিন —</option>';
  [home, away].forEach(function (code) {
    var t = teamByCode(code);
    html += '<optgroup label="' + esc(t.name) + '">';
    (state.DATA.squads[code] || []).forEach(function (p) {
      html += '<option value="' + p.id + '"' + (p.id === selId ? " selected" : "") + '>' + esc(p.name) + ' (' + p.pos + ' · ' + (p.g || 0) + ' গোল)</option>';
    });
    html += '</optgroup>';
  });
  return html;
}
function renderMatches() {
  var rd = state.DATA.rounds[curRound - 1] || [];
  var meta = state.ROUND_META[curRound - 1] || { d: "", e: "" };
  var opts = "";
  for (var r = 1; r <= state.DATA.rounds.length; r++)
    opts += '<option value="' + r + '"' + (r === curRound ? " selected" : "") + '>রাউন্ড ' + r + '</option>';
  var html = '<div class="card"><h2>ম্যাচ ও স্কোর</h2><p class="hint">এখন পর্যন্ত <b>' + playedRounds() + ' রাউন্ড</b> শেষ হয়েছে। রাউন্ডগুলো ক্রমানুসারে শেষ করুন — আগের রাউন্ড শেষ না হলে পরের রাউন্ডের ম্যাচ “আসন্ন” হিসেবেই দেখাবে। স্কোর বদলালে লিগ টেবিল, ফিক্সচার ও টিকার নিজে থেকেই বদলে যাবে।</p>' +
    '<div class="grid2"><div class="field"><label>রাউন্ড</label><select id="roundSel" class="sel-lg">' + opts + '</select></div>' +
    '<div class="grid2">' + F("তারিখ (বাংলা)", "ROUND_META." + (curRound - 1) + ".d") + F("Date (English)", "ROUND_META." + (curRound - 1) + ".e") + '</div></div>';
  rd.forEach(function (m, mi) {
    var key = (curRound - 1) + "-" + mi;
    var entry = motmEntryFor(curRound - 1, mi, m);
    if (motmSel[key] === undefined)
      motmSel[key] = entry ? entry.player : ((state.DATA.squads[m.h] || [])[0] || {}).id || "";
    html += '<div class="match"><div class="match__head"><b>ম্যাচ ' + (mi + 1) + '</b>' +
      '<label class="check"><input type="checkbox" data-p="DATA.rounds.' + (curRound - 1) + '.' + mi + '.played"' + (m.played ? " checked" : "") + '> খেলা হয়েছে</label></div>' +
      '<div class="score">' +
      '<div class="field"><label>হোম টিম</label><select data-p="DATA.rounds.' + (curRound - 1) + '.' + mi + '.h">' + teamOptions(m.h) + '</select></div>' +
      '<div class="grid2"><div class="field"><label>হোম গোল</label><input type="number" data-p="DATA.rounds.' + (curRound - 1) + '.' + mi + '.hg" value="' + (m.hg == null ? "" : m.hg) + '" min="0" max="15"></div>' +
      '<div class="field"><label>অ্যাওয়ে গোল</label><input type="number" data-p="DATA.rounds.' + (curRound - 1) + '.' + mi + '.ag" value="' + (m.ag == null ? "" : m.ag) + '" min="0" max="15"></div></div>' +
      '<div class="field"><label>অ্যাওয়ে টিম</label><select data-p="DATA.rounds.' + (curRound - 1) + '.' + mi + '.a">' + teamOptions(m.a) + '</select></div>' +
      '</div>' +
      '<div class="field" style="margin-top:10px"><label>ম্যান অব দ ম্যাচ (এই ম্যাচের)</label>' +
      '<select data-motm="' + key + '">' + motmOptions(motmSel[key], m.h, m.a) + '</select></div>' +
      '</div>';
  });
  body.innerHTML = html + '</div>';
  document.getElementById("roundSel").addEventListener("change", function (e) {
    collectTab();
    curRound = parseInt(e.target.value, 10);
    renderMatches();
  });
}

function renderPlayers() {
  var opts = state.DATA.teams.map(function (t) {
    return '<option value="' + t.code + '"' + (t.code === curTeam ? " selected" : "") + '>' + esc(t.name) + '</option>';
  }).join("");
  var squad = state.DATA.squads[curTeam] || [];
  var rows = squad.map(function (p, i) {
    var base = "DATA.squads." + curTeam + "." + i;
    return '<tr><td><input type="text" data-p="' + base + '.name" value="' + esc(p.name) + '"></td>' +
      '<td><select data-p="' + base + '.pos">' + ["GK", "DF", "MF", "FW"].map(function (pos) {
        return '<option' + (p.pos === pos ? " selected" : "") + '>' + pos + '</option>';
      }).join("") + '</select></td>' +
      '<td><input type="number" data-p="' + base + '.num" value="' + p.num + '" min="1" max="99"></td>' +
      '<td><input type="number" data-p="' + base + '.g" value="' + (p.g || 0) + '" min="0" max="99"></td></tr>';
  }).join("");
  body.innerHTML = '<div class="card"><h2>খেলোয়াড়</h2><p class="hint">নাম, পজিশন, জার্সি নম্বর ও গোল বদলান। গোল বদলালে টপ স্কোরার ও টিমের সেরা স্কোরার নিজে থেকেই বদলে যাবে।</p>' +
    '<div class="field" style="margin-bottom:14px"><label>টিম</label><select id="teamSel" class="sel-lg">' + opts + '</select></div>' +
    '<div style="overflow-x:auto"><table class="pl"><thead><tr><th>নাম</th><th>পজিশন</th><th>নম্বর</th><th>গোল</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  document.getElementById("teamSel").addEventListener("change", function (e) {
    collectTab();
    curTeam = e.target.value;
    renderPlayers();
  });
}

function renderNews() {
  var html = '<div class="card"><h2>নিউজ</h2><p class="hint">খবরের শিরোনাম, লেখা, তারিখ ও লেখক বদলান। নতুন খবর যোগ করতে নিচের বোতাম চাপুন।</p>';
  state.NEWS.forEach(function (n, i) {
    html += '<div class="match"><div class="match__head"><b>খবর ' + (i + 1) + '</b>' +
      '<button class="btn danger sm" data-del-news="' + i + '">মুছে ফেলুন</button></div>' +
      '<div class="grid2">' + F("ক্যাটাগরি (বাংলা)", "NEWS." + i + ".cat") + F("Category (English)", "NEWS." + i + ".cat_en") +
      F("তারিখ (বাংলা)", "NEWS." + i + ".d") + F("Date (English)", "NEWS." + i + ".d_en") +
      F("শিরোনাম (বাংলা)", "NEWS." + i + ".t") + F("Title (English)", "NEWS." + i + ".t_en") +
      F("লেখা (বাংলা)", "NEWS." + i + ".p", { type: "textarea" }) + F("Text (English)", "NEWS." + i + ".p_en", { type: "textarea" }) +
      F("লেখক (বাংলা)", "NEWS." + i + ".au") + F("Author (English)", "NEWS." + i + ".au_en") + '</div>' +
      '<div class="field" style="margin-top:12px"><label>কার্ডের রং</label><select data-p="NEWS.' + i + '.g">' + gradOptions(n.g) + '</select></div></div>';
  });
  html += '<button class="btn" id="btnAddNews">+ নতুন খবর যোগ করুন</button></div>';
  body.innerHTML = html;
  document.getElementById("btnAddNews").addEventListener("click", function () {
    collectTab();
    state.NEWS.push({ cat: "ঘোষণা", d: "", g: GRADIENTS[0][1], t: "নতুন খবর", cat_en: "Announcement", d_en: "", t_en: "New update", p_en: "", p: "", au_en: "", au: "" });
    renderNews();
  });
  body.querySelectorAll("[data-del-news]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!confirm("এই খবরটা মুছে ফেলবেন?")) return;
      collectTab();
      state.NEWS.splice(parseInt(b.getAttribute("data-del-news"), 10), 1);
      renderNews();
    });
  });
}

function renderGallery() {
  var html = '<div class="card"><h2>গ্যালারি</h2><p class="hint">ছবির ক্যাপশন ও লেবেল বদলান।</p>';
  state.GALLERY.forEach(function (g, i) {
    html += '<div class="match"><div class="match__head"><b>ছবি ' + (i + 1) + '</b></div>' +
      '<div class="grid3">' + F("ক্যাপশন (বাংলা)", "GALLERY." + i + ".c") + F("Caption (English)", "GALLERY." + i + ".c_en") + F("লেবেল", "GALLERY." + i + ".s") + '</div>' +
      '<div class="field" style="margin-top:12px"><label>রং</label><select data-p="GALLERY.' + i + '.g">' + gradOptions(g.g) + '</select></div></div>';
  });
  body.innerHTML = html + '</div>';
}

function renderChamps() {
  var html = '<div class="card"><h2>আগের চ্যাম্পিয়ন</h2><p class="hint">আগের সিজনের চ্যাম্পিয়ন দল বদলান।</p>';
  state.CHAMPS.forEach(function (c, i) {
    html += '<div class="match"><div class="grid2">' +
      F("সিজন নম্বর", "CHAMPS." + i + ".s", { type: "number" }) +
      '<div class="field"><label>চ্যাম্পিয়ন দল</label><select data-p="CHAMPS.' + i + '.code">' + teamOptions(c.code) + '</select></div>' +
      '</div></div>';
  });
  body.innerHTML = html + '</div>';
}

var RENDER = {
  general: renderGeneral, teams: renderTeams, matches: renderMatches,
  players: renderPlayers, news: renderNews, gallery: renderGallery, champs: renderChamps
};

/* ---------------- collect / save ---------------- */
function collectTab() {
  body.querySelectorAll("[data-p]").forEach(function (el) {
    var path = el.getAttribute("data-p");
    var val;
    if (el.type === "checkbox") val = el.checked;
    else if (el.type === "number") val = el.value === "" ? null : parseInt(el.value, 10);
    else val = el.value;
    setPath(state, path, val);
  });
  body.querySelectorAll("[data-motm]").forEach(function (el) {
    motmSel[el.getAttribute("data-motm")] = el.value;
  });
}
function syncMotm() {
  var list = [];
  state.DATA.rounds.forEach(function (rd, ri) {
    rd.forEach(function (m, mi) {
      if (!m.played) return;
      var key = ri + "-" + mi;
      var pid = motmSel[key];
      if (!pid) pid = ((state.DATA.squads[m.h] || [])[0] || {}).id || "";
      list.push({ round: ri + 1, home: m.h, away: m.a, hg: m.hg, ag: m.ag, player: pid, team: playerTeam(pid) });
    });
  });
  state.DATA.motm = list;
}
function collectAll() {
  collectTab();
  syncMotm();
}
function showTab(name) {
  if (curTab !== name) collectTab();
  curTab = name;
  document.querySelectorAll("#tabs button").forEach(function (b) {
    b.classList.toggle("on", b.getAttribute("data-tab") === name);
  });
  RENDER[name]();
  window.scrollTo({ top: 0 });
}
document.querySelectorAll("#tabs button").forEach(function (b) {
  b.addEventListener("click", function () { showTab(b.getAttribute("data-tab")); });
});

document.getElementById("btnSave").addEventListener("click", function () {
  try {
    collectAll();
    localStorage.setItem("mpl-admin-data", JSON.stringify(state));
    setStatus("সংরক্ষিত হয়েছে ✓ — সাইটে গিয়ে দেখুন, এই ব্রাউজারে বদলটা দেখাবে।");
  } catch (e) {
    setStatus("সংরক্ষণ হয়নি: " + e.message, true);
  }
});
document.getElementById("btnReset").addEventListener("click", function () {
  if (!confirm("সব বদল ফিরিয়ে আসল ডেটায় যাবেন? (এই ব্রাউজারে সংরক্ষিত বদল মুছে যাবে)")) return;
  localStorage.removeItem("mpl-admin-data");
  location.reload();
});
document.getElementById("btnDownload").addEventListener("click", function () {
  try {
    collectAll();
    var out = "/* ============================================================\n" +
      "   MPL Season 4 — SITE DATA\n" +
      "   Sob data ekhane: nam, team, player, score, news, gallery.\n" +
      "   Admin panel (admin/) ei file-tai edit kore.\n" +
      "   ============================================================ */\n" +
      "var SITE = " + JSON.stringify(state.SITE, null, 1) + ";\n\n" +
      "var DATA = " + JSON.stringify(state.DATA, null, 1) + ";\n\n" +
      "var ROUND_META = " + JSON.stringify(state.ROUND_META, null, 1) + ";\n\n" +
      "var TIMES = " + JSON.stringify(state.TIMES, null, 1) + ";\n\n" +
      "var TIMES_EN = " + JSON.stringify(state.TIMES_EN, null, 1) + ";\n\n" +
      "var NEWS = " + JSON.stringify(state.NEWS, null, 1) + ";\n\n" +
      "var GALLERY = " + JSON.stringify(state.GALLERY, null, 1) + ";\n\n" +
      "var CHAMPS = " + JSON.stringify(state.CHAMPS, null, 1) + ";\n" +
      LOADER;
    var blob = new Blob([out], { type: "text/javascript;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    setStatus("data.js ডাউনলোড হয়েছে — এটা দিয়ে সাইটের data.js বদলে push করলে সবার জন্য লাইভ হবে।");
  } catch (e) {
    setStatus("ডাউনলোড হয়নি: " + e.message, true);
  }
});

RENDER.general();
})();
