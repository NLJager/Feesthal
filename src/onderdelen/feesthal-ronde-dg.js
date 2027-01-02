// ============================================================
// RONDE DG — Waar ben ik? pixel-fixes uit Franks screenshots
// (kaart + iPhone-onthulling). Alleen clientlaag, ná DD/DE/DF,
// vóór GAMEFLOW/AL. Geen fullscreen-eis, geen gebruikersactie.
//
// 1. Vraagteken door de punten-pill: bron is #rjHelp (.rj-help,
//    ronde-j: 44x44, absolute top:8px right:8px, z-index 5).
//    DD verplaatste de pill naar rechtsboven (z-index 20,
//    halfdoorzichtig #10121bd9) maar liet #rjHelp staan, dus
//    het ? glitchte door de pill heen. Nu: CSS-verstopt én
//    echt uit de DOM zodra de stage er is (ronde-j herschept
//    hem per renderState; de observer haalt hem vóór paint
//    weer weg). Buiten pano blijft de uitlegknop bestaan.
// 2. Pill "Werel…" afgekapt: DD herschreef de eyebrow naar
//    "🌍 Ronde x / y" (moduslabel weg) met flex:1+ellipsis in
//    max-width 66%-28px. Nu volledige tekst
//    "🌍 Wereld · Ronde x/y" + Score, flex:none, geen ellipsis,
//    compact font/padding, timer links met breedtecap zodat
//    er altijd >=8px gat blijft (zie rekensom in de test).
// 3. Leaflet-attributie rechts afgekapt/over thumbnail: DD
//    zette position:absolute+right/bottom op de attributie
//    zelf, maar het containing block daarvan is Leaflets
//    hoek-container (.leaflet-bottom.leaflet-right), niet de
//    stage. Nu wordt de hoek zelf gepositioneerd: kaart groot
//    = volledig boven de thumbnail, kaart als thumbnail =
//    klein gewrapt binnen de thumbnail. Mapillary idem.
// 4. iPhone-onthulling: kaart niet beeldvullend (grijze
//    vlakken boven/onder), thumbnail half onder de Safari-
//    balk, pill afgekapt. Oorzaak: stage was absolute inset:0
//    in de flex-keten onder body{position:fixed;height:
//    var(--app-hoogte)}; elke stale meting, clip-path op
//    #lobby (DE wint van DD bij gelijke specificiteit) of
//    padding in de keten verschoof/kromp de stage, en
//    Leaflets container (.leaflet-container, default grijs
//    #ddd) was groter dan de geïnvalideerde tegelmaat.
//    Nu: stage + pill + acties + resultaten-sheet zijn fixed
//    op de exact gemeten visualViewport (height/width/
//    offsetTop/offsetLeft in --dg-* vars, bijgewerkt op
//    visualViewport resize/scroll, window resize,
//    orientationchange, pageshow), safe-area in alle
//    offsets, voorouders geneutraliseerd (clip-path/
//    transform/filter/backdrop-filter maken van fixed een
//    absolute-in-voorouder), thumbnail-bottom = gemeten
//    onderkant - 12px - safe-area, sheet binnen gemeten
//    hoogte, Leaflet-container donker i.p.v. grijs, en na
//    elke maat-/modus-/onthullingswijziging een resize-
//    event zodat pano's eigen panoResize (180ms debounce)
//    P.map.invalidateSize() + viewer/mly.resize() doet —
//    de kaartinstantie zit in pano's closure en is alleen
//    via dat event bereikbaar. Tijdens een maatwijziging
//    staat de .pano-vak-transitie uit (dg-meet), anders
//    animeert de container .38s naar de nieuwe hoogte
//    terwijl Leaflet nog de oude maat heeft: grijze vlakken.
// 5. Bundel di, screenshots Frank (Android+iPhone): grijze
//    vlakken boven/onder de onthullingskaart, kaart niet
//    beeldvullend, iPhone knoppen/thumbnail onder de
//    Safari-balk, resultaten zweven. Twee oorzaken:
//    a) fitBounds in pano rekende met de thumbnail-maat
//       (zie fitReveal in feesthal-pano.js, daar gefixt).
//    b) visualViewport alleen is op iPhone Safari niet
//       genoeg: de onderbalk kan over de layout viewport
//       schuiven zonder betrouwbare vv-resize, dus
//       --dg-hoogte bleef te groot en stage/acties/
//       thumbnail eindigden onder de balk, sheet zweefde
//       106px boven die foute onderkant. Nu wordt de
//       gemeten hoogte begrensd door een 100dvh-probe
//       (dvh volgt de Safari-balk wel), innerHeight en
//       clientHeight, wordt er tijdens pano elke 300ms
//       en op touchend/click opnieuw gemeten, kapt de
//       CSS zelf ook op min(--dg-hoogte,100dvh), en
//       ankert de sheet op 82px (12+62 thumbnail+8 lucht)
//       in plaats van 106px. Attributie verhuist bij de
//       onthulling naar linksboven (klok is dan weg),
//       zodat sheet/attributie/thumbnail elkaar nooit raken.
// ============================================================
function rondeDgClient(){
 if(window.__fhDg)return;window.__fhDg=true;
 const css=document.createElement("style");css.id="dgCss";
 // Specificiteit: html body.cy-pano.dg-pano wint van DD
 // (html body.cy-pano) en DE (html body.ru-lobby), ook al
 // staat DG later in de bundel.
 css.textContent=`
 /* 1. ?-knop en beginnersbanner nooit tijdens pano/kaart.
    DJ: alleen op cy-pano sleutelen (CY togglet die klasse
    betrouwbaar zodra de stage bestaat), niet op dg-pano:
    hapert deze JS ooit weer, dan blijft het ? toch weg. */
 html body.cy-pano #rjHelp,
 html body.cy-pano .rj-help,
 html body.cy-pano #rjBanner{display:none!important}
 /* 4a. Voorouders mogen fixed niet tot absolute maken */
 html body.cy-pano.dg-pano main,html body.cy-pano.dg-pano #lobby,
 html body.cy-pano.dg-pano #gameView,
 html body.cy-pano.dg-pano #gameView>.card,
 html body.cy-pano.dg-pano #gameContent{
  clip-path:none!important;transform:none!important;
  filter:none!important;backdrop-filter:none!important;
  -webkit-backdrop-filter:none!important;
  will-change:auto!important;contain:none!important}
 /* 4b. Stage exact op de gemeten zichtbare viewport */
 html body.cy-pano.dg-pano #gameContent>#panoStage{
  position:fixed!important;
  left:var(--dg-links,0px)!important;
  top:var(--dg-top,0px)!important;
  width:var(--dg-breedte,100vw)!important;
  height:var(--dg-hoogte,100svh)!important;
  height:min(var(--dg-hoogte,100svh),100dvh)!important;
  right:auto!important;bottom:auto!important;
  margin:0!important;padding:0!important;
  z-index:30!important;overflow:hidden!important;
  background:#0c0e15!important}
 html body.cy-pano.dg-pano.dg-meet .pano-vak{
  transition:none!important}
 html body.cy-pano.dg-pano #panoStage .leaflet-container{
  background:#0c0e15!important}
 html body.cy-pano.dg-pano #panoStage[data-modus="pano"] #panoViewWrap,
 html body.cy-pano.dg-pano #panoStage[data-modus="kaart"] #panoMapWrap{
  top:0!important;left:0!important;right:auto!important;
  bottom:auto!important;width:100%!important;
  height:100%!important}
 /* Thumbnail: onderkant = gemeten onderkant -12 -safe-area,
    dus altijd boven de Safari-/Opera-balk */
 html body.cy-pano.dg-pano #panoStage[data-modus="pano"] #panoMapWrap,
 html body.cy-pano.dg-pano #panoStage[data-modus="kaart"] #panoViewWrap{
  top:auto!important;left:auto!important;
  right:calc(10px + env(safe-area-inset-right,0px))!important;
  bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;
  width:23%!important;height:62px!important;z-index:6!important}
 /* 2. Timer links (in stage), cap garandeert gat tot pill:
    pill is max ~229px breed (11px, zie test), timer eindigt
    <=10+min(34%,breedte-257px), pill begint >=breedte-239px
    => altijd >=8px gat, ook op 320px. */
 html body.cy-pano.dg-pano #panoClock{
  top:calc(8px + env(safe-area-inset-top,0px))!important;
  left:calc(10px + env(safe-area-inset-left,0px))!important;
  max-width:min(34%,calc(var(--dg-breedte,100vw) - 257px))!important;
  padding:5px 10px!important;font-size:14px!important;
  background:#10121bf2!important}
 /* Pill fixed rechtsboven binnen gemeten breedte, volledige
    tekst, geen ellipsis, niets krimpt */
 html body.cy-pano.dg-pano .es-spelkop{
  position:fixed!important;
  left:calc(var(--dg-links,0px) + var(--dg-breedte,100vw))!important;
  top:calc(var(--dg-top,0px) + 8px
   + env(safe-area-inset-top,0px))!important;
  right:auto!important;bottom:auto!important;
  transform:translateX(calc(-100% - 10px
   - env(safe-area-inset-right,0px)))!important;
  z-index:32!important;width:max-content!important;
  max-width:none!important;gap:6px!important;
  padding:4px 9px!important;background:#10121bf2!important;
  pointer-events:none!important}
 html body.cy-pano.dg-pano .es-spelkop .eyebrow{
  display:block!important;flex:none!important;
  min-width:0!important;overflow:visible!important;
  text-overflow:clip!important;white-space:nowrap!important;
  font-size:11px!important;letter-spacing:0!important;
  line-height:1.35!important}
 html body.cy-pano.dg-pano .es-spelkop .live-score{
  flex:none!important;overflow:visible!important;
  text-overflow:clip!important;white-space:nowrap!important;
  font-size:11px!important;line-height:1.35!important}
 html body.cy-pano.dg-pano .es-spelkop .live-score strong{
  font-size:12.5px!important}
 @media (max-width:380px){
  html body.cy-pano.dg-pano .es-spelkop{
   gap:5px!important;padding:4px 8px!important}
  html body.cy-pano.dg-pano .es-spelkop .eyebrow,
  html body.cy-pano.dg-pano .es-spelkop .live-score{
   font-size:10.5px!important}
  html body.cy-pano.dg-pano #panoClock{
   font-size:13px!important;padding:5px 9px!important}}
 /* Acties fixed linksonder binnen gemeten viewport */
 html body.cy-pano.dg-pano #panoActions{
  position:fixed!important;
  left:calc(var(--dg-links,0px) + 10px
   + env(safe-area-inset-left,0px))!important;
  top:calc(var(--dg-top,0px) + var(--dg-hoogte,100svh))!important;
  top:calc(var(--dg-top,0px)
   + min(var(--dg-hoogte,100svh),100dvh))!important;
  right:auto!important;bottom:auto!important;
  transform:translateY(calc(-100% - 12px
   - env(safe-area-inset-bottom,0px)))!important;
  z-index:32!important;
  max-width:calc(var(--dg-breedte,100vw)*.77 - 28px)!important}
 html body.cy-pano.dg-pano #panoStatus{
  left:calc(10px + env(safe-area-inset-left,0px))!important;
  bottom:calc(72px + env(safe-area-inset-bottom,0px))!important;
  max-width:min(45%,calc(100% - 190px))!important}
 /* 4c. Onthulling: sheet fixed binnen gemeten hoogte,
    strak boven thumbnail/acties geankerd: onderkant op
    82px = 12 (marge) + 62 (thumbnail) + 8 lucht, plus
    safe-area. Was 106px: sheet zweefde met een gat van
    32px boven de thumbnail (Frank, bundel di). */
 html body.cy-pano.dg-pano #panoResults:not(:empty){
  position:fixed!important;
  left:calc(var(--dg-links,0px) + 8px)!important;
  top:calc(var(--dg-top,0px) + var(--dg-hoogte,100svh))!important;
  top:calc(var(--dg-top,0px)
   + min(var(--dg-hoogte,100svh),100dvh))!important;
  right:auto!important;bottom:auto!important;
  transform:translateY(calc(-100% - 82px
   - env(safe-area-inset-bottom,0px)))!important;
  width:calc(var(--dg-breedte,100vw) - 16px)!important;
  max-height:calc(var(--dg-hoogte,100svh)*.36)!important;
  max-height:calc(min(var(--dg-hoogte,100svh),100dvh)*.36)!important;
  z-index:32!important;overflow-y:auto!important;
  margin:0!important}
 html body.cy-pano.dg-pano.dg-onthuld #panoClock{
  display:none!important}
 /* Onthulling: attributie linksboven (klok is weg, pill
    staat rechts), nooit onder/over de sheet. Specificiteit
    met .dg-onthuld wint van de kaart-groot-regel hieronder. */
 html body.cy-pano.dg-pano.dg-onthuld #panoStage[data-modus="kaart"]
  .leaflet-control-container .leaflet-bottom.leaflet-right{
  left:calc(10px + env(safe-area-inset-left,0px))!important;
  right:auto!important;bottom:auto!important;
  top:calc(8px + env(safe-area-inset-top,0px))!important;
  justify-content:flex-start!important}
 /* 3a. Kaart groot: Leaflet-hoek volledig boven thumbnail
    (thumbnail-top = 12+62=74px, attributie vanaf 82px),
    rechts uitgelijnd, nooit afgekapt, geen overlap */
 html body.cy-pano.dg-pano #panoStage[data-modus="kaart"]
  .leaflet-control-container .leaflet-bottom.leaflet-right{
  position:absolute!important;left:10px!important;
  right:calc(10px + env(safe-area-inset-right,0px))!important;
  bottom:calc(82px + env(safe-area-inset-bottom,0px))!important;
  top:auto!important;display:flex!important;
  justify-content:flex-end!important;
  pointer-events:none!important;z-index:7!important}
 html body.cy-pano.dg-pano #panoStage[data-modus="kaart"]
  .leaflet-control-attribution{
  position:static!important;margin:0!important;
  max-width:100%!important;white-space:nowrap!important;
  overflow:visible!important;font-size:9px!important;
  line-height:1.4!important;padding:2px 7px!important;
  border-radius:999px!important;background:#10121bd9!important;
  color:#fff!important;pointer-events:none!important}
 html body.cy-pano.dg-pano #panoStage .leaflet-control-attribution a{
  color:#fff!important}
 /* 3b. Kaart als thumbnail: attributie klein gewrapt
    volledig binnen de thumbnail, niets steekt eruit */
 html body.cy-pano.dg-pano #panoStage[data-modus="pano"]
  .leaflet-control-container .leaflet-bottom.leaflet-right{
  position:absolute!important;left:0!important;right:0!important;
  bottom:0!important;top:auto!important;display:flex!important;
  justify-content:flex-end!important;
  pointer-events:none!important;z-index:7!important}
 html body.cy-pano.dg-pano #panoStage[data-modus="pano"]
  .leaflet-control-attribution{
  position:static!important;margin:0!important;
  max-width:100%!important;white-space:normal!important;
  overflow:visible!important;text-align:right!important;
  font-size:7px!important;line-height:1.3!important;
  padding:1px 4px!important;border-radius:0!important;
  background:#10121bd9!important;color:#fff!important;
  pointer-events:none!important}
 /* 3c. Mapillary-attributie: pano groot boven thumbnail,
    pano als thumbnail gewrapt erbinnen */
 html body.cy-pano.dg-pano #panoStage[data-modus="pano"]
  #panoViewWrap .mapillary-attribution-container{
  position:absolute!important;left:auto!important;
  right:calc(10px + env(safe-area-inset-right,0px))!important;
  bottom:calc(82px + env(safe-area-inset-bottom,0px))!important;
  top:auto!important;max-width:calc(100% - 20px)!important;
  white-space:normal!important;text-align:right!important;
  font-size:9px!important;line-height:1.4!important;
  padding:2px 7px!important;border-radius:999px!important;
  background:#10121bd9!important;color:#fff!important;
  pointer-events:none!important;z-index:7!important}
 html body.cy-pano.dg-pano #panoStage[data-modus="kaart"]
  #panoViewWrap .mapillary-attribution-container{
  position:absolute!important;left:0!important;right:0!important;
  bottom:0!important;top:auto!important;
  max-width:100%!important;white-space:normal!important;
  text-align:right!important;font-size:7px!important;
  line-height:1.3!important;padding:1px 4px!important;
  border-radius:0!important;background:#10121bd9!important;
  color:#fff!important;pointer-events:none!important;
  z-index:7!important}`;
 document.head.appendChild(css);

 let laatsteStage=null,laatsteModus=null,laatsteMaat="",
  meetKlok=null,bezig=false;

 // Leaflet/panorama opnieuw laten meten. De kaartinstantie
 // zit in pano's closure; panoResize luistert op window-
 // resize (en visualViewport-resize) en doet invalidateSize
 // + viewer/mly.resize met 180ms debounce. Twee events:
 // direct na de maatwijziging en na de .38s modus-transitie.
 const invalideer=()=>{
  [30,460].forEach(ms=>setTimeout(()=>{
   try{window.dispatchEvent(new Event("resize"))}catch(e){}
  },ms));
 };

 // Exact gemeten zichtbare viewport. visualViewport is de
 // basis (Safari/Opera-balken, notch, toetsenbord), maar
 // op iPhone Safari kan de onderbalk over de layout
 // viewport schuiven zonder vv-resize: vv.height blijft
 // dan te groot en alles onderin verdwijnt onder de balk
 // (Frank, bundel di). Daarom begrenzen met een 100dvh-
 // probe (dvh volgt de Safari-balk wel; in Opera, waar
 // viewport-units de balk meetellen, is dvh juist groter
 // en wint de kleinere vv-maat), innerHeight en
 // clientHeight. Kleinste maat wint altijd: liever een
 // paar px donkere stage-rand dan knoppen onder de balk.
 // --app-* wordt meegesynct zodat de shell dezelfde maat heeft.
 let dvhProbe=null;
 const probeMaat=()=>{
  try{
   if(!dvhProbe){
    dvhProbe=document.createElement("div");
    dvhProbe.setAttribute?.("aria-hidden","true");
    dvhProbe.style.cssText="position:fixed;left:0;top:0;"
     +"width:100dvw;height:100dvh;visibility:hidden;"
     +"pointer-events:none;z-index:-1";
    (document.body||document.documentElement)
     ?.appendChild?.(dvhProbe);
   }
   return {b:dvhProbe.offsetWidth||0,h:dvhProbe.offsetHeight||0};
  }catch(e){return {b:0,h:0}}
 };
 const meet=()=>{
  try{
   const vv=window.visualViewport;
   const probe=probeMaat();
   const capsB=[vv?vv.width:0,window.innerWidth||0,
    document.documentElement?.clientWidth||0,probe.b]
    .filter(v=>v>0);
   const capsH=[vv?vv.height:0,window.innerHeight||0,
    document.documentElement?.clientHeight||0,probe.h]
    .filter(v=>v>0);
   const breedte=Math.round(Math.min(...capsB));
   const hoogte=Math.round(Math.min(...capsH));
   const links=Math.round(vv?(vv.offsetLeft||0):0);
   const top=Math.round(vv?(vv.offsetTop||0):0);
   if(!(breedte>0&&hoogte>0))return;
   const maat=links+"|"+top+"|"+breedte+"|"+hoogte;
   if(maat===laatsteMaat)return;
   const eerste=!laatsteMaat;
   laatsteMaat=maat;
   const wortel=document.documentElement.style;
   wortel.setProperty("--dg-links",links+"px");
   wortel.setProperty("--dg-top",top+"px");
   wortel.setProperty("--dg-breedte",breedte+"px");
   wortel.setProperty("--dg-hoogte",hoogte+"px");
   wortel.setProperty("--app-links",links+"px");
   wortel.setProperty("--app-top",top+"px");
   wortel.setProperty("--app-breedte",breedte+"px");
   wortel.setProperty("--app-hoogte",hoogte+"px");
   if(!eerste&&document.getElementById("panoStage")){
    // Container snapt naar de nieuwe maat (geen .38s
    // animatie met stale Leaflet-maat = grijze vlakken),
    // daarna opnieuw meten.
    document.body.classList.add("dg-meet");
    clearTimeout(meetKlok);
    meetKlok=setTimeout(()=>{
     document.body.classList.remove("dg-meet");
    },500);
    invalideer();
   }
  }catch(e){}
 };
 meet();
 try{
  window.visualViewport?.addEventListener?.("resize",meet);
  window.visualViewport?.addEventListener?.("scroll",meet);
  window.addEventListener?.("resize",meet);
  window.addEventListener?.("orientationchange",()=>{
   setTimeout(meet,60);setTimeout(meet,300);
  });
  window.addEventListener?.("pageshow",()=>{meet();invalideer()});
  // Safari-balk verschijnt/verdwijnt vaak na een tik,
  // zonder vv-resize: hermeten op touchend/click en
  // periodiek zolang de stage er is. meet() doet niets
  // als de maat gelijk blijft, dus dit is goedkoop en
  // veroorzaakt geen resize-storm.
  window.addEventListener?.("touchend",meet,{passive:true});
  window.addEventListener?.("click",meet);
  document.addEventListener?.("visibilitychange",meet);
  setInterval(()=>{
   if(document.getElementById("panoStage"))meet();
  },300);
 }catch(e){}

 const schoon=()=>{
  if(bezig)return;bezig=true;
  // DJ-fix (Frank-screenshots onthulling, Android): bezig
  // MOET in finally resetten. De vroege return bij !aan
  // (app start in de lobby, nog geen stage) sloeg de reset
  // over, waardoor DG voorgoed dood was: dg-pano kwam er
  // nooit, dus ? bleef zichtbaar, pill kapte af, Leaflet-
  // attributie rechts afgekapt — exact de screenshots,
  // ondanks dat deze laag dat allemaal al "fixte". Tests
  // startten mét stage en misten de lobby->spel-route.
  try{
   const stage=document.getElementById("panoStage");
   const aan=!!stage;
   if(document.body.classList.contains("dg-pano")!==aan)
    document.body.classList.toggle("dg-pano",aan);
   if(document.body.classList.contains("cy-pano")!==aan)
    document.body.classList.toggle("cy-pano",aan);
   if(!aan){
    laatsteStage=null;laatsteModus=null;
    document.body.classList.remove("dg-onthuld","dg-meet");
    return;
   }
   meet();
   // 1. ? echt uit de DOM (CSS dekt het flits-frame).
   document.getElementById("rjHelp")?.remove();
   document.querySelectorAll?.(".rj-help")
    .forEach(el=>el.remove());
   const box=document.getElementById("gameContent");
   // 2. Pill: volledige modus + ronde + score. DD herschrijft
   // de eyebrow zonder moduslabel; vergelijk de echte tekst
   // (niet alleen een signatuur) en herstel direct. Onze
   // eigen edit triggert DD niet (alleen tekst/strong-nodes,
   // geen DD-relevante addedNodes), dus geen ping-pong.
   const kop=box?.querySelector(".es-spelkop");
   let g=null,me=null;
   try{
    g=(typeof state!=="undefined")?state?.game:null;
    me=(typeof state!=="undefined")
     ?(state?.players||[]).find(p=>p.id===playerId):null;
   }catch(e){}
   if(kop&&g?.id==="pano"){
    const label={nl:"🇳🇱 Nederland",europa:"🇪🇺 Europa",
     wereld:"🌍 Wereld"}[g.modus]||"🌍 Waar ben ik?";
    const wens=label+" · Ronde "+(g.round+1)+"/"+(g.total||5);
    let eb=kop.querySelector(".eyebrow");
    if(!eb){
     eb=document.createElement("div");eb.className="eyebrow";
     kop.prepend(eb);
    }
    if(eb.textContent!==wens)eb.textContent=wens;
    let eenheid="punten";
    try{
     if(typeof pointUnit==="function")eenheid=pointUnit();
    }catch(e){}
    const sig=(me?.score||0)+"|"+eenheid;
    let ls=kop.querySelector(".live-score");
    if(!ls){
     ls=document.createElement("div");ls.className="live-score";
     kop.appendChild(ls);
    }
    if(ls.dataset.dgScore!==sig){
     ls.dataset.dgScore=sig;
     ls.textContent="Score ";
     const sterk=document.createElement("strong");
     sterk.textContent=String(me?.score||0);
     ls.appendChild(sterk);
     if(eenheid)
      ls.appendChild(document.createTextNode(" "+eenheid));
    }
   }
   // Onthulling: credit in de sheet (zoals DD), clock weg,
   // kaart opnieuw meten op de volle stage.
   const resultaten=document.getElementById("panoResults");
   const credit=document.getElementById("panoCredit");
   const onthuld=!!(resultaten&&resultaten.childNodes.length);
   if(onthuld&&credit&&credit.textContent.trim()
    &&credit.parentElement!==resultaten)
    resultaten.appendChild(credit);
   const wasOnthuld=document.body.classList.contains("dg-onthuld");
   if(wasOnthuld!==onthuld){
    document.body.classList.toggle("dg-onthuld",onthuld);
    if(onthuld)invalideer();
   }
   const modus=stage.dataset?.modus||null;
   if(stage!==laatsteStage||modus!==laatsteModus){
    laatsteStage=stage;laatsteModus=modus;
    invalideer();
   }
  }catch(e){}finally{bezig=false}
 };

 // Alleen relevante mutaties: stage/modus/kop/resultaten/
 // acties/?-knop. Kloktekst (500ms) en kaarttegels niet.
 const relevant=muts=>{
  if(document.getElementById("panoStage")!==laatsteStage)
   return true;
  for(const m of muts){
   if(m.type==="attributes"&&m.attributeName==="data-modus")
    return true;
   let doel=m.target;
   if(doel&&doel.nodeType===3)doel=doel.parentElement;
   for(let n=doel;n;n=n.parentElement){
    if(n.id==="panoClock")break;
    if(n.id==="gameContent"&&doel===n)return true;
    if(n.id==="panoResults"||n.id==="panoActions")return true;
    if(n.classList?.contains("es-spelkop"))return true;
    if(n.id==="panoStage")break;
   }
   for(const n of m.addedNodes||[]){
    if(!n||n.nodeType!==1)continue;
    if(n.id==="rjHelp"||n.id==="panoStage")return true;
    if(n.classList?.contains("rj-help"))return true;
    if(n.querySelector?.("#rjHelp,.rj-help,.es-spelkop,#panoStage"))
     return true;
   }
  }
  return false;
 };
 try{
  new MutationObserver(muts=>{if(relevant(muts))schoon()})
   .observe(document.body,{childList:true,subtree:true,
    characterData:true,attributes:true,
    attributeFilter:["data-modus"]});
 }catch(e){}
 schoon();
}
const RONDE_DG_JS="("+rondeDgClient.toString()+")();";
