// ============================================================
// RONDE AK — podium / avondmodus / terug-naar-lobby bugjacht.
// Bevestigde vastlopers (protocol-reproductie 28-12):
// 1. Host tikt home (endGame) op een avond-podium: game werd
//    null terwijl avond actief bleef. avondNext deed daarna
//    niets en een los spel kon door de avond heen starten.
// 2. rematch op een avond-podium startte een los spel buiten
//    de avondreeks om (vote/voteStart waren al geblokkeerd).
// 3. Podium-stemmen: vertrok de laatste niet-stemmer, dan
//    startte het winnende spel nooit vanzelf.
// 4. Finale-gelijkspel: nummer 2 met evenveel punten kreeg
//    toch "Net niet" en alleen nummer 1 werd kampioen.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

const akBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 akBasePodium.call(this);
 const g=this.data.game;
 if(!g||g.id!=="podium"||!Array.isArray(g.ranking)||!g.ranking.length)return;
 const top=g.ranking[0].score||0;
 const kampioenen=g.ranking.filter(x=>(x.score||0)===top);
 g.gelijkspel=kampioenen.length>1?kampioenen.map(x=>x.name):null;
 if(kampioenen.length>1&&Array.isArray(g.titels)){
  g.titels=g.titels.filter(t=>{
   if(/Kampioen van de avond/.test(t.titel))return false;
   // "Net niet"/bierhaler klopt niet voor wie bovenaan staat.
   if(/Net niet|Bierhaler/.test(t.titel)
      &&kampioenen.some(x=>x.name===t.naam))return false;
   return true;
  });
  g.titels.unshift({naam:kampioenen.map(x=>x.name).join(" & "),
   titel:"👑 Gedeelde Kampioenen van de avond"});
 }
};

// Stemmen afronden zodra iedereen die nog verbonden is gestemd
// heeft. meerMessage doet dit bij een stem; vertrek deed het niet.
FeesthalRoom.prototype.akStemAfronden=async function(){
 const g=this.data?.game;
 if(!g||g.id!=="podium"||this.data.avond?.active)return false;
 const live=this.connectedIds();
 if(!live.length||!live.every(id=>this.votes?.[id]))return false;
 await this.meerStart();
 await this.commit();
 return this.data.game?.id!=="podium";
};

const akBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 const uit=await akBaseLeave.call(this,ws);
 await this.akStemAfronden();
 return uit;
};

const akBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 const type=p?.type;
 const bewaakt=["endGame","continue","rematch","vote","voteStart",
  "startGame","avondStart","avondNext","avondStop"].includes(type);
 if(!bewaakt)return akBaseHandle.call(this,ws,raw);
 const id=ws.deserializeAttachment?.()?.id;
 // Hostovername eerst, net als ronde-aa in de keten hieronder:
 // anders blokkeert deze laag de nieuwe partyleader.
 if(typeof this.aaHostCheck==="function")await this.aaHostCheck(id);
 const me=this.data?.players?.[id];
 const g=this.data?.game;
 const avond=this.data?.avond?.active?this.data.avond:null;
 const fout=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch(e){}};

 if(avond){
  // Herstel van een oude corrupte stand (avond actief, geen spel):
  // doorgaan hervat de reeks, stoppen sluit netjes af.
  if(!g){
   if(!me?.host)return;
   if(type==="avondNext"){
    if(avond.index>=avond.queue.length)return this.avondStop(true);
    await this.avondSpeel();return this.commit();
   }
   if(["endGame","continue","avondStop"].includes(type))
    return this.avondStop(false);
   fout("De avondmodus loopt nog: ga door met de avond of stop hem eerst.");
   return;
  }
  if(g.id==="podium"){
   // Home/endGame op het avond-podium = avond netjes stoppen
   // en terug naar de lobby, nooit game=null met avond actief.
   if(type==="endGame"&&me?.host)
    return this.avondStop(!!g.avond?.finale);
   if(["rematch","vote","voteStart","startGame","avondStart"].includes(type)){
    fout("De avondmodus loopt: gebruik de knop voor het volgende spel.");
    return;
   }
  }else if(["rematch","vote","voteStart","startGame","avondStart"].includes(type)){
   fout("De avondmodus loopt: dit spel eerst afmaken.");
   return;
  }
 }else if(g?.id==="podium"&&type==="endGame"&&me?.host){
  // Podium zonder avond: home = terug naar de lobby. Niet
  // opnieuw een podium maken als het doel al bereikt was.
  this.data.game=null;this.votes={};
  return this.commit();
 }
 return akBaseHandle.call(this,ws,raw);
};

function rondeAkClient(){
 // Tijdens de avond geen stemblok op het podium (server blokkeert
 // het ook); terug-knop eerlijk labelen.
 setInterval(()=>{
  if(document.hidden)return;
  if(document.getElementById("avondPodium"))
   document.getElementById("meerVote")?.remove();
  const terug=document.getElementById("continueGame");
  if(terug&&terug.textContent.trim()==="Verder spelen")
   terug.textContent="Terug naar lobby";
 },700);
}
const RONDE_AK_JS="("+rondeAkClient.toString()+")();";
