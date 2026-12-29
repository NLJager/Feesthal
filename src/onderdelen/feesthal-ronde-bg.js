// ============================================================
// RONDE BG — alarm-lusbreker (serverlimiet 29-12 opnieuw op).
// Oorzaak met cijfers (Cloudflare-analytics): vanaf 08:20 NL
// precies ~3.000 DO-verzoeken per 5 minuten = 10/seconde,
// urenlang, zonder HTTP-verkeer. Een verlopen alarmmoment
// (bijv. nextClueAt in het verleden bij Waar ben ik?) werd
// door syncAlarm telkens opnieuw op nu+100ms gezet; het alarm
// vuurde, de afhandeling ruimde het moment niet op, en de
// planning zette het weer op +100ms. Elke lus = 1 DO-request
// + 1 setAlarm-row-written: 36.000/uur, dagbudget 100.000
// in ~3 uur op, ook zonder spelers.
//
// Fix: deze syncAlarm is de laatste laag en wint.
// - Verlopen momenten worden hooguit één keer direct
//   afgehandeld (nu+250ms), daarna hooguit 1x per minuut
//   als waakhond, max 5 waakhond-pogingen, dan alarm weg.
//   Een spelersactie na 60s mag opnieuw één poging doen.
// - Toekomstige momenten normaal plannen, met dedupe.
// - Verlopen rommelvelden opruimen: nextClueAt hoort alleen
//   bij het oude geo-spel, niet bij pano/draw/mrwhite;
//   hostGoneAt weg als de host gewoon verbonden is.
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================
FeesthalRoom.prototype.syncAlarm=async function(){
 const nu=Date.now();
 const d=this.data||{},g=d.game;
 if(g&&g.id!=="geo"&&g.nextClueAt&&g.nextClueAt<=nu)
  delete g.nextClueAt;
 if(d.hostGoneAt){
  const host=Object.values(d.players||{}).find(p=>p.host);
  if(host?.connected)d.hostGoneAt=null;
 }
 const momenten=(typeof acAlarmMomenten==="function"
  ?acAlarmMomenten(this,nu):[])
  .filter(t=>Number.isFinite(t)&&t>0);
 const toekomst=momenten.filter(t=>t>nu+50).sort((a,b)=>a-b);
 const vervallen=momenten.filter(t=>t<=nu+50).sort((a,b)=>a-b);
 let doel=null;
 if(vervallen.length){
  const sig=vervallen.join(",");
  if(this.__bgSig!==sig){
   this.__bgSig=sig;this.__bgAt=nu;this.__bgPogingen=0;
   doel=nu+250;
  }else if(nu-(this.__bgAt||0)>60000){
   // Spelersactie of waakhond na een minuut: één nieuwe poging.
   this.__bgAt=nu;this.__bgPogingen=(this.__bgPogingen||0)+1;
   doel=this.__bgPogingen>5?(toekomst[0]||null):nu+250;
  }else if(toekomst.length){
   doel=toekomst[0];
  }else{
   // Waakhond over 60s in plaats van 100ms-lus.
   doel=(this.__bgAt||nu)+60000;
  }
 }else if(toekomst.length){
  this.__bgSig=null;this.__bgPogingen=0;
  doel=toekomst[0];
 }
 // Cache seeden met bestaand alarm (read, geen row written),
 // zodat een verse DO geen overbodige deleteAlarm doet.
 if(this.__bgAlarm===undefined){
  try{this.__bgAlarm=await this.ctx.storage.getAlarm()}catch(e){this.__bgAlarm=undefined}
 }
 if(doel===null){
  if(this.__bgAlarm===null)return;
  try{await this.ctx.storage.deleteAlarm();this.__bgAlarm=null}catch(e){this.__bgAlarm=undefined}
  return;
 }
 if(this.__bgAlarm===doel)return;
 try{await this.ctx.storage.setAlarm(doel);this.__bgAlarm=doel}catch(e){this.__bgAlarm=undefined}
};

// Alarm gevuurd = cache verouderd; anders slaat syncAlarm
// een legitieme delete/set over of doet hem dubbel.
const bgBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 this.__bgAlarm=undefined;
 return bgBaseAlarm.call(this);
};
