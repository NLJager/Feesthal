// ============================================================
// FEESTHAL selectie & bereikbaarheid (alleen browserkant)
// Laatste client-laag, geladen via /selectie.js. Herstelt wat de
// oranje knopstijl van feesthal-ux.js/feesthal-feest.js kapotmaakt:
// - avatar-/antwoord-/stemtegels waren feloranje met een oranje
//   selectiering (contrast ~1,3:1): keuze was niet te zien.
// - kleur-swatches verloren hun eigen kleur, het reflexspel zijn
//   rood/groen, en correct/fout moest tegen oranje opboksen.
// - het scrollverbod in feesthal-telefoon.js knipte podium- en
//   stemschermen af bij een volle tafel (12 spelers).
// Deze laag zet daar één centrale selectie-stijl tegenover:
// donkere tegels, gekozen = dubbele ring (wit binnen, donker
// buiten) + ✓-badge + schaal 1.04, niet-gekozen dimt zodra er in
// de groep een keuze is. Plus: "Gekozen: …"-tekst, aria-pressed,
// tril/geluid bij kiezen, in-game scrollen, sticky start/join,
// zichtbare foutmelding, grotere timers, tikdoelen ≥44px en de
// volledige podium-ranglijst (niet alleen de top 3).
// ============================================================

function selectieClient(){
 const st=document.createElement("style");
 st.id="selStijl";
 st.textContent=`
 /* ---------- Basis: tegels donker, niet feloranje ---------- */
 html body button.avatar-choice,html body button.choice,html body button.geo-choice,
 html body .meer-grid button,html body button.tab{
  background:linear-gradient(145deg,#241a12,#171009)!important;color:#fff8ee!important;
  border:1px solid #6b4a26!important;box-shadow:none!important;position:relative}
 html body button.avatar-choice{min-height:96px}
 html body button.avatar-choice span{color:#ffe6c7!important;font-size:12px;font-weight:700}
 html body button.choice,html body button.geo-choice{min-height:60px;font-size:17px;font-weight:800}
 html body .meer-grid button{min-height:52px;font-size:14px;font-weight:750}
 html body button.ux-chip{background:#241a12!important;color:#ffe6c7!important;
  border:1px solid #6b4a26!important;box-shadow:none!important;position:relative;min-height:52px}
 html body button.tab{min-height:56px;font-size:14px;font-weight:800}
 html body button.avatar-choice:hover,html body button.choice:hover,html body button.ux-chip:hover,
 html body button.tab:hover,html body .meer-grid button:hover{filter:brightness(1.35)}
 html body button.avatar-choice:focus-visible,html body button.choice:focus-visible,
 html body button.ux-chip:focus-visible,html body button.tab:focus-visible,
 html body button.ux-swatch:focus-visible,html body .meer-grid button:focus-visible,
 html body .game-tile:focus-visible{
  outline:3px solid #fff!important;outline-offset:2px;
  box-shadow:0 0 0 6px #10121b!important}
 html body button.avatar-choice:active,html body button.choice:active,
 html body button.ux-chip:active{transform:scale(.98)}

 /* ---------- Gekozen: dubbele ring + ✓-badge + schaal ---------- */
 html body button.avatar-choice.selected,html body button.choice.picked,
 html body button.geo-choice.picked,html body .meer-grid button.picked,
 html body button[data-vote].picked,html body button.ux-chip.gekozen,
 html body button.ux-swatch.gekozen,html body button.tab.active,
 html body button.selected,html body button.picked,html body button.gekozen{
  background:linear-gradient(145deg,#4a2f14,#2c1c0c)!important;color:#fff!important;
  border-color:#fff!important;opacity:1!important;z-index:2;
  transform:scale(1.04);
  box-shadow:0 0 0 3px #ffffff,0 0 0 6px #10121b,0 12px 26px #000b!important}
 html body button.tab.active{background:#ffffff!important;color:#10121b!important;transform:scale(1.02)}
 html body button.avatar-choice.selected::after,html body button.choice.picked::after,
 html body button.geo-choice.picked::after,html body .meer-grid button.picked::after,
 html body button[data-vote].picked::after,html body button.ux-chip.gekozen::after,
 html body button.ux-swatch.gekozen::after,html body button.tab.active::after,
 html body button.selected::after,html body button.picked::after,html body button.gekozen::after{
  content:"✓";position:absolute;top:-11px;right:-11px;width:27px;height:27px;z-index:3;
  display:grid;place-items:center;border-radius:50%;pointer-events:none;
  background:#ffffff;color:#10121b;font-size:17px;font-weight:900;line-height:1;
  box-shadow:0 0 0 3px #10121b,0 4px 10px #0009}
 html body button.tab.active::after{top:-8px;right:-4px;width:23px;height:23px;font-size:14px}
 /* Ruimte voor badge + schaal, anders knipt overflow-x van #gameContent ze af */
 html body .avatar-grid,html body .geo-choices,html body .versus,
 html body .ux-chips,html body .ux-swatches,html body .meer-grid{padding:9px 7px 5px}
 html body .tabs{overflow:visible!important}
 html body button.ux-swatch.gekozen::after{top:-7px;right:-7px;width:23px;height:23px;font-size:14px}
 /* Correct/fout blijft wint van de gekozen-stijl; badge vertelt mee */
 html body button.choice.correct,html body button.choice[data-result="correct"]{
  background:linear-gradient(145deg,#176442,#0d3524)!important;color:#eafff2!important;
  border-color:#68f0a8!important;opacity:1!important;
  box-shadow:0 0 0 3px #68f0a8,0 0 0 6px #10121b,0 12px 26px #000b!important}
 html body button.choice.correct::after{content:"✓";background:#68f0a8;color:#0d3524}
 html body button.choice.incorrect,html body button.choice[data-result="wrong"]{
  background:linear-gradient(145deg,#702b37,#3b1721)!important;color:#ffecee!important;
  border-color:#ff6f7d!important;opacity:1!important;
  box-shadow:0 0 0 3px #ff6f7d,0 0 0 6px #10121b,0 12px 26px #000b!important}
 html body button.choice.incorrect::after{content:"✗";background:#ff8f91;color:#3b1721}

 /* ---------- Niet-gekozen dimt zodra de groep een keuze heeft ---------- */
 .avatar-grid.sel-heeft-keuze .avatar-choice:not(.selected),
 .avatar-grid:has(.selected) .avatar-choice:not(.selected),
 .geo-choices.sel-heeft-keuze .choice:not(.picked):not(.correct),
 .geo-choices:has(.picked) .choice:not(.picked):not(.correct),
 .geo-choices:has(.correct) .choice:not(.correct),
 .versus.sel-heeft-keuze .choice:not(.picked):not(.correct),
 .versus:has(.picked) .choice:not(.picked):not(.correct),
 .ux-chips.sel-heeft-keuze .ux-chip:not(.gekozen),
 .ux-chips:has(.gekozen) .ux-chip:not(.gekozen),
 .ux-swatches.sel-heeft-keuze .ux-swatch:not(.gekozen),
 .ux-swatches:has(.gekozen) .ux-swatch:not(.gekozen),
 .meer-grid.sel-heeft-keuze button:not(.picked),
 .meer-grid:has(.picked) button:not(.picked){
  opacity:.5!important;filter:saturate(.4) brightness(.8)}
 .tabs.sel-heeft-keuze .tab:not(.active),.tabs:has(.active) .tab:not(.active){opacity:.72}
 html body button.choice:disabled:not(.picked):not(.correct):not(.incorrect){opacity:.5!important}

 /* ---------- Swatches: echte kleur terug (inline verliest van !important) ---------- */
 html body button.ux-swatch{width:52px;height:52px;min-width:52px;min-height:52px;
  border-radius:50%!important;padding:0;position:relative;
  box-shadow:inset 0 0 0 2px #fff6,0 4px 12px #0008!important}
 html body button.ux-swatch[data-kleur="#ff7a00"],html body button.ux-swatch[data-accent="#ff7a00"]{background:#ff7a00!important}
 html body button.ux-swatch[data-kleur="#e63946"],html body button.ux-swatch[data-accent="#e63946"]{background:#e63946!important}
 html body button.ux-swatch[data-kleur="#ffb703"],html body button.ux-swatch[data-accent="#ffb703"]{background:#ffb703!important}
 html body button.ux-swatch[data-kleur="#2a9d8f"],html body button.ux-swatch[data-accent="#2a9d8f"]{background:#2a9d8f!important}
 html body button.ux-swatch[data-kleur="#4361ee"],html body button.ux-swatch[data-accent="#4361ee"]{background:#4361ee!important}
 html body button.ux-swatch[data-kleur="#9b5de5"],html body button.ux-swatch[data-accent="#9b5de5"]{background:#9b5de5!important}
 html body button.ux-swatch[data-kleur="#f15bb5"],html body button.ux-swatch[data-accent="#f15bb5"]{background:#f15bb5!important}
 html body button.ux-swatch[data-kleur="#00bbf9"],html body button.ux-swatch[data-accent="#00bbf9"]{background:#00bbf9!important}
 html body button.ux-swatch[data-kleur="#80b918"],html body button.ux-swatch[data-accent="#80b918"]{background:#80b918!important}
 html body button.ux-swatch[data-kleur="#ffffff"],html body button.ux-swatch[data-accent="#ffffff"]{background:#ffffff!important}
 html body button.ux-swatch.gekozen{transform:scale(1.12)}

 /* ---------- Spel-tegels: hover/focus/active zichtbaar ---------- */
 html body .game-tile{border:1px solid #6b4a26!important;min-height:84px;transition:transform .12s ease,background .12s ease,border-color .12s ease}
 html body .game-tile:hover{background:#2c1e10!important;border-color:#ffb35c!important}
 html body .game-tile:active{transform:scale(.99);background:#3a2812!important}
 html body .game-tile button{min-height:48px;min-width:76px}

 /* ---------- Reflexspel: rood = wachten, groen = NU ---------- */
 html body button#xWait.sel-reflex-wacht,html body button#xWait{
  background:linear-gradient(145deg,#c62828,#7f1d1d)!important;color:#fff!important;
  border:3px solid #ff8f91!important;min-height:200px!important;border-radius:20px;
  box-shadow:0 0 0 3px #10121b,0 14px 30px #000a!important}
 html body button#xWait .hint{color:#ffd9d9!important;font-size:15px}
 html body button#xGo.sel-reflex-nu,html body button#xGo{
  background:linear-gradient(145deg,#22c55e,#15803d)!important;color:#fff!important;
  border:3px solid #bbf7d0!important;min-height:200px!important;border-radius:20px;
  font-size:36px!important;font-weight:900;
  box-shadow:0 0 0 3px #10121b,0 14px 30px #000a!important}
 html body button#xGo:disabled{opacity:.88!important}

 /* ---------- "Gekozen: …" + foutmelding + toast ---------- */
 .sel-gekozen-tekst{margin:12px 0 2px;padding:10px 14px;border-radius:14px;text-align:center;
  background:#ffffff;color:#10121b;font-size:16px;font-weight:900;
  box-shadow:0 0 0 3px #10121b,0 8px 20px #0007}
 .sel-gekozen-tekst:empty{display:none}
 html body #error:not(:empty),html body #gameNotice:not(:empty){
  display:block;margin-top:12px;padding:12px 14px;border-radius:14px;
  background:#5b1a1a!important;border:2px solid #ff8f91;color:#ffe1e1!important;
  font-size:15px;font-weight:800;line-height:1.4}
 #selToast{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:50%;
  transform:translate(-50%,-16px);z-index:90;max-width:92vw;padding:13px 18px;
  border-radius:16px;background:#5b1a1a;border:2px solid #ff8f91;color:#ffe1e1;
  font-size:16px;font-weight:800;text-align:center;box-shadow:0 14px 34px #000b;
  opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease}
 #selToast.sel-toast-zichtbaar{opacity:1;transform:translate(-50%,0)}
 /* Uitnodiging via ?kamer= is info, geen fout */
 html body #error.sel-info:not(:empty){background:#123524!important;border-color:#68f0a8;color:#eafff2!important}
 #selToast.sel-info{background:#123524;border-color:#68f0a8;color:#eafff2}

 /* ---------- Startscherm: sticky start/join altijd bereikbaar ---------- */
 #selCtaBalk{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:35;
  display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px;padding:10px;
  background:#160b03f2;border:1px solid #7a4b1f;border-radius:20px;
  box-shadow:0 16px 36px #000c;backdrop-filter:blur(10px)}
 #selCtaBalk button{min-height:58px;font-size:16px;margin:0}
 #setup #joinBox{scroll-margin-bottom:110px}
 #setup .hero .actions button{width:100%}

 /* ---------- Merkblok-contrast ---------- */
 html body .brand{margin-bottom:12px;padding:20px 12px 16px;border-radius:24px;
  background:linear-gradient(160deg,#2c1c0cee,#140a02f2);border:1px solid #7a4b1f;
  box-shadow:0 14px 34px #0008}
 html body .brand h1{color:#ffffff!important;text-shadow:0 3px 18px #000c!important}
 html body .brand p{color:#ffe6c7!important;font-weight:650}
 html body .brand .eyebrow{color:#ffd9a0!important}
 html body .brand-mark{background:linear-gradient(145deg,#ffffff,#ffb35c)!important;color:#241407!important}

 /* ---------- In-game scrollen: podium/stemmen bereikbaar bij 12 spelers ---------- */
 html body[data-ingame] #gameContent{
  overflow-y:auto!important;overflow-x:hidden!important;
  overscroll-behavior:contain;-webkit-overflow-scrolling:touch;
  scrollbar-gutter:stable;padding:2px 3px 16px}
 html body[data-ingame] #gameContent>*{flex:0 0 auto!important}
 html body[data-ingame] #gameContent>#xBox,html body[data-ingame] #gameContent>#zBox{
  flex:1 1 auto!important;min-height:0;overflow:visible!important}
 html body[data-ingame] #xGo,html body[data-ingame] #xWait{flex:1 0 auto!important}
 html body[data-ingame] .players{overflow:visible!important;max-height:none!important}
 html body[data-ingame] #drawCanvas{height:min(46dvh,360px)!important;flex:none!important}
 html body[data-ingame] #panoView{height:min(44dvh,420px)!important;flex:none!important}
 html body[data-ingame] #panoMap{height:min(38dvh,360px)!important;flex:none!important}
 html body[data-ingame] .podium-name{font-size:14px}
 html body[data-ingame] .podium-points{font-size:13px}

 /* ---------- Volledige podium-ranglijst, scrollbaar ---------- */
 .sel-ranglijst{margin:14px 0 4px;text-align:left}
 .sel-ranglijst h3{margin:0 0 8px;font-size:17px;color:#fff}
 .sel-rang-lijst{display:grid;gap:7px;max-height:46dvh;overflow-y:auto;
  overscroll-behavior:contain;padding:2px}
 .sel-rang-rij{min-height:48px}
 .sel-rang-rij.sel-rang-ik{border-color:#fff!important;
  box-shadow:0 0 0 2px #fff,0 0 0 5px #10121b!important}
 .sel-rang-avatar{display:inline-grid;place-items:center;width:38px;height:38px;flex:none}
 .sel-rang-avatar .portrait{width:38px;height:38px}
 .sel-rang-nr{min-width:38px;text-align:center;font-size:17px;font-weight:900}

 /* ---------- Reactiebalk: niet over tabs/chat heen, tikdoelen ≥44px ---------- */
 html body #reactBar button{min-height:50px!important;font-size:23px;
  background:#241a12!important;color:#fff!important;border:1px solid #6b4a26!important;
  box-shadow:none!important}
 html body[data-inroom]:not([data-ingame]) #reactBar{
  bottom:calc(90px + env(safe-area-inset-bottom,0px))!important;z-index:40}
 html body[data-inroom]:not([data-ingame]) main{padding-bottom:158px!important}
 html body #chatform{scroll-margin-bottom:170px}
 html body .vb-mini{min-width:44px;min-height:44px;display:inline-grid;place-items:center}
 html body #cbCode{min-height:44px;padding:6px 8px;display:inline-flex;align-items:center}
 html body #cbSnd,html body #vbTril{min-width:44px;min-height:44px;display:inline-grid;place-items:center}
 html body #backLobby,html body #pauzeKnop{min-height:44px}
 html body .chatrow button{min-height:52px}

 /* ---------- Grotere timers en tekst in-game ---------- */
 html body[data-ingame] #gameContent .hint,html body[data-ingame] #gameContent .note{
  font-size:14px!important;line-height:1.45;color:#e8e2d4}
 html body[data-ingame] #gameContent .eyebrow{font-size:12px}
 html body[data-ingame] #gameContent h2{font-size:clamp(21px,5.8vw,29px);line-height:1.25}
 html body[data-ingame] #xClock,html body[data-ingame] #zClock,html body[data-ingame] #gameClock,
 html body[data-ingame] #geoClock,html body[data-ingame] #estimateClock,
 html body[data-ingame] #drawClock,html body[data-ingame] #panoClock{
  font-size:21px!important;font-weight:900;letter-spacing:1px;text-align:center;
  color:#ffffff!important;margin:8px 0!important;min-height:26px}
 html body[data-ingame] .vb-bar{height:15px!important;border-radius:8px}
 html body[data-ingame] .live-score{font-size:15px;padding:8px 16px}
 html body[data-ingame] .live-score strong{font-size:23px}
 html body[data-ingame] .player-name{font-size:15px}
 html body[data-ingame] .player-meta{font-size:13px!important}
 html body[data-ingame] .vb-strip{font-size:15px;line-height:1.4}
 html body[data-ingame] input,html body[data-ingame] select{min-height:54px;font-size:17px}
 html body[data-ingame] button.choice,html body[data-ingame] button.geo-choice{
  min-height:58px!important;font-size:17px!important;padding:12px 8px}

 @media (prefers-reduced-motion:reduce){
  html body button.avatar-choice.selected,html body button.choice.picked,
  html body button.ux-chip.gekozen,html body button.tab.active{transform:none}
  #selToast{transition:none}}
 body[data-effects="off"] button.avatar-choice.selected,
 body[data-effects="off"] button.choice.picked,
 body[data-effects="off"] button.ux-chip.gekozen{transform:none}
 `;
 document.head.appendChild(st);

 const qsa=sel=>[...document.querySelectorAll(sel)];
 const zetTekst=(el,tekst)=>{if(el&&el.textContent!==tekst)el.textContent=tekst};
 const zetPressed=(el,aan)=>{
  if(!el||typeof el.setAttribute!=="function")return;
  const waarde=aan?"true":"false";
  if(typeof el.getAttribute!=="function"||el.getAttribute("aria-pressed")!==waarde)
   el.setAttribute("aria-pressed",waarde);
 };
 const zetLabel=(el,tekst)=>{
  if(!el||typeof el.setAttribute!=="function")return;
  if(typeof el.getAttribute!=="function"||el.getAttribute("aria-label")!==tekst)
   el.setAttribute("aria-label",tekst);
 };

 // ---------- Tril + subtiel geluid bij kiezen ----------
 let AC=null;
 function feedback(){
  try{
   if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)navigator.vibrate(15);
  }catch(e){}
  if(localStorage.getItem("feesthal-mute")==="1")return;
  try{
   if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
   if(AC.state!=="running")AC.resume();
   const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;
   o.type="sine";o.frequency.value=880;
   g.gain.setValueAtTime(.035,t);
   g.gain.exponentialRampToValueAtTime(.0001,t+.09);
   o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.11);
  }catch(e){}
 }

 // ---------- "Gekozen: …"-regels en sticky CTA-balk ----------
 function maakGekozenRegel(id,naEl){
  if(!naEl||$(id))return;
  const p=document.createElement("p");
  p.id=id;p.className="sel-gekozen-tekst";
  if(typeof p.setAttribute==="function")p.setAttribute("aria-live","polite");
  naEl.after?.(p);
 }
 maakGekozenRegel("selGekozenStart",$("avatarGrid"));
 maakGekozenRegel("selGekozenLook",$("uxAvatars"));
 maakGekozenRegel("selGekozenThema",$("uxThemas"));

 (function stickyCta(){
  const setup=$("setup"),start=$("create"),join=$("join");
  if(!setup||!start||!join||$("selCtaBalk"))return;
  const balk=document.createElement("div");
  balk.id="selCtaBalk";
  balk.append(start,join); // zelfde knoppen/ids/handlers, nu altijd in beeld
  setup.appendChild(balk);
 })();

 const foutEl=$("error");
 if(foutEl&&typeof foutEl.setAttribute==="function"){
  foutEl.setAttribute("role","alert");
  foutEl.setAttribute("aria-live","assertive");
 }
 let laatsteFout="",toastTimer=null;
 function toonFout(tekst){
  let toast=$("selToast");
  if(!toast){
   toast=document.createElement("div");
   toast.id="selToast";
   if(typeof toast.setAttribute==="function")toast.setAttribute("role","alert");
   document.body.appendChild(toast);
  }
  zetTekst(toast,tekst);
  toast.classList?.toggle("sel-info",tekst.startsWith("Je bent uitgenodigd"));
  toast.classList?.add("sel-toast-zichtbaar");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList?.remove("sel-toast-zichtbaar"),4500);
 }
 function checkFout(){
  const tekst=($("error")?.textContent||"").trim();
  if(!tekst){laatsteFout="";return}
  if(tekst===laatsteFout)return;
  laatsteFout=tekst;
  $("error")?.classList?.toggle("sel-info",tekst.startsWith("Je bent uitgenodigd"));
  toonFout(tekst);
  $("error")?.scrollIntoView?.({behavior:"smooth",block:"center"});
 }

 function avatarNaam(){
  const me=(typeof state!=="undefined"?state?.players:[] )?.find?.(p=>p.id===playerId);
  const id=me?.avatar||(typeof selectedAvatar!=="undefined"?selectedAvatar:null);
  const lijst=typeof AVATARS!=="undefined"?AVATARS:[];
  return lijst.find(a=>a.id===id)?.name||"";
 }

 // ---------- Centrale sync: aria, swatch-kleuren, dim-groepen, teksten ----------
 function sync(){
  // Swatches: echte kleur als inline !important, ook voor toekomstige kleuren
  qsa(".ux-swatch").forEach(b=>{
   const kleur=b.dataset?.kleur||b.dataset?.accent;
   if(kleur&&/^#[0-9a-f]{6}$/i.test(kleur)&&b.dataset.selKleur!==kleur){
    b.dataset.selKleur=kleur;
    try{b.style.setProperty("background",kleur,"important")}catch(e){}
   }
  });
  // Groepen met een keuze markeren (dimmen; :has doet hetzelfde in CSS)
  qsa(".avatar-grid,.geo-choices,.versus,.ux-chips,.ux-swatches,.meer-grid,.tabs")
   .forEach(gr=>{
    const heeft=!!gr.querySelector?.(".selected,.picked,.gekozen,.active");
    if(gr.classList?.contains("sel-heeft-keuze")!==heeft)
     gr.classList?.toggle("sel-heeft-keuze",heeft);
   });
  // aria-pressed op alle selectieknoppen
  qsa(".avatar-choice,.choice,.geo-choice,.ux-chip,.ux-swatch,.tab,[data-vote]")
   .forEach(b=>zetPressed(b,
    b.classList.contains("selected")||b.classList.contains("picked")||
    b.classList.contains("gekozen")||b.classList.contains("active")));
  const rustig=$("vbRustig");
  if(rustig)zetPressed(rustig,
   !!(typeof state!=="undefined"&&state?.rustig)||/:\s*aan/.test(rustig.textContent||""));
  const geluid=$("cbSnd");
  if(geluid){zetPressed(geluid,localStorage.getItem("feesthal-mute")!=="1");zetLabel(geluid,"Geluid aan of uit")}
  const trilKnop=$("vbTril");
  if(trilKnop){zetPressed(trilKnop,localStorage.getItem("feesthal-tril")!=="0");zetLabel(trilKnop,"Trillen aan of uit")}
  // "Gekozen: …" op startscherm en in Uiterlijk
  const naam=avatarNaam();
  zetTekst($("selGekozenStart"),naam?"Gekozen: "+naam:"");
  zetTekst($("selGekozenLook"),naam?"Gekozen karakter: "+naam:"");
  const thema=document.querySelector("[data-lq-thema].gekozen")||document.querySelector("[data-thema].gekozen");
  zetTekst($("selGekozenThema"),
   thema?"Gekozen thema: "+thema.textContent.trim():"");
  // Reflexspel: eigen classes + labels naast de id-stijl
  const wacht=$("xWait"),nu=$("xGo");
  if(wacht){wacht.classList?.add("sel-reflex-wacht");zetLabel(wacht,"Wacht op groen. Niet klikken, dan ben je uit.")}
  if(nu){nu.classList?.add("sel-reflex-nu");zetLabel(nu,"Groen! Klik nu!")}
  // Spel-tegels ook met toetsenbord bedienbaar
  qsa(".game-tile").forEach(t=>{
   if(t.dataset?.selKeys)return;
   if(t.dataset)t.dataset.selKeys="1";
   if(typeof t.setAttribute==="function"){
    t.setAttribute("tabindex","0");
    t.setAttribute("role","button");
    const kop=t.querySelector?.("h3")?.textContent?.trim();
    if(kop)zetLabel(t,"Spel: "+kop);
   }
   t.addEventListener?.("keydown",e=>{
    if(e.key==="Enter"||e.key===" "){e.preventDefault?.();t.click?.()}
   });
  });
  checkFout();
 }

 // ---------- Volledige podium-ranglijst (alle spelers, scrollbaar) ----------
 function podiumRanglijst(g){
  if(!g||g.id!=="podium"||!Array.isArray(g.ranking)||!g.ranking.length)return;
  const box=$("gameContent");
  if(!box)return;
  box.querySelector?.("#selRanglijst")?.remove?.();
  const eenheid=typeof pointUnit==="function"?pointUnit():"punten";
  const lijst=typeof AVATARS!=="undefined"?AVATARS:[];
  const medailles=["🥇","🥈","🥉"];
  const w=document.createElement("div");
  w.id="selRanglijst";w.className="sel-ranglijst";
  w.innerHTML=`<h3>🏆 Volledige ranglijst · ${g.ranking.length} spelers</h3>
   <div class="sel-rang-lijst">`+g.ranking.map((p,i)=>{
    const a=lijst.find(x=>x.id===p.avatar);
    const svg=a&&typeof avatarSvg==="function"?avatarSvg(a):"";
    const ik=p.id===playerId;
    return `<div class="player sel-rang-rij${ik?" sel-rang-ik":""}${p.connected===false?" player-offline":""}">
     <span class="sel-rang-nr">${medailles[i]||(i+1)+"."}</span>
     <span class="sel-rang-avatar">${svg}</span>
     <span class="player-name">${escapeHtml(p.name||"Speler")}${ik?" (jij)":""}</span>${p.connected===false?'<span class="ra-weg">💤 even weg</span>':""}
     <span class="score">${p.score||0} ${escapeHtml(eenheid)}</span></div>`;
   }).join("")+"</div>";
  const anker=box.querySelector?.("#meerVote")||box.querySelector?.("#avondPodium")||
   box.querySelector?.("#allesBadges");
  if(anker&&typeof box.insertBefore==="function")box.insertBefore(w,anker);
  else box.appendChild(w);
 }

 // ---------- Bijwerken na elke render, klik en DOM-wijziging ----------
 let gepland=false;
 function planSync(){
  if(gepland)return;
  gepland=true;
  setTimeout(()=>{gepland=false;try{sync()}catch(e){}},40);
 }
 document.addEventListener("click",e=>{
  const b=e.target?.closest?.(
   ".avatar-choice,.choice,.geo-choice,.ux-chip,.ux-swatch,.tab,[data-vote]");
  if(b&&!b.disabled)feedback();
  planSync();
 });
 if(typeof MutationObserver==="function"&&document.body){
  new MutationObserver(planSync).observe(document.body,
   {childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
 }
 const basisState=renderState;
 renderState=function(d){basisState(d);try{sync()}catch(e){}};
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{podiumRanglijst(g);sync()}catch(e){}
 };
 try{sync()}catch(e){}
}
const SELECTIE_JS="("+selectieClient.toString()+")();";
