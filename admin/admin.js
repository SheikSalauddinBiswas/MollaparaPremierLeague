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
var statusTimer = null;
function setStatus(msg, err) {
  statusEl.textContent = msg;
  statusEl.className = "status status--toast" + (err ? " err" : "");
  statusEl.classList.add("show");
  clearTimeout(statusTimer);
  statusTimer = setTimeout(function () { statusEl.classList.remove("show"); }, 4500);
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
/* ---------------- general tab: visual site map + live previews ---------------- */
var zoneObserver = null;
function stripHtmlAdmin(s){ return String(s==null?"":s).replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").replace(/^\s+|\s+$/g,""); }
function fmtTitleAdmin(txt){
  var t = stripHtmlAdmin(txt);
  var i = t.indexOf(" ");
  if (i < 0) return esc(t);
  return esc(t.slice(0, i)) + "<br><span class=\"grad\">" + esc(t.slice(i + 1)) + "</span>";
}
function fmtTickerAdmin(txt){
  var t = stripHtmlAdmin(txt);
  var p = t.split(" · ");
  if (p.length < 2) return esc(t);
  return "<b>" + esc(p[0]) + "</b> · " + esc(p.slice(1).join(" · "));
}
function paintOne(fgEl) {
  var kind = fgEl.getAttribute("data-pv");
  var pvBody = fgEl.querySelector(".pv__body");
  if (!kind || !pvBody) return;
  var bn = fgEl.querySelectorAll('[data-p$="Bn"]');
  function val(i) { return bn[i] ? bn[i].value : ""; }
  if (kind === "badge") pvBody.innerHTML = "<span>" + esc(stripHtmlAdmin(val(0)) || "—") + "</span>";
  else if (kind === "title") pvBody.innerHTML = val(0) ? fmtTitleAdmin(val(0)) : "—";
  else if (kind === "ticker") pvBody.innerHTML = val(0)
    ? '<span class="live">Live</span>' + fmtTickerAdmin(val(0))
    : '<span style="opacity:.55">খালি আছে — টিকারে দেখাবে না</span>';
  else if (kind === "chips") pvBody.innerHTML = [val(0), val(1), val(2)].filter(Boolean)
    .map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") || "—";
  else pvBody.textContent = val(0) || "—";
}
function paintPreviews() {
  body.querySelectorAll(".fg[data-pv]").forEach(function (fgEl) { paintOne(fgEl); });
}
function watchGeneralZones() {
  if (zoneObserver) zoneObserver.disconnect();
  if (!("IntersectionObserver" in window)) return;
  zoneObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var z = en.target.getAttribute("data-zone");
      body.querySelectorAll(".sm__zone").forEach(function (b) {
        b.classList.toggle("on", b.getAttribute("data-zone") === z);
      });
    });
  }, { rootMargin: "-30% 0px -55% 0px" });
  body.querySelectorAll(".fg[data-zone]").forEach(function (el) { zoneObserver.observe(el); });
}
/* ---------------- Google Sheet (Teams / Matches / Players source) ---------------- */
var SHEET_ID = "18Lig7KXuxcvoX_mlNqK1M7Jbt3wHfK3mNHumdzaUYUI";
var SHEET_URL = "https://docs.google.com/spreadsheets/d/" + SHEET_ID + "/edit?usp=sharing";
/* main.js-er moto: gviz "Running" khali kore dito, tai export endpoint (gid diye) */
var SHEET_GIDS = { Teams: "1850422139", Matches: "2126766161", Players: "1796770237", Gallery: "1759351745", News: "481287219", Committee: "546109864" };
var sheetGallery = []; /* Gallery tab-er row (image, headline, title) — admin-e shudhu dekha jay */
var sheetNews = []; /* News tab-er row (image, group, title, details) — admin-e shudhu dekha jay */
var sheetCommittee = []; /* Committee tab-er row (photo, name, role, details) — admin-e shudhu dekha jay */
var SHEET_BASE = (typeof window !== "undefined" && window.__MPL_SHEET_BASE) || null;
function sheetUrlAdmin(tab){
  if (SHEET_BASE) return SHEET_BASE + tab + "&_=" + Date.now();
  return "https://docs.google.com/spreadsheets/d/" + SHEET_ID + "/export?format=csv&gid=" + SHEET_GIDS[tab] + "&_=" + Date.now();
}
var sheetStatus = "bundled";
var sheetWarnings = [];
var sheetPainted = {}; /* kon tab Sheet-load-er por ekbar re-render hoyeche — na hole resolved promise-er .then nijeke bar bar dake ar page freeze kore */
var sheetPromise = null;
var sheetMotmNames = {};
function parseCSVAdmin(text){
  var rows = [], row = [], cur = "", q = false;
  for (var i = 0; i < text.length; i++){
    var ch = text[i];
    if (q){
      if (ch === '"'){ if (text[i + 1] === '"'){ cur += '"'; i++; } else q = false; }
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ","){ row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r"){
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur); cur = ""; rows.push(row); row = [];
    } else cur += ch;
  }
  if (cur !== "" || row.length){ row.push(cur); rows.push(row); }
  return rows.filter(function(r){ return r.length > 1 || (r[0] !== undefined && String(r[0]).trim() !== ""); });
}
/* main.js-er moto: column-er nam header theke na niye nirdishto obosthan theke neoa hoy (gviz header bodle dite pare) */
function csvObjectsAdmin(text, fixed){
  var rows = parseCSVAdmin(String(text).replace(/^\uFEFF/, ""));
  if (rows.length < 2) return [];
  var head = fixed || rows[0].map(function(h){ return String(h).trim().toLowerCase(); });
  return rows.slice(1).map(function(r){
    var o = {};
    head.forEach(function(h, i){ o[h] = (r[i] === undefined ? "" : String(r[i]).trim()); });
    return o;
  });
}
function sheetNumAdmin(v, dflt){ var n = parseInt(v, 10); return isNaN(n) ? dflt : n; }
function sheetBoolAdmin(v){ v = String(v).trim().toLowerCase(); return v === "true" || v === "1" || v === "yes"; }
function sheetRunningAdmin(v){ return String(v).trim().toLowerCase() === "running"; }
function normGroupAdmin(v){
  var s = String(v == null ? "" : v).trim().toUpperCase();
  s = s.replace(/^\s*GROUP\s*/,"").replace(/\s+GROUP\s*$/,"").replace(/^\s*গ্রুপ\s*/,"").trim();
  return s;
}
function buildSheetTeamsAdmin(rows){
  var out = [];
  rows.forEach(function(r){
    if (!r.code || !r.name) return;
    out.push({ name: r.name, code: r.code, short: r.short || r.name, c1: r.color1 || "#888888", c2: r.color2 || "#555555", est: r.name_bn || r.name, logo: r.logo || "", group: normGroupAdmin(r.group) });
  });
  return out;
}
function buildSheetPlayersAdmin(rows){
  var squads = {};
  rows.forEach(function(r){
    if (!r.team_code || !r.name) return;
    var arr = squads[r.team_code] || (squads[r.team_code] = []);
    arr.push({ id: r.team_code + arr.length, name: r.name, pos: (r.position || "MF").toUpperCase(), num: sheetNumAdmin(r.number, 0), g: sheetNumAdmin(r.goals, 0), photo: driveDirectAdmin(r.photo) });
  });
  return squads;
}
function findSheetPlayerAdmin(squads, codes, name){
  if (!name) return null;
  for (var i = 0; i < codes.length; i++){
    var arr = squads[codes[i]] || [];
    for (var j = 0; j < arr.length; j++) if (arr[j].name === name) return { p: arr[j], team: codes[i] };
  }
  return null;
}
function buildSheetMatchesAdmin(rows, squads){
  var rounds = [], meta = [], motm = [];
  sheetMotmNames = {};
  var keys = {}; /* round-er cell-er value (number ba text) -> round index; Sheet-er order-ei round sajbe */
  rows.forEach(function(r){
    if (!r.home || !r.away) return;
    var key = String(r.round == null ? "" : r.round).trim();
    if (!key) return;
    var ri;
    if (Object.prototype.hasOwnProperty.call(keys, key)) ri = keys[key];
    else { ri = rounds.length; keys[key] = ri; rounds.push([]); meta.push({ d: "", e: "", label: "" }); }
    if (r.date_bn) meta[ri].d = r.date_bn;
    if (r.date_en) meta[ri].e = r.date_en;
    if (!/^\d+$/.test(key)) meta[ri].label = key; /* text round — jemon "Semi Final" — label hisebe dekhabe */
    var played = sheetBoolAdmin(r.played);
    var live = sheetRunningAdmin(r.played);
    var m = { h: r.home, a: r.away, hg: (played || live) ? sheetNumAdmin(r.home_goals, 0) : null, ag: (played || live) ? sheetNumAdmin(r.away_goals, 0) : null, played: played, live: live, time: r.time || "" };
    rounds[ri].push(m);
    if (played && r.motm){
      var f = findSheetPlayerAdmin(squads, [r.home, r.away], r.motm);
      if (f){ motm.push({ round: ri + 1, home: r.home, away: r.away, hg: m.hg, ag: m.ag, player: f.p.id, team: f.team }); sheetMotmNames[(ri + 1) + "-" + r.home + "-" + r.away] = r.motm; }
    }
  });
  return { rounds: rounds, meta: meta, motm: motm };
}
function ensureSheet(){
  if (sheetPromise) return sheetPromise;
  sheetPromise = Promise.all([
    fetch(sheetUrlAdmin("Teams")).then(function(r){ if (!r.ok) throw new Error("x"); return r.text(); }).then(function(t){ return csvObjectsAdmin(t, ["code","name","short","name_bn","color1","color2","logo","group"]); }).catch(function(){ return null; }),
    fetch(sheetUrlAdmin("Matches")).then(function(r){ if (!r.ok) throw new Error("x"); return r.text(); }).then(function(t){ return csvObjectsAdmin(t, ["round","date_bn","date_en","home","away","home_goals","away_goals","played","motm","time"]); }).catch(function(){ return null; }),
    fetch(sheetUrlAdmin("Players")).then(function(r){ if (!r.ok) throw new Error("x"); return r.text(); }).then(function(t){ return csvObjectsAdmin(t, ["team_code","name","position","number","goals","photo"]); }).catch(function(){ return null; }),
    fetch(sheetUrlAdmin("Gallery")).then(function(r){ if (!r.ok) throw new Error("x"); return r.text(); }).then(function(t){ return csvObjectsAdmin(t, ["image","headline","title"]); }).catch(function(){ return null; }),
    fetch(sheetUrlAdmin("News")).then(function(r){ if (!r.ok) throw new Error("x"); return r.text(); }).then(function(t){ return csvObjectsAdmin(t, ["image","group","title","details"]); }).catch(function(){ return null; }),
    fetch(sheetUrlAdmin("Committee")).then(function(r){ if (!r.ok) throw new Error("x"); return r.text(); }).then(function(t){ return csvObjectsAdmin(t, ["photo","name","role","details"]); }).catch(function(){ return null; })
  ]).then(function(parts){
    var n = 0;
    var teams = parts[0] ? buildSheetTeamsAdmin(parts[0]) : [];
    var squads = parts[2] ? buildSheetPlayersAdmin(parts[2]) : {};
    var mm = parts[1] ? buildSheetMatchesAdmin(parts[1], squads) : { rounds: [], meta: [], motm: [] };
    sheetGallery = (parts[3] || []).filter(function(r){ return String(r.image || "").trim() !== ""; });
    sheetNews = (parts[4] || []).filter(function(r){ return String(r.title || "").trim() !== "" || String(r.details || "").trim() !== ""; });
    sheetCommittee = (parts[5] || []).filter(function(r){ return String(r.name || "").trim() !== ""; });
    if (teams.length){ state.DATA.teams = teams; n++; }
    if (Object.keys(squads).length){ state.DATA.squads = squads; n++; }
    if (mm.rounds.length){ state.DATA.rounds = mm.rounds; state.DATA.motm = mm.motm; if (mm.meta.length) state.ROUND_META = mm.meta; n++; }
    sheetStatus = n === 3 ? "live" : (n > 0 ? "partial" : "bundled");
    /* Teams tab-e nei emon code Matches/Players-e thakle warning */
    var known = {};
    (state.DATA.teams || []).forEach(function(t){ known[t.code] = true; });
    var missing = {};
    (state.DATA.rounds || []).forEach(function(rd){ rd.forEach(function(m){ if (!known[m.h]) missing[m.h] = true; if (!known[m.a]) missing[m.a] = true; }); });
    Object.keys(state.DATA.squads || {}).forEach(function(c){ if (!known[c]) missing[c] = true; });
    sheetWarnings = Object.keys(missing);
    return sheetStatus;
  }).catch(function(){ sheetStatus = "bundled"; return sheetStatus; });
  return sheetPromise;
}
function sheetBanner(){
  var ok = sheetStatus === "live";
  var warn = sheetWarnings.length ?
    '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:#fff4d6;color:#7a4a00;font-size:13px;line-height:1.5"><b>সতর্কতা:</b> এই কোডগুলো Matches/Players-এ আছে কিন্তু Teams tab-এ নেই: <b>' + sheetWarnings.map(esc).join(", ") + '</b>। টিমের কোড বদলালে সব tab-এ (Teams, Matches, Players) একই কোড রাখতে হবে — না হলে ওই টিমের ম্যাচ টেবিলে ধরা হবে না।</div>' : "";
  return '<div class="notice" style="margin:0 0 16px">' +
    (ok ? 'এই ডেটা <b>Google Sheet</b> থেকে লাইভ আসছে — এখানে এডিট করা যাবে না। Sheet-এ বদলালে সাইটে নিজে থেকেই বদলে যাবে।'
        : 'এই ডেটা <b>Google Sheet</b> থেকে আসার কথা — কিন্তু Sheet-এ পৌঁছানো যাচ্ছে না, তাই নিচে আগের ডেটা দেখাচ্ছে।') +
    warn +
    '<br><a class="top__link" style="margin-top:10px;display:inline-flex" href="' + SHEET_URL + '" target="_blank" rel="noopener">Google Sheet খুলুন ↗</a></div>';
}
function playerNameById(id){
  var codes = Object.keys(state.DATA.squads);
  for (var i = 0; i < codes.length; i++){
    var arr = state.DATA.squads[codes[i]];
    for (var j = 0; j < arr.length; j++) if (arr[j].id === id) return arr[j].name;
  }
  return "";
}

function renderGeneral() {
  var S = state.SITE;
  function pair(bnLabel, enLabel, bnPath, enPath, textarea) {
    var t = textarea ? "textarea" : "text";
    return '<div class="grid2">' + F(bnLabel, bnPath, { type: t }) + F(enLabel, enPath, { type: t }) + '</div>';
  }
  function fg(zone, where, inner, pv) {
    return '<div class="fg" data-zone="' + zone + '"' + (pv ? ' data-pv="' + pv + '"' : "") + ">" +
      '<span class="where"><i></i>' + where + "</span>" + inner +
      (pv ? '<div class="pv pv--' + pv + '"><div class="pv__tag">সাইটে যেমন দেখাবে (বাংলা)</div><div class="pv__body"></div></div>' : "") +
      "</div>";
  }
  body.innerHTML =
    '<div class="card sitemap"><h2>সাইটের মানচিত্র</h2><p class="hint">নিচের ছকটা আসল সাইটের ছোট ছবি — কোন লেখাটা সাইটের কোথায় দেখায়, এখানেই বোঝা যাবে। যেকোনো বাক্সে ক্লিক করলে সেই এডিটের জায়গায় নিয়ে যাবে।</p>' +
    '<div class="sm__page">' +
      '<button type="button" class="sm__zone sm__ticker" data-zone="ticker"><b class="sm__dot"></b>লাইভ ব্যানার (টিকার)<span>সাইটের একদম উপরে — স্ক্রল করা লেখা</span></button>' +
      '<button type="button" class="sm__zone" data-zone="header">হেডার — লিগের নাম<span>লোগোর পাশে, সাইটের উপরে</span></button>' +
      '<div class="sm__hero">' +
        '<button type="button" class="sm__zone" data-zone="badge">হিরো ব্যাজ<span>হিরোর উপরে — ছোট পিল</span></button>' +
        '<button type="button" class="sm__zone" data-zone="title">হিরো টাইটেল<span>হিরোর বড় শিরোনাম</span></button>' +
        '<button type="button" class="sm__zone" data-zone="text">হিরো লেখা<span>টাইটেলের নিচের পরিচিতি লেখা</span></button>' +
        '<button type="button" class="sm__zone" data-zone="info">মাঠ · তারিখ · ট্রফি<span>হিরোর নিচে — তথ্য চিপ</span></button>' +
      "</div>" +
      '<button type="button" class="sm__zone sm__footer" data-zone="footer">ফুটার<span>পেজের নিচে — ফুটার লেখা, ভেন্যু, কপিরাইট</span></button>' +
    "</div></div>" +
    '<div class="card"><h2>সাধারণ তথ্য</h2><p class="hint">সাইটে মোট ' + state.DATA.teams.length + "টি টিম · " +
    state.DATA.rounds.length + " রাউন্ড · " + (state.DATA.rounds.length * (state.DATA.rounds[0] || []).length) +
    "টি ম্যাচ · " + Object.keys(state.DATA.squads).reduce(function (s, c) { return s + state.DATA.squads[c].length; }, 0) +
    " জন খেলোয়াড়। বাংলা (bn) ও ইংরেজি (en) দুটোই বদলাতে পারবেন। প্রতিটা এডিটের উপরে লেখা আছে সেটা সাইটের কোথায় দেখাবে, আর নিচের প্রিভিউতে লেখার সঙ্গে সঙ্গে দেখতে পারবেন।</p>" +
    section("লিগের নাম ও হিরো",
      fg("header", "কোথায়: হেডার — লোগোর পাশে (ফুটারেও দেখায়)", pair("লিগের নাম (বাংলা)", "League name (English)", "SITE.brandNameBn", "SITE.brandNameEn"), "brand") +
      fg("title", "কোথায়: হিরো — বড় শিরোনাম", pair("হিরো টাইটেল (বাংলা)", "Hero title (English)", "SITE.heroTitleBn", "SITE.heroTitleEn", true), "title") +
      fg("text", "কোথায়: হিরো — টাইটেলের নিচের লেখা", pair("হিরো লেখা (বাংলা)", "Hero text (English)", "SITE.heroTextBn", "SITE.heroTextEn", true), "text") +
      fg("badge", "কোথায়: হিরো — শিরোনামের উপরের পিল", pair("হিরো ব্যাজ (বাংলা)", "Hero badge (English)", "SITE.heroBadgeBn", "SITE.heroBadgeEn"), "badge")) +
    section("মাঠ ও সময়",
      fg("info", "কোথায়: হিরো — নিচের তথ্য চিপ", pair("মাঠ (বাংলা)", "Ground (English)", "SITE.heroGroundBn", "SITE.heroGroundEn") +
        pair("শুরুর তারিখ (বাংলা)", "Start date (English)", "SITE.heroStartBn", "SITE.heroStartEn") +
        pair("ট্রফি (বাংলা)", "Trophy (English)", "SITE.heroTrophyBn", "SITE.heroTrophyEn"), "chips") +
      fg("footer", "কোথায়: ফুটার — নিচের লাইন", pair("ফুটার — ভেন্যু (বাংলা)", "Footer — venue (English)", "SITE.footerVenueBn", "SITE.footerVenueEn"), "text")) +
    section("ফুটার ও কপিরাইট",
      fg("footer", "কোথায়: ফুটার — বাম দিকের লেখা", pair("ফুটার লেখা (বাংলা)", "Footer text (English)", "SITE.footerAboutBn", "SITE.footerAboutEn", true), "footer") +
      fg("footer", "কোথায়: পেজের একদম নিচে", pair("কপিরাইট (বাংলা)", "Copyright (English)", "SITE.copyrightBn", "SITE.copyrightEn"), "copy")) +
    section("লাইভ ব্যানার (টিকার)",
      fg("ticker", "কোথায়: সাইটের উপরে — লাইভ ব্যানারে সবার আগে", pair("ঘোষণা (বাংলা)", "Announcement (English)", "SITE.announcementBn", "SITE.announcementEn", true), "ticker") +
      '<p class="hint">উপরের ঘোষণা লিখলে সাইটের উপরের লাইভ ব্যানারে (টিকার) সবার আগে দেখাবে। খালি রাখলে দেখাবে না।</p>' +
      fg("ticker", "কোথায়: লাইভ ব্যানার — ঘোষণার পরের লেখা", pair("টিকার শেষ লেখা (বাংলা)", "Ticker line (English)", "SITE.tickerSeasonBn", "SITE.tickerSeasonEn"), "ticker")) +
    "</div>";
  paintPreviews();
  watchGeneralZones();
}

function renderTeams() {
  body.innerHTML = '<div class="card"><h2>টিম</h2>' + sheetBanner() + '<div id="sheetTeams"><p class="hint">Sheet থেকে লোড হচ্ছে…</p></div></div>';
  ensureSheet().then(function(){
    if (curTab !== "teams") return;
    var el = document.getElementById("sheetTeams");
    if (!el) return;
    el.innerHTML = state.DATA.teams.map(function(t){
      return '<div class="match"><div class="match__head"><span class="team-tag">' + (t.logo ? '<img src="../assets/images/teams/' + esc(t.logo) + '" alt="" style="width:34px;height:34px;object-fit:contain;background:#fff;border-radius:8px;vertical-align:middle;margin-right:8px">' : '') + '<span class="dot" style="background:' + esc(t.c1) + '"></span>' +
        esc(t.name) + ' <span class="pill">' + t.code + '</span>' + (t.group ? ' <span class="pill">গ্রুপ ' + esc(t.group) + '</span>' : '') + '</span><span class="pill">' + esc(t.est) + '</span></div>' +
        '<div style="font-size:13px;color:#5b5f77">ছোট নাম: ' + esc(t.short) + ' · রং: ' + esc(t.c1) + ' / ' + esc(t.c2) + '</div></div>';
    }).join("");
  });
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
  var rounds = state.DATA.rounds;
  var opts = "";
  for (var r = 1; r <= rounds.length; r++){
    var lbl = (state.ROUND_META[r - 1] && state.ROUND_META[r - 1].label) || ("রাউন্ড " + r);
    opts += '<option value="' + r + '"' + (r === curRound ? " selected" : "") + '>' + esc(lbl) + '</option>';
  }
  var rd = rounds[curRound - 1] || [];
  var meta = state.ROUND_META[curRound - 1] || { d: "", e: "" };
  var html = '<div class="card"><h2>ম্যাচ ও স্কোর</h2>' + sheetBanner() +
    '<p class="hint">এখন পর্যন্ত <b>' + playedRounds() + ' রাউন্ড</b> শেষ হয়েছে। স্কোর বদলাতে Google Sheet-এর Matches tab-এ বদলান।</p>' +
    '<div class="field" style="margin-bottom:14px"><label>রাউন্ড</label><select id="roundSel" class="sel-lg">' + opts + '</select></div>' +
    '<p class="hint">তারিখ: <b>' + esc(meta.d || meta.e || "—") + '</b></p>';
  rd.forEach(function (m, mi) {
    var entry = motmEntryFor(curRound - 1, mi, m);
    var motmName = sheetMotmNames[(curRound) + "-" + m.h + "-" + m.a] || (entry ? playerNameById(entry.player) : "");
    html += '<div class="match"><div class="match__head"><b>ম্যাচ ' + (mi + 1) + '</b>' +
      '<span class="pill' + (m.played ? " live" : "") + '">' + (m.live ? "লাইভ" : (m.played ? "খেলা হয়েছে" : "আসন্ন")) + '</span></div>' +
      '<div style="font-size:15px;font-weight:800">' + esc(teamByCode(m.h).name) + ' <span style="color:#e4003b">' + ((m.played || m.live) ? (m.hg + " – " + m.ag) : "vs") + '</span> ' + esc(teamByCode(m.a).name) + '</div>' +
      (m.time ? '<div style="font-size:13px;color:#5b5f77;margin-top:6px">সময়: <b>' + esc(m.time) + '</b></div>' : "") +
      (motmName ? '<div style="font-size:13px;color:#5b5f77;margin-top:6px">ম্যান অব দ ম্যাচ: <b>' + esc(motmName) + '</b></div>' : "") +
      '</div>';
  });
  body.innerHTML = html + '</div>';
  document.getElementById("roundSel").addEventListener("change", function (e) {
    curRound = parseInt(e.target.value, 10);
    renderMatches();
  });
  ensureSheet().then(function(){
    if (curTab === "matches" && !sheetPainted.matches){ sheetPainted.matches = true; renderMatches(); }
  });
}

function renderPlayers() {
  var opts = state.DATA.teams.map(function (t) {
    return '<option value="' + t.code + '"' + (t.code === curTeam ? " selected" : "") + '>' + esc(t.name) + '</option>';
  }).join("");
  var squad = state.DATA.squads[curTeam] || [];
  /* bundled demo team-er code (GPU) diye suru hole Sheet-er team-e nei — prothom team-e firiye nao */
  if (!state.DATA.teams.some(function (t) { return t.code === curTeam; })) {
    curTeam = (state.DATA.teams[0] || {}).code || curTeam;
    squad = state.DATA.squads[curTeam] || [];
  }
  var rows = squad.map(function (p) {
    var ph = p.photo ? '<img src="' + esc(p.photo) + '" alt="" style="width:36px;height:36px;border-radius:50%;object-fit:cover;display:block">' : '<span style="color:#8a8fa6">—</span>';
    return '<tr><td>' + ph + '</td><td>' + esc(p.name) + '</td><td>' + esc(p.pos) + '</td><td style="text-align:center">' + p.num + '</td><td style="text-align:center">' + (p.g || 0) + '</td></tr>';
  }).join("");
  body.innerHTML = '<div class="card"><h2>খেলোয়াড়</h2>' + sheetBanner() +
    '<p class="hint">নাম, পজিশন, জার্সি নম্বর ও গোল — সব Google Sheet-এর Players tab থেকে আসে। গোল বদলালে টপ স্কোরার নিজে থেকেই বদলে যাবে। ছবি দিতে Players tab-এর photo কলামে Drive-এর লিংক (বা সরাসরি ছবির লিংক) বসান — "Anyone with the link" করে শেয়ার করতে হবে।</p>' +
    '<div class="field" style="margin-bottom:14px"><label>টিম</label><select id="teamSel" class="sel-lg">' + opts + '</select></div>' +
    '<div style="overflow-x:auto"><table class="pl"><thead><tr><th>ছবি</th><th>নাম</th><th>পজিশন</th><th>নম্বর</th><th>গোল</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  document.getElementById("teamSel").addEventListener("change", function (e) {
    curTeam = e.target.value;
    renderPlayers();
  });
  ensureSheet().then(function(){
    if (curTab === "players" && !sheetPainted.players){ sheetPainted.players = true; renderPlayers(); }
  });
}

/* News ekhon Google Sheet-er News tab theke ase — admin-e shudhu dekha jay, edit Sheet-e korte hoy.
   Sheet-er News tab khali thakle site-e ager bundled khoborguloi dekhabe. */
function renderNews() {
  var rows = sheetNews.map(function (n, i) {
    return '<div class="match"><div class="match__head"><b>খবর ' + (i + 1) + '</b>' +
      (n.group ? '<span class="pill">' + esc(n.group) + '</span>' : '') + '</div>' +
      '<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">' +
      (n.image ? '<img src="' + esc(driveDirectAdmin(n.image)) + '" alt="" style="width:150px;height:110px;object-fit:cover;border-radius:10px;background:#eee">' : '') +
      '<div style="flex:1;min-width:200px;font-size:14px;line-height:1.7"><b>' + esc(n.title || "—") + '</b>' +
      (n.details ? '<br><span style="color:#5b5f77;white-space:pre-line">' + esc(n.details) + '</span>' : '') +
      (n.image ? '<br><span style="font-size:12px;color:#8a8fa6;word-break:break-all">' + esc(n.image) + '</span>' : '') + '</div></div></div>';
  }).join("");
  body.innerHTML = '<div class="card"><h2>নিউজ</h2>' + sheetBanner() +
    '<p class="hint">ছবি, group, শিরোনাম আর details — সব Google Sheet-এর News tab থেকে আসে। নতুন খবর দিতে Sheet-এ image কলামে Drive-এর লিংক (বা সরাসরি ছবির লিংক), group (যেমন: ঘোষণা / ম্যাচ রিপোর্ট), title আর details লিখুন — ১ মিনিটে সাইটে দেখাবে। Drive-এর ছবি "Anyone with the link" করে শেয়ার করতে হবে। ছবি না দিলেও চলবে — তখন রঙিন কার্ড দেখাবে।</p>' +
    (rows || '<p class="hint">News tab-এ এখনো কোনো খবর নেই — Sheet-এ image, group, title, details বসান। ততক্ষণ সাইটে আগের খবরগুলোই দেখাবে।</p>') + '</div>';
  ensureSheet().then(function(){
    if (curTab === "news" && !sheetPainted.news){ sheetPainted.news = true; renderNews(); }
  });
}

/* Gallery ekhon Google Sheet-er Gallery tab theke ase — admin-e shudhu dekha jay, edit Sheet-e korte hoy */
function driveDirectAdmin(u){
  var s = String(u || "").trim();
  if (!s) return "";
  var m = s.match(/\/file\/d\/([A-Za-z0-9_-]+)/) || s.match(/[?&]id=([A-Za-z0-9_-]+)/) || s.match(/\/d\/([A-Za-z0-9_-]+)/);
  if (m) return "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w400";
  return s;
}
function renderGallery() {
  var rows = sheetGallery.map(function (g, i) {
    return '<div class="match"><div class="match__head"><b>ছবি ' + (i + 1) + '</b></div>' +
      '<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">' +
      '<img src="' + esc(driveDirectAdmin(g.image)) + '" alt="" style="width:150px;height:110px;object-fit:cover;border-radius:10px;background:#eee">' +
      '<div style="flex:1;min-width:200px;font-size:14px;line-height:1.7"><b>' + esc(g.headline || "—") + '</b><br><span style="color:#5b5f77">' + esc(g.title || "") + '</span>' +
      '<br><span style="font-size:12px;color:#8a8fa6;word-break:break-all">' + esc(g.image || "") + '</span></div></div></div>';
  }).join("");
  body.innerHTML = '<div class="card"><h2>গ্যালারি</h2>' + sheetBanner() +
    '<p class="hint">ছবি, headline আর title — সব Google Sheet-এর Gallery tab থেকে আসে। নতুন ছবি দিতে Sheet-এ image কলামে Drive-এর লিংক (বা সরাসরি ছবির লিংক), headline আর title লিখুন — ১ মিনিটে সাইটে দেখাবে। Drive-এর ছবি "Anyone with the link" করে শেয়ার করতে হবে।</p>' +
    (rows || '<p class="hint">Gallery tab-এ এখনো কোনো ছবি নেই — Sheet-এ image, headline, title বসান। ততক্ষণ সাইটে আগের ছবিগুলোই দেখাবে।</p>') + '</div>';
  ensureSheet().then(function(){
    if (curTab === "gallery" && !sheetPainted.gallery){ sheetPainted.gallery = true; renderGallery(); }
  });
}

/* Committee ekhon Google Sheet-er Committee tab theke ase — admin-e shudhu dekha jay, edit Sheet-e korte hoy */
function renderCommittee() {
  var rows = sheetCommittee.map(function (m, i) {
    return '<div class="match"><div class="match__head"><b>সদস্য ' + (i + 1) + '</b>' +
      (m.role ? '<span class="pill">' + esc(m.role) + '</span>' : '') + '</div>' +
      '<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">' +
      (m.photo ? '<img src="' + esc(driveDirectAdmin(m.photo)) + '" alt="" style="width:96px;height:96px;object-fit:cover;border-radius:50%;background:#eee">' : '') +
      '<div style="flex:1;min-width:200px;font-size:14px;line-height:1.7"><b>' + esc(m.name || "—") + '</b>' +
      (m.details ? '<br><span style="color:#5b5f77;white-space:pre-line">' + esc(m.details) + '</span>' : '') +
      (m.photo ? '<br><span style="font-size:12px;color:#8a8fa6;word-break:break-all">' + esc(m.photo) + '</span>' : '') + '</div></div></div>';
  }).join("");
  body.innerHTML = '<div class="card"><h2>কমিটি</h2>' + sheetBanner() +
    '<p class="hint">ছবি, নাম, পদবি আর পরিচয় — সব Google Sheet-এর Committee tab থেকে আসে। নতুন সদস্য দিতে Sheet-এ photo কলামে Drive-এর লিংক (বা সরাসরি ছবির লিংক), name, role (যেমন: সভাপতি / আহ্বায়ক) আর details লিখুন — ১ মিনিটে সাইটে দেখাবে। Drive-এর ছবি "Anyone with the link" করে শেয়ার করতে হবে। ছবি না দিলেও চলবে — তখন নামের initial দেখাবে।</p>' +
    (rows || '<p class="hint">Committee tab-এ এখনো কোনো সদস্য নেই — Sheet-এ photo, name, role, details বসান। ততক্ষণ সাইটে "কমিটির সদস্যদের তথ্য শীঘ্রই আসছে" দেখাবে।</p>') + '</div>';
  ensureSheet().then(function(){
    if (curTab === "committee" && !sheetPainted.committee){ sheetPainted.committee = true; renderCommittee(); }
  });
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
  players: renderPlayers, news: renderNews, gallery: renderGallery, committee: renderCommittee, champs: renderChamps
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
  if (sheetStatus !== "bundled") return; /* MOTM ekhon Sheet theke ase */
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

/* general tab: live preview while typing + sitemap jump */
body.addEventListener("input", function (e) {
  if (curTab !== "general" || !e.target.closest) return;
  var fgEl = e.target.closest(".fg");
  if (fgEl && fgEl.getAttribute("data-pv")) paintOne(fgEl);
});
body.addEventListener("click", function (e) {
  if (!e.target.closest) return;
  var z = e.target.closest(".sm__zone");
  if (!z) return;
  var target = body.querySelector('.fg[data-zone="' + z.getAttribute("data-zone") + '"]');
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.remove("flash");
  void target.offsetWidth;
  target.classList.add("flash");
});

/* floating save button: same save, always visible; amber dot = unsaved changes */
var fab = document.getElementById("btnSave");
var fabDot = document.getElementById("fabDot");
var fabTimer = null;
function markDirty() { if (fabDot) fabDot.hidden = false; }
function doSave() {
  try {
    collectAll();
    localStorage.setItem("mpl-admin-data", JSON.stringify(state));
    setStatus("সংরক্ষিত হয়েছে ✓ — সাইটে গিয়ে দেখুন, এই ব্রাউজারে বদলটা দেখাবে।");
    if (fabDot) fabDot.hidden = true;
    if (fab) {
      fab.classList.add("saved");
      fab.firstChild.textContent = "সংরক্ষিত ✓ ";
      clearTimeout(fabTimer);
      fabTimer = setTimeout(function () {
        fab.classList.remove("saved");
        fab.firstChild.textContent = "সংরক্ষণ করুন";
      }, 2000);
    }
  } catch (e) {
    setStatus("সংরক্ষণ হয়নি: " + e.message, true);
  }
}
document.getElementById("btnSave").addEventListener("click", doSave);
document.addEventListener("keydown", function (e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); doSave(); }
});
body.addEventListener("input", markDirty);
body.addEventListener("change", markDirty);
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
ensureSheet().then(function(){
  if (curTab === "general" || curTab === "teams" || curTab === "matches" || curTab === "players"){
    if (!sheetPainted[curTab]){ sheetPainted[curTab] = true; RENDER[curTab](); }
  }
});
})();
