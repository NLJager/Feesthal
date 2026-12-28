// ============================================================
// RONDE AE — Lobby/tafel-borging na Franks screenshots:
// 1. Spelers ALTIJD zichtbaar aan de echte visuele tafel:
//    stoelen worden herbouwd als namen ontbreken/verouderd zijn
//    (niet alleen als de tafel helemaal leeg is).
// 2. Geen dubbele info: de spelersstrip is alleen fallback
//    als de tafel faalt; werkt de tafel, dan is de strip weg
//    (warm, 2 schermhoogtes, geen overload).
// 3. Tab-state klopt direct bij klik/paneelwissel, niet pas
//    bij de volgende state-update.
// 4. Eén uitgang: elke "Verlaten"-knop in de lobby weg,
//    het huisje blijft.
// Alleen Franks 3 spellen.
// ============================================================
function rondeAeClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 if(!$("aeStijl")){
  const st=document.createElement("style");st.id="aeStijl";
  st.textContent=`
  .ae-verberg{display:none!important}
  /* Tafelstoelen nooit onder het blad of buiten de kaart */
  html body.ru-lobby .lq-stoel{transform:translate(-50%,-50%)}
  html body.ru-lobby .lq-stoel .lq-naam{white-space:nowrap;overflow:hidden;
   text-overflow:ellipsis;max-width:92px}
  `;
  document.head.appendChild(st);
 }
 function aeTabSync(){
  const actief=document.querySelector(".panel.active")?.id;
  if(!actief)return;
  qsa("[data-tab]").forEach(b=>
   b.classList.toggle("active","panel-"+b.dataset.tab===actief));
 }
 // Direct syncen bij klik en bij paneelwissel (class-mutatie).
 document.addEventListener("click",ev=>{
  if(ev.target?.closest?.("[data-tab]"))setTimeout(aeTabSync,0);
 },true);
 try{
  const obs=new MutationObserver(()=>aeTabSync());
  qsa(".panel").forEach(p=>obs.observe(p,{attributes:true,attributeFilter:["class"]}));
 }catch(e){}
 function aeVerlatenWeg(){
  qsa("button").forEach(b=>{
   if((b.textContent||"").trim()==="Verlaten"&&
      (b.id==="leave"||b.closest("#panel-home")||b.closest(".hero")))
    b.classList.add("ae-verberg");
  });
 }
 function aeStoel(p,i,aantal){
  const hoek=(-90+(360/aantal)*i)*Math.PI/180;
  const stoel=document.createElement("div");
  stoel.className="lq-stoel"+(p?"":" lq-vrij")+
   (p&&p.id===playerId?" lq-ik":"")+(p&&!p.connected?" lq-offline":"");
  if(Math.sin(hoek)<-0.3)stoel.classList.add("lq-boven");
  if(Math.cos(hoek)>0.9)stoel.classList.add("lq-rechts");
  if(Math.cos(hoek)<-0.9)stoel.classList.add("lq-links");
  stoel.style.left=(50+36.5*Math.cos(hoek))+"%";
  stoel.style.top=(50+34*Math.sin(hoek))+"%";
  if(p){
   const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
    ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
   stoel.innerHTML='<div class="lq-portret">'+(p.host?'<span class="lq-kroon">👑</span>':"")+
    (a&&typeof avatarSvg==="function"?avatarSvg(a):"")+'<span class="lq-dot"></span></div>'+
    '<div class="lq-label"><div class="lq-naam">'+escapeHtml(p.name||"Speler")+
    (p.id===playerId?" (jij)":"")+'</div><div class="lq-punten">'+
    (p.host?"Partyleader · ":"")+(p.connected?"Aan tafel":"Even weg")+
    ' · <span class="lq-score">'+(p.score||0)+' punten</span></div></div>';
  }else{
   stoel.innerHTML='<div class="lq-portret">+</div>'+
    '<div class="lq-label"><div class="lq-naam">Vrije stoel</div></div>';
   stoel.setAttribute?.("aria-label","Vrije stoel, nodig een vriend uit");
  }
  return stoel;
 }
 function aeLobby(d){
  aeVerlatenWeg();aeTabSync();
  const spelers=(d?.players||[]).slice(0,12);
  const tafel=$("lqTafel");
  if(!tafel||!spelers.length||d?.game)return;
  // Namen op stoelen controleren: ontbreekt er één, herbouw alles.
  const namen=qsa(".lq-stoel .lq-naam",tafel).map(n=>n.textContent||"");
  const compleet=spelers.every(p=>namen.some(n=>n.includes(p.name||"Speler")));
  if(!compleet){
   qsa(".lq-stoel",tafel).forEach(n=>n.remove?.());
   const aantal=Math.min(12,Math.max(6,spelers.length+2));
   tafel.classList.toggle("lq-veel",aantal>8);
   for(let i=0;i<aantal;i++)tafel.appendChild(aeStoel(spelers[i],i,aantal));
   const sub=$("lqTafelSub");
   if(sub)sub.textContent=spelers.length===1
    ?"1 speler aan tafel · nodig vrienden uit"
    :spelers.length+" spelers aan tafel";
   $("lqTafelKaart")?.classList.remove("lq-laden");
   const hint=$("lqTafelHint");
   if(hint)hint.textContent="Iedereen die binnenkomt, schuift hier aan.";
  }
  // Strip alleen als fallback; tafel compleet = geen dubbele info.
  const strip=$("adSpelers");
  if(strip){
   const nu=qsa(".lq-stoel .lq-naam",tafel).map(n=>n.textContent||"");
   const tafelOk=spelers.every(p=>nu.some(n=>n.includes(p.name||"Speler")));
   strip.style.display=tafelOk?"none":"";
  }
 }
 const aeRenderStateBinnen=renderState;
 renderState=function(d){
  aeRenderStateBinnen(d);
  try{aeLobby(d)}catch(e){console.error("aeLobby",e)}
 };
 aeVerlatenWeg();aeTabSync();
}
const RONDE_AE_JS="("+rondeAeClient.toString()+")();";
