// ============================================================
// RONDE DO — resultatenscherm/podium pixel-perfect karig
// (screenshot Frank 02-01). Alleen clientlaag, alleen podium.
// Registratie: bouw.mjs + APP_LAGEN na dl, vóór dp
// (volgorde dl,do,dp), route /ronde-do.js. Niet zelf
// bouwen/pushen/version (worker B).
//
// Screenshot-klachten en oorzaak:
// 1. Ranglijst/knoppen overlap + sticky knoppen: DH liet
//    #gameContent als geheel scrollen met de CTA sticky
//    onderin (met verloop eroverheen) en een scroll-hint
//    sticky daarboven. Rijen schoven dus onder de knoppen
//    door. Fix: #gameContent scrollt NIET meer; het is een
//    vaste flex-kolom (podiumkop vast, ranglijst-pane
//    flex:1 met min-height:0, CTA als laatste rij in de
//    kolom, position:static). Alleen de ranglijst zelf
//    (.sel-rang-lijst) scrollt, dus er kan niets onder
//    de knoppen schuiven en sticky is nergens nodig.
// 2. "Deel kampioen" afgekapt: CTA was een flex-rij waarin
//    3 knoppen (verder/rematch/deel) elk flex:1 kregen;
//    op 360px bleef ~110px per knop over. Fix: CTA is een
//    2-koloms grid, hoofdacties naast elkaar, Deel
//    kampioen altijd volle breedte op de tweede rij,
//    tekst mag wrappen (nooit ellipsis/afkapping).
// 3. Scrollbar rommelig: DH-balk op de hele container +
//    track-vlak + hint-pill + selectie-scrollbar-gutter.
//    Fix: één dun balkje (6px, transparante track) op
//    alleen de ranglijst, gutter stable zodat rijen niet
//    verspringen, hint-pill uit beeld (CSS, niet uit de
//    DOM: DH herschept hem in zijn observer, verwijderen
//    zou een observer-lus geven). De scrollbar-GOOT op
//    #gameContent is van DQ (centrisch balkje, -2px);
//    deze laag raakt #gameContent-scrollbar/padding-right
//    bewust niet aan, dus geen conflict met DQ. Omdat
//    #gameContent hier niet meer scrollt wordt die goot
//    inert; het zichtbare balkje is dat van de ranglijst.
// 4. Dubbele Frank-rij: badges (#allesBadges) en avond-
//    titels (#avondPodium .players) herhaalden dezelfde
//    spelers als extra rijen onder de ranglijst. Fix:
//    badge/titel wordt als klein label ín de bestaande
//    ranglijst-rij gevouwen en de dubbele rij gaat echt
//    uit de DOM. Alleen als er geen ranglijst-rij voor
//    iemand is blijft zijn rij staan (geen infoverlies).
//    Plus vangnetten: dubbele #selRanglijst/#plDeel/CTA
//    en exact dubbele opeenvolgende ranglijst-rijen
//    (zelfde nr+naam+score) worden opgeruimd.
// 5. Nr.1 hoogst blijft van DH (stap 84 > 60 > 44 op
//    echte rang); deze laag maakt de kop alleen kariger
//    (geen confetti/klassement-zin, compacte marges) en
//    bij lage schermen kleiner in dezelfde verhouding,
//    zodat kop + minstens één ranglijst-rij + knoppen
//    altijd tegelijk passen zonder overlap/afkapping.
// Stemmen-blok raakt deze laag niet aan: dat verwijdert
// DQ (rematch blijft als host-keuze in de CTA-grid).
// ============================================================
function rondeDoClient(){
 if(window.__fhDo)return;window.__fhDo=true;
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}
  catch(e){return[]}};
 const css=document.createElement("style");css.id="doCss";
 css.textContent=`
 /* --- Container: vaste kolom, scrollt zelf nooit --- */
 html body.do-podium #gameContent{
  display:flex!important;flex-direction:column!important;
  gap:8px!important;box-sizing:border-box!important;
  flex:1 1 auto!important;min-height:0!important;
  max-height:min(100%,calc(var(--app-hoogte,100svh)
   - var(--dh-top,0px)))!important;
  overflow:hidden!important;overscroll-behavior:contain!important;
  scrollbar-gutter:auto!important;scroll-padding-bottom:0!important;
  padding-top:0!important;padding-left:0!important;
  padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))!important}
 /* DH scroll-hint: overbodig (balkje zegt genoeg), alleen
    verbergen; verwijderen geeft een DH-observer-lus */
 html body.do-podium .dh-scroll-hint{display:none!important}
 /* --- Podiumkop: vast, karig, nr.1 hoogst (DH-stappen) --- */
 html body.do-podium #gameContent>.game-stage{
  flex:0 0 auto!important;margin:0!important;
  padding:10px 12px 8px!important;overflow:hidden!important}
 html body.do-podium #gameContent>.game-stage .confetti,
 html body.do-podium #gameContent>.game-stage>p{
  display:none!important}
 html body.do-podium #gameContent>.game-stage .eyebrow{
  margin:0!important;line-height:1.3!important}
 html body.do-podium #gameContent>.game-stage h2{
  margin:2px 0 0!important;font-size:22px!important;
  line-height:1.2!important}
 html body.do-podium .podium{
  margin:6px auto 0!important;gap:8px!important}
 html body.do-podium .podium-col{min-width:0!important}
 html body.do-podium .podium-name,
 html body.do-podium .podium-points{
  max-width:100%!important}
 /* --- Pane + ranglijst: alleen de lijst scrollt --- */
 html body.do-podium .es-pod-pane{
  flex:1 1 auto!important;min-height:0!important;
  overflow:hidden!important}
 html body.do-podium .es-pod-pane.es-aan{
  display:flex!important;flex-direction:column!important}
 html body.do-podium .es-pod-pane:not(.es-aan){
  display:none!important}
 html body.do-podium .es-segment,
 html body.do-podium #esPodiumSegment{flex:0 0 auto!important}
 html body.do-podium .sel-ranglijst{
  flex:1 1 auto!important;min-height:0!important;
  display:flex!important;flex-direction:column!important;
  margin:0!important}
 html body.do-podium .sel-ranglijst h3{
  flex:0 0 auto!important;margin:0 0 6px!important;
  font-size:15px!important;line-height:1.3!important}
 html body.do-podium .sel-rang-lijst{
  flex:1 1 auto!important;min-height:52px!important;
  max-height:none!important;overflow-y:auto!important;
  overflow-x:hidden!important;overscroll-behavior:contain!important;
  -webkit-overflow-scrolling:touch;
  display:grid!important;grid-template-columns:1fr!important;
  gap:6px!important;align-content:start!important;
  margin:0!important;padding:2px!important;
  scrollbar-width:thin!important;scrollbar-gutter:stable;
  scrollbar-color:rgba(255,255,255,.45) transparent}
 html body.do-podium .sel-rang-lijst::-webkit-scrollbar{
  width:6px}
 html body.do-podium .sel-rang-lijst::-webkit-scrollbar-track{
  background:transparent}
 html body.do-podium .sel-rang-lijst::-webkit-scrollbar-thumb{
  background:rgba(255,255,255,.45);border-radius:999px;
  min-height:44px}
 /* --- Rijen: één rij per speler, badge erin gevouwen --- */
 html body.do-podium .sel-rang-rij{
  position:static!important;transform:none!important;
  display:flex!important;align-items:center!important;
  gap:8px!important;width:100%!important;margin:0!important;
  min-height:46px!important;box-sizing:border-box!important;
  padding:6px 10px!important}
 html body.do-podium .sel-rang-nr{
  flex:none!important;min-width:30px!important;
  text-align:center!important;font-size:16px!important}
 html body.do-podium .sel-rang-avatar{
  flex:none!important;width:32px!important;height:32px!important}
 html body.do-podium .sel-rang-avatar .portrait,
 html body.do-podium .sel-rang-avatar svg{
  width:32px!important;height:32px!important}
 html body.do-podium .sel-rang-rij .player-name{
  flex:1 1 auto!important;min-width:0!important;
  overflow:hidden!important;text-overflow:ellipsis!important;
  white-space:nowrap!important}
 html body.do-podium .do-badge{
  flex:0 1 auto!important;min-width:0!important;max-width:38%!important;
  margin-left:auto!important;text-align:right!important;
  font-size:11.5px!important;line-height:1.25!important;
  font-weight:700;opacity:.85;overflow-wrap:anywhere}
 html body.do-podium .sel-rang-rij .score{
  flex:none!important;margin-left:0!important;
  white-space:nowrap!important}
 html body.do-podium .sel-rang-rij .ra-weg{
  flex:none!important;white-space:nowrap!important}
 /* Avond-blok in de pane: vast, compact, geen eigen scroll;
    titels-rijen zijn door JS in de ranglijst gevouwen */
 html body.do-podium #avondPodium{
  flex:0 0 auto!important;margin:0!important}
 html body.do-podium #avondPodium .eyebrow,
 html body.do-podium #avondPodium .hint,
 html body.do-podium #avondPodium h3{
  margin:2px 0!important;line-height:1.3!important}
 html body.do-podium #avondPodium button{
  width:100%!important;margin:6px 0 0!important;
  min-height:52px!important;white-space:normal!important}
 /* Stemmen-blok (tot DQ het verwijdert): vast en compact,
    pane krimpt eerder dan dat knoppen overlappen */
 html body.do-podium #meerVote{flex:0 0 auto!important;margin:0!important}
 html body.do-podium .meer-grid button{
  min-height:44px!important;white-space:normal!important}
 /* --- Knoppen: laatste rij in de kolom, nooit sticky --- */
 html body.do-podium #esPodiumCta{
  position:static!important;bottom:auto!important;z-index:auto!important;
  flex:0 0 auto!important;margin:0!important;padding:0!important;
  background:none!important;
  display:grid!important;grid-template-columns:1fr 1fr!important;
  gap:8px!important}
 html body.do-podium #esPodiumCta:empty{display:none!important}
 html body.do-podium #esPodiumCta button{
  min-width:0!important;width:auto!important;margin:0!important;
  min-height:54px!important;padding:10px 8px!important;
  font-size:15px!important;line-height:1.2!important;
  white-space:normal!important;overflow:visible!important;
  text-overflow:clip!important;overflow-wrap:anywhere}
 html body.do-podium #esPodiumCta #continueGame,
 html body.do-podium #esPodiumCta #avondNext,
 html body.do-podium #esPodiumCta #avondKlaar{order:1!important}
 html body.do-podium #esPodiumCta #rematch,
 html body.do-podium #esPodiumCta #avondStop2{order:2!important}
 /* Deel kampioen: altijd volle breedte, nooit afgekapt */
 html body.do-podium #esPodiumCta #plDeel{
  order:3!important;grid-column:1/-1!important;
  min-height:48px!important}
 html body.do-podium #esPodiumCta .dq-wacht{
  order:0!important;grid-column:1/-1!important;
  margin:0!important;padding:2px 4px!important;
  text-align:center!important}
 /* Vangnet als eenscherm geen CTA maakte (geen rang/stem):
    knop in de kop of los in de container, ook niet sticky */
 html body.do-podium #gameContent>#continueGame,
 html body.do-podium .game-stage>#continueGame{
  position:static!important;bottom:auto!important;
  width:100%!important;margin:8px 0 0!important;
  min-height:52px!important;white-space:normal!important}
 /* --- Lage schermen: kop + knoppen kleiner, zelfde
    verhouding (nr.1 blijft hoogst), ranglijst houdt
    minstens één rij --- */
 @media (max-height:560px){
  html body.do-podium #gameContent{gap:6px!important}
  html body.do-podium #gameContent>.game-stage{
   padding:8px 10px 6px!important}
  html body.do-podium #gameContent>.game-stage .eyebrow{
   display:none!important}
  html body.do-podium #gameContent>.game-stage h2{
   font-size:18px!important}
  html body.do-podium .podium{margin-top:4px!important}
  html body.do-podium .podium .portrait,
  html body.do-podium .podium svg{
   width:32px!important;height:32px!important}
  html body.do-podium .podium-col[data-dh-rang="1"] .podium-step{
   height:56px!important}
  html body.do-podium .podium-col[data-dh-rang="2"] .podium-step{
   height:42px!important}
  html body.do-podium .podium-col[data-dh-rang="3"] .podium-step{
   height:32px!important}
  html body.do-podium #esPodiumCta button{
   min-height:48px!important}
  html body.do-podium #esPodiumCta #plDeel{
   min-height:44px!important}}`;
 document.head.appendChild(css);

 let bezig=false;
 const podiumAan=box=>{
  try{
   if(typeof state!=="undefined"&&state?.game?.id==="podium")
    return true;
  }catch(e){}
  return !!box?.querySelector?.(".podium");
 };
 // Naam vergelijken zonder "(jij)", vuur-badge of witruimte.
 const naamSleutel=tekst=>String(tekst||"")
  .replace(/\(jij\)/gi,"").replace(/🔥x\d+/g,"")
  .replace(/\s+/g," ").trim().toLowerCase();
 const rijNaam=rij=>naamSleutel(
  rij?.querySelector?.(".player-name")?.textContent);

 // Dubbele rijen (badges/titels) in de ranglijst vouwen.
 function vouwDubbeleRijen(box){
  const rangRijen=qsa(".sel-rang-lijst .sel-rang-rij",box);
  if(!rangRijen.length)return; // geen ranglijst: niets weggooien
  const perNaam=new Map();
  rangRijen.forEach(rij=>{
   const sleutel=rijNaam(rij);
   if(sleutel&&!perNaam.has(sleutel))perNaam.set(sleutel,rij);
  });
  const vouw=bronRijen=>{
   let over=0;
   bronRijen.forEach(rij=>{
    const doel=perNaam.get(rijNaam(rij));
    const meta=(rij.querySelector?.(".player-meta")
     ?.textContent||"").replace(/\s+/g," ").trim();
    if(!doel||!meta){over++;return}
    const bestaat=qsa(".do-badge",doel)
     .some(b=>(b.textContent||"").trim()===meta);
    if(!bestaat){
     const badge=document.createElement("span");
     badge.className="do-badge";badge.textContent=meta;
     const score=doel.querySelector?.(".score");
     if(score&&score.parentElement===doel
       &&typeof doel.insertBefore==="function")
      doel.insertBefore(badge,score);
     else doel.appendChild(badge);
    }
    rij.remove();
   });
   return over;
  };
  const badges=$("allesBadges");
  if(badges&&box.contains?.(badges)){
   if(!vouw(qsa(".players .player",badges)))badges.remove();
  }
  const avond=$("avondPodium");
  if(avond&&box.contains?.(avond)){
   qsa(".players",avond).forEach(lijst=>{
    if(!vouw(qsa(".player",lijst)))lijst.remove();
   });
  }
 }

 // Vangnetten tegen dubbele blokken/rijen/knoppen.
 function ruimDubbelOp(box){
  qsa("#selRanglijst",box).slice(1).forEach(n=>n.remove());
  qsa("#plDeel",box).slice(1).forEach(n=>n.remove());
  const ctas=qsa("#esPodiumCta",box);
  if(ctas.length>1){
   const eerste=ctas[0];
   ctas.slice(1).forEach(extra=>{
    [...(extra.children||[])].forEach(kind=>{
     if(kind.id&&eerste.querySelector?.("#"+kind.id))
      kind.remove();
     else eerste.appendChild(kind);
    });
    extra.remove();
   });
  }
  // Exact dubbele opeenvolgende rij (zelfde nr+naam+score):
  // legitieme naamgenoten hebben een ander nr en blijven.
  qsa(".sel-rang-lijst",box).forEach(lijst=>{
   let vorige=null;
   qsa(".sel-rang-rij",lijst).forEach(rij=>{
    const sleutel=[
     rij.querySelector?.(".sel-rang-nr")?.textContent,
     rijNaam(rij),
     rij.querySelector?.(".score")?.textContent,
    ].map(t=>String(t||"").replace(/\s+/g," ").trim()).join("|");
    if(sleutel&&sleutel===vorige)rij.remove();
    else vorige=sleutel;
   });
  });
  // Ellipsis alleen als vangnet: volledige naam als title.
  qsa(".podium-name,.sel-rang-rij .player-name",box)
   .forEach(n=>{
    const naam=(n.textContent||"").replace(/🔥x\d+/g,"")
     .replace(/\s+/g," ").trim();
    if(naam&&n.title!==naam)n.title=naam;
   });
 }

 function fix(){
  if(bezig)return;bezig=true;
  try{
   const box=$("gameContent");
   const aan=!!box&&podiumAan(box);
   if(document.body.classList.contains("do-podium")!==aan)
    document.body.classList.toggle("do-podium",aan);
   if(!aan)return;
   ruimDubbelOp(box);
   vouwDubbeleRijen(box);
  }catch(e){}finally{bezig=false}
 }
 // Observer in microtask (vóór paint), net als DH; fix()
 // muteert alleen als er echt iets dubbel is, dus geen lus.
 try{
  new MutationObserver(()=>fix())
   .observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 window.addEventListener?.("resize",()=>fix());
 try{
  const basisState=renderState;
  renderState=function(d){basisState(d);fix()};
 }catch(e){}
 try{
  const basisGame=renderGame;
  renderGame=function(g){basisGame(g);fix()};
 }catch(e){}
 fix();
 [80,350].forEach(ms=>setTimeout(()=>fix(),ms));
}
const RONDE_DO_JS="("+rondeDoClient.toString()+")();";
