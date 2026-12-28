// ============================================================
// FEESTHAL meer: dubbele punten, combo's, stemmen, aankondigingen
// 1. Plak dit blok NA de extras-blokken en vóór `export default{`.
//    De server-onderdelen zijn wrappers op de class (geen andere wijzigingen nodig).
// 2. In `export default`, voeg aan de HTML-injectie toe: <script src="/meer.js"></script>
//    (direct na /telefoon.js).
// 3. Voeg de route toe:
//    if(u.pathname==="/meer.js")return new Response(MEER_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
// ============================================================

const MEER_NAMES={draw:"Teken & Raad",pano:"🌍 Waar ben ik? (Geo-raadspel)",mrwhite:"🕵️ Mr White"};
const MEER_IDS=Object.keys(MEER_NAMES);

// Aantal rondes van het huidige spel
function meerTotal(g){
 // g.total is de echte rondentelling incl. instellingen; de vaste
 // ROUNDS-waarden gaven dubbele punten in de verkeerde ronde zodra
 // de partyleider het aantal rondes aanpaste (ronde E).
 if(g.total)return g.total;
 if(g.id==="higher")return g.deck?.length||8;
 if(g.id==="draw")return ROUNDS.draw;
 if(g.id==="geo"||g.id==="estimate")return ROUNDS[g.id];
 if(g.id==="pano")return ROUNDS.pano;
 if(g.total)return g.total;
 return EXTRA[g.id]?.rounds||({bluf:5,waarschijnlijk:6,golf:6,zeg:6,emoji:8,wie:4}[g.id])||5;
}

// Wie heeft deze ronde goed geantwoord? null = dit spel telt niet mee voor combo's.
function meerSuccess(g){
 const out={};
 if(g.id==="higher")for(const pid of g.participants)out[pid]=g.answers[pid]===g.question.correct;
 else if(g.id==="draw")for(const pid of g.guessers)out[pid]=!!g.guesses[pid];
 // Ronde AW: combo's gelden voor alle 3 spellen van Frank.
 // Waar ben ik?: goede regio (2000+ geo) telt als raak.
 else if(g.id==="pano")for(const pid of g.participants)out[pid]=(g.results?.[pid]?.geoPoints||0)>=2000;
 else if(g.id==="mrwhite")for(const pid of g.participants)out[pid]=(g.results?.[pid]?.points||0)>=150;
 else if(g.id==="geo"||(EXTRA_IDS.includes(g.id)&&g.id!=="reflex")||["bluf","waarschijnlijk","golf","zeg","emoji","wie","duel"].includes(g.id))for(const pid of g.participants)out[pid]=!!g.results?.[pid]?.correct;
 else return null;
 return out;
}

FeesthalRoom.prototype.meerSay=function(text){
 const m={id:"feesthal",name:"Feesthal",text,at:Date.now()};
 this.data.chat=[...(this.data.chat||[]),m].slice(-40);
 this.broadcast({type:"chat",message:m});
};

// Dubbele punten in de laatste ronde + combo's (3+ goed op rij: bonus +100 per extra ronde, max 500)
const meerBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return meerBaseReveal.call(this);
 if(g.round===0)this.meerStreak={};
 const before={};
 for(const pid of Object.keys(this.data.players))before[pid]=this.data.players[pid].score||0;
 await meerBaseReveal.call(this);
 if(!g.revealed)return;
 const msgs=[];
 g.bonusUitleg={};
 if(g.round+1>=meerTotal(g)){
  let any=false;
  for(const pid of Object.keys(this.data.players)){
   const gained=(this.data.players[pid].score||0)-before[pid];
   if(gained>0){this.addScore(pid,gained);any=true;(g.bonusUitleg[pid]=g.bonusUitleg[pid]||{}).dubbel=gained}
  }
  if(any)msgs.push("⭐ Dubbele punten in de laatste ronde!");
 }
 const sc=meerSuccess(g);
 if(sc){
  this.meerStreak=this.meerStreak||{};
  for(const pid of Object.keys(sc)){
   if(!sc[pid]){this.meerStreak[pid]=0;continue}
   const n=(this.meerStreak[pid]||0)+1;
   this.meerStreak[pid]=n;
   if(n>=3){
    const bonus=Math.min(500,(n-2)*100);
    this.addScore(pid,bonus);
    const bu=(g.bonusUitleg[pid]=g.bonusUitleg[pid]||{});bu.combo=bonus;bu.comboN=n;
    msgs.push(`🔥 ${this.data.players[pid]?.name||"Speler"}: combo x${n} (+${bonus})`);
   }
  }
 }
 if(msgs.length)this.meerSay(msgs.join("  ·  "));
};

// Podium: stemmen op het volgende spel
const meerBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 const prev=this.data.game?.id;
 if(prev&&prev!=="podium")this.meerLast=prev;
 meerBasePodium.call(this);
 this.votes={};
 this.data.game.votes={};
};

FeesthalRoom.prototype.meerTally=function(){
 const t={};
 for(const pid of this.connectedIds()){
  const v=this.votes?.[pid];
  if(v)t[v]=(t[v]||0)+1;
 }
 return t;
};

FeesthalRoom.prototype.meerStart=async function(forceerPick){
 const t=this.meerTally(),vals=Object.values(t),best=vals.length?Math.max(...vals):0;
 const top=best?Object.keys(t).filter(k=>t[k]===best):[MEER_IDS.includes(this.meerLast)?this.meerLast:"pano"];
 const pick=forceerPick&&MEER_IDS.includes(forceerPick)?forceerPick:top[Math.floor(Math.random()*top.length)];
 const minSpelers=pick==="pano"?1:pick==="mrwhite"?4:2;
 if(this.connectedIds().length<minSpelers){
  this.meerSay(minSpelers===1?"Er moet minimaal één speler verbonden zijn."
   :`Dit spel heeft minimaal ${minSpelers} spelers nodig. Kies een ander spel!`);
  return;
 }
 const host=Object.values(this.data.players).find(p=>p.host)||Object.values(this.data.players)[0];
 const fail=m=>this.meerSay(m);
 // Pano/extra doen freshStartIfNeeded zelf (na geslaagde start);
 // de vier directe spellen hebben het hier nodig.
 if(["higher","geo","draw","estimate"].includes(pick))this.freshStartIfNeeded();
 this.data.gameStarted=true;
 if(pick==="higher")this.startHigher();
 else if(pick==="geo")this.startGeo(0,shuffle(GEO_LOCATIONS.map((_,i)=>i)));
 else if(pick==="draw")this.startDraw(0,null);
 else if(pick==="estimate")this.startEstimate(0,shuffle(ESTIMATE_QUESTIONS.map((_,i)=>i)));
 else if(pick==="pano")await this.panoMessage({type:"startGame",gameId:"pano"},host.id,host,fail);
 else if(pick==="mrwhite"&&typeof this.mrStart==="function")this.mrStart();
 else if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(pick))await this.zatMessage({type:"startGame",gameId:pick},host.id,host,fail);
 else await this.extraMessage({type:"startGame",gameId:pick},host.id,host,fail);
 this.votes={};
 if(this.data.game?.id===pick)this.meerSay("Volgend spel: "+MEER_NAMES[pick]);
};

FeesthalRoom.prototype.meerMessage=async function(p,ws){
 const id=ws.deserializeAttachment()?.id,me=this.data.players[id],g=this.data.game;
 if(!me||g?.id!=="podium")return;
 if(!this.votes)this.votes={};
 if(p.type==="vote"){
  if(!MEER_IDS.includes(p.gameId))return;
  this.votes[id]=p.gameId;
  g.votes=this.meerTally();
  const live=this.connectedIds();
  if(live.length&&live.every(x=>this.votes[x]))await this.meerStart();
  return this.commit();
 }
 if(p.type==="voteStart"){
  if(!me.host)return;
  await this.meerStart();
  return this.commit();
 }
 if(p.type==="rematch"){
  if(!me.host)return;
  await this.meerStart(this.meerLast);
  return this.commit();
 }
};

const meerBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p&&(p.type==="vote"||p.type==="voteStart"||p.type==="rematch"))return this.meerMessage(p,ws);
 return meerBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: wordt geladen via /meer.js ----------
function meerClient(){
 const MEER=[
  {id:"pano",name:"Waar ben ik? (Geo-raadspel)",icon:"🌍"},
  {id:"draw",name:"Teken & Raad",icon:"✎"},
  {id:"mrwhite",name:"Mr White",icon:"🕵️"}
 ];
 let MV=null;

 const st=document.createElement("style");
 st.textContent=`
 .meer-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
 .meer-grid button{width:100%;padding:8px 6px;font-size:12px;border-radius:10px;background:#252b3b;color:#f8f6f0;box-shadow:none;border:1px solid #414960}
 .meer-grid .picked{border:2px solid #edc477}
 .meer-toast{position:fixed;top:62px;left:50%;transform:translateX(-50%);background:#252b3b;border:1px solid #edc477;color:#f8f6f0;border-radius:14px;padding:8px 14px;font-size:14px;z-index:60;max-width:92vw;text-align:center;box-shadow:0 8px 24px #0006;pointer-events:none;animation:meerT 3.4s ease forwards}
 @keyframes meerT{0%{opacity:0}8%{opacity:1}85%{opacity:1}100%{opacity:0}}
 `;
 document.head.appendChild(st);

 function toast(text){
  const t=document.createElement("div");
  t.className="meer-toast";
  t.textContent=text;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),3500);
 }
 // Aankondigingen van de server (naam "Feesthal") als toast. Oude berichten bij het verbinden negeren.
 const baseAdd=addMessage;
 addMessage=function(m){
  baseAdd(m);
  if(m.name==="Feesthal"&&Date.now()-(m.at||0)<6000)toast(m.text);
 };

 function addVote(g){
  $("meerVote")?.remove();
  const box=$("gameContent");
  if(!box)return;
  const me=state?.players?.find(p=>p.id===playerId),counts=g.votes||{};
  const w=document.createElement("div");
  w.id="meerVote";
  w.innerHTML=`<div class="eyebrow" style="margin-top:8px">Stem op het volgende spel</div><div class="meer-grid">`
   +MEER.map(x=>`<button type="button" data-vote="${x.id}" class="${MV===x.id?"picked":""}">${x.icon} ${x.name}${counts[x.id]?" · "+counts[x.id]:""}</button>`).join("")
   +`</div>`+(me?.host?'<button type="button" id="rematch" style="width:100%;margin-top:8px;min-height:56px;font-size:17px">🔁 Nog één ronde (zelfde spel)</button><button type="button" id="voteStart" class="secondary" style="width:100%;margin-top:6px">Start het winnende spel nu</button>':"");
  box.appendChild(w);
  w.querySelectorAll("[data-vote]").forEach(b=>b.onclick=()=>{MV=b.dataset.vote;send("vote",{gameId:MV})});
  $("voteStart")?.addEventListener("click",()=>send("voteStart"));
  $("rematch")?.addEventListener("click",()=>send("rematch"));
 }

 const base=renderGame;
 renderGame=function(g){
  base(g);
  if(g&&g.id==="podium")addVote(g);
  else MV=null;
 };
}
const MEER_JS="("+meerClient.toString()+")();";
