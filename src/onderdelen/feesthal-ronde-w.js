// ============================================================
// FEESTHAL ronde W (scriptversie ar): audit-P0's.
// 1. Mr White corrumpeerde bij alarm/disconnect (setAlarm(null),
//    generieke reveal/autoReveal). Nu guards + fase-herrekening
//    bij vertrek, zodat de partij nooit vastloopt of onthult.
// 2. Geo: pin over de datumgrens normaliseren, volgende foto
//    lekt niet meer tijdens onthulling, TV ziet antwoord na
//    onthulling, disconnect onthult niet direct (respijt).
// 3. Matching menselijk mét spaties (lidwoord/kernwoord/
//    meervoud), lege Mr White-raad verbruikt geen kans.
// 4. Lobby/instellingen: geen reactiebalk op start/instellingen,
//    presets ingeklapt, tafel past, tegels zonder knip/vink.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- 1. Alarm/reveal-guards ----------
const rwBaseSyncAlarm=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const g=this.data?.game;
 const moment=g?.id==="geo"?g.nextClueAt:g?.endsAt;
 if(g&&g.phase==="playing"&&!g.revealed&&!Number.isFinite(moment)){
  try{await this.ctx.storage.deleteAlarm()}catch(e){}
  return;
 }
 return rwBaseSyncAlarm.call(this);
};
const rwBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 if(this.data?.game?.id==="mrwhite")return; // eigen fase-logica
 return rwBaseReveal.call(this);
};
const rwBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 if(this.data?.game?.id==="mrwhite")return;
 return rwBaseAuto.call(this);
};
const rwBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(g?.id==="mrwhite"&&g.phase==="playing"&&!g.revealed
  &&Number.isFinite(g.endsAt)&&Date.now()<g.endsAt){
  // Te vroeg alarm bij Mr White: alleen herplannen, nooit
  // generiek onthullen (corrumpeerde de partij).
  await this.syncAlarm();
  return;
 }
 if(g?.id==="mrwhite"&&!Number.isFinite(g.endsAt))return;
 return rwBaseAlarm.call(this);
};

// Mr White: bij vertrek de fase herrekenen met alleen verbonden
// levenden, zodat niemand op een weg-speler blijft wachten.
function rwMrHerreken(room){
 const g=room.data?.game;
 if(g?.id!=="mrwhite"||g.revealed||!room.mr)return false;
 const live=room.mrVerbondenLevenden(g);
 if(!live.length)return false;
 if(g.mrFase==="onthullen"){
  const liveDeel=g.participants.filter(x=>room.data.players[x]?.connected);
  if(liveDeel.length&&liveDeel.every(x=>g.klaar[x])){room.mrNaarHints(g);return true}
 }
 if(g.mrFase==="hints"){
  let veranderd=false;
  while(g.beurt<g.volgorde.length){
   const aan=g.volgorde[g.beurt];
   if(g.levend[aan]&&room.data.players[aan]?.connected)break;
   g.beurt++;veranderd=true;
  }
  if(g.beurt>=g.volgorde.length){room.mrNaarDiscussie(g);return true}
  if(veranderd)g.endsAt=Date.now()+45000;
  return veranderd;
 }
 if(g.mrFase==="discussie"){
  const klaar=live.filter(x=>g.klaar[x]).length;
  if(klaar>live.length/2){room.mrNaarStemmen(g);return true}
 }
 if(g.mrFase==="stemmen"){
  const stemmers=live.filter(x=>!(g.herstemming&&g.gelijkspel?.includes(x)));
  if(stemmers.length&&stemmers.every(x=>g.stemmen[x])){room.mrTally(g);return true}
 }
 return false;
}
const rwBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 const gVoor=this.data?.game;
 // Geo-respijt: een disconnect onthult de ronde niet direct als
 // de vertrekker de enige zonder pin was; de timer/alarm of de
 // rest beslist. Alleen als iedereen weg is, niets te doen.
 const uit=await rwBaseLeave.call(this,ws);
 if(rwMrHerreken(this))return this.commit();
 return uit;
};
// Geo: autoReveal niet laten vuren door alleen een vertrek.
// leave() roept autoReveal aan; markeer dat pad kort.
const rwBaseAuto2=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data?.game;
 if(g?.id==="pano"&&this._rwVertrek){
  const live=g.participants.filter(x=>this.data.players[x]?.connected);
  const zonderPin=live.filter(x=>!g.guesses[x]);
  // Alle verbonden spelers hebben een pin: dan wél onthullen.
  if(zonderPin.length)return;
 }
 return rwBaseAuto2.call(this);
};
const rwBaseLeave2=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 this._rwVertrek=true;
 try{return await rwBaseLeave2.call(this,ws)}
 finally{this._rwVertrek=false}
};

// ---------- 2/3. Handle: pin normaliseren, matching ----------
function rwNorm(w){
 return String(w||"").trim().normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"").toLowerCase()
  .replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()
  .replace(/^(de|het|een) /,"");
}
function rwStam(s){
 return s.replace(/(en|s)$/,"").replace(/([^aeiou])\1$/,"$1");
}
function rwGoed(guess,secret){
 const g=rwNorm(guess),s=rwNorm(secret);
 if(!g||!s)return false;
 if(g===s)return true;
 if(rwStam(g)===rwStam(s)&&rwStam(s).length>=3)return true;
 const kern=s.split(" ").at(-1);
 if(s.includes(" ")&&g===kern&&kern.length>=4)return true;
 if(s.length>=7&&typeof mrEditAfstand==="function"
  &&mrEditAfstand(g.replace(/ /g,""),s.replace(/ /g,""))<=1)return true;
 return false;
}
const rwBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 if(p?.type==="panoGuess"&&g?.id==="pano"){
  // Lengtegraad over de datumgrens netjes terugvouwen.
  const lon=Number(p.lng);
  if(Number.isFinite(lon)){p.lng=((lon+540)%360)-180;raw=JSON.stringify(p)}
  if(!g.participants.includes(id)){
   fail("Je kijkt mee: alleen spelers aan tafel zetten een pin.");
   return;
  }
  if(g.guesses[id]){fail("Je pin staat al vast.");return}
 }
 if(p?.type==="mrRaad"&&g?.id==="mrwhite"&&g.mrFase==="raden"
  &&g.laatsteUit?.id===id){
  const poging=String(p.tekst||"").trim();
  if(!poging){fail("Typ eerst het woord dat je raadt.");return}
  if(this.mr?.woord&&rwGoed(poging,this.mr.woord)
   &&rwNorm(poging)!==rwNorm(this.mr.woord)){
   g.poging={id,tekst:poging.slice(0,40),correct:true};
   this.mrEindePartij(g,"mrwhite-geraden");
   return this.commit();
  }
 }
 if(p?.type==="drawGuess"&&g?.id==="draw"&&me&&g.phase==="playing"
  &&!g.revealed&&g.guessers?.includes(id)&&!g.guesses?.[id]){
  const word=String(p.word||"").trim().slice(0,50);
  if(word&&rwGoed(word,g.secretWord)
   &&normalizeWord(word)!==normalizeWord(g.secretWord)){
   const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
   g.guessFeed=[...(g.guessFeed||[]),
    {id,name:me.name,tekst:word,correct:true,at:Date.now()}].slice(-60);
   g.guesses[id]=true;g.results[id]=pts;
   g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
   try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",
    status:"accepted",message:"Goed geraden! Je verdient "+pts+" punten."}))}catch{}
   await this.autoReveal();
   return this.commit();
  }
 }
 return rwBaseHandle.call(this,ws,raw);
};

// ---------- State: volgende foto niet lekken, TV-antwoord ----------
const rwBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rwBaseState.call(this,viewerId);
 const g=m?.game,echt=this.data?.game;
 if(g?.id==="pano"){
  delete g.volgendeImg; // pas laden bij ronde-start
  if(String(viewerId||"").startsWith("__tv__")&&echt?.revealed&&echt.answer)
   g.answer=echt.answer;
 }
 return m;
};

function rondeWClient(){
 const st=document.createElement("style");st.id="rwStijl";
 st.textContent=`
 /* Waar ben ik-instellingen niet op start/lobby-home:
    modus/niveau/tv horen bij spelkeuze (panel-games) */
 html body:not([data-inroom]) #rcStrip{display:none!important}
 /* Geen reactiebalk op startscherm of bij instellingen */
 html body:not([data-inroom]) #reactBar,
 html body.rs-instellingen #reactBar{display:none!important}
 /* Lobby-tafel past in het scherm, acties bereikbaar */
 html body.ru-lobby #lqTafelKaart{
  min-height:0!important}
 html body.ru-lobby #lqTafel{min-height:0!important;
  margin:10px 4px 6px!important}
 html body.ru-lobby #panel-home>*{scroll-snap-align:none}
 html body.ru-lobby #panel-home>#avondKaart,
 html body.ru-lobby #panel-home>#lqTafelKaart{scroll-snap-align:start}
 .ru-acties button{min-height:44px!important}
 /* Karaktertegels: geen knip, geen vink, zachter dimmen */
 html body #setup .avatar-choice .portrait,
 html body .avatar-choice .portrait{
  width:min(44px,9vw)!important;height:min(44px,9vw)!important}
 html body button.avatar-choice span{overflow-wrap:normal!important;
  word-break:normal!important;font-size:10px!important}
 html body button.avatar-choice .sel-badge,
 html body button.avatar-choice .badge{display:none!important}
 html body button.avatar-choice:not(.selected){opacity:.85!important;
  filter:none!important}
 /* Feed volledig terug te lezen */
 html body .ri-feed{max-height:30dvh!important;overflow-y:auto!important;
  overscroll-behavior:contain}
 /* Presets ingeklapt: rustig menu */
 #rwPresetsDetails{margin:8px 0}
 #rwPresetsDetails>summary{cursor:pointer;font-weight:900;
  padding:12px;border-radius:14px;list-style:none}
 #rwPresetsDetails>summary::-webkit-details-marker{display:none}
 @media (max-width:380px){
  html body #codeBar #cbCode{font-size:14px!important;letter-spacing:0!important}
  html body #codeBar #cbNum{letter-spacing:2px!important}
 }
 `;
 document.head.appendChild(st);
 // Presets achter één rustige inklapknop, emoji uit chips.
 function klapPresets(){
  const presets=document.getElementById("rbPresets");
  if(!presets||document.getElementById("rwPresetsDetails"))return;
  const det=document.createElement("details");
  det.id="rwPresetsDetails";
  const sum=document.createElement("summary");
  sum.textContent="Avond-preset kiezen";
  det.appendChild(sum);
  presets.parentNode.insertBefore(det,presets);
  det.appendChild(presets);
  presets.querySelectorAll("button,h3").forEach(el=>{
   el.textContent=(el.textContent||"")
    .replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,"");
  });
 }
 klapPresets();setTimeout(klapPresets,600);setTimeout(klapPresets,1600);
 // Geo-strip verhuizen van lobby-home naar spelkeuze.
 function verplaatsStrip(){
  const strip=document.getElementById("rcStrip");
  const doel=document.getElementById("panel-games");
  if(strip&&doel&&strip.parentNode!==doel)doel.appendChild(strip);
 }
 verplaatsStrip();setTimeout(verplaatsStrip,600);
 setTimeout(verplaatsStrip,1600);
}
const RONDE_W_JS="("+rondeWClient.toString()+")();";
