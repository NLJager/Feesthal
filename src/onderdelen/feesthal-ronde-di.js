// ============================================================
// RONDE DI — vuurstreak Waar ben ik? (2-1-2027).
// Speler die opeenvolgende rondes binnen 100 km pint krijgt
// 🔥xN bij de onthulling en op podium/ranglijst, vanaf 2.
//
// Onderzoek vooraf:
// - Scoring/afstand: revealPano() in feesthal-pano.js zet per
//   deelnemer g.results[pid]={km (afgerond op 0,1),points,
//   geoPoints,...}; km=null bij geen pin. revealCurrent()
//   (backend) roept revealPano aan en bewaakt g.revealed.
// - Bestaande streak: meerStreak (feesthal-meer.js) telt
//   pano als "raak" bij geoPoints>=2000 en geeft vanaf 3 op
//   rij een combobonus (+100 per extra ronde, max 500) via
//   meerSay-chat. Dat systeem blijft ongemoeid; deze laag
//   geeft GEEN extra punten en stuurt GEEN chat/Henk/tip
//   tijdens het spel — alleen een badge op onthulling en
//   podium. (100 km is in nl-modus ~945 geo, dus geen combo;
//   in europa/wereld telt hij wel mee voor de bestaande
//   combo. Dat is bestaand gedrag, geen dubbele bonus hier.)
// - State: stateMessage stuurt players volledig mee en
//   g.results na onthulling; makePodium bouwt ranking met
//   alleen id/name/avatar/color/score/connected. Daarom:
//   streak op het spelersobject (persisteert in data,
//   overleeft DO-herstart, geen secret nodig), kopie in
//   g.results[pid].vuurStreak voor de onthulling en in
//   ranking[].vuurStreak voor podium/ranglijst.
//
// Regels:
// - Alleen deelnemers van de ronde tellen; wie niet meedeed
//   (later gejoint/weg bij rondestart) houdt zijn streak —
//   zelfde keuze als meerSuccess in feesthal-meer.js.
// - km<=100 (de getoonde, op 0,1 afgeronde afstand) = raak;
//   km>100 of geen pin (km=null) = reset naar 0.
// - Nieuw pano-potje (ronde 0 onthuld) reset eerst iedereen,
//   net als meerStreak. Podium toont de streak alleen als
//   het vorige spel pano was (geen verouderd vuur bij
//   Teken/Mr White-podium).
// - Badge alleen vanaf 2: 🔥x2, 🔥x3, ...
//
// Registratie (ouder doet bouw/eindblok): bouw.mjs VOLGORDE
// "feesthal-ronde-di.js" na df en vóór gameflow/al;
// eindblok APP_LAGEN RONDE_DI_JS op dezelfde plek (+ evt.
// /ronde-di.js-route en APP_REV-bump). Geen serverpatch in
// bestaande bestanden nodig: prototype-wrappers zoals DF.
// ============================================================

if(!FeesthalRoom.prototype.__diToegepast){
FeesthalRoom.prototype.__diToegepast=true;

const DI_MAX_KM=100;   // binnen deze afstand telt de ronde
const DI_MIN_TONEN=2;  // badge pas vanaf 2 op rij

if(typeof FeesthalRoom.prototype.revealPano==="function"){
 const diBaseRevealPano=FeesthalRoom.prototype.revealPano;
 FeesthalRoom.prototype.revealPano=function(){
  const gVoor=this.data?.game;
  const wasOnthuld=!!gVoor?.revealed;
  const uit=diBaseRevealPano.call(this);
  const g=this.data?.game;
  // Alleen één keer tellen per ronde en alleen als er echt
  // resultaten zijn (ontbrekend antwoord = geen reset).
  if(wasOnthuld){
   // Basis bouwde results opnieuw: badge-veld terugzetten
   // zonder opnieuw te tellen.
   if(g?.id==="pano")for(const [pid,r] of
    Object.entries(g.results||{}))
    r.vuurStreak=this.data.players?.[pid]?.vuurStreak||0;
   return uit;
  }
  if(!g||g.id!=="pano"||!g.revealed)return uit;
  const resultaten=g.results||{};
  if(!Object.keys(resultaten).length)return uit;
  if(g.round===0){
   for(const p of Object.values(this.data.players||{})){
    p.vuurStreak=0;p.vuurBeste=0;
   }
  }
  for(const pid of g.participants||[]){
   const p=this.data.players?.[pid];
   const r=resultaten[pid];
   if(!p||!r)continue;
   const raak=Number.isFinite(r.km)&&r.km<=DI_MAX_KM;
   p.vuurStreak=raak?(p.vuurStreak||0)+1:0;
   p.vuurBeste=Math.max(p.vuurBeste||0,p.vuurStreak);
   r.vuurStreak=p.vuurStreak;
  }
  return uit;
 };
}

if(typeof FeesthalRoom.prototype.makePodium==="function"){
 const diBasePodium=FeesthalRoom.prototype.makePodium;
 FeesthalRoom.prototype.makePodium=function(){
  const vorig=this.data?.game;
  // Podium opnieuw bouwen vanaf podium: bestaande vuur-
  // waarden meenemen, anders stript makePodium ze weg.
  const oudVuur={};
  if(vorig?.id==="podium"){
   for(const r of vorig.ranking||[])
    if(Number.isFinite(r.vuurStreak))oudVuur[r.id]=r.vuurStreak;
  }
  const uit=diBasePodium.call(this);
  const g=this.data?.game;
  if(g?.id==="podium"&&Array.isArray(g.ranking)){
   if(vorig?.id==="pano"){
    for(const r of g.ranking)
     r.vuurStreak=this.data.players?.[r.id]?.vuurStreak||0;
   }else if(vorig?.id==="podium"&&Object.keys(oudVuur).length){
    for(const r of g.ranking)
     if(r.id in oudVuur)r.vuurStreak=oudVuur[r.id];
   }
  }
  return uit;
 };
}
}

// ---------- Browserkant: alleen badge, geen tips/Henk ----------
function rondeDiClient(){
 if(window.__fhDi)return;window.__fhDi=true;
 const css=document.createElement("style");css.id="diCss";
 css.textContent=`
  .di-vuur{margin-left:6px;white-space:nowrap;font-weight:800}`;
 (document.head||document.body)?.appendChild(css);

 function badge(rij,n){
  if(!rij||!(n>=2))return;
  if(rij.querySelector?.(".di-vuur"))return;
  const naam=rij.querySelector?.(".player-name,.podium-name")
   ||rij;
  const s=document.createElement("span");
  s.className="di-vuur";
  s.textContent="🔥x"+n;
  s.title=n+" rondes op rij binnen 100 km";
  naam.appendChild(s);
 }
 function versier(){
  try{
   const g=(typeof state!=="undefined")?state?.game:null;
   if(!g)return;
   if(g.id==="pano"&&g.revealed){
    // Zelfde sortering als renderReveal in feesthal-pano.js.
    const entries=Object.entries(g.results||{})
     .sort((x,y)=>(y[1].points||0)-(x[1].points||0));
    const rijen=document.getElementById("panoResults")
     ?.querySelectorAll(".player")||[];
    if(rijen.length===entries.length)
     entries.forEach(([,r],i)=>badge(rijen[i],r.vuurStreak));
   }
   if(g.id==="podium"&&Array.isArray(g.ranking)){
    const r=g.ranking;
    // Podiumkolommen: zelfde volgorde als renderGame (kop).
    const order=r.length<=2?r:[r[1],r[0],r[2]].filter(Boolean);
    const kolommen=document.querySelectorAll?.(".podium-col")
     ||[];
    if(kolommen.length===order.length)
     order.forEach((p,i)=>badge(kolommen[i],p.vuurStreak));
    // Volledige ranglijst (selectie-laag): ranking-volgorde.
    const lijst=document.getElementById("selRanglijst")
     ?.querySelectorAll(".sel-rang-rij")||[];
    if(lijst.length===r.length)
     r.forEach((p,i)=>badge(lijst[i],p.vuurStreak));
   }
  }catch(e){}
 }
 if(typeof renderState==="function"){
  const diBaseState=renderState;
  renderState=function(d){
   diBaseState(d);
   versier();
  };
 }
 // Ranglijst/onthulling kan ná de state-render verschijnen
 // (selectie/dd observers); idempotent opnieuw versieren.
 let gepland=false;
 if(typeof MutationObserver!=="undefined"&&document.body){
  new MutationObserver(()=>{
   if(gepland)return;gepland=true;
   setTimeout(()=>{gepland=false;versier()},30);
  }).observe(document.body,{childList:true,subtree:true});
 }
 versier();
}
const RONDE_DI_JS="("+rondeDiClient.toString()+")();";
