// ============================================================
// RONDE AC — alarmen centraal (nooit meer wissen door een volgende
// commit), timerloze fases door via onAlarm, verborgen lobby-
// functies terug in Leader "Kamer & spelers", ready compact,
// Henk als lobby-toast, startfouten als toast, lobby rustiger,
// één uitgang, code kopieerbaar, panoGeladen alleen bij klokstart.
// Alleen Franks 3 spellen: Waar ben ik? / Teken & Raad / Mr White.
// ============================================================

// ---------- SERVER: één centrale alarmplanning ----------
function acAlarmMomenten(room,nu=Date.now()){
 const d=room.data||{},g=d.game;
 if(!g||g.pausedAt)return[];
 const uit=[];
 const voeg=t=>{if(Number.isFinite(t)&&t>0)uit.push(t)};
 // Timerloze fases die al ingepland staan (ronde-aa): deze werden
 // vroeger door de eerstvolgende commit gewist omdat syncAlarm ze
 // niet kende. Nu staan ze centraal in de planning.
 voeg(g.aaVerderAt);
 if(g.drawerGoneAt)voeg(g.drawerGoneAt+25000);
 if(g.revealed)voeg(g.autoNextAt);
 if(g.phase==="playing"&&!g.revealed){
  // Waar ben ik?: klok start uiterlijk als de laadbuffer om is,
  // ook als niemand panoGeladen stuurt.
  if(g.id==="pano"&&!g.klokGestart)voeg(g.laadTot);
  voeg(g.endsAt);
  // nextClueAt hoort alleen bij het oude geo-spel; bij pano
  // bleef het verlopen staan en voedde het een alarm-lus
  // van 10x/seconde (ronde BG).
  if(g.id==="geo")voeg(g.nextClueAt);
  if(g.id==="draw"&&Number.isFinite(g.endsAt)&&Number.isFinite(g.startedAt)){
   for(const deel of [0.5,0.75]){
    const moment=g.startedAt+(g.endsAt-g.startedAt)*deel;
    if(moment>nu+250)voeg(moment);
   }
  }
 }
 // Hostovername na respijt hoort ook in de planning, anders wacht
 // een timerloze fase eeuwig op een host die weg is.
 if(d.hostGoneAt)voeg(d.hostGoneAt+90001);
 return uit;
}
function acHostWeg(room){
 const d=room.data||{};
 const host=Object.values(d.players||{}).find(p=>p.host);
 return !host||!host.connected;
}
const acSyncAlarmVorig=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const momenten=acAlarmMomenten(this);
 if(!momenten.length){
  try{await this.ctx.storage.deleteAlarm()}catch(e){}
  return;
 }
 const eerst=Math.min(...momenten);
 try{await this.ctx.storage.setAlarm(Math.max(eerst,Date.now()+100))}catch(e){}
};
// Pano-klok starten als iedereen geladen is of de buffer om is.
// Retourneert true alleen bij de overgang klokGestart false->true.
function acPanoKlokStart(room,nu=Date.now()){
 const g=room.data?.game;
 if(!g||g.id!=="pano"||g.phase!=="playing"||g.revealed||g.klokGestart)return false;
 const deelnemers=Object.values(room.data.players||{}).filter(p=>p.connected&&
  !(g.participants&&!g.participants.includes(p.id)));
 const iedereen=deelnemers.length>0&&deelnemers.every(p=>g.geladen?.[p.id]);
 if(!iedereen&&nu<(g.laadTot||0))return false;
 const resterend=Math.max(5000,(g.endsAt||nu)-Math.max(nu,g.laadTot||nu));
 g.klokGestart=true;
 g.endsAt=nu+resterend;
 return true;
}
const acOnAlarmVorig=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(!g||g.pausedAt){await this.syncAlarm();return}
 const nu=Date.now();
 // Laadbuffer om: klok start via het alarm, niet pas bij een melding.
 if(acPanoKlokStart(this,nu)){await this.commit();return}
 // Timerloze fase met ingepland moment (Mr White eliminatie/einde).
 if(g.aaVerderAt&&nu>=g.aaVerderAt-250&&typeof this.aaMrVerder==="function"){
  if(this.aaMrVerder()){await this.commit();return}
 }
 // Timerloze fase zonder planning en host weg: plan hem alsnog in
 // (ronde-aa) en laat het alarm hem doorlopen.
 const timerloos=(g.id==="mrwhite"&&["eliminatie","einde"].includes(g.mrFase)&&!g.aaVerderAt)||
  (g.revealed&&["pano","draw"].includes(g.id)&&!g.autoNextAt);
 if(timerloos&&acHostWeg(this)&&typeof this.aaTimerloos==="function"){
  await this.aaTimerloos();await this.syncAlarm();return;
 }
 // Hostovername als enige vervallen moment.
 if(this.data.hostGoneAt&&nu>this.data.hostGoneAt+90000&&
    typeof this.aaHostCheck==="function"){
  if(await this.aaHostCheck(null)){await this.syncAlarm();return}
 }
 // Het alarm vuurt alleen op het vroegste geplande moment;
 // de onderliggende keten handelt hint/tekenaar/autoNext/einde af.
 await acOnAlarmVorig.call(this);
 // Na afhandeling opnieuw plannen: hintmomenten e.d. mogen de
 // echte eindtijd niet kwijtraken.
 await this.syncAlarm();
};
// panoGeladen: alleen commit/broadcast als de klok echt start.
// Elke melding was vroeger een volledige save+broadcast naar
// iedereen; bij 12 spelers 144 berichten voor één zichtbare start.
const acHandleVorig=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let msg=null;try{msg=JSON.parse(raw)}catch(e){}
 if(msg?.type==="panoGeladen"){
  await this.ready;
  const id=ws.deserializeAttachment?.()?.id;
  const g=this.data?.game;
  if(id&&g&&g.id==="pano"&&g.phase==="playing"&&!g.revealed){
   g.geladen=g.geladen||{};
   g.geladen[id]=true;
   if(acPanoKlokStart(this))await this.commit();
  }
  return;
 }
 await acHandleVorig.call(this,ws,raw);
 // Vertrekt de laatste niet-geladen speler, dan start de klok.
 if(msg?.type==="leave"&&acPanoKlokStart(this))await this.commit();
};
const acCloseVorig=FeesthalRoom.prototype.webSocketClose;
if(acCloseVorig)FeesthalRoom.prototype.webSocketClose=async function(ws,code,reason,wasClean){
 await acCloseVorig.call(this,ws,code,reason,wasClean);
 if(acPanoKlokStart(this))await this.commit();
};

// ---------- CLIENT ----------
function rondeAcClient(){
 const acStartTijd=Date.now();
 if(!document.getElementById("acStijl")){
  const st=document.createElement("style");st.id="acStijl";
  st.textContent=`
  /* Eén uitgang: het huisje. Verlaten blijft in de DOM voor de
     bevestigingsroute, maar is niet meer zichtbaar. */
  #leave{display:none!important}
  .hero{grid-template-columns:1fr auto!important}
  #code{cursor:pointer;text-decoration:underline dotted;text-underline-offset:4px}
  /* Lobby scherm 1 rustiger en passend */
  #rzWelkom h2{font-size:clamp(22px,6vw,30px)!important;margin:2px 0 4px!important}
  #rzWelkom p{margin:0 0 8px!important;font-size:14px!important}
  #panel-home .hero{padding:10px 12px!important;margin-bottom:8px!important}
  #panel-home #rnFeest{padding:8px 12px!important;margin:0 0 8px!important}
  #panel-home .rz-kieskop{margin:10px 0 6px!important}
  #panel-home .rz-spelkeuze{gap:8px!important}
  #panel-home #avondKaart{margin-top:8px!important;padding:10px 12px!important}
  /* Scherm 2: tafel vult het scherm, acties bereikbaar */
  html body.ru-lobby #lqTafelKaart{min-height:calc(var(--app-hoogte,100svh) - 215px)!important}
  /* Ready compact: één rij, geen pre-show-blok meer */
  #rbVoor{display:none!important}
  #acReady{display:flex;align-items:center;gap:10px;margin:10px 0 0;
   padding:8px 12px;border-radius:16px;background:var(--lq-kaart,rgba(255,255,255,.08));
   border:1px solid var(--lq-rand,rgba(255,255,255,.18))}
  #acReady button{min-height:44px;padding:8px 16px;border-radius:999px;font-weight:800}
  #acReady .ac-ready-stand{flex:1;font-weight:700;font-size:14px}
  /* Toasts: Henk en startfouten, binnen gemeten breedte */
  #acToast{position:fixed;left:50%;transform:translate(-50%,16px);z-index:95;
   bottom:calc(var(--app-top,0px) + 84px);width:min(92vw,420px);
   max-width:calc(var(--app-breedte,100vw) - 24px);padding:12px 16px;border-radius:18px;
   background:var(--lq-kaart-sterk,rgba(20,16,12,.94));color:#fff;
   border:1px solid var(--lq-rand,rgba(255,255,255,.25));
   box-shadow:0 16px 40px rgba(0,0,0,.45);opacity:0;pointer-events:none;
   transition:opacity .25s ease,transform .25s ease;font-size:15px;line-height:1.35}
  #acToast.zichtbaar{opacity:1;transform:translate(-50%,0);pointer-events:auto}
  #acToast.fout{border-color:#ff8f91}
  #acToast .ac-toast-kop{font-weight:900;display:block;margin-bottom:2px}
  /* Leader: Kamer & spelers */
  #acKamerPane .card{margin:0 0 10px}
  #acKamerPane .ac-kamer-uitleg{opacity:.85;font-size:14px;margin:0 0 10px}
  @media (prefers-reduced-motion:reduce){#acToast{transition:none}}
  `;
  document.head.appendChild(st);
 }
 // --- Toast (Henk + startfouten + code gekopieerd) ---
 let acToastKlok=null,acLaatsteToast={tekst:"",tijd:0};
 function acToast(kop,tekst,opties={}){
  const sleutel=kop+"|"+tekst;
  if(acLaatsteToast.tekst===sleutel&&Date.now()-acLaatsteToast.tijd<2500)return;
  acLaatsteToast={tekst:sleutel,tijd:Date.now()};
  let el=document.getElementById("acToast");
  if(!el){el=document.createElement("div");el.id="acToast";el.setAttribute("role","status");
   document.body.appendChild(el)}
  el.className="zichtbaar"+(opties.fout?" fout":"");
  el.innerHTML="";
  const k=document.createElement("span");k.className="ac-toast-kop";k.textContent=kop;
  const t=document.createElement("span");t.textContent=tekst;
  el.append(k,t);
  el.onclick=opties.klik||null;
  el.style.cursor=opties.klik?"pointer":"default";
  clearTimeout(acToastKlok);
  acToastKlok=setTimeout(()=>{el.classList.remove("zichtbaar")},opties.duur||6000);
 }
 window.__fhToast=acToast;
 // Henk zichtbaar in de lobby, niet alleen verstopt in de chat.
 const acAddMessageVorig=addMessage;
 addMessage=function(m){
  acAddMessageVorig(m);
  const isHenk=m&&(m.id==="henk-hausmeister"||m.name==="Henk de Hausmeister");
  if(isHenk&&!document.body.dataset.ingame&&
     (!m.at||m.at>acStartTijd-5000)){
   acToast("🧹 Henk de Hausmeister",String(m.text||"").replace(/^Henk de Hausmeister hier\.\s*/,""),
    {duur:9000,klik:()=>{try{document.getElementById("esChatKnop")?.click()}catch(e){}}});
  }
 };
 // Startfouten als toast: lokale meldingen in gameNotice (bijv.
 // niet-host tikt een spel) waren in de lobby onzichtbaar.
 const acNotice=document.getElementById("gameNotice");
 if(acNotice&&window.MutationObserver){
  let vorige="";
  new MutationObserver(()=>{
   const tekst=(acNotice.textContent||"").trim();
   if(tekst&&tekst!==vorige&&!document.body.dataset.ingame){
    acToast("Dat kan nog niet",tekst,{fout:true});
   }
   vorige=tekst;
  }).observe(acNotice,{childList:true,characterData:true,subtree:true});
 }
 // Server-startfouten komen als error; ronde-o toast ze al, maar
 // als die ontbreekt of verborgen is, vangen wij ze hier op.
 const acConnectVorig=connect;
 connect=function(...args){
  const uit=acConnectVorig(...args);
  try{
   if(window.__fhPanoMeldingen)window.__fhPanoMeldingen.clear();
   socket?.addEventListener?.("message",ev=>{
    try{
     const m=JSON.parse(ev.data);
     if(m.type==="error"&&m.message){
      const ro=document.getElementById("roFout");
      if(!ro||!ro.classList.contains("zichtbaar"))
       acToast("Dat kan nog niet",String(m.message),{fout:true});
     }
    }catch(e){}
   });
  }catch(e){}
  return uit;
 };
 // --- Code kopieerbaar ---
 function acKopieerCode(){
  const code=(document.getElementById("code")?.textContent||"").trim();
  if(!code||code==="----")return;
  const klaar=()=>acToast("Kamercode gekopieerd",code+" staat op je klembord.",{duur:3500});
  if(navigator.clipboard?.writeText){
   navigator.clipboard.writeText(code).then(klaar).catch(()=>acKopieerFallback(code,klaar));
  }else acKopieerFallback(code,klaar);
 }
 function acKopieerFallback(tekst,klaar){
  try{
   const ta=document.createElement("textarea");ta.value=tekst;
   ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);
   ta.select();document.execCommand("copy");ta.remove();klaar();
  }catch(e){acToast("Kopiëren lukte niet","De code is "+tekst+".",{fout:true})}
 }
 const acCodeEl=document.getElementById("code");
 if(acCodeEl){
  acCodeEl.title="Tik om de kamercode te kopiëren";
  acCodeEl.setAttribute("role","button");acCodeEl.tabIndex=0;
  acCodeEl.addEventListener("click",acKopieerCode);
  acCodeEl.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();acKopieerCode()}});
 }
 const acCopyKnop=document.getElementById("copy");
 if(acCopyKnop){acCopyKnop.textContent="Kopieer code";
  acCopyKnop.addEventListener("click",e=>{e.stopPropagation();acKopieerCode()})}
 // --- Ready compact in lobby scherm 1 ---
 function acReadyBalk(){
  const home=document.getElementById("panel-home");
  if(!home||document.getElementById("acReady"))return;
  const balk=document.createElement("div");balk.id="acReady";
  balk.innerHTML='<span class="ac-ready-stand">Klaar om te beginnen?</span>'+
   '<button type="button" id="acReadyKnop">Ik ben klaar</button>';
  const avond=document.getElementById("avondKaart")||document.getElementById("uxKiesSpel");
  if(avond)avond.after(balk);else home.appendChild(balk);
  balk.querySelector("#acReadyKnop").onclick=()=>{
   const ik=(state?.players||[]).find(p=>p.id===playerId);
   send("rbReady",{value:!state?.rb?.ready?.[playerId]});
  };
 }
 // --- Leader: Kamer & spelers ---
 function acKamerPane(){
  const admin=document.getElementById("panel-admin");
  if(!admin||document.getElementById("acKamerPane"))return;
  const menu=admin.querySelector(".rs-menu");
  if(!menu)return;
  const knop=document.createElement("button");
  knop.type="button";knop.className="rs-menu-knop";knop.id="acKamerKnop";
  knop.innerHTML="<strong>Kamer &amp; spelers</strong><span>Wie er aan tafel zit, kamer op slot, Henk en Street View</span>";
  menu.appendChild(knop);
  const pane=document.createElement("div");
  pane.id="acKamerPane";pane.className="es-pane hidden";
  pane.innerHTML='<p class="ac-kamer-uitleg">Alles van de kamer op één plek: spelers beheren, de kamer op slot zetten en de extra\'s aan of uit.</p>'+
   '<div id="acKamerInhoud"></div>';
  admin.appendChild(pane);
  const inhoud=pane.querySelector("#acKamerInhoud");
  // Verborgen lobbykaarten hierheen verhuizen (ids blijven werken):
  // spelers met kick/overdragen, stand, alltime en kamer-op-slot.
  for(const id of ["players","scores","lbList","ftKaart"]){
   const el=document.getElementById(id);
   const kaart=el?.closest?.(".card")||el;
   if(kaart&&kaart!==admin)inhoud.appendChild(kaart);
  }
  const verhuisExtra=()=>{
   for(const id of ["rzBot","abStreetview"]){
    const el=document.getElementById(id);
    if(el&&el.parentElement!==inhoud)inhoud.appendChild(el);
   }
  };
  verhuisExtra();
  if(window.MutationObserver){
   let wacht=null;
   new MutationObserver(()=>{
    clearTimeout(wacht);wacht=setTimeout(verhuisExtra,300);
   }).observe(admin,{childList:true});
  }
  knop.onclick=()=>{
   menu.classList.add("hidden");
   admin.querySelectorAll(".es-pane").forEach(p=>p.classList.add("hidden"));
   pane.classList.remove("hidden");
   const terug=admin.querySelector(".rs-terug");
   if(terug)terug.classList.remove("hidden");
   const kop=admin.querySelector(".rs-kop");
   if(kop)kop.textContent="Kamer & spelers";
   verhuisExtra();
  };
  menu.querySelectorAll(".rs-menu-knop:not(#acKamerKnop)").forEach(b=>
   b.addEventListener("click",()=>pane.classList.add("hidden")));
  admin.querySelector(".rs-terug")?.addEventListener("click",()=>
   pane.classList.add("hidden"));
 }
 // Ready-stand + balk bijwerken vanuit state.
 const acRenderStateVorig=renderState;
 renderState=function(d){
  acRenderStateVorig(d);
  try{
   acReadyBalk();acKamerPane();
   const balk=document.getElementById("acReady");
   if(balk){
    const spelers=(d.players||[]).filter(p=>!p.publiek);
    const ready=d.rb?.ready||{};
    const klaar=spelers.filter(p=>ready[p.id]);
    const ik=spelers.find(p=>p.id===playerId);
    const stand=balk.querySelector(".ac-ready-stand");
    const knop=balk.querySelector("#acReadyKnop");
    if(stand)stand.textContent=klaar.length
     ?"✅ "+klaar.length+" van "+spelers.length+" klaar"+
       (klaar.length<spelers.length?" · wacht op "+
        spelers.filter(p=>!ready[p.id]).map(p=>p.name).join(", "):" · iedereen klaar!")
     :"Klaar om te beginnen?";
    if(knop)knop.textContent=ready[playerId]?"Toch niet klaar":"Ik ben klaar";
    balk.style.display=d.game?"none":"";
   }
  }catch(e){}
 };
 acReadyBalk();acKamerPane();
}

const RONDE_AC_JS="("+rondeAcClient.toString()+")();";
