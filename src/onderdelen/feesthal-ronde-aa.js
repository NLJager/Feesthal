// ============================================================
// FEESTHAL ronde AA (scriptversie av): scherp dooritereren.
// Audit-fixes: hostovername in buitenste laag (elk bericht,
// alarm en leave telt), timerloze fases lopen door als host
// weg is, tekenaar-respijt, live lijnsegmenten tijdens het
// tekenen, uitleg-overlay waarschuwt dat de klok doorloopt.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

FeesthalRoom.prototype.aaHostCheck=async function(senderId){
 const d=this.data;if(!d?.players)return false;
 const host=d.players[d.hostId];
 if(host?.connected){if(d.hostGoneAt)d.hostGoneAt=null;return false}
 if(!d.hostGoneAt){d.hostGoneAt=Date.now();if(!d.origHostId)d.origHostId=d.hostId}
 if(Date.now()-d.hostGoneAt<=90000)return false;
 const next=this.connectedIds().find(x=>x!==d.hostId);
 if(!next)return false;
 if(!d.origHostId)d.origHostId=d.hostId;
 d.hostId=next;d.hostAuto=true;d.hostGoneAt=null;
 for(const p of Object.values(d.players))p.host=p.id===next;
 this.meerSay?.(`${d.players[next].name} is nu partyleider (de vorige was weg).`);
 await this.commit();
 return true;
};

FeesthalRoom.prototype.aaTimerloos=async function(){
 const d=this.data,g=d?.game;if(!g)return false;
 const hostWeg=!d.players[d.hostId]?.connected;
 // Laatste ronde onthuld + host weg: toch naar podium.
 if(hostWeg&&g.revealed&&(g.id==="pano"||g.id==="draw")&&!g.autoNextAt){
  g.autoNextAt=Date.now()+10000;await this.commit();return true;
 }
 // Mr White eliminatie/einde zonder host: plan auto-doorgaan.
 if(hostWeg&&g.id==="mrwhite"&&(g.mrFase==="eliminatie"||g.mrFase==="einde")&&!g.aaVerderAt){
  g.aaVerderAt=Date.now()+8000;
  await this.ctx.storage.setAlarm(g.aaVerderAt);
  await this.save();this.broadcast();
  return true;
 }
 return false;
};

FeesthalRoom.prototype.aaMrVerder=function(){
 const g=this.data?.game;if(!g||g.id!=="mrwhite")return false;
 delete g.aaVerderAt;
 if(g.mrFase==="eliminatie"){
  const win=this.mrWinCheck?.(g);
  if(win)this.mrEindePartij(g,win);
  else{g.hintRonde++;this.mrNaarHints(g)}
  return true;
 }
 if(g.mrFase==="einde"){
  if(this.goalDone()||g.round+1>=this.roundsFor("mrwhite"))this.makePodium();
  else if(this.connectedIds().length<4){
   this.data.game=null;this.data.gameStarted=false;
   this.mrFeesthalSay?.("🧹 Henk de Hausmeister: Mr White heeft minstens 4 spelers nodig. Nodig nog iemand uit aan tafel!");
  }else this.mrWoord(g.round+1);
  return true;
 }
 return false;
};

const aaBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 const id=ws.deserializeAttachment()?.id;
 // Tekenaar terug binnen respijt: verloren tijd teruggeven.
 const g0=this.data?.game;
 if(id&&g0?.id==="draw"&&g0.drawerId===id&&g0.drawerGoneAt){
  const delta=Date.now()-g0.drawerGoneAt;
  if(g0.endsAt)g0.endsAt+=delta;
  if(g0.keuzeTot)g0.keuzeTot+=delta;
  delete g0.drawerGoneAt;
  this.meerSay?.("✎ De tekenaar is terug, de klok loopt weer.");
  await this.commit();
 }
 await this.aaHostCheck(id);
 // Live lijnsegmenten: alleen broadcast, niet opslaan.
 if(p?.type==="drawSegment"){
  const g=this.data?.game,me=this.data?.players?.[id];
  if(!me||g?.id!=="draw"||g.phase!=="playing"||g.revealed||id!==g.drawerId||g.pausedAt)return;
  const now=Date.now();
  this.aaSeg=this.aaSeg||{};
  if(now-(this.aaSeg[id]||0)<120)return; // BA-audit: helft DO-berichten
  this.aaSeg[id]=now;
  const pts=(Array.isArray(p.stroke?.points)?p.stroke.points.slice(0,24):[])
   .filter(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(n=>Number.isFinite(n)&&n>=0&&n<=1))
   .map(pt=>[Math.round(pt[0]*1000)/1000,Math.round(pt[1]*1000)/1000]);
  if(pts.length<2)return;
  const stroke={playerId:id,live:true,
   color:/^#[0-9a-fA-F]{6}$/.test(p.stroke?.color||"")?p.stroke.color:"#202331",
   width:clamp(p.stroke?.width,1,18,4),points:pts};
  this.broadcast({type:"drawStroke",stroke,exceptId:id});
  return;
 }
 const uit=await aaBaseHandle.call(this,ws,raw);
 await this.aaTimerloos();
 return uit;
};

const aaBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 await this.ready;
 const id=ws.deserializeAttachment()?.id;
 await aaBaseLeave.call(this,ws);
 const g=this.data?.game;
 if(g?.id==="draw"&&g.phase==="playing"&&!g.revealed&&g.drawerId===id
    &&!this.data.players[id]?.connected&&!g.drawerGoneAt){
  g.drawerGoneAt=Date.now();
  this.meerSay?.("✎ De tekenaar is even weg. We wachten 25 seconden…");
  await this.ctx.storage.setAlarm(Math.min(g.endsAt||Infinity,g.drawerGoneAt+25000));
  await this.save();this.broadcast();
 }
 await this.aaHostCheck(id);
 await this.aaTimerloos();
};

const aaBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game,now=Date.now();
 if(g?.id==="draw"&&g.drawerGoneAt&&!g.revealed){
  if(this.data.players[g.drawerId]?.connected){
   const delta=now-g.drawerGoneAt;
   if(g.endsAt)g.endsAt+=delta;
   if(g.keuzeTot)g.keuzeTot+=delta;
   delete g.drawerGoneAt;
   await this.commit();return;
  }
  if(now>=g.drawerGoneAt+25000){
   delete g.drawerGoneAt;
   this.meerSay?.("✎ De tekenaar bleef weg, dus deze ronde wordt onthuld.");
   await this.revealCurrent();
   if(g.revealed&&!g.autoNextAt)g.autoNextAt=now+10000;
   await this.commit();return;
  }
  await this.ctx.storage.setAlarm(g.drawerGoneAt+25000);
  return;
 }
 if(g?.id==="mrwhite"&&g.aaVerderAt&&now>=g.aaVerderAt-500){
  if(this.aaMrVerder()){await this.commit();return}
 }
 await this.aaHostCheck(null);
 return aaBaseAlarm.call(this);
};

function rondeAAClient(){
 const $=id=>document.getElementById(id);
 // Live lijnsegmenten: punten bundelen tot één polyline per
 // ~160 ms (max 24, BA performance-audit: helft van de
 // DO-berichten, visueel even vloeiend), 3 decimalen.
 let actiefId=null,buffer=[],laatsteFlush=0,flushTimer=null;
 const rond=p=>[Math.round(p[0]*1000)/1000,Math.round(p[1]*1000)/1000];
 const flushSegment=()=>{
  flushTimer=null;
  if(buffer.length<2){buffer=[];return}
  laatsteFlush=Date.now();
  if(typeof send==="function")send("drawSegment",{stroke:{
   points:buffer.slice(0,24),color:$("drawColor")?.value||"#202331",
   width:Number($("drawWidth")?.value||4)}});
  buffer=[buffer[buffer.length-1]];
 };
 document.addEventListener("pointerdown",e=>{
  if(e.target?.id!=="drawCanvas"||actiefId!==null)return;
  actiefId=e.pointerId;
  const r=e.target.getBoundingClientRect();
  buffer=[rond([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height])];
 },true);
 document.addEventListener("pointermove",e=>{
  if(e.pointerId!==actiefId||e.target?.id!=="drawCanvas")return;
  const r=e.target.getBoundingClientRect();
  const p=rond([Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),
           Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]);
  const vorig=buffer[buffer.length-1];
  if(vorig&&Math.hypot(p[0]-vorig[0],p[1]-vorig[1])<.004)return;
  buffer.push(p);
  const nu=Date.now();
  if(buffer.length>=24||nu-laatsteFlush>=160)flushSegment();
  else if(!flushTimer)flushTimer=setTimeout(flushSegment,160-(nu-laatsteFlush));
 },true);
 const stop=e=>{
  if(e.pointerId!==actiefId)return;
  if(flushTimer){clearTimeout(flushTimer);flushTimer=null}
  flushSegment();
  actiefId=null;buffer=[];
 };
 document.addEventListener("pointerup",stop,true);
 document.addEventListener("pointercancel",stop,true);

 // Uitleg-overlay: eerlijk melden dat de klok doorloopt.
 setInterval(()=>{
  if(document.hidden)return;
  const ov=document.querySelector(".rj-overlay .rj-kaart");
  if(!ov||ov.querySelector(".aa-klok"))return;
  const g=typeof state!=="undefined"?state?.game:null;
  if(!g?.endsAt||g.revealed)return;
  const d=document.createElement("p");
  d.className="aa-klok";d.style.cssText="font-weight:900;color:#fbbf24";
  const tick=()=>{
   const rest=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   d.textContent="⏰ Let op: de klok loopt door — nog "+rest+" seconden.";
  };
  tick();
  const knop=ov.querySelector("button");
  if(knop)knop.before(d);else ov.appendChild(d);
  const iv=setInterval(()=>{
   if(!document.body.contains(d)){clearInterval(iv);return}
   tick();
  },500);
 },1000);
}
const RONDE_AA_JS="("+rondeAAClient.toString()+")();";
