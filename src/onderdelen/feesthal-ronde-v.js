// ============================================================
// FEESTHAL ronde V (scriptversie aq): audit-P0's.
// 1. Geo-foto stateless: tokenmap wordt in de worker-route
//    opnieuw opgebouwd uit PANO_PLEKKEN (DO en worker zijn
//    andere isolates; de oude Map was daar leeg -> 404).
//    Breedte-fallback server-side in de proxy.
// 2. Reveal-foto zichtbaar (hidden-class), wisselknop in
//    thumbnail weg (dode knop), pin na tijd-om telt niet.
// 3. Deck: minimumafstand tussen plekken, geen cluster.
// 4. Herstart: Mr White-geheim/tekening/pano herstellen vóór
//    elk pad (handle/fetch/alarm/leave/save), secret mergen.
// 5. Woord wisselen na ooit getekend geblokkeerd (everDrew).
// 6. Raadmatching menselijker: lidwoord/meervoud/kernwoord.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- 4. Herstel vóór alles ----------
function rvRestore(room){
 if(!room?.data)return;
 const s=room.data.secret||{};
 if(room.mr===undefined&&s.mr)room.mr=s.mr;
 if((!room.strokes||!room.strokes.length)&&Array.isArray(s.strokes)&&s.strokes.length)
  room.strokes=s.strokes;
 if(!room.pano&&s.pano)room.pano=s.pano;
 room._roRestored=true;room._fixRestored=true;
}
const rvBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 rvRestore(this);
 const uit=await rvBaseSave.call(this);
 if(this.data){
  const g=this.data.game;
  this.data.secret={...(this.data.secret||{}),
   mr:g?.id==="mrwhite"?(this.mr||this.data.secret?.mr||null):(this.data.secret?.mr||null),
   strokes:g?.id==="draw"?(this.strokes||[]):(this.data.secret?.strokes||[]),
   pano:this.pano||this.data.secret?.pano||null};
  try{await this.ctx.storage.put("data",this.data)}catch(e){}
 }
 return uit;
};
for(const naam of ["fetch","onAlarm","leave"]){
 const basis=FeesthalRoom.prototype[naam];
 if(typeof basis==="function")FeesthalRoom.prototype[naam]=async function(...args){
  await this.ready;rvRestore(this);
  return basis.apply(this,args);
 };
}

// ---------- 3. Deck zonder cluster ----------
const rvBaseDeck=fetchPanoDeck;
fetchPanoDeck=async function(n,modus="wereld",niveau="normaal"){
 const pool=panoPool(modus,niveau);
 const minKm=modus==="nl"?18:modus==="europa"?120:250;
 const gekozen=[];
 for(const plek of pool){
  if(gekozen.length>=n)break;
  if(gekozen.every(p=>distKm(p,plek)>=minKm))gekozen.push(plek);
 }
 if(gekozen.length<n)
  for(const plek of pool){
   if(gekozen.length>=n)break;
   if(!gekozen.includes(plek))gekozen.push(plek);
  }
 return gekozen.slice(0,Math.max(1,n));
};

// ---------- 2/5/6. Deadlines, everDrew, matching ----------
function rvNorm(w){
 return normalizeWord(String(w||""))
  .replace(/^(de|het|een)\s+/,"").trim();
}
function rvGoed(guess,secret){
 const g=rvNorm(guess),s=rvNorm(secret);
 if(!g||!s)return false;
 if(g===s)return true;
 if(g+"s"===s||g+"en"===s||s+"s"===g||s+"en"===g)return true;
 const kern=s.split(/\s+/).at(-1);
 if(s.includes(" ")&&g===kern&&kern.length>=4)return true;
 if(s.length>=7&&typeof mrEditAfstand==="function"
  &&mrEditAfstand(g,s)<=1)return true;
 return false;
}
const rvBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;rvRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 if(p&&g&&g.endsAt&&Date.now()>g.endsAt+1500
  &&["panoGuess","drawGuess","mrHint","mrStem","mrRaad"].includes(p.type)){
  fail("De tijd is om voor deze ronde.");return;
 }
 if(p&&g?.id==="draw"){
  if(["drawStroke","drawFill"].includes(p.type))g.everDrew=true;
  if(p.type==="drawPick"&&g.everDrew){
   fail("Wisselen kan niet meer: er is al getekend.");return;
  }
  if(p.type==="drawGuess"&&me&&g.phase==="playing"&&!g.revealed
   &&g.guessers?.includes(id)&&!g.guesses?.[id]){
   const word=String(p.word||"").trim().slice(0,50);
   if(word&&rvGoed(word,g.secretWord)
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
 }
 return rvBaseHandle.call(this,ws,raw);
};

function rondeVClient(){
 const st=document.createElement("style");st.id="rvStijl";
 st.textContent=`
 /* Reveal-foto: hidden-class opheffen, nooit zwart vlak */
 html body[data-ingame] #panoStage #panoView.hidden{display:block!important}
 /* Wisselknop in thumbnail was dood: verbergen in klein vak */
 html body #panoStage[data-modus="kaart"] #panoViewWrap .pano-wissel,
 html body #panoStage[data-modus="pano"] #panoMapWrap .pano-wissel{display:none!important}
 html body #panoStage[data-modus="kaart"] #panoViewWrap .pano-bediening{display:none!important}
 /* Mr White stemgrid + hints passen op telefoon */
 html body .ri-stemgrid{max-height:38dvh;overflow-y:auto!important;
  overscroll-behavior:contain}
 html body .ri-hints{flex:1 1 auto!important;min-height:0!important;
  max-height:none!important;overflow-y:auto!important}
 /* Tekenpalet één rij scrollbaar, feed gereserveerd */
 html body .ri-palet{flex-wrap:nowrap!important;overflow-x:auto!important;
  scrollbar-width:none;padding-bottom:2px}
 html body .ri-feed{min-height:52px!important}
 `;
 document.head.appendChild(st);
}
const RONDE_V_JS="("+rondeVClient.toString()+")();";
