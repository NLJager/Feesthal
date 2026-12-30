// ============================================================
// RONDE DC — Apple-lobby + Henk stil tijdens spel (Frank,
// 30-12, screenshots Michelle iPhone + eigen Android):
// 1) Tafelacties 2e rij half onder emoji-balk op iPhone en
//    "Partyleader ·" peek onder het menu. Oorzaak: balken
//    rekenen met safe-area-inset (iPhone 34px), de lobby-
//    schermen met vaste 12px. Nu rekenen schermen met
//    dezelfde --cu-onder als de balken; Android blijft
//    pixel-identiek, iPhone krijgt exact 20px clearance.
//    clip-path knipt de lobby-scroll boven de balken af,
//    dus geen peek meer onder het menu. Fullscreen is op
//    Apple niet nodig/handig; layout past in Safari-hoogte.
// 2) Henk geen tips/messages tijdens het spelen: bron-fixes
//    in AU/AX/BI/BB/Z/BD + vangnet hieronder dat oude
//    Henk-elementen weghaalt zodra een spel loopt.
// (Kaart/Mapillary-fixes staan in feesthal-pano.js + CY.)
// ============================================================
function rondeDcClient(){
 const css=document.createElement("style");css.id="dcCss";
 css.textContent=`
 html body{--lq-balken-hoogte:calc(128px + var(--cu-onder,12px))!important}
 html body.ru-lobby #cmScherm1,html body.ru-lobby #lqTafelKaart{
  height:calc(var(--co-scherm) - 10px - var(--cu-onder,12px))!important;
  min-height:calc(var(--co-scherm) - 10px - var(--cu-onder,12px))!important;
  max-height:calc(var(--co-scherm) - 10px - var(--cu-onder,12px))!important}
 html body.ru-lobby #lobby{
  padding-bottom:calc(148px + var(--cu-onder,12px))!important;
  scroll-padding-bottom:calc(148px + var(--cu-onder,12px))!important;
  clip-path:inset(0 0 calc(122px + var(--cu-onder,12px)) 0)}`;
 document.head.appendChild(css);
 const schoon=()=>{
  if(!document.body.hasAttribute("data-ingame"))return;
  document.getElementById("auHenk")?.classList?.remove("au-aan");
  document.getElementById("axGeoTip")?.remove();
 };
 setInterval(()=>{if(!document.hidden)schoon()},1200);
}
const RONDE_DC_JS="("+rondeDcClient.toString()+")();";
