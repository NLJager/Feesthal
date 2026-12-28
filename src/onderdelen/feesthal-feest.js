// ============================================================
// FEESTHAL feest: vragenbank, herhalingsbewaking, valuta, competitie, oranje thema
// 1. Zet vragen.json naast je worker-bestand (maak die met maak-vragen.mjs).
//    Heb je die nog niet? Maak dan een bestand met: {"quiz":[],"estimate":[],"higher":[]}
// 2. Plak dit blok NA feesthal-fix.js en vóór `export default{`.
//    De import hieronder mag op topniveau midden in het bestand staan.
// 3. Injectie: voeg <script src="/feest.js"></script> toe na /alles.js.
// 4. Route in export default:
//    if(u.pathname==="/feest.js")return new Response(FEEST_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
// ============================================================

import QBANK from "./vragen.json";

const CUR_KEYS=["punten","munten","XP","sterren","tickets","EUR","USD","GBP","JPY","bitter","oliebol","frikandel","kroket","biertje","stroop","pinda","turf","eierbal","haring","tompouce","gehaktbal","friet","pepernoot","drop","kaas","knakworst","beschuit","eurocent","kerstkrans","koningskroon","paasei","pinksterbloem"];
const FEEST={quiz:QBANK.quiz||[],estimate:QBANK.estimate||[],higher:QBANK.higher||[]};
QUIZ.push(...FEEST.quiz.map(x=>[x.q,x.a,...x.w]));
ESTIMATE_QUESTIONS.push(...FEEST.estimate.map(x=>({prompt:x.prompt,answer:x.answer,unit:x.unit,explanation:x.explanation})));
HIGHER_ITEMS.push(...FEEST.higher.map(x=>[x.la,x.va,x.lb,x.vb,x.exp]));

// ---------- Herhaling: per kamer onthouden welke vragen al gespeeld zijn ----------
// Per soort maximaal 2000 bijgehouden. Daarna begint de lijst opnieuw, maar pas na 2000 verschillende vragen.
FeesthalRoom.prototype.markUsed=function(kind,idx){
 if(idx==null||idx<0)return;
 const d=this.data.played||(this.data.played={});
 const a=d[kind]||(d[kind]=[]);
 if(!a.includes(idx))a.push(idx);
 if(a.length>2000)a.splice(0,a.length-2000);
};
FeesthalRoom.prototype.unusedFirst=function(kind,pool){
 const used=new Set(this.data.played?.[kind]||[]);
 return [...shuffle(pool.filter(i=>!used.has(i))),...shuffle(pool.filter(i=>used.has(i)))];
};

// Wikikennis: Hoger of Lager gebruikt 20 vergelijkingen per spel, nog niet gespeeld eerst
const fBaseStartHigher=FeesthalRoom.prototype.startHigher;
FeesthalRoom.prototype.startHigher=function(){
 fBaseStartHigher.call(this);
 const g=this.data.game;
 g.deck=this.unusedFirst("higher",HIGHER_ITEMS.map((_,i)=>i)).slice(0,20);
 g.question=makeHigher(HIGHER_ITEMS[g.deck[0]]);
 this.markUsed("higher",g.deck[0]);
};
const fBaseSetHigher=FeesthalRoom.prototype.setHigherRound;
FeesthalRoom.prototype.setHigherRound=function(n){
 fBaseSetHigher.call(this,n);
 this.markUsed("higher",this.data.game.deck[n]);
};

// Schat het! en Wereldraadsel: eerst de nog niet gespeelde vragen
const fBaseStartEst=FeesthalRoom.prototype.startEstimate;
FeesthalRoom.prototype.startEstimate=function(round,order){
 const o=round===0?this.unusedFirst("estimate",order):order;
 fBaseStartEst.call(this,round,o);
 this.markUsed("estimate",o[round]);
};
const fBaseGeo=FeesthalRoom.prototype.startGeo;
FeesthalRoom.prototype.startGeo=function(round,order){
 const o=round===0?this.unusedFirst("geo",order):order;
 fBaseGeo.call(this,round,o);
 this.markUsed("geo",o[round]);
};

// Teken & Raad: woorden die al in de kamer gespeeld zijn, uitsluiten
const fBaseDraw=FeesthalRoom.prototype.startDraw;
FeesthalRoom.prototype.startDraw=function(round,prev){
 const played=(this.data.played?.draw||[]).map(i=>DRAW_WORDS[i]?.word).filter(Boolean);
 fBaseDraw.call(this,round,{usedWords:[...(prev?.usedWords||[]),...played]});
 this.markUsed("draw",DRAW_WORDS.findIndex(x=>x.word===this.data.game.secretWord));
};

// Weetjes-quiz en Spreekwoorden: elke ronde een nog niet gespeelde vraag
const fBaseExtra=FeesthalRoom.prototype.extraRound;
FeesthalRoom.prototype.extraRound=function(id,n){
 fBaseExtra.call(this,id,n);
 const g=this.data.game;
 if(!g||g.id!==id)return;
 if(id==="quiz"){
  const idx=this.unusedFirst("quiz",QUIZ.map((_,i)=>i))[0];
  const q=QUIZ[idx];
  g.prompt=q[0];
  g.options=shuffle(q.slice(1));
  this.extra.answer=q[1];
  this.markUsed("quiz",idx);
 }
 if(id==="spreuk"){
  const idx=this.unusedFirst("spreuk",SPREUK.map((_,i)=>i))[0];
  const s=SPREUK[idx];
  g.prompt=s[0]+" …";
  g.options=shuffle([s[1],...shuffle(SPREUK.filter(x=>x!==s).map(x=>x[1])).slice(0,3)]);
  this.extra.answer=s[1];
  this.markUsed("spreuk",idx);
 }
};

// ---------- Competitie: wie leidt, en een "Oei" bij een grote ronde ----------
const fBaseRC=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return fBaseRC.call(this);
 const leader=()=>{let best=null;for(const p of Object.values(this.data.players)){if((p.score||0)>0&&(!best||(p.score||0)>(best.score||0)))best=p}return best};
 const before=leader(),snap={};
 for(const pid of Object.keys(this.data.players))snap[pid]=this.data.players[pid].score||0;
 await fBaseRC.call(this);
 const after=leader();
 if(after&&before&&after.id!==before.id)this.meerSay(`🏁 ${after.name} neemt de leiding over van ${before.name}!`);
 else if(after&&!before)this.meerSay(`🏁 ${after.name} staat aan de leiding!`);
 for(const pid of Object.keys(this.data.players)){
  const gain=(this.data.players[pid].score||0)-(snap[pid]||0);
  if(gain>=1000)this.meerSay(`💥 Oei! ${this.data.players[pid].name} scoort +${gain} in één ronde!`);
 }
};

// ---------- Valuta: alleen weergave, de punten blijven gelijk ----------
const fBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=fBaseState.call(this,viewerId);
 // Eén punt-eenheid voor alles. Oude kamers met alleen een
 // pointUnit-instelling nemen die over als valuta.
 m.currency=this.data.currency
  ||(["munten","XP","sterren","tickets"].includes(this.data.settings?.global?.pointUnit)
     ?this.data.settings.global.pointUnit:"punten");
 return m;
};
const fBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p?.type==="currency"){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  if(this.data?.players?.[id]?.host&&CUR_KEYS.includes(p.value)){
   this.data.currency=p.value;
   await this.save();
   this.broadcast();
  }
  return;
 }
 return fBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: wordt geladen via /feest.js ----------
function feestClient(){
 const CUR={
  punten:{p:"",een:" punt",meer:" punten",rate:1,dec:0},
  munten:{p:"",een:" munt",meer:" munten",rate:1,dec:0},
  XP:{p:"",een:" XP",meer:" XP",rate:1,dec:0},
  sterren:{p:"",een:" ster",meer:" sterren",rate:1,dec:0},
  tickets:{p:"",een:" ticket",meer:" tickets",rate:1,dec:0},
  EUR:{p:"€ ",een:"",meer:"",rate:0.01,dec:2},
  USD:{p:"$ ",een:"",meer:"",rate:0.01,dec:2},
  GBP:{p:"£ ",een:"",meer:"",rate:0.01,dec:2},
  JPY:{p:"¥ ",een:"",meer:"",rate:1,dec:0},
  bitter:{p:"",een:" bitterbal 🟤",meer:" bitterballen 🟤",rate:0.01,dec:0,floor:true},
  oliebol:{p:"",een:" oliebol 🎆",meer:" oliebollen 🎆",rate:0.01,dec:0,floor:true},
  frikandel:{p:"",een:" frikandel 🌭",meer:" frikandellen 🌭",rate:0.005,dec:0,floor:true},
  kroket:{p:"",een:" kroket 🍟",meer:" kroketten 🍟",rate:0.01,dec:0,floor:true},
  biertje:{p:"",een:" biertje 🍺",meer:" biertjes 🍺",rate:0.002,dec:0,floor:true},
  stroop:{p:"",een:" stroopwafel 🧇",meer:" stroopwafels 🧇",rate:0.002,dec:0,floor:true},
  pinda:{p:"",een:" zakje pinda's 🥜",meer:" zakjes pinda's 🥜",rate:0.05,dec:0,floor:true},
  turf:{p:"",een:" turfje 🟫",meer:" turfjes 🟫",rate:0.01,dec:0,floor:true},
  eierbal:{p:"",een:" eierbal 🥚",meer:" eierballen 🥚",rate:0.005,dec:0,floor:true},
  haring:{p:"",een:" haring 🐟",meer:" haringen 🐟",rate:0.005,dec:0,floor:true},
  tompouce:{p:"",een:" tompouce 🍰",meer:" tompoucen 🍰",rate:0.005,dec:0,floor:true},
  gehaktbal:{p:"",een:" gehaktbal 🧆",meer:" gehaktballen 🧆",rate:0.01,dec:0,floor:true},
  friet:{p:"",een:" frietje 🍟",meer:" frietjes 🍟",rate:0.1,dec:0,floor:true},
  pepernoot:{p:"",een:" pepernoot 🟠",meer:" pepernoten 🟠",rate:0.1,dec:0,floor:true},
  drop:{p:"",een:" dropje ⚫",meer:" dropjes ⚫",rate:0.1,dec:0,floor:true},
  kaas:{p:"",een:" kaasblokje 🧀",meer:" kaasblokjes 🧀",rate:0.05,dec:0,floor:true},
  knakworst:{p:"",een:" knakworst 🌭",meer:" knakworsten 🌭",rate:0.02,dec:0,floor:true},
  beschuit:{p:"",een:" beschuit 🍞",meer:" beschuiten 🍞",rate:0.02,dec:0,floor:true},
  eurocent:{p:"",een:" eurocent 🪙",meer:" eurocent 🪙",rate:1,dec:0,floor:true},
  kerstkrans:{p:"",een:" kerstkransje 🎄",meer:" kerstkransjes 🎄",rate:0.02,dec:0,floor:true},
  koningskroon:{p:"",een:" koningskroon 👑",meer:" koningskronen 👑",rate:0.001,dec:0,floor:true},
  paasei:{p:"",een:" paaseitje 🐣",meer:" paaseitjes 🐣",rate:0.02,dec:0,floor:true},
  pinksterbloem:{p:"",een:" pinksterbloem 🕊️",meer:" pinksterbloemen 🕊️",rate:0.002,dec:0,floor:true}
 };
 const basePU=pointUnit;
 const EENHEID={punten:"punten",munten:"munten",XP:"XP",sterren:"sterren",tickets:"tickets"};
 pointUnit=function(){
  const c=state?.currency;
  if(c&&EENHEID[c])return EENHEID[c];
  if(c)return ""; // omgerekende valuta: convert() zet het label erbij
  return basePU();
 };
 const fmt=n=>{
  const c=CUR[state?.currency];
  if(!c)return String(n);
  let v=n*c.rate;
  if(c.floor)v=Math.floor(v);
  return c.p+v.toLocaleString("nl-NL",{minimumFractionDigits:c.dec,maximumFractionDigits:c.dec})
   +(v===1?c.een:c.meer);
 };
 // Scores in de pagina omzetten naar de gekozen valuta (elke 300 ms, dus ook na herbouw van het scherm)
 function convert(){
  if(!state?.currency)return;
  const zet=el=>{
   // Alleen kale punten omzetten. Anders zet de volgende tick de eigen
   // output ("10 bitterballen") opnieuw om en zakt alles naar 0.
   if(el.querySelector?.("span"))return; // podium count-up loopt: niet halverwege bevriezen
   const m=el.textContent.match(/^\s*(-?\d+)\s*(punten|munten|XP|sterren|tickets)?\s*$/);
   if(m)el.textContent=fmt(Number(m[1]));
  };
  document.querySelectorAll(".score,.podium-points,.lq-score").forEach(zet);
  if(!EENHEID[state.currency])
   document.querySelectorAll(".live-score strong,#vbPunten").forEach(zet);
 }
 setInterval(()=>{if(!document.hidden)convert()},1500);

 // Oranje Nederlands thema
 const st=document.createElement("style");
 st.textContent=`
 :root{--gold:#ff7a00}
 body{background:radial-gradient(ellipse at 50% -10%,#ff8c1a 0,#7a2f00 40%,#1b0c02 100%)!important}
 button{background:linear-gradient(135deg,#ff9f2e,#e85d04)!important;color:#1b0c02!important}
 button.secondary,button.ghost{background:#3a2412!important;color:#ffe6c7!important;border:1px solid #7a4b1f!important}
 .brand h1{color:#ffb35c!important;text-shadow:0 4px 24px #ff7a0066!important}
 .brand .eyebrow{color:#fff!important;text-shadow:0 1px 8px #000a!important}
 .brand p{color:#ffe6c7!important;text-shadow:0 1px 8px #000a!important}
 .brand-mark{background:linear-gradient(145deg,#ffb35c,#e85d04)!important}
 .card{border-color:#5a3418!important}
 .hero{background:radial-gradient(ellipse at 50% 0,#8a3d00 0,#3a1d08 60%,#24130a 100%)!important}
 .tab.active{background:#ff9f2e!important}
 input:focus,select:focus{border-color:#ff9f2e!important}
 #cbCode{color:#ffb35c!important}
 .rain{position:fixed;top:-40px;font-size:24px;z-index:70;pointer-events:none;animation:feestFall 3.5s linear forwards}
 @keyframes feestFall{to{transform:translateY(110vh) rotate(360deg)}}
 body[data-effects="off"] .rain{display:none}
 `;
 document.head.appendChild(st);
 const h1=document.querySelector(".brand h1");
 if(h1&&!h1.dataset.nl){h1.dataset.nl="1";h1.textContent="🇳🇱 "+h1.textContent}


 // Valuta kiezen in de admin
 const card=document.querySelector("#panel-admin .card");
 if(card){
  const sec=document.createElement("div");
  sec.className="setting-section";
  sec.innerHTML='<h3>💶 Punt-eenheid</h3><p class="note">Alleen weergave: de punten zelf veranderen niet.</p><select id="curSel"><option value="punten">Punten</option><option value="munten">Munten</option><option value="XP">XP</option><option value="sterren">Sterren</option><option value="tickets">Tickets</option><option value="EUR">Euro (€)</option><option value="USD">Dollar ($)</option><option value="GBP">Pond (£)</option><option value="JPY">Yen (¥)</option><option value="bitter">Bitterballen 🟤</option><option value="oliebol">Oliebollen 🎆</option><option value="frikandel">Frikandellen 🌭</option><option value="kroket">Kroketten 🍟</option><option value="biertje">Biertjes 🍺</option><option value="stroop">Stroopwafels 🧇</option><option value="pinda">Zakjes pinda\'s 🥜</option><option value="turf">Turfjes (Klazienaveen!) 🟫</option><option value="eierbal">Eierballen 🥚</option><option value="haring">Haringen 🐟</option><option value="tompouce">Tompoucen 🍰</option><option value="gehaktbal">Gehaktballen 🧆</option><option value="friet">Frietjes 🍟</option><option value="pepernoot">Pepernoten 🟠</option><option value="drop">Dropjes ⚫</option><option value="kaas">Kaasblokjes 🧀</option><option value="knakworst">Knakworsten 🌭</option><option value="beschuit">Beschuiten 🍞</option><option value="eurocent">Eurocent 🪙</option><option value="kerstkrans">Kerstkransjes 🎄</option><option value="koningskroon">Koningskronen 👑</option><option value="paasei">Paaseitjes 🐣</option><option value="pinksterbloem">Pinksterbloemen 🕊️</option></select><p class="note" id="curVoorbeeld"></p>';
  card.append(sec);
  $("curSel").onchange=()=>send("currency",{value:$("curSel").value});
 }

 // Confetti-regen op het podium
 function rain(){
  const emo=["🧡","🎉","🇳🇱","🎊","🟠","✨"];
  for(let i=0;i<36;i++){
   const s=document.createElement("span");
   s.className="rain";
   s.textContent=emo[i%emo.length];
   s.style.left=Math.random()*96+"%";
   s.style.animationDelay=Math.random()*1.5+"s";
   document.body.appendChild(s);
   setTimeout(()=>s.remove(),6000);
  }
 }
 const bState=renderState;
 renderState=function(d){
  bState(d);
  const s=$("curSel");
  if(s&&d.currency&&document.activeElement!==s)s.value=d.currency;
  const vb=$("curVoorbeeld");
  if(vb)vb.textContent="Voorbeeld: 1000 punten = "+fmt(1000);
 };
 let pod=false;
 const bGame=renderGame;
 renderGame=function(g){
  bGame(g);
  if(g?.id==="podium"){if(!pod){pod=true;rain()}}
  else pod=false;
 };
 convert();
}
const FEEST_JS="("+feestClient.toString()+")();";
