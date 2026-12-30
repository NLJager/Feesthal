// ============================================================
// RONDE DA — kamercode bovenaan (Frank, 30-12): "Als je de
// partycode wil invoeren staat de tekst nu beneden aan de
// pagina, dit zorgt voor het probleem dat je de tekst dan
// niet lezen kan door het toetsenbord, verplaats de code
// die je invoert hierom naar boven."
// Het codevak stond direct boven de CTA-balk onderaan; zodra
// het toetsenbord opent, valt het erachter. Nu: het vak
// staat vast bovenaan het scherm (binnen de gemeten
// visualViewport-top), dus code + foutmelding blijven altijd
// leesbaar boven het toetsenbord. Ook in de DOM verhuist het
// vak naar het begin van het startscherm. Geen scroll, geen
// refocus: de CW-joinroute blijft onaangeroerd werken.
// ============================================================
function rondeDaClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="daCss";
 css.textContent=`
 html body.cn-join-open:not([data-inroom]) #setup #joinBox{
  position:fixed!important;
  top:calc(var(--app-top,0px) + 10px)!important;
  left:12px!important;right:12px!important;
  width:auto!important;max-width:560px!important;
  margin:0 auto!important;z-index:90!important;
  box-shadow:0 18px 48px rgba(0,0,0,.55)!important}
 html body[data-inroom] #setup #joinBox{display:none!important}`;
 document.head.appendChild(css);
 // Ook echt bovenaan in de pagina, niet alleen visueel:
 // eerste element van het startscherm, boven de karakterkaart.
 const box=$("joinBox"),setup=$("setup");
 if(box&&setup&&setup.firstElementChild!==box)
  setup.insertBefore(box,setup.firstElementChild);
}
const RONDE_DA_JS="("+rondeDaClient.toString()+")();";
