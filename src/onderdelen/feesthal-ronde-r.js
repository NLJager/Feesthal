// ============================================================
// FEESTHAL ronde R (scriptversie am): audit-P0's aan Franks
// 3 spellen. Mr White-geheim lekt niet meer via hintvalidatie,
// herstemming loopt niet vast, stemtelling blijft geheim,
// typen behoudt focus, teken-hints verschijnen vanzelf en
// lettervakjes passen op het scherm, woordkeuze-balk verdwijnt
// op tijd, invoer zonder autocorrect, geo-score uitgelegd.
// ============================================================

// ---------- Server ----------
const rrBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 // Mr White-hint: geen geheime-woord-controle meer. Die gaf
 // Mr White een orakel om het woord af te tasten (geblokkeerd =
 // raak, beurt bleef staan). Nu telt elke één-woord-hint, zoals
 // aan tafel: wie het woord zelf zegt, verraadt zichzelf zichtbaar.
 if(p?.type==="mrHint"&&me&&g?.id==="mrwhite"&&g.mrFase==="hints"){
  if(this.data?.game?.pausedAt){fail("Het spel is gepauzeerd door de partyleader.");return}
  if(id!==g.volgorde[g.beurt])return;
  const hint=String(p.tekst||"").trim().slice(0,24);
  if(!hint||/\s/.test(hint)){fail("Geef precies één hintwoord, zonder spaties.");return}
  if(g.hints.some(h=>mrNormaliseer(h.tekst)===mrNormaliseer(hint))){
   fail("Die hint is al gegeven. Verzin een nieuwe.");return;
  }
  g.hints.push({id,tekst:hint,hintRonde:g.hintRonde});
  this.mrVolgendeBeurt(g);
  return this.commit();
 }
 return rrBaseHandle.call(this,ws,raw);
};

// Herstemming: als alle levenden kandidaat zijn, kan niemand
// stemmen. Dan direct niemand eruit + nieuwe hintronde, in
// plaats van 45 seconden vastlopen.
const rrBaseTally=FeesthalRoom.prototype.mrTally;
FeesthalRoom.prototype.mrTally=function(g){
 const telling={};
 for(const [stemmer,doel] of Object.entries(g.stemmen||{})){
  if(!g.levend[stemmer]||!g.levend[doel])continue;
  telling[doel]=(telling[doel]||0)+1;
 }
 const max=Math.max(0,...Object.values(telling));
 const top=Object.keys(telling).filter(x=>telling[x]===max&&max>0);
 const levend=this.mrLevenden(g);
 if(top.length>1&&top.length>=levend.length){
  g.herstemming=false;g.gelijkspel=null;g.laatsteUit=null;
  g.stemRondesZonderUit=(g.stemRondesZonderUit||0)+1;
  if(g.stemRondesZonderUit>=3){this.mrEindePartij(g,"gelijkspel");return}
  g.hintRonde++;this.mrNaarHints(g);return;
 }
 return rrBaseTally.call(this,g);
};

// Stemtelling nooit in de payload; korte tekenwoorden niet
// weggeven via letterhints.
const rrBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rrBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="mrwhite")delete g.laatsteTelling;
 if(g?.id==="draw"&&g.letterHint&&!g.revealed){
  const n=g.aantalLetters||0;
  if(n<=3)g.letterHint=g.letterHint.replace(/[^\s_]/g,"_");
  else if(n<=5){
   const delen=g.letterHint.split(" ");
   let gezien=0;
   g.letterHint=delen.map(d=>{
    if(d==="_"||d==="")return d;
    gezien++;return gezien===1?d:"_";
   }).join(" ");
  }
 }
 return m;
};

// Teken-hints vanzelf: alarm ook op 50% en 75% van de ronde,
// zodat de eerste/laatste letter verschijnt zonder dat iemand
// eerst een poging hoeft te doen.
const rrHintMoment=g=>{
 if(!g||g.id!=="draw"||g.revealed||!g.endsAt||!g.startedAt)return null;
 const duur=g.endsAt-g.startedAt,nu=Date.now();
 for(const deel of [0.5,0.75]){
  const moment=g.startedAt+duur*deel;
  if(nu<moment)return moment;
 }
 return null;
};
const rrBaseSyncAlarm=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const g=this.data?.game;
 const moment=rrHintMoment(g);
 if(moment&&g.phase==="playing"){
  await this.ctx.storage.setAlarm(Math.min(moment,g.endsAt));
  return;
 }
 return rrBaseSyncAlarm.call(this);
};
const rrBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(g?.id==="draw"&&!g.revealed&&g.endsAt&&g.startedAt
  &&Date.now()<g.endsAt
  &&Date.now()>=g.startedAt+(g.endsAt-g.startedAt)*0.5){
  // Hintmoment: alleen opnieuw broadcasten, ronde loopt door.
  return this.commit();
 }
 return rrBaseAlarm.call(this);
};

// ---------- Browserkant: /ronde-r.js ----------
function rondeRClient(){
 const st=document.createElement("style");
 st.textContent=`
 html body .ri-letters{font-size:clamp(14px,6vw,24px)!important;
  letter-spacing:.12em!important;max-width:100%;overflow-wrap:anywhere;
  line-height:1.3}
 html body #riKeuzeBalk button.rr-actief{outline:3px solid #fff;
  outline-offset:1px;font-weight:900}
 .rr-uitleg{margin:8px 0;padding:9px 12px;border-radius:13px;
  background:rgba(0,0,0,.30);border:1px dashed rgba(255,255,255,.4);
  font-size:14px;font-weight:750;text-align:center}`;
 document.head.appendChild(st);

 const rrBaseGame=renderGame;
 renderGame=function(g){
  // Focus + getypte tekst behouden, ook bij Mr White (die de
  // oude focus-wrapper omzeilde) en Teken & Raad.
  const actief=document.activeElement;
  const id=actief?.id,waarde=actief?.value,sel=actief?.selectionStart;
  rrBaseGame(g);
  try{
   if(id&&["riHintInput","riRaadInput","drawGuessInput"].includes(id)){
    const nieuw=$(id);
    if(nieuw&&nieuw!==actief){
     if(waarde!=null&&!nieuw.value)nieuw.value=waarde;
     nieuw.focus?.({preventScroll:true});
     try{nieuw.setSelectionRange(sel,sel)}catch(e){}
    }
   }
   // Invoer zonder autocorrect: raadwoorden blijven heel.
   document.querySelectorAll("#drawGuessInput,#riHintInput,#riRaadInput")
    .forEach(inp=>{
     inp.setAttribute("autocomplete","off");
     inp.setAttribute("autocorrect","off");
     inp.setAttribute("autocapitalize","off");
     inp.setAttribute("spellcheck","false");
     inp.setAttribute("enterkeyhint","send");
    });
   // Na goed raden: formulier weg, duidelijke wachtekst.
   if(g?.id==="draw"&&g.guesses?.[playerId]&&!g.revealed){
    const form=$("drawGuessInput")?.closest("form")
     ||$("drawGuessInput")?.parentElement;
    if(form&&!$("rrGoed")){
     const d=document.createElement("div");
     d.id="rrGoed";d.className="rr-uitleg";
     d.textContent="✓ Goed geraden! Wachten op de rest…";
     form.replaceWith(d);
    }
   }
   // Woordkeuze-balk: actief woord markeren, verbergen zodra
   // er getekend wordt of de wisseltijd voorbij is.
   const balk=$("riKeuzeBalk");
   if(balk&&g?.id==="draw"){
    balk.querySelectorAll("[data-wissel]").forEach(b=>
     b.classList.toggle("rr-actief",b.dataset.wissel===g.secretWord));
    const canvas=$("drawCanvas");
    canvas?.addEventListener?.("pointerdown",
     ()=>balk.remove(),{once:true});
    if(g.keuzeTot&&Date.now()>g.keuzeTot)balk.remove();
   }
   // Geo-score uitleggen: 5000-schaal telt als /5 in de stand.
   if(g?.id==="pano"&&g.revealed&&!$("rrGeoScore")){
    const inhoud=$("gameContent");
    if(inhoud){
     const d=document.createElement("div");
     d.id="rrGeoScore";d.className="rr-uitleg";
     d.textContent="🎯 Geo-punten tellen als vijfde in de avondstand: 5000 geo-punten = 1000 punten erbij.";
     inhoud.appendChild(d);
    }
   }
  }catch(e){/* ronde R mag het spel nooit breken */}
 };
}
const RONDE_R_JS="("+rondeRClient.toString()+")();";
