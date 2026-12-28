// ============================================================
// FEESTHAL één scherm (alleen browserkant, laatste client-laag)
// Frank: "pagina's veel te lang, moet binnen 1 telefoonscherm
// passen zonder scrollen."
//
// Vaste app-shell van 100dvh: compacte kopbalk, flexibel
// contentgebied, reactiebalk + tabbalk onderaan in de flow
// (niet fixed, dus nooit overlappend). De pagina zelf scrollt
// nooit; alleen interne lijsten mogen scrollen als het echt
// niet anders kan: chatgeschiedenis, spelers-/klassementlijst
// (12 spelers), uitslaglijsten, podium-ranglijst, eigen-vragen-
// lijst en teamindeling. Lange schermen zijn heringedeeld met
// segmenten/accordeons en filters in plaats van alleen kleiner
// gemaakt:
// - start: karakterraster (5 kolommen) + naam + code + CTA
// - lobby: uitnodiging compact (QR/deel als overlay), avond +
//   spelknop vast, segmenten Spelers / Stand / Eigen vragen,
//   chat als overlay met ongelezen-teller
// - spellenbibliotheek: raster van 3 kolommen + categoriechips
// - partyleader: accordeon Wedstrijd / Per spel / Klassement /
//   Rustige timers
// - uiterlijk: segmenten Karakter / Thema / Geluid / Voor
//   iedereen (met subsegmenten)
// - spellen: vraag, opties, timer en klaar-teller tegelijk in
//   beeld; uitslaglijst scrollt intern; CTA's onderaan vast
// - podium: top-3 compact, segmenten Ranglijst / Stemmen,
//   doorgaan-knop onderaan vast
// Selectie-zichtbaarheid (dubbele ring, ✓, dimmen, Gekozen-
// tekst) en alle features blijven intact: deze laag laadt als
// laatste en herindeelt alleen de bestaande DOM.
// ============================================================

function eenschermClient(){
 // Echte zichtbare hoogte meten (Opera/Samsung/Chrome balken):
 // visualViewport is de enige betrouwbare maat; zet --app-hoogte
 // en --app-top zodat shell + fixed CTA altijd in beeld staan,
 // ook als het toetsenbord opent of balken in-/uitklappen.
 (function meetAppHoogte(){
  const zet=()=>{
   try{
    const vv=window.visualViewport;
    const h=vv?vv.height:window.innerHeight;
    const top=vv?vv.offsetTop:0;
    if(h>0)document.documentElement.style.setProperty("--app-hoogte",Math.round(h)+"px");
    document.documentElement.style.setProperty("--app-top",Math.round(top||0)+"px");
   }catch(e){}
  };
  zet();
  try{
   window.visualViewport?.addEventListener?.("resize",zet);
   window.visualViewport?.addEventListener?.("scroll",zet);
   window.addEventListener?.("resize",zet);
   window.addEventListener?.("orientationchange",()=>setTimeout(zet,60));
  }catch(e){}
 })();

 // Volledig scherm vragen (Frank, 28-12): op start- en spelscherm.
 // Eén keer vragen, keuze onthouden, daarna alleen een ⛶-knop in
 // merkrij (start) en codebalk (kamer/spel). Meer ruimte = groter spel.
 (function volledigScherm(){
  const sleutel="fh-volledig-scherm";
  const pref=()=>{try{return localStorage.getItem(sleutel)}catch(e){return null}};
  const zetPref=v=>{try{localStorage.setItem(sleutel,v)}catch(e){}};
  const isFs=()=>!!document.fullscreenElement;
  const kan=()=>!!(document.fullscreenEnabled&&document.documentElement.requestFullscreen);
  const stijl=document.createElement("style");stijl.id="esFsStijl";
  stijl.textContent=`
  .es-fs-knop{flex:none;width:48px;height:48px;min-height:48px;padding:0;margin-left:auto;
   border-radius:14px;font-size:20px;background:#10121bcc;color:#fff;border:1px solid #ffffff44;box-shadow:none}
  html body #codeBar .es-fs-knop{margin-left:6px}
  .es-fs-knop.es-fs-pulse{animation:esFsPulse 1.6s ease-in-out infinite}
  @keyframes esFsPulse{50%{box-shadow:0 0 0 5px #ffb70366}}
  #esFsVraag{flex:none;display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:16px;
   background:#10121bd9;color:#fff;border:1px solid #ffffff44;font-size:14px}
  #esFsVraag span{flex:1}
  #esFsVraag button{min-height:48px;padding:8px 14px;border-radius:12px}
  #esFsHint{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--app-hoogte,100svh)*0 + 84px);
   z-index:90;background:#10121bee;color:#fff;padding:10px 14px;border-radius:14px;font-size:14px;
   border:1px solid #ffffff44;display:none;max-width:92vw;text-align:center}
  @media (prefers-reduced-motion:reduce){.es-fs-knop.es-fs-pulse{animation:none}}`;
  document.head.appendChild(stijl);
  const hint=document.createElement("div");hint.id="esFsHint";document.body.appendChild(hint);
  let hintTimer=null;
  const toonHint=t=>{hint.textContent=t;hint.style.display="block";
   clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.style.display="none",4200)};
  async function wissel(){
   try{
    if(isFs())await document.exitFullscreen();
    else{
     try{await document.documentElement.requestFullscreen({navigationUI:"hide"})}
     catch(e){await document.documentElement.requestFullscreen()}
    }
   }catch(e){
    toonHint("Volledig scherm lukt niet in deze browser. Verberg de browserbalk of draai je telefoon voor meer ruimte.");
   }
   werkBij();
  }
  const knoppen=[];
  function maakKnop(ouder){
   if(!ouder||ouder.querySelector(".es-fs-knop"))return;
   const b=document.createElement("button");
   b.type="button";b.className="es-fs-knop";b.textContent="⛶";
   b.title="Volledig scherm";b.setAttribute("aria-label","Volledig scherm aan/uit");
   b.addEventListener("click",wissel);
   ouder.appendChild(b);knoppen.push(b);
  }
  function werkBij(){
   for(const b of knoppen){
    b.textContent=isFs()?"✕":"⛶";
    b.classList.toggle("es-fs-pulse",!isFs()&&pref()==="aan");
   }
   const vraag=document.getElementById("esFsVraag");
   if(vraag&&isFs())vraag.remove();
  }
  maakKnop(document.querySelector(".brand"));
  maakKnop(document.getElementById("codeBar"));
  document.addEventListener("fullscreenchange",()=>{
   if(isFs())zetPref("aan");
   werkBij();
   // Hoogte opnieuw meten na fullscreen-wissel
   try{window.dispatchEvent(new Event("resize"))}catch(e){}
  });
  // Eén keer vragen op het startscherm; keuze wordt onthouden.
  if(kan()&&!isFs()&&pref()===null){
   const setup=document.getElementById("setup");
   if(setup&&!document.getElementById("esFsVraag")){
    const vraag=document.createElement("div");vraag.id="esFsVraag";
    vraag.innerHTML="<span>⛶ <strong>Volledig scherm?</strong> Meer ruimte om te spelen, zonder browserbalken.</span>";
    const ja=document.createElement("button");ja.type="button";ja.textContent="Ja, graag";
    ja.addEventListener("click",()=>{zetPref("aan");vraag.remove();wissel()});
    const nee=document.createElement("button");nee.type="button";nee.className="secondary";nee.textContent="Nee";
    nee.addEventListener("click",()=>{zetPref("nee");vraag.remove();werkBij()});
    vraag.append(ja,nee);
    setup.prepend(vraag);
   }
  }
  werkBij();
 })();
 const st=document.createElement("style");
 st.id="esStijl";
 st.textContent=`
 /* ================= App-shell: nooit paginascroll ================= */
 html,body{height:100%}
 /* svh als eindwaarde, niet dvh: Opera Android rekent ook svh inclusief eigen onderste
    navigatiebalk, dus eenheden alleen zijn onbetrouwbaar (Frank,
    28-12). Daarom meet de JS visualViewport in --app-hoogte;
    svh blijft alleen de fallback vóór de eerste meting. */
 html body{height:100vh;height:100dvh;height:100svh;height:var(--app-hoogte,100svh);
  position:fixed;inset:0;top:var(--app-top,0px);overflow:hidden!important;
  overscroll-behavior:none}
 html body main{height:100%;max-width:640px;margin:0 auto;overflow:hidden;
  display:flex;flex-direction:column;gap:6px;
  padding:calc(6px + env(safe-area-inset-top,0px)) 10px calc(6px + env(safe-area-inset-bottom,0px))}
 html body .card{margin:0;padding:12px;border-radius:18px}
 html body button{min-height:48px}
 html body input,html body select{min-height:48px;padding:10px 12px}
 html body label{margin:6px 0 4px}
 html body .hint,html body .note{font-size:13px;line-height:1.35}
 html body h2{line-height:1.2}

 /* Compacte merkrij op het startscherm, weg in de kamer */
 html body .brand{flex:none;display:flex;align-items:center;gap:10px;text-align:left;
  padding:7px 12px;margin:0;border-radius:18px}
 html body .brand-mark{width:36px;height:36px;font-size:15px;border-radius:12px;flex:none}
 html body .brand h1{font-size:22px;margin:0;letter-spacing:3px}
 html body .brand p,html body .brand .eyebrow{display:none}
 html body[data-inroom] .brand{display:none}
 html body #codeBar{flex:none;margin:0;padding:4px 8px;min-height:48px}

 html body #setup,html body #lobby{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;gap:6px;overflow:hidden}
 html body #setup.hidden,html body #lobby.hidden{display:none!important}
 html body[data-inroom] main,html body[data-inroom]:not([data-ingame]) main{
  padding-bottom:calc(6px + env(safe-area-inset-bottom,0px))!important}
 html body[data-ingame] main{height:100%;max-width:640px;margin:0 auto;
  padding:calc(6px + env(safe-area-inset-top,0px)) 10px calc(6px + env(safe-area-inset-bottom,0px))}

 /* Tabbalk + reactiebalk in de flow onderaan: nooit overlappend */
 html body .tabs{position:static!important;flex:none;order:10;margin:0;
  padding:4px;gap:6px;border-radius:16px}
 html body button.tab{min-height:52px;flex:1;padding:6px 2px;font-size:13px}
 html body #reactBar{position:static!important;flex:none;order:9;margin:0;padding:4px;gap:6px}
 html body[data-inroom]:not([data-ingame]) #reactBar{bottom:auto!important}
 html body #reactBar button{min-height:48px!important}
 html body .panel{flex:1 1 auto;min-height:0;overflow:hidden;order:2}
 html body .panel.active{display:flex;flex-direction:column;gap:6px}
 html body #gameView{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;order:2}
 html body #gameView.hidden{display:none!important}
 html body[data-ingame] #lobby{flex:1 1 auto;min-height:0}
 html body[data-ingame] #gameView>.card{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;margin:0;padding:10px;overflow:hidden}
 html body[data-ingame] #gameView .topbar{flex:none;margin:0 0 2px}
 html body #backLobby,html body #pauzeKnop{min-height:44px;padding:6px 10px}

 /* Segmenten en accordeon-chips */
 .es-segment{display:flex;gap:6px;flex:none}
 .es-segment button{flex:1;min-height:48px;padding:6px 2px;font-size:13px;font-weight:800;
  border-radius:13px;background:#241a12!important;color:#ffe6c7!important;
  border:1px solid #6b4a26!important;box-shadow:none!important;position:relative}
 .es-segment button.es-aan{background:#ffffff!important;color:#10121b!important;
  box-shadow:0 0 0 3px #10121b,0 6px 16px #0009!important}
 .es-pane{flex:1 1 auto;min-height:0;display:none;flex-direction:column;gap:6px;overflow:hidden}
 .es-pane.es-aan{display:flex}

 /* ================= Startscherm ================= */
 html body #setup .hero{display:none} /* start/join staan in de CTA-balk, codeveld is zichtbaar */
 html body #setup .card{flex:none}
 html body #setup .es-karakterkaart{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #setup .es-karakterkaart h2{font-size:17px;margin:0}
 html body #setup .es-karakterkaart .hint{display:none}
 html body #avatarGrid{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
 html body .avatar-grid{grid-template-columns:repeat(5,1fr);gap:6px;margin-top:6px;
  padding:8px 6px 4px;align-content:start}
 html body button.avatar-choice{min-height:62px;padding:5px 2px;border-radius:14px}
 html body .avatar-choice .portrait{width:36px;height:36px}
 html body .avatar-choice span{font-size:10px;margin-top:2px;line-height:1.1}
 html body .sel-gekozen-tekst{margin:6px 0 0;padding:7px 10px;font-size:14px}
 html body #setup #joinBox{display:flex;align-items:center;gap:10px;padding:9px 12px}
 html body #setup #joinBox h2{font-size:15px;margin:0;white-space:nowrap}
 html body #setup #joinBox label{display:none}
 html body #setup #joinBox input{flex:1;min-width:0;text-align:center}
 html body #selCtaBalk{position:static;flex:none;margin:0;padding:8px}
 html body #selCtaBalk button{min-height:56px;font-size:15px;padding:8px 6px}

 /* ================= Lobby ================= */
 html body #lobby>.card.hero{flex:none;order:1;padding:8px 12px;text-align:left}
 html body #lobby>.card.hero .topbar{min-height:0}
 html body #lobby>.card.hero .eyebrow{font-size:11px}
 html body #leave{min-height:44px;padding:6px 10px}
 html body #roomInvite{display:flex;align-items:center;gap:10px}
 html body #roomInvite.hidden{display:none!important}
 html body #roomInvite .roomcode{font-size:26px;letter-spacing:5px;text-align:left}
 html body #roomInvite p{display:none}
 html body #roomInvite #copy{display:none}
 html body #lobby>.card.hero .eyebrow{display:none}
 html body #leave{margin-left:auto}
 html body #lobby .status{justify-content:flex-start;margin:2px 0 0}
 html body #esDeelKnop{width:auto;min-height:48px;padding:8px 12px;font-size:14px}
 html body #panel-home #avondKaart{flex:none;padding:9px 12px}
 html body #avondKaart h2{font-size:16px;margin:2px 0 6px}
 html body #avondKaart .hint{font-size:12px;margin:2px 0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body #avondKaart .actions{display:flex;gap:6px}
 html body #avondKaart .actions button{flex:1;min-height:48px;padding:6px 4px;font-size:14px}
 html body #avondStop{width:100%;min-height:48px}
 html body #uxKiesSpel{flex:none;width:100%;min-height:54px!important;font-size:18px;margin:0!important}
 html body #panel-home .card{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #panel-home .card h2{font-size:16px;margin:0}
 html body #panel-home .card .note{display:none}
 html body #players,html body #scores,html body #lbList{flex:1 1 auto;min-height:0;
  overflow-y:auto;overscroll-behavior:contain;display:grid;
  grid-template-columns:1fr 1fr;gap:6px;align-content:start;margin-top:8px;padding:2px}
 html body.es-host #players{grid-template-columns:1fr}
 html body .player{padding:6px 8px;gap:7px;border-radius:12px;min-height:46px;min-width:0}
 html body .mini-portrait{width:32px;height:32px}
 html body .player-name{font-size:14px;overflow:hidden;text-overflow:ellipsis;
  white-space:nowrap;min-width:0}
 html body .player-meta{font-size:11px;white-space:nowrap}
 html body .score{font-size:12px;white-space:nowrap;margin-left:auto}
 html body .vb-mini{min-width:44px;min-height:44px}
 html body #ftKaart{overflow:hidden}
 html body #ftKaart h2{margin-top:8px}
 html body #ftKaart .hint{font-size:12px}
 html body #ftEigenHint{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body #ftEigenLijst{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
 html body .ft-eigen-rij{margin:6px 0}
 html body #ftEigenKnop{min-height:50px}
 html body #ftSlotKnop{min-height:48px;width:100%}

 /* Chat + QR/deel als overlay over het hele scherm */
 .es-overlay{position:fixed;left:0;right:0;top:var(--app-top,0px);height:100dvh;height:100svh;height:var(--app-hoogte,100svh);z-index:70;display:none;
  flex-direction:column;gap:8px;background:#100a04f5;backdrop-filter:blur(8px);
  padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(10px + env(safe-area-inset-bottom,0px))}
 .es-overlay.es-open{display:flex}
 .es-overlay-kop{display:flex;align-items:center;gap:10px;flex:none}
 .es-overlay-kop h2{font-size:19px;margin:0;flex:1}
 .es-overlay-kop button{width:auto;min-height:48px;padding:8px 14px}
 html body #esChat .card{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #esChat .card>h2{display:none}
 html body #chatlog{flex:1 1 auto;min-height:0;height:auto;overflow-y:auto;
  overscroll-behavior:contain}
 html body #chatform{flex:none;margin-top:8px;scroll-margin-bottom:0}
 html body #chatform button{min-height:52px}
 html body #esInvite .vb-invite{flex:1 1 auto;min-height:0;overflow-y:auto;margin:0;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
 html body #esInvite .vb-invite canvas{max-width:min(62vw,240px);max-height:38dvh;width:auto}
 html body #esInvite .vb-row{width:100%}
 html body #esChatKnop{position:relative}
 html body #esChatBadge{position:absolute;top:-7px;right:-4px;min-width:24px;height:24px;
  padding:0 6px;border-radius:999px;background:#e63946;color:#fff;font-size:13px;
  font-weight:900;display:none;place-items:center;box-shadow:0 0 0 3px #10121b}
 html body #esChatBadge.es-zichtbaar{display:grid}

 /* ================= Spellenbibliotheek ================= */
 html body #panel-games .card{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #panel-games .card>.eyebrow{display:none}
 html body #panel-games .card>h2{font-size:18px;margin:0}
 html body #panel-games .card>.hint{font-size:12px;margin:2px 0 0;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 html body .ux-cat{display:none}
 html body #esSpelRaster{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:grid;grid-template-columns:repeat(3,1fr);
  gap:7px;align-content:stretch;padding:8px 3px 3px}
 html body .game-tile{flex-direction:column;align-items:flex-start;gap:2px;margin:0;
  padding:7px;min-height:0;border-radius:15px;overflow:hidden}
 html body .game-tile.es-verborgen{display:none!important}
 html body .game-art{width:30px;height:30px;min-width:30px;font-size:18px;border-radius:10px}
 html body .game-tile h3{font-size:13px;line-height:1.15;margin:2px 0 0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body .game-tile p{font-size:11px;line-height:1.25;flex:0 1 auto;min-height:0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body .game-tile .eyebrow{display:none}
 /* Hele tegel is de startknop (host); losse Start-knop blijft in de DOM
    voor de bestaande logica maar neemt geen schermruimte meer in. */
 html body .game-tile button{display:none}
 html body #gameNotice{flex:none}
 html body #gameNotice:empty{display:none}
 html body #roomCodeFooter{display:none!important}

 /* ================= Partyleader + Uiterlijk ================= */
 html body #panel-admin .card,html body #panel-look .card{flex:1 1 auto;min-height:0;
  display:flex;flex-direction:column;overflow:hidden}
 html body .ux-terug{display:none}
 html body #panel-admin .card>h2,html body #panel-look .card>h2{font-size:18px;margin:0}
 html body #panel-admin .card>.hint,html body #panel-look .card>.hint,
 html body #panel-admin .card>.eyebrow,html body #panel-look .card>.eyebrow,
 html body #panel-look .card>p.note{display:none}
 html body .es-pane>.setting-section{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;overflow:hidden}
 html body .setting-section{border-top:0;padding:8px 0 2px;margin:0}
 html body .setting-section h3{font-size:16px;margin:0 0 2px}
 html body .setting-section .note{font-size:12px;margin:2px 0}
 html body .setting-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 html body #adminnote{flex:none;min-height:18px}
 html body #teamAssign{min-height:0;display:flex;flex-direction:column}
 html body #teamAssign.hidden{display:none!important}
 html body #teamGrid{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;
  grid-template-columns:1fr 1fr;gap:6px}
 html body .team-box{padding:7px}
 html body .ux-preview{flex:none;padding:8px 12px;gap:10px;border-radius:16px}
 html body .ux-preview .portrait{width:46px;height:46px}
 html body #uxAvatars{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
 html body .ux-chips{gap:7px;margin:6px 0;padding:8px 6px 4px}
 html body button.ux-chip{min-height:50px;flex:1 1 42%;min-width:0;font-size:14px;padding:7px 6px}
 html body .ux-swatches{gap:8px;margin:5px 0;padding:8px 6px 4px}
 html body button.ux-swatch{width:48px;height:48px;min-width:48px;min-height:48px}
 html body #panel-look .es-pane .setting-section{flex:1 1 auto;min-height:0;
  display:flex;flex-direction:column;overflow:hidden}
 html body #uxHostSecties{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #uxHostSecties .setting-section{overflow-y:auto;overscroll-behavior:contain}

 /* ================= Spelschermen ================= */
 html body[data-ingame] #gameContent{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;gap:6px;overflow:hidden!important;padding:0}
 html body[data-ingame] #gameContent>*{flex:none;min-height:0}
 html body[data-ingame] #xBox,html body[data-ingame] #zBox{flex:1 1 auto;min-height:0;
  display:flex;flex-direction:column;gap:6px;overflow:hidden}
 html body[data-ingame] #xBox>*,html body[data-ingame] #zBox>*{flex:none;min-height:0}
 html body[data-ingame] .game-stage{padding:10px;margin:0!important;border-radius:16px;
  min-height:0;overflow:hidden}
 html body[data-ingame] #gameContent>p.eyebrow{display:none}
 html body[data-ingame] .game-stage:has(.question-card)>.hint{display:none}
 html body[data-ingame] h2{margin:3px 0!important}
 html body .es-groot-prompt{font-size:clamp(34px,11vw,48px)!important;margin:4px 0!important;
  line-height:1.15;text-align:center}
 html body[data-ingame] #gameContent>.game-stage:last-of-type{flex:0 1 auto;
  display:flex;flex-direction:column;overflow:hidden;min-height:0}
 html body[data-ingame] h2{font-size:clamp(18px,5.6vw,25px);margin:3px 0;line-height:1.2}
 html body[data-ingame] .live-score{margin:0 auto;padding:4px 13px;font-size:13px}
 html body[data-ingame] .live-score strong{font-size:19px}
 html body[data-ingame] .big-number{font-size:clamp(30px,9vw,42px);margin:0;line-height:1.1}
 html body[data-ingame] .hint,html body[data-ingame] .note{margin:2px 0;font-size:13px;line-height:1.35}
 html body[data-ingame] .eyebrow{font-size:11px;margin:1px 0}
 html body[data-ingame] .question-card{padding:11px;margin-top:8px}
 html body[data-ingame] .versus{flex:1 1 auto;min-height:0;margin:6px 0;gap:8px;
  padding:8px 6px 4px;align-items:stretch}
 html body[data-ingame] .versus .choice{height:100%;font-size:16px}
 html body[data-ingame] .versus .eyebrow{align-self:center}
 html body[data-ingame] button.choice,html body[data-ingame] button.geo-choice{
  min-height:56px!important;font-size:16px!important;padding:9px 7px}
 html body[data-ingame] .geo-choices{margin:2px 0;gap:7px;padding:8px 6px 4px}
 html body[data-ingame] .geo-choices:has(>button:nth-child(5)){
  grid-template-columns:repeat(3,1fr)}
 html body[data-ingame] .geo-choices:has(>button:nth-child(5)) button.geo-choice{
  min-height:52px!important;font-size:14px!important;padding:7px 4px}
 html body[data-ingame] .actions{display:flex;gap:8px;margin:auto 0 0!important}
 html body[data-ingame] .actions button{flex:1;min-height:52px;padding:9px 6px}
 html body[data-ingame] .chatrow{margin-top:4px}
 html body[data-ingame] .chatrow button{min-height:52px}
 html body[data-ingame] #xClock,html body[data-ingame] #zClock,
 html body[data-ingame] #gameClock,html body[data-ingame] #geoClock,
 html body[data-ingame] #estimateClock,html body[data-ingame] #drawClock,
 html body[data-ingame] #panoClock{font-size:19px!important;margin:2px 0!important;min-height:24px}
 html body[data-ingame] .vb-strip{margin:0;padding:7px 11px;font-size:13px;line-height:1.35}
 html body[data-ingame] .vb-bar{margin:5px 0}
 html body[data-ingame] .vb-host{margin:6px 0 0;gap:7px}
 html body[data-ingame] .vb-host button{min-height:48px;min-width:0}
 html body[data-ingame] #vbStrip{display:flex;flex-direction:column;gap:5px}
 html body[data-ingame] #ftEigenBadge{flex:none}
 /* Uitslaglijsten: alleen deze lijsten scrollen intern */
 html body[data-ingame] #gameContent .players{display:grid;grid-template-columns:1fr 1fr;
  gap:6px;align-content:start;overflow-y:auto!important;overscroll-behavior:contain;
  flex:1 1 auto;min-height:0;max-height:none!important;margin:4px 0;padding:2px}
 html body[data-ingame] #gameContent .game-stage .players{flex:1 1 auto}
 html body[data-ingame] #drawCanvas{flex:1 1 auto;min-height:120px;height:auto!important;
  width:100%;margin:0!important}
 html body[data-ingame] #panoView{flex:1.15 1 0;min-height:96px;height:auto!important}
 html body[data-ingame] #panoMap{flex:1 1 0;min-height:96px;height:auto!important}
 html body[data-ingame] #panoResults:empty{display:none}
 html body[data-ingame] #panoCredit{flex:none;font-size:11px;margin:0}
 html body[data-ingame] #xGo,html body[data-ingame] #xWait{flex:1 1 auto!important;
  min-height:150px!important}
 html body[data-ingame] input[type="range"]{min-height:48px;padding:0}
 html body[data-ingame] .setting-row label{display:none}
 html body[data-ingame] #drawColor{padding:4px}
 /* Podium */
 html body[data-ingame] .confetti{display:none}
 html body[data-ingame] #gameContent>.game-stage>p.hint{display:none}
 html body[data-ingame] .podium{margin:8px auto 0;gap:6px;width:100%}
 html body[data-ingame] .podium .portrait{width:42px;height:42px}
 html body[data-ingame] .podium-name{font-size:13px;margin:3px 0 0;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 html body[data-ingame] .podium-points{font-size:12px}
 html body[data-ingame] .podium-col:nth-child(1) .podium-step{height:42px}
 html body[data-ingame] .podium-col:nth-child(2) .podium-step{height:62px}
 html body[data-ingame] .podium-col:nth-child(3) .podium-step{height:32px}
 html body[data-ingame] .podium-step{font-size:19px}
 html body .sel-ranglijst{margin:0;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body .sel-ranglijst h3{font-size:15px;margin:0 0 6px}
 html body .sel-rang-lijst{flex:1 1 auto;min-height:0;max-height:none;overflow-y:auto;
  overscroll-behavior:contain;gap:6px}
 html body .sel-rang-rij{min-height:46px}
 html body #meerVote{margin:0}
 html body .meer-grid{grid-template-columns:repeat(3,1fr);gap:7px;padding:8px 6px 4px}
 html body .meer-grid button{min-height:46px;font-size:13px;padding:6px 4px}
 html body #voteStart{width:100%;min-height:50px;margin-top:7px}
 html body #esPodiumCta{flex:none;display:none;gap:8px;margin-top:auto}
 html body #esPodiumCta:has(>button:not(.hidden)){display:flex}
 html body #esPodiumCta:empty{display:none}
 html body #esPodiumCta button{flex:1;min-height:54px;margin:0!important}
 html body #avondPodium{flex:none}
 html body #avondPodium .players{max-height:24dvh}
 html body #allesBadges{flex:none}
 html body #allesBadges .players{max-height:18dvh}
 .es-pod-pane{flex:1 1 auto;min-height:0;display:none;flex-direction:column;gap:6px;overflow:hidden}
 .es-pod-pane.es-aan{display:flex}
 .es-pod-pane.es-scroll{overflow-y:auto;overscroll-behavior:contain}

 /* --- Ronde 2: gemeten op 360x740, alles krimpt mee --- */
 html body .avatar-grid{grid-template-columns:repeat(5,minmax(0,1fr))}
 html body button.avatar-choice{min-height:56px;min-width:0}
 html body .avatar-choice .portrait{width:32px;height:32px}
 html body .avatar-choice span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 html body #codeBar{padding:2px 6px;min-height:48px}
 html body #cbCode,html body #cbSnd,html body #vbTril{min-height:44px}
 html body #lobby>.card.hero{padding:7px 10px}
 html body #lobby>.card.hero .topbar{display:none}
 html body #leave{margin-left:0}
 html body #lobby .status{font-size:11px;margin:1px 0 0}
 html body #avondKaart .eyebrow{display:none}
 html body #avondKaart h2{margin:0 0 4px}
 html body #avondKaart .hint{-webkit-line-clamp:1;margin:1px 0 5px}
 html body #uxKiesSpel{min-height:50px!important}
 html body .es-segment button{height:48px}
 html body #reactBar{padding:3px}
 html body .tabs{padding:3px}
 html body button.tab{min-height:50px}
 html body #setup #joinBox input{min-height:48px;font-size:24px}
 html body .ux-preview{padding:6px 10px}
 html body .ux-preview .portrait{width:40px;height:40px}
 html body #panel-look .es-pane .setting-section>h3,
 html body #panel-look .es-pane .setting-section>label,
 html body #panel-look .es-pane .setting-section>.note{display:none}
 html body button.ux-swatch{width:46px;height:46px;min-width:46px;min-height:46px}
 /* Eigen vragen compact */
 html body #ftKaart>.eyebrow,html body #ftEigenHint{display:none}
 html body #ftKaart h2{margin:6px 0 2px;font-size:15px}
 html body .ft-slotrij{display:flex;align-items:center;gap:8px}
 html body #ftSlotStatus{flex:1;margin:0}
 html body #ftSlotKnop{width:auto;flex:none}
 html body #ftEigenMelding:empty{display:none}
 html body .ft-eigen-rij{margin:4px 0}
 /* Spel: alles mag krimpen, alleen lijsten scrollen */
 html body[data-ingame] #gameContent>*,html body[data-ingame] #xBox>*,
 html body[data-ingame] #zBox>*{flex:0 1 auto}
 html body .es-spelkop{display:flex;align-items:center;gap:8px;flex:none}
 html body .es-spelkop .eyebrow{flex:1;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 html body .es-spelkop .live-score{margin:0;flex:none}
 html body[data-ingame] .hint{display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden}
 html body[data-ingame] button.choice,html body[data-ingame] button.geo-choice{
  min-height:50px!important}
 html body[data-ingame] .geo-choices:has(>button:nth-child(5)) button.geo-choice{
  min-height:46px!important;font-size:13px!important}
 html body[data-ingame] #gameContent .players{min-height:88px}
 html body[data-ingame] #drawCanvas{flex:1 1 0;min-height:104px}
 html body[data-ingame] .vb-host button{min-height:44px}
 html body[data-ingame] .actions button{min-height:50px}
 html body[data-ingame] #drawColor,html body[data-ingame] #drawWidth{min-height:44px}
 html body[data-es-onthuld="1"] button.choice,
 html body[data-es-onthuld="1"] button.geo-choice{min-height:44px!important;font-size:14px!important}
 html body[data-es-onthuld="1"] #gameContent h2{font-size:clamp(17px,5vw,22px)}
 html body #gameContent:has(#panoResults:not(:empty)) #panoView,
 html body #gameContent:has(#panoResults:not(:empty)) #panoMap{min-height:58px}
 html body #panoCredit{display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden}
 /* Podium-pane vult echt de resterende hoogte */
 html body[data-ingame] #gameContent>.es-pod-pane{flex:1 1 auto;min-height:0}
 html body[data-ingame] #gameContent>.es-segment,
 html body[data-ingame] #gameContent>#esPodiumCta{flex:none}
 html body[data-ingame] .podium svg{width:40px;height:40px}
 html body[data-ingame] #gameContent>.game-stage h2{font-size:23px}

 /* --- Ronde 3: onthullingen en podium echt passend --- */
 html body .es-pane,html body .es-pod-pane{flex:1 1 0}
 html body[data-ingame] #gameContent>.es-pod-pane{flex:1 1 0}
 html body[data-ingame] #gameContent .players{grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  flex:1 1 0}
 html body[data-ingame] .player-meta{overflow:hidden;text-overflow:ellipsis;min-width:0}
 html body #players,html body #scores,html body #lbList{
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);flex:1 1 0}
 html body.es-host #players{grid-template-columns:minmax(0,1fr)}
 html body #avatarGrid,html body #uxAvatars,html body #esSpelRaster{flex:1 1 0}
 html body[data-ingame] #vbStrip{flex-direction:row;flex-wrap:wrap;align-items:center}
 html body[data-ingame] #vbStrip .vb-strip{flex:1 1 auto;min-width:0}
 html body[data-ingame] #vbStrip .vb-bar{flex:1 1 100%;margin:2px 0}
 html body[data-ingame] #vbStrip .vb-host{margin:0;flex:none}
 html body[data-ingame] #vbStrip .vb-host button{padding:6px 10px;font-size:14px}
 html body[data-es-onthuld="1"] .game-stage>p.hint{display:none}
 html body[data-es-onthuld="1"] .game-stage>p{display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden;margin:2px 0}
 html body[data-es-onthuld="1"] .versus{flex:none}
 html body[data-ingame] #drawCanvas{min-height:84px}
 html body[data-es-onthuld="1"] #drawCanvas{min-height:64px}
 html body .es-tekenrij{display:flex;gap:6px;flex:none}
 html body .es-tekenrij>*{flex:1;min-width:0}
 html body .es-tekenrij button{min-height:46px;padding:6px 4px;font-size:14px}
 html body[data-ingame] .game-stage .big-number{font-size:clamp(28px,8vw,38px)}

 /* Selectie zette #gameContent>* op flex:0 0 auto!important; dat moet
    hier echt wijken, anders krimpt er niets in het spelscherm. */
 html body[data-ingame] #gameContent>*,html body[data-ingame] #xBox>*,
 html body[data-ingame] #zBox>*{flex:0 1 auto!important;min-height:0!important}
 html body[data-ingame] #gameContent>.es-pod-pane{flex:1 1 0!important}
 html body[data-ingame] #gameContent .players{flex:1 1 0!important}
 html body[data-ingame] #drawCanvas{flex:1 1 0!important}
 html body[data-ingame] #panoView{flex:1.15 1 0!important}
 html body[data-ingame] #panoMap{flex:1 1 0!important}
 html body[data-ingame] .versus{flex:1 1 0!important}
 html body[data-es-onthuld="1"] .versus{flex:0 1 auto!important}
 html body[data-ingame] #xGo,html body[data-ingame] #xWait{flex:1 1 0!important}
 html body[data-ingame] #gameContent>.game-stage>p{display:none}
 html body[data-ingame] #gameContent>.game-stage h2{font-size:23px!important;margin:2px 0!important}
 html body[data-ingame] .podium-col:nth-child(2) .podium-step{height:54px}
 html body[data-ingame] .podium-col:nth-child(1) .podium-step{height:38px}
 html body[data-ingame] .podium-col:nth-child(3) .podium-step{height:28px}
 html body .es-tekenrij button{font-size:13px;white-space:nowrap;overflow:hidden}

 html body .sel-ranglijst{flex:1 1 0;min-height:0}
 html body .sel-rang-lijst{flex:1 1 0;min-height:0}
 html body #allesBadges .players{max-height:74px}
 html body[data-ingame] #gameContent>.game-stage{padding:8px 10px}
 html body[data-ingame] #gameContent>.game-stage>.eyebrow{display:none}
 html body[data-ingame] .podium{margin-top:4px}
 html body[data-ingame] .podium .portrait{width:38px;height:38px}

 html body #allesBadges .players{max-height:52px}
 html body #avondPodium .eyebrow,html body #avondPodium .hint{display:none}
 html body #avondPodium h3{font-size:15px;margin:2px 0}
 html body #avondPodium .players{max-height:104px;min-height:0}
 html body[data-ingame] #gameContent .game-stage .players{min-height:44px}
 html body[data-ingame] #gameContent p:empty{display:none}

 html body #panel-look .card>h2{display:none}
 html body .ux-preview{padding:4px 10px}
 html body #panel-home .es-pane .card:first-child{flex:1.5 1 0}
 html body #panel-home .es-pane .card:last-child{flex:1 1 0}
 html body #allesBadges .eyebrow{display:none}
 html body #allesBadges .players{max-height:46px;margin-top:4px}
 html body[data-es-onthuld="1"] .game-stage:last-of-type .big-number{display:none}
 html body[data-es-onthuld="1"] .game-stage p{margin:1px 0}
 html body[data-ingame] .game-stage a{font-size:12px}
 /* Visuele ronde: tekst echt zichtbaar binnen tegels en rijen */
 html body .game-tile{flex-direction:row;align-items:center;gap:6px;padding:6px;
  min-height:0!important}
 html body .game-tile>div{min-width:0;flex:1 1 auto}
 html body .game-art{width:32px;height:32px;min-width:32px;font-size:19px;overflow:hidden;flex:none}
 html body .game-tile h3{font-size:11.5px;line-height:1.12;margin:0;max-width:100%;
  hyphens:auto;overflow-wrap:break-word;-webkit-line-clamp:3}
 html body .game-tile p{display:none}
 @media (min-height:800px){
  html body .game-tile p{display:-webkit-box;font-size:10px;line-height:1.2;
   -webkit-line-clamp:2;margin-top:2px}
 }
 html body button.avatar-choice{min-height:64px}
 html body button.avatar-choice span{display:block;width:100%;font-size:9px!important;
  line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  letter-spacing:-.2px;min-height:10px}
 html body #cbCode,html body #cbSnd,html body #vbTril{
  background:transparent!important;box-shadow:none!important;border:0!important;
  color:#ffe6c7!important}
 html body #cbCode{letter-spacing:1px}
 html body #cbNum{margin:0 5px}
 html body #zBox .wie-anderen{min-height:96px!important}
 html body #zBox .wie-hint{-webkit-line-clamp:1!important}
 html body .vb-mini{background:transparent!important;box-shadow:none!important;
  border:0!important;width:44px;height:44px;padding:0;flex:none}
 html body #players .player:has(.vb-mini) .player-meta{display:none}
 html body #players .player-name{flex:1 1 auto}
 html body button.tab{font-size:12px;padding:6px 1px;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
 @media (prefers-reduced-motion:reduce){.es-overlay{backdrop-filter:none}}

 /* --- Ronde 4: echte telefoon met browserbalken (Frank 28-12) ---
    CTA's waren afgesneden door de onderste browserbalk. Naast svh
    hierboven: startscherm compacter, raster vult de hoogte in
    plaats van lege ruimte, en een veilige fallback: als het ooit
    tóch te hoog is, scrollt alleen het middengebied en blijven de
    CTA's sticky onderaan bereikbaar. Bereikbaarheid wint altijd. */
 html body .brand{padding:5px 12px}
 html body .brand-mark{width:32px;height:32px;font-size:14px}
 html body .brand h1{font-size:20px}
 html body #setup{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
 html body #setup::-webkit-scrollbar{display:none}
 html body #setup .es-karakterkaart{padding:10px 12px;min-height:min-content}
 html body #setup .es-karakterkaart label{margin:4px 0 3px}
 html body #setup #name{min-height:46px;padding:8px 12px}
 html body #avatarGrid{overflow-x:hidden;scrollbar-width:none}
 html body #avatarGrid::-webkit-scrollbar{display:none}
 html body .avatar-grid{grid-template-rows:repeat(4,minmax(0,1fr));align-content:stretch}
 html body button.avatar-choice{min-height:54px;height:100%}
 html body .avatar-choice .portrait{width:30px;height:30px}
 html body .sel-gekozen-tekst{padding:5px 10px;font-size:13px;margin-top:5px}
 html body #setup #joinBox{padding:7px 12px}
 html body #setup #joinBox input{min-height:46px;font-size:22px;padding:6px 10px}
 html body #selCtaBalk{position:sticky;bottom:0;padding:6px;z-index:5}
 html body #selCtaBalk button{min-height:52px}
 /* Spelkaarten: emoji-icoon rond en gecentreerd, niet samengedrukt */
 html body .game-art{aspect-ratio:1;display:grid;place-items:center;line-height:1;
  min-width:32px;max-width:32px}
 /* Geluid/tril-knoppen zichtbaar in plaats van vaag grijs */
 html body #cbSnd,html body #vbTril{background:#3a2a16!important;
  border:1px solid #8a6428!important;color:#ffd9a0!important;opacity:1!important;
  font-size:17px;border-radius:12px;padding:4px 8px}
 /* Kleine viewports (browserbalken eraf): alles nog compacter */
 @media (max-height:700px){
  html body main{gap:5px;padding-top:calc(5px + env(safe-area-inset-top,0px));
   padding-bottom:calc(5px + env(safe-area-inset-bottom,0px))}
  html body .brand{padding:4px 10px}
  html body .brand-mark{width:28px;height:28px;font-size:12px;border-radius:9px}
  html body .brand h1{font-size:18px;letter-spacing:2px}
  html body #setup .es-karakterkaart h2{font-size:15px}
  html body #setup .es-karakterkaart label{font-size:11px;margin:2px 0}
  html body #setup #name{min-height:44px}
  html body button.avatar-choice{min-height:48px;padding:3px 2px}
  html body .avatar-choice .portrait{width:25px;height:25px}
  html body .sel-gekozen-tekst{padding:4px 8px;font-size:12px}
  html body #setup #joinBox h2{font-size:13px}
  html body #setup #joinBox input{min-height:44px;font-size:20px}
  html body #selCtaBalk button{min-height:50px;font-size:14px}
  html body button.tab{min-height:46px}
  html body #reactBar button{min-height:44px!important}
  html body .es-segment button{height:44px;min-height:44px}
  html body #uxKiesSpel{min-height:46px!important;font-size:16px}
 }
 @media (max-height:600px){
  html body .brand{display:none}
  html body #setup .es-karakterkaart label{display:none}
  html body button.avatar-choice{min-height:44px}
  html body .avatar-choice .portrait{width:22px;height:22px}
  html body .sel-gekozen-tekst{display:none}
 }

 /* --- Ronde 5: Opera Android (Frank 28-12) ---
    Opera rekent svh/dvh inclusief eigen onderste navigatiebalk,
    dus viewport-eenheden gokken werkt niet. De JS hieronder meet
    de echte zichtbare hoogte (visualViewport) in --app-hoogte en
    de shell is fixed op die maat. CTA-balk is fixed onderaan
    binnen die gemeten hoogte: fysiek nooit onder de vouw. */
 html body #setup{padding-bottom:76px}
 html body #selCtaBalk{position:fixed;left:10px;right:10px;max-width:620px;
  margin:0 auto;bottom:calc(6px + env(safe-area-inset-bottom,0px));z-index:60;
  background:#17100add;backdrop-filter:blur(6px);border-radius:18px;
  box-shadow:0 -6px 24px #000a}
 html body[data-inroom] #selCtaBalk{display:none}
 html body #avatarGrid{min-height:0}
 html body .avatar-grid{height:100%}
 @media (max-height:640px){
  html body #setup{padding-bottom:70px}
  html body #selCtaBalk button{min-height:48px}
  html body .brand{padding:3px 10px}
  html body button.avatar-choice{min-height:44px}
  html body .avatar-choice .portrait{width:23px;height:23px}
 }
 `;
 document.head.appendChild(st);

 // Bestaande bug: Wereldraadsel-onthulling riep geoContinent() aan,
 // maar die functie bestaat alleen server-side -> scherm crashte.
 if(typeof geoContinent!=="function"){
  const CONTINENT={Frankrijk:"Europa",Italië:"Europa",Spanje:"Europa",
   Duitsland:"Europa",Engeland:"Europa","Verenigd Koninkrijk":"Europa",
   Nederland:"Europa",België:"Europa",Griekenland:"Europa",Portugal:"Europa",
   Oostenrijk:"Europa",Zwitserland:"Europa",Noorwegen:"Europa",Zweden:"Europa",
   Denemarken:"Europa",Finland:"Europa",Ierland:"Europa",Polen:"Europa",
   Tsjechië:"Europa",Hongarije:"Europa",Kroatië:"Europa",IJsland:"Europa",
   "Verenigde Staten":"Noord-Amerika",Canada:"Noord-Amerika",Mexico:"Noord-Amerika",
   Brazilië:"Zuid-Amerika",Argentinië:"Zuid-Amerika",Peru:"Zuid-Amerika",
   Chili:"Zuid-Amerika",Japan:"Azië",China:"Azië",India:"Azië",
   Thailand:"Azië",Vietnam:"Azië",Indonesië:"Azië",Turkije:"Azië",
   Egypte:"Afrika","Zuid-Afrika":"Afrika",Marokko:"Afrika",Kenia:"Afrika",
   Australië:"Oceanië","Nieuw-Zeeland":"Oceanië"};
  window.geoContinent=land=>CONTINENT[land]||"de wereld";
 }
 const qsa=(sel,root)=>{try{return [...(root||document).querySelectorAll(sel)]}catch(e){return[]}};
 const el=(tag,cls,tekst)=>{const n=document.createElement(tag);if(cls)n.className=cls;
  if(tekst!=null)n.textContent=tekst;return n};

 // Segmentbalk: knoppen wisselen panes, aria-pressed mee
 function segmentBalk(items,opWissel){
  const balk=el("div","es-segment");
  balk.setAttribute?.("role","tablist");
  items.forEach(([id,label],i)=>{
   const b=el("button",i===0?"es-aan":"",label);
   b.type="button";b.dataset.esSeg=id;
   b.setAttribute?.("aria-pressed",i===0?"true":"false");
   b.onclick=()=>{
    qsa("button",balk).forEach(x=>{
     const aan=x===b;
     x.classList.toggle("es-aan",aan);
     x.setAttribute?.("aria-pressed",aan?"true":"false");
    });
    opWissel(id);
   };
   balk.appendChild(b);
  });
  return balk;
 }
 function toonPane(panes,id){
  Object.entries(panes).forEach(([k,p])=>p?.classList?.toggle("es-aan",k===id));
 }

 // ---------- Startscherm: karakterkaart herkenbaar maken ----------
 try{
  const grid=$("avatarGrid");
  grid?.closest?.(".card")?.classList?.add("es-karakterkaart");
 }catch(e){}

 // ---------- Chat als overlay + knop in de reactiebalk ----------
 let ongelezen=0;
 const chatOverlay=el("div","es-overlay");chatOverlay.id="esChat";
 const chatKop=el("div","es-overlay-kop");
 chatKop.appendChild(el("h2","","💬 Groepschat"));
 const chatSluit=el("button","secondary","Sluiten ✕");chatSluit.type="button";
 chatSluit.onclick=()=>chatOverlay.classList.remove("es-open");
 chatKop.appendChild(chatSluit);
 chatOverlay.appendChild(chatKop);
 document.body.appendChild(chatOverlay);
 try{
  const chatKaart=$("chatlog")?.closest?.(".card");
  if(chatKaart)chatOverlay.appendChild(chatKaart);
 }catch(e){}
 const chatKnop=el("button","","💬");chatKnop.type="button";chatKnop.id="esChatKnop";
 chatKnop.setAttribute?.("aria-label","Groepschat openen");
 const badge=el("span","","");badge.id="esChatBadge";chatKnop.appendChild(badge);
 chatKnop.onclick=()=>{
  ongelezen=0;badge.classList.remove("es-zichtbaar");
  chatOverlay.classList.add("es-open");
  const log=$("chatlog");if(log)log.scrollTop=log.scrollHeight;
 };
 $("reactBar")?.appendChild(chatKnop);
 const basisAdd=addMessage;
 addMessage=function(m){
  basisAdd(m);
  if(!chatOverlay.classList.contains("es-open")&&m?.name!=="Feesthal"){
   ongelezen++;badge.textContent=String(Math.min(ongelezen,99));
   badge.classList.add("es-zichtbaar");
  }
 };

 // ---------- QR/deel als overlay, compacte uitnodigingsrij ----------
 const inviteOverlay=el("div","es-overlay");inviteOverlay.id="esInvite";
 const inviteKop=el("div","es-overlay-kop");
 inviteKop.appendChild(el("h2","","📱 Vrienden uitnodigen"));
 const inviteSluit=el("button","secondary","Sluiten ✕");inviteSluit.type="button";
 inviteSluit.onclick=()=>inviteOverlay.classList.remove("es-open");
 inviteKop.appendChild(inviteSluit);
 inviteOverlay.appendChild(inviteKop);
 document.body.appendChild(inviteOverlay);
 const deelKnop=el("button","secondary","📱 Deel / QR");deelKnop.type="button";
 deelKnop.id="esDeelKnop";
 deelKnop.onclick=()=>inviteOverlay.classList.add("es-open");
 try{$("copy")?.before?.(deelKnop)}catch(e){}
 try{const inv=$("roomInvite"),leave=$("leave");
  if(inv&&leave)inv.appendChild(leave);}catch(e){}
 function verplaatsInvite(){
  const inv=$("vbInvite");
  if(inv&&inv.parentElement!==inviteOverlay)inviteOverlay.appendChild(inv);
 }

 // ---------- Lobby-home: segmenten Spelers / Stand / Eigen vragen ----------
 try{
  const home=$("panel-home");
  const spelersKaart=$("players")?.closest?.(".card");
  const standKaart=$("scores")?.closest?.(".card");
  const lbKaart=$("lbList")?.closest?.(".card");
  const ftKaart=$("ftKaart");
  const avond=$("avondKaart"),kies=$("uxKiesSpel");
  if(home&&spelersKaart&&standKaart){
   const panes={};
   const maakPane=(id,kaarten)=>{
    const p=el("div","es-pane"+(id==="spelers"?" es-aan":""));
    kaarten.forEach(k=>{if(k)p.appendChild(k)});
    panes[id]=p;return p;
   };
   const balk=segmentBalk(
    [["spelers","👥 Spelers"],["stand","🏆 Stand"],["eigen","✍️ Eigen vragen"]],
    id=>toonPane(panes,id));
   // Vaste volgorde: avond, spelknop, segmenten, pane
   [avond,kies,balk,
    maakPane("spelers",[spelersKaart]),
    maakPane("stand",[standKaart,lbKaart]),
    maakPane("eigen",[ftKaart]),
   ].forEach(n=>{if(n)home.appendChild(n)});
  }
 }catch(e){}

 // ---------- Spellenbibliotheek: raster + categoriechips ----------
 try{
  const kaart=document.querySelector("#panel-games .card");
  if(kaart){
   const CATS=[
    ["alles","Alles"],["bluf","🤥 Bluf"],["kennis","🧠 Kennis"],
    ["snelheid","⚡ Snelheid"],["creatief","🎨 Creatief"]];
   const SPEL_CAT={bluf:"bluf",waarschijnlijk:"bluf",zeg:"bluf",wie:"bluf",
    quiz:"kennis",spreuk:"kennis",higher:"kennis",estimate:"kennis",geo:"kennis",
    rekenen:"snelheid",stroop:"snelheid",reflex:"snelheid",emoji:"snelheid",
    draw:"creatief",pano:"creatief",golf:"creatief"};
   const raster=el("div","");raster.id="esSpelRaster";
   const tegels=qsa(".game-tile",kaart);
   tegels.forEach(t=>{
    const knop=t.querySelector?.("button[id]");
    let id=t.dataset?.game||"";
    if(!id&&knop)id=({startHigher:"higher",startGeo:"geo",startDraw:"draw",
     startEstimate:"estimate",startPano:"pano"})[knop.id]
     ||knop.id.replace(/^start_?/,"").toLowerCase();
    t.dataset.esCat=SPEL_CAT[id]||"kennis";
    raster.appendChild(t);
   });
   const zetRijen=()=>{
    const zichtbaar=tegels.filter(t=>!t.classList.contains("es-verborgen")).length;
    const rijen=Math.max(1,Math.ceil(zichtbaar/3));
    if(raster.style)raster.style.gridTemplateRows="repeat("+rijen+",minmax(0,1fr))";
   };
   zetRijen();
   const balk=segmentBalk(CATS,id=>{
    tegels.forEach(t=>t.classList.toggle("es-verborgen",
     id!=="alles"&&t.dataset.esCat!==id));
    zetRijen();
   });
   const hint=kaart.querySelector?.(".hint");
   if(hint)hint.textContent="Tik op een spel om te starten (partyleader) · 2–12 spelers";
   const notice=$("gameNotice");
   kaart.insertBefore?.(balk,notice||null);
   kaart.insertBefore?.(raster,notice||null);
  }
 }catch(e){}

 // ---------- Partyleader: accordeon in plaats van lange lijst ----------
 try{
  const kaart=document.querySelector("#panel-admin .card");
  if(kaart){
   const secties=qsa(".setting-section",kaart).filter(s=>s.id!=="uxHostBlok");
   const namen=secties.map(s=>{
    if(s.querySelector?.("#goal"))return["wedstrijd","🏆 Wedstrijd"];
    if(s.querySelector?.("#adminGame"))return["perspel","🎮 Per spel"];
    if(s.querySelector?.("#resetScores"))return["klassement","🧹 Klassement"];
    if(s.querySelector?.("#vbRustig"))return["rustig","🐢 Rustig"];
    return["sec"+Math.random().toString(36).slice(2,7),
     (s.querySelector?.("h3")?.textContent||"Instellingen").trim()];
   });
   const panes={};
   secties.forEach((s,i)=>{
    const p=el("div","es-pane"+(i===0?" es-aan":""));
    p.appendChild(s);panes[namen[i][0]]=p;
   });
   const balk=segmentBalk(namen,id=>toonPane(panes,id));
   const kop=kaart.querySelector?.("h2");
   if(kop)kop.after?.(balk);else kaart.prepend?.(balk);
   Object.values(panes).forEach(p=>kaart.appendChild(p));
   const note=$("adminnote");if(note)kaart.appendChild(note);
   // Oude snelknoppen-nav (scrollde naar secties) is nu overbodig
   qsa(".ux-chips",kaart).forEach(n=>{if(n.querySelector?.("[data-nav]"))n.remove?.()});
  }
 }catch(e){}

 // ---------- Uiterlijk: segmenten Karakter / Thema / Geluid / Host ----------
 try{
  const kaart=document.querySelector("#panel-look .card");
  if(kaart){
   const secties=qsa(":scope > .setting-section",kaart);
   const labels=[["karakter","🙋 Karakter"],["thema","🌈 Thema"],
    ["geluid","🔊 Geluid"],["host","👑 Iedereen"]];
   const panes={};
   secties.forEach((s,i)=>{
    const id=(labels[i]||["sec"+i,""])[0];
    const p=el("div","es-pane"+(i===0?" es-aan":""));
    p.appendChild(s);panes[id]=p;
   });
   const balk=segmentBalk(labels.slice(0,secties.length),id=>toonPane(panes,id));
   const preview=$("uxPreview");
   if(preview)preview.after?.(balk);
   Object.values(panes).forEach(p=>kaart.appendChild(p));
   // Host-secties (punten/valuta/moeilijkheid) als subsegmenten
   const hostSecties=qsa("#uxHostSecties > .setting-section");
   if(hostSecties.length>1){
    const subPanes={};
    const subLabels=hostSecties.map((s,i)=>{
     const id="host"+i;
     const p=el("div","es-pane"+(i===0?" es-aan":""));
     p.appendChild(s);subPanes[id]=p;
     const kop=(s.querySelector?.("h3")?.textContent||"").replace(/^[^A-Za-zÀ-ÿ]+/,"").trim();
     return[id,kop.split(" ")[0]||("Deel "+(i+1))];
    });
    const subBalk=segmentBalk(subLabels,id=>toonPane(subPanes,id));
    const hostDoos=$("uxHostSecties");
    hostDoos?.prepend?.(subBalk);
    Object.values(subPanes).forEach(p=>hostDoos?.appendChild(p));
   }
  }
 }catch(e){}

 // ---------- Podium: segmenten Ranglijst/Stemmen + CTA onderaan ----------
 function podiumInrichten(){
  const box=$("gameContent");
  if(!box||box.querySelector?.("#esPodiumSegment"))return;
  const rang=$("selRanglijst"),stem=$("meerVote"),
        avond=$("avondPodium"),badges=avond?null:$("allesBadges");
  if(avond)$("allesBadges")?.remove?.();
  if(!rang&&!stem)return;
  const cta=el("div","");cta.id="esPodiumCta";
  ["continueGame","avondNext","avondStop2","avondKlaar"].forEach(id=>{
   const b=$(id);if(b)cta.appendChild(b);
  });
  const panes={};
  const rangPane=el("div","es-pod-pane es-aan");
  [avond,rang,badges].forEach(n=>{if(n)rangPane.appendChild(n)});
  panes.rang=rangPane;
  let balk=null;
  if(stem){
   const stemPane=el("div","es-pod-pane es-scroll");
   stemPane.appendChild(stem);panes.stem=stemPane;
   balk=segmentBalk([["rang","🏆 Ranglijst"],["stem","🗳️ Stemmen"]],
    id=>toonPane(panes,id));
   balk.id="esPodiumSegment";
  }else{
   rangPane.id="esPodiumSegment";
  }
  if(balk)box.appendChild(balk);
  box.appendChild(rangPane);
  if(panes.stem)box.appendChild(panes.stem);
  box.appendChild(cta);
 }

 // ---------- Bijwerken na elke render ----------
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   document.body.classList.toggle("es-host",!!me?.host);
   verplaatsInvite();
  }catch(e){}
 };
 function spelKop(){
  const box=$("xBox")||$("zBox")||$("gameContent");
  const live=box?.querySelector?.(":scope > .live-score");
  if(!live||live.parentElement?.classList?.contains("es-spelkop"))return;
  const kop=el("div","es-spelkop");
  live.before?.(kop);
  const eyebrow=kop.previousElementSibling;
  if(eyebrow?.classList?.contains("eyebrow"))kop.appendChild(eyebrow);
  kop.appendChild(live);
 }
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{
   document.body.dataset.esOnthuld=g?.revealed?"1":"";
   spelKop();
   if(g?.id==="geo"&&g.revealed){
    const box=$("gameContent");
    box?.querySelector?.(".game-stage")?.classList?.add("hidden");
    $("geoChoices")?.classList?.add("hidden");
    $("geoClock")?.classList?.add("hidden");
   }
   if(g?.id==="draw"&&g.revealed){
    const next=$("nextDraw"),acts=document.querySelector("#gameContent .actions");
    if(next&&acts)acts.appendChild(next);
   }
   if(g?.id==="pano"&&g.revealed)$("panoView")?.classList?.add("hidden");
   if(g?.id==="draw"&&!g.revealed){
    const kleur=$("drawColor")?.closest?.(".setting-row");
    const undo=$("drawUndo")?.closest?.(".actions");
    if(kleur&&undo&&!kleur.classList.contains("es-tekenrij")){
     kleur.classList.add("es-tekenrij");
     [...undo.children].forEach(b=>kleur.appendChild(b));
     undo.remove?.();
     const reveal=$("drawRevealHost");
     if(reveal)kleur.appendChild(reveal);
     const kort=(id,tekst)=>{const b=$(id);if(b)b.textContent=tekst};
     kort("drawUndo","↩ Terug");kort("drawClear","🧹 Wis bord");
     kort("drawRevealHost","⏭ Onthul");
    }
   }
   if(g?.id==="podium")podiumInrichten();
   qsa("#gameContent [style]").forEach(n=>{
    if(/font-size:\s*(5[0-9]|4[6-9])px/.test(n.getAttribute?.("style")||""))
     n.classList?.add("es-groot-prompt");
   });
   verplaatsInvite();
   // Pano/kaart en canvas opnieuw laten meten op de flex-hoogte
   if(typeof window!=="undefined"&&window.dispatchEvent&&typeof Event==="function")
    window.dispatchEvent(new Event("resize"));
  }catch(e){}
 };
 try{verplaatsInvite()}catch(e){}
}
const EENSCHERM_JS="("+eenschermClient.toString()+")();";
