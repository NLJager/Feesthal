// ============================================================
// RONDE DH — podium/finale hersteld (screenshot Frank 02-01).
// Alleen clientlaag, bovenop df.
//
// Oorzaken gevonden in de bestaande lagen:
// 1. Nr.2-blok hoger dan nr.1: de kop rendert bij 3 spelers
//    [2,1,3] en de staphoogtes hangen aan nth-child
//    (kop 80/118/60, eenscherm 38/54/28). Bij 2 spelers is
//    de volgorde [1,2], dus kreeg nr.2 de hoogste stap.
//    Fix: hoogte + visuele volgorde op echte rang
//    (data-dh-rang uit het stapnummer), 1 > 2 > 3, kolommen
//    onderkant-uitgelijnd, kop (avatar/naam/punten) vast
//    van hoogte zodat alleen de stap het verschil maakt.
//    Stagger-animatie (vbOp translateY + delay tot 1,7s)
//    op het podium uit: geen zwevende/versprongen kolommen.
// 2. Ranglijst geglitcht/overlappend (Frank / 5x
//    rondewinnaar over elkaar): #gameContent>* kromp mee
//    (flex:0 1 auto + min-height:0), de pane was
//    overflow:hidden en badges/titels zaten in een
//    2-koloms .players-grid met max-height 46-104px.
//    Fix: kinderen krimpen niet meer, lijsten 1 kolom,
//    geen max-height, rijen statisch met nette flex.
// 3. Niet scrollen, onderkant onzichtbaar: body is fixed
//    met overflow:hidden en niets in de podiumketen
//    scrollde echt. Fix: #gameContent zelf scrollt binnen
//    de gemeten schermhoogte (--app-hoogte van eenscherm,
//    min de gemeten top), met zichtbaar scrollbar-balkje
//    (webkit + scrollbar-width/color), een scroll-
//    indicator zolang er meer onder staat, en de CTA-
//    knoppen sticky onderin zodat ze altijd bereikbaar
//    zijn zonder eerst te scrollen.
// 4. Hint-bewijsbord boven het podium: BJ matcht
//    /mr white/i op de podiumtekst (stemchips) en CL zet
//    #bjBewijs weer op display:block!important (BM verborg
//    alleen #bjWhite). Het bord hoort bij Mr White, niet
//    bij de finale: tijdens het podium gaat het echt uit
//    de DOM (observer, BJ herschept het elke 1,2s) met een
//    CSS-vangnet. Tijdens Mr White zelf blijft het staan.
// ============================================================
function rondeDhClient(){
 if(window.__fhDh)return;window.__fhDh=true;
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="dhCss";
 css.textContent=`
 /* --- Podiumcontainer: scrollt binnen gemeten hoogte --- */
 html body.dh-podium #gameContent{
  display:flex!important;flex-direction:column!important;
  flex:1 1 auto!important;min-height:0!important;
  max-height:min(100%,calc(var(--app-hoogte,100svh)
   - var(--dh-top,0px)))!important;
  overflow-y:auto!important;overflow-x:hidden!important;
  overscroll-behavior:contain!important;
  -webkit-overflow-scrolling:touch;
  scrollbar-width:thin;
  scrollbar-color:rgba(255,255,255,.55) rgba(255,255,255,.08);
  scroll-padding-bottom:76px;padding-right:2px}
 html body.dh-podium #gameContent::-webkit-scrollbar{
  width:6px}
 html body.dh-podium #gameContent::-webkit-scrollbar-track{
  background:rgba(255,255,255,.08);border-radius:999px}
 html body.dh-podium #gameContent::-webkit-scrollbar-thumb{
  background:rgba(255,255,255,.55);border-radius:999px;
  min-height:44px}
 /* Kinderen krimpen nooit meer in elkaar (overlap-glitch) */
 html body.dh-podium #gameContent>*{
  flex:0 0 auto!important;min-height:0!important}
 html body.dh-podium .es-pod-pane.es-aan{
  display:flex!important;flex-direction:column!important;
  flex:0 0 auto!important;height:auto!important;
  overflow:visible!important}
 /* --- Podium: onderkant gelijk, hoogte 1 > 2 > 3 --- */
 html body.dh-podium .podium{
  display:flex!important;align-items:flex-end!important;
  justify-content:center!important;gap:8px!important;
  width:100%!important;margin:8px auto 4px!important}
 html body.dh-podium .podium-col{
  flex:1 1 0!important;max-width:170px;min-width:0;
  display:flex!important;flex-direction:column!important;
  justify-content:flex-end!important;align-items:stretch;
  text-align:center;animation:none!important;
  transform:none!important;opacity:1!important}
 html body.dh-podium .podium-col[data-dh-rang="2"]{order:1}
 html body.dh-podium .podium-col[data-dh-rang="1"]{order:2}
 html body.dh-podium .podium-col[data-dh-rang="3"]{order:3}
 html body.dh-podium .podium .portrait,
 html body.dh-podium .podium svg{
  width:40px!important;height:40px!important;
  margin:0 auto!important;flex:none}
 html body.dh-podium .podium-name{
  font-size:13px!important;line-height:1.25!important;
  min-height:16px;margin:3px 0 0!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important}
 html body.dh-podium .podium-points{
  font-size:12px!important;line-height:1.25!important;
  min-height:15px;white-space:nowrap!important;
  overflow:hidden!important;text-overflow:ellipsis!important}
 html body.dh-podium .podium-step{
  margin-top:auto!important;animation:none!important;
  transform:none!important;font-size:20px!important;
  display:grid!important;place-items:center!important;
  border-radius:12px 12px 0 0!important}
 html body.dh-podium .podium-col[data-dh-rang="1"] .podium-step{
  height:84px!important}
 html body.dh-podium .podium-col[data-dh-rang="2"] .podium-step{
  height:60px!important}
 html body.dh-podium .podium-col[data-dh-rang="3"] .podium-step{
  height:44px!important}
 /* --- Ranglijst/badges/titels: nette rijen, 1 kolom --- */
 html body.dh-podium .sel-ranglijst{
  flex:0 0 auto!important;min-height:0!important;
  display:flex!important;flex-direction:column!important;
  margin:10px 0 4px!important;text-align:left}
 html body.dh-podium .sel-rang-lijst,
 html body.dh-podium #gameContent .players,
 html body.dh-podium #allesBadges .players,
 html body.dh-podium #avondPodium .players{
  display:grid!important;grid-template-columns:1fr!important;
  gap:6px!important;align-content:start!important;
  flex:0 0 auto!important;min-height:0!important;
  max-height:none!important;overflow:visible!important;
  margin:4px 0!important;padding:2px!important}
 html body.dh-podium .sel-rang-rij,
 html body.dh-podium #gameContent .player{
  position:static!important;transform:none!important;
  display:flex!important;align-items:center!important;
  gap:10px!important;width:100%!important;margin:0!important;
  min-height:48px!important;box-sizing:border-box!important}
 html body.dh-podium .player-name{
  flex:1 1 auto!important;min-width:0!important;
  overflow:hidden!important;text-overflow:ellipsis!important;
  white-space:nowrap!important}
 html body.dh-podium .player-meta,
 html body.dh-podium .score{
  flex:0 1 auto!important;min-width:0!important;
  margin-left:auto!important;text-align:right;
  overflow-wrap:anywhere}
 html body.dh-podium .sel-rang-nr,
 html body.dh-podium .sel-rang-avatar{flex:none!important}
 /* --- Knoppen altijd bereikbaar: sticky onderin --- */
 html body.dh-podium #esPodiumCta{
  position:sticky!important;bottom:0!important;z-index:6;
  flex:none!important;margin-top:auto!important;
  padding:8px 0 calc(8px + env(safe-area-inset-bottom,0px))!important;
  background:linear-gradient(transparent,
   rgba(16,18,27,.92) 38%)!important}
 html body.dh-podium #esPodiumCta button,
 html body.dh-podium #continueGame,
 html body.dh-podium #avondNext,
 html body.dh-podium #avondKlaar{min-height:52px!important}
 html body.dh-podium #gameContent>#continueGame{
  position:sticky!important;bottom:8px!important;z-index:6}
 /* --- Scroll-indicator: er staat nog meer onder --- */
 html body.dh-podium .dh-scroll-hint{
  position:sticky!important;
  bottom:calc(72px + env(safe-area-inset-bottom,0px))!important;
  z-index:7;align-self:flex-end;flex:none!important;
  margin:4px 10px 0 auto!important;padding:6px 12px;
  border-radius:999px;background:rgba(16,18,27,.88);
  border:1px solid rgba(255,255,255,.35);color:#fff;
  font-size:12.5px;font-weight:800;pointer-events:none}
 html body.dh-podium .dh-scroll-hint.dh-weg{
  display:none!important}
 /* --- Hint-bewijsbord hoort bij Mr White, niet finale --- */
 html body.dh-podium div#bjBewijs,
 html body.dh-podium div#bjWhite{display:none!important}`;
 document.head.appendChild(css);

 let bezig=false;
 const podiumAan=box=>{
  try{
   if(typeof state!=="undefined"&&state?.game?.id==="podium")
    return true;
  }catch(e){}
  return !!box?.querySelector?.(".podium");
 };
 const indicatorBij=box=>{
  const hint=$("dhScrollHint");
  if(!hint||hint.parentElement!==box)return;
  const meer=(box.scrollHeight||0)>(box.clientHeight||0)+4
   &&(box.scrollTop||0)+(box.clientHeight||0)
    <(box.scrollHeight||0)-8;
  if(hint.classList.contains("dh-weg")===meer)
   hint.classList.toggle("dh-weg",!meer);
 };
 const fix=()=>{
  if(bezig)return;bezig=true;
  try{
   const box=$("gameContent");
   const aan=!!box&&podiumAan(box);
   if(document.body.classList.contains("dh-podium")!==aan)
    document.body.classList.toggle("dh-podium",aan);
   if(!aan)return;
   // Bewijsbord/fiche echt weg tijdens de finale; BJ
   // herschept ze op tekstmatch, de observer haalt ze
   // direct weer weg voordat ze een frame staan.
   $("bjBewijs")?.remove();
   $("bjWhite")?.remove();
   // Rang op de kolom zetten: stapnummer is de waarheid,
   // niet de DOM-positie (2 spelers = [1,2], 3 = [2,1,3]).
   const cols=[...(box.querySelectorAll?.(".podium-col")||[])];
   const terugval=cols.length>=3?[2,1,3]
    :cols.length===2?[1,2]:[1];
   cols.forEach((col,i)=>{
    const stap=col.querySelector?.(".podium-step");
    let rang=parseInt((stap?.textContent||"").trim(),10);
    if(!(rang>=1&&rang<=3))rang=terugval[i]||1;
    if(col.dataset&&col.dataset.dhRang!==String(rang))
     col.dataset.dhRang=String(rang);
   });
   // Gemeten top: container blijft binnen --app-hoogte,
   // ook als een ouderlaag de keten niet begrenst (Opera).
   try{
    const top=Math.max(0,Math.round(
     box.getBoundingClientRect?.().top||0));
    if(box.dataset&&box.dataset.dhTop!==String(top)){
     box.dataset.dhTop=String(top);
     box.style?.setProperty?.("--dh-top",top+"px");
    }
   }catch(e){}
   // Scroll-indicator als laatste kind (sticky onderin).
   let hint=$("dhScrollHint");
   if(!hint){
    hint=document.createElement("div");
    hint.id="dhScrollHint";hint.className="dh-scroll-hint dh-weg";
    hint.textContent="⌄ scroll voor de stand";
    hint.setAttribute?.("aria-hidden","true");
   }
   if(hint.parentElement!==box
    ||box.lastChild!==hint)box.appendChild(hint);
   if(box.dataset&&!box.dataset.dhScroll){
    box.dataset.dhScroll="1";
    box.addEventListener?.("scroll",()=>indicatorBij(box),
     {passive:true});
   }
   indicatorBij(box);
  }catch(e){}finally{bezig=false;}
 };
 // Direct in de observer (microtask, vóór paint), net als
 // DD. fix() muteert alleen als er echt iets verandert,
 // dus geen observer-lus. Scroll/resize werken alleen de
 // indicator en de gemeten top bij.
 try{
  new MutationObserver(()=>fix())
   .observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 window.addEventListener?.("resize",()=>fix());
 fix();
 // Badges/ranglijst landen soms net na de eerste render:
 // indicator daarna nog een keer eerlijk bijwerken.
 [80,350].forEach(ms=>setTimeout(()=>fix(),ms));
}
const RONDE_DH_JS="("+rondeDhClient.toString()+")();";
