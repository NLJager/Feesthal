// ============================================================
// RONDE DP — Waar ben ik? bevestiging vragen (Frank 02-01).
// Na pin kiezen + Bevestig: eerst "Weet je het zeker?" als
// er nog >8s op de klok staat, zodat je nog een andere plek
// kunt kiezen. Bij <=8s direct bevestigen zoals voorheen
// (geen extra tik als de tijd dringt).
// Client-only tot definitief: deze laag verstuurt zelf
// niets, raakt de timer niet aan (klok loopt gewoon door,
// incl. de bestaande auto-pin op T-2s in pano) en laat de
// bestaande Bevestig-knop het enige pin-verkeer doen:
// <=8s door de klik ongemoeid door te laten, definitief
// door diezelfde knop één keer programmatisch te klikken
// (pin-coordinaten leven in pano's closure, dus hergebruik
// van de bestaande route is ook de enige juiste pin).
// Annuleren ("Andere plek") sluit alleen het kaartje en
// zet de kaart groot via de bestaande thumbnail-route,
// zodat de pin direct verplaatst kan worden.
// ============================================================
function rondeDpClient(){
 if(window.__fhDp)return;window.__fhDp=true;
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="dpCss";
 // Karig kaartje exact midden in de gemeten viewport
 // (--dg-* van DG, fallback svh/vw): timer/pill staan
 // bovenin (top 8px, ~36px hoog), thumbnail/acties onderin
 // (onderkant 12px, 62/52px hoog). Kaartje is ~114px hoog,
 // dus bij elke telefoonschermhoogte (>=330px landschap)
 // blijft de bovenrand onder de pill/timer en de onderrand
 // boven thumbnail/acties: geen overlap met alle drie.
 css.textContent=`
 #dpBevestig{position:fixed!important;z-index:40!important;
  left:calc(var(--dg-links,0px) + var(--dg-breedte,100vw)/2)!important;
  top:calc(var(--dg-top,0px)
   + min(var(--dg-hoogte,100svh),100dvh)/2)!important;
  transform:translate(-50%,-50%)!important;
  box-sizing:border-box!important;
  width:min(320px,calc(var(--dg-breedte,100vw) - 32px))!important;
  margin:0!important;padding:14px!important;text-align:center!important;
  background:#10121bf2!important;color:#fff!important;
  border:1px solid #ffffff55!important;border-radius:18px!important;
  box-shadow:0 14px 40px #000c!important}
 #dpBevestig .dp-vraag{margin:0 0 10px!important;
  font-size:17px!important;font-weight:900!important;line-height:1.25!important}
 #dpBevestig .dp-knoppen{display:flex!important;gap:8px!important}
 #dpBevestig button{flex:1 1 0!important;min-width:0!important;
  min-height:52px!important;margin:0!important;padding:10px 8px!important;
  border-radius:999px!important;font-weight:900!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important}
 #dpBevestig .dp-ja{background:var(--accent,#ff8c1a)!important;
  color:#1a1206!important;border:1px solid #ffffff55!important}
 #dpBevestig .dp-nee{background:transparent!important;color:#fff!important;
  border:1px solid #ffffff88!important;box-shadow:none!important}
 #dpBevestig button:disabled{opacity:.55!important}
 @media (max-height:420px){
  #dpBevestig{padding:10px!important}
  #dpBevestig .dp-vraag{margin-bottom:8px!important;font-size:15px!important}
  #dpBevestig button{min-height:44px!important}}`;
 document.head.appendChild(css);

 let overlay=null,bewaker=null,doorlaten=false;

 const spel=()=>{
  try{
   const g=(typeof state!=="undefined")?state?.game:null;
   return g?.id==="pano"?g:null;
  }catch(e){return null}
 };
 const alVast=g=>{
  try{
   return !!(g&&(g.revealed
    ||(typeof playerId!=="undefined"&&g.guesses?.[playerId])));
  }catch(e){return !!(g&&g.revealed)}
 };
 // Resterende tijd in ms, of null als onbekend/vastgelegd.
 // Klok nog niet gestart (foto laadt) = volle tijd over.
 const restMs=()=>{
  const g=spel();
  if(g){
   if(alVast(g))return null;
   if(!g.klokGestart)return Infinity;
   if(Number.isFinite(g.endsAt)){
    const nu=window.__fhServerNu?window.__fhServerNu():Date.now();
    return g.endsAt-nu;
   }
  }
  // Fallback zonder state: de zichtbare timertekst.
  const tekst=$("panoClock")?.textContent||"";
  if(/laden/i.test(tekst))return Infinity;
  const m=tekst.match(/(\d+)\s*s\b/);
  return m?Number(m[1])*1000:null;
 };

 const sluit=()=>{
  if(bewaker!==null){clearInterval(bewaker);bewaker=null}
  overlay?.remove?.();overlay=null;
 };
 // Kaart groot via de bestaande wisselroute: pointerdown
 // op de kaart-thumbnail laat pano zelf modus=kaart zetten
 // (incl. zijn 900ms tik-onderdrukking, net als handmatig
 // op de thumbnail tikken). Al in kaartmodus: niets doen,
 // pin is dan direct verplaatsbaar.
 const naarKaart=()=>{
  const stage=$("panoStage"),wrap=$("panoMapWrap");
  if(!stage||!wrap||stage.dataset?.modus==="kaart")return;
  try{
   const Ev=typeof PointerEvent!=="undefined"?PointerEvent:Event;
   wrap.dispatchEvent(new Ev("pointerdown",{bubbles:true}));
  }catch(e){
   try{wrap.dispatchEvent(new Event("pointerdown",{bubbles:true}))}
   catch(err){}
  }
 };

 const toon=()=>{
  if(overlay)return; // herhaalde Bevestig-tik: zelfde vraag
  const g=spel();
  const sleutel=g?String(g.startedAt)+":"+g.round:null;
  let gedaan=false;
  const kaart=document.createElement("div");
  kaart.id="dpBevestig";
  kaart.setAttribute?.("role","alertdialog");
  kaart.setAttribute?.("aria-label","Weet je het zeker?");
  const vraag=document.createElement("p");
  vraag.className="dp-vraag";vraag.textContent="Weet je het zeker?";
  const rij=document.createElement("div");rij.className="dp-knoppen";
  const nee=document.createElement("button");
  nee.type="button";nee.className="dp-nee";nee.textContent="Andere plek";
  const ja=document.createElement("button");
  ja.type="button";ja.className="dp-ja";ja.textContent="Ja, bevestig";
  nee.onclick=()=>{if(gedaan)return;gedaan=true;sluit();naarKaart()};
  ja.onclick=()=>{
   if(gedaan)return;gedaan=true; // dubbele tik = nog steeds 1x
   ja.disabled=true;nee.disabled=true;
   const knop=$("panoSubmit");
   sluit();
   // Bestaande confirm-route exact een keer: onze eigen
   // capture-onderschepping laat deze klik door (doorlaten),
   // pano's handler verstuurt de actuele pin. Knop weg of
   // uitgeschakeld (ronde al vast/onthuld): niets sturen.
   if(knop&&!knop.disabled){
    doorlaten=true;
    try{knop.click()}finally{doorlaten=false}
   }
  };
  rij.appendChild(nee);rij.appendChild(ja);
  kaart.appendChild(vraag);kaart.appendChild(rij);
  document.body.appendChild(kaart);
  overlay=kaart;
  // Timer loopt door terwijl de vraag openstaat: onthulling,
  // vastgelegde pin (o.a. auto-pin op T-2s), nieuwe ronde of
  // spel weg = kaartje stil sluiten, nooit alsnog versturen.
  bewaker=setInterval(()=>{
   const nu=spel();
   if(!$("panoStage")||!$("panoSubmit")||alVast(nu)
    ||(sleutel&&nu&&String(nu.startedAt)+":"+nu.round!==sleutel))
    sluit();
  },250);
 };

 // Capture op window: voor pano's eigen knop-handler.
 // >8s: klik tegenhouden (er gaat niets naar de server) en
 // vragen. <=8s of onbekend/vast: ongemoeid doorlaten,
 // bestaande route bevestigt direct zoals voorheen.
 window.addEventListener("click",e=>{
  if(doorlaten)return;
  const knop=e.target?.closest?.("#panoSubmit")
   ||(e.target?.id==="panoSubmit"?e.target:null);
  if(!knop||knop.disabled)return;
  const rest=restMs();
  if(rest===null||rest<=8000)return;
  e.preventDefault?.();e.stopPropagation?.();
  toon();
 },true);
 window.addEventListener?.("keydown",e=>{
  if(overlay&&e.key==="Escape"){sluit();naarKaart()}
 });
}
const RONDE_DP_JS="("+rondeDpClient.toString()+")();";
