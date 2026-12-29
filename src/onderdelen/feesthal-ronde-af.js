// ============================================================
// RONDE AF — Teken & Raad diepfix (Franks screenshots 28-12):
// 1. Geen overlap: koppen/hostknoppen/score in eigen rijen,
//    alleen het canvas krimpt/groeit (flex), de rest nooit
//    onder zijn eigen inhoud (dat was de overlap-oorzaak:
//    flex-kinderen met min-height:0 + flex-shrink).
// 2. Canvas groot + scherp: bitmap volgt de echte CSS-maat
//    (was vast 330px hoog terwijl CSS ~180px toonde, dus
//    vervormde lijnen), opnieuw tekenen bij resize/toetsenbord.
// 3. Tekenen stabiel: canvas-knoop, raadformulier (focus +
//    getypte tekst) en kleur/dikte overleven broadcasts.
//    Vroeger bouwde elke state-update het scherm opnieuw:
//    lijn halverwege weg, toetsenbord dicht, kleur gereset.
// 4. Zoom compact (34px), palet één scrollrij.
// Alleen Teken & Raad; andere spellen onaangeraakt.
// ============================================================
function rondeAfClient(){
 const $=id=>document.getElementById(id);
 if(!$("afStijl")){
  const st=document.createElement("style");st.id="afStijl";
  st.textContent=`
  /* Alleen op het tekenscherm, nooit in andere spellen. */
  html body[data-af-spel="draw"][data-ingame] #gameContent{
   display:flex;flex-direction:column;min-height:0;overflow:hidden;gap:4px}
  html body[data-af-spel="draw"][data-ingame] #gameContent>*{
   flex:none!important;min-height:auto!important}
  html body[data-af-spel="draw"][data-ingame] #gameContent>.ri-canvaswrap{
   flex:1 1 0!important;min-height:170px!important}
  /* Kop: spelnaam + ronde links, score rechts, één rij. */
  html body[data-af-spel="draw"] .es-spelkop{
   display:flex;align-items:center;gap:8px;margin:0;min-height:28px}
  html body[data-af-spel="draw"] .es-spelkop .eyebrow{
   flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  html body[data-af-spel="draw"] .es-spelkop .live-score{
   flex:none;margin:0;padding:3px 10px;font-size:13px}
  html body[data-af-spel="draw"] .es-spelkop .live-score strong{font-size:16px}
  /* Statusstrip + hostknoppen compact, nooit over de kop heen. */
  html body[data-af-spel="draw"] #vbStrip{
   display:flex!important;flex-direction:column!important;gap:4px;margin:0}
  html body[data-af-spel="draw"] #vbStrip .vb-strip{
   padding:5px 10px;font-size:13px;white-space:nowrap;overflow:hidden;
   text-overflow:ellipsis}
  html body[data-af-spel="draw"] #vbStrip .vb-bar{margin:0}
  html body[data-af-spel="draw"] #vbStrip .vb-host{
   display:flex;gap:6px;margin:0}
  html body[data-af-spel="draw"] #vbStrip .vb-host button{
   flex:1;min-width:0;min-height:38px!important;padding:4px 6px;
   font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* Titelkaart compact; categorie staat al bij de letters. */
  html body[data-af-spel="draw"] #gameContent>.game-stage{
   padding:6px 10px;margin:0}
  html body[data-af-spel="draw"] #gameContent>.game-stage>.eyebrow,
  html body[data-af-spel="draw"] #gameContent>.game-stage>p.hint{
   display:none!important}
  html body[data-af-spel="draw"] #gameContent>.game-stage h2{
   font-size:20px!important;margin:0!important;line-height:1.2;
   white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* Canvas vult wat overblijft, zoom klein in de hoek. */
  html body[data-af-spel="draw"] .ri-canvaswrap{
   position:relative;border-radius:16px;background:#fff}
  html body[data-af-spel="draw"] #drawCanvas{
   width:100%!important;height:100%!important;max-height:none!important;
   margin:0!important;touch-action:none;display:block}
  html body[data-af-spel="draw"] .ri-zoom{
   right:6px;bottom:6px;gap:4px}
  html body[data-af-spel="draw"] .ri-zoom button{
   width:44px!important;height:44px!important;min-height:44px!important;
   font-size:15px;opacity:.88;border-radius:10px}
  /* Letters + feed + formulier compact onder het canvas. */
  html body[data-af-spel="draw"] .ri-letters{
   font-size:clamp(15px,5.5vw,22px)!important;margin:2px 0 0;line-height:1.25}
  html body[data-af-spel="draw"] .ri-feed{
   max-height:62px!important;margin-top:2px}
  html body[data-af-spel="draw"] .ri-feed div{padding:4px 9px;font-size:13px}
  html body[data-af-spel="draw"] #drawGuessForm{margin-top:2px}
  html body[data-af-spel="draw"] #drawGuessInput{min-height:48px;font-size:16px}
  html body[data-af-spel="draw"] #drawGuessForm button{
   min-height:48px;flex:none}
  html body[data-af-spel="draw"] #drawStatus{margin:0;min-height:0}
  html body[data-af-spel="draw"] #drawStatus:empty{display:none}
  html body[data-af-spel="draw"] #drawClock{
   font-size:14px!important;margin:0!important;min-height:18px}
  /* Tekenaar: palet één scrollrij, tools compact. */
  html body[data-af-spel="draw"] .ri-palet{
   flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;margin:2px 0;
   padding-bottom:2px;scrollbar-width:none}
  html body[data-af-spel="draw"] .ri-palet::-webkit-scrollbar{display:none}
  html body[data-af-spel="draw"] .ri-palet button{
   width:34px;height:34px;min-height:34px;flex:none}
  html body[data-af-spel="draw"] .es-tekenrij{gap:6px}
  html body[data-af-spel="draw"] .es-tekenrij button{
   min-height:40px;font-size:13px;white-space:nowrap;overflow:hidden;
   text-overflow:ellipsis}
  html body[data-af-spel="draw"] #drawColor,
  html body[data-af-spel="draw"] #drawWidth{min-height:40px}
  html body[data-af-spel="draw"] #gameContent>.actions button{
   min-height:42px;padding:6px}
  html body[data-af-spel="draw"] #gameContent>.actions:has(>button.hidden:only-child){
   display:none}
  `;
  document.head.appendChild(st);
 }

 // ---- Staat die broadcasts moet overleven ----
 let afSleutel=null;        // ronde|tekenaar van het bewaarde canvas
 let afTekent=false;        // vinger/pen nu op het canvas
 let afLaatsteSpel=null;    // laatste draw-game (voor repaint)
 let afResizeTimer=null;

 document.addEventListener("pointerdown",e=>{
  if(e.target?.id==="drawCanvas")afTekent=true;
 },true);
 const afLos=()=>{afTekent=false;afPlanMaat()};
 document.addEventListener("pointerup",afLos,true);
 document.addEventListener("pointercancel",afLos,true);

 // Bitmap = CSS-maat × dpr (max 2), daarna alle lijnen opnieuw.
 // Tijdens het tekenen nooit: dat wist de lopende lijn.
 function afCanvasMaat(){
  const c=$("drawCanvas"),g=afLaatsteSpel;
  if(!c||afTekent)return;
  const w=c.clientWidth||0,h=c.clientHeight||0;
  if(w<40||h<40)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const bw=Math.round(w*dpr),bh=Math.round(h*dpr);
  if(Math.abs(c.width-bw)<=2&&Math.abs(c.height-bh)<=2)return;
  c.width=bw;c.height=bh;
  if(g&&typeof paintDrawStroke==="function")
   (g.strokes||[]).forEach(s=>{try{paintDrawStroke(s)}catch(e){}});
 }
 function afPlanMaat(){
  const raf=typeof requestAnimationFrame==="function"
   ?requestAnimationFrame:fn=>setTimeout(fn,16);
  raf(()=>afCanvasMaat());
 }
 // Toetsenbord/fullscreen verandert de canvas-hoogte: meebewegen.
 if(typeof ResizeObserver==="function"){
  const ro=new ResizeObserver(()=>{
   clearTimeout(afResizeTimer);
   afResizeTimer=setTimeout(afCanvasMaat,120);
  });
  const afObserveer=()=>{
   const wrap=document.querySelector(".ri-canvaswrap");
   if(wrap&&wrap.dataset&&wrap.dataset.afRo!=="1"){
    wrap.dataset.afRo="1";ro.observe(wrap)}
  };
  setInterval(()=>{if(!document.hidden&&document.body?.dataset?.afSpel==="draw")afObserveer()},1500);
 }

 const afBaseState=renderState;
 renderState=function(d){
  const g=d?.game;
  const isDraw=g?.id==="draw";
  try{document.body.dataset.afSpel=isDraw?"draw":""}catch(e){}
  if(!isDraw){afSleutel=null;afLaatsteSpel=null;return afBaseState(d)}
  afLaatsteSpel=g;
  const sleutel=(g.round??"")+"|"+(g.drawerId||"");
  const zelfdeRonde=sleutel===afSleutel;
  // Bewaar vóór de herbouw: canvas (lopende lijn + listeners),
  // raadformulier (focus/toetsenbord/tekst), kleur en dikte.
  const oudCanvas=zelfdeRonde?$("drawCanvas"):null;
  const oudForm=zelfdeRonde&&!g.revealed&&!g.guesses?.[playerId]
   ?$("drawGuessForm"):null;
  const kleur=$("drawColor")?.value,dikte=$("drawWidth")?.value;
  const hadFocus=oudForm&&document.activeElement?.id==="drawGuessInput";
  afBaseState(d);
  afSleutel=sleutel;
  try{
   // Canvas terugzetten in de nieuwe wrap (zoomknoppen blijven).
   const nieuwCanvas=$("drawCanvas");
   if(oudCanvas&&nieuwCanvas&&oudCanvas!==nieuwCanvas
    &&typeof nieuwCanvas.replaceWith==="function"){
    nieuwCanvas.replaceWith(oudCanvas);
   }
   // Raadformulier terug: typen gaat gewoon door.
   const nieuwForm=$("drawGuessForm");
   if(oudForm&&nieuwForm&&oudForm!==nieuwForm
    &&typeof nieuwForm.replaceWith==="function"){
    nieuwForm.replaceWith(oudForm);
    if(hadFocus){
     const inp=$("drawGuessInput");
     if(inp&&document.activeElement!==inp)
      inp.focus?.({preventScroll:true});
    }
   }
   // Kleur/dikte van de tekenaar niet resetten bij een gok.
   if(kleur&&$("drawColor"))$("drawColor").value=kleur;
   if(dikte&&$("drawWidth"))$("drawWidth").value=dikte;
   if(kleur){
    document.querySelectorAll("#riPalet [data-kleur]").forEach(b=>
     b.classList.toggle("ri-gekozen",b.dataset.kleur===kleur));
   }
  }catch(e){/* AF mag het spel nooit breken */}
  afPlanMaat();
 };
}
const RONDE_AF_JS="("+rondeAfClient.toString()+")();";
