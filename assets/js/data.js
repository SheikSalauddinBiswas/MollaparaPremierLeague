/* ============================================================
   MPL Season 4 — SITE DATA
   Sob data ekhane: nam, team, player, score, news, gallery.
   Admin panel (admin/) ei file-tai edit kore.
   ============================================================ */
var SITE = {
 "brandNameBn": "মোল্লাপাড়া প্রিমিয়ার লিগ",
 "brandNameEn": "Mollapara Premier League",
 "heroBadgeBn": "● সিজন ৪ · ২০২৬",
 "heroBadgeEn": "● Season 4 · 2026",
 "heroTitleBn": "মোল্লাপাড়া প্রিমিয়ার লিগ",
 "heroTitleEn": "Mollapara Premier League",
 "heroTextBn": "প্রতি বছর আমাদের সোসাইটির বার্ষিক ফুটবল টুর্নামেন্ট — এবার সিজন ৪। ১২টি দল, ১ রাউন্ড, ২৪টি ম্যাচ। দর্শক হিসেবে থাকুন, লাইভ স্কোর দেখুন, এবং চ্যাম্পিয়ন দলের স্বীকৃতি নিন।",
 "heroTextEn": "Our society's annual football tournament — now in Season 4. 12 teams, 1 round, 24 matches. Come and watch, follow the live scores, and cheer for the champions.",
 "heroGroundBn": "মাঠঃ দি গ্রিন ফিল্ড, হালিশহর চৌধুরীপাড়া",
 "heroGroundEn": "Ground: The Green Field, Halishahar Chowdhury Para",
 "heroStartBn": "শুরুঃ ১৬ ডিসেম্বর ২০২৬",
 "heroStartEn": "Starts: 16 December 2026",
 "heroTrophyBn": "ট্রফিঃ সোসাইটি কাপ",
 "heroTrophyEn": "Trophy: Society Cup",
 "footerAboutBn": "আমাদের সোসাইটির বার্ষিক ফুটবল টুর্নামেন্টের অফিসিয়াল ওয়েবসাইট। ম্যাচ, ফলাফল, স্ট্যান্ডিংস ও সব আপডেট এক জায়গায়।",
 "footerAboutEn": "The official website of our society's annual football tournament. Matches, results, standings and every update in one place.",
 "footerVenueBn": "সাইট: দি গ্রিন ফিল্ড, হালিশহর চৌধুরীপাড়া · ম্যাচ ডে: বুধ বার - শুক্র বার",
 "footerVenueEn": "Venue: The Green Field, Halishahar Chowdhury Para · Match days: Wednesday–Friday",
 "copyrightBn": "© ২০২৬ মোল্লাপাড়া প্রিমিয়ার লিগ — সব অধিকার সংরক্ষিত।",
 "copyrightEn": "© 2026 Mollapara Premier League — All rights reserved.",
 "tickerSeasonBn": "সিজন ৪ · ১২ দল · ২৪ ম্যাচ · সোসাইটি কাপ",
 "tickerSeasonEn": "Season 4 · 12 teams · 24 matches · Society Cup",
 "announcementBn": "",
 "announcementEn": ""
};

var DATA = {
 "teams": [
  {
   "name": "Molla para Attackers",
   "code": "MPA",
   "short": "Red Park",
   "c1": "#CDE7CA",
   "c2": "#083C1E",
   "est": "মোল্লাপাড়া অ্যাটাকার্স",
   "logo": "mpa.png"
  },
  {
   "name": "Molla Para Double Days",
   "code": "MPDD",
   "short": "Lake View",
   "c1": "#00A3B4",
   "c2": "#08323f",
   "est": "মোল্লাপাড়া ডাবল ডেইস",
   "logo": "mpdd.png"
  },
  {
   "name": "Molla Para Wizards",
   "code": "MPWZ",
   "short": "Star Sporting",
   "c1": "#F2A516",
   "c2": "#7A4A00",
   "est": "মোল্লাপাড়া উইজার্ডস",
   "logo": "mpwz.png"
  },
  {
   "name": "Molla Para Boommers",
   "code": "MPB",
   "short": "Sunrise",
   "c1": "#F2681F",
   "c2": "#6B2103",
   "est": "মোল্লাপাড়া বুমার্স",
   "logo": "mpb.png"
  },
  {
   "name": "Molla Para United",
   "code": "MPU",
   "short": "Model Town",
   "c1": "#8E1B3A",
   "c2": "#3B0715",
   "est": "মোল্লাপাড়া ইউনাইটেড",
   "logo": "mpu.png"
  },
  {
   "name": "Molla Para Lookouts",
   "code": "MPL",
   "short": "City XI",
   "c1": "#2563EB",
   "c2": "#111E4C",
   "est": "মোল্লাপাড়া লুকআউটস",
   "logo": "mpl.png"
  },
  {
   "name": "Molla Para Mongla",
   "code": "MPM",
   "short": "Blue Diamond",
   "c1": "#0EA5E9",
   "c2": "#08324A",
   "est": "মোল্লাপাড়া মংলা",
   "logo": "mpm.png"
  },
  {
   "name": "Molla Para Fighters",
   "code": "MPF",
   "short": "Young Star",
   "c1": "#7C3AED",
   "c2": "#2E1065",
   "est": "মোল্লাপাড়া  ফাইটার্স",
   "logo": "mpf.png"
  },
  {
   "name": "Molla Para Warriors",
   "code": "MPW",
   "short": "Molla Para Warriors",
   "c1": "#F4FF14",
   "c2": "#A5BA00",
   "est": "মোল্লাপাড়া ওয়ারিয়স",
   "logo": "mpw.png"
  },
  {
   "name": "Molla Para Titans",
   "code": "MPT",
   "short": "Molla Para Titans",
   "c1": "#00F272",
   "c2": "#00944B",
   "est": "মোল্লাপাড়া টাইটানস",
   "logo": "mpt.png"
  },
  {
   "name": "Molla Para Young Star",
   "code": "MPYS",
   "short": "Molla Para Young Star",
   "c1": "#FF0000",
   "c2": "#8A0000",
   "est": "মোল্লাপাড়া ইয়াং এস্টার",
   "logo": "mpys.png"
  },
  {
   "name": "Molla Para Vipers",
   "code": "MPV",
   "short": "Molla Para Vipers",
   "c1": "#FF00AA",
   "c2": "#A1006A",
   "est": "মোল্লাপাড়া ভাইপার্স",
   "logo": "mpv.png"
  }
 ],
 "squads": {
  "MPA": [
   {
    "id": "MPA0",
    "name": "Akib",
    "pos": "MF",
    "num": 23,
    "g": 0
   },
   {
    "id": "MPA1",
    "name": "শাওন",
    "pos": "MF",
    "num": 7,
    "g": 0
   },
   {
    "id": "MPA2",
    "name": "তানফি",
    "pos": "FW",
    "num": 10,
    "g": 0
   },
   {
    "id": "MPA3",
    "name": "সাফায়েত",
    "pos": "FW",
    "num": 17,
    "g": 0
   },
   {
    "id": "MPA4",
    "name": "রুবেল",
    "pos": "DF",
    "num": 21,
    "g": 0
   },
   {
    "id": "MPA5",
    "name": "তৌসিফ",
    "pos": "GK",
    "num": 1,
    "g": 0
   },
   {
    "id": "MPA6",
    "name": "শাহারিয়া",
    "pos": "GK",
    "num": 111,
    "g": 0
   }
  ],
  "MPW": [
   {
    "id": "MPW0",
    "name": "Wahidul",
    "pos": "MF",
    "num": 21,
    "g": 0
   },
   {
    "id": "MPW1",
    "name": "Numairul",
    "pos": "MF",
    "num": 9,
    "g": 0
   },
   {
    "id": "MPW2",
    "name": "Yeasin Mahmud",
    "pos": "MF",
    "num": 17,
    "g": 0
   },
   {
    "id": "MPW3",
    "name": "M.Anik",
    "pos": "MF",
    "num": 19,
    "g": 0
   },
   {
    "id": "MPW4",
    "name": "Arif Moinuddin",
    "pos": "MF",
    "num": 33,
    "g": 0
   },
   {
    "id": "MPW5",
    "name": "MD. Rokon",
    "pos": "MF",
    "num": 9,
    "g": 0
   },
   {
    "id": "MPW6",
    "name": "MD. Kaisar",
    "pos": "MF",
    "num": 10,
    "g": 0
   }
  ],
  "MPU": [
   {
    "id": "MPU0",
    "name": "MD.Anwar",
    "pos": "MF",
    "num": 11,
    "g": 0
   },
   {
    "id": "MPU1",
    "name": "S. Meheraj",
    "pos": "MF",
    "num": 21,
    "g": 0
   },
   {
    "id": "MPU2",
    "name": "Adnan",
    "pos": "MF",
    "num": 10,
    "g": 0
   },
   {
    "id": "MPU3",
    "name": "Asif",
    "pos": "MF",
    "num": 15,
    "g": 0
   },
   {
    "id": "MPU4",
    "name": "Tasip",
    "pos": "MF",
    "num": 30,
    "g": 0
   },
   {
    "id": "MPU5",
    "name": "Foysal",
    "pos": "MF",
    "num": 7,
    "g": 0
   },
   {
    "id": "MPU6",
    "name": "Arafat",
    "pos": "MF",
    "num": 22,
    "g": 0
   }
  ]
 },
 "rounds": [
  [
   {
    "h": "MPA",
    "a": "MPU",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPM",
    "a": "MPYS",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPV",
    "a": "MPDD",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPL",
    "a": "MPW",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPWZ",
    "a": "MPB",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPF",
    "a": "MPT",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPA",
    "a": "MPDD",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPYS",
    "a": "MPW",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPU",
    "a": "MPWZ",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPL",
    "a": "MPM",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPV",
    "a": "MPB",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPW",
    "a": "MPT",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPDD",
    "a": "MPWZ",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPL",
    "a": "MPF",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPA",
    "a": "MPB",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPM",
    "a": "MPW",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPV",
    "a": "MPU",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPYS",
    "a": "MPT",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPB",
    "a": "MPDD",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPF",
    "a": "MPM",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPV",
    "a": "MPU",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPL",
    "a": "MPYS",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPA",
    "a": "MPWZ",
    "hg": null,
    "ag": null,
    "played": false
   },
   {
    "h": "MPF",
    "a": "MPT",
    "hg": null,
    "ag": null,
    "played": false
   }
  ]
 ],
 "motm": [],
 "played": 7
};

var ROUND_META = [
 {
  "d": "১৬ ডিসেম্বর",
  "e": "16 Dec"
 }
];

var TIMES = [
 "৪:৩০ অপরাহ্ন",
 "৫:০০ অপরাহ্ন",
 "৪:৩০ অপরাহ্ন",
 "৫:৩০ অপরাহ্ন",
 "৪:০০ অপরাহ্ন",
 "৬:০০ অপরাহ্ন"
];

var TIMES_EN = [
 "4:30 PM",
 "5:00 PM",
 "4:30 PM",
 "5:30 PM",
 "4:00 PM",
 "6:00 PM"
];

var NEWS = [
 {
  "cat": "ম্যাচ রিপোর্ট",
  "d": "২৫ এপ্রিল ২০২৬",
  "g": "linear-gradient(135deg,#e4003b,#ff7a00)",
  "t": "রাউন্ড ৭ শেষে শীর্ষে উঠল স্টার স্পোর্টিং — শেষ রাউন্ডে লড়াই ফুরিয়ে উঠবে",
  "cat_en": "Match Report",
  "d_en": "25 Apr 2026",
  "t_en": "Star Sporting go top after Round 7 — title race set for a tight finish",
  "p_en": "Star Sporting Club beat Green Park United 3-1 at Society Field yesterday to move top of the table after Round 7. Only four teams can still stay in the title race over the final seven rounds.",
  "au_en": "Reporter · Society Desk",
  "p": "গতকাল সোসাইটি ফিল্ডে অনুষ্ঠিত ৭ম রাউন্ডের ম্যাচে স্টার স্পোর্টিং ক্লাব ৩-১ গ্রীন পার্ক ইউনাইটেডকে হারিয়ে টেবিলের শীর্মাখানে উঠে এসেছে। শেষ ৭ রাউন্ডে শুধু চারটি দলই টাইটল রেসে টিকে থাকার সুযোগ পাবে।",
  "au": "প্রতিবেদক · সোসাইটি ডেস্ক"
 },
 {
  "cat": "ঘোষণা",
  "d": "২৩ এপ্রিল ২০২৬",
  "g": "linear-gradient(135deg,#0a0a23,#2563eb)",
  "t": "ফাইনালের দিন ঠিক হয়ে গেছে — ১৩ জুন, সন্ধ্যা ৬টায় সোসাইটি ফিল্ড",
  "cat_en": "Announcement",
  "d_en": "23 Apr 2026",
  "t_en": "Final date confirmed — 13 June, 6pm at Society Field",
  "p_en": "This year's final will be played on Friday 13 June at 6pm. The winners will lift the Society Cup, receive Tk 50,000 in cash and go straight into next season's title race. Entry for spectators is free.",
  "au_en": "Committee",
  "p": "এবারের ফাইনাল ১৩ জুন শুক্রবার সন্ধ্যা ৬টায় অনুষ্ঠিত হবে। বিজয়ী দল পাবে সোসাইটি কাপ, ৫০ হাজার টাকা নগদ পুরস্কার এবং পরের সিজনে সরাসরি টাইটল রেসের সুবিধা। দর্শক টিকিট ফ্রি।",
  "au": "কমিটি"
 },
 {
  "cat": "টপ স্কোরার",
  "d": "২২ এপ্রিল ২০২৬",
  "g": "linear-gradient(135deg,#7c3aed,#00a9e0)",
  "t": "স্কোরিং লিগের শীর্ষে জামাল নূর — সাত ম্যাচে সাত গোল",
  "cat_en": "Top Scorer",
  "d_en": "22 Apr 2026",
  "t_en": "Top scorer Jamal Noor leads the charts — seven goals in seven matches",
  "p_en": "Green Park United forward Jamal Noor has kept his lead at the top of the scoring charts with seven goals in the first seven rounds. He averages 0.87 goals per match and his team has scored in every game.",
  "au_en": "Stats Desk",
  "p": "গ্রীন পার্ক ইউনাইটেডের ফরোয়ার্ড জামাল নূর প্রথম সাত রাউন্ডে সাত গোল করে টপ স্কোরারের লিড ধরে রেখেছেন। তিনি প্রতি ম্যাচে গড়ে ০.৮৭ গোল করেছেন এবং তাঁর দল প্রতিটি ম্যাচে অন্তত একটি গোল করেছে।",
  "au": "স্ট্যাটস ডেস্ক"
 },
 {
  "cat": "ফিচার্স",
  "d": "১৯ এপ্রিল ২০২৬",
  "g": "linear-gradient(135deg,#12a150,#00a3b4)",
  "t": "এবার থেকে ম্যাচে ভিডিও রিপ্লে — বড় পর্দায় সরাসরি প্রেক্ষা",
  "cat_en": "Features",
  "d_en": "19 Apr 2026",
  "t_en": "Video replays come to matches — live on the big screen",
  "p_en": "A new LED screen has been installed beside the main football ground at Society Complex, where matches will be shown live every Friday to Sunday. Spectators can watch the whole match on screen and see replays to discuss the big moments.",
  "au_en": "Society Management",
  "p": "সোসাইটি কমপ্লেক্সের মূল ফুটবল মাঠের পাশে বসানো হয়েছে নতুন LED স্ক্রিন, যেখানে প্রতি শুক্রবার–রবিবার সরাসরি ম্যাচ দেখা যাবে। এতে দর্শকরা সারা ম্যাচ স্ক্রিনে দেখতে পারবেন এবং রিপ্লে দেখে যুক্তি ও আলোচনা করতে পারবেন।",
  "au": "সোসাইটি ম্যানেজমেন্ট"
 },
 {
  "cat": "টিম",
  "d": "১৫ এপ্রিল ২০২৬",
  "g": "linear-gradient(135deg,#ff7a00,#ffc400)",
  "t": "মডেল টাউন ওয়ারিয়রর্সের নতুন কোচ — বিদেশি খেলোয়াড়দের নিয়ে নতুন শুরু",
  "cat_en": "Team",
  "d_en": "15 Apr 2026",
  "t_en": "Model Town Warriors appoint a new coach — a fresh start with overseas players",
  "p_en": "Model Town Warriors have brought in a new coach. Almost the whole squad has changed, so the team looks sharper in attack in the second half of the season. The coach said, 'We start afresh from the next match.'",
  "au_en": "Sports",
  "p": "মডেল টাউন ওয়ারিয়রর্স এনেছেন নতুন কোচ। দলের প্রায় সব খেলোয়াড় বদলে গেছে, ফলে দ্বিতীয় অর্ধে দলটি আক্রমণে আরও ঝালাই করে উঠেছে। কোচ বলেছেন, 'পরের ম্যাচ থেকেই আমরা নতুন শুরু করছি।'",
  "au": "স্পোর্টস"
 },
 {
  "cat": "ফ্যান জোন",
  "d": "১১ এপ্রিল ২০২৬",
  "g": "linear-gradient(135deg,#e4003b,#7c3aed)",
  "t": "সাপোর্টার্স ক্লাব চালু — স্লোগান ও টি-শার্টের ডিজাইন প্রকাশ",
  "cat_en": "Fan Zone",
  "d_en": "11 Apr 2026",
  "t_en": "Supporters' club launched — slogans and T-shirt designs revealed",
  "p_en": "Ahead of the tournament, the teams' supporters' clubs have unveiled their own slogans and T-shirt designs. Before matches at the ground there will also be a chanting contest between the two sets of supporters. The loudest team wins a cup.",
  "au_en": "Fan Zone",
  "p": "টুর্নামেন্টের আগে দলগুলোর সাপোর্টার্স ক্লাব নিজস্ব স্লোগান ও টি-শার্টের ডিজাইন নিয়ে এসেছে। মাঠে ম্যাচের আগে দুই দলের সাপোর্টার্সদের মধ্যে কোরো তালির প্রতিযোগিতাও হবে। সেরা চিৎকারের দল পাবে এক বেল্লের কাপ।",
  "au": "ফ্যান জোন"
 }
];

var GALLERY = [
 {
  "g": "linear-gradient(135deg,#e4003b,#7a0b2e)",
  "c": "ফাইনালের সময় সোসাইটি ফিল্ড — সিজন ৩",
  "c_en": "Society Field at the final — Season 3",
  "s": "Season 3 Final"
 },
 {
  "g": "linear-gradient(135deg,#00a9e0,#0a0a23)",
  "c": "টপ স্কোরার জামাল নূর",
  "c_en": "Top scorer Jamal Noor",
  "s": "Golden Boot"
 },
 {
  "g": "linear-gradient(135deg,#ffc400,#ff7a00)",
  "c": "ট্রফি উত্তোলন মুহূর্ত",
  "c_en": "The trophy-lifting moment",
  "s": "Champions"
 },
 {
  "g": "linear-gradient(135deg,#12a150,#083344)",
  "c": "গ্রীন পার্ক ইউনাইটেড চ্যাম্পিয়ন দল",
  "c_en": "Green Park United, champions",
  "s": "Season 3 Winners"
 },
 {
  "g": "linear-gradient(135deg,#7c3aed,#2e1065)",
  "c": "ফ্যান জোনের গলা ও স্লোগান",
  "c_en": "Fan zone chants and slogans",
  "s": "Supporters"
 },
 {
  "g": "linear-gradient(135deg,#2563eb,#111e4c)",
  "c": "নাইট ফুটবল — লাইট ফ্যাক্স",
  "c_en": "Night football under the lights",
  "s": "Night Match"
 },
 {
  "g": "linear-gradient(135deg,#ff7a00,#e4003b)",
  "c": "পেনাল্টি শুটে বিজয়",
  "c_en": "Victory in the penalty shoot-out",
  "s": "Shoot-out"
 },
 {
  "g": "linear-gradient(135deg,#f2a516,#7a4a00)",
  "c": "সেরা খেলোয়াড়ের পুরস্কার",
  "c_en": "Best player award",
  "s": "Man of the Match"
 }
];

var CHAMPS = [
 {
  "s": 1,
  "code": "GPU"
 },
 {
  "s": 2,
  "code": "SSC"
 },
 {
  "s": 3,
  "code": "SUN"
 }
];

/* Admin panel override: admin theke "Save" korle ei browser-e bodle jawa
   data ekhane theke load hobe. Live site-e (GitHub Pages) data.js file-tai asol. */
try {
  var __ov = JSON.parse(localStorage.getItem("mpl-admin-data") || "null");
  if (__ov) {
    ["SITE", "DATA", "ROUND_META", "TIMES", "TIMES_EN", "NEWS", "GALLERY", "CHAMPS"].forEach(function (k) {
      if (__ov[k] !== undefined) window[k] = __ov[k];
    });
  }
} catch (e) {}
