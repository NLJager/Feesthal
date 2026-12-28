// ============================================================
// FEESTHAL ronde T (scriptversie ao): audit-P0's geo/teken.
// 1. Panorama/kaart waren maar ~96px hoog (CSS-specificiteit
//    eenscherm won van pano): stage vult nu echt het scherm.
// 2. Antwoord lekte via Wikimedia-bestandsnaam in de foto-URL
//    (ook volgende ronde): foto's gaan nu via een ondoorzichtige
//    eigen route /pano-foto/<token>, geen pleknaam meer zichtbaar.
// 3. Laadbuffer elke geo-ronde (niet alleen ronde 1).
// 4. Woord wisselen na onthulling/tijd-om/tekenen geblokkeerd.
// 5. Raadpogingen begrensd (max 10/sec/speler) tegen spam/jank.
// 6. Dubbel hintsysteem: rcHintMask eruit, één letterHint.
// 7. Reveal: foto weer bereikbaar (hidden-regel opgeheven).
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- Server: ondoorzichtige foto-route ----------
globalThis.__panoFoto=globalThis.__panoFoto||new Map();
function rtFotoToken(url){
 let h=5381;const s=String(url);
 for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
 const token=h.toString(36)+s.length.toString(36);
 globalThis.__panoFoto.set(token,s);
 return "/pano-foto/"+token;
}
const rtBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rtBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="draw"&&!String(viewerId||"").startsWith("__tv__"))delete g.hintMask;
 if(g?.id==="pano"){
  if(g.current?.img)g.current.img=rtFotoToken(g.current.img);
  if(g.current?.imgHoog)g.current.imgHoog=rtFotoToken(g.current.imgHoog);
  if(g.volgendeImg)g.volgendeImg=rtFotoToken(g.volgendeImg);
 }
 return m;
};

// Laadbuffer elke ronde + herstel na herstart vóór volgende ronde.
const rtBaseSetRound=FeesthalRoom.prototype.panoSetRound;
if(rtBaseSetRound)FeesthalRoom.prototype.panoSetRound=function(n){
 try{this.fixRestore?.()}catch(e){}
 const uit=rtBaseSetRound.call(this,n);
 const g=this.data?.game;
 if(g?.id==="pano"&&n>0&&g.endsAt)g.endsAt+=8000;
 return uit;
};

// Woord wisselen alleen vóór tekenen, onthulling en tijd-om.
// Raadpogingen begrenzen tegen spam en broadcast-jank.
const rtBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id;
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 if(p?.type==="drawPick"&&g?.id==="draw"){
  if(g.revealed||(g.endsAt&&Date.now()>g.endsAt)
   ||(this.strokes&&this.strokes.length)){
   fail("Wisselen kan niet meer: er is al getekend of de ronde is voorbij.");
   return;
  }
 }
 if(p?.type==="drawGuess"&&g?.id==="draw"&&id){
  this._rtGuess=this._rtGuess||{};
  const nu=Date.now();
  const venster=(this._rtGuess[id]||[]).filter(t=>nu-t<1000);
  if(venster.length>=10){fail("Rustig aan: even wachten met raden.");return;}
  venster.push(nu);this._rtGuess[id]=venster;
 }
 return rtBaseHandle.call(this,ws,raw);
};

function rondeTClient(){
 const st=document.createElement("style");
 st.id="rtAuditStijl";
 st.textContent=`
 /* Panorama en kaart vullen de stage echt (was ~96px) */
 html body[data-ingame] #panoStage #panoView,
 html body[data-ingame] #panoStage #panoMap{
  height:100%!important;min-height:0!important}
 html body[data-ingame] #panoStage{min-height:240px}
 /* Reveal: foto-thumbnail nooit zwart/hidden */
 html body[data-ingame] #panoStage #panoView[hidden]{
  display:block!important}
 /* Eén hintsysteem: oude dubbele letterrij weg */
 html body #rcHint{display:none!important}
 /* Codebalk: alle knoppen volledig binnen gemeten breedte.
    Het kruisje (fullscreen) stond half buiten beeld rechts. */
 html body #codeBar{box-sizing:border-box!important;
  width:100%!important;max-width:calc(var(--app-breedte,100vw) - 16px)!important;
  margin-left:auto!important;margin-right:auto!important;
  overflow:hidden!important;display:flex!important;align-items:center;
  gap:6px;padding:4px 6px!important}
 html body #codeBar>*{flex:none;min-width:0}
 html body #codeBar #cbCode{flex:1 1 auto;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 html body #codeBar .es-fs-knop{margin-left:0!important;flex:none}
 html body #codeBar button{max-width:52px}
 /* Alle vaste balken binnen gemeten breedte */
 html body .tabs,html body #reactBar{box-sizing:border-box!important;
  max-width:calc(var(--app-breedte,100vw) - 20px)!important;
  left:calc(var(--app-links,0px) + 10px)!important;right:auto!important;
  width:calc(var(--app-breedte,100vw) - 20px)!important}`;
 document.head.appendChild(st);
 // Kompas is geen echte noordrichting: eerlijk label.
 const hernoem=()=>{
  document.querySelectorAll("button").forEach(b=>{
   if(b.title&&/noorden/i.test(b.title))b.title="Terug naar startbeeld";
   if(b.getAttribute?.("aria-label")&&/noorden/i.test(b.getAttribute("aria-label")))
    b.setAttribute("aria-label","Terug naar startbeeld");
  });
 };
 document.addEventListener("click",()=>setTimeout(hernoem,60));
 setTimeout(hernoem,600);
}
const RONDE_T_JS="("+rondeTClient.toString()+")();";
