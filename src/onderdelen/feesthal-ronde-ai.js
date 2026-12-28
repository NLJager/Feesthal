// ============================================================
// FEESTHAL ronde AI: instellingen/Leader/Uiterlijk sanity.
// - Hostkeuzes op één plek: Leader > Kamer & spelers.
//   Punt-eenheid, presentatie en moeilijkheid stonden nog in
//   Uiterlijk > Kamer, Henk en spelersbeheer in Leader.
// - Kamer & spelers gebruikt nu hetzelfde rustige menu als de
//   rest (één onderwerp, Terug-knop echt zichtbaar). Ronde AC
//   zette de pane buiten de kaart en schakelde met .hidden,
//   terwijl ronde S met .es-aan en inline display werkt: de
//   Terug-knop bleef daardoor onzichtbaar.
// - Geen dode Kamer-ingang meer in Uiterlijk (ook niet voor
//   niet-hosts), geen emoji-reactiebalk bij instellingen,
//   geen emoji in instellingen-koppen.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeAiClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};

 if(!$("aiStijl")){
  const st=document.createElement("style");st.id="aiStijl";
  st.textContent=`
  /* Instellingen blijven rustig, ook als een spel loopt:
     ronde U zette de reactiebalk dan weer aan. */
  html body.rs-instellingen #reactBar,
  html body.rs-instellingen[data-ingame] #reactBar{display:none!important}
  /* Kamer & spelers als gewone menu-pane in de Leader-kaart */
  #acKamerPane .setting-section{margin:0 0 12px}
  #acKamerPane #rzBot,#acKamerPane #abStreetview{margin:0 0 12px}
  #aiHostKeuzes{display:flex;flex-direction:column}
  #panel-look .ai-weg{display:none!important}
  `;
  document.head.appendChild(st);
 }

 const stripEmoji=tekst=>(tekst||"")
  .replace(/^[\s\p{Extended_Pictographic}️‍#*0-9️⃣]+/u,"").trim();
 function koppenSchoon(){
  qsa("#panel-look h2,#panel-look h3,#panel-admin h2,#panel-admin h3,"+
      "#panel-look .lq-thema-groep,#panel-admin .lq-thema-groep")
   .forEach(el=>{
    if(el.children.length)return;
    const schoon=stripEmoji(el.textContent);
    if(schoon&&schoon!==el.textContent)el.textContent=schoon;
   });
  // Feestdag-tip wees naar de oude plek van de punt-eenheid.
  qsa(".rn-eenheid").forEach(el=>{
   if(/punt-eenheid/.test(el.textContent||"")&&/Instellingen/.test(el.textContent||""))
    el.textContent=el.textContent.replace("(in Instellingen)",
     "(bij Leader > Kamer & spelers)");
  });
 }

 function kamerPane(){
  const admin=$("panel-admin");
  const kaart=admin?.querySelector(".card");
  const menu=kaart?.querySelector(".rs-menu");
  const pane=$("acKamerPane");
  const knop=$("acKamerKnop");
  if(!admin||!kaart||!menu||!pane||!knop)return null;
  // Pane in de kaart, bij de andere panes; .hidden eraf,
  // zichtbaarheid alleen via .es-aan zoals ronde S.
  if(pane.parentElement!==kaart)kaart.appendChild(pane);
  pane.classList.remove("hidden");
  if(!pane.dataset.aiOpen)pane.classList.remove("es-aan");
  // Menu-knop in dezelfde vorm als de andere menu-rijen.
  if(!knop.dataset.aiVorm){
   knop.dataset.aiVorm="1";
   knop.className="secondary";
   knop.innerHTML=`<span><span class="rs-titel">Kamer &amp; spelers</span>
    <span class="rs-sub">Punt-eenheid, Henk, spelers en kamer op slot</span></span>
    <span class="rs-pijl">›</span>`;
  }
  const terug=kaart.querySelector(".rs-terug");
  const sluitKamer=()=>{
   pane.dataset.aiOpen="";
   pane.classList.remove("es-aan");
  };
  if(!knop.dataset.aiBedraad){
   knop.dataset.aiBedraad="1";
   knop.onclick=()=>{
    menu.style.display="none";
    if(terug){
     terug.style.display="";
     terug.classList.remove("hidden");
     const kop=terug.querySelector(".rs-kop");
     if(kop)kop.textContent="Kamer & spelers";
    }
    qsa(":scope > .es-pane",kaart).forEach(p=>
     p.classList.toggle("es-aan",p===pane));
    pane.dataset.aiOpen="1";
    kaart.scrollIntoView?.({block:"start"});
   };
   // Ander onderwerp kiezen of Terug: Kamer-pane dicht.
   qsa(":scope > button",menu).forEach(b=>{
    if(b!==knop)b.addEventListener("click",sluitKamer);
   });
   terug?.querySelector("button")?.addEventListener("click",()=>{
    sluitKamer();
    menu.style.display="";
    if(terug)terug.style.display="none";
   });
  }
  return{kaart,menu,pane,knop};
 }

 function hostKeuzesNaarLeader(){
  const ctx=kamerPane();
  if(!ctx)return;
  const inhoud=$("acKamerInhoud")||ctx.pane;
  let doos=$("aiHostKeuzes");
  if(!doos){
   doos=document.createElement("div");doos.id="aiHostKeuzes";
   inhoud.prepend(doos);
  }
  // Eén plek voor hostkeuzes: punt-eenheid eerst, daarna
  // presentatie en moeilijkheid. Secties verhuizen als geheel,
  // dus bestaande handlers en ids blijven werken.
  for(const id of["curSel","celebrations","diffSel"]){
   const veld=$(id);
   const sectie=veld?.closest?.(".setting-section");
   if(sectie&&sectie.parentElement!==doos)doos.appendChild(sectie);
  }
  const sel=$("curSel");
  if(sel){
   sel.setAttribute("aria-label","Punt-eenheid voor de hele kamer");
   // Nooit twee punt-eenheid-kiezers tegelijk.
   qsa("#curSel").slice(1).forEach(extra=>
    extra.closest?.(".setting-section")?.remove());
  }
  // Henk en Street View horen in dezelfde Kamer-pane,
  // niet los onder het Leader-menu.
  for(const id of["rzBot","abStreetview"]){
   const el=$(id);
   if(el&&el.parentElement!==inhoud)doos.after(el);
  }
  const henkKnop=$("rzBotKnop");
  if(henkKnop){
   const host=document.body.hasAttribute("data-host");
   henkKnop.disabled=!host;
   henkKnop.title=host?"":"Alleen de partyleader kan dit wijzigen";
  }
  // Uiterlijk is alleen voor jezelf: dode Kamer-ingang en het
  // lege hostblok daar weg, voor host en niet-host.
  qsa("#panel-look .rs-menu button").forEach(b=>{
   const titel=(b.querySelector(".rs-titel")?.textContent||b.textContent||"").trim();
   if(titel==="Kamer")b.classList.add("ai-weg");
  });
  $("uxHostBlok")?.classList.add("ai-weg");
 }

 function menuBedienbaar(){
  // Rondkijken mag voor iedereen; alleen de controls in de
  // panes blijven host-only (liquid schakelt die uit).
  qsa("#panel-admin .rs-menu button,#panel-admin .rs-terug button,"+
      "#panel-look .rs-menu button,#panel-look .rs-terug button")
   .forEach(b=>{b.disabled=false;b.removeAttribute("disabled")});
 }

 function sanityAi(){
  try{hostKeuzesNaarLeader()}catch(e){}
  try{koppenSchoon()}catch(e){}
  try{menuBedienbaar()}catch(e){}
 }
 sanityAi();
 setTimeout(sanityAi,400);
 setInterval(()=>{if(!document.hidden)sanityAi()},2000);
}
const RONDE_AI_JS="("+rondeAiClient.toString()+")();";
