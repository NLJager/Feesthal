// ============================================================
// RONDE CR — Frank: Rad in de chat opent achter de chat.
// "Als ik op rad klik in de chat, moet ik eerst de chat
// sluiten om het rad ervoor te krijgen. Dit is ook zo bij
// de andere 3" (Compliment, Tafelkaart, Eretitel).
// Oorzaak: ronde AH zet #esChat op z-index 96, de vier
// plezier-sheets zijn .es-overlay met z-index 70.
// Fix: 1) actieknop sluit de chat automatisch, 2) sheets
// z-index 97, dus resultaat altijd voorop.
// ============================================================
function rondeCrClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="crCss";
 css.textContent=`
 html body #plCompliment,html body #plTafelkaart,
 html body #plRad,html body #plEretitel{z-index:97!important}`;
 document.head.appendChild(css);
 const KNOPPEN=["plComplimentKnop","plTafelkaartKnop",
  "plRadKnop","plEretitelKnop"];
 const sluitChat=()=>{try{$("esChat")?.classList?.remove("es-open")}catch(e){}};
 // Capture: chat dicht vóór de sheet opent, ook als de
 // tafelknoppen de plezierknop programmatisch klikken.
 document.addEventListener("click",e=>{
  try{
   const knop=e.target?.closest?.("button");
   if(knop&&KNOPPEN.includes(knop.id))sluitChat();
  }catch(err){}
 },true);
 // Vangnet: opent een sheet toch terwijl chat open is
 // (andere route), dan sluit de chat alsnog.
 const SHEETS=["plCompliment","plTafelkaart","plRad","plEretitel"];
 try{
  const obs=new MutationObserver(()=>{
   if(SHEETS.some(id=>$(id)?.classList?.contains("es-open")))sluitChat();
  });
  SHEETS.forEach(id=>{const s=$(id);
   if(s)obs.observe(s,{attributes:true,attributeFilter:["class"]})});
 }catch(e){}
}
const RONDE_CR_JS="("+rondeCrClient.toString()+")();";
