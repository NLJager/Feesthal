// ============================================================
// RONDE AL — Finale foutgrens (root cause "spelweergave liep
// vast", Franks screenshots 28-12):
//
// De client is een keten van 40+ lagen die renderState /
// renderGame / addMessage om elkaar heen wikkelen. Eén throw
// in één laag (of één message-type) sloeg alle latere lagen
// over én de kop-handler verving daarna het hele spelscherm
// door "De spelweergave liep vast". Omdat dezelfde state elke
// broadcast terugkwam, leek het constant vast te lopen, en
// de lobbytafel bleef leeg omdat die laag nooit aan de beurt
// kwam. De foutgrens van ronde AD zat midden in de keten;
// elke nieuwe ronde wikkelde er weer buiten omheen.
//
// Fix: deze laag is de LAATSTE clientlaag. Hij vangt elke
// renderfout op, bewaart het laatst goede scherm (snapshot),
// herstelt dat in plaats van een vastloop-scherm te tonen,
// en zorgt dat spelers in de lobby altijd zichtbaar blijven.
// De kop-handler wist gameContent bovendien nooit meer.
// Alleen Franks 3 spellen; geen spelwijzigingen.
// ============================================================
function rondeAlClient(){
 const $=id=>document.getElementById(id);
 // Gedeelde visuele afwerking komt na alle scherm- en spelstijlen.
 // Alleen presentatie: geen state, opslag, timers of netwerkverkeer.
 try{
  if(!document.getElementById("fhPremiumStijl")){
   const stijl=document.createElement("style");stijl.id="fhPremiumStijl";
   stijl.textContent=`
   html body{
    --fh-oppervlak-rand:rgba(255,255,255,.2);
    --fh-oppervlak-schaduw:0 16px 38px rgba(0,0,0,.24);
    --fh-radius-kaart:22px;--fh-radius-knop:15px;
    font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif!important;
    text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased}
   html body .card,html body .brand,html body #codeBar,html body .tabs,
   html body #reactBar,html body #selCtaBalk{
    background:linear-gradient(145deg,rgba(255,255,255,.15),var(--lq-kaart) 40%,var(--lq-kaart2) 100%)!important;
    border:1px solid var(--fh-oppervlak-rand)!important;
    border-radius:var(--fh-radius-kaart)!important;
    backdrop-filter:blur(18px) saturate(155%);-webkit-backdrop-filter:blur(18px) saturate(155%);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.32),inset 0 0 0 1px rgba(255,255,255,.025),
     var(--fh-oppervlak-schaduw)!important}
   html body .player,html body .game-stage,html body .question-card,
   html body .ux-preview,html body .vb-strip{
    background:linear-gradient(145deg,rgba(255,255,255,.11),var(--lq-kaart2) 72%,rgba(255,255,255,.035))!important;
    border:1px solid rgba(255,255,255,.17)!important;border-radius:18px!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 8px 22px rgba(0,0,0,.2)!important}
   html body :is(h1,h2,h3){font-family:inherit!important;letter-spacing:-.018em}
   html body .eyebrow{font-size:11px;font-weight:850;letter-spacing:.075em}
   html body .hint,html body .note,html body .muted{line-height:1.48}
   html body button:not(.avatar-choice):not(.choice):not(.geo-choice):not(.tab):not(.ux-chip):not(.ux-swatch):not(.secondary):not(.ghost):not(.lq-thema){
    min-height:48px;border-radius:var(--fh-radius-knop)!important;
    border:1px solid rgba(255,255,255,.3)!important;
    background:linear-gradient(150deg,var(--lq-glow),var(--lq-a) 48%,var(--lq-b))!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 8px 20px rgba(0,0,0,.25)!important;
    transition:transform .16s ease,filter .16s ease,box-shadow .16s ease,border-color .16s ease}
   html body button.secondary,html body button.ghost,html body button.tab,
   html body button.ux-chip,html body .es-segment button,html body #reactBar button{
    border-radius:var(--fh-radius-knop)!important;
    border-color:rgba(255,255,255,.17)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 6px 16px rgba(0,0,0,.18)!important;
    transition:transform .16s ease,background-color .16s ease,border-color .16s ease,box-shadow .16s ease}
   html body button:disabled{filter:saturate(.65);box-shadow:none!important;transform:none!important}
   html body input,html body select,html body textarea{
    border-radius:14px!important;border-color:rgba(255,255,255,.2)!important;
    transition:border-color .16s ease,box-shadow .16s ease,background-color .16s ease}
   html body :is(button,input,select,textarea,[role="button"]):focus-visible{
    outline:2px solid #fff!important;outline-offset:3px;
    box-shadow:0 0 0 5px color-mix(in srgb,var(--lq-a) 78%,transparent)!important}
   @media (hover:hover){
    html body button:not(:disabled):hover{filter:brightness(1.045)}
    html body button:not(:disabled):not(.tab):not(.lq-thema):hover{transform:translateY(-1px)}
    html body .game-tile:hover{border-color:rgba(255,255,255,.34)!important}}
   html body button:not(:disabled):active{transform:translateY(1px) scale(.99)!important}
   html body[data-effects="off"] button,html body[data-effects="off"] .panel.active,
   html body[data-effects="off"] .podium-step{transition:none!important;animation:none!important}
   @media (prefers-reduced-motion:reduce){
    html body button,html body .panel.active,html body .podium-step{transition:none!important;animation:none!important}
    html body[data-lq-mode="wissel"],html body[data-lq-mode="party"],html body[data-lq-mode="disco"]{animation:none!important}
    html body .card,html body .brand,html body #codeBar,html body .tabs,
    html body #reactBar,html body #selCtaBalk{backdrop-filter:none;-webkit-backdrop-filter:none}}
   `;
   document.head.appendChild(stijl);
  }
 }catch(e){}
 let alLaatsteState=null,alGoedeHtml="",alFouten=0,alToastTijd=0;

 function alMeld(fout,waar){
  alFouten++;
  try{window.__fhLaatsteRenderfout=String(fout?.stack||fout?.message||fout)}catch(e){}
  console.error("Feesthal renderfout opgevangen ("+waar+")",fout);
  const nu=Date.now();
  if(nu-alToastTijd>8000){
   alToastTijd=nu;
   try{window.__fhToast?.("Even hapering",
    "Het scherm is automatisch hersteld; je spel loopt door.",{duur:3500})}catch(e){}
  }
 }
 function alSnapshot(){
  try{
   const gc=$("gameContent");
   if(gc&&gc.innerHTML&&!gc.innerHTML.includes("spelweergave liep vast"))
    alGoedeHtml=gc.innerHTML;
  }catch(e){}
 }
 function alHerstelScherm(){
  try{
   const gc=$("gameContent");
   if(!gc)return;
   const kapot=!gc.innerHTML||gc.innerHTML.includes("spelweergave liep vast");
   if(kapot&&alGoedeHtml){gc.innerHTML=alGoedeHtml;return}
   if(kapot&&alLaatsteState?.game){
    const namen=(alLaatsteState.players||[])
     .map(p=>escapeHtml(p.name||"Speler")).join(", ");
    gc.innerHTML='<div class="game-stage"><h2>Even opnieuw laden</h2>'+
     '<p>De verbinding met de kamer is er nog. Aan tafel: '+namen+'</p>'+
     '<button type="button" id="alOpnieuw">Scherm opnieuw openen</button></div>';
    $("alOpnieuw")?.addEventListener("click",()=>{
     try{alBinnenState(alLaatsteState);alSnapshot()}
     catch(e){try{location.reload()}catch(e2){}}
    });
   }
  }catch(e){}
 }
 function alSpelersZichtbaar(d){
  // Lobby zonder spel: spelers mogen nooit onzichtbaar zijn,
  // ook niet als een eerdere laag halverwege stopte.
  try{
   if(!d||d.game)return;
   const spelers=d.players||[];
   if(!spelers.length)return;
   const tafel=$("lqTafel");
   const strip=$("adSpelers");
   const tafelOk=tafel&&tafel.querySelector(".lq-stoel .lq-naam");
   if(tafelOk||(strip&&strip.style.display!=="none"&&strip.innerHTML))return;
   const home=$("panel-home");
   if(!home)return;
   let nood=$("alSpelers");
   if(!nood){
    nood=document.createElement("div");nood.id="alSpelers";
    nood.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;"+
     "padding:10px 12px;border-radius:16px;background:rgba(0,0,0,.28);font-weight:750";
    home.prepend(nood);
   }
   nood.innerHTML="<span>👥 Aan tafel ("+spelers.length+"):</span>"+
    spelers.map(p=>"<span>"+escapeHtml(p.name||"Speler")+
     (p.host?" 👑":"")+(p.connected?"":" · even weg")+"</span>").join("");
  }catch(e){}
 }

 const alBinnenState=renderState;
 renderState=function(d){
  alLaatsteState=d;
  try{alBinnenState(d)}
  catch(e){alMeld(e,"renderState");alHerstelScherm()}
  alSnapshot();
  alSpelersZichtbaar(d);
 };
 const alBinnenGame=renderGame;
 renderGame=function(g){
  try{alBinnenGame(g)}
  catch(e){alMeld(e,"renderGame");alHerstelScherm()}
  alSnapshot();
 };
 const alBinnenMsg=addMessage;
 addMessage=function(m){
  try{alBinnenMsg(m)}catch(e){alMeld(e,"addMessage")}
 };
 if(typeof paintDrawStroke==="function"){
  const alBinnenStroke=paintDrawStroke;
  paintDrawStroke=function(st){
   try{alBinnenStroke(st)}catch(e){alMeld(e,"drawStroke")}
  };
 }
 if(typeof clearDrawCanvas==="function"){
  const alBinnenClear=clearDrawCanvas;
  clearDrawCanvas=function(){
   try{alBinnenClear()}catch(e){alMeld(e,"drawClear")}
  };
 }
 window.__fhRenderFouten=()=>alFouten;
}
const RONDE_AL_JS="("+rondeAlClient.toString()+")();";
