// ============================================================
// RONDE AR — performance & betrouwbaarheid (onderzoek
// Cloudflare DO-limieten + mobiele multiplayer, 28-12).
// Aanleiding: gratis DO-daglimiet raakte op; elke besparing
// telt. Alleen Franks 3 spellen; geen nieuwe spellen.
//
// Server (DO-verbruik omlaag):
// 1. save(): identieke staat niet opnieuw wegschrijven.
//    Elke commit deed een storage-put, ook no-ops (reactie-
//    achtige acties, dubbele ready, instelling ongewijzigd).
//    Hash over data + secret-bronnen (mr/strokes/pano/extra/
//    votes/streak); alleen echt gewijzigd = put.
// 2. ping/pong: protocol-auto-response (hibernation blijft,
//    geen DO-request) + JSON-ping wordt vroeg afgevangen en
//    valt niet meer door naar commit/save/broadcast.
// 3. Onbekende/lege berichten: geen commit meer.
// Client (iPhone Safari + Opera Android):
// 4. resumeCheck() op visibilitychange/pageshow(persisted)/
//    online/resume: socket dood = direct reconnecten (geen
//    backoff wachten terwijl de speler kijkt), socket open
//    maar lang verborgen = ping met deadline, geen pong =
//    sluiten + reconnecten (stille dode socket op iOS).
// 5. Full-jitter backoff: geen thundering herd als de wifi
//    van de hele tafel tegelijk terugkomt.
// 6. Identieke state niet opnieuw renderen (CPU/batterij).
// ============================================================

// ---- Server ----
function arHash(tekst){
 let h=2166136261>>>0;
 for(let i=0;i<tekst.length;i++){h^=tekst.charCodeAt(i);h=Math.imul(h,16777619)>>>0}
 return h.toString(36)+":"+tekst.length;
}
const arBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 try{
  if(this.data){
   const sig=arHash(JSON.stringify([this.data,this.mr||null,
    (this.strokes||[]).map(x=>(x.points||[]).length).join(","),this.pano||null,this.extra||null,
    this.votes||null,this.meerStreak||null,this.zat||null]));
   if(this._arSaveSig===sig)return;
   const uit=await arBaseSave.call(this);
   // Binnenlagen mergen secret in data tijdens save; bewaar
   // de signatuur van ná die merge, anders mist de dedupe.
   this._arSaveSig=arHash(JSON.stringify([this.data,this.mr||null,
    (this.strokes||[]).map(x=>(x.points||[]).length).join(","),
    this.pano||null,this.extra||null,this.votes||null,
    this.meerStreak||null,this.zat||null]));
   return uit;
  }
 }catch(e){/* val terug op normaal opslaan */}
 return arBaseSave.call(this);
};
const arBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(raw)}catch(e){}
 if(p&&(p.type==="ping"||p.type==="pong"||p.type==="heartbeat")){
  try{ws.send(JSON.stringify({type:"pong",at:Date.now()}))}catch(e){}
  return;
 }
 if(!p||typeof p.type!=="string"||!p.type)return;
 return arBaseHandle.call(this,ws,raw);
};
// Alarm-dedupe: elke setAlarm/deleteAlarm is een row written.
// syncAlarm draait bij elke commit; identiek alarm opnieuw
// zetten is pure verspilling van het dagbudget.
function arAlarmDedupe(room){
 if(room._arAlarmDedupe||!room.ctx?.storage)return;
 room._arAlarmDedupe=true;
 const st=room.ctx.storage;
 const origSet=st.setAlarm?.bind(st),origDel=st.deleteAlarm?.bind(st);
 if(origSet)st.setAlarm=async(t)=>{
  if(room._arAlarm===t)return;
  room._arAlarm=t;return origSet(t);
 };
 if(origDel)st.deleteAlarm=async()=>{
  if(room._arAlarm===null)return;
  room._arAlarm=null;return origDel();
 };
}
const arBaseAlarm=FeesthalRoom.prototype.alarm;
if(typeof arBaseAlarm==="function")
 FeesthalRoom.prototype.alarm=function(...args){
  this._arAlarm=undefined;
  return arBaseAlarm.apply(this,args);
 };
const arBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 arAlarmDedupe(this);
 if(!this._arAutoPong){
  this._arAutoPong=true;
  try{
   if(typeof WebSocketRequestResponsePair==="function"&&
      this.ctx.setWebSocketAutoResponse)
    this.ctx.setWebSocketAutoResponse(
     new WebSocketRequestResponsePair("ping","pong"));
  }catch(e){}
 }
 return arBaseFetch.call(this,req);
};

// ---- Client ----
function rondeArClient(){
 let verborgenSinds=0,laatsteBericht=Date.now(),pingDeadline=0;
 const bewaakt=new WeakSet();
 function bewaak(){
  try{
   if(typeof socket!=="undefined"&&socket&&!bewaakt.has(socket)){
    bewaakt.add(socket);
    socket.addEventListener("message",()=>{laatsteBericht=Date.now()});
   }
  }catch(e){}
 }
 function inKamer(){
  try{return typeof room!=="undefined"&&room&&
   typeof leaving!=="undefined"&&!leaving&&
   typeof profile!=="undefined"&&profile}catch(e){return false}
 }
 function opnieuw(){
  try{
   window.__fhRetry=0;
   if(typeof connect==="function")connect();
   bewaak();
  }catch(e){}
 }
 function resumeCheck(reden){
  if(!inKamer()||document.hidden)return;
  bewaak();
  const s=(typeof socket!=="undefined")?socket:null;
  if(!s||s.readyState===2||s.readyState===3){opnieuw();return}
  // AW: socket blijft CONNECTING hangen (wifi-wissel iOS):
  // na 5s afbreken en opnieuw, anders gebeurt er nooit iets.
  if(s.readyState===0&&window.__fhConnectAt
   &&Date.now()-window.__fhConnectAt>5000){
   try{s.close()}catch(e){}
   opnieuw();return;
  }
  if(s.readyState===1){
   const langWeg=verborgenSinds&&Date.now()-verborgenSinds>10000;
   const stil=Date.now()-laatsteBericht>45000;
   if(reden==="pageshow"||langWeg||stil){
    // Stille dode socket (iOS): ping, geen antwoord = herverbinden.
    pingDeadline=Date.now()+2000;
    try{s.send("ping");s.send(JSON.stringify({type:"ping"}))}catch(e){opnieuw();return}
    const deadline=pingDeadline;
    setTimeout(()=>{
     if(pingDeadline!==deadline||document.hidden||!inKamer())return;
     if(laatsteBericht<deadline-2000){
      try{s.close()}catch(e){}
      opnieuw();
     }
    },2100);
   }
  }
  verborgenSinds=0;
 }
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden)verborgenSinds=Date.now();
  else resumeCheck("zichtbaar");
 });
 window.addEventListener("pageshow",e=>{
  if(e.persisted)resumeCheck("pageshow");
 });
 window.addEventListener("online",()=>resumeCheck("online"));
 document.addEventListener("resume",()=>resumeCheck("resume"));
 window.addEventListener("offline",()=>{
  try{
   const el=document.getElementById("connection");
   if(el)el.textContent="Offline — we verbinden zodra er weer internet is";
  }catch(e){}
 });
 // Full-jitter: vervang de vaste verdubbeling door een
 // willekeurige wachttijd onder het plafond, zodat niet de
 // hele tafel tegelijk terugkomt na een wifi-dip.
 try{
  const basisConnect=(typeof connect==="function")?connect:null;
  if(basisConnect&&!window.__arJitter){
   window.__arJitter=true;
   connect=function(){
    basisConnect();
    bewaak();
    try{
     if(socket)socket.addEventListener("close",()=>{
      if(!inKamer()||document.hidden)return;
      const plafond=Math.min(30000,window.__fhRetry||3600);
      const wacht=Math.round(Math.random()*plafond);
      // De basis-timer loopt ook; wie het eerst vuurt wint,
      // connect() ruimt de andere timer op (clearTimeout).
      setTimeout(()=>{if(inKamer()&&!document.hidden&&
        (!socket||socket.readyState===3)){try{connect()}catch(e){}}},wacht);
     });
    }catch(e){}
   };
  }
 }catch(e){}
 // Identieke state niet opnieuw renderen.
 try{
  const basis=(typeof renderState==="function")?renderState:null;
  if(basis&&!window.__arDedupe){
   window.__arDedupe=true;
   let vorige=null;
   renderState=function(d){
    try{
     const sig=JSON.stringify(d);
     if(sig===vorige)return;
     vorige=sig;
    }catch(e){}
    return basis(d);
   };
  }
 }catch(e){}
 bewaak();
}
const RONDE_AR_JS="("+rondeArClient.toString()+")();";
