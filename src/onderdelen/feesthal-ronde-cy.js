// ============================================================
// RONDE CY — Waar ben ik? karig (Frank, 30-12 screenshot):
// "360 view haast hele scherm innemen, alleen minimale
// overlay timer/score/kaartje/bevestig. Kleine kaart helft
// kleiner, overbodige info weg, geen tips, onderste balken
// weg, geen Hint/Onthul/Kaartknop/pins."
// Hint/Onthul/Kaartknop/pins zijn bij de bron (pano) weg.
// Deze laag: beeldvullende stage, overlay alleen, thumbnail
// half (46%->23%, 124->62px), extra lagen echt uit DOM.
// ============================================================
// Server: alleen host/partyleader mag spel beëindigen (Frank).
const cyBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 if(p?.type==="endGame"){
  const id=ws.deserializeAttachment?.()?.id;
  if(typeof this.aaHostCheck==="function")await this.aaHostCheck(id);
  if(!this.data?.players?.[id]?.host)return;
 }
 return cyBaseHandle.call(this,ws,raw);
};
function rondeCyClient(){
 const css=document.createElement("style");css.id="cyCss";
 css.textContent=`
 /* Alleen in Waar ben ik?: balken en extra's weg */
 body.cy-pano #reactBar,body.cy-pano .tabs,
 body.cy-pano #pauzeKnop,body.cy-pano #vbStrip,
 body.cy-pano #bbBlok,body.cy-pano #apNu,body.cy-pano #axGeoTip,
 body.cy-pano .ap-nu,body.cy-pano .pano-bediening,
 body.cy-pano #panoStatus:empty{display:none!important}
 body.cy-pano #lobby{padding-bottom:0!important}
 body.cy-pano main{padding:0!important}
 body.cy-pano #gameView>.card{padding:0!important;
  border:none!important;border-radius:0!important;
  background:none!important;box-shadow:none!important}
 body.cy-pano #gameView .topbar{display:none!important}
 body.cy-pano #gameContent{position:relative!important;
  flex:1 1 auto!important;min-height:0!important}
 /* 360/kaart haast hele scherm */
 body.cy-pano #panoStage{position:absolute!important;
  inset:0!important;margin:0!important}
 body.cy-pano .pano-vak{border-radius:0!important}
 /* Thumbnail half zo groot als eerst */
 body.cy-pano #panoStage[data-modus="pano"] #panoMapWrap,
 body.cy-pano #panoStage[data-modus="kaart"] #panoViewWrap{
  top:calc(100% - 74px)!important;
  left:calc(100% - 23% - 10px)!important;
  width:23%!important;height:62px!important;
  border-radius:12px!important}
 /* Minimale overlay: ronde+score rechtsboven */
 body.cy-pano .es-spelkop{position:absolute!important;
  top:8px;right:8px;z-index:9;pointer-events:none;
  max-width:calc(100% - 122px);
  background:#10121bd9;color:#fff;border-radius:999px;
  padding:5px 11px;border:1px solid #ffffff55}
 body.cy-pano .es-spelkop .eyebrow{color:#fff!important;
  font-size:12px!important;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 @media (max-width:480px){body.cy-pano .es-spelkop .eyebrow{display:none}}
 body.cy-pano .mapillary-attribution-container{
  right:calc(23% + 14px)!important;bottom:12px!important}
 body.cy-pano .es-spelkop .live-score{background:none!important;
  color:#fff!important;padding:0!important;font-size:12px!important}
 body.cy-pano .es-spelkop .live-score strong{font-size:14px!important}
 /* Bevestig linksonder als overlay */
 body.cy-pano #panoActions{position:absolute!important;
  left:10px;bottom:12px;z-index:9;margin:0!important}
 body.cy-pano #panoActions button{min-height:52px!important;
  padding:10px 22px!important;border-radius:999px!important;
  font-weight:900!important;box-shadow:0 10px 28px #000a!important}
 body.cy-pano #panoStatus{left:10px!important;bottom:74px!important}
 /* Onthulling: resultaten als bottom-sheet over de kaart */
 body.cy-pano #panoResults:not(:empty){
  position:absolute!important;left:8px;right:8px;bottom:76px;
  z-index:9;max-height:36%;overflow-y:auto;
  background:#10121bd9;border-radius:16px;padding:8px;
  color:#fff}
 body.cy-pano #panoCredit:not(:empty){
  position:absolute!important;left:8px;right:8px;bottom:8px;
  z-index:8;color:#fff;font-size:11px;text-align:center;
  text-shadow:0 1px 4px #000}
 body.cy-pano:has(#panoResults:not(:empty)) #panoClock{
  display:none!important}`;
 document.head.appendChild(css);
 let bezig=false,laatsteStage=null;
 const schoon=()=>{
  if(bezig)return;bezig=true;
  try{
   const stage=document.getElementById("panoStage");
   document.body.classList.toggle("cy-pano",!!stage);
   if(stage){
    // Extra lagen echt uit de DOM (landfase/kijkroutine,
    // klaar/host-strip, nu-doen balk)
    for(const id of ["bbBlok","vbStrip","apNu","axGeoTip"])
     document.getElementById(id)?.remove();
    document.querySelectorAll(".ap-nu").forEach(el=>el.remove());
    if(stage!==laatsteStage){
     laatsteStage=stage;
     // Kaarttegels opnieuw meten op nieuwe grote stage
     [80,350,900].forEach(ms=>setTimeout(()=>{
      try{window.dispatchEvent(new Event("resize"))}catch(e){}
     },ms));
    }
   }else laatsteStage=null;
  }catch(e){}
  bezig=false;
 };
 let klok=null;
 const plan=()=>{clearTimeout(klok);klok=setTimeout(schoon,40)};
 try{
  new MutationObserver(plan).observe(
   document.getElementById("gameContent")||document.body,
   {childList:true,subtree:true});
 }catch(e){}
 schoon();
}
const RONDE_CY_JS="("+rondeCyClient.toString()+")();";
