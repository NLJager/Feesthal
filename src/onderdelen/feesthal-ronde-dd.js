// ============================================================
// RONDE DD — Waar ben ik? echt beeldvullend (audit 02-01).
// CY liet nog ~184px liggen: codeBar (~52px) bleef staan,
// main/card/gameContent-paddings en de 86px lobby-strip
// (CU) snoepten de stage in, ronde was onzichtbaar onder
// 480px (eyebrow display:none), score-pill was stale/dubbel
// (kop + codeBar-pin-teller + vbStrip), en vbStrip/bbBlok/
// apNu/axGeoTip/pano-bediening waren alleen verborgen en
// werden steeds herschapen. Status/credit/Leaflet-zoom/
// attribution/toasts overlapten elkaar en de timer-pill
// werd overlapt door de ronde/score-balk.
// Spec (Frank): 360 haast hele scherm, alleen timer
// linksboven, ronde+score één verversende pill rechtsboven,
// thumbnail 23%x62 rechtsonder (tik = wissel, bestaande
// pointerdown in pano), Bevestig linksonder. Geen tips/
// hint/onthul/kaartknop/pins/balken/Henk/toasts tijdens pano.
// ============================================================

// ---------- Server: hint/landfase/onthul/skip bestaan niet ----------
// Exacte types in de code: panoHint (pano + BB-token),
// panoLandFase (BB), panoReveal (pano, was host-only),
// skipRound (verbeter, host-control voor álle spellen —
// alleen in pano weigeren, Mr White/Teken houden hun fase-
// overslaan). Voor iedereen, ook de host/partyleader;
// alleen endGame blijft de host-uitweg (CY bewaakt dat).
// DD wordt ná DC geïntegreerd, dus deze wrapper zit buitenop
// en weigert vóór BB/verbeter/pano iets kunnen doen.
const ddBaseHandle=FeesthalRoom.prototype.handle;
const DD_VERBODEN=new Set(["panoHint","panoLandFase","panoReveal"]);
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 if(p&&DD_VERBODEN.has(p.type))return;
 if(p?.type==="skipRound"){
  await this.ready;
  if(this.data?.game?.id==="pano")return;
 }
 return ddBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: /ronde-dd.js ----------
function rondeDdClient(){
 const css=document.createElement("style");css.id="ddCss";
 // Specificiteit moet winnen van alle eerdere lagen:
 // overal html body.cy-pano + !important. cy-pano staat
 // alleen aan zolang #panoStage bestaat (observer hieronder),
 // dus codeBar/balken verdwijnen alleen tijdens pano.
 css.textContent=`
 /* Balken en lobby-rommel weg, alleen tijdens pano.
    codeBar weg = ook de pin-teller (cbTop "x/y klaar") weg. */
 html body.cy-pano #codeBar,html body.cy-pano #reactBar,
 html body.cy-pano .tabs,html body.cy-pano header.brand,
 html body.cy-pano #setup,html body.cy-pano #lobby>.card.hero,
 html body.cy-pano .panel,html body.cy-pano #roomCodeFooter,
 html body.cy-pano .ru-switch,html body.cy-pano #pauzeKnop,
 html body.cy-pano #gameView .topbar{display:none!important}
 /* Paddings/marges/gaps in de hele keten op 0: geen
    main/card/gameContent-insnoering, geen 86px dode strip
    (CU padding-bottom op #lobby), geen DC-clip-path. */
 html body.cy-pano main{padding:0!important;margin:0!important;
  gap:0!important;max-width:none!important;width:100%!important;
  height:100%!important}
 html body.cy-pano #lobby{padding:0!important;margin:0!important;
  gap:0!important;clip-path:none!important;flex:1 1 auto!important;
  min-height:0!important;height:auto!important;overflow:hidden!important}
 html body.cy-pano #gameView{padding:0!important;margin:0!important;
  gap:0!important;flex:1 1 auto!important;min-height:0!important}
 html body.cy-pano #gameView>.card{padding:0!important;margin:0!important;
  gap:0!important;border:none!important;border-radius:0!important;
  background:none!important;box-shadow:none!important;
  flex:1 1 auto!important;min-height:0!important;display:flex!important;
  flex-direction:column!important;overflow:hidden!important}
 html body.cy-pano #gameContent{position:relative!important;
  flex:1 1 auto!important;min-height:0!important;padding:0!important;
  margin:0!important;gap:0!important;overflow:hidden!important}
 /* Stage = hele scherm, overlays zweven eroverheen */
 html body.cy-pano #gameContent>#panoStage{position:absolute!important;
  inset:0!important;margin:0!important;padding:0!important;
  width:auto!important;height:auto!important;flex:none!important;
  z-index:1!important}
 html body.cy-pano .pano-vak{border:none!important;
  border-radius:0!important;margin:0!important}
 html body.cy-pano #panoStage[data-modus="pano"] #panoViewWrap,
 html body.cy-pano #panoStage[data-modus="kaart"] #panoMapWrap{
  top:0!important;left:0!important;width:100%!important;
  height:100%!important;z-index:1!important}
 /* Thumbnail 23%x62 rechtsonder, tik wisselt (pano-pointerdown) */
 html body.cy-pano #panoStage[data-modus="pano"] #panoMapWrap,
 html body.cy-pano #panoStage[data-modus="kaart"] #panoViewWrap{
  top:calc(100% - 74px - env(safe-area-inset-bottom,0px))!important;
  left:calc(100% - 23% - 10px)!important;
  width:23%!important;height:62px!important;z-index:6!important;
  border:2px solid #ffffffaa!important;border-radius:12px!important;
  cursor:pointer!important}
 /* Timer vast linksboven; pill rechtsboven. Breedtebudget
    garandeert geen overlap: timer <=34% vanaf links 10px,
    pill <=66%-28px vanaf rechts 10px => altijd >=8px gat. */
 html body.cy-pano #panoClock{position:absolute!important;
  top:calc(8px + env(safe-area-inset-top,0px))!important;
  left:10px!important;right:auto!important;z-index:20!important;
  margin:0!important;padding:6px 11px!important;max-width:34%!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important;font-weight:900!important;
  font-size:15px!important;line-height:1.25!important;
  background:#10121bd9!important;color:#fff!important;
  border:1px solid #ffffff55!important;border-radius:999px!important;
  pointer-events:none!important}
 html body.cy-pano .es-spelkop{position:absolute!important;
  top:calc(8px + env(safe-area-inset-top,0px))!important;
  right:10px!important;left:auto!important;z-index:20!important;
  display:flex!important;align-items:center!important;gap:7px!important;
  max-width:calc(66% - 28px)!important;margin:0!important;
  padding:5px 11px!important;background:#10121bd9!important;
  color:#fff!important;border:1px solid #ffffff55!important;
  border-radius:999px!important;pointer-events:none!important}
 /* Ronde blijft zichtbaar, ook onder 480px (CY verborg hem) */
 html body.cy-pano .es-spelkop .eyebrow{display:block!important;
  flex:1 1 auto!important;min-width:0!important;margin:0!important;
  color:#fff!important;font-size:12px!important;font-weight:800!important;
  letter-spacing:.2px!important;text-transform:none!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important}
 html body.cy-pano .es-spelkop .live-score{flex:none!important;
  margin:0!important;padding:0!important;background:none!important;
  color:#fff!important;font-size:12px!important;
  white-space:nowrap!important}
 html body.cy-pano .es-spelkop .live-score strong{font-size:14px!important}
 @media (max-width:480px){
  html body.cy-pano .es-spelkop .eyebrow{display:block!important;
   font-size:11.5px!important}
  html body.cy-pano #panoClock{font-size:13px!important;
   padding:5px 9px!important}}
 /* Bevestig linksonder; max-breedte houdt thumbnail vrij
    (thumbnail begint op 77%-10px, acties eindigen <=77%-18px) */
 html body.cy-pano #panoActions{position:absolute!important;
  left:10px!important;
  bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;
  z-index:20!important;margin:0!important;padding:0!important;
  display:flex!important;gap:6px!important;
  max-width:calc(77% - 28px)!important}
 html body.cy-pano #panoActions:empty{display:none!important}
 html body.cy-pano #panoActions button{min-height:52px!important;
  padding:10px 18px!important;border-radius:999px!important;
  font-weight:900!important;flex:1 1 auto!important;min-width:0!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important;box-shadow:0 10px 28px #000a!important}
 html body.cy-pano #panoActions .hint{margin:0!important;
  padding:8px 12px!important;background:#10121bd9!important;
  color:#fff!important;border-radius:999px!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important}
 /* Status ("vast") boven Bevestig, smal genoeg om de
    attribution rechts niet te raken */
 html body.cy-pano #panoStatus{position:absolute!important;
  left:10px!important;
  bottom:calc(72px + env(safe-area-inset-bottom,0px))!important;
  z-index:19!important;margin:0!important;
  max-width:min(45%,calc(77% - 28px))!important;
  padding:6px 10px!important;background:#10121bd9!important;
  color:#fff!important;border-radius:12px!important;
  font-size:12.5px!important;line-height:1.3!important;
  pointer-events:none!important}
 html body.cy-pano #panoStatus:empty{display:none!important}
 /* Onthulling: resultaten-sheet boven attribution+thumbnail,
    credit verhuist erin (JS), timer-sentence weg */
 html body.cy-pano #panoResults:not(:empty){position:absolute!important;
  left:8px!important;right:8px!important;
  bottom:calc(106px + env(safe-area-inset-bottom,0px))!important;
  z-index:18!important;max-height:32%!important;overflow-y:auto!important;
  margin:0!important;padding:8px!important;background:#10121bd9!important;
  border-radius:16px!important;color:#fff!important}
 html body.cy-pano #gameContent>#panoCredit{display:none!important}
 html body.cy-pano #panoResults #panoCredit{position:static!important;
  display:block!important;margin:6px 2px 2px!important;color:#fff!important;
  font-size:11px!important;text-align:center!important}
 html body.cy-pano #gameContent:has(>#panoResults:not(:empty)) #panoClock{
  display:none!important}
 /* Dubbele controls en toasts/Henk: CSS-vangnet, de observer
    haalt ze echt uit de DOM zodra ze (her)verschijnen */
 html body.cy-pano #vbStrip,html body.cy-pano #bbBlok,
 html body.cy-pano #apNu,html body.cy-pano #axGeoTip,
 html body.cy-pano .ap-nu,html body.cy-pano .pano-bediening,
 html body.cy-pano .pano-wissel,html body.cy-pano .pano-hint,
 html body.cy-pano #panoHint,html body.cy-pano .bi-banner,
 html body.cy-pano .bj-banner,html body.cy-pano .bi-balk,
 html body.cy-pano .bj-balk,html body.cy-pano #acToast,
 html body.cy-pano #rbToast,html body.cy-pano #selToast,
 html body.cy-pano .meer-toast,html body.cy-pano #auHenk,
 html body.cy-pano #auScorePop{display:none!important}
 /* Zoomknoppen zijn dubbel met pinch; attribution blijft
    (OSM/Mapillary), maar boven de thumbnail i.p.v. eronder */
 html body.cy-pano #panoStage .leaflet-control-zoom,
 html body.cy-pano #panoStage .pnlm-controls{display:none!important}
 html body.cy-pano #panoStage[data-modus="kaart"] #panoMapWrap .leaflet-control-attribution{
  position:absolute!important;right:10px!important;
  bottom:calc(82px + env(safe-area-inset-bottom,0px))!important;
  left:auto!important;top:auto!important;margin:0!important;
  max-width:60%!important;font-size:9px!important;
  pointer-events:none!important}
 html body.cy-pano #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-attribution{
  margin:0 2px 2px 0!important;font-size:7px!important;
  pointer-events:none!important}
 html body.cy-pano #panoStage[data-modus="pano"] #panoViewWrap .mapillary-attribution-container{
  right:10px!important;
  bottom:calc(82px + env(safe-area-inset-bottom,0px))!important;
  left:auto!important;top:auto!important;max-width:52%!important;
  pointer-events:none!important}
 html body.cy-pano #panoStage[data-modus="kaart"] #panoViewWrap .mapillary-attribution-container{
  right:2px!important;bottom:2px!important;left:auto!important;
  top:auto!important;font-size:8px!important;pointer-events:none!important}`;
 document.head.appendChild(css);

 const WEG_IDS=["vbStrip","bbBlok","apNu","axGeoTip","panoHint"];
 const WEG_SEL="#vbStrip,#apNu,#axGeoTip,.ap-nu,.pano-bediening,"
  +".pano-wissel,.pano-hint,#panoHint,.bi-banner,.bj-banner,"
  +".bi-balk,.bj-balk,.meer-toast";
 let bezig=false,laatsteStage=null;

 const schoon=()=>{
  if(bezig)return;bezig=true;
  // DJ-fix (Frank-screenshots onthulling, Android): bezig
  // MOET in finally resetten. De vroege return bij !aan
  // (app start in de lobby, nog geen stage) sloeg de reset
  // over, waardoor DD voorgoed dood was: pill bleef de
  // originele "Wereld · Ronde…" met ellipsis-afkap en de
  // attributie bleef op de DD-plek rechts afgekapt. Tests
  // startten mét stage en misten de lobby->spel-route.
  try{
   const stage=document.getElementById("panoStage");
   const aan=!!stage;
   if(document.body.classList.contains("cy-pano")!==aan)
    document.body.classList.toggle("cy-pano",aan);
   if(!aan){laatsteStage=null;return}
   const box=document.getElementById("gameContent");
   // Echt uit de DOM, niet alleen verborgen. apNu/axGeoTip
   // worden één keer gemaakt (closure wijst daarna naar een
   // losgekoppelde node), vbStrip komt per render terug en
   // wordt per render direct weer verwijderd.
   for(const id of ["vbStrip","apNu","axGeoTip"])
    document.getElementById(id)?.remove();
   // bbBlok: inhoud (landfase/kijkroutine) eruit, lege
   // tombstone met dataset.sleutel laten staan. BB checkt
   // die sleutel en herschept anders elke 800ms een nieuw
   // blok; zo blijft het weg tot de sleutel echt wijzigt,
   // en dan leegt de observer het nieuwe blok direct weer.
   const bb=document.getElementById("bbBlok");
   if(bb&&bb.childNodes.length){
    bb.textContent="";bb.setAttribute("aria-hidden","true");
    bb.style.display="none";
   }
   box?.querySelectorAll(WEG_SEL).forEach(el=>el.remove());
   document.querySelectorAll(".meer-toast").forEach(el=>el.remove());
   // Toasts/Henk uit (CSS verbergt ze al tijdens pano)
   document.getElementById("acToast")?.classList?.remove("zichtbaar");
   document.getElementById("rbToast")?.classList?.remove("rb-aan");
   document.getElementById("selToast")?.classList
    ?.remove("sel-toast-zichtbaar");
   document.getElementById("auHenk")?.classList?.remove("au-aan");
   document.getElementById("auScorePop")?.classList?.remove("au-aan");
   if(box){
    // Eén kop, één score: extra koppen/scores zijn dubbel
    const koppen=[...box.querySelectorAll(".es-spelkop")];
    koppen.slice(1).forEach(el=>el.remove());
    const kop=koppen[0];
    if(kop){
     box.querySelectorAll(".live-score").forEach(el=>{
      if(!kop.contains(el))el.remove();
     });
     // Pill verversen uit de echte state: kop wordt maar
     // één keer per ronde gebouwd, score was dus stale na
     // onthulling. Signatuur voorkomt observer-lussen.
     let g=null,me=null;
     try{
      g=(typeof state!=="undefined")?state?.game:null;
      me=(typeof state!=="undefined")
       ?(state?.players||[]).find(p=>p.id===playerId):null;
     }catch(e){}
     if(g?.id==="pano"){
      const vlag={nl:"🇳🇱",europa:"🇪🇺",wereld:"🌍"}[g.modus]||"🌍";
      let eenheid="punten";
      try{
       if(typeof pointUnit==="function")eenheid=pointUnit();
      }catch(e){}
      const sig=vlag+"|"+(g.round+1)+"/"+(g.total||5)
       +"|"+(me?.score||0)+"|"+eenheid;
      if(kop.dataset.ddPill!==sig){
       kop.dataset.ddPill=sig;
       let eb=kop.querySelector(".eyebrow");
       if(!eb){
        eb=document.createElement("div");eb.className="eyebrow";
        kop.prepend(eb);
       }
       eb.textContent=vlag+" Ronde "+(g.round+1)+" / "+(g.total||5);
       let ls=kop.querySelector(".live-score");
       if(!ls){
        ls=document.createElement("div");ls.className="live-score";
        kop.appendChild(ls);
       }
       ls.textContent="Score ";
       const sterk=document.createElement("strong");
       sterk.textContent=String(me?.score||0);
       ls.appendChild(sterk);
       ls.appendChild(document.createTextNode(" "+eenheid));
      }
     }
    }
    // Credit in de resultaten-sheet: geen overlap met
    // thumbnail/acties/attribution onderin.
    const resultaten=document.getElementById("panoResults");
    const credit=document.getElementById("panoCredit");
    if(resultaten&&credit&&resultaten.childNodes.length
     &&credit.textContent.trim()
     &&credit.parentElement!==resultaten)
     resultaten.appendChild(credit);
   }
   if(stage!==laatsteStage){
    laatsteStage=stage;
    // Kaart/panorama opnieuw meten op de volle stage
    [80,350,900].forEach(ms=>setTimeout(()=>{
     try{window.dispatchEvent(new Event("resize"))}catch(e){}
    },ms));
   }
  }catch(e){}finally{bezig=false}
 };

 // Direct in de observer-callback (microtask, vóór paint),
 // geen 40ms-debounce zoals CY: herschapen controls zijn
 // weg voordat ze een frame kunnen flitsen. Alleen relevante
 // mutaties (stagewissel, weg-controls, kop, resultaten)
 // triggeren; kaarttegels/kloktekst niet.
 const relevant=muts=>{
  if(document.getElementById("panoStage")!==laatsteStage)return true;
  for(const m of muts){
   const doel=m.target?.id;
   if(doel==="gameContent"||doel==="panoResults"
    ||doel==="panoActions")return true;
   for(const n of m.addedNodes||[]){
    if(!n||n.nodeType!==1)continue;
    if(n.id&&WEG_IDS.includes(n.id))return true;
    if(n.matches?.(WEG_SEL+",.es-spelkop,.live-score,#panoCredit"))
     return true;
    if(n.querySelector?.(WEG_SEL+",.es-spelkop"))return true;
   }
  }
  return false;
 };
 try{
  new MutationObserver(muts=>{if(relevant(muts))schoon()})
   .observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 schoon();
}
const RONDE_DD_JS="("+rondeDdClient.toString()+")();";
