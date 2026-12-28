// ============================================================
// RONDE AD — P0-herstel na Franks screenshots (28-12 avond):
// 1. Spelweergave liep vast: één throw in de lange render-
//    wrapperketen stopte alles (ook de lobbytafel). Nu vangt
//    de buitenste laag fouten op, herstelt automatisch en
//    toont nooit meer het vastloop-scherm als eerste reactie.
// 2. Lobby: spelers altijd zichtbaar (eigen strip + stoelen),
//    tab-state klopt met het zichtbare paneel, één uitgang.
// 3. Teken & Raad: koppen/hostknoppen/score zonder overlap,
//    canvas groot, zoomknoppen compact.
// Alleen Franks 3 spellen.
// ============================================================
function rondeAdClient(){
 const $=id=>document.getElementById(id);
 if(!$("adStijl")){
  const st=document.createElement("style");st.id="adStijl";
  st.textContent=`
  #leave{display:none!important}
  /* Lobby: wie zit er in de kamer, altijd zichtbaar */
  #adSpelers{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;padding:10px 12px;
   border-radius:16px;background:var(--lq-kaart,rgba(255,255,255,.08));
   border:1px solid var(--lq-rand,rgba(255,255,255,.18))}
  #adSpelers .ad-kop{flex:1 1 100%;font-weight:900;font-size:14px}
  #adSpelers .ad-speler{display:flex;align-items:center;gap:7px;padding:5px 10px 5px 5px;
   border-radius:999px;background:rgba(0,0,0,.28);font-weight:750;font-size:14px}
  #adSpelers .ad-speler svg{width:30px;height:30px}
  #adSpelers .ad-weg{opacity:.55}
  #adSpelers .ad-dot{width:9px;height:9px;border-radius:50%;background:#4ade80;flex:none}
  #adSpelers .ad-weg .ad-dot{background:#f87171}
  /* Teken & Raad: geen overlap, canvas is de baas */
  html body[data-ingame] #gameContent{display:flex;flex-direction:column;min-height:0}
  html body[data-ingame] #vbStrip{flex:none!important;display:flex!important;
   flex-direction:column!important;gap:4px;margin:0 0 4px}
  html body[data-ingame] #vbStrip .vb-host{display:flex;gap:6px;margin:0}
  html body[data-ingame] #vbStrip .vb-host button{flex:1;min-height:40px!important;
   padding:5px 8px;font-size:13px;white-space:nowrap}
  html body[data-ingame] .es-spelkop{flex:none!important;min-height:26px;
   display:flex;align-items:center;gap:8px;margin:0 0 4px}
  html body[data-ingame] .es-spelkop .eyebrow{flex:1;min-width:0;overflow:hidden;
   text-overflow:ellipsis;white-space:nowrap}
  html body[data-ingame] .es-spelkop .live-score{flex:none;margin:0}
  html body[data-ingame] #gameContent>*{flex:none!important}
  html body[data-ingame] .ri-canvaswrap{flex:1 1 0!important;
   min-height:180px!important}
  html body[data-ingame] #drawCanvas{max-height:none!important;height:100%!important}
  html body[data-ingame] .rj-banner,html body[data-ingame] .rj-stappen{display:none!important}
  html body[data-ingame] .ri-feed{min-height:0!important}
  html body[data-ingame] .ri-zoom button{width:36px!important;height:36px!important;
   min-height:36px!important;font-size:16px;opacity:.92}
  html body[data-ingame] .ri-feed{max-height:72px!important;flex:none}
  html body[data-ingame] .ri-palet{margin:4px 0;gap:5px}
  html body[data-ingame] .ri-palet button{width:36px;height:36px;min-height:36px}
  html body[data-ingame] #drawCanvas{touch-action:none}
  `;
  document.head.appendChild(st);
 }
 // ---------- Lobby-spelers + stoelen + tab ----------
 function adLobby(d){
  const home=$("panel-home");
  const spelers=(d?.players||[]).slice(0,12);
  if(home&&spelers.length&&!d.game){
   let strip=$("adSpelers");
   if(!strip){
    strip=document.createElement("div");strip.id="adSpelers";
    const welkom=$("rzWelkom");
    if(welkom&&welkom.parentElement===home)welkom.after(strip);
    else home.prepend(strip);
   }
   strip.innerHTML='<span class="ad-kop">👥 Aan tafel ('+spelers.length+')</span>'+
    spelers.map(p=>{
     const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
      ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
     return '<span class="ad-speler'+(p.connected?"":" ad-weg")+'">'+
      (a&&typeof avatarSvg==="function"?avatarSvg(a):"")+
      '<span class="ad-dot"></span>'+escapeHtml(p.name||"Speler")+
      (p.host?" 👑":"")+(p.id===playerId?" (jij)":"")+
      (p.connected?"":" · even weg")+"</span>";
    }).join("");
   strip.style.display="";
  }else{
   const strip=$("adSpelers");if(strip)strip.style.display="none";
  }
  // Stoelen alsnog tekenen als de tafel leeg bleef (renderketen
  // was ergens gestopt): spelers mogen nooit onzichtbaar zijn.
  const tafel=$("lqTafel");
  if(tafel&&spelers.length&&!tafel.querySelector(".lq-stoel")){
   const stoelen=Math.min(12,Math.max(6,spelers.length+2));
   for(let i=0;i<stoelen;i++){
    const hoek=(-90+(360/stoelen)*i)*Math.PI/180;
    const x=50+36.5*Math.cos(hoek),y=50+34*Math.sin(hoek);
    const p=spelers[i];
    const stoel=document.createElement("div");
    stoel.className="lq-stoel"+(p?"":" lq-vrij");
    stoel.style.left=x+"%";stoel.style.top=y+"%";
    if(p){
     const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
      ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
     stoel.innerHTML='<div class="lq-portret">'+(p.host?'<span class="lq-kroon">👑</span>':"")+
      (a&&typeof avatarSvg==="function"?avatarSvg(a):"")+'<span class="lq-dot"></span></div>'+
      '<div class="lq-label"><div class="lq-naam">'+escapeHtml(p.name||"Speler")+
      (p.id===playerId?" (jij)":"")+'</div><div class="lq-punten">'+
      (p.host?"Partyleader · ":"")+(p.connected?"Aan tafel":"Even weg")+"</div></div>";
    }else{
     stoel.innerHTML='<div class="lq-portret">+</div><div class="lq-label"><div class="lq-naam">Vrije stoel</div></div>';
    }
    tafel.appendChild(stoel);
   }
   const sub=$("lqTafelSub");
   if(sub)sub.textContent=spelers.length===1
    ?"1 speler aan tafel · nodig vrienden uit"
    :spelers.length+" spelers aan tafel";
   const codeEl=$("lqTafelCode");
   const code=(typeof room!=="undefined"&&room)||d?.code||"";
   if(codeEl&&code)codeEl.textContent=code;
  }
  // Tab-state volgt het zichtbare paneel.
  if(!d?.game){
   const actief=document.querySelector(".panel.active")?.id||"panel-home";
   document.querySelectorAll("[data-tab]").forEach(b=>
    b.classList.toggle("active","panel-"+b.dataset.tab===actief));
  }
 }
 // ---------- Foutgrens met auto-herstel ----------
 let adLaatsteState=null,adHerstelBezig=false;
 function adHerstel(fout){
  console.error("Feesthal renderfout (hersteld)",fout);
  if(adHerstelBezig)return;
  adHerstelBezig=true;
  try{window.__fhToast?.("Even hapering","Het scherm wordt automatisch hersteld…",{duur:3500})}catch(e){}
  setTimeout(()=>{
   adHerstelBezig=false;
   try{
    if(adLaatsteState)adRenderStateBinnen(adLaatsteState);
   }catch(e2){
    // Laatste redmiddel: minimaal scherm met spelers + opnieuw-knop,
    // geen dood vastloop-scherm.
    try{
     const box=$("gameContent");
     if(box&&adLaatsteState?.game){
      box.innerHTML='<div class="game-stage"><h2>Even opnieuw laden</h2>'+
       '<p>De verbinding met de kamer is er nog.</p>'+
       '<button type="button" id="adOpnieuw">Scherm opnieuw openen</button></div>';
      $("adOpnieuw")?.addEventListener("click",()=>{
       try{adRenderStateBinnen(adLaatsteState)}catch(e3){location.reload()}
      });
     }
    }catch(e3){}
   }
   try{if(adLaatsteState)adLobby(adLaatsteState)}catch(e){}
  },350);
 }
 const adRenderStateBinnen=renderState;
 renderState=function(d){
  adLaatsteState=d;
  try{adRenderStateBinnen(d)}
  catch(e){adHerstel(e);return}
  try{adLobby(d)}catch(e){console.error("adLobby",e)}
 };
 const adRenderGameBinnen=renderGame;
 renderGame=function(g){
  try{adRenderGameBinnen(g)}
  catch(e){adHerstel(e)}
 };
 const adAddMessageBinnen=addMessage;
 addMessage=function(m){
  try{adAddMessageBinnen(m)}catch(e){console.error("addMessage",e)}
 };
}
const RONDE_AD_JS="("+rondeAdClient.toString()+")();";
