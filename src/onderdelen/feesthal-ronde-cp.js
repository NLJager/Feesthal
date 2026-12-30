// ============================================================
// RONDE CP — Franks screenshots QHPQ (script cp), kleine fix.
// Mooi, alleen: pijl met puntjes overlapt nog (pijl over de
// Even-oefenen-knop/tafelacties, puntjes over de emoji-balk)
// en helemaal onderaan zit nog een extra balk/strip.
// 1. Pijl+puntjes omhoog in de eigen goot rechts: inhoud
//    (tip, oefenknop, tafelacties) houdt 62px vrij, puntjes
//    eindigen ruim boven de emoji-balk. Niks overlapt.
// 2. Extra balk onderaan weg: tabbalk vlak tegen de onderkant
//    van de gemeten hoogte (geen strip eronder), CTA-balk van
//    het startscherm bestaat niet in een kamer.
// ============================================================
function rondeCpClient(){
 const css=document.createElement("style");css.id="cpCss";
 css.textContent=`
 /* --- 1. Pijl + puntjes in goot, boven emoji-balk --- */
 .ru-switch{top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 216px)!important;
  right:12px!important;gap:6px!important}
 .ru-switch button{width:44px!important;height:44px!important;
  min-height:44px!important}
 #cmScherm1>button{margin-right:62px!important}
 /* --- 2. Geen extra balk/strip onderaan --- */
 html body[data-inroom] #selCtaBalk{display:none!important}
 html body[data-inroom] main{padding-bottom:0!important}
 html body[data-inroom] .tabs{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 58px)!important}
 html body[data-inroom] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 118px)!important}
 html body[data-ingame] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 54px)!important}`;
 document.head.appendChild(css);
}
const RONDE_CP_JS="("+rondeCpClient.toString()+")();";
