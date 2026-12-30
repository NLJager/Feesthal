// ============================================================
// FEESTHAL ronde Q (scriptversie al): layoutbugs uit Franks
// screenshot ("Hier gaat iets fout").
//
// 1. Deel/QR-overlay schoof rechts half buiten beeld. Alle
//    overlays (QR, chat, uitleg, instellingen-sheets, album,
//    pauze, start-bevestiging) worden nu begrensd op de echt
//    gemeten zichtbare breedte/links/hoogte/top van
//    visualViewport (Opera), gecentreerd, met sluitknop altijd
//    bereikbaar en inhoud die nooit breder wordt dan het scherm.
// 2. Lobby-codekaart was een enorm leeg vlak: compact gemaakt,
//    code/Deel/Verlaten in één rij, geen flex-groei.
// 3. Reactiebalk overlapte de feestdagbanner: lobby krijgt
//    gegarandeerde onder-padding boven de vaste balken en de
//    banner scroll-marge, zodat tekst nooit onder de balk valt.
// 4. Feestdag-decoratie zweefde rommelig los: kleiner, zachter,
//    alleen langs de randen, onder overlays en balken.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeQClient(){
 // Gemeten zichtbare maat, ook breedte en linker offset.
 const meet=()=>{
  try{
   const vv=window.visualViewport;
   const breedte=vv?vv.width:window.innerWidth;
   const links=vv?vv.offsetLeft:0;
   const hoogte=vv?vv.height:window.innerHeight;
   const top=vv?vv.offsetTop:0;
   const wortel=document.documentElement.style;
   if(breedte>0)wortel.setProperty("--app-breedte",Math.round(breedte)+"px");
   wortel.setProperty("--app-links",Math.round(links||0)+"px");
   if(hoogte>0)wortel.setProperty("--app-hoogte",Math.round(hoogte)+"px");
   wortel.setProperty("--app-top",Math.round(top||0)+"px");
  }catch(e){}
 };
 meet();
 try{
  window.visualViewport?.addEventListener?.("resize",meet);
  window.visualViewport?.addEventListener?.("scroll",meet);
  window.addEventListener?.("resize",meet);
  window.addEventListener?.("orientationchange",()=>setTimeout(meet,60));
  document.addEventListener?.("fullscreenchange",()=>setTimeout(meet,60));
 }catch(e){}

 const st=document.createElement("style");
 st.id="rqLayoutStijl";
 st.textContent=`
 /* ---------- Alle overlays binnen het gemeten scherm ---------- */
 html body .es-overlay,html body .rb-overlay,html body #rcAlbum,
 html body #rbPauze,html body #lqStartOverlay,html body .rj-overlay{
  position:fixed!important;
  left:var(--app-links,0px)!important;right:auto!important;
  top:var(--app-top,0px)!important;
  width:var(--app-breedte,100vw)!important;max-width:100vw!important;
  height:var(--app-hoogte,100svh)!important;max-height:var(--app-hoogte,100svh)!important;
  box-sizing:border-box!important;overflow:hidden!important;
  margin:0!important;transform:none!important}
 html body .es-overlay{padding:calc(10px + env(safe-area-inset-top,0px)) 12px
  calc(10px + env(safe-area-inset-bottom,0px))!important}
 html body .es-overlay-kop{width:100%;max-width:620px;margin:0 auto;
  box-sizing:border-box;min-width:0}
 html body .es-overlay-kop h2{min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 html body .es-overlay-kop button{flex:none}
 html body .es-overlay>*{min-width:0;max-width:100%}
 html body .rb-kaart,html body .rj-kaart,html body #lqStartKaart{
  width:min(560px,calc(var(--app-breedte,100vw) - 24px))!important;
  max-width:calc(var(--app-breedte,100vw) - 24px)!important;
  max-height:calc(var(--app-hoogte,100svh) - 24px)!important;
  margin:auto!important;box-sizing:border-box!important;overflow-y:auto}
 /* QR/deel: inhoud gecentreerd en nooit breder dan het scherm */
 html body #esInvite{align-items:center}
 html body #esInvite .vb-invite{
  width:min(560px,calc(var(--app-breedte,100vw) - 24px))!important;
  max-width:calc(var(--app-breedte,100vw) - 24px)!important;
  margin:0 auto!important;box-sizing:border-box!important;
  overflow-y:auto!important;overflow-x:hidden!important;
  justify-content:flex-start!important;padding:14px!important}
 html body #esInvite .vb-invite canvas{
  width:min(240px,68vw,36vh)!important;height:auto!important;
  max-width:100%!important;flex:none}
 html body #esInvite .vb-link{max-width:100%;overflow-wrap:anywhere;
  word-break:break-word;text-align:center}
 html body #esInvite .vb-row{display:grid!important;
  grid-template-columns:1fr;width:100%;max-width:100%;gap:8px}
 @media (min-width:480px){
  html body #esInvite .vb-row{grid-template-columns:1fr 1fr 1fr}}
 html body #esInvite .vb-row button{min-width:0!important;width:100%;
  white-space:normal;overflow-wrap:anywhere}
 /* Chat-overlay: kaart en invoer binnen beeld */
 html body #esChat .card{width:min(620px,calc(var(--app-breedte,100vw) - 24px));
  margin:0 auto;box-sizing:border-box;min-width:0}
 html body #chatform{min-width:0}
 html body #chatform input{min-width:0}
 /* ---------- Lobby-codekaart compact ---------- */
 html body #lqLobbyKop,html body #lobby>.card.hero{
  flex:none!important;height:auto!important;min-height:0!important;
  max-height:none!important;padding:7px 10px!important;margin:0!important;
  justify-content:flex-start!important;overflow:hidden!important}
 html body #roomInvite{display:grid!important;
  grid-template-columns:auto minmax(0,1fr) auto;align-items:center;
  gap:8px;width:100%;min-width:0}
 html body #roomInvite .roomcode{font-size:24px!important;
  letter-spacing:4px!important;white-space:nowrap}
 html body #roomInvite #esDeelKnop{justify-self:start;white-space:nowrap}
 html body #roomInvite #leave{justify-self:end;white-space:nowrap;
  margin-left:0!important}
 html body #lqLobbyKop .status{margin:2px 0 0!important}
 /* QR-inhoud hoort nooit in de codekaart te blijven staan */
 html body #roomInvite #vbInvite{display:none!important}
 /* ---------- Lobby: niets onder de vaste balken ---------- */
 html body[data-inroom]:not([data-ingame]) #lobby{
  padding-bottom:calc(var(--lq-balken-hoogte,132px) + 28px)!important;
  scroll-padding-bottom:calc(var(--lq-balken-hoogte,132px) + 28px)!important}
 html body #rnFeest,html body #rhOudjaar{
  scroll-margin-bottom:calc(var(--lq-balken-hoogte,132px) + 20px);
  margin-bottom:12px!important;max-width:100%;box-sizing:border-box}
 /* Vaste balken ook op gemeten breedte, gecentreerd */
 html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
  left:calc(var(--app-links,0px) + 10px)!important;right:auto!important;
  width:calc(var(--app-breedte,100vw) - 20px)!important;
  max-width:620px!important;margin:0 auto!important;box-sizing:border-box}
 @media (min-width:660px){
  html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
   left:calc(var(--app-links,0px) + (var(--app-breedte,100vw) - 620px)/2)!important}}
 /* ---------- Feestdag-decoratie: zacht en langs de randen ---------- */
 html body #rnDecor{left:var(--app-links,0px)!important;
  top:var(--app-top,0px)!important;
  width:var(--app-breedte,100vw)!important;
  height:var(--app-hoogte,100svh)!important;z-index:2!important}
 html body .rn-vlok{font-size:14px!important;opacity:.38!important;
  filter:saturate(.85)}
 html body .rn-vlok:nth-child(odd){left:2%!important}
 html body .rn-vlok:nth-child(even){left:93%!important}
 html body .rn-vlok:nth-child(3n){left:6%!important}
 html body .rn-vlok:nth-child(4n){left:89%!important}
 /* Geo-pin-hulp als volle regel, niet in de knoppenrij gepropt */
 html body #rpPinHulp{flex:1 1 100%;order:-1}
 html body #panoActions{flex-wrap:wrap}`;
 document.head.appendChild(st);

 // QR-inhoud altijd naar de overlay verplaatsen, ook als hij
 // pas na het openen wordt aangemaakt.
 const verplaatsQr=()=>{
  try{
   const inv=document.getElementById("vbInvite");
   const overlay=document.getElementById("esInvite");
   if(inv&&overlay&&inv.parentElement!==overlay)overlay.appendChild(inv);
  }catch(e){}
 };
 verplaatsQr();
 try{
  let qGepland=false;
  const waarnemer=new MutationObserver(()=>{if(qGepland)return;
   qGepland=true;setTimeout(()=>{qGepland=false;verplaatsQr()},60)});
  waarnemer.observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 document.addEventListener("click",e=>{
  const knop=e.target?.closest?.("#esDeelKnop,#lqTafelDeel");
  if(knop){meet();verplaatsQr()}
 },true);

 // Overlays sluiten met Escape en tik op de achtergrond.
 document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  document.querySelectorAll(".es-overlay.es-open,.rb-overlay.rb-open")
   .forEach(o=>o.classList.remove("es-open","rb-open"));
  document.querySelector(".rj-overlay")?.remove();
 });
 document.addEventListener("click",e=>{
  if(e.target?.classList?.contains("es-overlay"))
   e.target.classList.remove("es-open");
 });
}
const RONDE_Q_JS="("+rondeQClient.toString()+")();";
