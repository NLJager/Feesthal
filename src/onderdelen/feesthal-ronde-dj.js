// ============================================================
// RONDE DJ — Waar ben ik? onthulling pixel-fixes uit Franks
// Android-screenshots (na DG): ? rechtsboven nog zichtbaar,
// pill "Wereld · …" afgekapt zonder ronde, Leaflet-
// attributie rechts afgekapt, pin-tooltip rechts afgekapt.
//
// Root cause van de eerste drie: NIET de CSS van DD/DG, maar
// hun JS draaide nooit. Beide schoon()-functies zetten
// bezig=true, deden bij "nog geen stage" een vroege return
// bínnen de try en sloegen zo bezig=false over. De app
// start altijd in de lobby (geen #panoStage), dus DD en DG
// waren vanaf de eerste aanroep voorgoed dood: dg-pano
// kwam er nooit (alle DG-CSS inactief, ? nooit uit de DOM,
// pill nooit herschreven), DD herschreef de pill nooit
// (originele "🌍 Wereld · Ronde x / y" bleef staan en werd
// door DD-CSS max-width 66%-28px + ellipsis afgekapt) en
// de attributie bleef op de DD-plek staan (absolute binnen
// Leaflets hoek-container = rechts afgekapt). Alleen CY
// (geen vroege return) en de kale CSS van DD/CY werkten.
// De tests misten dit omdat hun fake DOM mét stage startte;
// de echte lobby->spel-route werd nooit gesimuleerd.
// Fix aan de bron: bezig-reset in finally in DD en DG,
// ?/banner-CSS in DG alleen op cy-pano gesleuteld, en
// regressietests (ronde-dj.test.js) die zonder stage
// starten. LET OP coordinator: DH (podium) heeft exact
// hetzelfde bezig-patroon met vroege return — niet in
// deze laag aangeraakt, wel dezelfde one-line fix nodig.
//
// Vierde symptoom (pin-tooltip rechts afgekapt) was nog
// nergens gefixt: drawReveal (pano) bindt de eigen pin
// permanent met direction:"top", Leaflet centreert de
// tooltip op de pin, fitBounds-padding is maar 30px en
// .pano-vak/#gameContent clippen met overflow:hidden.
// Pin bij de rechterrand = halve tooltip buiten beeld.
// Deze laag klemt elke Leaflet-tooltip binnen de stage
// (10px marge links/rechts, onder de pill/clock bovenin)
// via marginLeft/marginTop — Leaflets eigen transform
// blijft ongemoeid — en schuift het pijltje mee terug
// boven de pin (--dj-shift). Klemmen gebeurt in de
// observer-microtask (vóór paint) bij verschijnen en bij
// elke style-mutatie van de tooltip zelf (pan/zoom zet
// Leaflets transform opnieuw), plus resize/orientatie.
// Alleen clientlaag, ná DG/DH/DI, vóór GAMEFLOW/AL.
// Geen Henk/chat tijdens spel, alleen de 3 spellen.
// ============================================================
function rondeDjClient(){
 if(window.__fhDj)return;window.__fhDj=true;
 const css=document.createElement("style");css.id="djCss";
 css.textContent=`
 /* Pin-tooltip: zelfde donkere pill als timer/score,
    nooit breder dan de stage min 24px, lange naam/km
    wrapt i.p.v. afkappen */
 html body.cy-pano #panoStage .leaflet-tooltip{
  box-sizing:border-box!important;
  max-width:calc(var(--dg-breedte,100vw) - 24px)!important;
  white-space:normal!important;text-align:center!important;
  overflow-wrap:break-word!important;
  padding:5px 9px!important;border-radius:999px!important;
  background:#10121bf2!important;color:#fff!important;
  border:1px solid #ffffff55!important;
  box-shadow:0 6px 18px #000a!important;
  font-size:12px!important;font-weight:700!important;
  line-height:1.3!important;pointer-events:none!important}
 /* Pijltje blijft boven de pin als de tooltip geklemd is:
    --dj-shift = toegepaste marginLeft, dus pijl schuift
    exact evenveel terug. Kleur = pill-achtergrond. */
 html body.cy-pano #panoStage .leaflet-tooltip-top:before{
  left:calc(50% - var(--dj-shift,0px))!important;
  border-top-color:#10121bf2!important}
 html body.cy-pano #panoStage .leaflet-tooltip-bottom:before{
  left:calc(50% - var(--dj-shift,0px))!important;
  border-bottom-color:#10121bf2!important}
 html body.cy-pano #panoStage .leaflet-tooltip-left:before{
  border-left-color:#10121bf2!important}
 html body.cy-pano #panoStage .leaflet-tooltip-right:before{
  border-right-color:#10121bf2!important}`;
 document.head.appendChild(css);

 // Eén tooltip binnen de stage klemmen. Rect bevat de
 // huidige inline margin al; reken daarom vanuit de
 // ongeklemde positie (rect min margin) en zet alleen
 // een nieuwe margin als die echt verandert (anders
 // triggert onze eigen style-mutatie een observer-lus).
 const klem=el=>{
  try{
   const stage=document.getElementById("panoStage");
   if(!stage||!el?.getBoundingClientRect)return;
   const s=stage.getBoundingClientRect();
   const r=el.getBoundingClientRect();
   if(!(s.width>0&&r.width>0))return;
   const nuX=parseFloat(el.style.marginLeft)||0;
   const nuY=parseFloat(el.style.marginTop)||0;
   // Horizontaal: 10px lucht tot beide stage-randen.
   // Past hij niet (breder dan stage-20, CSS-cap voorkomt
   // dat normaal), dan links uitlijnen op +10.
   let dx=0;
   const links=r.left-nuX,rechts=r.right-nuX;
   if(rechts+dx>s.right-10)dx=(s.right-10)-rechts;
   if(links+dx<s.left+10)dx=(s.left+10)-links;
   dx=Math.round(dx);
   // Verticaal: onder pill/clock (8+~36px) blijven en
   // boven de stage-onderrand; pin zelf blijft zichtbaar
   // omdat alleen de tooltip schuift.
   let dy=0;
   const boven=r.top-nuY,onder=r.bottom-nuY;
   if(boven+dy<s.top+52)dy=(s.top+52)-boven;
   if(onder+dy>s.bottom-10)dy=(s.bottom-10)-onder;
   dy=Math.round(dy);
   if(dx!==nuX){
    el.style.marginLeft=dx+"px";
    el.style.setProperty?.("--dj-shift",dx+"px");
   }
   if(dy!==nuY)el.style.marginTop=dy+"px";
  }catch(e){}
 };
 const klemAlle=()=>{
  document.querySelectorAll?.("#panoStage .leaflet-tooltip")
   .forEach(klem);
 };

 // Alleen tooltip-mutaties: verschijnen (onthulling/tik)
 // en style-wijzigingen van de tooltip zelf (Leaflet
 // herpositioneert bij pan/zoom/fitBounds-animatie).
 // Kaarttegels muteren ook style, die filteren we weg
 // op class-check vóór er iets gebeurt.
 const relevant=muts=>{
  const uit=[];
  for(const m of muts){
   const doel=m.target;
   if(doel?.nodeType===1
    &&doel.classList?.contains("leaflet-tooltip"))
    uit.push(doel);
   for(const n of m.addedNodes||[]){
    if(!n||n.nodeType!==1)continue;
    if(n.classList?.contains("leaflet-tooltip"))uit.push(n);
    n.querySelectorAll?.(".leaflet-tooltip")
     .forEach(el=>uit.push(el));
   }
  }
  return uit;
 };
 try{
  new MutationObserver(muts=>{
   // Dubbele meldingen per tooltip in één batch: één keer
   // klemmen is genoeg, rect is dan al de eindstand.
   [...new Set(relevant(muts))].forEach(klem);
  }).observe(document.body,{childList:true,subtree:true,
   attributes:true,attributeFilter:["style","class"]});
 }catch(e){}
 try{
  window.addEventListener?.("resize",klemAlle);
  window.visualViewport?.addEventListener?.("resize",klemAlle);
  window.addEventListener?.("orientationchange",()=>{
   setTimeout(klemAlle,60);setTimeout(klemAlle,300);
  });
 }catch(e){}
 klemAlle();
}
const RONDE_DJ_JS="("+rondeDjClient.toString()+")();";
