// ============================================================
// RONDE DE — UI/lobby-audit 02-01 (alleen clientlaag).
// 1. CV-watchdog neutraliseren: CW is de enige joinroute.
//    Verschijnt cv-join-fout/#cvCodeFout alsnog (7s na een
//    verkeerde code), dan haalt deze laag dat direct weg:
//    geen heropenen na de ✕, geen scroll, geen refocus,
//    geen selectie over een gecorrigeerde code heen.
//    Het codevak staat vast bovenaan (DA/DB), dus
//    scrollIntoView erop is altijd zinloos en scrollde het
//    startscherm weg bij de eerste Meedoen-tik: uit.
//    Programmatische focus altijd met preventScroll.
//    Naam leeg + geldige code: fout stond in het codevak,
//    naamveld erachter/buiten beeld. Nu gaat de focus naar
//    het naamveld zelf zodra CW de fout heeft gezet.
// 2. Tafelkaart peek (~6px) boven de emoji-balk op scherm 1:
//    lobby-clip 12px dieper dan DC (122 -> 134px).
// 3. Tabwissel hield de lobby-scroll vast: Spellen/
//    Instellingen openden halverwege. Nu reset elke tabtik
//    lobby + panelen naar boven en synct pijl/puntjes naar
//    scherm 1. Niet tijdens een spel.
// 4. Codevak rekende niet met safe-area-top (notch):
//    top = app-top + safe-area-inset-top + 10px.
// 5. Pixel: geen vinkje op gekozen karakter/thema/chip in
//    Instellingen (alleen #panel-look; selectie blijft ring
//    + schaal), CTA-knoppen radius 17 (concentrisch in de
//    balk van 24), dode Extra-DOM (#asKnop + onbereikbaar
//    #asPaneel) echt verwijderd, theme-color oranje als
//    het startscherm/splash.
// Ongemoeid: join/verkeerde-code-route (CW), 2 lobby-
// schermen, host-thema (CV), Apple-only fullscreen.
// ============================================================
function rondeDeClient(){
 if(window.__fhDe)return;window.__fhDe=true;
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}
  catch(e){return[]}};
 const css=document.createElement("style");css.id="deCss";
 css.textContent=`
 /* 2. Clip 12px dieper: geen tafelpeek boven emoji-balk */
 html body.ru-lobby #lobby{
  clip-path:inset(0 0 calc(134px + var(--cu-onder,12px)) 0)!important}
 /* 4. Codevak onder de notch, boven het toetsenbord */
 html body.cn-join-open:not([data-inroom]) #setup #joinBox{
  top:calc(var(--app-top,0px) + env(safe-area-inset-top,0px)
   + 10px)!important}
 /* 1. CV-foutlaag nooit zichtbaar; CW-fout is de enige */
 html body #cvCodeFout{display:none!important}
 html body.cv-join-fout #setup #joinBox{outline:none!important}
 /* 5a. Geen vinkje in Instellingen, selectie = ring/schaal */
 html body #panel-look button.avatar-choice.selected::after,
 html body #panel-look button.lq-thema.gekozen::after,
 html body #panel-look button.ux-chip.gekozen::after,
 html body #panel-look button.ux-swatch.gekozen::after,
 html body #panel-look button.selected::after,
 html body #panel-look button.gekozen::after{
  content:none!important;display:none!important}
 /* 5b. CTA-knoppen concentrisch: balk 24, knop 17 */
 html body #selCtaBalk button{border-radius:17px!important}
 /* 5c. Extra-balk nooit in beeld (DOM gaat er ook uit) */
 html body #asKnop{display:none!important}`;
 document.head.appendChild(css);

 // 5d. Theme-color oranje, als splash/startscherm.
 try{
  let meta=document.querySelector?.('meta[name="theme-color"]');
  if(!meta){
   meta=document.createElement("meta");
   meta.setAttribute?.("name","theme-color");
   document.head.appendChild(meta);
  }
  meta.setAttribute?.("content","#ff8c1a");
  if("content"in meta)meta.content="#ff8c1a";
 }catch(e){}

 // 5c. Dode Extra-DOM eruit. AS bouwt het paneel nog, maar
 // de knop is sinds CQ dood, dus het paneel is onbereikbaar;
 // verwijzingen elders zijn allemaal optioneel (?. / guard).
 try{$("asKnop")?.remove()}catch(e){}
 try{$("asPaneel")?.remove()}catch(e){}

 // ---------- 1. CV-watchdog neutraliseren ----------
 const box=$("joinBox"),veld=$("roomcode");
 let gesloten=false;      // gebruiker sloot het vak met ✕/Esc
 let foutGezien=false;    // CW-fout sinds laatste join-tik
 let getyptNaFout=false;  // code gecorrigeerd na de fout
 const cwFoutAan=()=>!!$("cwCodeFout")?.classList?.contains("cw-aan");
 const cvAan=()=>document.body.classList.contains("cv-join-fout")
  ||!!$("cvCodeFout")?.classList?.contains("cv-aan");
 const neutraal=()=>{
  if(cwFoutAan())foutGezien=true;
  if(!cvAan())return;
  document.body.classList.remove("cv-join-fout");
  $("cvCodeFout")?.classList?.remove("cv-aan");
  if(gesloten&&box){
   // ✕ blijft gerespecteerd: vak dicht, toetsenbord weg.
   document.body.classList.remove(
    "rz-join-open","cm-join-open","cn-join-open");
   box.classList.add("hidden");
   if(veld&&document.activeElement===veld)veld.blur?.();
  }
 };
 if(box){
  // Vak staat vast bovenaan: scrollen ernaartoe scrollt
  // alleen het startscherm weg (CN/UX/CM/CV deden dat).
  try{box.scrollIntoView=()=>{}}catch(e){}
 }
 if(veld){
  const echteFocus=veld.focus?.bind(veld);
  const echteSelect=veld.select?.bind(veld);
  try{
   veld.focus=()=>{
    // Geen refocus na sluiten of na een CW-fout (watchdog);
    // handmatig tikken in het veld blijft gewoon werken.
    if(gesloten||foutGezien||cwFoutAan()||cvAan())return;
    try{echteFocus?.({preventScroll:true})}
    catch(e){echteFocus?.()}
   };
   veld.select=()=>{
    // CW selecteert direct na de fout (overtypen kan);
    // daarna nooit meer over een correctie heen.
    if(gesloten||getyptNaFout)return;
    echteSelect?.();
   };
  }catch(e){}
  veld.addEventListener?.("input",()=>{getyptNaFout=true});
 }
 // Window-capture: vóór CW (document-capture, stopt de rest)
 // en vóór de ✕-knop zelf, zonder iets tegen te houden.
 window.addEventListener("click",e=>{
  if(e.target?.closest?.("#dbSluit")){gesloten=true;return}
  const joinKnop=e.target?.closest?.("#join,#showJoin");
  if(!joinKnop)return;
  gesloten=false;foutGezien=false;getyptNaFout=false;
  // Naam leeg + geldige code: CW zet de fout in het codevak,
  // maar het naamveld lag erachter. Focus erheen zodra CW
  // klaar is; code blijft staan, daarna direct Meedoen.
  if(joinKnop.id==="join"
   &&!document.body.hasAttribute("data-inroom")
   &&/^[A-HJ-NP-Z]{4}$/.test((veld?.value||"").trim().toUpperCase())
   &&!($("name")?.value||"").trim()){
   setTimeout(()=>{
    const naam=$("name");
    if(!naam||(naam.value||"").trim())return;
    try{naam.scrollIntoView?.({behavior:"auto",block:"center"})}
    catch(err){}
    try{naam.focus?.({preventScroll:true})}
    catch(err){naam.focus?.()}
   },60);
  }
 },true);
 window.addEventListener("keydown",e=>{
  if(e.key==="Escape"
   &&document.body.classList.contains("cn-join-open")
   &&!document.body.hasAttribute("data-inroom"))gesloten=true;
 },true);
 if(typeof MutationObserver!=="undefined"){
  const obs=new MutationObserver(neutraal);
  obs.observe(document.body,{attributes:true,attributeFilter:["class"]});
  if(box)obs.observe(box,{attributes:true,attributeFilter:["class"],
   childList:true,subtree:true});
 }
 neutraal();

 // ---------- 3. Tabwissel: scroll reset + pijl-sync ----------
 const resetLobbyScroll=()=>{
  const lobby=$("lobby");
  if(lobby)lobby.scrollTop=0;
  qsa(".panel").forEach(p=>{p.scrollTop=0});
  const pijl=$("ruSwitchKnop");
  if(pijl)pijl.textContent="↓";
  qsa(".ru-puntjes i").forEach((p,i)=>
   p.classList.toggle("ru-aan",i===0));
 };
 window.addEventListener("click",e=>{
  if(!e.target?.closest?.("[data-tab]"))return;
  if(document.body.hasAttribute("data-ingame"))return;
  // Na de tabwissel zelf (gaNaarTab + AE-sync), en nog een
  // keer kort daarna tegen smooth-scrolls van andere lagen.
  setTimeout(resetLobbyScroll,0);
  setTimeout(resetLobbyScroll,80);
 },true);
}
const RONDE_DE_JS="("+rondeDeClient.toString()+")();";
