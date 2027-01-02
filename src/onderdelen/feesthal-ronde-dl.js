// ============================================================
// RONDE DL — lobby-pijl + browser-matrix (Frank 02-01 11:55).
// 1. Pijl omhoog/omlaag buggy na terugkeer van andere pagina:
//    ronde U houdt bijTafel alleen bij op lobby-scroll-events
//    en de klik gebruikt die closure. DE reset scrollTop op
//    tabwissel (terwijl lobby verborgen kan zijn: geen scroll-
//    event), browsers herstellen daarna soms de oude positie
//    (scroll-snap/anchoring). Pijl/puntjes/klikrichting liepen
//    dan uit de pas met wat je ziet. Fix: richting altijd
//    afleiden uit de echte scrollpositie op het moment zelf;
//    sync na tabklik (0/80/250/600ms, na DE-reset en na
//    browser-herstel), pageshow, visibilitychange, resize en
//    panel-home class-wissel. Klik in capture overnemen zodat
//    de stale U-closure nooit meer beslist.
// 2. Pijl werd blauw bij tikken: nergens stond
//    -webkit-tap-highlight-color, dus Chrome/Opera/Safari
//    tonen hun standaard blauwe/grijze tap-flits, plus UA-
//    focus. Nu globaal transparant; :active in themakleur,
//    :focus-visible ring in themakleur (toetsenbord blijft
//    zichtbaar, geen blauw).
// 3. Alle browsers: geen UA-branching. Opera Android, Safari
//    iPhone en Chrome krijgen exact dezelfde code; alleen
//    feature-checks (visualViewport/MutationObserver) met
//    fallback. Browser-matrix in tests/ronde-dl.test.js.
// ============================================================
function rondeDlClient(){
 if(window.__fhDl)return;window.__fhDl=true;
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}
  catch(e){return[]}};
 const css=document.createElement("style");css.id="dlCss";
 css.textContent=`
 /* 2. Geen blauwe tap-flits, nergens (Chrome/Opera/Safari) */
 html{-webkit-tap-highlight-color:transparent}
 html body,html body *{-webkit-tap-highlight-color:transparent}
 html body button,html body a,html body [role="button"]{
  -webkit-tap-highlight-color:transparent;touch-action:manipulation}
 /* Pijl: tik = themakleur, focus alleen via toetsenbord */
 html body #ruSwitchKnop{outline:none!important}
 html body #ruSwitchKnop:active{
  filter:brightness(1.18)!important;transform:scale(.94)}
 html body #ruSwitchKnop:focus{outline:none!important}
 html body #ruSwitchKnop:focus-visible{
  outline:3px solid var(--accent,#ff8c1a)!important;
  outline-offset:2px!important}
 html body button:focus-visible,html body a:focus-visible{
  outline:3px solid var(--accent,#ff8c1a);outline-offset:2px}`;
 document.head.appendChild(css);

 // ---------- 1. Pijl-state uit echte scrollpositie ----------
 const bijTafelNu=()=>{
  const lobby=$("lobby"),tafel=$("lqTafelKaart");
  if(!lobby||!tafel)return false;
  // Verborgen lobby (andere tab): rects zijn 0, niet gissen.
  const home=$("panel-home");
  if(home&&!home.classList.contains("active"))return null;
  try{
   const rect=tafel.getBoundingClientRect();
   if(rect.height>0)
    return rect.top<(window.innerHeight||800)*0.45;
  }catch(e){}
  return (lobby.scrollTop||0)>120;
 };
 const syncPijl=()=>{
  const bij=bijTafelNu();
  if(bij===null)return; // andere pagina: sync bij terugkeer
  const knop=$("ruSwitchKnop");
  if(knop){
   knop.textContent=bij?"↑":"↓";
   knop.setAttribute?.("aria-label",bij
    ?"Terug naar boven, welkom en join-gegevens"
    :"Naar beneden, samen aan tafel");
  }
  qsa(".ru-puntjes i").forEach((p,i)=>
   p.classList.toggle("ru-aan",bij?i===1:i===0));
 };
 const syncReeks=()=>[0,80,250,600].forEach(ms=>
  setTimeout(syncPijl,ms));
 // Klik overnemen: richting uit positie nu, niet uit U-closure.
 window.addEventListener("click",e=>{
  const knop=e.target?.closest?.("#ruSwitchKnop");
  if(knop){
   e.preventDefault?.();e.stopPropagation?.();
   e.stopImmediatePropagation?.();
   const lobby=$("lobby"),tafel=$("lqTafelKaart");
   const bij=bijTafelNu();
   try{
    if(bij)lobby?.scrollTo({top:0,behavior:"smooth"});
    else tafel?.scrollIntoView({behavior:"smooth",block:"start"});
   }catch(err){
    if(lobby)lobby.scrollTop=bij?0:(tafel?.offsetTop||600);
   }
   knop.blur?.(); // geen blijvende focus/blauw na tik
   syncReeks();
   return;
  }
  // Tabwissel (heen of terug): na DE-reset + browser-herstel
  // opnieuw syncen aan de werkelijke positie.
  if(e.target?.closest?.("[data-tab]"))syncReeks();
 },true);
 window.addEventListener?.("pageshow",syncReeks);
 window.addEventListener?.("resize",syncPijl);
 window.addEventListener?.("orientationchange",syncReeks);
 document.addEventListener?.("visibilitychange",()=>{
  if(!document.hidden)syncReeks();
 });
 const lobby=$("lobby");
 lobby?.addEventListener?.("scroll",syncPijl,{passive:true});
 if(typeof MutationObserver!=="undefined"){
  const home=$("panel-home");
  if(home)new MutationObserver(syncReeks)
   .observe(home,{attributes:true,attributeFilter:["class"]});
 }
 syncReeks();
}
const RONDE_DL_JS="("+rondeDlClient.toString()+")();";
