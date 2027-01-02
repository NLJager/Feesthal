// ============================================================
// RONDE DQ — alleen de partyleader kiest het spel (Frank 02-01).
// Integratie (coordinator): bouw.mjs na feesthal-gameflow.js,
// voor feesthal-ronde-al.js; APP_LAGEN ...GAMEFLOW_JS,
// RONDE_DQ_JS,RONDE_AL_JS; route /ronde-dq.js. Na gameflow
// zodat deze laag de spelkeuze-balk kan corrigeren, en als
// buitenste handle-wrap zodat de serverguard vóór meer/ak/cl
// beslist. Niet zelf bouwen/pushen/version (worker DQ).
//
// Frank: "Alleen host kiest welk spel gespeeld wordt
// (niet-host geen keuze/start, server bewaakt), interactie
// beter: onduidelijk of start spel geklikt is -> duidelijke
// geselecteerd/start feedback direct, stemmen niet van
// toepassing verwijderen/niet tonen waar host kiest.
// Scrollknop/balkje wachtscherm/resultaten centrisch tussen
// knop links ervan en vierkantje/wand waar die in zit,
// klein stukje naar links."
//
// Server: vote/voteStart bestaan niet meer (stemmen op het
// volgende spel bepaalde de keuze buiten de host om, incl.
// auto-start als iedereen gestemd had en akStemAfronden bij
// vertrek). startGame/rematch/avondStart/avondNext alleen
// host, met eerlijke foutmelding i.p.v. stil negeren (dat
// was mede "onduidelijk of start geklikt is": pano/mrwhite
// gaven return false, draw een kale return). Hostovername
// (aaHostCheck) eerst, net als AK, anders blokkeert deze
// laag de nieuwe partyleader.
//
// Client: niet-host krijgt geen keuze (tegel-selectie direct
// teruggedraaid, geen start/verrassing-knoppen, wachttekst),
// uitleg lezen mag wel. Host: gekozen tegel krijgt badge +
// sterke ring, startklik geeft direct bezig-feedback
// (knop uit + "⏳ Starten…", badge/status mee, dubbele klik
// geblokkeerd) tot het spel echt start, een serverfout
// terugkomt of 10s voorbij zijn. Podium: stemblok + Stemmen-
// segment echt uit de DOM, rematch (host, zelfde spel)
// blijft als host-keuze in de CTA-rij, verder-knop heet
// "Ander spel kiezen", niet-host ziet wachttekst.
// Scroll: lobby-pijl gemeten centrisch in de goot tussen de
// knop/tip links ervan en de kaartwand rechts, 3px naar
// links; podium/resultaten-scrollbar-balkje visueel
// centrisch in zijn goot (zelfde -2px), hint-pill ernaast.
// ============================================================

// ---------- Server: host kiest, stemmen bestaat niet meer ----------
if(typeof FeesthalRoom!=="undefined"&&FeesthalRoom.prototype){
 // Oude stemmen (van voor deze laag / herstelde stand) mogen
 // bij vertrek nooit alsnog een spel starten.
 if(typeof FeesthalRoom.prototype.akStemAfronden==="function")
  FeesthalRoom.prototype.akStemAfronden=async function(){return false};
 const dqBaseHandle=FeesthalRoom.prototype.handle;
 FeesthalRoom.prototype.handle=async function(ws,raw){
  let p=null;try{p=JSON.parse(String(raw))}catch(e){}
  const type=p?.type;
  const fout=m=>{try{ws.send(JSON.stringify(
   {type:"error",message:m}))}catch(e){}};
  if(type==="vote"||type==="voteStart"){
   fout("👑 Alleen de partyleader kiest het volgende spel"
    +" — stemmen is niet meer nodig.");
   return;
  }
  if(["startGame","rematch","avondStart","avondNext"]
    .includes(type)){
   await this.ready;
   const id=ws.deserializeAttachment?.()?.id;
   if(typeof this.aaHostCheck==="function")
    await this.aaHostCheck(id);
   const me=this.data?.players?.[id];
   if(!me?.host){
    fout("👑 Alleen de partyleader kiest en start het spel.");
    return;
   }
  }
  return dqBaseHandle.call(this,ws,raw);
 };
}

// ---------- Browserkant: /ronde-dq.js ----------
function rondeDqClient(){
 if(window.__fhDq)return;window.__fhDq=true;
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}
  catch(e){return[]}};
 const css=document.createElement("style");css.id="dqCss";
 css.textContent=`
 /* Stemmen bestaat niet meer: vangnet tot JS het echt
    uit de DOM haalt (meer herschept het elke podium-render) */
 html body #meerVote,html body #voteStart{
  display:none!important}
 /* Niet-host: geen keuze/start-knoppen in de spelkeuze-balk */
 html body.dq-niet-host .fh-flow-actions{display:none!important}
 html body.dq-niet-host #panel-games .game-tile{
  cursor:default!important}
 /* Gekozen tegel onmiskenbaar + badge (alleen host) */
 html body #panel-games .game-tile{position:relative}
 html body #panel-games .game-tile.fh-game-selected{
  outline:3px solid var(--lq-glow,#ffb35c)!important;
  outline-offset:-3px!important}
 html body .dq-badge{position:absolute;top:8px;right:8px;
  z-index:3;padding:5px 10px;border-radius:999px;
  background:var(--lq-glow,#ffb35c);color:#1a1206;
  font-size:12px;font-weight:900;line-height:1.2;
  box-shadow:0 4px 14px rgba(0,0,0,.45);pointer-events:none}
 html body.dq-bezig .dq-badge{background:#fff}
 /* Startklik direct zichtbaar: knop bezig + één puls op
    de startknop zodra een spel gekozen is */
 html body button.dq-bezig-knop{opacity:.75!important;
  filter:saturate(.7)!important;cursor:wait!important}
 @keyframes dqPuls{0%{transform:scale(1)}
  40%{transform:scale(1.06)}100%{transform:scale(1)}}
 html body button.dq-pulse{animation:dqPuls .55s ease 2}
 @media (prefers-reduced-motion:reduce){
  html body button.dq-pulse{animation:none}}
 /* Podium-CTA: rematch (host) naast Ander-spel-kiezen */
 html body #esPodiumCta #rematch{flex:1!important;
  width:auto!important;min-height:54px!important;
  margin:0!important}
 html body .dq-wacht{flex:1 1 100%;margin:0!important;
  padding:10px 4px;text-align:center;font-size:15px!important;
  font-weight:800}
 /* Scrollbalkje resultaten/podium: goot van 18px tussen
    inhoud/knoppen links en de wand rechts, balkje van 6px
    daarin centrisch met een klein stukje naar links
    (4px lucht links, 8px rechts = hart 2px links van
    het gootmidden). Track vrijwel onzichtbaar. */
 html body.dh-podium #gameContent{
  padding-right:2px!important}
 html body.dh-podium #gameContent::-webkit-scrollbar,html body.dh-podium .sel-rang-lijst::-webkit-scrollbar,
 html body.cy-pano #panoResults::-webkit-scrollbar{
  width:18px}
 html body.dh-podium #gameContent::-webkit-scrollbar-track,html body.dh-podium .sel-rang-lijst::-webkit-scrollbar-track,
 html body.cy-pano #panoResults::-webkit-scrollbar-track{
  background:transparent}
 html body.dh-podium #gameContent::-webkit-scrollbar-thumb,html body.dh-podium .sel-rang-lijst::-webkit-scrollbar-thumb,
 html body.cy-pano #panoResults::-webkit-scrollbar-thumb{
  background:rgba(255,255,255,.55);
  background-clip:padding-box;
  border-left:4px solid transparent;
  border-right:8px solid transparent;
  border-radius:999px;min-height:44px}
 /* Scroll-hint-pill links van de goot, dekt balkje niet af */
 html body.dh-podium .dh-scroll-hint{
  margin-right:22px!important}
 /* Lobby-pijl fallback voor de meting: klein stukje naar
    links t.o.v. right:14px; JS centreert daarna gemeten */
 html body .ru-switch{right:17px!important}`;
 document.head.appendChild(css);

 let bezig=null; // {knop,tekst,van,notice,timer}
 const ik=()=>{
  try{return (typeof state!=="undefined"&&state?.players||[])
   .find(p=>p.id===playerId)||null}catch(e){return null}
 };
 const hostNu=()=>{
  const me=ik();if(me)return !!me.host;
  return document.body.classList.contains("es-host")
   ||!!document.body.hasAttribute?.("data-host");
 };
 const spelNu=()=>{
  try{return typeof state!=="undefined"?state?.game||null:null}
  catch(e){return null}
 };
 const tekstZet=(el,t)=>{
  if(el&&el.textContent!==t)el.textContent=t;
 };

 // ---------- Podium: stemmen weg, host-keuzes blijven ----------
 function podiumSchoon(){
  const box=$("gameContent");if(!box)return;
  const g=spelNu();
  const podium=g?.id==="podium"||!!$("meerVote")
   ||!!box.querySelector?.(".podium");
  // Rematch is een host-keuze (zelfde spel opnieuw) en zit
  // in het stemblok: redden naar de CTA-rij vóór het blok
  // weggaat. Niet-host krijgt hem nooit te zien.
  const rematch=$("rematch");
  if(rematch&&hostNu()){
   const cta=$("esPodiumCta");
   if(cta&&rematch.parentElement!==cta){
    if(cta.prepend)cta.prepend(rematch);
    else cta.appendChild(rematch);
   }
  }else if(rematch)rematch.remove();
  $("meerVote")?.remove();
  $("voteStart")?.remove();
  // Stemmen-segment weg; blijft alleen Ranglijst over dan
  // is de hele segmentbalk overbodig.
  const seg=$("esPodiumSegment");
  if(seg&&seg.classList?.contains("es-segment")){
   qsa("button",seg).forEach(b=>{
    if(/stem/i.test(b.textContent||""))b.remove();
   });
   if(qsa("button",seg).length<=1)seg.remove();
  }
  // Lege stem-pane weg, ranglijst-pane altijd aan.
  qsa(".es-pod-pane",box).forEach(pane=>{
   if(!(pane.textContent||"").trim()
     &&!(pane.children&&pane.children.length))pane.remove();
   else if(pane.querySelector?.("#selRanglijst")
     ||pane.querySelector?.(".podium")
     ||pane.querySelector?.("#avondPodium"))
    pane.classList.add("es-aan");
  });
  // Verder-knop = host kiest een ander spel in de lobby.
  const cont=$("continueGame");
  if(cont&&hostNu()
    &&/Verder spelen|Terug naar lobby/.test(cont.textContent||""))
   tekstZet(cont,"🎮 Ander spel kiezen");
  // Niet-host op het podium: duidelijk wachten op de host
  // (avond heeft die tekst al van zaterdag).
  let wacht=$("dqWacht");
  const toonWacht=podium&&!hostNu()&&!g?.avond;
  if(toonWacht&&!wacht){
   wacht=document.createElement("p");
   wacht.id="dqWacht";wacht.className="hint dq-wacht";
   wacht.textContent=
    "👑 De partyleader kiest het volgende spel…";
   ($("esPodiumCta")||box).appendChild(wacht);
  }
  if(!toonWacht&&wacht)wacht.remove();
 }

 // ---------- Spelkeuze: host kiest, niet-host wacht ----------
 function keuzeSync(){
  const host=hostNu();
  document.body.classList.toggle("dq-host",host);
  document.body.classList.toggle("dq-niet-host",!host);
  qsa("#panel-games .game-tile").forEach(tegel=>{
   const gekozen=host
    &&tegel.classList.contains("fh-game-selected");
   let badge=tegel.querySelector?.(".dq-badge");
   if(gekozen&&!badge){
    badge=document.createElement("span");
    badge.className="dq-badge";tegel.appendChild(badge);
   }
   if(badge){
    if(!gekozen)badge.remove();
    else tekstZet(badge,bezig?"⏳ Starten…":"✓ Gekozen");
   }
   if(!host){
    // Gameflow selecteert ook voor niet-host; dat is geen
    // keuze meer, dus selectie + focus direct terugdraaien.
    tegel.classList.remove("fh-game-selected");
    tegel.setAttribute?.("aria-current","false");
    tegel.setAttribute?.("tabindex","-1");
   }
  });
  const titel=$("fhFlowTitle"),status=$("fhFlowStatus");
  if(!host){
   tekstZet(titel,"👑 De partyleader kiest het spel");
   if(!bezig)tekstZet(status,"Jij speelt mee — zodra de"
    +" partyleader start, begint het spel voor iedereen.");
  }else if(bezig){
   tekstZet(status,"⏳ Spel wordt gestart…");
  }
  // Oude stem-teksten die nog ergens staan eerlijk maken.
  const melding=$("lqLeaderMelding");
  if(melding&&/stem op het podium/i.test(melding.textContent||""))
   melding.textContent="👑 Alleen de partyleader kan hier"
    +" iets wijzigen en kiest ook het volgende spel.";
  const notice=$("gameNotice");
  if(notice&&/stem straks op het podium/i
    .test(notice.textContent||""))
   notice.textContent=
    "👑 De partyleader kiest en start het spel.";
 }
 const meldingNietHost=()=>{
  const notice=$("gameNotice");
  if(notice)notice.textContent="👑 Alleen de partyleader"
   +" kiest en start het spel. Jij speelt mee!";
  keuzeSync();
 };

 // ---------- Start-feedback: direct, één keer, eerlijk ----------
 const START_IDS=["fhFlowStart","fhFlowRandom","rematch",
  "avondNext","avondKlaar"];
 const isStartKnop=knop=>{
  if(!knop)return false;
  if(START_IDS.includes(knop.id))return true;
  if(knop.dataset&&knop.dataset.avond)return true;
  return /^start/.test(knop.id||"")
   &&!!knop.closest?.("#panel-games .game-tile");
 };
 function bezigStart(knop){
  if(bezig||!knop)return;
  const g=spelNu();
  bezig={knop,tekst:knop.textContent||"",
   van:g?g.id+"|"+(g.startedAt||""):"lobby",
   notice:$("gameNotice")?.textContent||"",timer:null};
  document.body.classList.add("dq-bezig");
  knop.disabled=true;
  knop.setAttribute?.("aria-busy","true");
  knop.classList.add("dq-bezig-knop");
  tekstZet(knop,"⏳ Starten…");
  const status=$("fhFlowStatus");
  if(status)tekstZet(status,"⏳ Spel wordt gestart…");
  keuzeSync();
  // Vangnet: geen start en geen fout binnen 10s = eerlijk
  // vrijgeven i.p.v. eeuwig "Starten…" (pano-deck laden
  // mag best even duren, daarom geen korte grens).
  bezig.timer=setTimeout(()=>bezigEinde(true),10000);
 }
 function bezigEinde(melding){
  if(!bezig)return;
  clearTimeout(bezig.timer);
  const knop=bezig.knop,tekst=bezig.tekst;bezig=null;
  document.body.classList.remove("dq-bezig");
  if(knop&&knop.isConnected!==false){
   knop.disabled=false;
   knop.removeAttribute?.("aria-busy");
   knop.classList.remove("dq-bezig-knop");
   if(tekst)tekstZet(knop,tekst);
  }
  if(melding){
   const status=$("fhFlowStatus");
   if(status)tekstZet(status,
    "⏳ Nog niet gestart — probeer het opnieuw.");
   const notice=$("gameNotice");
   if(notice&&!notice.textContent)notice.textContent=
    "⏳ Het spel is nog niet gestart. Probeer opnieuw.";
  }
  keuzeSync();
 }

 // Capture: bezig-/niet-host-blokkades. Gameflow's eigen
 // capture (selecteren) is al geweest als deze laag na
 // gameflow laadt; keuzeSync draait dat direct terug.
 document.addEventListener("click",e=>{
  const tegel=e.target?.closest?.("#panel-games .game-tile");
  const knop=e.target?.closest?.("button");
  const info=!!knop&&(knop.classList.contains("rj-hoe")
   ||knop.classList.contains("rb-info-knop"));
  if(bezig&&(isStartKnop(knop)||(tegel&&!info))){
   e.preventDefault?.();e.stopPropagation?.();
   e.stopImmediatePropagation?.();
   const status=$("fhFlowStatus");
   if(status)tekstZet(status,
    "⏳ Even wachten — het spel wordt al gestart…");
   return;
  }
  if(!hostNu()){
   if(isStartKnop(knop)||knop?.id==="voteStart"
     ||knop?.closest?.("#meerVote")){
    e.preventDefault?.();e.stopPropagation?.();
    e.stopImmediatePropagation?.();
    meldingNietHost();return;
   }
   if(tegel&&!info){
    // Tegel-eigen handler (Mr White) mag niet starten.
    e.stopPropagation?.();
    meldingNietHost();return;
   }
   if(tegel&&info){
    // Uitleg lezen mag; de selectie die gameflow eraan
    // hing is geen keuze en gaat er direct weer af.
    setTimeout(keuzeSync,0);return;
   }
   return;
  }
  if(tegel&&!knop){
   // Directe geselecteerd-feedback + puls op Start.
   setTimeout(()=>{
    keuzeSync();
    const start=$("fhFlowStart");
    if(start&&!start.disabled){
     start.classList.remove("dq-pulse");
     void start.offsetWidth; // animatie opnieuw laten lopen
     start.classList.add("dq-pulse");
    }
   },0);
  }
 },true);
 document.addEventListener("keydown",e=>{
  if(hostNu()||bezig)return;
  const tegel=e.target?.closest?.("#panel-games .game-tile");
  if(tegel&&e.target===tegel&&(e.key==="Enter"||e.key===" ")){
   e.preventDefault?.();e.stopPropagation?.();
   meldingNietHost();
  }
 },true);
 // Bubble: de bestaande start-handler heeft dan al verstuurd
 // (knop-onclick zit vóór document-bubble), dus nu pas
 // uitschakelen — in capture uitschakelen kan de klik zelf
 // nog slikken. Synthetische tegelklik vanuit fhFlowStart
 // landt hier eerst; hoofdknop blijft fhFlowStart.
 document.addEventListener("click",e=>{
  if(bezig||!hostNu())return;
  const knop=e.target?.closest?.("button");
  if(!isStartKnop(knop)||knop.disabled)return;
  const hoofd=($("fhFlowStart")&&knop.id!=="fhFlowRandom"
   &&knop.closest?.("#panel-games"))
   ?$("fhFlowStart"):knop;
  bezigStart(hoofd);
  setTimeout(keuzeSync,0); // verrassing: gekozen tegel bekend
 });

 // ---------- Scrollknop wachtscherm: gemeten centrisch ----------
 // Goot = tussen rechterrand van tip/knop links ervan
 // (62px-marge in CT/CU) en de kaartwand rechts. Pijl
 // centrisch in die goot, klein stukje (3px) naar links.
 function scrollCentreer(){
  const sw=$("ruSwitch")
   ||document.querySelector?.(".ru-switch");
  if(!sw||!sw.getBoundingClientRect)return;
  const kaart=$("cmScherm1");
  let links=null;
  for(const id of ["cmTip","bcOefen","bcOefenOpen","ruActies"]){
   const r=$(id)?.getBoundingClientRect?.();
   if(r&&r.width>0&&r.right>0)
    links=links===null?r.right:Math.max(links,r.right);
  }
  const kr=kaart?.getBoundingClientRect?.();
  if(links===null||!kr||!kr.width)return;
  const breedte=sw.getBoundingClientRect().width||44;
  const gat=kr.right-links;
  if(gat<breedte+8)return; // geen goot: CSS-fallback laten
  const left=Math.round(links+(gat-breedte)/2-3);
  if(sw.dataset&&sw.dataset.dqLeft!==String(left)){
   sw.dataset.dqLeft=String(left);
   sw.style?.setProperty?.("left",left+"px","important");
   sw.style?.setProperty?.("right","auto","important");
  }
 }

 // ---------- Sync: renders + observer, zonder lus ----------
 let syncBezig=false,syncTimer=null;
 function dqSync(){
  if(syncBezig)return;syncBezig=true;
  try{
   podiumSchoon();keuzeSync();scrollCentreer();
   // Serverfout tijdens starten = bezig eerlijk vrijgeven
   // (fouttekst zelf toont gameNotice/toast al).
   if(bezig){
    const t=$("gameNotice")?.textContent||"";
    if(t&&t!==bezig.notice)bezigEinde(false);
   }
  }catch(e){}finally{syncBezig=false}
 }
 const planSync=()=>{
  if(syncTimer!==null)return;
  syncTimer=setTimeout(()=>{syncTimer=null;dqSync()},40);
 };
 try{
  new MutationObserver(planSync).observe(document.body,
   {childList:true,subtree:true,characterData:true});
 }catch(e){}
 window.addEventListener?.("resize",planSync);
 window.addEventListener?.("orientationchange",planSync);
 try{
  const basisState=renderState;
  renderState=function(d){
   basisState(d);
   try{
    // Spel echt gestart (of finale afgesloten naar lobby):
    // bezig-feedback heeft zijn werk gedaan.
    if(bezig&&d&&"game" in d
      &&((d.game&&d.game.id!=="podium")
        ||(!d.game&&String(bezig.van).startsWith("podium"))))
     bezigEinde(false);
   }catch(e){}
   dqSync();
  };
 }catch(e){}
 try{
  const basisGame=renderGame;
  renderGame=function(g){basisGame(g);dqSync()};
 }catch(e){}
 dqSync();
 [80,350].forEach(ms=>setTimeout(dqSync,ms));
}
const RONDE_DQ_JS="("+rondeDqClient.toString()+")();";
