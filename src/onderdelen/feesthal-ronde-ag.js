// ============================================================
// RONDE AG — Startscherm + join-flow (parallelle bugjacht):
// 1. Code privé na verlaten: veld leeg, ?kamer= uit de URL,
//    joinvak dicht. Vroeger bleef een getypte/link-code staan.
// 2. Handmatig typen joint niet meer vanzelf bij de 4e letter
//    (typfout = verkeerde kamer); Meedoen is de bewuste tik.
//    QR/link met bekende naam blijft direct joinen.
// 3. Naam leeg bij host/join: focus + scroll naar naamveld,
//    fout zichtbaar in plaats van dode knop.
// 4. Karakterkeuze onmiskenbaar: aria-pressed, dikke ring,
//    labels wrappen in plaats van afkappen/glitchen.
// 5. Opera-maten: CTA-balk binnen gemeten hoogte, tegels
//    min 48px, geen horizontale overflow.
// Alleen start/join; geen nieuwe spellen.
// ============================================================
function rondeAgClient(){
 const $=id=>document.getElementById(id);
 if(!$("agStijl")){
  const st=document.createElement("style");st.id="agStijl";
  st.textContent=`
  html body #setup{overflow-x:hidden!important}
  html body #avatarGrid{gap:8px!important}
  html body #setup button.avatar-choice{min-height:56px!important;
   min-width:0!important;overflow:hidden}
  html body #setup button.avatar-choice span{white-space:normal!important;
   overflow:visible!important;text-overflow:clip!important;
   overflow-wrap:anywhere;line-height:1.1}
  html body #setup button.avatar-choice.selected{
   outline:3px solid var(--gold,#f0c77e)!important;outline-offset:-3px;
   box-shadow:0 0 0 2px #0008,0 0 18px #f0c77e66!important}
  html body #setup button.avatar-choice:not(.selected){opacity:.72}
  html body #selCtaBalk{max-width:min(620px,calc(100vw - 16px))!important;
   box-sizing:border-box}
  html body #selCtaBalk button{min-width:0;overflow-wrap:anywhere}
  html body #setup #joinBox input{min-width:0}
  html body #setup #error{min-height:18px;font-weight:700}
  @media (max-height:640px){
   html body #setup button.avatar-choice{min-height:48px!important}
  }`;
  document.head.appendChild(st);
 }

 // Karakterkeuze: aria-pressed altijd gelijk aan .selected.
 function agSyncAvatars(){
  document.querySelectorAll("#avatarGrid .avatar-choice").forEach(b=>{
   const aan=b.classList.contains("selected");
   b.setAttribute("aria-pressed",aan?"true":"false");
   b.setAttribute("aria-label",(b.textContent||"").trim()+(aan?" (gekozen)":""));
  });
 }
 $("avatarGrid")?.addEventListener?.("click",()=>setTimeout(agSyncAvatars,0));
 agSyncAvatars();

 // Naam leeg: geen dode knop, maar focus + uitleg.
 function agNaamCheck(e){
  const naam=$("name");
  if(naam&&!naam.value.trim()){
   e?.preventDefault?.();e?.stopImmediatePropagation?.();
   const fout=$("error");
   if(fout)fout.textContent="Vul eerst je spelersnaam in.";
   naam.scrollIntoView?.({behavior:"smooth",block:"center"});
   setTimeout(()=>naam.focus?.({preventScroll:true}),120);
   return false;
  }
  return true;
 }
 ["create","join"].forEach(id=>{
  $(id)?.addEventListener?.("click",agNaamCheck,true);
 });

 // Handmatig typen: sanitizen, maar niet auto-joinen.
 // Capture op joinBox stopt de oude auto-submit-listener op
 // het veld zelf; de Meedoen-knop blijft werken.
 $("joinBox")?.addEventListener?.("input",e=>{
  if(e.target?.id!=="roomcode")return;
  e.stopPropagation();
  e.target.value=(e.target.value||"").toUpperCase()
   .replace(/[^A-HJ-NP-Z]/g,"").slice(0,4);
  e.target.dataset.rzGetypt="1";
 },true);
 // Enter in codeveld = bewust meedoen.
 $("roomcode")?.addEventListener?.("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();$("join")?.click?.();}
 });

 // Code privé na verlaten / terug op startscherm.
 function agPriveStart(){
  const veld=$("roomcode");
  if(veld){veld.value="";delete veld.dataset.rzGetypt;}
  document.body.classList.remove("rz-join-open");
  $("joinBox")?.classList.add("hidden");
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  try{
   const u=new URL(location.href);
   if(u.searchParams.has("kamer")||u.searchParams.has("code")){
    u.searchParams.delete("kamer");u.searchParams.delete("code");
    history.replaceState(null,"",u.pathname+(u.search||"")+(u.hash||""));
   }
  }catch(e){}
 }
 // Verlaten-knoppen (home/verlaten) wissen de code direct.
 document.addEventListener?.("click",e=>{
  const b=e.target?.closest?.("#leave,#lqStartKnop,[data-ag-verlaat]");
  if(b)setTimeout(agPriveStart,60);
 },true);
 // Vangnet: setup weer zichtbaar terwijl we niet in een kamer
 // zitten en er geen verse join-link is -> code weg.
 let agWasInRoom=document.body.hasAttribute("data-inroom");
 setInterval(()=>{
  if(document.hidden)return;
  const inRoom=document.body.hasAttribute("data-inroom");
  const setupZichtbaar=$("setup")&&!$("setup").classList.contains("hidden");
  if(agWasInRoom&&!inRoom&&setupZichtbaar)agPriveStart();
  agWasInRoom=inRoom;
 },800);
}
const RONDE_AG_JS="("+rondeAgClient.toString()+")();";
