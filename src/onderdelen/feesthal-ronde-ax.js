// ============================================================
// RONDE AX — telefoon-polish uit audit-restpunten (script bt).
// Onderzoek: web.dev tap-targets (44-48px), gedeelde
// AudioContext + unlock in eerste tik (iOS Safari beperkt
// contexten; 'interrupted' na app-wissel), deelbaar
// eindresultaat als afbeelding (Jackbox/Kahoot-les).
// - Raakvlakken minimaal 44px op coarse pointers, focus-ring.
// - Eén gedeelde AudioContext voor heel Feesthal (singleton
//   bovenop de geluidsmix-wrapper van ronde D), synchroon
//   resume bij eerste echte tik, herarm na achtergrond.
// - Avondalbum als PNG-afbeelding delen/downloaden.
// Client-only, geen extra DO-verkeer. Alleen Franks 3 spellen,
// geen TV-modus.
// ============================================================
function rondeAxClient(){
 const $=id=>document.getElementById(id);

 // ---------- 44px raakvlakken + zichtbare focus ----------
 const st=document.createElement("style");st.id="axStijl";
 st.textContent=`
 @media (pointer:coarse){
  button,[role="button"],input[type="text"],input:not([type]),
  select,textarea{min-height:44px}
  button,[role="button"]{min-width:44px}
 }
 button:focus-visible,a:focus-visible,input:focus-visible,
 [role="button"]:focus-visible{outline:3px solid #fff;
  outline-offset:2px;box-shadow:0 0 0 5px #b45309}`;
 document.head.appendChild(st);

 // ---------- Eén gedeelde AudioContext ----------
 const VorigeAC=window.AudioContext||window.webkitAudioContext;
 let gedeeld=null;
 if(VorigeAC&&!window.__axAudioPatch){
  window.__axAudioPatch=true;
  const Singleton=function(...args){
   if(gedeeld&&gedeeld.state!=="closed")return gedeeld;
   gedeeld=new VorigeAC(...args);
   return gedeeld;
  };
  Singleton.prototype=VorigeAC.prototype;
  window.AudioContext=Singleton;
  if(window.webkitAudioContext)window.webkitAudioContext=Singleton;
  // Unlock synchroon in de eerste echte tik (vóór elke await
  // elders): iOS geeft audio alleen vrij in een user-gesture.
  const ontgrendel=()=>{
   if(!gedeeld)return;
   if(gedeeld.state!=="running"&&gedeeld.state!=="closed"){
    try{const p=gedeeld.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}
   }
  };
  document.addEventListener("pointerdown",ontgrendel,{passive:true});
  document.addEventListener("touchend",ontgrendel,{passive:true});
  // Na app-wissel/schermvergrendeling kan iOS de context op
  // 'interrupted' zetten; de volgende tik ontgrendelt opnieuw.
  document.addEventListener("visibilitychange",()=>{
   if(!document.hidden)ontgrendel()});
 }

 // ---------- Avondalbum als afbeelding ----------
 const spelers=()=>{try{
  return [...((typeof state!=="undefined"&&state?.players)||[])]
   .sort((a,b)=>(b.score||0)-(a.score||0))}catch(e){return[]}};
 function albumCanvas(){
  const ps=spelers();
  const c=document.createElement("canvas");
  c.width=1080;c.height=1350;
  const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,1350);
  g.addColorStop(0,"#3a1c07");g.addColorStop(1,"#160a01");
  x.fillStyle=g;x.fillRect(0,0,1080,1350);
  x.fillStyle="#f59e0b";x.fillRect(0,0,1080,18);
  x.textAlign="center";
  x.fillStyle="#ffe6c7";
  x.font="900 84px system-ui,sans-serif";
  x.fillText("🏆 Feesthal",540,150);
  x.font="700 40px system-ui,sans-serif";
  x.fillStyle="#fbbf24";
  x.fillText("Avondalbum",540,215);
  const medailles=["🥇","🥈","🥉"];
  let y=330;
  if(!ps.length){
   x.fillStyle="#ffe6c7";x.font="600 42px system-ui,sans-serif";
   x.fillText("Nog geen stand.",540,y);
  }
  ps.slice(0,10).forEach((p,i)=>{
   x.textAlign="left";
   x.fillStyle=i===0?"#f59e0b":"rgba(255,255,255,.10)";
   const h=i===0?104:84;
   x.beginPath();x.roundRect(90,y-58,900,h,24);x.fill();
   x.fillStyle=i===0?"#241407":"#ffe6c7";
   x.font="900 46px system-ui,sans-serif";
   const naam=String(p.name||"Speler").slice(0,18);
   x.fillText((medailles[i]||(i+1)+".")+" "+naam,130,y);
   x.textAlign="right";
   x.fillText(String(p.score||0),950,y);
   y+=h+22;
  });
  x.textAlign="center";
  x.fillStyle="#fbbf24";x.font="700 36px system-ui,sans-serif";
  x.fillText("Waar ben ik? · Teken & Raad · Mr White",540,1240);
  x.fillStyle="#ffe6c7";x.font="600 32px system-ui,sans-serif";
  x.fillText("Klazienaveen wint altijd. 🧹 Henk",540,1300);
  return c;
 }
 async function deelAlbumAfbeelding(){
  const c=albumCanvas();
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));
  if(!blob)return;
  const bestand=new File([blob],"feesthal-avondalbum.png",
   {type:"image/png"});
  try{
   if(navigator.canShare&&navigator.canShare({files:[bestand]})){
    await navigator.share({files:[bestand],
     title:"Feesthal-avondalbum"});
    return;
   }
  }catch(e){if(e?.name==="AbortError")return}
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="feesthal-avondalbum.png";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  window.__fhToast?.("Album bewaard",
   "De afbeelding staat in je downloads.",{duur:3000});
 }
 // ---------- Henk-checklist voor geo-beginners ----------
 // GeoGuessr-guides: rijrichting, schrift, weglijnen en
 // kentekens verraden meer dan landschap. Eén tip tegelijk.
 const GEO_TIPS=[
  "🧹 Henk: aan welke kant rijden de auto's?",
  "🧹 Henk: welke taal of letters zie je op borden?",
  "🧹 Henk: kijk naar weglijnen en paaltjes langs de weg.",
  "🧹 Henk: kleur en vorm van kentekens verraden veel.",
  "🧹 Henk: lantaarnpalen en straatmeubilair zijn land-eigen.",
  "🧹 Henk: natuur + bouwstijl samen, nooit alleen groen.",
  "🧹 Henk: plaatsnamen, domeinen of wegnummers in beeld?"];
 const tip=document.createElement("div");tip.id="axGeoTip";
 tip.style.cssText="position:fixed;left:50%;transform:translateX(-50%);"+
  "bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:66;"+
  "max-width:92vw;background:#241407;color:#ffe6c7;"+
  "border:1px solid #b45309;border-radius:999px;padding:8px 14px;"+
  "font-size:13px;font-weight:800;text-align:center;display:none;"+
  "box-shadow:0 10px 28px #000b";
 document.body.appendChild(tip);
 let tipWeg=false;
 tip.onclick=()=>{tipWeg=true;tip.style.display="none"};
 const tekenTip=()=>{
  let g=null;try{g=(typeof state!=="undefined"&&state?.game)||null}catch(e){}
  const aan=!tipWeg&&g&&(g.id==="pano"||g.id==="geo")&&
   g.phase==="playing"&&!g.revealed;
  if(!aan){tip.style.display="none";return}
  tip.textContent=GEO_TIPS[(g.round||0)%GEO_TIPS.length]+" (tik = weg)";
  tip.style.display="block";
 };
 setInterval(()=>{if(!document.hidden)tekenTip()},1500);

 const zetKnop=()=>{
  if($("axAlbumFoto"))return;
  const doel=$("asAlbum");if(!doel)return;
  const b=document.createElement("button");
  b.id="axAlbumFoto";
  b.textContent="🖼️ Deel album als afbeelding";
  b.onclick=deelAlbumAfbeelding;
  doel.after(b);
 };
 zetKnop();
 setInterval(()=>{if(!document.hidden)zetKnop()},2000);
}
const RONDE_AX_JS="("+rondeAxClient.toString()+")();";
