

/* ================= main ================= */
(function(){
"use strict";

/* ---------------- theme + language ---------------- */
var LANG = (function(){ try{ var l=localStorage.getItem('mpl-lang'); return (l==='en'||l==='bn') ? l : 'bn'; }catch(e){ return 'bn'; } })();
var I18N = {
bn: {
brandName:"মোল্লাপাড়া প্রিমিয়ার লিগ", brandSub:"সিজন ৪ · ২০২৬", navStandings:"স্ট্যান্ডিংস", navFixtures:"ফিক্সচার", navResults:"ফলাফল", navTeams:"টিমস", navNews:"নিউজ", navGallery:"গ্যালারি", navCommittee:"কমিটি", navStats:"পরিসংখ্যান", navArchive:"আর্কাইভ",
liveScore:"লাইভ স্কোর", heroBadge:"● সিজন ৪ · ২০২৬", heroTitle:'মোল্লাপাড়া প্রিমিয়ার লিগ',
heroText:"প্রতি বছর আমাদের সোসাইটির বার্ষিক ফুটবল টুর্নামেন্ট — এবার সিজন ৪। ১২টি দল, ২ রাউন্ড, ৩০টি ম্যাচ। দর্শক হিসেবে থাকুন, লাইভ স্কোর দেখুন, এবং চ্যাম্পিয়ন দলের স্বীকৃতি নিন।",
heroGround:"মাঠঃ সোসাইটি ফিল্ড, বটমোক", heroStart:"শুরুঃ ১৬ ডিসেম্বর ২০২৬", heroTrophy:"ট্রফিঃ সোসাইটি কাপ",
standingsTitle:'স্ট্যান্ডিংস<small>সিজন ৪ · ১২টি দল</small>', seeAllResults:"সব ফলাফল দেখুন →", leagueTable:"লিগ টেবিল", club:"ক্লাব", form:"ফর্ম",
legendTitle:'<i style="background:linear-gradient(140deg,#ffc400,#ff7a00)"></i>টাইটল রেস / শ্যাম্পিয়ন', legendPlayoff:'<i style="background:linear-gradient(140deg,#7cc4ff,#00a9e0)"></i>প্লে-অফ', legendRelegation:'<i style="background:linear-gradient(140deg,#ff8fa3,#e4003b)"></i>রিলিগেশন',
topScorers:"টপ স্কোরার", fixturesTitle:'ফিক্সচার ও ফলাফল<small>রাউন্ড বেছে নিয়ে ম্যাচের বিস্তারিত দেখুন</small>', tabUpcoming:"আসন্ন ম্যাচ", tabResults:"ফলাফল", tabAll:"সব ফিক্সচার", tabLive:"লাইভ", live:"লাইভ", noLive:"এখন কোনো ম্যাচ লাইভ নেই", noUpcoming:"এই রাউন্ডে আর কোনো আসন্ন ম্যাচ নেই", noResults:"এই রাউন্ডে এখনো কোনো ফলাফল নেই",
teamsTitle:'টিমস ও প্লেয়ার<small>দলের প্রোফাইল, খেলোয়াড় তালিকা ও হেড-টু-হেড পরিসংখ্যান</small>', clickTeam:"টিমের নামে ক্লিক করে বিস্তারিত দেখুন", allTeams:"সব দল",
newsTitle:'টুর্নামেন্ট নিউজ<small>ম্যাচ রিপোর্ট, ঘোষণা ও সোসাইটির খবর</small>', seeAllNews:"সব খবর →", seeMore:"আরও দেখুন", seeLess:"কম দেখুন", readMore:"বিস্তারিত →",
galleryTitle:'গ্যালারি<small>ম্যাচের মুহূর্ত, ট্রফি ও বিজয়ী দলের ছবি</small>', galleryNote:"Season 3 · ফাইনাল উইকেন্ড",
committeeTitle:'কমিটি<small>টুর্নামেন্ট পরিচালনা কমিটি — যারা পুরো খেলা দেখাশোনা করেন</small>', committeeEmpty:"কমিটির সদস্যদের তথ্য শীঘ্রই আসছে।",
statsTitle:'পরিসংখ্যান<small>সিজন ৪-এর লাইভ ডেটা থেকে তৈরি</small>', goalsPerRound:"প্রতি রাউন্ডে গোল", wdl:"জয়-ড্র-হার", ptsProgression:"পয়েন্ট প্রগ্রেশন",
footerAbout:"আমাদের সোসাইটির বার্ষিক ফুটবল টুর্নামেন্টের অফিসিয়াল ওয়েবসাইট। ম্যাচ, ফলাফল, স্ট্যান্ডিংস ও সব আপডেট এক জায়গায়।",
footerTournament:"টুর্নামেন্ট", footerSite:"সাইট", footerChamps:"আগের চ্যাম্পিয়ন", copyright:"© ২০২৬ মোল্লাপাড়া প্রিমিয়ার লিগ — সব অধিকার সংরক্ষিত।", footerVenue:"সাইট: সোসাইটি কমপ্লেক্স, বটমোক · ম্যাচ ডে: শুক্রবার–রবিবার",
teams:"টিম", rounds:"রাউন্ড", matchesPlayed:"ম্যাচ খেলা", goals:"গোল", nextMatch:"পরবর্তী ম্যাচ", round:"রাউন্ড", date:"তারিখ", time:"সময়", ground:"মাঠ", societyField:"সোসাইটি ফিল্ড", season:"সিজন", season4:"সিজন ৪",
homeGround:"হোম: সোসাইটি ফিল্ড", motm:"ম্যান অব দ ম্যাচ", rating:"রেটিং", shots:"শট", passes:"পাস", passPct:"পাস %", played:"খেলা হয়েছে", upcoming:"আসন্ন", matches:"ম্যাচ", venueFull:"সোসাইটি ফিল্ড, বটমোক",
position:"অবস্থান", points:"পয়েন্ট", winLoss:"জয়-হার", topScorerLabel:"টপ স্কোরার:", playedLabel:"খেলা", won:"জয়", drawn:"ড্র", lost:"হার", goalsFor:"গোল করেছে", goalsAgainst:"গোল খেয়েছে",
h2h:"হেড-টু-হেড", squadList:"খেলোয়াড় তালিকা", totalGoals:"মোট গোল", win:"জয়", draw:"ড্র", loss:"হার",
tickerSeason:"সিজন ৪ · ১২ দল · ৩০ ম্যাচ · সোসাইটি কাপ"
},
en: {
brandName:"Mollapara Premier League", brandSub:"Season 4 · 2026", navStandings:"Standings", navFixtures:"Fixtures", navResults:"Results", navTeams:"Teams", navNews:"News", navGallery:"Gallery", navCommittee:"Committee", navStats:"Statistics", navArchive:"Archive",
liveScore:"Live Score", heroBadge:"● Season 4 · 2026", heroTitle:'Mollapara Premier League',
heroText:"Our society's annual football tournament — now in Season 4. 12 teams, 2 rounds, 30 matches. Come and watch, follow the live scores, and cheer for the champions.",
heroGround:"Ground: Society Field, Botmok", heroStart:"Starts: 16 December 2026", heroTrophy:"Trophy: Society Cup",
standingsTitle:'Standings<small>Season 4 · 12 teams</small>', seeAllResults:"See all results →", leagueTable:"League Table", club:"Club", form:"Form",
legendTitle:'<i style="background:linear-gradient(140deg,#ffc400,#ff7a00)"></i>Title race / Champions', legendPlayoff:'<i style="background:linear-gradient(140deg,#7cc4ff,#00a9e0)"></i>Play-offs', legendRelegation:'<i style="background:linear-gradient(140deg,#ff8fa3,#e4003b)"></i>Relegation',
topScorers:"Top Scorers", fixturesTitle:'Fixtures &amp; Results<small>Pick a round to see match details</small>', tabUpcoming:"Upcoming", tabResults:"Results", tabAll:"All Fixtures", tabLive:"Live", live:"Live", noLive:"No match is live right now", noUpcoming:"No upcoming matches left in this round", noResults:"No results in this round yet",
teamsTitle:'Teams &amp; Players<small>Team profiles, squad lists and head-to-head stats</small>', clickTeam:"Click a team to see details", allTeams:"All Teams",
newsTitle:'Tournament News<small>Match reports, announcements and society news</small>', seeAllNews:"All news →", seeMore:"See more", seeLess:"Show less", readMore:"Read more →",
galleryTitle:'Gallery<small>Match moments, the trophy and the winning teams</small>', galleryNote:"Season 3 · Final Weekend",
committeeTitle:'Committee<small>The organising committee running the whole tournament</small>', committeeEmpty:"Committee member details coming soon.",
statsTitle:'Statistics<small>Built from Season 4 live data</small>', goalsPerRound:"Goals per Round", wdl:"Win–Draw–Loss", ptsProgression:"Points Progression",
footerAbout:"The official website of our society's annual football tournament. Matches, results, standings and every update in one place.",
footerTournament:"Tournament", footerSite:"Site", footerChamps:"Previous Champions", copyright:"© 2026 Mollapara Premier League — All rights reserved.", footerVenue:"Venue: Society Complex, Botmok · Match days: Friday–Sunday",
teams:"Teams", rounds:"Rounds", matchesPlayed:"Matches played", goals:"Goals", nextMatch:"Next Match", round:"Round", date:"Date", time:"Time", ground:"Ground", societyField:"Society Field", season:"Season", season4:"Season 4",
homeGround:"Home: Society Field", motm:"Man of the Match", rating:"Rating", shots:"Shots", passes:"Passes", passPct:"Pass %", played:"Played", upcoming:"Upcoming", matches:"matches", venueFull:"Society Field, Botmok",
position:"Position", points:"Points", winLoss:"W-L", topScorerLabel:"Top scorer:", playedLabel:"Played", won:"Won", drawn:"Drawn", lost:"Lost", goalsFor:"Goals for", goalsAgainst:"Goals against",
h2h:"Head-to-Head", squadList:"Squad List", totalGoals:"Total Goals", win:"Win", draw:"Draw", loss:"Loss",
tickerSeason:"Season 4 · 12 teams · 30 matches · Society Cup"
}
};
/* ---------------- site text from data.js (admin panel-e edit kora jay) ---------------- */
if (typeof SITE !== "undefined") {
  [["brandName","brandNameBn","brandNameEn"],["heroBadge","heroBadgeBn","heroBadgeEn"],
   ["heroTitle","heroTitleBn","heroTitleEn"],["heroText","heroTextBn","heroTextEn"],
   ["heroGround","heroGroundBn","heroGroundEn"],["heroStart","heroStartBn","heroStartEn"],
   ["heroTrophy","heroTrophyBn","heroTrophyEn"],["footerAbout","footerAboutBn","footerAboutEn"],
   ["footerVenue","footerVenueBn","footerVenueEn"],["copyright","copyrightBn","copyrightEn"],
   ["tickerSeason","tickerSeasonBn","tickerSeasonEn"]].forEach(function(m){
    if (SITE[m[1]]) I18N.bn[m[0]] = SITE[m[1]];
    if (SITE[m[2]]) I18N.en[m[0]] = SITE[m[2]];
  });
}
/* ---------------- raw data -> site formatting (backend) ---------------- */
/* Data field-e sudhu raw text thake (kono HTML/CSS na); line-break, gradient
   ar bold ekhane code-e banano hoy. Browser-e purono save kora HTML thakleo clean hoye jabe. */
function stripHtml(s){ return String(s==null?"":s).replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").replace(/^\s+|\s+$/g,""); }
function fmtTitle(txt){
  var t = stripHtml(txt);
  var i = t.indexOf(" ");
  if (i < 0) return esc(t);
  return esc(t.slice(0, i)) + "<br><span class=\"grad\">" + esc(t.slice(i + 1)) + "</span>";
}
function fmtTicker(txt){
  var t = stripHtml(txt);
  var p = t.split(" · ");
  if (p.length < 2) return esc(t);
  return "<b>" + esc(p[0]) + "</b> · " + esc(p.slice(1).join(" · "));
}
["bn","en"].forEach(function(L){
  I18N[L].heroTitle = fmtTitle(I18N[L].heroTitle);
  I18N[L].tickerSeason = fmtTicker(I18N[L].tickerSeason);
  I18N[L].heroBadge = stripHtml(I18N[L].heroBadge);
  I18N[L].footerVenue = stripHtml(I18N[L].footerVenue);
});
function i18n(k){ var d=I18N[LANG]||I18N.bn; return (d[k]!==undefined ? d[k] : (I18N.bn[k]!==undefined ? I18N.bn[k] : k)); }
function applyStaticLang(){
  document.documentElement.lang = LANG==='en' ? 'en' : 'bn';
  document.querySelectorAll('[data-i18n]').forEach(function(el){ var v=i18n(el.getAttribute('data-i18n')); if(v!==undefined) el.textContent=v; });
  document.querySelectorAll('[data-i18n-html]').forEach(function(el){ var v=i18n(el.getAttribute('data-i18n-html')); if(v!==undefined) el.innerHTML=v; });
  var fm={'#standings':'navStandings','#fixtures':'navFixtures','#teams':'navTeams','#news':'navNews','#gallery':'navGallery'};
  Object.keys(fm).forEach(function(h){ document.querySelectorAll('footer a[href="'+h+'"]').forEach(function(a){ a.textContent=i18n(fm[h]); }); });
  document.querySelectorAll('.lang-switch button').forEach(function(b){ var on=b.getAttribute('data-lang')===LANG; b.classList.toggle('on',on); b.setAttribute('aria-pressed', on?'true':'false'); });
}

/* ---------------- helpers ---------------- */
var T = {}, ORDER = [];
function buildTeamIndex(){ T = {}; ORDER = []; (DATA.teams||[]).forEach(function(t){ T[t.code]=t; ORDER.push(t.code); }); }
buildTeamIndex();

function bn(n){ if(LANG==='en') return String(n); return String(n).replace(/[0-9]/g, function(d){ return "০১২৩৪৫৬৭৮৯"[d]; }); }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function grad(c){ return "linear-gradient(145deg," + c.c1 + " 0%, " + c.c2 + " 100%)"; }
function crest(code, cls){
  var t = T[code]||{c1:"#888",c2:"#555",code:"?"};
  if (t.logo) return '<span class="crest '+(cls||"")+' crest--img"><img src="assets/images/teams/'+esc(t.logo)+'" alt="'+esc(t.code)+'"></span>';
  return '<span class="crest '+(cls||"")+'" style="background:'+grad(t)+'">'+esc(t.code)+'</span>';
}
function teamName(code){ return (T[code]&&T[code].name) || code; }
function shortName(code){ return (T[code]&&T[code].short) || code; }




/* Hero ground (SITE.heroGround — admin-e bodlano jay) thekei sob jaygar ground dekhabe:
   next-match card, fixtures head, standings-er "Home" — ektai source, alada kore bodlate hoy na. */
function groundFull(){
  var s = stripHtml(i18n('heroGround') || "");
  s = s.replace(/^\s*(Ground|মাঠ)\s*[ঃ:]\s*/i, "");
  return s || i18n('venueFull');
}
function groundShort(){
  var f = groundFull();
  var i = f.indexOf(",");
  return (i > 0 ? f.slice(0, i) : f).trim() || i18n('societyField');
}
function matchTime(ri,mi,m){ if (m && m.time) return fmtSheetTime(m.time); return (LANG==='en'?TIMES_EN:TIMES)[(ri*2+mi) % TIMES.length]; }
/* Sheet-er time column-e somoy thakle setai bhasha onujayi sajiye dekhabe (16:30 ba 4:30 PM likhlei hobe);
   chena format na hole jemon ache temon-i dekhabe. */
function fmtSheetTime(v){
  var s = String(v || "").trim();
  var mm = s.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp][Mm])?$/);
  if (!mm) return s;
  var h = parseInt(mm[1], 10), min = mm[2], ap = mm[3] ? mm[3].toUpperCase() : null;
  var h24 = ap ? ((h % 12) + (ap === "PM" ? 12 : 0)) : h;
  if (h24 < 0 || h24 > 23) return s;
  var h12 = h24 % 12; if (h12 === 0) h12 = 12;
  if (LANG === "en") return h12 + ":" + min + " " + (h24 < 12 ? "AM" : "PM");
  var per = h24 < 4 ? "রাত" : h24 < 6 ? "ভোর" : h24 < 12 ? "সকাল" : h24 < 15 ? "দুপুর" : h24 < 19 ? "অপরাহ্ন" : "রাত";
  return bn(h12) + ":" + bn(min) + " " + per;
}
function fmtDate(meta){ if(!meta) return ""; return LANG==='en' ? (meta.e||meta.d||"") : (meta.d||meta.e||""); }

/* ---------------- derived league data ---------------- */
var PLAYED = 0, table = [], TAB = {};
function computeDerived(){
  PLAYED = (function(){
  var n = 0, ok = true;
  (DATA.rounds||[]).forEach(function(rd){
    if (!ok) return;
    if (rd.length && rd.every(function(m){ return m.played; })) n++; else ok = false;
  });
  return n;
})();
  table = (function(){
  var T2 = {};
  ORDER.forEach(function(c){ T2[c]={code:c,p:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0}; });
  (DATA.rounds||[]).forEach(function(rd){
    rd.forEach(function(m){
      if(!m.played) return;
      var H=T2[m.h], A=T2[m.a];
      if (!H || !A) return; /* Sheet-e team code na mille (jemon Teams-e rename kintu Matches-e purono code) match-ta table-e dhora hobe na, kintu site crash korbe na */
      H.p++; A.p++;
      H.gf+=m.hg; H.ga+=m.ag; A.gf+=m.ag; A.ga+=m.hg;
      if(m.hg>m.ag){ H.w++; A.l++; H.pts+=3; }
      else if(m.hg<m.ag){ A.w++; H.l++; A.pts+=3; }
      else { H.d++; A.d++; H.pts++; A.pts++; }
    });
  });
  var arr = Object.keys(T2).map(function(k){ var x=T2[k]; x.gd=x.gf-x.ga; return x; });
  arr.sort(function(a,b){ return (b.pts-a.pts)||(b.gd-a.gd)||(b.gf-a.gf)||(a.code<b.code?-1:1); });
  arr.forEach(function(x,i){ x.pos=i+1; x.zone = i===0?"champ" : (i<4?"euro" : (i>=6?"danger":"")); });
  return arr;
})();
  TAB = {}; table.forEach(function(r){ TAB[r.code]=r; });
/* top scorers — squad-er goal theke hisab, admin-e goal bodle auto update hobe */
  DATA.scorers = (function(){
  var flat = [];
  (DATA.teams||[]).forEach(function(tm){
    (DATA.squads[tm.code]||[]).forEach(function(pl){
      if ((pl.g||0) > 0) flat.push({name:pl.name, team:tm.code, goals:pl.g, pos:pl.pos, num:pl.num, id:pl.id});
    });
  });
  flat.sort(function(x,y){ return (y.goals-x.goals) || x.name.localeCompare(y.name); });
  return flat.slice(0,12);
  })();
}
computeDerived();

function formOf(code, n){
  n = n||5; var out=[];
  var all=[];
  (DATA.rounds||[]).forEach(function(rd){
    rd.forEach(function(m){
      if(!m.played) return;
      if(m.h===code) all.push({r:m.hg,m:m.ag});
      else if(m.a===code) all.push({r:m.ag,m:m.hg});
    });
  });
  out = all.slice(-n).map(function(x){ return x.r>x.m?"w":(x.r===x.m?"d":"l"); });
  while(out.length<n) out.unshift("l");
  return out;
}
function playerById(id){
  for(var c in DATA.squads){ var arr=DATA.squads[c]; for(var i=0;i<arr.length;i++) if(arr[i].id===id) return arr[i]; }
  return null;
}
function teamSquad(code){ return (DATA.squads&&DATA.squads[code])||[]; }
function teamTopScorer(code){
  var best=null;
  teamSquad(code).forEach(function(p){ if(!best || (p.g||0)>(best.g||0)) best=p; });
  return best;
}

/* ---------------- ticker ---------------- */
function renderTicker(){
  var items=[];
  var __ann = (typeof SITE !== "undefined") ? (LANG==='en' ? SITE.announcementEn : SITE.announcementBn) : "";
  if (__ann) items.push('<span class="ticker__item"><span class="chip-live">LIVE</span> '+esc(__ann)+'</span>');
  var lastRound = (DATA.rounds||[]).slice(0,PLAYED).pop()||[];
  lastRound.forEach(function(m){
    items.push('<span class="ticker__item">'+crest(m.h)+'<b>'+esc(shortName(m.h))+'</b> <span class="num" style="font-weight:900;color:#fff">'+bn(m.hg)+'–'+bn(m.ag)+'</span> <b>'+esc(shortName(m.a))+'</b></span>');
  });
  /* Running match — ticker-e LIVE badge + live score */
  (DATA.rounds||[]).forEach(function(rd){ rd.forEach(function(m){
    if(!m.live) return;
    items.push('<span class="ticker__item"><span class="chip-live">LIVE</span> '+esc(shortName(m.h))+' <span class="num" style="font-weight:900;color:#fff">'+bn(m.hg)+'–'+bn(m.ag)+'</span> '+esc(shortName(m.a))+'</span>');
  }); });
  var up = (DATA.rounds||[])[PLAYED]||[];
  up.filter(function(m){ return !m.played && !m.live; }).slice(0,2).forEach(function(m){
    items.push('<span class="ticker__item"><span class="chip-live">NEXT</span> '+esc(shortName(m.h))+' <span style="opacity:.6">vs</span> '+esc(shortName(m.a))+' <span style="color:rgba(255,255,255,.6)">· '+esc(fmtDate(ROUND_META[PLAYED]))+'</span></span>');
  });
  items.push('<span class="ticker__item">'+i18n('tickerSeason')+'</span>');
  /* Duplicate the whole set once so the -50% scroll loops seamlessly. */
  var half = items.join('<span class="ticker__sep"></span>') + '<span class="ticker__sep"></span>';
  document.getElementById("ticker").innerHTML = half + half;
}
/* ---------------- kpis + next match ---------------- */
function renderHero(){
  var playedMatches=0, goals=0;
  (DATA.rounds||[]).forEach(function(rd){ rd.forEach(function(m){ if(m.played){playedMatches++; goals+=m.hg+m.ag;} }); });
  document.getElementById("kpis").innerHTML =
    '<div class="kpi"><b data-count="'+((DATA.teams||[]).length)+'">'+bn((DATA.teams||[]).length)+'</b><span>'+i18n('teams')+'</span></div>'+
    '<div class="kpi"><b data-count="'+((DATA.rounds||[]).length)+'">'+bn((DATA.rounds||[]).length)+'</b><span>'+i18n('rounds')+'</span></div>'+
    '<div class="kpi"><b data-count="'+playedMatches+'">'+bn(playedMatches)+'</b><span>'+i18n('matchesPlayed')+'</span></div>'+
    '<div class="kpi"><b data-count="'+goals+'">'+bn(goals)+'</b><span>'+i18n('goals')+'</span></div>';

  var nx=(DATA.rounds||[])[PLAYED];
  var el=document.getElementById("nextcard");
  if(!nx){ el.innerHTML=""; return; }
  /* Running match thakle hero-te live score dekhabe, "next match" na */
  var liveM=null;
  nx.forEach(function(x){ if(x.live && !liveM) liveM=x; });
  if(liveM){
    el.innerHTML =
      '<div class="nextcard__top"><span class="nextcard__lbl">● '+i18n('live')+'</span><span class="nextcard__rd">'+roundLabel(PLAYED)+'</span></div>'+
      '<div class="matchup">'+
        '<div>'+crest(liveM.h,"md")+'<div class="nm">'+esc(teamName(liveM.h))+'</div></div>'+
        '<div class="vs" style="background:#ffe9ee;color:var(--red);font-size:16px">'+bn(liveM.hg)+' – '+bn(liveM.ag)+'</div>'+
        '<div>'+crest(liveM.a,"md")+'<div class="nm">'+esc(teamName(liveM.a))+'</div></div>'+
      '</div>'+
      '<div class="nextcard__foot"><span>'+i18n('date')+' <b>'+esc(fmtDate(ROUND_META[PLAYED])||"—")+'</b></span><span>'+i18n('time')+' <b>'+esc(matchTime(PLAYED,0,liveM))+'</b></span><span>'+i18n('ground')+' <b>'+esc(groundShort())+'</b></span></div>';
    return;
  }
  var m=null;
  nx.forEach(function(x){ if(!m && !x.played && !x.live) m=x; });
  if(!m){ el.innerHTML=""; return; }
  el.innerHTML =
    '<div class="nextcard__top"><span class="nextcard__lbl">● '+i18n('nextMatch')+'</span><span class="nextcard__rd">'+roundLabel(PLAYED)+'</span></div>'+
    '<div class="matchup">'+
      '<div>'+crest(m.h,"md")+'<div class="nm">'+esc(teamName(m.h))+'</div></div>'+
      '<div class="vs">VS</div>'+
      '<div>'+crest(m.a,"md")+'<div class="nm">'+esc(teamName(m.a))+'</div></div>'+
    '</div>'+
    '<div class="nextcard__foot"><span>'+i18n('date')+' <b>'+esc(fmtDate(ROUND_META[PLAYED])||"—")+'</b></span><span>'+i18n('time')+' <b>'+esc(matchTime(PLAYED,0,m))+'</b></span><span>'+i18n('ground')+' <b>'+esc(groundShort())+'</b></span></div>';
}
/* ---------------- standings ---------------- */
function renderStandings(){
  var sub=document.getElementById("standSub");
  if(sub) sub.textContent=(LANG==='bn'?'আপডেট · ':'Updated · ')+roundLabel(PLAYED);
  var tb=document.querySelector("#standTable tbody");
  tb.innerHTML = table.map(function(r){
    var t=T[r.code];
    return '<tr class="zone-strip zone-'+(r.zone||"mid")+'">'+
      '<td><span class="pos-pill p'+r.pos+'">'+r.pos+'</span></td>'+
      '<td class="lead"><div class="team-cell">'+crest(r.code)+'<span><b>'+esc(t.name)+'</b><br><span class="own">'+(LANG==='bn'?'হোম: ':'Home: ')+esc(groundShort())+'</span></span></div></td>'+
      '<td class="num">'+r.p+'</td><td class="num">'+r.w+'</td><td class="num">'+r.d+'</td><td class="num">'+r.l+'</td>'+
      '<td class="num">'+r.gf+'</td><td class="num">'+r.ga+'</td>'+
      '<td class="num gd '+(r.gd>0?"pos":(r.gd<0?"neg":""))+'">'+r.gd+'</td>'+
      '<td class="pts num">'+r.pts+'</td>'+
      '<td><span class="form">'+formOf(r.code).map(function(f){ return '<i class="'+f+'">'+(f==="w"?"W":(f==="d"?"D":"L"))+'</i>'; }).join("")+'</span></td>'+
    '</tr>';
  }).join("");
}
/* ---------------- top scorers ---------------- */
function renderScorers(){
  var el=document.getElementById("scorerList");
  var list=(DATA.scorers||[]).slice(0,6);
  el.innerHTML = list.map(function(s,i){
    var t=T[s.team]||{c1:"#888",c2:"#555",short:s.team};
    var p=playerById(s.id)||{};
    return '<div class="scorer">'+
      '<span class="scorer__rk">'+(i+1)+'</span>'+
      '<span class="scorer__av" style="background:'+grad(t)+'">'+esc((p.name||"").slice(0,1))+'</span>'+
      '<span><span class="scorer__nm">'+esc(s.name)+'</span><br><span class="scorer__tm">'+esc(t.short)+' · '+esc(s.pos)+'</span></span>'+
      '<span class="scorer__g num">'+s.goals+'<small>'+i18n('goals')+'</small></span>'+
    '</div>';
  }).join("");
}
/* ---------------- man of the match ---------------- */
function renderMotm(){
  var el=document.getElementById("motmCard");
  var ms=(DATA.motm||[]);
  var m=ms[ms.length-1];
  if(!m){ el.innerHTML=""; return; }
  var p=playerById(m.player)||{name:"—",pos:"MF"};
  var t=T[m.team]||{c1:"#888",c2:"#555",name:""};
  var seed=0; for(var i=0;i<p.name.length;i++) seed+=p.name.charCodeAt(i);
  var rating=(7.4 + (seed%16)/10).toFixed(1);
  var shots=(3 + seed%7), passes=(48 + seed%38), acc=(72 + seed%22);
  el.innerHTML =
    '<div style="font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;font-weight:800;color:var(--red);margin-bottom:14px">'+i18n('motm')+' · '+roundLabel(m.round-1)+'</div>'+
    '<div class="motm__top">'+
      '<span class="motm__av" style="background:'+grad(t)+'">'+esc(p.name.slice(0,1))+'</span>'+
      '<span><span class="motm__name">'+esc(p.name)+'</span><br><span class="motm__role">'+esc(t.name)+' · '+esc(p.pos)+'</span>'+
      '<span class="motm__rating">'+i18n('rating')+' '+rating+'</span></span>'+
    '</div>'+
    '<div class="motm__stats">'+
      bar(i18n('shots'),shots,10)+bar(i18n('passes'),passes,90)+bar(i18n('passPct'),acc,100)+bar(i18n('goals'),(p.g||0),3)+
    '</div>'+
    '<div style="margin-top:16px;padding-top:14px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--ink-soft);font-weight:600;display:flex;justify-content:space-between">'+
      '<span>'+esc(shortName(m.home))+' <b style="color:var(--ink)">'+bn(m.hg)+'–'+bn(m.ag)+'</b> '+esc(shortName(m.away))+'</span>'+
      '<span style="color:var(--ink-mute)">'+esc(fmtDate(ROUND_META[m.round-1]))+'</span>'+
    '</div>';
  function bar(lbl,val,max){
    var w=Math.min(100, Math.round(val/max*100));
    return '<div class="bar-row"><span style="color:var(--ink-soft)">'+lbl+'</span><span class="bar"><span style="width:'+w+'%"></span></span><span class="v num">'+val+'</span></div>';
  }
}
/* ---------------- fixtures / results ---------------- */
/* round-er label: Sheet-e round column-e text thakle (jemon "Semi Final") setai dekhabe,
   number thakle ager moto "রাউন্ড ১" / "Round 1" */
function roundLabel(idx){
  var mt = (typeof ROUND_META !== "undefined" && ROUND_META[idx]) || {};
  if (mt.label) return mt.label;
  return i18n('round') + ' ' + bn(idx + 1);
}
var curTab="upcoming", curRound=PLAYED+1;
function renderChips(){
  var box=document.getElementById("roundChips");
  var list=[];
  for(var i=1;i<=(DATA.rounds||[]).length;i++){
    var rd=(DATA.rounds||[])[i-1]||[];
    var hasUpcoming=rd.some(function(m){ return !m.played && !m.live; });
    var hasPlayed=rd.some(function(m){ return m.played; });
    var hasLive=rd.some(function(m){ return m.live; });
    if(curTab==="upcoming" && !hasUpcoming) continue;
    if(curTab==="results" && !hasPlayed) continue;
    if(curTab==="live" && !hasLive) continue;
    list.push(i);
  }
  if(!list.length) list=[1];
  if(list.indexOf(curRound)<0) curRound=list[0];
  box.innerHTML = list.map(function(i){
    var rd=(DATA.rounds||[])[i-1]||[];
    var allP = rd.length && rd.every(function(m){ return m.played; });
    var hasLive = rd.some(function(m){ return m.live; });
    return '<button class="chip'+(i===curRound?" on":"")+'" data-round="'+i+'">'+roundLabel(i-1)+'<small>'+(hasLive?i18n('live'):(allP?i18n('played'):i18n('upcoming')))+'</small></button>';
  }).join("");
  box.querySelectorAll(".chip").forEach(function(b){
    b.addEventListener("click",function(){ curRound=parseInt(b.getAttribute("data-round"),10); renderChips(); renderFixtures(); });
  });
}
function renderFixtures(){
  var box=document.getElementById("fixtureCard");
  /* Live tab — sudhu running match-gulo, sob round theke */
  if(curTab==="live"){
    var liveRounds=[];
    (DATA.rounds||[]).forEach(function(r,idx){
      var lm=r.filter(function(m){ return m.live; });
      if(lm.length) liveRounds.push({idx:idx, ms:lm});
    });
    var totalLive=liveRounds.reduce(function(s,g){ return s+g.ms.length; },0);
    var html='<div class="card__head"><h3>'+i18n('tabLive')+'</h3><span class="sub">'+bn(totalLive)+' '+i18n('matches')+'</span></div>';
    if(!liveRounds.length){
      html+='<div style="padding:36px 20px;text-align:center;color:var(--ink-mute);font-weight:600">'+i18n('noLive')+'</div>';
    } else {
      liveRounds.forEach(function(g){
        var mt=ROUND_META[g.idx]||{d:""};
        html+='<div style="padding:14px 18px 6px;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--ink-mute)">'+roundLabel(g.idx)+' · '+esc(fmtDate(mt))+'</div>';
        html+=g.ms.map(function(m){ return fxRow(m,g.idx); }).join("");
      });
    }
    box.innerHTML=html;
    return;
  }
  var rd=(DATA.rounds||[])[curRound-1]||[];
  var meta=ROUND_META[curRound-1]||{d:"",e:""};
  var html='<div class="card__head"><h3>'+roundLabel(curRound-1)+' · '+esc(fmtDate(meta))+'</h3><span class="sub">'+bn(rd.length)+' '+i18n('matches')+' · '+esc(groundFull())+'</span></div>';
  if(curTab==="all"){
    (DATA.rounds||[]).forEach(function(r,idx){
      var mt=ROUND_META[idx]||{d:""};
      html+='<div style="padding:14px 18px 6px;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--ink-mute)">'+roundLabel(idx)+' · '+esc(fmtDate(mt))+'</div>';
      html+=r.map(function(m){ return fxRow(m,idx); }).join("");
    });
  } else {
    /* Tab onujayi filter — somoy (matchTime) thik rakhte asol index-i pathano hoy */
    var rowsHtml="";
    rd.forEach(function(m,i){
      if(curTab==="upcoming" && (m.played || m.live)) return;
      if(curTab==="results" && !m.played) return;
      rowsHtml += fxRow(m,curRound-1,i);
    });
    if(!rowsHtml){
      html += '<div style="padding:36px 20px;text-align:center;color:var(--ink-mute);font-weight:600">'+(curTab==="results" ? i18n('noResults') : i18n('noUpcoming'))+'</div>';
    } else {
      html += rowsHtml;
    }
  }
  box.innerHTML=html;
}
function fxRow(m,ri,mi){
  var played=m.played, live=m.live;
  var mid = played
    ? '<div class="fx__score num">'+bn(m.hg)+' – '+bn(m.ag)+'</div><div class="fx__time"><span class="tag ft">FT</span></div>'
    : live
    ? '<div class="fx__score num">'+bn(m.hg)+' – '+bn(m.ag)+'</div><div class="fx__time"><span class="tag live">LIVE</span></div>'
    : '<div class="fx__score" style="font-size:14px;color:var(--ink-mute)">VS</div><div class="fx__time">'+esc(matchTime(ri,mi||0,m))+'</div>';
  return '<div class="fx">'+
    '<div class="fx__side">'+crest(m.h)+'<b>'+esc(teamName(m.h))+'</b></div>'+
    '<div class="fx__mid">'+mid+'</div>'+
    '<div class="fx__side away">'+crest(m.a)+'<b>'+esc(teamName(m.a))+'</b></div>'+
    '<div class="fx__round">'+(played?esc(fmtDate(ROUND_META[ri])):(live?i18n('live'):i18n('upcoming')))+'</div>'+
  '</div>';
}
document.getElementById("mainTabs").addEventListener("click",function(e){
  var b=e.target.closest("button[data-tab]"); if(!b) return;
  this.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
  b.classList.add("on");
  curTab=b.getAttribute("data-tab");
  if(curTab==="upcoming") curRound=PLAYED;
  if(curTab==="results") curRound=PLAYED;
  if(curTab==="live"){
    curRound=1;
    for(var i=0;i<(DATA.rounds||[]).length;i++){
      if((DATA.rounds[i]||[]).some(function(m){ return m.live; })){ curRound=i+1; break; }
    }
  }
  renderChips(); renderFixtures();
});
/* nav shortcut -> results tab */
document.addEventListener("click",function(e){
  var a=e.target.closest('a[data-goto="results"]');
  if(!a) return;
  var tab=document.querySelector('#mainTabs button[data-tab="results"]');
  if(tab) tab.click();
});
/* navbar-er Live button — fixtures-e giye Live tab khulbe (shudhu scroll na) */
window.goLive=function(){
  var t=document.querySelector('#mainTabs button[data-tab="live"]');
  if(t) t.click();
  document.getElementById('fixtures').scrollIntoView();
};

/* ---------------- goal celebration ---------------- */
/* Live match-e goal hole (Sheet-e goal barle) celebration overlay dekhabe.
   Ager score mone rakha hoy; prothombar dekha score baseline — tokhon celebrate hoy na. */
var __goalTimer = null;
window.hideGoal = function(){
  var ov = document.getElementById("goalOverlay");
  if (ov) ov.classList.remove("show");
  if (__goalTimer){ clearTimeout(__goalTimer); __goalTimer = null; }
};
function __goalKey(ri, m){ return ri + ":" + m.h + "-" + m.a; }
function __snapshotGoalScores(){
  var s = {};
  (DATA.rounds||[]).forEach(function(rd, ri){ rd.forEach(function(m){
    if (m.live) s[__goalKey(ri, m)] = { hg: m.hg || 0, ag: m.ag || 0 };
  }); });
  return s;
}
function __checkGoals(old){
  (DATA.rounds||[]).forEach(function(rd, ri){ rd.forEach(function(m){
    if (!m.live) return;
    var o = old[__goalKey(ri, m)];
    if (!o) return;
    if (m.hg > o.hg) celebrateGoal(m, ri, m.h);
    else if (m.ag > o.ag) celebrateGoal(m, ri, m.a);
  }); });
}
function celebrateGoal(m, ri, scorer){
  var ov = document.getElementById("goalOverlay");
  if (!ov) return;
  var colors = ["#e4003b","#ffc400","#00a9e0","#00c853","#ff7a00","#7c4dff"];
  var pieces = "";
  if (!__reduceMotion){
    for (var i = 0; i < 26; i++){
      var c = colors[i % colors.length];
      pieces += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + (6 + Math.floor(Math.random() * 7)) + 'px;height:' + (8 + Math.floor(Math.random() * 6)) + 'px;background:' + c + ';border-radius:' + (Math.random() > 0.6 ? "50%" : "2px") + ';animation-delay:' + (Math.random() * 0.7).toFixed(2) + 's;animation-duration:' + (2.4 + Math.random() * 1.4).toFixed(2) + 's"></i>';
    }
  }
  ov.innerHTML =
    '<div class="goal-card">' +
      '<button class="goal-close" onclick="hideGoal()" aria-label="Close">×</button>' +
      '<div class="goal-confetti">' + pieces + '</div>' +
      '<div class="goal-eyebrow">● ' + i18n('live') + '</div>' +
      '<div class="goal-big">GOAL!</div>' +
      '<div class="goal-team">' + crest(scorer, "lg") + '<div style="margin-top:10px">' + esc(teamName(scorer)) + '</div></div>' +
      '<div class="goal-score"><span class="' + (scorer === m.h ? "scored" : "") + '">' + esc(shortName(m.h)) + '</span><b>' + bn(m.hg) + ' – ' + bn(m.ag) + '</b><span class="' + (scorer === m.a ? "scored" : "") + '">' + esc(shortName(m.a)) + '</span></div>' +
      '<div class="goal-sub">' + esc(fmtDate(ROUND_META[ri]) || "") + ' · ' + roundLabel(ri) + '</div>' +
    '</div>';
  ov.classList.add("show");
  if (__goalTimer) clearTimeout(__goalTimer);
  __goalTimer = setTimeout(window.hideGoal, 5000);
}
function __anyLive(){
  var found = false;
  (DATA.rounds||[]).forEach(function(rd){ rd.forEach(function(m){ if (m.live) found = true; }); });
  return found;
}

/* ---------------- teams ---------------- */
/* Sheet-er Teams tab-er group column: "A", "B" ba "Group A" — sob ek kore A/B rakhe */
function normGroup(v){
  var s = String(v == null ? "" : v).trim().toUpperCase();
  s = s.replace(/^\s*GROUP\s*/,"").replace(/\s+GROUP\s*$/,"").replace(/^\s*গ্রুপ\s*/,"").trim();
  return s;
}
function groupLabel(g){ return g ? (LANG==='en' ? 'Group '+g : 'গ্রুপ '+g) : ''; }
var curGroup = "all";
function renderTeams(){
  var grid=document.getElementById("teamGrid");
  /* group filter tabs — Sheet-e je group-gulo ache seguloi dekhabe */
  var groups=[]; (DATA.teams||[]).forEach(function(t){ if(t.group && groups.indexOf(t.group)<0) groups.push(t.group); });
  groups.sort();
  if (groups.indexOf(curGroup)<0 && curGroup!=="all") curGroup="all";
  var tabs=document.getElementById("teamTabs");
  if (tabs){
    if (groups.length){
      tabs.style.display="";
      tabs.innerHTML = '<button data-group="all" class="'+(curGroup==="all"?"on":"")+'">'+i18n('allTeams')+'</button>' +
        groups.map(function(g){ return '<button data-group="'+esc(g)+'" class="'+(curGroup===g?"on":"")+'">'+esc(groupLabel(g))+'</button>'; }).join("");
      tabs.querySelectorAll("button").forEach(function(b){
        b.addEventListener("click",function(){ curGroup=b.getAttribute("data-group"); renderTeams(); });
      });
    } else { tabs.style.display="none"; tabs.innerHTML=""; }
  }
  var rows = table.filter(function(r){ return curGroup==="all" || (T[r.code] && T[r.code].group===curGroup); });
  grid.innerHTML = rows.map(function(r){
    var t=T[r.code];
    var top=teamTopScorer(r.code);
    return '<div class="team-card" style="--tc:'+t.c1+'" data-team="'+r.code+'">'+
      '<div class="team-card__top">'+crest(r.code,"lg")+
        '<div><div class="team-card__nm">'+esc(t.name)+'</div><div class="team-card__meta">'+(LANG==='en' ? 'Season 4 · '+esc(t.short) : 'সিজন ৪ · '+esc(t.est)+' বাসিন্দা')+'</div></div>'+
        (t.group ? '<span class="team-card__grp">'+esc(groupLabel(t.group))+'</span>' : '')+'</div>'+
      '<div class="team-card__row">'+
        '<div>'+i18n('position')+'<b>'+bn(r.pos)+'</b></div>'+
        '<div>'+i18n('points')+'<b>'+bn(r.pts)+'</b></div>'+
        '<div>'+i18n('winLoss')+'<b>'+r.w+'-'+r.l+'</b></div>'+
        '<div>'+i18n('goals')+'<b>'+bn(r.gf)+'</b></div>'+
      '</div>'+
      '<div class="team-card__key">'+i18n('topScorerLabel')+' <b>'+esc(top?top.name:"—")+'</b> ('+bn(top?(top.g||0):0)+' '+i18n('goals')+')</div>'+
    '</div>';
  }).join("");
  grid.querySelectorAll(".team-card").forEach(function(c){
    c.addEventListener("click",function(){ openTeam(c.getAttribute("data-team")); });
  });
}
function openTeam(code){
  var t=T[code], r=TAB[code];
  var head=document.getElementById("modalHead");
  head.style.background=grad(t);
  head.innerHTML=crest(code,"lg")+
    '<div><div style="font-size:22px;font-weight:900;letter-spacing:-.02em;line-height:1.1">'+esc(t.name)+'</div>'+
    '<div style="font-size:12.5px;opacity:.85;font-weight:700">'+(LANG==='en' ? esc(t.short)+(t.group?' · '+esc(groupLabel(t.group)):'')+' · Mollapara Premier League Season 4' : esc(t.est)+' বাসিন্দা'+(t.group?' · '+esc(groupLabel(t.group)):'')+' · মোল্লাপাড়া প্রিমিয়ার লিগ সিজন ৪')+'</div></div>'+
    '<button class="modal__close" onclick="closeModal()">✕</button>';

  var squad=teamSquad(code).slice().sort(function(a,b){ return (b.g||0)-(a.g||0); });
  var rows = squad.map(function(p){
    var av = p.photo
      ? '<span class="squad__av squad__av--photo" data-photo="'+esc(p.photo)+'" data-name="'+esc(p.name)+'" tabindex="0" role="button" aria-label="'+esc(p.name)+'"><img src="'+esc(p.photo)+'" alt="" loading="lazy"></span>'
      : '<span class="squad__av">'+esc(playerInitials(p.name))+'</span>';
    return '<div class="squad__row"><span class="no">'+bn(p.num)+'</span>'+av+'<span class="pn">'+esc(p.name)+'</span>'+
      '<span class="pp">'+esc(p.pos)+'</span><span class="pg">'+bn(p.g||0)+'</span></div>';
  }).join("");

  var opp = table.filter(function(x){return x.code!==code;}).map(function(x){ return x; })[0];
  var h2h = h2hStats(code);
  var body=document.getElementById("modalBody");
  body.innerHTML =
    '<div class="h2h">'+
      '<div><b>'+bn(r.p)+'</b><span>'+i18n('playedLabel')+'</span></div>'+
      '<div><b>'+bn(r.w)+'</b><span>'+i18n('won')+'</span></div>'+
      '<div><b>'+bn(r.d)+'</b><span>'+i18n('drawn')+'</span></div>'+
      '<div><b>'+bn(r.gf)+'</b><span>'+i18n('goalsFor')+'</span></div>'+
      '<div><b>'+bn(r.ga)+'</b><span>'+i18n('goalsAgainst')+'</span></div>'+
      '<div><b>'+bn(r.pts)+'</b><span>'+i18n('points')+'</span></div>'+
    '</div>'+
    '<div style="margin-top:22px"><div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--red);margin-bottom:4px">'+i18n('h2h')+'</div>'+
      '<div style="font-size:13px;color:var(--ink-soft);font-weight:600;margin-bottom:14px">'+esc(t.name)+' · '+i18n('won')+' '+bn(h2h.w)+' · '+i18n('drawn')+' '+bn(h2h.d)+' · '+i18n('lost')+' '+bn(h2h.l)+' · '+i18n('goals')+' '+bn(h2h.gf)+'-'+bn(h2h.ga)+'</div>'+
      '<div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--red);margin-bottom:8px">'+i18n('squadList')+'</div>'+
      '<div class="squad">'+rows+'</div>'+
    '</div>';
  document.getElementById("teamModal").classList.add("open");
  document.body.style.overflow="hidden";
  /* chobiwala avatar-e click korle choto popup-e boro chobi dekhabe */
  document.querySelectorAll("#modalBody .squad__av--photo").forEach(function(av){
    var open=function(){ openPhotoPop(av.getAttribute("data-photo"), av.getAttribute("data-name")); };
    av.addEventListener("click", open);
    av.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(); } });
  });
}
function h2hStats(code){
  var w=0,d=0,l=0,gf=0,ga=0;
  (DATA.rounds||[]).forEach(function(rd){ rd.forEach(function(m){
    if(!m.played) return;
    if(m.h===code){ gf+=m.hg; ga+=m.ag; if(m.hg>m.ag)w++; else if(m.hg===m.ag)d++; else l++; }
    else if(m.a===code){ gf+=m.ag; ga+=m.hg; if(m.ag>m.hg)w++; else if(m.ag===m.hg)d++; else l++; }
  });});
  return {w:w,d:d,l:l,gf:gf,ga:ga};
}
window.closeModal=function(){
  document.getElementById("teamModal").classList.remove("open");
  document.body.style.overflow="";
};
/* chobi na thakle avatar-e namer prothom okkhor dekhabe (jemon "Akib C" -> "AC");
   Bangla nam hole ekta okkhor-i — na hole duitar initial mile onno shobdo hoye jay (jemon "টেস্ট কোষাধ্যক্ষ" -> "টক") */
function playerInitials(name){
  var w = String(name||"").trim().split(/\s+/).filter(function(s){ return s; });
  if (!w.length) return "?";
  if (/[^\x00-\x7F]/.test(name)) return w[0].charAt(0);
  return (w[0].charAt(0) + (w.length > 1 ? w[1].charAt(0) : "")).toUpperCase();
}
/* player-er chobi — choto popup (beshi boro na), team modal-er upore khole */
function openPhotoPop(src, name){
  var pop = document.getElementById("photoPop");
  if (!pop || !src) return;
  document.getElementById("photoPopImg").src = src;
  document.getElementById("photoPopImg").alt = name || "";
  document.getElementById("photoPopName").textContent = name || "";
  pop.classList.add("open");
}
window.closePhotoPop=function(){
  var pop = document.getElementById("photoPop");
  if (pop) pop.classList.remove("open");
};
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){
    var pop = document.getElementById("photoPop");
    if (pop && pop.classList.contains("open")) window.closePhotoPop();
    else window.closeModal();
  }
});

/* ---------------- see more (news / gallery: prothome 2 row, baki "see more"-e) ---------------- */
var newsExpanded=false, galExpanded=false;
function gridCols(el){
  try{
    var t=getComputedStyle(el).gridTemplateColumns.split(" ").filter(function(s){ return s; });
    return t.length||1;
  }catch(e){ return 1; }
}
function renderSeeMore(wrapId, total, limit, expanded, onToggle){
  var w=document.getElementById(wrapId);
  if(!w) return;
  if(total<=limit){ w.innerHTML=""; return; }
  var label = expanded ? i18n('seeLess') : i18n('seeMore')+' ('+bn(total-limit)+')';
  w.innerHTML='<button class="seemore-btn" type="button">'+esc(label)+'</button>';
  w.querySelector("button").addEventListener("click", onToggle);
}
/* ---------------- news ---------------- */
/* Sheet-er News tab-e khobor thakle seguloi dekhabe; tab khali thakle bundled NEWS.
   Card-e click korle popup-e puro details dekhabe. */
var NEWS_GRADS = ["linear-gradient(135deg,#e4003b,#ff7a00)", "linear-gradient(135deg,#0a0a23,#2563eb)", "linear-gradient(135deg,#12a150,#083344)", "linear-gradient(135deg,#7c3aed,#2e1065)"];
function newsItems(){
  if (SHEET_NEWS && SHEET_NEWS.length){
    return SHEET_NEWS.map(function(n, i){
      return { cat: n.group || "", t: n.title || "", p: n.details || "", img: n.img || "", g: NEWS_GRADS[i % NEWS_GRADS.length], d: "", au: "", sheet: true };
    });
  }
  return NEWS;
}
function renderNews(){
  var grid=document.getElementById("newsGrid");
  if (!grid) return;
  var items=newsItems();
  var limit=2*gridCols(grid);
  var shown=newsExpanded ? items.length : Math.min(items.length, limit);
  grid.innerHTML = items.slice(0, shown).map(function(n,i){
    var t=table[i%table.length];
    var en=LANG==='en';
    var full=esc(en?(n.p_en||n.p):n.p);
    var ex=full.length>140 ? full.slice(0,140).replace(/\s+\S*$/,"")+"…" : full;
    var foot = n.sheet
      ? ((n.d || n.au) ? '<div class="news-card__foot">'+(n.d?'<span>'+esc(en?(n.d_en||n.d):n.d)+'</span>':"")+(n.au?'<span style="margin-left:auto">'+esc(en?(n.au_en||n.au):n.au)+'</span>':"")+'</div>' : "")
      : '<div class="news-card__foot"><span class="rd" style="background:'+grad(T[t.code])+'">'+esc(t.code)+'</span>'+
        '<span>'+esc(en?(n.d_en||n.d):n.d)+'</span><span style="margin-left:auto">'+esc(en?(n.au_en||n.au):n.au)+'</span></div>';
    return '<article class="news-card" data-news="'+i+'" tabindex="0" role="button" aria-label="'+esc(en?(n.t_en||n.t):n.t)+'">'+
      '<div class="news-card__img" style="background:'+(n.img?"#0a0a23":n.g)+'">'+(n.img?'<img src="'+esc(n.img)+'" alt="" loading="lazy">':"")+'<span class="news-card__cat">'+esc(en?(n.cat_en||n.cat):n.cat)+'</span></div>'+
      '<div class="news-card__body"><h4>'+esc(en?(n.t_en||n.t):n.t)+'</h4><p>'+ex+'</p>'+
      '<span class="news-card__more">'+i18n('readMore')+'</span>'+foot+'</div></article>';
  }).join("");
  renderSeeMore("newsMore", items.length, limit, newsExpanded, function(){ newsExpanded=!newsExpanded; renderNews(); });
  grid.querySelectorAll("[data-news]").forEach(function(c){
    var open=function(){ openNews(parseInt(c.getAttribute("data-news"),10)); };
    c.addEventListener("click", open);
    c.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(); } });
  });
}
function openNews(i){
  var items=newsItems();
  var n=items[i]; if(!n) return;
  var en=LANG==='en';
  var head=document.getElementById("modalHead");
  head.style.background = n.img ? "#0a0a23" : (n.g || "#0a0a23");
  head.innerHTML =
    '<div><div style="font-size:20px;font-weight:900;letter-spacing:-.02em;line-height:1.25">'+esc(en?(n.t_en||n.t):n.t)+'</div>'+
    '<div style="font-size:12.5px;opacity:.85;font-weight:700;margin-top:6px">'+esc(en?(n.cat_en||n.cat):n.cat)+
    (n.d ? ' · '+esc(en?(n.d_en||n.d):n.d) : '')+
    (n.au ? ' · '+esc(en?(n.au_en||n.au):n.au) : '')+'</div></div>'+
    '<button class="modal__close" onclick="closeModal()">✕</button>';
  var body=document.getElementById("modalBody");
  body.innerHTML =
    (n.img ? '<img src="'+esc(n.img)+'" alt="" style="width:100%;border-radius:14px;margin-bottom:16px;display:block">' : "") +
    '<p style="font-size:15px;line-height:1.75;color:var(--ink);margin:0;white-space:pre-line">'+esc(en?(n.p_en||n.p):n.p)+'</p>';
  document.getElementById("teamModal").classList.add("open");
  document.body.style.overflow="hidden";
}
/* ---------------- gallery ---------------- */
/* Sheet-er Gallery tab-e chobi thakle seguloi dekhabe (Drive link-o chole);
   tab khali thakle ager bundled gradient chobiguloi dekhabe. */
function renderGallery(){
  var grid = document.getElementById("galleryGrid");
  if (!grid) return;
  var allHtml = [];
  if (SHEET_GALLERY && SHEET_GALLERY.length){
    allHtml = SHEET_GALLERY.map(function(it, i){
      var cap = esc(it.headline) + (it.title ? ' · <span style="opacity:.75">' + esc(it.title) + '</span>' : '');
      return '<div class="gal__item gal__photo" data-idx="' + i + '" tabindex="0" role="button" aria-label="' + esc(it.headline || it.title || "Gallery photo") + '">' +
        '<img src="' + esc(it.img) + '" alt="' + esc(it.headline || it.title || "") + '" loading="lazy">' +
        '<div class="gal__cap">' + cap + '</div></div>';
    });
  } else {
    allHtml = GALLERY.map(function(it){
      return '<div class="gal__item" style="background:'+it.g+'">'+
        '<svg viewBox="0 0 100 75" preserveAspectRatio="xMidYMid slice">'+
        '<g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4">'+
        '<circle cx="50" cy="37" r="16"/><path d="M50 21 L60 30 L55 42 L45 42 L40 30 Z"/>'+
        '<path d="M0 55 H100 M0 20 H100" opacity=".45"/></g>'+
        '<g fill="rgba(255,255,255,.16)"><rect x="0" y="0" width="100" height="75"/></g></svg>'+
        '<div class="gal__cap">'+esc(LANG==='en'?(it.c_en||it.c):it.c)+' · <span style="opacity:.75">'+esc(it.s)+'</span></div></div>';
    });
  }
  var limit = 2*gridCols(grid);
  var shown = galExpanded ? allHtml.length : Math.min(allHtml.length, limit);
  grid.innerHTML = allHtml.slice(0, shown).join("");
  renderSeeMore("galMore", allHtml.length, limit, galExpanded, function(){ galExpanded=!galExpanded; renderGallery(); });
}
/* ---------------- committee ---------------- */
/* Sheet-er Committee tab-e সদস্য thakle card dekhabe (chobi / role / details);
   tab khali thakle "coming soon" lekha dekhabe. */
function renderCommittee(){
  var grid = document.getElementById("committeeGrid");
  if (!grid) return;
  if (!SHEET_COMMITTEE || !SHEET_COMMITTEE.length){
    grid.innerHTML = '<p class="committee-empty">' + esc(i18n('committeeEmpty')) + '</p>';
    return;
  }
  grid.innerHTML = SHEET_COMMITTEE.map(function(m){
    var av = m.img
      ? '<span class="committee-card__av"><img src="' + esc(m.img) + '" alt="" loading="lazy"></span>'
      : '<span class="committee-card__av">' + esc(playerInitials(m.name)) + '</span>';
    return '<article class="committee-card">' + av +
      '<div class="committee-card__name">' + esc(m.name) + '</div>' +
      (m.role ? '<span class="committee-card__role">' + esc(m.role) + '</span>' : "") +
      (m.details ? '<p class="committee-card__bio">' + esc(m.details) + '</p>' : "") + '</article>';
  }).join("");
}
/* ---------------- gallery lightbox ---------------- */
/* chobite click korle boro kore dekhabe — fade + zoom animation, ager/porer chobi,
   Esc / backdrop / × diye bondho. Shudhu Sheet-er asol chobir jonno khole. */
var LB_IDX = -1;
function lbItems(){ return (SHEET_GALLERY && SHEET_GALLERY.length) ? SHEET_GALLERY : []; }
function openLightbox(i){
  var items = lbItems();
  if (!items.length) return;
  LB_IDX = ((i % items.length) + items.length) % items.length;
  var it = items[LB_IDX];
  var lb = document.getElementById("lightbox");
  if (!lb) return;
  var img = document.getElementById("lbImg");
  img.src = it.img;
  img.alt = it.headline || it.title || "";
  document.getElementById("lbCap").innerHTML =
    (it.headline ? "<b>" + esc(it.headline) + "</b>" : "") +
    (it.title ? "<span>" + esc(it.title) + "</span>" : "") +
    '<span class="lb-count">' + (LB_IDX + 1) + " / " + items.length + "</span>";
  lb.classList.add("show");
  lb.setAttribute("aria-hidden", "false");
  try { document.body.style.overflow = "hidden"; } catch (e){}
}
function closeLightbox(){
  var lb = document.getElementById("lightbox");
  if (!lb) return;
  lb.classList.remove("show");
  lb.setAttribute("aria-hidden", "true");
  LB_IDX = -1;
  try { document.body.style.overflow = ""; } catch (e){}
}
function lbStep(d){ if (LB_IDX >= 0) openLightbox(LB_IDX + d); }
function wireLightbox(){
  var grid = document.getElementById("galleryGrid");
  if (grid && !grid.__lbWired){
    grid.__lbWired = true;
    grid.addEventListener("click", function(e){
      var t = e.target.closest ? e.target.closest(".gal__photo") : null;
      if (t) openLightbox(parseInt(t.getAttribute("data-idx"), 10) || 0);
    });
    grid.addEventListener("keydown", function(e){
      if (e.key !== "Enter" && e.key !== " ") return;
      var t = e.target.closest ? e.target.closest(".gal__photo") : null;
      if (t){ e.preventDefault(); openLightbox(parseInt(t.getAttribute("data-idx"), 10) || 0); }
    });
  }
  var lb = document.getElementById("lightbox");
  if (lb && !lb.__lbWired){
    lb.__lbWired = true;
    lb.addEventListener("click", function(e){
      if (e.target.hasAttribute("data-lb-close")) closeLightbox();
    });
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", function(){ lbStep(-1); });
    document.getElementById("lbNext").addEventListener("click", function(){ lbStep(1); });
    document.addEventListener("keydown", function(e){
      if (LB_IDX < 0) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") lbStep(-1);
      else if (e.key === "ArrowRight") lbStep(1);
    });
  }
}
/* ---------------- previous champions ---------------- */
function renderChamps(){
  var ch = CHAMPS;

  document.getElementById("champsList").innerHTML = ch.map(function(c){
    return '<div class="champs__row"><i>'+bn(c.s)+'</i><b>'+esc(teamName(c.code))+'</b><span>'+i18n('season')+' '+bn(c.s)+'</span></div>';
  }).join("");
}
/* ---------------- charts ---------------- */
function initCharts(){
  if(typeof Chart==="undefined") return;
  ["goalsChart","wdlChart","ptsChart"].forEach(function(id){ var old=Chart.getChart(id); if(old) old.destroy(); });
  var isDark=document.documentElement.getAttribute("data-theme")==="dark";
  var gridColor=isDark?"rgba(255,255,255,.09)":"#eef0f6";
  Chart.defaults.font.family="Montserrat Alternates, Baloo Da 2, Segoe UI, system-ui, sans-serif";
  Chart.defaults.font.weight="600";
  Chart.defaults.color=isDark?"#aab0c6":"#8a8fa6";

  var goalsPerRound=[], labels=[];
  for(var i=0;i<PLAYED;i++){
    var g=0; (DATA.rounds[i]||[]).forEach(function(m){ if(m.played) g+=m.hg+m.ag; });
    goalsPerRound.push(g); labels.push((ROUND_META[i] && ROUND_META[i].label) ? ROUND_META[i].label : "R"+bn(i+1));
  }
  var g1=document.getElementById("goalsChart");
  if(g1) new Chart(g1,{type:"bar",data:{labels:labels,datasets:[{
      label:i18n("totalGoals"),data:goalsPerRound,borderRadius:8,borderSkipped:false,
      backgroundColor:function(c){ var g=c.chart.ctx.createLinearGradient(0,0,0,220); g.addColorStop(0,"#ff7a00"); g.addColorStop(1,"#e4003b"); return g; }
    }]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},
      tooltip:{callbacks:{label:function(c){ return " "+i18n("totalGoals")+": "+bn(c.parsed.y); }}}},
      scales:{y:{beginAtZero:true,grid:{color:gridColor},ticks:{stepSize:4}},x:{grid:{display:false}}}}});

  var W=0,D=0,L=0;
  table.forEach(function(r){ W+=r.w; D+=r.d; L+=r.l; });
  var g2=document.getElementById("wdlChart");
  if(g2) new Chart(g2,{type:"doughnut",data:{labels:[i18n("win"),i18n("draw"),i18n("loss")],
    datasets:[{data:[W,D,L],backgroundColor:["#12a150","#c8cad8","#e4003b"],borderWidth:0,hoverOffset:8}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:"62%",plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,padding:14,usePointStyle:true,pointStyle:"circle"}}}}});

  var g3=document.getElementById("ptsChart");
  if(g3){
    var ds=table.map(function(r){ return {label:shortName(r.code),data:ptsSeries(r.code),borderWidth:2.4,tension:.32,
      pointRadius:3,pointHoverRadius:5,borderColor:grad2(r.code)}; });
    function grad2(code){ var t=T[code]; return t.c1; }
    function ptsSeries(code){ var s=[]; var p=0;
      for(var i=0;i<PLAYED;i++){ (DATA.rounds[i]||[]).forEach(function(m){
        if(!m.played) return;
        if(m.h===code) p += m.hg>m.ag?3:(m.hg===m.ag?1:0);
        else if(m.a===code) p += m.ag>m.hg?3:(m.ag===m.hg?1:0);
      }); s.push(p); }
      return s;
    }
    new Chart(g3,{type:"line",data:{labels:labels,datasets:ds},options:{responsive:true,maintainAspectRatio:false,
      interaction:{mode:"index",intersect:false},
      plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){ return " "+c.dataset.label+": "+bn(c.parsed.y)+" "+i18n("points"); }}}},
      scales:{y:{beginAtZero:true,grid:{color:gridColor},ticks:{stepSize:3}},x:{grid:{display:false}}}}});
  }
}
if(document.readyState==="complete") initCharts();
else window.addEventListener("load", initCharts);

/* ---------------- scrollspy ---------------- */
(function(){
  var links=[].slice.call(document.querySelectorAll(".nav a"));
  var secs=links.map(function(a){ return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  if(!("IntersectionObserver" in window)) return;
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting) return;
      links.forEach(function(a){ a.classList.toggle("on", a.getAttribute("href")==="#"+en.target.id); });
    });
  },{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(function(s){ obs.observe(s); });
})();

/* ---------------- theme + language controls ---------------- */
function setTheme(mode){
  document.documentElement.setAttribute('data-theme', mode);
  try{ localStorage.setItem('mpl-theme', mode); }catch(e){}
  var b=document.getElementById('themeToggle');
  if(b){ b.setAttribute('aria-pressed', mode==='dark' ? 'true' : 'false'); }
  if(typeof Chart!=="undefined") initCharts();
}
function renderAll(){
  renderTicker(); renderHero(); renderStandings(); renderScorers(); renderMotm();
  renderTeams(); renderNews(); renderGallery(); renderCommittee(); renderChamps();
  renderChips(); renderFixtures();
  if(typeof Chart!=="undefined") initCharts();
  initReveal(); initCountUp();
}
function setLang(lang){
  if(lang!== 'bn' && lang!=='en') return;
  LANG=lang;
  try{ localStorage.setItem('mpl-lang', lang); }catch(e){}
  applyStaticLang();
  renderAll();
}
var themeBtn=document.getElementById('themeToggle');
if(themeBtn) themeBtn.addEventListener('click', function(){
  setTheme(document.documentElement.getAttribute('data-theme')==='dark' ? 'light' : 'dark');
});
document.querySelectorAll('.lang-switch button').forEach(function(b){
  b.addEventListener('click', function(){ if(LANG!==b.getAttribute('data-lang')) setLang(b.getAttribute('data-lang')); });
});


/* ---------------- halka effects: reveal + count-up + scroll progress ---------------- */
var __reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function initReveal(){
  var els = document.querySelectorAll(".sec__head, .card, .team-card, .news-card, .gal__item, .kpi, .footer__grid > div, .fx");
  if (__reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach(function(el){ el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
      setTimeout(function(){ en.target.style.transitionDelay = ""; }, 700);
    });
  }, {threshold:.12, rootMargin:"0px 0px -40px 0px"});
  els.forEach(function(el){
    if (el.classList.contains("in")) return;
    el.classList.add("reveal");
    var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function(c){
      return c.classList.contains("reveal") || c.classList.contains("in");
    }) : [];
    var idx = sibs.indexOf(el);
    if (idx > 0) el.style.transitionDelay = Math.min(idx, 5) * 60 + "ms";
    io.observe(el);
  });
}
function initCountUp(){
  var bars = document.querySelectorAll(".kpi b[data-count]");
  if (__reduceMotion || !("IntersectionObserver" in window) || !window.requestAnimationFrame) return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      var el = en.target, target = parseInt(el.getAttribute("data-count"), 10) || 0, start = null;
      (function step(ts){
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / 900), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = bn(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
    });
  }, {threshold:.4});
  bars.forEach(function(b){ io.observe(b); });
}
(function(){
  var sp = document.getElementById("scrollProgress");
  var hd = document.querySelector(".header");
  if (!sp && !hd) return;
  function onScroll(){
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (sp) sp.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    if (hd) hd.classList.toggle("scrolled", h.scrollTop > 8);
  }
  window.addEventListener("scroll", function(){ requestAnimationFrame(onScroll); }, {passive:true});
  onScroll();
})();

/* ---------------- Google Sheet live data ---------------- */
/* Teams / Matches / Players ekhon Google Sheet theke ase. Sheet-e bodlale site-e
   bodle jabe — kono push lagbe na. Sheet na pele bundled data.js-eri data dekhabe. */
var SHEET_ID = (typeof window !== "undefined" && window.__MPL_SHEET_ID) || "18Lig7KXuxcvoX_mlNqK1M7Jbt3wHfK3mNHumdzaUYUI";
/* gviz endpoint-e column-er type onujayi value bodle jay — played column-e beshirbhag FALSE
   (boolean) thakle "Running" (string) khali hoye asto, tai live match dhora jeto na. export
   endpoint kono type bodlay na — asol value-i dey. gid protita tab-er nirdishto id. */
var SHEET_GIDS = { Teams: "1850422139", Matches: "2126766161", Players: "1796770237", Gallery: "1759351745", News: "481287219", Committee: "546109864" };
var SHEET_GALLERY = null; /* Sheet-er Gallery tab theke asha chobi — khali thakle bundled GALLERY dekhabe */
var SHEET_NEWS = null; /* Sheet-er News tab theke asha khobor — khali thakle bundled NEWS dekhabe */
var SHEET_COMMITTEE = null; /* Sheet-er Committee tab theke asha সদস্য — khali thakle section-e "coming soon" dekhabe */
var SHEET_BASE = (typeof window !== "undefined" && window.__MPL_SHEET_BASE) || null;
function sheetUrl(tab){
  if (SHEET_BASE) return SHEET_BASE + encodeURIComponent(tab) + "&_=" + Date.now();
  return "https://docs.google.com/spreadsheets/d/" + SHEET_ID + "/export?format=csv&gid=" + SHEET_GIDS[tab] + "&_=" + Date.now();
}
var SHEET_STATE = { status: "bundled", teams: 0, matches: 0, players: 0, updatedAt: null };
function parseCSV(text){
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
/* export endpoint asol header dey, tobuo column-er nam header theke na niye nirdishto
   obosthan theke neoa hoy; prothom row sobsomoy skip kora hoy. */
function csvObjects(text, fixed){
  var rows = parseCSV(String(text).replace(/^\uFEFF/, ""));
  if (rows.length < 2) return [];
  var head = fixed || rows[0].map(function(h){ return String(h).trim().toLowerCase(); });
  return rows.slice(1).map(function(r){
    var o = {};
    head.forEach(function(h, i){ o[h] = (r[i] === undefined ? "" : String(r[i]).trim()); });
    return o;
  });
}
function sheetNum(v, dflt){ var n = parseInt(v, 10); return isNaN(n) ? dflt : n; }
function sheetBool(v){ v = String(v).trim().toLowerCase(); return v === "true" || v === "1" || v === "yes"; }
function sheetRunning(v){ return String(v).trim().toLowerCase() === "running"; }
/* Google Drive-er share link (drive.google.com/file/d/ID/view) sorasori <img>-e chole na,
   tai file ID ber kore Drive-er thumbnail link-e bodle neoa hoy. Sorasori image URL
   jemon ache temon-i thake. Drive-er file "Anyone with the link" kore share korte hoy. */
function driveDirect(u){
  var s = String(u || "").trim();
  if (!s) return "";
  var m = s.match(/\/file\/d\/([A-Za-z0-9_-]+)/) || s.match(/[?&]id=([A-Za-z0-9_-]+)/) || s.match(/\/d\/([A-Za-z0-9_-]+)/);
  if (m) return "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1600";
  return s;
}
function buildSheetGallery(rows){
  var out = [];
  rows.forEach(function(r){
    var img = driveDirect(r.image);
    if (!img) return;
    out.push({ img: img, headline: r.headline || "", title: r.title || "" });
  });
  return out;
}
function buildSheetCommittee(rows){
  var out = [];
  rows.forEach(function(r){
    if (!r.name) return;
    out.push({ img: driveDirect(r.photo), name: r.name || "", role: r.role || "", details: r.details || "" });
  });
  return out;
}
/* News tab: image (Drive link-o chole), group (category/tag), title, details.
   Chobi na thakleo khobor dekhabe (gradient card) — title ba details ekta lagbei. */
function buildSheetNews(rows){
  var out = [];
  rows.forEach(function(r){
    if (!r.title && !r.details) return;
    out.push({ img: driveDirect(r.image), group: r.group || "", title: r.title || "", details: r.details || "" });
  });
  return out;
}
function buildSheetTeams(rows){
  var out = [];
  rows.forEach(function(r){
    if (!r.code || !r.name) return;
    out.push({ name: r.name, code: r.code, short: r.short || r.name, c1: r.color1 || "#888888", c2: r.color2 || "#555555", est: r.name_bn || r.name, logo: r.logo || "", group: normGroup(r.group) });
  });
  return out;
}
function buildSheetPlayers(rows){
  var squads = {};
  rows.forEach(function(r){
    if (!r.team_code || !r.name) return;
    var arr = squads[r.team_code] || (squads[r.team_code] = []);
    arr.push({ id: r.team_code + arr.length, name: r.name, pos: (r.position || "MF").toUpperCase(), num: sheetNum(r.number, 0), g: sheetNum(r.goals, 0), photo: driveDirect(r.photo) });
  });
  return squads;
}
function findSheetPlayer(squads, codes, name){
  if (!name) return null;
  for (var i = 0; i < codes.length; i++){
    var arr = squads[codes[i]] || [];
    for (var j = 0; j < arr.length; j++) if (arr[j].name === name) return { p: arr[j], team: codes[i] };
  }
  return null;
}
function buildSheetMatches(rows, squads){
  var rounds = [], meta = [], motm = [];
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
    var played = sheetBool(r.played);
    var live = sheetRunning(r.played);
    var m = { h: r.home, a: r.away, hg: (played || live) ? sheetNum(r.home_goals, 0) : null, ag: (played || live) ? sheetNum(r.away_goals, 0) : null, played: played, live: live, time: r.time || "" };
    rounds[ri].push(m);
    if (played && r.motm){
      var f = findSheetPlayer(squads, [r.home, r.away], r.motm);
      if (f) motm.push({ round: ri + 1, home: r.home, away: r.away, hg: m.hg, ag: m.ag, player: f.p.id, team: f.team });
    }
  });
  return { rounds: rounds, meta: meta, motm: motm };
}
function fetchSheetCSV(tab){
  return fetch(sheetUrl(tab)).then(function(res){ if (!res.ok) throw new Error("sheet http " + res.status); return res.text(); });
}
function withTimeout(p, ms){
  return Promise.race([p, new Promise(function(_, rej){ setTimeout(function(){ rej(new Error("sheet timeout")); }, ms); })]);
}
function loadSheetData(){
  if (typeof fetch === "undefined") return Promise.resolve(false);
  return withTimeout(Promise.all([
    fetchSheetCSV("Teams").then(function(t){ return csvObjects(t, ["code","name","short","name_bn","color1","color2","logo","group"]); }).catch(function(){ return null; }),
    fetchSheetCSV("Matches").then(function(t){ return csvObjects(t, ["round","date_bn","date_en","home","away","home_goals","away_goals","played","motm","time"]); }).catch(function(){ return null; }),
    fetchSheetCSV("Players").then(function(t){ return csvObjects(t, ["team_code","name","position","number","goals","photo"]); }).catch(function(){ return null; }),
    fetchSheetCSV("Gallery").then(function(t){ return csvObjects(t, ["image","headline","title"]); }).catch(function(){ return null; }),
    fetchSheetCSV("News").then(function(t){ return csvObjects(t, ["image","group","title","details"]); }).catch(function(){ return null; }),
    fetchSheetCSV("Committee").then(function(t){ return csvObjects(t, ["photo","name","role","details"]); }).catch(function(){ return null; })
  ]), 6000).then(function(parts){
    var teams = parts[0] ? buildSheetTeams(parts[0]) : [];
    var squads = parts[2] ? buildSheetPlayers(parts[2]) : {};
    var mm = parts[1] ? buildSheetMatches(parts[1], squads) : { rounds: [], meta: [], motm: [] };
    var gal = parts[3] ? buildSheetGallery(parts[3]) : [];
    SHEET_GALLERY = gal.length ? gal : null;
    var nw = parts[4] ? buildSheetNews(parts[4]) : [];
    SHEET_NEWS = nw.length ? nw : null;
    var cm = parts[5] ? buildSheetCommittee(parts[5]) : [];
    SHEET_COMMITTEE = cm.length ? cm : null;
    var n = 0;
    if (teams.length){ DATA.teams = teams; n++; }
    if (Object.keys(squads).length){ DATA.squads = squads; n++; }
    if (mm.rounds.length){ DATA.rounds = mm.rounds; DATA.motm = mm.motm; if (mm.meta.length) ROUND_META = mm.meta; n++; }
    /* Sheet-e kono team code Teams tab-e na thakle warning — jemon rename korle sob tab-e bodlate hoy */
    var known = {};
    (DATA.teams || []).forEach(function(t){ known[t.code] = true; });
    var missing = {};
    (DATA.rounds || []).forEach(function(rd){ rd.forEach(function(m){ if (!known[m.h]) missing[m.h] = true; if (!known[m.a]) missing[m.a] = true; }); });
    Object.keys(DATA.squads || {}).forEach(function(c){ if (!known[c]) missing[c] = true; });
    SHEET_STATE.warnings = Object.keys(missing);
    if (n){
      buildTeamIndex();
      computeDerived();
      if (typeof curRound === "number" && curRound > DATA.rounds.length){
        /* Round kome gele prothom asomaptto round-e jabe — sesh round-e na */
        curRound = 1;
        for (var ci = 0; ci < DATA.rounds.length; ci++){
          if ((DATA.rounds[ci] || []).some(function(m){ return !m.played; })){ curRound = ci + 1; break; }
        }
      }
    }
    SHEET_STATE.status = n === 3 ? "live" : (n > 0 ? "partial" : "bundled");
    SHEET_STATE.teams = DATA.teams.length;
    SHEET_STATE.matches = DATA.rounds.reduce(function(s, r){ return s + r.length; }, 0);
    SHEET_STATE.players = Object.keys(DATA.squads).reduce(function(s, c){ return s + DATA.squads[c].length; }, 0);
    SHEET_STATE.updatedAt = new Date();
    if (typeof window !== "undefined") window.__mplSheet = SHEET_STATE;
    return n > 0;
  }).catch(function(){ return false; });
}
function sheetHash(){
  try { return JSON.stringify([DATA.teams, DATA.rounds, DATA.squads, SHEET_GALLERY, SHEET_NEWS, SHEET_COMMITTEE]).length + ":" + JSON.stringify(DATA.rounds).length + ":" + (SHEET_GALLERY ? SHEET_GALLERY.length : 0) + ":" + (SHEET_NEWS ? SHEET_NEWS.length : 0) + ":" + (SHEET_COMMITTEE ? SHEET_COMMITTEE.length : 0); } catch (e){ return ""; }
}

/* ---------------- init ---------------- */
applyStaticLang();
renderAll();
wireLightbox();
/* resize-e column bodle gele 2-row limit abar hisab hobe (khola thakle kichu korbe na) */
var __rsT=null;
window.addEventListener("resize",function(){
  if(__rsT) clearTimeout(__rsT);
  __rsT=setTimeout(function(){ if(!newsExpanded) renderNews(); if(!galExpanded) renderGallery(); },200);
});
var __sheetHash = sheetHash();
var __liveAutoDone = false;
function __refreshSheet(){
  var old = __snapshotGoalScores();
  loadSheetData().then(function(ok){
    if (ok && sheetHash() !== __sheetHash){ __sheetHash = sheetHash(); renderAll(); }
    if (ok) __checkGoals(old);
    /* Running match thakle prothombar Live tab-e niye jabe */
    if (!__liveAutoDone){
      var hasLive = false;
      (DATA.rounds||[]).forEach(function(rd){ rd.forEach(function(m){ if(m.live) hasLive = true; }); });
      if (hasLive){
        __liveAutoDone = true;
        var tab = document.querySelector('#mainTabs button[data-tab="live"]');
        if (tab) tab.click();
      }
    }
    setTimeout(__refreshSheet, __anyLive() ? 15000 : 60000);
  });
}
__refreshSheet();
/* Live match cholle 15s-e check (goal taratari dhorar jonno), na hole 1 min.
   Porer poll-ta refresh sesh howar por schedule hoy, tai live status update thake. */
})();
