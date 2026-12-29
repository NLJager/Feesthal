// ============================================================
// FEESTHAL ronde O: audit-open punten (Frank: "Ga door").
//
// Server:
// 1. Mr White-geheim (woord/rollen) en de tekening (strokes)
//    overleven een Durable Object-herstart. Ze stonden alleen
//    in het geheugen (this.mr / this.strokes), terwijl de
//    kamerstand wel bewaard werd: na een herstart was het
//    Mr White-woord weg en het tekenbord leeg. Nu meegeschreven
//    in data.secret (zelfde truc als fix/ronde-d/ronde-e;
//    die sleutel gaat nooit mee in de status naar spelers)
//    en hersteld bij fetch/bericht/alarm. Tekenlijnen worden
//    ook bewaard als er geen commit volgt (stroke/clear/undo).
// 2. Klaar-strip klopt voor Mr White: de generieke teller keek
//    naar g.guesses (leeg bij Mr White), dus hij bleef op
//    "0/N klaar · wacht op: iedereen" staan. Nu per fase:
//    onthullen/discussie = klaar-knop, hints = gegeven hints,
//    stemmen = stemmen binnen, raden = Mr White aan zet.
//
// Browser:
// 3. Foutmeldingen altijd zichtbaar: server-fouten gingen
//    alleen naar elementen die in Mr White/Teken vaak niet
//    bestaan, dus een afgekeurde hint was onzichtbaar. Nu een
//    duidelijke toast (role=alert) boven alles.
// 4. Reactiebalk-knoppen groter: balk 54 -> 62px, emoji
//    groter, ruimer tikdoel; balken-hoogte mee aangepast
//    zodat lobby/spel niets afsnijdt.
// 5. Dubbele instellingen opgeruimd: dode accentkeuze uit de
//    DOM, geluid/trillen op codebalk en in Uiterlijk blijven
//    gesynchroniseerd, dubbele sectiekoppen verborgen.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- Server: geheimen + tekening bewaren ----------
function roRestore(room){
 if(room._roRestored||!room.data)return;
 room._roRestored=true;
 const s=room.data.secret||{};
 if(room.mr===undefined&&s.mr)room.mr=s.mr;
 if((!room.strokes||!room.strokes.length)&&Array.isArray(s.strokes))
  room.strokes=s.strokes;
}
const roBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 if(this.data&&this._roRestored){
  const g=this.data.game;
  this.data.secret={...(this.data.secret||{}),
   mr:g?.id==="mrwhite"?(this.mr||null):null,
   strokes:g?.id==="draw"?(this.strokes||[]):[]};
 }
 await roBaseSave.call(this);
};
const roBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 roRestore(this);
 return roBaseFetch.call(this,req);
};
const roBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 roRestore(this);
 return roBaseAlarm.call(this);
};
const roBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 roRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const uitslag=await roBaseHandle.call(this,ws,raw);
 // Tekenlijnen volgen geen commit (alleen broadcast), dus hier
 // alsnog bewaren: anders is de tekening na herstart leeg.
 if(p&&["drawStroke","drawClear","drawUndo","drawFill"].includes(p.type)
  &&this.data?.game?.id==="draw"){
  // Coalesce: lijn/fill hooguit 1x/5s saven (elke volgende
  // commit merged strokes toch mee); clear/undo direct.
  const nu=Date.now();
  const direct=p.type==="drawClear"||p.type==="drawUndo";
  if(direct||nu-(this.__roLijnSaveAt||0)>=5000){
   this.__roLijnSaveAt=nu;
   try{await this.save()}catch(e){}
  }
 }
 return uitslag;
};

// ---------- Server: klaar-strip per Mr White-fase ----------
const roBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=roBaseState.call(this,viewerId);
 const echt=this.data?.game,g=m.game;
 if(echt?.id==="mrwhite"&&g){
  const naam=id=>this.data.players[id]?.name;
  const verbonden=id=>!!this.data.players[id]?.connected;
  const levend=(echt.participants||[]).filter(id=>echt.levend?.[id]);
  let pool=[],klaar=[];
  if(echt.mrFase==="onthullen"){
   pool=(echt.participants||[]).filter(verbonden);
   klaar=pool.filter(id=>echt.klaar?.[id]);
  }else if(echt.mrFase==="hints"){
   pool=levend.filter(verbonden);
   const gegeven=new Set((echt.hints||[])
    .filter(h=>h.hintRonde===echt.hintRonde).map(h=>h.id));
   klaar=pool.filter(id=>gegeven.has(id));
  }else if(echt.mrFase==="discussie"){
   pool=levend.filter(verbonden);
   klaar=pool.filter(id=>echt.klaar?.[id]);
  }else if(echt.mrFase==="stemmen"){
   pool=levend.filter(verbonden)
    .filter(id=>!(echt.herstemming&&echt.gelijkspel?.includes(id)));
   klaar=pool.filter(id=>echt.stemmen?.[id]);
  }else if(echt.mrFase==="raden"){
   pool=echt.laatsteUit?.id?[echt.laatsteUit.id]:[];
   klaar=echt.poging?pool:[];
  }
  if(pool.length){
   g.doneCount=klaar.length;
   g.doneTotal=pool.length;
   g.wachtOp=pool.filter(id=>!klaar.includes(id)).map(naam).filter(Boolean);
  }else{
   // Eliminatie/einde: geen klaar-strip (niets te wachten).
   delete g.doneCount;delete g.doneTotal;g.wachtOp=[];
  }
 }
 return m;
};

// ---------- Browserkant: /ronde-o.js ----------
function rondeOClient(){
 const st=document.createElement("style");
 st.textContent=`
 /* Foutmelding altijd zichtbaar, boven balken en spel */
 #roFout{position:fixed;left:50%;transform:translate(-50%,-16px);
  top:calc(var(--app-top,0px) + 10px);z-index:120;max-width:min(92vw,520px);
  padding:13px 16px;border-radius:15px;background:#7f1d1dee;color:#fff;
  border:1px solid #fca5a5;font-weight:800;font-size:15px;text-align:center;
  box-shadow:0 14px 36px #000a;opacity:0;pointer-events:none;
  transition:opacity .2s,transform .2s}
 #roFout.ro-aan{opacity:1;transform:translate(-50%,0)}
 /* Reactiebalk groter: ruimer tikdoel, grotere emoji.
    Hoogtes: tabbalk 58 + 6, reactiebalk 62 + 6 = 132. */
 html body{--lq-balken-hoogte:132px!important}
 html body[data-inroom] #reactBar{height:62px!important;padding:4px!important;
  gap:7px!important;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 132px)!important}
 html body[data-inroom] #reactBar button{font-size:25px!important;
  min-width:44px!important;border-radius:14px!important}
 html body[data-ingame] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 68px)!important}
 html body[data-ingame] #lobby{padding-bottom:74px!important}
 @media (prefers-reduced-motion:reduce){#roFout{transition:none}}`;
 document.head.appendChild(st);

 // ---------- Foutmeldingen zichtbaar ----------
 const fout=document.createElement("div");
 fout.id="roFout";
 fout.setAttribute("role","alert");
 fout.setAttribute("aria-live","assertive");
 document.body.appendChild(fout);
 let foutTimer=null,laatsteFout="",laatsteFoutAt=0;
 const toonFout=tekst=>{
  const t=String(tekst||"").trim();
  if(!t)return;
  const nu=Date.now();
  if(t===laatsteFout&&nu-laatsteFoutAt<2500)return;
  laatsteFout=t;laatsteFoutAt=nu;
  fout.textContent="⚠️ "+t;
  fout.classList.add("ro-aan");
  try{
   if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
    navigator.vibrate([40,40,40]);
  }catch(e){}
  clearTimeout(foutTimer);
  foutTimer=setTimeout(()=>fout.classList.remove("ro-aan"),4500);
 };
 try{
  const roBasisConnect=connect;
  connect=function(){
   roBasisConnect();
   try{
    socket?.addEventListener?.("message",e=>{
     let d;try{d=JSON.parse(e.data)}catch{return}
     if(d.type==="error")toonFout(d.message);
     else if(d.type==="ack"&&d.status==="rejected")toonFout(d.message);
    });
   }catch(e){}
  };
 }catch(e){}

 // ---------- Dubbele instellingen opruimen ----------
 try{
  // Dode accentkeuze (alleen knopkleur, verborgen door liquid)
  // helemaal uit de DOM: thema kleurt de hele app om.
  const accenten=$("uxAccenten");
  if(accenten){
   const noot=accenten.previousElementSibling;
   accenten.remove();
   if(noot&&/Accentkleur/.test(noot.textContent||""))noot.remove();
  }
  // Dubbele sectiekoppen in Uiterlijk/Leader: eerste blijft.
  for(const paneel of ["panel-look","panel-admin"]){
   const gezien=new Set();
   document.querySelectorAll("#"+paneel+" .setting-section").forEach(sec=>{
    const kop=(sec.querySelector("h3")?.textContent||"").trim().toLowerCase();
    if(!kop)return;
    if(gezien.has(kop))sec.style.display="none";
    else gezien.add(kop);
   });
  }
  // Geluid: codebalk-knop en Uiterlijk-chip gesynchroniseerd.
  const syncGeluid=()=>{
   const muted=localStorage.getItem("feesthal-mute")==="1";
   const cb=$("cbSnd");if(cb)cb.textContent=muted?"🔇":"🔊";
   const chip=$("uxGeluid");
   if(chip){
    chip.textContent=muted?"🔇 Geluid uit":"🔊 Geluid aan";
    chip.classList.toggle("gekozen",!muted);
   }
  };
  $("cbSnd")?.addEventListener("click",()=>setTimeout(syncGeluid,0));
  $("uxGeluid")?.addEventListener("click",()=>setTimeout(syncGeluid,0));
  syncGeluid();
  // Trillen ook in Uiterlijk, gesynchroniseerd met codebalk.
  const geluidSectie=$("uxGeluid")?.closest(".setting-section");
  const chips=geluidSectie?.querySelector(".ux-chips");
  if(chips&&!$("roTril")){
   const b=document.createElement("button");
   b.type="button";b.className="ux-chip";b.id="roTril";
   const zet=()=>{
    const aan=localStorage.getItem("feesthal-tril")!=="0";
    b.textContent=aan?"📳 Trillen aan":"📴 Trillen uit";
    b.classList.toggle("gekozen",aan);
    b.setAttribute("aria-pressed",String(aan));
    const vb=$("vbTril");if(vb)vb.textContent=aan?"📳":"📴";
   };
   b.onclick=()=>{
    const aan=localStorage.getItem("feesthal-tril")!=="0";
    localStorage.setItem("feesthal-tril",aan?"0":"1");
    zet();
    try{if(!aan&&navigator.vibrate)navigator.vibrate(30)}catch(e){}
   };
   chips.appendChild(b);zet();
   $("vbTril")?.addEventListener("click",()=>setTimeout(zet,0));
  }
 }catch(e){}
}
const RONDE_O_JS="("+rondeOClient.toString()+")();";
