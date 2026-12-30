// ============================================================
// RONDE CU — Franks screenshots (script cu).
// "Hoek van m'n telefoonscherm is ook afgerond. Verplaats de
// onderste balken een klein beetje omhoog om dit niet te
// laten afkappen. Ze klippen ook een beetje in elkaar.
// Even oefenen werkt niet meer omdat deze niet meer in
// beeld kan."
// 1. Balken omhoog: menubalk 12px boven de onderkant
//    (afgeronde schermhoeken kappen niks meer af), emoji-balk
//    8px daarboven. Was: menu vlak op 0, emoji 62px hoog op
//    -118 => 2px overlap in elkaar. Nu: menu top -70,
//    emoji top -140, ingame emoji top -74.
// 2. Schermen 22px korter zodat niks onder de hogere
//    balken schuift; balkenhoogte-variabele mee (140px).
// 3. Even oefenen volledig in beeld: oefenpaneel vervangt
//    de feestvisual + tip op scherm 1 (die ruimte is er
//    dan), paneel compact en 62px goot rechts zodat pijl/
//    puntjes de 1/3-teller niet overlappen. Tekst niet
//    afgekapt: paneel mag intern scrollen als het moet.
// ============================================================
function rondeCuClient(){
 const css=document.createElement("style");css.id="cuCss";
 css.textContent=`
 /* --- 1. Balken omhoog, geen clip in elkaar --- */
 html body{--cu-onder:max(12px,env(safe-area-inset-bottom,0px));
  --lq-balken-hoogte:140px!important}
 html body[data-inroom] .tabs{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh)
   - 58px - var(--cu-onder))!important}
 html body[data-inroom] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh)
   - 128px - var(--cu-onder))!important}
 html body[data-ingame] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh)
   - 62px - var(--cu-onder))!important}
 html body[data-ingame] #lobby{padding-bottom:86px!important}
 /* --- 2. Lobby-schermen korter: niks onder de balken --- */
 html body.ru-lobby #cmScherm1,html body.ru-lobby #lqTafelKaart{
  height:calc(var(--co-scherm) - 22px)!important;
  min-height:calc(var(--co-scherm) - 22px)!important;
  max-height:calc(var(--co-scherm) - 22px)!important}
 html body.ru-lobby #lobby{
  padding-bottom:calc(var(--lq-balken-hoogte) + 14px)!important;
  scroll-padding-bottom:calc(var(--lq-balken-hoogte) + 14px)!important}
 /* Pijl mee omhoog met de balken, blijft naast tip/oefenen */
 .ru-switch{top:calc(var(--app-top,0px) + var(--app-hoogte,100svh)
  - 284px)!important}
 /* --- 3. Even oefenen volledig in beeld --- */
 #cmScherm1:has(#bcOefen) #coFeest,
 #cmScherm1:has(#bcOefen) #cmTip{display:none!important}
 html body #bcOefen{margin:0 62px 0 0!important;padding:12px!important;
  flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;
  box-sizing:border-box!important}
 html body #bcOefen button{min-height:46px!important;
  font-size:15px!important;padding:7px 12px!important}
 html body #bcOefenFeedback button{width:100%!important}`;
 document.head.appendChild(css);
}
const RONDE_CU_JS="("+rondeCuClient.toString()+")();";
