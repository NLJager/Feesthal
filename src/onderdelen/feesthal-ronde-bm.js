// RONDE BM — pixel-perfect vervolg op demo-audit 29-12:
// 1 chip-/knoppenrijen liepen rechts uit beeld (430px):
//   .bi-balk/.bj-balk waren horizontaal scrollende rijen met
//   flex:0 0 auto-chips; nu wrappen ze, chips groeien gelijk
//   mee en lange labels breken netjes binnen de kaart.
// 2 Henk-toast (en rb/sel/meer-toasts) overlapten knoppen:
//   toasts verhuizen nu in de flow bovenaan het actieve
//   scherm en duwen inhoud omlaag in plaats van eroverheen
//   te zweven; verborgen toast laat geen gat achter.
// 3 Podium rustiger: spel-hulpen uit het vorige spel
//   (hint-bewijsbord, zekerheidsfiche, teken-/geo-chips)
//   verdwijnen op het podium — ze kwamen terug doordat
//   tekst-regexen op stemfiche-labels matchten — en de
//   podium-balken krijgen compactere, gelijkmatige chips.
//   Alle functies blijven bestaan; alleen op het podium
//   staan ze niet meer in de weg.
function rondeBmClient(){
 const css=document.createElement("style");css.id="bmCss";
 css.textContent=`
 html,body{overflow-x:clip!important;max-width:100%}
 html body #lobby,html body #gameContent,html body .card,
 html body .panel,html body #setup{min-width:0;max-width:100%}
 html body img,html body canvas,html body video{max-width:100%}
 html body button{max-width:100%}
 /* 1. Rijen wrappen, nooit meer rechts uit beeld */
 html body .bi-balk,html body .bj-balk,html body [class$="-balk"]{
  display:flex;flex-wrap:wrap!important;overflow-x:visible!important;
  gap:6px!important;padding:6px 0!important;max-width:100%}
 html body .bi-chip,html body .bj-chip{
  flex:1 1 132px!important;max-width:100%!important;min-width:0;
  white-space:normal!important;overflow-wrap:anywhere;text-align:center;
  line-height:1.25;padding:9px 12px!important;font-size:14.5px}
 html body .actions{flex-wrap:wrap}
 html body .actions button{flex:1 1 132px;min-width:0;white-space:normal}
 /* 2. Toasts in de flow, geen overlap met interactieve inhoud */
 html body .bm-toast-inflow{position:static!important;transform:none!important;
  width:auto!important;max-width:none!important;margin:8px 0!important;
  opacity:1!important;pointer-events:auto}
 html body #acToast.bm-toast-inflow:not(.zichtbaar),
 html body #rbToast.bm-toast-inflow:not(.rb-aan),
 html body #selToast.bm-toast-inflow:not(.sel-toast-zichtbaar){
  display:none!important}
 html body #acToast.bm-toast-inflow{border-radius:18px;
  background:linear-gradient(150deg,rgba(255,176,71,.22),rgba(20,16,12,.94));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 8px 24px rgba(0,0,0,.35)}
 html body #rbToast,html body #selToast,html body .meer-toast{
  pointer-events:none;max-width:calc(100vw - 32px)!important}
 /* 3. Podium rustig en leesbaar */
 html body.fh-podium #bjWhite,html body.fh-podium #bjTeken,
 html body.fh-podium #biTeken,html body.fh-podium #biGeo,
 html body.fh-podium #biWhite,html body.fh-podium #biFinale,
 html body.fh-podium #bjFinale,html body.fh-podium #bjBank,
 html body.fh-podium #bjVastloop{display:none!important}
 html body.fh-podium .bj-regel,html body.fh-podium .bi-banner,
 html body.fh-podium .bj-banner{margin:6px 0!important;padding:9px 12px!important;
  font-size:14.5px;line-height:1.35}
 html body.fh-podium .bi-chip,html body.fh-podium .bj-chip{
  flex-basis:calc(50% - 6px)!important;min-height:46px!important;font-size:14px}
 html body.fh-podium #gameContent .game-stage{padding-top:10px!important}
 @media (prefers-reduced-motion:reduce){
  html body .bm-toast-inflow{transition:none!important}}`;
 document.head.appendChild(css);
 const zichtbaar=el=>!!el&&!el.classList.contains("hidden")
  &&el.offsetParent!==null;
 const doel=()=>{
  const spel=document.getElementById("gameContent");
  if(document.body.dataset.ingame&&spel)return spel;
  const actief=document.querySelector(".panel.active");
  if(actief&&zichtbaar(document.getElementById("lobby")))return actief;
  const lobby=document.getElementById("lobby");
  if(zichtbaar(lobby))return lobby;
  return document.getElementById("setup")||document.body;};
 const verhuis=el=>{
  if(!el)return;
  const d=doel();if(!d)return;
  if(!el.classList.contains("bm-toast-inflow"))
   el.classList.add("bm-toast-inflow");
  // CX-fix join-freeze: NIET eisen dat de toast firstChild is.
  // Meerdere toasts (Henk-toast + meer-toast) vochten om plek 1:
  // elke prepend maakte de ander niet-eerste, de MutationObserver
  // vuurde opnieuw, eindeloze microtask-lus zodra iemand joint
  // (Henk-groet) -> scherm compleet stil. Alleen verhuizen als
  // de ouder echt anders is: idempotent, geen lus.
  if(el.parentElement!==d)d.prepend(el);};
 let bmBezig=false;
 const tick=()=>{
  if(bmBezig)return;bmBezig=true;
  try{
   const ac=document.getElementById("acToast");
   if(ac&&ac.classList.contains("zichtbaar"))verhuis(ac);
   const rb=document.getElementById("rbToast");
   if(rb&&rb.classList.contains("rb-aan"))verhuis(rb);
   const sel=document.getElementById("selToast");
   if(sel&&sel.classList.contains("sel-toast-zichtbaar"))verhuis(sel);
   document.querySelectorAll(".meer-toast").forEach(verhuis);
   let podium=false;
   try{podium=typeof state!=="undefined"&&state?.game?.id==="podium"}catch(e){}
   if(!podium)podium=!!document.getElementById("bjPodium");
   if(document.body.classList.contains("fh-podium")!==!!podium)
    document.body.classList.toggle("fh-podium",!!podium);
  }catch(e){}finally{bmBezig=false}};
 tick();
 let bmGepland=false;
 const bmPlan=()=>{if(bmGepland)return;bmGepland=true;
  setTimeout(()=>{bmGepland=false;tick()},50)};
 if(window.MutationObserver&&document.body)
  new MutationObserver(bmPlan).observe(document.body,
   {childList:true,subtree:true,attributes:true,
    attributeFilter:["class"]});
 setInterval(()=>{if(!document.hidden)tick()},900);
}
const RONDE_BM_JS=`(${rondeBmClient.toString()})();`;
