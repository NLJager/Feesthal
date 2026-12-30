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
