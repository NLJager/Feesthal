// ============================================================
// RONDE CW — verkeerde code liep NOG vast (Frank, 30-12).
// Oorzaak: de foutroute vocht met zichzelf. Basis-join zette
// de fout in #error; daarop scrollden meerdere lagen smooth
// naar de fout/het veld (selectie + ronde-an), ronde-cv
// scrollde + focuste + selecteerde opnieuw, toetsenbord en
// visualViewport-resizes eroverheen op Opera: scherm vast,
// code niet te wijzigen.
// Fix: deze laag neemt de hele join-route over (capture,
// vóór cn/cv/basis). Eigen fetch met timeout, eigen fout
// in het codevak, #error blijft leeg (geen scroll/toast-
// observers), GEEN scrollIntoView en GEEN refocus na een
// fout. Veld blijft bewerkbaar, knop altijd weer aan,
// opnieuw joinen met gecorrigeerde code werkt direct.
// ============================================================
function rondeCwClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="cwCss";
 css.textContent=`
 #cwCodeFout{display:none;font-weight:800;color:#ffb4b4;
  background:rgba(120,20,20,.45);border:1px solid rgba(255,140,140,.6);
  border-radius:12px;padding:9px 12px;text-align:center}
 #cwCodeFout.cw-aan{display:block}`;
 document.head.appendChild(css);
 let bezig=false;
 const foutEl=()=>{
  let f=$("cwCodeFout");
  if(!f){
   f=document.createElement("div");f.id="cwCodeFout";
   f.setAttribute?.("role","alert");
   $("joinBox")?.appendChild?.(f);
  }
  return f;
 };
 const toonFout=tekst=>{
  const f=foutEl();
  if(f){f.textContent=tekst;f.classList.add("cw-aan")}
  // #error leeg houden: geen scroll/toast-observers triggeren.
  const e=$("error");if(e&&e.textContent)e.textContent="";
  const veld=$("roomcode");
  if(veld){veld.disabled=false;veld.readOnly=false}
  const join=$("join");if(join)join.disabled=false;
 };
 const wisFout=()=>$("cwCodeFout")?.classList?.remove("cw-aan");
 const openVeld=()=>{
  const box=$("joinBox"),balk=$("selCtaBalk");
  if(!box)return;
  document.body.classList.add(
   "rz-join-open","cm-join-open","cn-join-open");
  box.classList.remove("hidden");
  const kop=box.querySelector?.("h2");
  if(kop)kop.textContent="Vul de kamercode in";
  if(balk&&box.nextElementSibling!==balk)balk.before?.(box);
 };
 async function probeerJoin(){
  if(bezig||document.body.hasAttribute("data-inroom"))return;
  const veld=$("roomcode"),join=$("join");
  if(!veld)return;
  const code=(veld.value||"").trim().toUpperCase();
  veld.value=code;
  openVeld();
  if(!/^[A-HJ-NP-Z]{4}$/.test(code)){
   toonFout(code.length<4
    ?"Vul de code van 4 letters in."
    :"Deze code klopt niet: 4 letters, geen I of O. Pas hem aan en probeer opnieuw.");
   return;
  }
  if(!($("name")?.value||"").trim()){
   toonFout("Vul eerst je spelersnaam in.");
   return;
  }
  wisFout();bezig=true;
  const oudeTekst=join?.textContent;
  if(join){join.disabled=true;join.textContent="Verbinden…"}
  try{
   const ctrl=typeof AbortController!=="undefined"
    ?new AbortController():null;
   const timer=ctrl?setTimeout(()=>ctrl.abort(),8000):null;
   let r;
   try{
    r=await fetch("/api/join",{method:"POST",
     headers:{"content-type":"application/json"},
     body:JSON.stringify({code,id:playerId}),
     signal:ctrl?.signal});
   }finally{if(timer)clearTimeout(timer)}
   const d=await r.json().catch(()=>({}));
   if(!r.ok)throw new Error(
    d.error||"Joinen lukte niet. Probeer het opnieuw.");
   profile=profileData();
   if(!profile)throw new Error("Vul eerst je spelersnaam in.");
   room=code;
   enterLobby();
  }catch(e){
   const melding=e?.name==="AbortError"
    ?"Verbinden duurde te lang."
    :(e?.message||"Joinen lukte niet.");
   // Geen scroll, geen refocus: veld staat al in beeld en
   // blijft direct bewerkbaar. Alleen selectie als het veld
   // al focus heeft, zodat overtypen meteen kan.
   toonFout(melding+" Controleer de code en probeer opnieuw.");
   if(document.activeElement===veld){
    try{veld.select?.()}catch(err){}
   }
  }finally{
   bezig=false;
   if(join){
    join.disabled=false;
    if(oudeTekst)join.textContent=oudeTekst;
   }
  }
 }
 document.addEventListener("click",e=>{
  const knop=e.target?.closest?.("#join");
  if(!knop||document.body.hasAttribute("data-inroom"))return;
  e.preventDefault();e.stopPropagation();
  e.stopImmediatePropagation?.();
  const code=($("roomcode")?.value||"").trim();
  const wasOpen=document.body.classList.contains("cn-join-open");
  if(!code&&!wasOpen){
   // Eerste tik: alleen het codeveld openen.
   openVeld();
   try{$("roomcode")?.focus?.({preventScroll:true})}
   catch(err){$("roomcode")?.focus?.()}
   return;
  }
  probeerJoin();
 },true);
 const veld=$("roomcode");
 veld?.addEventListener?.("input",()=>{
  const schoon=(veld.value||"").toUpperCase()
   .replace(/[^A-Z]/g,"").slice(0,4);
  if(veld.value!==schoon)veld.value=schoon;
  wisFout();
 });
}
const RONDE_CW_JS="("+rondeCwClient.toString()+")();";
