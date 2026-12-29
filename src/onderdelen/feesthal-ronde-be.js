// ============================================================
// RONDE BE — geo-cooldown over kamers heen + onthulling
// synchroon op servertijd (script ca).
// Onderzoek: shuffle-bag/cooldown (GeoGuessr/WorldGuessr),
// synchrone onthulling (Jackbox/Kahoot: één servermoment,
// animatie uit verstreken tijd), scripts bundelen (apart
// migreren, niet vlak voor de stop — zie ITERATIES).
// - Host-telefoon bewaart lokaal welke geo-foto's gezien
//   zijn (alleen foto-sleutel + datum, max 30, verval 60
//   dagen, geen coördinaten/namen). Bij starten van
//   Waar ben ik? gaan de sleutels mee als geoVermijd;
//   server mijdt ze zolang de verse pool het toelaat.
//   Nieuwe kamer = toch verse plekken.
// - Onthullings-badge pulseert in fase op servertijd
//   (klokoffset uit ronde AZ), zodat alle telefoons aan
//   tafel dezelfde beat zien. Reduced-motion: geen puls.
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================
function rondeBeClient(){
 const $=id=>document.getElementById(id);
 const SLEUTEL="fhGeoGezienV1";
 const MAX=30,VERVAL=60*24*3600*1000;

 const lees=()=>{
  try{
   const rauw=JSON.parse(localStorage.getItem(SLEUTEL)||"[]");
   if(!Array.isArray(rauw))return[];
   const nu=Date.now();
   return rauw.filter(x=>x&&typeof x.k==="string"
    &&x.k.length<=300&&Number.isFinite(x.t)
    &&nu-x.t<VERVAL).slice(-MAX);
  }catch(e){return[]}
 };
 const bewaar=lijst=>{
  try{localStorage.setItem(SLEUTEL,
   JSON.stringify(lijst.slice(-MAX)))}catch(e){}
 };
 const markeerGezien=k=>{
  if(!k||typeof k!=="string"||k.length>300)return;
  const lijst=lees().filter(x=>x.k!==k);
  lijst.push({k,t:Date.now()});
  bewaar(lijst);
 };

 // Start van Waar ben ik?: gezien-lijst meesturen.
 // send() is de globale verzendfunctie uit de kop; alleen
 // dit ene bericht krijgt er een veld bij, de rest blijft
 // exact zoals het was.
 try{
  if(typeof send==="function"&&!window.__fhBeSend){
   const origineel=send;
   window.__fhBeSend=true;
   window.send=function(type,data){
    try{
     if(type==="startGame"&&data&&data.gameId==="pano"){
      const vermijd=lees().map(x=>x.k);
      if(vermijd.length)
       data={...data,geoVermijd:vermijd};
     }
    }catch(e){}
    return origineel(type,data);
   };
  }
 }catch(e){}

 // ---------- Onthulling synchroon op servertijd ----------
 let laatsteOnthulling="";
 const toonBadge=()=>{
  if($("beOnthulling"))return;
  const rustig=window.matchMedia
   &&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const serverNu=window.__fhServerNu
   ?window.__fhServerNu():Date.now();
  const badge=document.createElement("div");
  badge.id="beOnthulling";
  badge.textContent="🎉 Onthulling!";
  badge.setAttribute("aria-live","polite");
  badge.style.cssText="position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);"
   +"left:50%;transform:translateX(-50%);z-index:9999;"
   +"background:rgba(20,16,8,.88);color:#ffd76a;"
   +"font-weight:900;font-size:18px;padding:8px 18px;"
   +"border-radius:999px;pointer-events:none;"
   +"box-shadow:0 4px 18px rgba(0,0,0,.35)";
  if(!rustig&&badge.animate){
   // Negatieve delay = animatie start midden in de beat,
   // uitgelijnd op de servertijd: alle telefoons pulseren
   // tegelijk, ook met scheve telefoonklok.
   badge.animate(
    [{transform:"translateX(-50%) scale(1)"},
     {transform:"translateX(-50%) scale(1.12)"},
     {transform:"translateX(-50%) scale(1)"}],
    {duration:900,iterations:3,
     delay:-(serverNu%900),easing:"ease-in-out"});
  }
  document.body.appendChild(badge);
  setTimeout(()=>badge.remove(),2600);
 };

 const werkBij=()=>{
  try{
   if(typeof state==="undefined"||!state||!state.game)return;
   const g=state.game;
   if(g.id==="pano"&&g.current)
    markeerGezien(g.current.imgHoog||g.current.img);
   const onthuld=g.revealed||g.phase==="reveal";
   if(onthuld&&["pano","draw","mrwhite"]
     .includes(g.id)){
    const sleutel=g.id+":"+(g.round??"")+":"
     +(g.startedAt||"");
    if(sleutel!==laatsteOnthulling){
     laatsteOnthulling=sleutel;
     toonBadge();
    }
   }
  }catch(e){}
 };
 werkBij();
 setInterval(()=>{if(!document.hidden)werkBij()},400);
}
const RONDE_BE_JS="("+rondeBeClient.toString()+")();";
