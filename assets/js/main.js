/* ============================================================
   LEAGUE DATA ENGINE — নির্ধারিত (seeded) র‍্যান্ডম দিয়ে সিজন ৪
   তৈরি করা হয়, যাতে সাইট প্রতিবার একই ডেটা দেখায়।
   ============================================================ */
var DATA = (function(){
  function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
  var rnd = mulberry32(20260414);
  function poisson(lam){ var L=Math.exp(-lam), k=0, p=1.0; do { p*=rnd(); k++; } while(p>L); return k-1; }
  function pick(arr){ return arr[Math.floor(rnd()*arr.length)]; }

  var TEAMS = [
    {name:"Green Park United", code:"GPU", short:"Green Park", c1:"#12A150", c2:"#083C1E", strength:7.45, est:"গ্রীন পার্ক"},
    {name:"Lake View Rangers",  code:"LVR", short:"Lake View",  c1:"#00A3B4", c2:"#08323F", strength:7.05, est:"লেক ভিউ"},
    {name:"Star Sporting Club", code:"SSC", short:"Star Sporting",c1:"#F2A516", c2:"#7A4A00", strength:7.70, est:"স্টার স্পোর্টিং"},
    {name:"Sunrise Athletic",   code:"SUN", short:"Sunrise",    c1:"#F2681F", c2:"#6B2103", strength:6.85, est:"সানরাইজ"},
    {name:"Model Town Warriors",code:"MTW",short:"Model Town",  c1:"#8E1B3A", c2:"#3B0715", strength:6.55, est:"মডেল টাউন"},
    {name:"City XI",           code:"C11", short:"City XI",    c1:"#2563EB", c2:"#111E4C", strength:6.95, est:"সিটি এক্সআই"},
    {name:"Blue Diamond FC",   code:"BDF", short:"Blue Diamond",c1:"#0EA5E9", c2:"#08324A", strength:6.35, est:"ব্লু ডায়মন্ড"},
    {name:"Young Star SC",     code:"YSC", short:"Young Star",  c1:"#7C3AED", c2:"#2E1065", strength:6.65, est:"ইয়াং স্টার"}
  ];

  var FIRST = ["সাইফুল","তানভীর","রাকিব","মেহেদী","জামাল","ফারহান","নাসিম","ইমরান","শাহরিয়ার","সাব্বির",
               "তারেক","আরিফুল","খালেকুর","রেশাদ","সুবহান","অমিত","রুবেল","উমার","বিপলী","সায়েদ",
               "কামাল","জুবায়ের","আশরাফ","নাজিমুল","মোস্তাফা","এনামুল","রাহাত","সোহেল","শফিকুর","আলাউদ্দিন"];
  var LAST  = ["ইসলাম","আহমেদ","হাসান","খান","মিয়া","আক্তার","রহমান","কবির","উজ্জ্বল","সরকার",
               "আলম","উদ্দিন","হোসেন","কামাল","চৌধুরী","হক","শর্মা","উল্লাহ","রায়হান","মিনার",
               "আলী","মোহাম্মদ","জামান","শাহ","ভাট্টা","দাস","পাল","ঘটক","মন্ত্র","বসু"];
  var POS_PLAN = ["GK","DF","DF","DF","DF","MF","MF","MF","MF","FW","FW","FW","DF","MF","FW","MF"];
  var POS_W = {GK:0.22, DF:0.95, MF:3.4, FW:9.2};
  var usedNames = {};

  /* --- squads --- */
  var squads = {};
  var idx = 0;
  TEAMS.forEach(function(t,ti){
    var pl = [];
    for(var i=0;i<16;i++){
      var name, tries=0;
      do{
        name = FIRST[(idx*7+ti*3) % FIRST.length] + " " + LAST[(idx*11+ti*5+tries) % LAST.length];
        tries++;
      } while(usedNames[name] && tries<40);
      usedNames[name]=1;
      pl.push({id:t.code+i, name:name, pos:POS_PLAN[i], num:(i*3+7)%27+1, g:0, w:POS_W[POS_PLAN[i]]*(0.55+rnd())});
      idx++;
    }
    squads[t.code]=pl;
  });

  /* --- round robin (circle method) --- */
  function circle(order){
    var arr=order.slice(), rounds=[];
    for(var r=0;r<order.length-1;r++){
      var pairs=[];
      for(var i=0;i<order.length/2;i++){
        var a=arr[i], b=arr[order.length-1-i];
        if((r+i)%2===0) pairs.push([a,b]); else pairs.push([b,a]);
      }
      rounds.push(pairs);
      arr=[arr[0]].concat([arr[arr.length-1]], arr.slice(1,arr.length-1));
    }
    return rounds;
  }
  var codes = TEAMS.map(function(t){ return t.code; });
  var firstHalf = circle(codes);
  var rounds = firstHalf.slice();
  firstHalf.forEach(function(r){ rounds.push(r.map(function(p){ return [p[1],p[0]]; })); });

  var STR = {}; TEAMS.forEach(function(t){ STR[t.code]=t.strength; });
  var PLAYED = 7;
  var results=[], motm=[], scorerLog=[];

  function assignGoals(code, goals){
    var pl=squads[code], out=[];
    for(var g=0; g<goals; g++){
      var tot=pl.reduce(function(s,p){ return s+p.w; },0);
      var x=rnd()*tot, acc=0, chosen=0;
      for(var i=0;i<pl.length;i++){ acc+=pl[i].w; if(x<=acc){ chosen=i; break; } }
      out.push(pl[chosen].id);
      pl[chosen].g += 1;
    }
    return out;
  }

  rounds.forEach(function(rd,ri){
    var out=[];
    rd.forEach(function(pr,mi){
      var h=pr[0], a=pr[1];
      var sh=STR[h]+0.30, sa=STR[a];
      var lamH=1.20+Math.max(-1.6,sh-sa)*0.62;
      var lamA=1.18+Math.max(-1.6,sa-sh)*0.62;
      var gh=Math.min(poisson(lamH),7), ga=Math.min(poisson(lamA),7);
      var m={h:h,a:a,hg:null,ag:null,played:ri<PLAYED};
      if(m.played){
        m.hg=gh; m.ag=ga;
        var hs=assignGoals(h,gh), as_=assignGoals(a,ga);
        scorerLog.push({round:ri+1,home:h,away:a,hg:gh,ag:ga,hs:hs,as:as_});
        var cand=[];
        hs.forEach(function(id){ var p=squads[h].filter(function(q){return q.id===id;})[0]; if(p&&p.g>0) cand.push({p:p,t:h}); });
        as_.forEach(function(id){ var p=squads[a].filter(function(q){return q.id===id;})[0]; if(p&&p.g>0) cand.push({p:p,t:a}); });
        if(!cand.length){ cand=[{p:squads[h][9],t:h}]; }
        var best = cand[Math.floor(rnd()*cand.length)];
        motm.push({round:ri+1,home:h,away:a,hg:gh,ag:ga,player:best.p.id,team:best.t});
      }
      out.push(m);
    });
    results.push(out);
  });

  /* --- top scorers --- */
  var flat=[];
  TEAMS.forEach(function(t){ squads[t.code].forEach(function(p){ if(p.g>0) flat.push({name:p.name,team:t.code,goals:p.g,pos:p.pos,num:p.num,id:p.id}); }); });
  flat.sort(function(x,y){ return (y.goals-x.goals) || x.name.localeCompare(y.name); });

  return {teams:TEAMS, squads:squads, rounds:results, motm:motm, played:PLAYED,
          scorers:flat.slice(0,12), scorerLog:scorerLog};
})();

/* ================= main ================= */
(function(){
"use strict";

/* ---------------- theme + language ---------------- */
var LANG = (function(){ try{ var l=localStorage.getItem('mpl-lang'); return (l==='en'||l==='bn') ? l : 'bn'; }catch(e){ return 'bn'; } })();
var I18N = {
bn: {
brandName:"মোল্লাপাড়া প্রিমিয়ার লিগ", navStandings:"স্ট্যান্ডিংস", navFixtures:"ফিক্সচার", navResults:"ফলাফল", navTeams:"টিমস", navNews:"নিউজ", navGallery:"গ্যালারি", navStats:"পরিসংখ্যান", navArchive:"আর্কাইভ",
liveScore:"লাইভ স্কোর", heroBadge:"● Season 4 &nbsp;·&nbsp; সিজন ৪ &nbsp;·&nbsp; ২০২৬", heroTitle:'মোল্লাপাড়া<br><span class="grad">প্রিমিয়ার লিগ</span>',
heroText:"প্রতি বছর আমাদের সোসাইটির বার্ষিক ফুটবল টুর্নামেন্ট — এবার সিজন ৪। ৮টি দল, ১৪ রাউন্ড, ৫৬টি ম্যাচ। দর্শক হিসেবে থাকুন, লাইভ স্কোর দেখুন, এবং চ্যাম্পিয়ন দলের স্বীকৃতি নিন।",
heroGround:"মাঠঃ সোসাইটি ফিল্ড, বটমোক", heroStart:"শুরুঃ ১৪ মার্চ ২০২৬", heroTrophy:"ট্রফিঃ সোসাইটি কাপ",
standingsTitle:'স্ট্যান্ডিংস<small>সিজন ৪ · ৭ রাউন্ড সম্পন্ন · ৮টি দল</small>', seeAllResults:"সব ফলাফল দেখুন →", leagueTable:"লিগ টেবিল", club:"ক্লাব", form:"ফর্ম",
legendTitle:'<i style="background:linear-gradient(140deg,#ffc400,#ff7a00)"></i>টাইটল রেস / শ্যাম্পিয়ন', legendPlayoff:'<i style="background:linear-gradient(140deg,#7cc4ff,#00a9e0)"></i>প্লে-অফ', legendRelegation:'<i style="background:linear-gradient(140deg,#ff8fa3,#e4003b)"></i>রিলিগেশন',
topScorers:"টপ স্কোরার", fixturesTitle:'ফিক্সচার ও ফলাফল<small>রাউন্ড বেছে নিয়ে ম্যাচের বিস্তারিত দেখুন</small>', tabUpcoming:"আসন্ন ম্যাচ", tabResults:"ফলাফল", tabAll:"সব ফিক্সচার",
teamsTitle:'টিমস ও প্লেয়ার<small>দলের প্রোফাইল, খেলোয়াড় তালিকা ও হেড-টু-হেড পরিসংখ্যান</small>', clickTeam:"টিমের নামে ক্লিক করে বিস্তারিত দেখুন",
newsTitle:'টুর্নামেন্ট নিউজ<small>ম্যাচ রিপোর্ট, ঘোষণা ও সোসাইটির খবর</small>', seeAllNews:"সব খবর →",
galleryTitle:'গ্যালারি<small>ম্যাচের মুহূর্ত, ট্রফি ও বিজয়ী দলের ছবি</small>', galleryNote:"Season 3 · ফাইনাল উইকেন্ড",
statsTitle:'পরিসংখ্যান<small>সিজন ৪-এর লাইভ ডেটা থেকে তৈরি</small>', goalsPerRound:"প্রতি রাউন্ডে গোল", wdl:"জয়-ড্র-হার", ptsProgression:"পয়েন্ট প্রগ্রেশন",
footerAbout:"আমাদের সোসাইটির বার্ষিক ফুটবল টুর্নামেন্টের অফিসিয়াল ওয়েবসাইট। ম্যাচ, ফলাফল, স্ট্যান্ডিংস ও সব আপডেট এক জায়গায়।",
footerTournament:"টুর্নামেন্ট", footerSite:"সাইট", footerChamps:"আগের চ্যাম্পিয়ন", copyright:"© ২০২৬ মোল্লাপাড়া প্রিমিয়ার লিগ — সব অধিকার সংরক্ষিত।", footerVenue:"সাইট: সোসাইটি কমপ্লেক্স, বটমোক &nbsp;·&nbsp; ম্যাচ ডে: শুক্রবার–রবিবার",
teams:"টিম", rounds:"রাউন্ড", matchesPlayed:"ম্যাচ খেলা", goals:"গোল", nextMatch:"পরবর্তী ম্যাচ", round:"রাউন্ড", date:"তারিখ", time:"সময়", ground:"মাঠ", societyField:"সোসাইটি ফিল্ড", season:"সিজন", season4:"সিজন ৪",
homeGround:"হোম: সোসাইটি ফিল্ড", motm:"ম্যান অব দ ম্যাচ", rating:"রেটিং", shots:"শট", passes:"পাস", passPct:"পাস %", played:"খেলা হয়েছে", upcoming:"আসন্ন", matches:"ম্যাচ", venueFull:"সোসাইটি ফিল্ড, বটমোক",
position:"অবস্থান", points:"পয়েন্ট", winLoss:"জয়-হার", topScorerLabel:"টপ স্কোরার:", playedLabel:"খেলা", won:"জয়", drawn:"ড্র", lost:"হার", goalsFor:"গোল করেছে", goalsAgainst:"গোল খেয়েছে",
h2h:"হেড-টু-হেড", squadList:"খেলোয়াড় তালিকা", totalGoals:"মোট গোল", win:"জয়", draw:"ড্র", loss:"হার",
tickerSeason:"<b>সিজন ৪</b> · ৮ দল · ৫৬ ম্যাচ · সোসাইটি কাপ"
},
en: {
brandName:"Mollapara Premier League", navStandings:"Standings", navFixtures:"Fixtures", navResults:"Results", navTeams:"Teams", navNews:"News", navGallery:"Gallery", navStats:"Statistics", navArchive:"Archive",
liveScore:"Live Score", heroBadge:"● Season 4 · 2026", heroTitle:'Mollapara<br><span class="grad">Premier League</span>',
heroText:"Our society's annual football tournament — now in Season 4. 8 teams, 14 rounds, 56 matches. Come and watch, follow the live scores, and cheer for the champions.",
heroGround:"Ground: Society Field, Botmok", heroStart:"Starts: 14 March 2026", heroTrophy:"Trophy: Society Cup",
standingsTitle:'Standings<small>Season 4 · 7 rounds played · 8 teams</small>', seeAllResults:"See all results →", leagueTable:"League Table", club:"Club", form:"Form",
legendTitle:'<i style="background:linear-gradient(140deg,#ffc400,#ff7a00)"></i>Title race / Champions', legendPlayoff:'<i style="background:linear-gradient(140deg,#7cc4ff,#00a9e0)"></i>Play-offs', legendRelegation:'<i style="background:linear-gradient(140deg,#ff8fa3,#e4003b)"></i>Relegation',
topScorers:"Top Scorers", fixturesTitle:'Fixtures &amp; Results<small>Pick a round to see match details</small>', tabUpcoming:"Upcoming", tabResults:"Results", tabAll:"All Fixtures",
teamsTitle:'Teams &amp; Players<small>Team profiles, squad lists and head-to-head stats</small>', clickTeam:"Click a team to see details",
newsTitle:'Tournament News<small>Match reports, announcements and society news</small>', seeAllNews:"All news →",
galleryTitle:'Gallery<small>Match moments, the trophy and the winning teams</small>', galleryNote:"Season 3 · Final Weekend",
statsTitle:'Statistics<small>Built from Season 4 live data</small>', goalsPerRound:"Goals per Round", wdl:"Win–Draw–Loss", ptsProgression:"Points Progression",
footerAbout:"The official website of our society's annual football tournament. Matches, results, standings and every update in one place.",
footerTournament:"Tournament", footerSite:"Site", footerChamps:"Previous Champions", copyright:"© 2026 Mollapara Premier League — All rights reserved.", footerVenue:"Venue: Society Complex, Botmok &nbsp;·&nbsp; Match days: Friday–Sunday",
teams:"Teams", rounds:"Rounds", matchesPlayed:"Matches played", goals:"Goals", nextMatch:"Next Match", round:"Round", date:"Date", time:"Time", ground:"Ground", societyField:"Society Field", season:"Season", season4:"Season 4",
homeGround:"Home: Society Field", motm:"Man of the Match", rating:"Rating", shots:"Shots", passes:"Passes", passPct:"Pass %", played:"Played", upcoming:"Upcoming", matches:"matches", venueFull:"Society Field, Botmok",
position:"Position", points:"Points", winLoss:"W-L", topScorerLabel:"Top scorer:", playedLabel:"Played", won:"Won", drawn:"Drawn", lost:"Lost", goalsFor:"Goals for", goalsAgainst:"Goals against",
h2h:"Head-to-Head", squadList:"Squad List", totalGoals:"Total Goals", win:"Win", draw:"Draw", loss:"Loss",
tickerSeason:"<b>Season 4</b> · 8 teams · 56 matches · Society Cup"
}
};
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
(DATA.teams||[]).forEach(function(t){ T[t.code]=t; ORDER.push(t.code); });

function bn(n){ if(LANG==='en') return String(n); return String(n).replace(/[0-9]/g, function(d){ return "০১২৩৪৫৬৭৮৯"[d]; }); }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function grad(c){ return "linear-gradient(145deg," + c.c1 + " 0%, " + c.c2 + " 100%)"; }
function crest(code, cls){
  var t = T[code]||{c1:"#888",c2:"#555",code:"?"};
  return '<span class="crest '+(cls||"")+'" style="background:'+grad(t)+'">'+esc(t.code)+'</span>';
}
function teamName(code){ return (T[code]&&T[code].name) || code; }
function shortName(code){ return (T[code]&&T[code].short) || code; }

var ROUND_META = [
  {d:"১৪ মার্চ", e:"14 Mar"},{d:"২১ মার্চ", e:"21 Mar"},{d:"২৮ মার্চ", e:"28 Mar"},
  {d:"০৪ এপ্রিল", e:"04 Apr"},{d:"১১ এপ্রিল", e:"11 Apr"},{d:"১৮ এপ্রিল", e:"18 Apr"},
  {d:"২৫ এপ্রিল", e:"25 Apr"},{d:"০২ মে", e:"02 May"},{d:"০৯ মে", e:"09 May"},
  {d:"১৬ মে", e:"16 May"},{d:"২৩ মে", e:"23 May"},{d:"৩০ মে", e:"30 May"},
  {d:"০৬ জুন", e:"06 Jun"},{d:"১৩ জুন", e:"13 Jun"}
];
var TIMES = ["৪:৩০ অপরাহ্ন","৫:০০ অপরাহ্ন","৪:৩০ অপরাহ্ন","৫:৩০ অপরাহ্ন","৪:০০ অপরাহ্ন","৬:০০ অপরাহ্ন"];
var TIMES_EN = ["4:30 PM","5:00 PM","4:30 PM","5:30 PM","4:00 PM","6:00 PM"];
function matchTime(ri,mi){ return (LANG==='en'?TIMES_EN:TIMES)[(ri*2+mi) % TIMES.length]; }
function fmtDate(meta){ if(!meta) return ""; return LANG==='en' ? (meta.e||meta.d||"") : (meta.d||meta.e||""); }

/* ---------------- derived league data ---------------- */
var PLAYED = DATA.played || 7;
var table = (function(){
  var T2 = {};
  ORDER.forEach(function(c){ T2[c]={code:c,p:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0}; });
  (DATA.rounds||[]).forEach(function(rd){
    rd.forEach(function(m){
      if(!m.played) return;
      var H=T2[m.h], A=T2[m.a];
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
var TAB = {}; table.forEach(function(r){ TAB[r.code]=r; });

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
  var lastRound = (DATA.rounds||[]).slice(0,PLAYED).pop()||[];
  lastRound.forEach(function(m){
    items.push('<span class="ticker__item">'+crest(m.h)+'<b>'+esc(shortName(m.h))+'</b> <span class="num" style="font-weight:900;color:#fff">'+bn(m.hg)+'–'+bn(m.ag)+'</span> <b>'+esc(shortName(m.a))+'</b></span>');
  });
  var up = (DATA.rounds||[])[PLAYED]||[];
  up.slice(0,2).forEach(function(m){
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
    '<div class="kpi"><b>'+bn(8)+'</b><span>'+i18n('teams')+'</span></div>'+
    '<div class="kpi"><b>'+bn(14)+'</b><span>'+i18n('rounds')+'</span></div>'+
    '<div class="kpi"><b>'+bn(playedMatches)+'</b><span>'+i18n('matchesPlayed')+'</span></div>'+
    '<div class="kpi"><b>'+bn(goals)+'</b><span>'+i18n('goals')+'</span></div>';

  var nx=(DATA.rounds||[])[PLAYED];
  var el=document.getElementById("nextcard");
  if(!nx){ el.innerHTML=""; return; }
  var m=nx[0];
  el.innerHTML =
    '<div class="nextcard__top"><span class="nextcard__lbl">● '+i18n('nextMatch')+'</span><span class="nextcard__rd">'+i18n('round')+' '+bn(PLAYED+1)+'</span></div>'+
    '<div class="matchup">'+
      '<div>'+crest(m.h,"md")+'<div class="nm">'+esc(teamName(m.h))+'</div></div>'+
      '<div class="vs">VS</div>'+
      '<div>'+crest(m.a,"md")+'<div class="nm">'+esc(teamName(m.a))+'</div></div>'+
    '</div>'+
    '<div class="nextcard__foot"><span>'+i18n('date')+' <b>'+esc(fmtDate(ROUND_META[PLAYED])||"—")+'</b></span><span>'+i18n('time')+' <b>'+esc(matchTime(PLAYED,0))+'</b></span><span>'+i18n('ground')+' <b>'+i18n('societyField')+'</b></span></div>';
}
/* ---------------- standings ---------------- */
function renderStandings(){
  var tb=document.querySelector("#standTable tbody");
  tb.innerHTML = table.map(function(r){
    var t=T[r.code];
    return '<tr class="zone-strip zone-'+(r.zone||"mid")+'">'+
      '<td><span class="pos-pill p'+r.pos+'">'+r.pos+'</span></td>'+
      '<td class="lead"><div class="team-cell">'+crest(r.code)+'<span><b>'+esc(t.name)+'</b><br><span class="own">'+i18n('homeGround')+'</span></span></div></td>'+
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
    '<div style="font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;font-weight:800;color:var(--red);margin-bottom:14px">'+i18n('motm')+' · '+i18n('round')+' '+bn(m.round)+'</div>'+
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
var curTab="upcoming", curRound=PLAYED;
function renderChips(){
  var box=document.getElementById("roundChips");
  var list=[];
  for(var i=1;i<=14;i++){
    var rd=(DATA.rounds||[])[i-1]||[];
    var played=rd.length&&rd[0].played;
    if(curTab==="upcoming" && played) continue;
    if(curTab==="results" && !played) continue;
    list.push(i);
  }
  if(!list.length) list=[1];
  if(list.indexOf(curRound)<0) curRound=list[0];
  box.innerHTML = list.map(function(i){
    var rd=(DATA.rounds||[])[i-1]||[];
    var isP = rd.length && rd[0].played;
    return '<button class="chip'+(i===curRound?" on":"")+'" data-round="'+i+'">'+i18n('round')+' '+bn(i)+'<small>'+(isP?i18n('played'):i18n('upcoming'))+'</small></button>';
  }).join("");
  box.querySelectorAll(".chip").forEach(function(b){
    b.addEventListener("click",function(){ curRound=parseInt(b.getAttribute("data-round"),10); renderChips(); renderFixtures(); });
  });
}
function renderFixtures(){
  var box=document.getElementById("fixtureCard");
  var rd=(DATA.rounds||[])[curRound-1]||[];
  var meta=ROUND_META[curRound-1]||{d:"",e:""};
  var html='<div class="card__head"><h3>'+i18n('round')+' '+bn(curRound)+' · '+esc(fmtDate(meta))+'</h3><span class="sub">'+bn(rd.length)+' '+i18n('matches')+' · '+i18n('venueFull')+'</span></div>';
  if(curTab==="all"){
    (DATA.rounds||[]).forEach(function(r,idx){
      var mt=ROUND_META[idx]||{d:""};
      html+='<div style="padding:14px 18px 6px;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--ink-mute)">'+i18n('round')+' '+bn(idx+1)+' · '+esc(fmtDate(mt))+'</div>';
      html+=r.map(function(m){ return fxRow(m,idx); }).join("");
    });
  } else {
    html += rd.map(function(m,i){ return fxRow(m,curRound-1,i); }).join("");
  }
  box.innerHTML=html;
}
function fxRow(m,ri,mi){
  var played=m.played;
  var mid = played
    ? '<div class="fx__score num">'+bn(m.hg)+' – '+bn(m.ag)+'</div><div class="fx__time"><span class="tag ft">FT</span></div>'
    : '<div class="fx__score" style="font-size:14px;color:var(--ink-mute)">VS</div><div class="fx__time">'+esc(matchTime(ri,mi||0))+'</div>';
  return '<div class="fx">'+
    '<div class="fx__side">'+crest(m.h)+'<b>'+esc(teamName(m.h))+'</b></div>'+
    '<div class="fx__mid">'+mid+'</div>'+
    '<div class="fx__side away">'+crest(m.a)+'<b>'+esc(teamName(m.a))+'</b></div>'+
    '<div class="fx__round">'+(played?esc(fmtDate(ROUND_META[ri])):i18n('upcoming'))+'</div>'+
  '</div>';
}
document.getElementById("mainTabs").addEventListener("click",function(e){
  var b=e.target.closest("button[data-tab]"); if(!b) return;
  this.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
  b.classList.add("on");
  curTab=b.getAttribute("data-tab");
  if(curTab==="upcoming") curRound=PLAYED;
  if(curTab==="results") curRound=PLAYED;
  renderChips(); renderFixtures();
});
/* nav shortcut -> results tab */
document.addEventListener("click",function(e){
  var a=e.target.closest('a[data-goto="results"]');
  if(!a) return;
  var tab=document.querySelector('#mainTabs button[data-tab="results"]');
  if(tab) tab.click();
});

/* ---------------- teams ---------------- */
function renderTeams(){
  var grid=document.getElementById("teamGrid");
  grid.innerHTML = table.map(function(r){
    var t=T[r.code];
    var top=teamTopScorer(r.code);
    return '<div class="team-card" style="--tc:'+t.c1+'" data-team="'+r.code+'">'+
      '<div class="team-card__top">'+crest(r.code,"lg")+
        '<div><div class="team-card__nm">'+esc(t.name)+'</div><div class="team-card__meta">'+(LANG==='en' ? 'Season 4 · '+esc(t.short) : 'সিজন ৪ · '+esc(t.est)+' বাসিন্দা')+'</div></div></div>'+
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
    '<div style="font-size:12.5px;opacity:.85;font-weight:700">'+(LANG==='en' ? esc(t.short)+' · Mollapara Premier League Season 4' : esc(t.est)+' বাসিন্দা · মোল্লাপাড়া প্রিমিয়ার লিগ সিজন ৪')+'</div></div>'+
    '<button class="modal__close" onclick="closeModal()">✕</button>';

  var squad=teamSquad(code).slice().sort(function(a,b){ return (b.g||0)-(a.g||0); });
  var rows = squad.map(function(p){
    return '<div class="squad__row"><span class="no">'+bn(p.num)+'</span><span class="pn">'+esc(p.name)+'</span>'+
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
document.addEventListener("keydown",function(e){ if(e.key==="Escape") window.closeModal(); });

/* ---------------- news ---------------- */
var NEWS=[
  {cat:"ম্যাচ রিপোর্ট", d:"২৫ এপ্রিল ২০২৬", g:"linear-gradient(135deg,#e4003b,#ff7a00)",
   t:"রাউন্ড ৭ শেষে শীর্ষে উঠল স্টার স্পোর্টিং — শেষ রাউন্ডে লড়াই ফুরিয়ে উঠবে",
   cat_en:"Match Report", d_en:"25 Apr 2026", t_en:"Star Sporting go top after Round 7 — title race set for a tight finish", p_en:"Star Sporting Club beat Green Park United 3-1 at Society Field yesterday to move top of the table after Round 7. Only four teams can still stay in the title race over the final seven rounds.", au_en:"Reporter · Society Desk",
   p:"গতকাল সোসাইটি ফিল্ডে অনুষ্ঠিত ৭ম রাউন্ডের ম্যাচে স্টার স্পোর্টিং ক্লাব ৩-১ গ্রীন পার্ক ইউনাইটেডকে হারিয়ে টেবিলের শীর্মাখানে উঠে এসেছে। শেষ ৭ রাউন্ডে শুধু চারটি দলই টাইটল রেসে টিকে থাকার সুযোগ পাবে।",
   au:"প্রতিবেদক · সোসাইটি ডেস্ক"},
  {cat:"ঘোষণা", d:"২৩ এপ্রিল ২০২৬", g:"linear-gradient(135deg,#0a0a23,#2563eb)",
   t:"ফাইনালের দিন ঠিক হয়ে গেছে — ১৩ জুন, সন্ধ্যা ৬টায় সোসাইটি ফিল্ড",
   cat_en:"Announcement", d_en:"23 Apr 2026", t_en:"Final date confirmed — 13 June, 6pm at Society Field", p_en:"This year's final will be played on Friday 13 June at 6pm. The winners will lift the Society Cup, receive Tk 50,000 in cash and go straight into next season's title race. Entry for spectators is free.", au_en:"Committee",
   p:"এবারের ফাইনাল ১৩ জুন শুক্রবার সন্ধ্যা ৬টায় অনুষ্ঠিত হবে। বিজয়ী দল পাবে সোসাইটি কাপ, ৫০ হাজার টাকা নগদ পুরস্কার এবং পরের সিজনে সরাসরি টাইটল রেসের সুবিধা। দর্শক টিকিট ফ্রি।",
   au:"কমিটি"},
  {cat:"টপ স্কোরার", d:"২২ এপ্রিল ২০২৬", g:"linear-gradient(135deg,#7c3aed,#00a9e0)",
   t:"স্কোরিং লিগের শীর্ষে জামাল নূর — সাত ম্যাচে সাত গোল",
   cat_en:"Top Scorer", d_en:"22 Apr 2026", t_en:"Top scorer Jamal Noor leads the charts — seven goals in seven matches", p_en:"Green Park United forward Jamal Noor has kept his lead at the top of the scoring charts with seven goals in the first seven rounds. He averages 0.87 goals per match and his team has scored in every game.", au_en:"Stats Desk",
   p:"গ্রীন পার্ক ইউনাইটেডের ফরোয়ার্ড জামাল নূর প্রথম সাত রাউন্ডে সাত গোল করে টপ স্কোরারের লিড ধরে রেখেছেন। তিনি প্রতি ম্যাচে গড়ে ০.৮৭ গোল করেছেন এবং তাঁর দল প্রতিটি ম্যাচে অন্তত একটি গোল করেছে।",
   au:"স্ট্যাটস ডেস্ক"},
  {cat:"ফিচার্স", d:"১৯ এপ্রিল ২০২৬", g:"linear-gradient(135deg,#12a150,#00a3b4)",
   t:"এবার থেকে ম্যাচে ভিডিও রিপ্লে — বড় পর্দায় সরাসরি প্রেক্ষা",
   cat_en:"Features", d_en:"19 Apr 2026", t_en:"Video replays come to matches — live on the big screen", p_en:"A new LED screen has been installed beside the main football ground at Society Complex, where matches will be shown live every Friday to Sunday. Spectators can watch the whole match on screen and see replays to discuss the big moments.", au_en:"Society Management",
   p:"সোসাইটি কমপ্লেক্সের মূল ফুটবল মাঠের পাশে বসানো হয়েছে নতুন LED স্ক্রিন, যেখানে প্রতি শুক্রবার–রবিবার সরাসরি ম্যাচ দেখা যাবে। এতে দর্শকরা সারা ম্যাচ স্ক্রিনে দেখতে পারবেন এবং রিপ্লে দেখে যুক্তি ও আলোচনা করতে পারবেন।",
   au:"সোসাইটি ম্যানেজমেন্ট"},
  {cat:"টিম", d:"১৫ এপ্রিল ২০২৬", g:"linear-gradient(135deg,#ff7a00,#ffc400)",
   t:"মডেল টাউন ওয়ারিয়রর্সের নতুন কোচ — বিদেশি খেলোয়াড়দের নিয়ে নতুন শুরু",
   cat_en:"Team", d_en:"15 Apr 2026", t_en:"Model Town Warriors appoint a new coach — a fresh start with overseas players", p_en:"Model Town Warriors have brought in a new coach. Almost the whole squad has changed, so the team looks sharper in attack in the second half of the season. The coach said, 'We start afresh from the next match.'", au_en:"Sports",
   p:"মডেল টাউন ওয়ারিয়রর্স এনেছেন নতুন কোচ। দলের প্রায় সব খেলোয়াড় বদলে গেছে, ফলে দ্বিতীয় অর্ধে দলটি আক্রমণে আরও ঝালাই করে উঠেছে। কোচ বলেছেন, 'পরের ম্যাচ থেকেই আমরা নতুন শুরু করছি।'",
   au:"স্পোর্টস"},
  {cat:"ফ্যান জোন", d:"১১ এপ্রিল ২০২৬", g:"linear-gradient(135deg,#e4003b,#7c3aed)",
   t:"সাপোর্টার্স ক্লাব চালু — স্লোগান ও টি-শার্টের ডিজাইন প্রকাশ",
   cat_en:"Fan Zone", d_en:"11 Apr 2026", t_en:"Supporters' club launched — slogans and T-shirt designs revealed", p_en:"Ahead of the tournament, the teams' supporters' clubs have unveiled their own slogans and T-shirt designs. Before matches at the ground there will also be a chanting contest between the two sets of supporters. The loudest team wins a cup.", au_en:"Fan Zone",
   p:"টুর্নামেন্টের আগে দলগুলোর সাপোর্টার্স ক্লাব নিজস্ব স্লোগান ও টি-শার্টের ডিজাইন নিয়ে এসেছে। মাঠে ম্যাচের আগে দুই দলের সাপোর্টার্সদের মধ্যে কোরো তালির প্রতিযোগিতাও হবে। সেরা চিৎকারের দল পাবে এক বেল্লের কাপ।",
   au:"ফ্যান জোন"}
];
function renderNews(){
  document.getElementById("newsGrid").innerHTML = NEWS.map(function(n,i){
    var t=table[i%table.length];
    var en=LANG==='en';
    return '<article class="news-card">'+
      '<div class="news-card__img" style="background:'+n.g+'"><span class="news-card__cat">'+esc(en?(n.cat_en||n.cat):n.cat)+'</span></div>'+
      '<div class="news-card__body"><h4>'+esc(en?(n.t_en||n.t):n.t)+'</h4><p>'+esc(en?(n.p_en||n.p):n.p)+'</p>'+
      '<div class="news-card__foot"><span class="rd" style="background:'+grad(T[t.code])+'">'+esc(t.code)+'</span>'+
      '<span>'+esc(en?(n.d_en||n.d):n.d)+'</span><span style="margin-left:auto">'+esc(en?(n.au_en||n.au):n.au)+'</span></div></div></article>';
  }).join("");
}
/* ---------------- gallery ---------------- */
function renderGallery(){
  var items=[
    {g:"linear-gradient(135deg,#e4003b,#7a0b2e)", c:"ফাইনালের সময় সোসাইটি ফিল্ড — সিজন ৩", c_en:"Society Field at the final — Season 3", s:"Season 3 Final"},
    {g:"linear-gradient(135deg,#00a9e0,#0a0a23)", c:"টপ স্কোরার জামাল নূর", c_en:"Top scorer Jamal Noor", s:"Golden Boot"},
    {g:"linear-gradient(135deg,#ffc400,#ff7a00)", c:"ট্রফি উত্তোলন মুহূর্ত", c_en:"The trophy-lifting moment", s:"Champions"},
    {g:"linear-gradient(135deg,#12a150,#083344)", c:"গ্রীন পার্ক ইউনাইটেড চ্যাম্পিয়ন দল", c_en:"Green Park United, champions", s:"Season 3 Winners"},
    {g:"linear-gradient(135deg,#7c3aed,#2e1065)", c:"ফ্যান জোনের গলা ও স্লোগান", c_en:"Fan zone chants and slogans", s:"Supporters"},
    {g:"linear-gradient(135deg,#2563eb,#111e4c)", c:"নাইট ফুটবল — লাইট ফ্যাক্স", c_en:"Night football under the lights", s:"Night Match"},
    {g:"linear-gradient(135deg,#ff7a00,#e4003b)", c:"পেনাল্টি শুটে বিজয়", c_en:"Victory in the penalty shoot-out", s:"Shoot-out"},
    {g:"linear-gradient(135deg,#f2a516,#7a4a00)", c:"সেরা খেলোয়াড়ের পুরস্কার", c_en:"Best player award", s:"Man of the Match"}
  ];
  document.getElementById("galleryGrid").innerHTML = items.map(function(it){
    return '<div class="gal__item" style="background:'+it.g+'">'+
      '<svg viewBox="0 0 100 75" preserveAspectRatio="xMidYMid slice">'+
        '<g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4">'+
        '<circle cx="50" cy="37" r="16"/><path d="M50 21 L60 30 L55 42 L45 42 L40 30 Z"/>'+
        '<path d="M0 55 H100 M0 20 H100" opacity=".45"/></g>'+
        '<g fill="rgba(255,255,255,.16)"><rect x="0" y="0" width="100" height="75"/></g></svg>'+
      '<div class="gal__cap">'+esc(LANG==='en'?(it.c_en||it.c):it.c)+' · <span style="opacity:.75">'+esc(it.s)+'</span></div></div>';
  }).join("");
}
/* ---------------- previous champions ---------------- */
function renderChamps(){
  var ch=[
    {s:1, code:"GPU"},{s:2, code:"SSC"},{s:3, code:"SUN"}
  ];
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
  Chart.defaults.font.family="Segoe UI, system-ui, sans-serif";
  Chart.defaults.font.weight="600";
  Chart.defaults.color=isDark?"#aab0c6":"#8a8fa6";

  var goalsPerRound=[], labels=[];
  for(var i=0;i<PLAYED;i++){
    var g=0; (DATA.rounds[i]||[]).forEach(function(m){ if(m.played) g+=m.hg+m.ag; });
    goalsPerRound.push(g); labels.push("R"+bn(i+1));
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
  renderTeams(); renderNews(); renderGallery(); renderChamps();
  renderChips(); renderFixtures();
  if(typeof Chart!=="undefined") initCharts();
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

/* ---------------- init ---------------- */
applyStaticLang();
renderAll();
})();
