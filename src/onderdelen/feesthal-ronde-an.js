// ============================================================
// RONDE AN — iPhone Safari startscherm (Franks screenshot
// 28-12): "Op iPhone kan men niet volledig scherm doen en
// niet scrollen dus ook niet de code invoeren."
//
// Oorzaken: body is fixed + overflow hidden, het karakter-
// raster slikte de scroll op (interne scroll in een vaste
// shell, op iOS niet te slepen), de CTA-balk lag fixed over
// de foutmelding/code heen, labels werden afgekapt door
// vaste rasterrijen + overflow hidden, en de fullscreen-
// knop deed niets omdat iPhone Safari geen element-
// fullscreen kent.
//
// Fix: startscherm zelf scrollt echt (touch pan-y, momentum),
// raster groeit mee in plaats van intern te scrollen, CTA
// sticky in de scrollstroom met safe-area en scroll-marges
// zodat codeveld + foutmelding altijd volledig bereikbaar
// zijn, labels wrappen volledig, en zonder fullscreen-
// ondersteuning verdwijnt de dode knop + eerlijke uitleg
// (voeg toe aan beginscherm). Alleen Franks 3 spellen.
// ============================================================
function rondeAnClient(){
 const $=id=>document.getElementById(id);
 const kanFs=!!(document.fullscreenEnabled&&
  document.documentElement.requestFullscreen);
 const isIos=/iPhone|iPad|iPod/.test(navigator.userAgent||"")||
  (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);

 const st=document.createElement("style");st.id="anStijl";
 st.textContent=`
 /* Startscherm scrollt echt, ook op iPhone Safari: de shell
    blijft vast, maar #setup is de scrollcontainer met
    momentum en pan-y, zodat vegen over het raster scrollt. */
 html body #setup{overflow-y:auto!important;overflow-x:hidden!important;
  -webkit-overflow-scrolling:touch;touch-action:pan-y;
  overscroll-behavior:contain;scroll-padding-bottom:120px;
  padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))!important}
 html body #setup .es-karakterkaart{flex:none!important;
  min-height:min-content!important}
 /* Raster groeit mee met de pagina-scroll in plaats van een
    eigen interne scroll die iOS niet laat slepen. */
 html body #setup #avatarGrid{flex:none!important;min-height:0!important;
  overflow:visible!important;height:auto!important;touch-action:pan-y}
 html body #setup .avatar-grid{height:auto!important;
  grid-template-columns:repeat(5,minmax(0,1fr))!important;
  grid-template-rows:none!important;grid-auto-rows:auto!important;
  align-content:start!important}
 html body #setup button.avatar-choice{height:auto!important;
  min-height:72px!important;min-width:0!important;
  overflow:visible!important;touch-action:pan-y;padding:6px 2px!important}
 html body #setup button.avatar-choice .portrait{
  width:34px!important;height:34px!important}
 /* Labels volledig leesbaar: wrappen op 2 regels, nooit
    afkappen met ellipsis (Drakentemmer, Ruimtewezen...). */
 html body #setup button.avatar-choice span{display:block!important;
  width:100%!important;font-size:10px!important;line-height:1.15!important;
  white-space:normal!important;overflow:visible!important;
  text-overflow:clip!important;overflow-wrap:anywhere!important;
  word-break:break-word;min-height:23px}
 /* CTA sticky in de scrollstroom, niet fixed over inhoud:
    onderaan zichtbaar, maar aan het einde van de scroll
    staat hij onder codeveld + foutmelding, nooit erboven. */
 html body #selCtaBalk{position:sticky!important;left:auto!important;
  right:auto!important;top:auto!important;
  bottom:calc(6px + env(safe-area-inset-bottom,0px))!important;
  margin-top:8px!important;z-index:5}
 html body #setup #joinBox,html body #setup #error{
  scroll-margin-bottom:120px;scroll-margin-top:12px}
 html body #setup #error{flex:none}
 /* Geen dode fullscreen-knop waar de browser het niet kan
    (iPhone Safari): knop + vraag weg, eerlijke uitleg. */
 html body.an-geen-fs .es-fs-knop,
 html body.an-geen-fs #esFsVraag{display:none!important}
 #anFsUitleg{flex:none;padding:8px 12px;border-radius:14px;
  font-size:13px;line-height:1.4;text-align:center;opacity:.95}
 @media (max-width:380px){
  html body #setup button.avatar-choice{min-height:68px!important}
  html body #setup button.avatar-choice span{font-size:9.5px!important}
 }
 `;
 document.head.appendChild(st);

 if(!kanFs){
  document.body.classList.add("an-geen-fs");
  // Knoppen kunnen later nog verschijnen (codebalk): vangnet.
  const verberg=()=>document.querySelectorAll(".es-fs-knop,#esFsVraag")
   .forEach(b=>b.remove());
  verberg();
  setInterval(()=>{if(!document.hidden)verberg()},1500);
  const setup=$("setup");
  if(isIos&&setup&&!$("anFsUitleg")){
   const u=document.createElement("div");u.id="anFsUitleg";
   u.textContent="📱 Op iPhone kan Safari geen volledig scherm. "+
    "Tip: deel-knop → “Zet op beginscherm” voor een schermvullende Feesthal.";
   setup.prepend(u);
  }
 }

 // Codeveld/fout altijd in beeld: bij openen van het joinvak,
 // bij focus in het codeveld en zodra een fout verschijnt,
 // scrollt het startscherm ernaartoe (boven de CTA-balk).
 const naarZicht=el=>{try{
  el?.scrollIntoView?.({behavior:"smooth",block:"center"});
 }catch(e){}};
 $("showJoin")?.addEventListener?.("click",()=>
  setTimeout(()=>naarZicht($("joinBox")),120));
 $("roomcode")?.addEventListener?.("focus",()=>
  setTimeout(()=>naarZicht($("joinBox")),250));
 const fout=$("error");
 if(fout&&window.MutationObserver){
  new MutationObserver(()=>{
   if((fout.textContent||"").trim())naarZicht(fout);
  }).observe(fout,{childList:true,characterData:true,subtree:true});
 }
 // Toetsenbord op iOS krimpt visualViewport: hoogte opnieuw
 // meten zodat shell + sticky CTA binnen beeld blijven.
 const meet=()=>{try{
  const vv=window.visualViewport;
  if(vv&&vv.height>0){
   document.documentElement.style.setProperty(
    "--app-hoogte",Math.round(vv.height)+"px");
   document.documentElement.style.setProperty(
    "--app-top",Math.round(vv.offsetTop||0)+"px");
  }
 }catch(e){}};
 try{
  window.visualViewport?.addEventListener?.("resize",meet);
  window.visualViewport?.addEventListener?.("scroll",meet);
 }catch(e){}
}
const RONDE_AN_JS="("+rondeAnClient.toString()+")();";
