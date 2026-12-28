// ============================================================
// RONDE AH — chat/reacties/Henk de Hausmeister bugjacht.
// 1. Reactiebalk: ronde-o zette min-width:44px met hogere
//    specificiteit (body[data-inroom]) dan ronde-u's min-width:0,
//    dus 7 knoppen (6 emoji incl. bier + chat) pasten niet op
//    smalle telefoons: duimpje/chat vielen buiten beeld.
// 2. Henk-toast stond op bottom:84px en overlappte de vaste
//    reactie-/tabbalk (132px). Nu erboven, binnen gemeten scherm.
// 3. Henk telde mee als ongelezen chatbadge én toast; nu alleen
//    toast, en geen toast als de chat al open staat.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeAhClient(){
 const $=id=>document.getElementById(id);
 if(!document.getElementById("ahStijl")){
  const st=document.createElement("style");st.id="ahStijl";
  st.textContent=`
  /* Reactiebalk: alle 7 knoppen altijd binnen beeld */
  html body[data-inroom] #reactBar{gap:5px!important;overflow:hidden!important}
  html body[data-inroom] #reactBar button{flex:1 1 0!important;
   min-width:0!important;width:auto!important;padding:4px 0!important;
   font-size:clamp(19px,6vw,25px)!important}
  html body[data-inroom] #reactBar #esChatKnop{position:relative}
  html body[data-inroom] #reactBar #esChatBadge{position:absolute;
   top:2px;right:4px;min-width:18px;height:18px;border-radius:999px;
   font-size:11px;line-height:18px;text-align:center;padding:0 4px;
   pointer-events:none}
  /* Henk/startfout-toast boven de vaste balken, nooit eroverheen.
     Lobby: reactie+tab = --lq-balken-hoogte; spel: alleen reactie. */
  html body #acToast{bottom:auto!important;
   left:calc(var(--app-links,0px) + var(--app-breedte,100vw)/2)!important;
   top:calc(var(--app-top,0px) + var(--app-hoogte,100svh)
     - var(--lq-balken-hoogte,132px) - 12px)!important;
   transform:translate(-50%,-100%)!important}
  html body #acToast.zichtbaar{transform:translate(-50%,-100%)!important}
  html body[data-ingame] #acToast{
   top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 80px)!important}
  /* Chat-overlay boven balken en toast */
  html body #esChat{z-index:96!important}
  html body #esChat .card{max-height:calc(var(--app-hoogte,100svh) - 110px)!important;
   overflow:hidden!important;display:flex!important;flex-direction:column!important}
  html body #esChat #chatlog{flex:1 1 auto!important;min-height:0!important;
   overflow-y:auto!important}
  html body #esChat #chatform{flex:none!important}
  `;
  document.head.appendChild(st);
 }

 // --- Henk: alleen toast, geen ongelezen-badge, geen toast
 //     als de chat al open staat (dan zie je hem daar al). ---
 const ahAddMessageVorig=addMessage;
 addMessage=function(m){
  const isHenk=m&&(m.id==="henk-hausmeister"||m.name==="Henk de Hausmeister");
  const badge=$("esChatBadge");
  const badgeTekst=badge?.textContent,badgeAan=badge?.classList?.contains("es-zichtbaar");
  ahAddMessageVorig(m);
  if(isHenk&&badge){
   badge.textContent=badgeTekst||"";
   badge.classList.toggle("es-zichtbaar",!!badgeAan);
  }
  if(isHenk&&$("esChat")?.classList?.contains("es-open")){
   $("acToast")?.classList?.remove("zichtbaar");
  }
 };

 // --- Chat openen/sluiten: aria-expanded synchroon, toast weg
 //     zodra chat opent, badge leeg bij openen. ---
 const chatKnop=$("esChatKnop"),chatOverlay=$("esChat");
 function ahChatSync(){
  const open=!!chatOverlay?.classList?.contains("es-open");
  chatKnop?.setAttribute?.("aria-expanded",open?"true":"false");
  if(open){
   $("acToast")?.classList?.remove("zichtbaar");
   const badge=$("esChatBadge");
   if(badge){badge.textContent="";badge.classList.remove("es-zichtbaar")}
   const log=$("chatlog");if(log)log.scrollTop=log.scrollHeight;
  }
 }
 if(chatOverlay&&window.MutationObserver){
  new MutationObserver(ahChatSync).observe(chatOverlay,
   {attributes:true,attributeFilter:["class"]});
 }
 ahChatSync();

 // --- Reacties: client-throttle tegen dubbeltik-spam; server
 //     begrenst ook al. Bier blijft gewoon meedoen. ---
 let ahLaatsteReactie=0;
 document.addEventListener("click",e=>{
  const b=e.target?.closest?.("#reactBar [data-ft-em]");
  if(!b)return;
  const nu=Date.now();
  if(nu-ahLaatsteReactie<250){e.stopImmediatePropagation();e.preventDefault();return}
  ahLaatsteReactie=nu;
 },true);
}
const RONDE_AH_JS="("+rondeAhClient.toString()+")();";
