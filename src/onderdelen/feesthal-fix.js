// ============================================================
// FEESTHAL reparatieronde
// Plak dit blok NA feesthal-alles.js en vóór `export default{`.
// Er zijn geen route- of injectiewijzigingen nodig.
// ============================================================

// ---------- Inhoud ----------
{
 // "Hoogste gebergte van Europa" is de Kaukasus (Elbroes), niet de Alpen. Vraag aangepast.
 const i=QUIZ.findIndex(q=>q[0].startsWith("Welk is het hoogste gebergte"));
 if(i>=0)QUIZ[i]=["Welk gebergte bevat de Mont Blanc, de hoogste berg van West-Europa?","De Alpen","De Pyreneeën","De Karpaten","De Apennijnen"];
 // Dubbelzinnige namen van locaties duidelijker maken
 for(const x of GEO_LOCATIONS){
  if(x.name==="Grote Markt")x.name="Grote Markt Groningen";
  if(x.name==="De Nachtwacht-locatie")x.name="Rijksmuseum (De Nachtwacht)";
 }
}

// ---------- 1. Tijdelijke staat bewaren ----------
// Antwoorden, pano-locaties, combo's en stemmen stonden alleen in het geheugen.
// Een Durable Object kan tussendoor uit het geheugen worden gehaald; dan was die informatie weg.
// Nu wordt ze meegeschreven in data.secret. Die sleutel zit niet in de status naar de spelers.
function fixRestore(room){
 if(room._fixRestored||!room.data)return;
 room._fixRestored=true;
 const s=room.data.secret||{};
 room.extra=s.extra||null;
 room.pano=s.pano||null;
 room.meerStreak=s.streak||{};
 room.votes=s.votes||{};
 room.zat=s.zat||null;
}
const fixBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 if(this.data&&this._fixRestored)this.data.secret={...(this.data.secret||{}),extra:this.extra||null,pano:this.pano||null,streak:this.meerStreak||{},votes:this.votes||{},zat:this.zat||null};
 return fixBaseSave.call(this);
};

const fixBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 fixRestore(this);
 return fixBaseFetch.call(this,req);
};

// ---------- 2. Berichten: kleinere tekenlijnen, chat afremmen ----------
// Tekenlijnen met veel decimalen maakten elke statusupdate zwaar. Nu max. 120 punten, 3 decimalen.
const fixBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 fixRestore(this);
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p?.type==="drawStroke"&&Array.isArray(p.stroke?.points)){
  p.stroke.points=p.stroke.points.slice(0,120).map(pt=>Array.isArray(pt)?pt.map(n=>Math.round(Number(n)*1000)/1000):pt);
  raw=JSON.stringify(p);
 }
 // Maximaal één chatbericht of reactie per 350 ms per speler
 if(p?.type==="chat"){
  const id=ws.deserializeAttachment()?.id,now=Date.now();
  this.fixLast=this.fixLast||{};
  if(now-(this.fixLast[id]||0)<350)return;
  this.fixLast[id]=now;
 }
 return fixBaseHandle.call(this,ws,raw);
};

// ---------- 3. Alarm: een fout mag het spel niet blijvend vastzetten ----------
// Als de alarmfunctie een fout gooide, werd het alarm niet opnieuw gezet. Het spel bleef dan hangen.
const fixBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 fixRestore(this);
 try{
  await fixBaseAlarm.call(this);
 }catch(err){
  console.error("Feesthal alarmfout:",err);
  const g=this.data?.game;
  if(g&&g.phase==="playing"&&!g.revealed){
   g.revealed=true;
   g.results=g.results||{};
   this.meerSay("Er ging iets mis met deze ronde. De partyleider kan verdergaan.");
  }
  await this.commit();
 }
};

// ---------- 4. Partyleider: als de host weg is, neemt de eerstvolgende speler het over ----------
// Zonder dit kon niemand het spel meer verder zetten als de host de verbinding verloor.
const fixBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 await this.ready;
 fixRestore(this);
 await fixBaseLeave.call(this,ws);
 const d=this.data;
 if(!d||d.players[d.hostId]?.connected)return;
 // Respijt: schermlock/app-wissel/wifi-hik mag het leiderschap niet
 // direct en permanent overdragen. Pas na 90s afwezigheid, gecontroleerd
 // bij elk volgend bericht (zie handle-wrapper hieronder).
 d.hostGoneAt=d.hostGoneAt||Date.now();
 if(!d.origHostId)d.origHostId=d.hostId;
 await this.commit();
};
// Bij elk bericht: host al >90s weg -> overdracht; oorspronkelijke
// host terug -> leiderschap terug (alleen als het automatisch was).
const fixBaseHandle2=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;fixRestore(this);
 const d=this.data,id=ws.deserializeAttachment()?.id;
 if(d&&id){
  if(d.origHostId&&id===d.origHostId&&d.hostId!==id&&d.hostAuto){
   d.hostId=id;d.hostAuto=false;d.hostGoneAt=null;
   for(const p of Object.values(d.players))p.host=p.id===id;
   this.meerSay(`👑 ${d.players[id]?.name||"De partyleader"} is terug als partyleader.`);
   await this.commit();
  }else if(d.players[d.hostId]?.connected){
   d.hostGoneAt=null;
  }else if(d.hostGoneAt&&Date.now()-d.hostGoneAt>90000){
   const next=this.connectedIds()[0];
   if(next&&next!==d.hostId){
    if(!d.origHostId)d.origHostId=d.hostId;
    d.hostId=next;d.hostAuto=true;d.hostGoneAt=null;
    for(const p of Object.values(d.players))p.host=p.id===next;
    this.meerSay(`${d.players[next].name} is nu partyleider (de vorige was weg).`);
    await this.commit();
   }
  }
 }
 return fixBaseHandle2.call(this,ws,raw);
};

// ---------- 5. Rekenen: "012" en "12,0" tellen als 12 ----------
const fixBaseER=FeesthalRoom.prototype.extraReveal;
FeesthalRoom.prototype.extraReveal=function(){
 const ans=this.extra?.answer;
 if(this.data.game?.id!=="reflex"&&ans!=null&&!isNaN(Number(ans))){
  for(const pid of Object.keys(this.extra.answers||{})){
   const v=String(this.extra.answers[pid]).trim().replace(",",".");
   if(v!==""&&!isNaN(Number(v)))this.extra.answers[pid]=String(Number(v));
  }
 }
 return fixBaseER.call(this);
};
