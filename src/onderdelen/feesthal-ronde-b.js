// ============================================================
// FEESTHAL ronde B: lobby als voorprogramma + UI-showlaag.
// Laatste laag vóór het eindblok (na ronde-a), script /ronde-b.js,
// scriptversie v.
//
// 1. Lobby-voorprogramma: join-pop (animatie + geluid) als er
//    iemand aanschuift, naamgenerator-spin op het startscherm,
//    ready-check per speler (host ziet wie klaar is en wie nog
//    niet), warming-up poll "Wie wint vanavond?" en lege stoelen
//    "nog plek voor X".
// 2. Onboarding in 3 seconden: per spel een voorbeeldkaart in de
//    bibliotheek (ⓘ op de tegel) en een korte voorbeeldstrip vóór
//    de eerste ronde. Geen regelschermen.
// 3. Onthullingschoreografie: spanningspauze, wie koos wat,
//    punten tellen op, rangbeweging (▲/▼/–), top-5 plus het
//    persoonlijke resultaat; superlatieven op het podium op basis
//    van echte stats (accuracy, beste ronde, langste reeks,
//    grootste stijger, publieksfavoriet uit de warming-up poll).
// 4. Instellingen als presets: Kort/Klassiek/Marathon plus tempo,
//    pittigheid, geluid en thema op één scherm; geavanceerd
//    (bestaande accordeon) eronder.
// 5. Toegankelijkheid: selectie onmiskenbaar (vorm + kleur +
//    label, nooit alleen kleur), contrast, focus-ringen en
//    reduced-motion (media query + effecten-uit) overal gerespecteerd.
// Eén-scherm spelschermen, lobby met vaste balken en de gemeten
// hoogte blijven zoals ze waren: deze laag voegt compacte strips
// en overlays toe en laat interne lijsten scrollen.
// ============================================================

// ---------- Server: voorprogramma-state ----------
function rbData(room){
 if(!room.data.rb)room.data.rb={ready:{},poll:{},preset:null,
  tempo:"normaal",pittigheid:"normaal",avondAantal:5,stats:{},pollUitslag:null};
 return room.data.rb;
}
function rbPollTelling(room){
 const telling={};
 for(const doel of Object.values(rbData(room).poll||{}))
  if(room.data.players[doel])telling[doel]=(telling[doel]||0)+1;
 return telling;
}
const RB_PRESETS={
 kort:{naam:"Kort",avond:3,rondes:0.6,minRondes:3},
 klassiek:{naam:"Klassiek",avond:5,rondes:1,minRondes:1},
 marathon:{naam:"Marathon",avond:7,rondes:1.5,minRondes:1},
};
const RB_TEMPO={rustig:"Rustig",normaal:"Normaal",snel:"Snel"};
const RB_PITTIG={mild:"Mild",normaal:"Normaal",pittig:"Pittig"};

function rbPasPresetToe(room,p){
 const rb=rbData(room);
 const preset=RB_PRESETS[p.preset]?p.preset:(rb.preset||"klassiek");
 const tempo=RB_TEMPO[p.tempo]?p.tempo:rb.tempo;
 const pittigheid=RB_PITTIG[p.pittigheid]?p.pittigheid:rb.pittigheid;
 rb.preset=preset;rb.tempo=tempo;rb.pittigheid=pittigheid;
 rb.avondAantal=RB_PRESETS[preset].avond;
 // Pittigheid = bestaande moeilijkheid (tijd + zwaarte rekenwerk).
 room.data.difficulty={mild:"makkelijk",normaal:"normaal",pittig:"moeilijk"}[pittigheid];
 // Tempo rustig loopt via de bestaande rustige timers (logisch
 // begrensd in ronde A); snel kort de basistimers in. Zo stapelt
 // er niets dubbel.
 room.data.rustig=tempo==="rustig";
 const timerFactor=tempo==="snel"?0.75:1;
 for(const id of ALL_GAME_IDS){
  const cfg=room.data.settings.games[id]||{};
  room.data.settings.games[id]={...cfg,
   timer:Math.max(5,Math.round((DEFAULT_TIMERS[id]||40)*timerFactor)),
   rounds:Math.max(RB_PRESETS[preset].minRondes,
    Math.min(20,Math.round((ROUNDS[id]||5)*RB_PRESETS[preset].rondes))),
   mode:cfg.mode==="teams"?"teams":"individual",teams:cfg.teams||{}};
 }
 room.meerSay?.(`⚙️ Preset ${RB_PRESETS[preset].naam} · tempo ${RB_TEMPO[tempo].toLowerCase()} · ${RB_PITTIG[pittigheid].toLowerCase()} · avond van ${rb.avondAantal} spellen.`);
}

const rbBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment?.()?.id;
 const me=id?this.data?.players?.[id]:null;
 if(p&&me&&["rbReady","rbPoll","rbPreset"].includes(p.type)){
  const rb=rbData(this);
  const inLobby=!this.data.game||this.data.game.id==="podium";
  if(p.type==="rbReady"&&inLobby){
   rb.ready[id]=p.value===undefined?!rb.ready[id]:!!p.value;
   return this.commit();
  }
  if(p.type==="rbPoll"&&inLobby&&this.data.players[p.targetId]){
   rb.poll[id]=p.targetId;
   return this.commit();
  }
  if(p.type==="rbPreset"&&me.host){
   rbPasPresetToe(this,p);
   return this.commit();
  }
  return; // niet toegestaan (geen host / spel loopt): stil negeren
 }
 const voorGame=this.data?.game||null;
 const uit=await rbBaseHandle.call(this,ws,raw);
 const g=this.data?.game;
 // Spel start vanuit lobby/podium: ready-check reset, de
 // warming-up poll wordt bewaard als publieksfavoriet-materiaal.
 if(g&&g.id!=="podium"&&g!==voorGame&&(!voorGame||voorGame.id==="podium")){
  const rb=rbData(this);
  if(Object.keys(rb.poll).length)rb.pollUitslag=rbPollTelling(this);
  rb.ready={};rb.poll={};
  return this.commit();
 }
 return uit;
};

// ---------- Server: onthulling (wie koos wat + rangbeweging) ----------
function rbRangen(room){
 const gesorteerd=Object.values(room.data.players)
  .sort((a,b)=>(b.score||0)-(a.score||0)||String(a.name).localeCompare(String(b.name)));
 const rang={};gesorteerd.forEach((p,i)=>{rang[p.id]=i+1});
 return{rang,gesorteerd};
}
function rbKeuzeTekst(g,pid){
 const r=g.results?.[pid];
 if(typeof r==="number")return r>0?"✓ woord geraden":"— niet geraden";
 if(r&&typeof r==="object"){
  if(r.keuze)return String(r.keuze);
  if(r.woord)return "“"+r.woord+"”";
  if(r.value!=null&&r.value!=="")return String(r.value);
  if(r.bluf)return "bluf: “"+r.bluf+"”";
  if(r.guess!=null)return String(r.guess);
  if(r.zender)return "🎚️ gaf de hint";
  if(r.waarde!=null)return "slider op "+r.waarde;
  if(r.early)return "⏰ te vroeg geklikt";
  if(r.ms!=null)return r.ms+" ms";
  if(r.km!=null)return "pin op "+r.km+" km";
 }
 if(g.id==="higher"&&g.answers?.[pid])
  return g.question?.[g.answers[pid]]?.label||g.answers[pid];
 const guess=g.guesses?.[pid];
 if(typeof guess==="string"&&guess)return guess;
 if(typeof guess==="number")return String(guess);
 if(guess&&typeof guess==="object"){
  const stages=Object.values(guess).filter(x=>x&&typeof x==="object"&&x.answer);
  if(stages.length)return String(stages.at(-1).answer);
 }
 return "— geen keuze —";
}

const rbBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 if(!g||g.revealed||g.id==="podium")return rbBaseReveal.call(this);
 const voorScore={},voorRang=rbRangen(this).rang;
 for(const pid of Object.keys(this.data.players))
  voorScore[pid]=this.data.players[pid].score||0;
 await rbBaseReveal.call(this);
 if(!g.revealed||g.rbGeteld)return;
 g.rbGeteld=true;
 const rb=rbData(this);
 const na=rbRangen(this);
 const deelnemers=(g.participants&&g.participants.length)
  ?g.participants:Object.keys(g.results||{});
 const keuzes=deelnemers.filter(pid=>this.data.players[pid]).map(pid=>{
  const punten=(this.data.players[pid].score||0)-(voorScore[pid]||0);
  const r=g.results?.[pid];
  const correct=r&&typeof r==="object"&&typeof r.correct==="boolean"
   ?r.correct:punten>0;
  const van=voorRang[pid]||na.rang[pid],naar=na.rang[pid];
  // Echte stats bijhouden voor de podium-superlatieven.
  const s=rb.stats[pid]||(rb.stats[pid]={rondes:0,goed:0,punten:0,
   besteRonde:0,streak:0,besteStreak:0,stijging:0});
  s.rondes++;if(correct)s.goed++;
  s.punten+=punten;s.besteRonde=Math.max(s.besteRonde,punten);
  s.streak=correct?s.streak+1:0;
  s.besteStreak=Math.max(s.besteStreak,s.streak);
  if(van>naar)s.stijging+=van-naar;
  return{id:pid,naam:this.data.players[pid].name,
   keuze:rbKeuzeTekst(g,pid),correct,punten,van,naar,beweging:van-naar};
 }).sort((a,b)=>b.punten-a.punten);
 g.rbOnthulling={keuzes,
  top5:na.gesorteerd.slice(0,5).map(p=>({id:p.id,naam:p.name,
   score:p.score||0,beweging:(voorRang[p.id]||na.rang[p.id])-na.rang[p.id]}))};
};

// ---------- Server: podium-superlatieven uit echte stats ----------
function rbSuperlatieven(room){
 const rb=rbData(room);
 const naam=pid=>room.data.players[pid]?.name;
 const entries=Object.entries(rb.stats||{})
  .filter(([pid,s])=>naam(pid)&&s.rondes>0);
 const gebruikt=new Set(),uit=[];
 const kies=(icoon,titel,kandidaten)=>{
  const gesorteerd=kandidaten.filter(k=>k.waarde>0)
   .sort((a,b)=>b.waarde-a.waarde);
  // Titels verdelen: niemand twee keer; is er geen ander, dan
  // vervalt de titel liever dan dezelfde naam te herhalen.
  const winnaar=gesorteerd.find(k=>!gebruikt.has(k.id));
  if(!winnaar)return;
  gebruikt.add(winnaar.id);
  uit.push({icoon,titel,naam:naam(winnaar.id),detail:winnaar.detail});
 };
 kies("🎯","Scherpste van de avond",entries
  .filter(([,s])=>s.rondes>=3&&s.goed>0)
  .map(([id,s])=>({id,waarde:s.goed/s.rondes,
   detail:s.goed+" van "+s.rondes+" rondes goed ("+
    Math.round(100*s.goed/s.rondes)+"%)"})));
 kies("💥","Grootste klapper",entries.map(([id,s])=>({id,
  waarde:s.besteRonde,detail:"+"+s.besteRonde+" punten in één ronde"})));
 kies("🔥","Langste reeks",entries
  .filter(([,s])=>s.besteStreak>=2)
  .map(([id,s])=>({id,waarde:s.besteStreak,
   detail:s.besteStreak+" goede rondes op rij"})));
 kies("🚀","Grootste stijger",entries.map(([id,s])=>({id,
  waarde:s.stijging,detail:s.stijging+" plekken gestegen deze avond"})));
 kies("🗳️","Publieksfavoriet",Object.entries(rb.pollUitslag||{})
  .filter(([pid])=>naam(pid))
  .map(([id,n])=>({id,waarde:n,
   detail:n+(n===1?" stem":" stemmen")+" in de warming-up"})));
 return uit;
}
const rbBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 rbBasePodium.call(this);
 const g=this.data.game;
 if(g?.id==="podium"){
  g.rbSuperlatieven=rbSuperlatieven(this);
  g.rbTop5=(g.ranking||[]).slice(0,5);
 }
};

// ---------- Server: voorprogramma meesturen ----------
const rbBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rbBaseState.call(this,viewerId);
 if(this.data){
  const rb=rbData(this);
  m.rb={ready:{...rb.ready},pollTelling:rbPollTelling(this),
   mijnPollStem:rb.poll[viewerId]||null,preset:rb.preset,
   tempo:rb.tempo,pittigheid:rb.pittigheid,avondAantal:rb.avondAantal,
   stats:rb.stats};
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-b.js ----------
function rondeBClient(){
 const st=document.createElement("style");
 st.id="rbStijl";
 st.textContent=`
 /* Voorprogramma-strip in de lobby (vast, pane eronder scrollt) */
 #rbVoor{flex:none;margin:0;padding:9px 12px;border-radius:16px;
  background:linear-gradient(145deg,#2c1c0c,#1d1206);color:#fff8ee;
  border:1px solid #8a5a24}
 #rbVoor .rb-rij{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 #rbVoor .rb-kop{font-weight:900;font-size:15px}
 #rbVoor .rb-sub{font-size:12.5px;color:#ffe6c7}
 #rbVoor button{min-height:48px;padding:8px 12px;font-size:14px;border-radius:13px}
 #rbVoor .rb-groei{flex:1}
 .rb-ready-badge{flex:none;font-size:11.5px;font-weight:900;padding:3px 8px;
  border-radius:999px;background:#123524;color:#a7f3c9;border:1px solid #2f9e63}
 .rb-ready-badge.rb-wacht{background:#33270f;color:#ffd98a;border-color:#8a6a24}
 .lq-stoel .rb-ready-badge{position:absolute;top:-8px;right:-6px;z-index:3}
 /* Join-pop: nieuwe speler springt erin */
 @keyframes rbPop{0%{transform:scale(.6);opacity:0}
  60%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
 .rb-join-pop{animation:rbPop .55s ease both;outline:3px solid #fff;
  outline-offset:2px}
 #rbToast{position:fixed;left:50%;transform:translateX(-50%);
  top:calc(var(--app-top,0px) + 64px);z-index:95;display:none;
  background:#fff;color:#10121b;font-weight:900;font-size:16px;
  padding:12px 18px;border-radius:999px;box-shadow:0 10px 30px #000a;
  max-width:92vw;text-align:center}
 #rbToast.rb-aan{display:block;animation:rbPop .45s ease both}
 /* Naamgenerator */
 .rb-naamrij{display:flex;gap:8px;align-items:stretch}
 .rb-naamrij input{flex:1;min-width:0}
 #rbNaamSpin{flex:none;width:auto;min-height:52px;padding:8px 14px;
  font-size:15px}
 #rbNaamSpin.rb-draait{outline:3px solid #fff;outline-offset:2px}
 /* Chips: gekozen = ring + ✓ + label, nooit alleen kleur */
 .rb-chips{display:flex;gap:8px;flex-wrap:wrap}
 .rb-chip{flex:1;min-width:92px;min-height:52px;padding:8px 10px;
  border-radius:14px;background:#241a12!important;color:#ffe6c7!important;
  border:2px solid #8a5a24!important;box-shadow:none!important;
  font-weight:800;position:relative;text-align:center}
 .rb-chip .rb-chip-sub{display:block;font-size:11.5px;font-weight:700;
  color:#ffd98a;margin-top:2px}
 .rb-chip.gekozen{background:#ffffff!important;color:#10121b!important;
  border-color:#10121b!important;
  box-shadow:0 0 0 3px #10121b,0 8px 20px #0009!important}
 .rb-chip.gekozen .rb-chip-sub{color:#3d2c10}
 .rb-chip.gekozen::after{content:"✓ Gekozen";display:block;font-size:11px;
  font-weight:900;margin-top:2px}
 .rb-chip:focus-visible,#rbVoor button:focus-visible,
 .rb-info-knop:focus-visible{outline:3px solid #fff!important;
  outline-offset:2px;box-shadow:0 0 0 6px #10121b!important}
 /* Voorbeeldkaart + poll als overlay */
 .rb-overlay{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:100dvh;height:100svh;height:var(--app-hoogte,100svh);z-index:96;
  display:none;align-items:center;justify-content:center;
  background:#0d0803d9;backdrop-filter:blur(6px);padding:16px}
 .rb-overlay.rb-open{display:flex}
 .rb-kaart{background:linear-gradient(160deg,#2c1c0c,#171009);color:#fff8ee;
  border:2px solid #ffb703;border-radius:22px;padding:20px;max-width:440px;
  width:100%;max-height:100%;overflow-y:auto;overscroll-behavior:contain;
  box-shadow:0 24px 60px #000c}
 .rb-kaart h2{margin:4px 0 8px;font-size:24px}
 .rb-kaart .rb-voorbeeld{background:#ffffff14;border:1px dashed #ffb703;
  border-radius:14px;padding:12px;font-size:16px;line-height:1.45}
 .rb-kaart .rb-punten{color:#ffd98a;font-weight:800}
 .rb-kaart>button{width:100%;min-height:56px;font-size:17px;margin-top:14px}
 .rb-poll-rij{display:flex;align-items:center;gap:8px;width:100%;
  min-height:56px;margin:6px 0;padding:8px 12px;border-radius:14px;
  background:#241a12!important;color:#fff8ee!important;
  border:2px solid #8a5a24!important;box-shadow:none!important;
  font-weight:800;text-align:left;position:relative;overflow:hidden}
 .rb-poll-rij .rb-balk{position:absolute;left:0;top:0;bottom:0;
  background:#ffb70355;pointer-events:none}
 .rb-poll-rij.gekozen{border-color:#fff!important;
  box-shadow:0 0 0 3px #10121b,0 0 0 5px #fff!important}
 .rb-poll-rij .rb-stemmen{margin-left:auto;font-weight:900;white-space:nowrap}
 .rb-info-knop{position:absolute;top:6px;right:6px;z-index:4;width:44px;
  height:44px;min-height:44px;padding:0;border-radius:50%;
  background:#10121bcc!important;color:#fff!important;
  border:2px solid #ffb703!important;box-shadow:none!important;
  font-size:17px;font-weight:900}
 .game-tile{position:relative}
 /* Onboarding-strip vóór de eerste ronde */
 #rbOnboard{flex:none;margin:0 0 8px;padding:10px 12px;border-radius:16px;
  background:#123524;color:#eafff2;border:2px solid #2f9e63;
  font-size:15px;line-height:1.4;animation:rbPop .4s ease both}
 #rbOnboard b{color:#a7f3c9}
 /* Onthulling */
 #rbPauze{position:fixed;inset:0;top:var(--app-top,0px);
  height:100dvh;height:var(--app-hoogte,100dvh);z-index:94;display:none;
  place-items:center;background:#0d0803cc;color:#fff;text-align:center;
  font-size:clamp(24px,7vw,36px);font-weight:900;padding:20px}
 #rbPauze.rb-aan{display:grid}
 #rbOnthul{flex:0 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;margin-top:8px;padding:10px 12px;border-radius:16px;
  background:linear-gradient(145deg,#241a12,#171009);color:#fff8ee;
  border:1px solid #8a5a24}
 #rbOnthul .rb-persoonlijk{font-size:16px;font-weight:900}
 #rbOnthul .rb-top5{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
 .rb-top-chip{font-size:12.5px;font-weight:800;padding:5px 9px;
  border-radius:999px;background:#ffffff14;border:1px solid #8a5a24}
 .rb-top-chip.rb-ik{background:#fff;color:#10121b;border-color:#10121b}
 #rbOnthul .rb-keuzes{max-height:18dvh;overflow-y:auto;
  overscroll-behavior:contain;display:grid;gap:5px}
 .rb-keuze-rij{display:flex;align-items:center;gap:8px;font-size:13.5px;
  background:#ffffff0d;border-radius:10px;padding:6px 9px;
  animation:rbPop .4s ease both}
 .rb-keuze-rij .rb-wie{font-weight:900;white-space:nowrap}
 .rb-keuze-rij .rb-wat{flex:1;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap;color:#ffe6c7}
 .rb-keuze-rij .rb-pts{font-weight:900;white-space:nowrap}
 .rb-beweging{font-weight:900;white-space:nowrap}
 .rb-beweging.rb-op{color:#7bf0a8}.rb-beweging.rb-neer{color:#ff9d9d}
 .rb-beweging.rb-gelijk{color:#c9c2b4}
 /* Superlatieven op het podium */
 #rbSuper{flex:0 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;margin-top:10px;padding:12px;border-radius:16px;
  background:linear-gradient(145deg,#2c1c0c,#171009);color:#fff8ee;
  border:1px solid #ffb703}
 #rbSuper h3{margin:0 0 8px;font-size:17px}
 .rb-super-rij{display:flex;gap:8px;align-items:baseline;padding:6px 0;
  border-top:1px solid #ffffff22;font-size:14.5px}
 .rb-super-rij .rb-super-titel{color:#ffd98a;font-weight:800}
 .rb-super-rij .rb-super-wie{font-weight:900}
 .rb-super-rij .rb-super-detail{margin-left:auto;color:#ffe6c7;
  font-size:12.5px;text-align:right}
 /* Presets in de instellingen */
 #rbPresets{flex:0 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;margin:0 0 10px;padding:12px;border-radius:16px;
  background:linear-gradient(145deg,#2c1c0c,#171009);color:#fff8ee;
  border:1px solid #8a5a24}
 #rbPresets h3{margin:0 0 4px;font-size:17px}
 #rbPresets .rb-preset-label{font-size:12px;font-weight:900;
  letter-spacing:1px;text-transform:uppercase;color:#ffd98a;
  margin:12px 0 6px}
 #rbPresets .rb-chip{min-height:52px}
 @media (max-height:780px){
  #rbPresets .rb-chip-sub{display:none}
  #rbPresets .rb-preset-label{margin:8px 0 4px}
  #rbPresets>p.hint{display:none}
 }
 /* Reduced motion + effecten uit: geen animatie, alles blijft staan */
 @media (prefers-reduced-motion:reduce){
  .rb-join-pop,#rbToast.rb-aan,#rbOnboard,.rb-keuze-rij{animation:none}
 }
 body[data-effects="off"] .rb-join-pop,
 body[data-effects="off"] #rbToast.rb-aan,
 body[data-effects="off"] #rbOnboard,
 body[data-effects="off"] .rb-keuze-rij{animation:none}
 `;
 document.head.appendChild(st);

 const rustig=()=>document.body.dataset.effects==="off"
  ||!!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const esc=s=>escapeHtml(String(s??""));
 let AC=null;
 const piep=(f,vertraging=0)=>{
  try{
   if(localStorage.getItem("feesthal-mute")==="1")return;
   if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
   const o=AC.createOscillator(),g=AC.createGain();
   o.type="sine";o.frequency.value=f;
   g.gain.value=.05;o.connect(g);g.connect(AC.destination);
   const t=AC.currentTime+vertraging;
   o.start(t);o.stop(t+.14);
  }catch(e){}
 };
 const joinGeluid=()=>{piep(660);piep(880,.1);piep(1175,.2)};
 const tril=p=>{try{
  if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
   navigator.vibrate(p);
 }catch(e){}};

 // ---------- Naamgenerator-spin op het startscherm ----------
 const NAMEN=["Bitterbal Bert","Klazienaveense Kees","Frikandel Fred",
  "Stroopwafel Saar","Bierviltje Bram","Gehaktbal Gerrit","Poffertjes Piet",
  "Kroket Karel","Haringsmaak Henk","Oliebollen Olga","Sjoelbak Sjaak",
  "Veenkoloniale Vera","Bruno de Beagle","Disco Dirk","Karaoke Karin",
  "Bingo Bertha","Schatgraver Sander","Pannekoek Paula","Vuurwerk Vicky",
  "Kermis Klaas","Snertkoning Sjoerd","Tulpenbol Truus","Molenaar Miep",
  "Dartsdonder Daan","Sjoemelende Sjon","Bittergarnituur Bas",
  "Feestneus Femke","Confetti Cor","Polonaise Petra","Rad-van-Fortuin Ria",
  "Kampioen van de Kantine","Tafelheld Theo","Gouden Keel Gert",
  "Dansvloer Dolf","Kroegbaas Koos","Zaterdagavond Zita"];
 try{
  const naamVeld=$("name");
  if(naamVeld&&!$("rbNaamSpin")){
   const rij=document.createElement("div");rij.className="rb-naamrij";
   naamVeld.parentElement?.insertBefore(rij,naamVeld);
   rij.appendChild(naamVeld);
   const knop=document.createElement("button");
   knop.type="button";knop.id="rbNaamSpin";
   knop.textContent="🎲 Naam";
   knop.setAttribute("aria-label","Verzin een grappige spelersnaam");
   rij.appendChild(knop);
   let draait=false;
   knop.onclick=()=>{
    if(draait)return;draait=true;
    knop.classList.add("rb-draait");
    knop.setAttribute("aria-busy","true");
    const eind=NAMEN[Math.floor(Math.random()*NAMEN.length)];
    if(rustig()){
     naamVeld.value=eind;draait=false;
     knop.classList.remove("rb-draait");
     knop.removeAttribute("aria-busy");
     naamVeld.dispatchEvent?.(new Event("input",{bubbles:true}));
     return;
    }
    let stap=0;const stappen=14;
    const tik=()=>{
     naamVeld.value=stap>=stappen?eind
      :NAMEN[Math.floor(Math.random()*NAMEN.length)];
     piep(500+stap*45);
     stap++;
     if(stap<=stappen)setTimeout(tik,45+stap*stap*1.6);
     else{
      draait=false;knop.classList.remove("rb-draait");
      knop.removeAttribute("aria-busy");
      piep(1175);tril(30);
      naamVeld.dispatchEvent?.(new Event("input",{bubbles:true}));
     }
    };
    tik();
   };
  }
 }catch(e){}

 // ---------- Voorbeeldkaarten (onboarding, 3 seconden) ----------
 const VOORBEELD={
  higher:["↕","Hoger of Lager","Kies welke van de twee het hoogste getal heeft.","Eiffeltoren (330 m) of Big Ben (96 m)? → Eiffeltoren!","Goed = 100 punten"],
  geo:["🌍","Wereldraadsel","Herken de beroemde plek aan steeds duidelijkere hints.","Hint: 'Een ijzeren dame in Parijs…' → Eiffeltoren","Sneller goed = meer punten"],
  draw:["✎","Teken & Raad","Eén speler tekent live, de rest typt het woord.","Tekening van een fiets? Typ: fiets","Snel raden = meer punten"],
  estimate:["🎯","Schat het!","Raad het getal zo dicht mogelijk.","Hoeveel toetsen heeft een piano? → 88","Dichtstbij wint de punten"],
  pano:["🧭","Waar ben ik?","Kijk rond in de foto en zet je pin op de kaart.","Grachten en fietsen? Pin op Amsterdam!","Max 5000 punten per ronde"],
  rekenen:["➗","Snelrekenen","Reken razendsnel uit, snelheid loont.","7 × 8 = 56","Sneller goed = meer punten"],
  stroop:["🎨","Kleurenkwis","Kies de kleur van de tekst, niet het woord!","Het woord ROOD in blauwe letters → antwoord: blauw","Snel en goed = punten"],
  spreuk:["📜","Spreekwoorden","Maak het Nederlandse spreekwoord af.","'Wie het laatst lacht…' → 'lacht het best'","Goed = punten, snel = meer"],
  quiz:["🧠","Weetjes-quiz","Vier antwoorden, één is goed.","Hoofdstad van Drenthe? → Assen","Sneller goed = meer punten"],
  reflex:["🚦","Wachten op groen","Wacht… wacht… en klik meteen als het groen wordt!","Te vroeg klikken = je ligt eruit","Snelste klik = 1000 punten"],
  bluf:["🤥","Blufquiz","Verzin een nep-antwoord, stem daarna op het echte.","'De hond van Frank heet ___' → bluf: Fikkie","Wie in jouw bluf trapt: +500 voor jou"],
  waarschijnlijk:["👉","Meest waarschijnlijke…","Stem op wie aan tafel het beste bij de vraag past.","'Wie valt als eerste in slaap?' → stem op de slaapkop","Meeste stemmen winnen"],
  golf:["🎚️","Golflengte","De zender geeft één hint, jij zet de slider op de schaal.","Koud ⟷ Heet, hint 'koffie' → slider ver naar Heet","Dichtbij = tot 1000 punten"],
  zeg:["🗣️","Zeg hetzelfde","Schrijf één woord bij de categorie. Match = punten!","Categorie 'snack': jij 'frikandel', zij ook → match!","Match = 400+ punten"],
  emoji:["😀","Emoji-raadsel","Raad de zin of film achter de emoji's.","🦁👑🌅 → De Leeuwenkoning","Sneller goed = meer punten"],
  wie:["🎭","Wie ben ik?","Iedereen ziet wie jij bent, behalve jij. Stel ja/nee-vragen!","'Ben ik een dier?' — 'Ja!' → 'Ben ik Bruno?'","Goed geraden = 800+ punten"],
  keten:["🔗","Doorfluistertekening","Schrijf een zin, teken de zin van een ander, de volgende schrijft wat hij ziet.","'Een beagle op een bakfiets' → tekening → 'hond op een fiets?!'","Stem op de leukste keten"],
  duel:["⚔️","Duel aan tafel","Twee spelers schrijven een antwoord op dezelfde opdracht, de rest is jury.","'Slechtste smoes om te laat te komen' → jury kiest de winnaar","Winnaar + jury met smaak scoren"],
 };
 const overlay=document.createElement("div");
 overlay.className="rb-overlay";overlay.id="rbOverlay";
 overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");
 document.body.appendChild(overlay);
 const sluitOverlay=()=>{overlay.classList.remove("rb-open");overlay.innerHTML=""};
 overlay.addEventListener("click",e=>{if(e.target===overlay)sluitOverlay()});
 function toonVoorbeeld(id){
  const v=VOORBEELD[id];if(!v)return;
  overlay.innerHTML=`<div class="rb-kaart">
   <div class="eyebrow">Zo werkt het · 3 seconden</div>
   <h2>${v[0]} ${esc(v[1])}</h2>
   <p style="font-size:16px;line-height:1.45">${esc(v[2])}</p>
   <div class="rb-voorbeeld">💡 Voorbeeld<br>${esc(v[3])}</div>
   <p class="rb-punten">🏆 ${esc(v[4])}</p>
   <button type="button" id="rbOverlaySluit">✓ Begrepen, spelen maar!</button>
  </div>`;
  overlay.classList.add("rb-open");
  $("rbOverlaySluit")?.addEventListener("click",sluitOverlay);
  $("rbOverlaySluit")?.focus?.();
 }
 // ⓘ op elke bibliotheektegel (starten blijft de tegel zelf)
 try{
  document.querySelectorAll("#panel-games .game-tile").forEach(t=>{
   const knop=t.querySelector?.("button[id]");
   let id=t.dataset?.game||"";
   if(!id&&knop)id=({startHigher:"higher",startGeo:"geo",
    startDraw:"draw",startEstimate:"estimate",startPano:"pano"})[knop.id]
    ||knop.id.replace(/^start_?/,"").toLowerCase();
   if(!VOORBEELD[id]||t.querySelector?.(".rb-info-knop"))return;
   const info=document.createElement("button");
   info.type="button";info.className="rb-info-knop";info.textContent="ⓘ";
   info.setAttribute("aria-label","Voorbeeld: hoe werkt "+VOORBEELD[id][1]+"?");
   info.addEventListener("click",e=>{
    e.stopPropagation();e.preventDefault();toonVoorbeeld(id);
   });
   t.appendChild(info);
  });
 }catch(e){}

 // ---------- Lobby-voorprogramma ----------
 const toast=document.createElement("div");
 toast.id="rbToast";toast.setAttribute("aria-live","polite");
 document.body.appendChild(toast);
 let toastTimer=null;
 const toonToast=tekst=>{
  toast.textContent=tekst;toast.classList.add("rb-aan");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("rb-aan"),2600);
 };

 const voor=document.createElement("section");
 voor.id="rbVoor";voor.setAttribute("aria-label","Voorprogramma");
 voor.innerHTML=`
  <div class="rb-rij">
   <span class="rb-kop">🎬 Voorprogramma</span>
   <span class="rb-sub" id="rbStoelen"></span>
   <span class="rb-sub" id="rbPresetStand"></span>
  </div>
  <div class="rb-rij" style="margin-top:7px">
   <button type="button" id="rbReadyKnop" class="rb-groei"
    aria-pressed="false">⏳ Ik ben nog niet klaar</button>
   <button type="button" id="rbPollKnop" class="secondary">
    🗳️ Wie wint vanavond?</button>
  </div>
  <div class="rb-sub" id="rbReadyStand" aria-live="polite"
   style="margin-top:6px"></div>`;
 try{
  const home=$("panel-home");
  const kies=$("uxKiesSpel");
  if(home){
   if(kies&&kies.parentElement===home)kies.after(voor);
   else home.prepend(voor);
  }
 }catch(e){}
 $("rbReadyKnop")?.addEventListener("click",()=>{
  const aan=$("rbReadyKnop").getAttribute("aria-pressed")==="true";
  send("rbReady",{value:!aan});tril(20);
 });
 $("rbPollKnop")?.addEventListener("click",()=>toonPoll());

 function toonPoll(){
  const d=state;if(!d)return;
  const spelers=(d.players||[]).filter(p=>p.connected);
  const telling=d.rb?.pollTelling||{};
  const totaal=Object.values(telling).reduce((a,b)=>a+b,0);
  overlay.innerHTML=`<div class="rb-kaart">
   <div class="eyebrow">🎬 Warming-up</div>
   <h2>🗳️ Wie wint vanavond?</h2>
   <p class="hint">Stem op je favoriet — de winnaar wordt straks
    misschien de 🗳️ Publieksfavoriet op het podium. Je mag je stem
    nog veranderen.</p>
   ${spelers.map(p=>{
    const n=telling[p.id]||0;
    const pct=totaal?Math.round(100*n/totaal):0;
    const mijn=d.rb?.mijnPollStem===p.id;
    return `<button type="button" class="rb-poll-rij${mijn?" gekozen":""}"
     data-rb-poll="${esc(p.id)}" aria-pressed="${mijn}">
     <span class="rb-balk" style="width:${pct}%"></span>
     <span>${mijn?"✓ ":""}${esc(p.name)}${p.id===playerId?" (jij)":""}</span>
     <span class="rb-stemmen">${n} ${n===1?"stem":"stemmen"} · ${pct}%</span>
    </button>`;
   }).join("")}
   <button type="button" id="rbOverlaySluit">Sluiten</button>
  </div>`;
  overlay.classList.add("rb-open");
  overlay.querySelectorAll("[data-rb-poll]").forEach(b=>
   b.addEventListener("click",()=>{
    send("rbPoll",{targetId:b.dataset.rbPoll});tril(20);piep(880);
    setTimeout(toonPoll,350);
   }));
  $("rbOverlaySluit")?.addEventListener("click",sluitOverlay);
 }

 // ---------- Presets in de instellingen ----------
 const presets=document.createElement("section");
 presets.id="rbPresets";
 presets.setAttribute("aria-label","Instellingen als presets");
 presets.innerHTML=`
  <h3>⚙️ Avond-preset</h3>
  <p class="hint" style="margin:0">Eén tik zet rondes, tempo en
   pittigheid goed. Geavanceerd staat eronder.</p>
  <div class="rb-preset-label">Lengte van de avond</div>
  <div class="rb-chips" id="rbPresetChips">
   <button type="button" class="rb-chip" data-rb-preset="kort"
    aria-pressed="false">⚡ Kort<span class="rb-chip-sub">3 spellen · korte rondes</span></button>
   <button type="button" class="rb-chip" data-rb-preset="klassiek"
    aria-pressed="false">🍺 Klassiek<span class="rb-chip-sub">5 spellen · zoals altijd</span></button>
   <button type="button" class="rb-chip" data-rb-preset="marathon"
    aria-pressed="false">🌙 Marathon<span class="rb-chip-sub">7 spellen · lange rondes</span></button>
  </div>
  <div class="rb-preset-label">Tempo</div>
  <div class="rb-chips" id="rbTempoChips">
   <button type="button" class="rb-chip" data-rb-tempo="rustig"
    aria-pressed="false">🐢 Rustig<span class="rb-chip-sub">extra tijd</span></button>
   <button type="button" class="rb-chip" data-rb-tempo="normaal"
    aria-pressed="false">🚶 Normaal</button>
   <button type="button" class="rb-chip" data-rb-tempo="snel"
    aria-pressed="false">⚡ Snel<span class="rb-chip-sub">korte timers</span></button>
  </div>
  <div class="rb-preset-label">Pittigheid</div>
  <div class="rb-chips" id="rbPittigChips">
   <button type="button" class="rb-chip" data-rb-pittig="mild"
    aria-pressed="false">🌶️ Mild<span class="rb-chip-sub">meer tijd, lichter</span></button>
   <button type="button" class="rb-chip" data-rb-pittig="normaal"
    aria-pressed="false">🌶️🌶️ Normaal</button>
   <button type="button" class="rb-chip" data-rb-pittig="pittig"
    aria-pressed="false">🌶️🌶️🌶️ Pittig<span class="rb-chip-sub">minder tijd, zwaarder</span></button>
  </div>
  <div class="rb-preset-label">Alleen op jouw telefoon</div>
  <div class="rb-chips">
   <button type="button" class="rb-chip" id="rbGeluidChip"
    aria-pressed="true">🔊 Geluid</button>
   <button type="button" class="rb-chip" data-rb-thema="oranje"
    aria-pressed="false">🧡 Oranje</button>
   <button type="button" class="rb-chip" data-rb-thema="neon"
    aria-pressed="false">💜 Neon</button>
   <button type="button" class="rb-chip" data-rb-thema="tropisch"
    aria-pressed="false">🌴 Tropisch</button>
   <button type="button" class="rb-chip" data-rb-thema="middernacht"
    aria-pressed="false">🌙 Nacht</button>
   <button type="button" class="rb-chip" data-rb-thema="goud"
    aria-pressed="false">👑 Goud</button>
  </div>
  <p class="hint" id="rbPresetHint" style="margin:10px 0 0"></p>`;
 try{
  const kaart=document.querySelector("#panel-admin .card");
  if(kaart){
   const balk=kaart.querySelector(".es-segment");
   if(balk)balk.before(presets);
   else kaart.appendChild(presets);
   const geav=document.createElement("div");
   geav.className="rb-preset-label";geav.id="rbGeavanceerdKop";
   geav.textContent="🔧 Geavanceerd";
   geav.style.cssText="font-size:12px;font-weight:900;letter-spacing:1px;"+
    "text-transform:uppercase;color:#ffd98a;margin:4px 0 6px";
   presets.after(geav);
  }
 }catch(e){}
 const huidigePreset=()=>({
  preset:state?.rb?.preset||"klassiek",
  tempo:state?.rb?.tempo||"normaal",
  pittigheid:state?.rb?.pittigheid||"normaal"});
 const stuurPreset=wijziging=>{
  send("rbPreset",{...huidigePreset(),...wijziging});tril(20);
 };
 presets.querySelectorAll("[data-rb-preset]").forEach(b=>
  b.addEventListener("click",()=>stuurPreset({preset:b.dataset.rbPreset})));
 presets.querySelectorAll("[data-rb-tempo]").forEach(b=>
  b.addEventListener("click",()=>stuurPreset({tempo:b.dataset.rbTempo})));
 presets.querySelectorAll("[data-rb-pittig]").forEach(b=>
  b.addEventListener("click",()=>stuurPreset({pittigheid:b.dataset.rbPittig})));
 const zetGeluidChip=()=>{
  const aan=localStorage.getItem("feesthal-mute")!=="1";
  const chip=$("rbGeluidChip");
  if(chip){
   chip.classList.toggle("gekozen",aan);
   chip.setAttribute("aria-pressed",String(aan));
   chip.textContent=aan?"🔊 Geluid aan":"🔇 Geluid uit";
  }
 };
 $("rbGeluidChip")?.addEventListener("click",()=>{
  const aan=localStorage.getItem("feesthal-mute")!=="1";
  localStorage.setItem("feesthal-mute",aan?"1":"0");
  zetGeluidChip();if(!aan)piep(880);
 });
 const zetThemaChips=()=>{
  let thema="oranje";
  try{thema=JSON.parse(localStorage.getItem("feesthal-voorkeuren")||"{}")
   .thema||document.body.dataset.uxTheme||"oranje"}catch(e){}
  presets.querySelectorAll("[data-rb-thema]").forEach(b=>{
   const aan=b.dataset.rbThema===thema;
   b.classList.toggle("gekozen",aan);
   b.setAttribute("aria-pressed",String(aan));
  });
 };
 presets.querySelectorAll("[data-rb-thema]").forEach(b=>
  b.addEventListener("click",()=>{
   try{
    const pref=JSON.parse(localStorage.getItem("feesthal-voorkeuren")||"{}");
    pref.thema=b.dataset.rbThema;
    localStorage.setItem("feesthal-voorkeuren",JSON.stringify(pref));
   }catch(e){}
   document.body.dataset.uxTheme=b.dataset.rbThema;
   zetThemaChips();tril(15);
  }));
 zetGeluidChip();zetThemaChips();

 function markeerChips(selector,waarde,attr){
  presets.querySelectorAll(selector).forEach(b=>{
   const aan=b.dataset[attr]===waarde;
   b.classList.toggle("gekozen",aan);
   b.setAttribute("aria-pressed",String(aan));
  });
 }

 // ---------- State: voorprogramma + join-pop + ready-badges ----------
 let bekendeSpelers=null;
 const rbBasisState=renderState;
 renderState=function(d){
  rbBasisState(d);
  try{
   const spelers=d.players||[];
   const verbonden=spelers.filter(p=>p.connected);
   const me=spelers.find(p=>p.id===playerId);
   const inLobby=!d.game||d.game.id==="podium";
   voor.style.display=inLobby?"":"none";
   // Join-pop: wie er nieuw bij komt (niet bij de eerste render)
   const ids=new Set(verbonden.map(p=>p.id));
   if(bekendeSpelers&&inLobby){
    const nieuw=verbonden.filter(p=>!bekendeSpelers.has(p.id)
     &&p.id!==playerId);
    if(nieuw.length){
     toonToast("🎉 "+nieuw.map(p=>p.name).join(", ")+
      (nieuw.length===1?" schuift aan!":" schuiven aan!"));
     joinGeluid();tril([25,40,25]);
     nieuw.forEach(p=>{
      const i=spelers.indexOf(p);
      const rij=$("players")?.children?.[i];
      rij?.classList?.add("rb-join-pop");
      const stoel=document.querySelectorAll(".lq-stoel")?.[i];
      stoel?.classList?.add("rb-join-pop");
     });
    }
   }
   bekendeSpelers=ids;
   // Lege stoelen + preset-stand
   const plek=Math.max(0,12-verbonden.length);
   const stoelen=$("rbStoelen");
   if(stoelen)stoelen.textContent=plek>0
    ?"🪑 nog plek voor "+plek+(plek===1?" speler":" spelers")
    :"🪑 tafel vol (12 spelers)";
   const presetStand=$("rbPresetStand");
   if(presetStand)presetStand.textContent=d.rb?.preset
    ?"· ⚙️ "+({kort:"Kort",klassiek:"Klassiek",marathon:"Marathon"}[d.rb.preset]||d.rb.preset)
     +" · tempo "+(d.rb.tempo||"normaal")
     +" · "+(d.rb.pittigheid||"normaal")
    :"";
   // Ready-check
   const ready=d.rb?.ready||{};
   const klaar=verbonden.filter(p=>ready[p.id]);
   const nietKlaar=verbonden.filter(p=>!ready[p.id]);
   const knop=$("rbReadyKnop");
   if(knop){
    const ik=!!ready[playerId];
    knop.setAttribute("aria-pressed",String(ik));
    knop.classList.toggle("gekozen",ik);
    knop.textContent=ik?"✓ Ik ben klaar!":"⏳ Ik ben nog niet klaar";
   }
   const stand=$("rbReadyStand");
   if(stand)stand.textContent=
    "✅ "+klaar.length+"/"+verbonden.length+" klaar"+
    (me?.host&&nietKlaar.length
     ?" · wacht op: "+nietKlaar.map(p=>p.name).join(", ")
     :nietKlaar.length?"":" · iedereen klaar, starten maar! 🎉");
   const pollKnop=$("rbPollKnop");
   const stemmen=Object.values(d.rb?.pollTelling||{})
    .reduce((a,b)=>a+b,0);
   if(pollKnop)pollKnop.textContent="🗳️ Wie wint vanavond?"+
    (stemmen?" ("+stemmen+")":"");
   // Ready-badges op spelersrijen en tafelstoelen (vorm + label)
   const badgeVoor=p=>{
    const b=document.createElement("span");
    const aan=!!ready[p.id];
    b.className="rb-ready-badge"+(aan?"":" rb-wacht");
    b.textContent=aan?"✓ klaar":"… wacht";
    return b;
   };
   spelers.forEach((p,i)=>{
    if(!p.connected)return;
    const rij=$("players")?.children?.[i];
    if(rij&&!rij.querySelector?.(".rb-ready-badge"))
     rij.appendChild(badgeVoor(p));
    const stoel=document.querySelectorAll(".lq-stoel")?.[i];
    if(stoel&&!stoel.querySelector?.(".rb-ready-badge"))
     stoel.appendChild(badgeVoor(p));
   });
   // Preset-chips markeren
   markeerChips("[data-rb-preset]",d.rb?.preset||null,"rbPreset");
   markeerChips("[data-rb-tempo]",d.rb?.tempo||"normaal","rbTempo");
   markeerChips("[data-rb-pittig]",d.rb?.pittigheid||"normaal","rbPittig");
   const hint=$("rbPresetHint");
   if(hint)hint.textContent=me?.host
    ?"Jij bent partyleader: presets gelden voor de hele kamer."
    :"👑 Alleen de partyleader kan presets voor de kamer kiezen. "+
     "Geluid en thema hierboven zijn alleen voor jou.";
   presets.querySelectorAll("[data-rb-preset],[data-rb-tempo],[data-rb-pittig]")
    .forEach(b=>{b.disabled=!me?.host});
   zetGeluidChip();zetThemaChips();
   // Avondknoppen volgen de preset-lengte (Kort 3 / Klassiek 5 / Marathon 7)
   document.querySelectorAll("#avondKaart [data-avond]").forEach(b=>{
    const aan=Number(b.dataset.avond)===(d.rb?.avondAantal||5);
    b.classList.toggle("gekozen",aan);
    b.setAttribute("aria-pressed",String(aan));
   });
  }catch(e){}
 };

 // ---------- Spel: onboarding-strip + onthulling + podium ----------
 let onboardSleutel="",onthulSleutel="",podiumSleutel="";
 function telOp(el,doel){
  if(!el)return;
  if(rustig()||doel<=0){el.textContent="+"+doel;return}
  let stap=0;const stappen=16;
  const tik=()=>{
   stap++;
   const f=Math.min(1,stap/stappen);
   el.textContent="+"+Math.round(doel*(1-Math.pow(1-f,3)));
   if(stap<stappen)setTimeout(tik,45);
  };
  tik();
 }
 const bewegingHtml=b=>b>0
  ?`<span class="rb-beweging rb-op">▲ ${b}</span>`
  :b<0?`<span class="rb-beweging rb-neer">▼ ${-b}</span>`
  :`<span class="rb-beweging rb-gelijk">– gelijk</span>`;

 const rbBasisGame=renderGame;
 renderGame=function(g){
  rbBasisGame(g);
  if(!g)return;
  try{
   const box=$("gameContent");
   if(!box)return;
   // Onboarding: voorbeeldstrip in de eerste ronde, 3 seconden,
   // geen regelscherm en de ronde loopt gewoon door.
   if(g.id!=="podium"&&(g.round??0)===0&&!g.revealed&&VOORBEELD[g.id]){
    const sleutel=g.id+":"+(g.startedAt||"");
    if(sleutel!==onboardSleutel){
     onboardSleutel=sleutel;
     const v=VOORBEELD[g.id];
     const strip=document.createElement("div");
     strip.id="rbOnboard";strip.setAttribute("aria-live","polite");
     strip.innerHTML=`<b>${v[0]} ${esc(v[1])}:</b> ${esc(v[2])}`+
      `<br>💡 ${esc(v[3])}`;
     box.prepend(strip);
     setTimeout(()=>strip.remove(),rustig()?5000:3500);
    }
   }
   // Onthullingschoreografie
   if(g.revealed&&g.rbOnthulling){
    const sleutel=g.id+":"+(g.round??0)+":"+(g.startedAt||"");
    if(sleutel!==onthulSleutel&&!box.querySelector?.("#rbOnthul")){
     onthulSleutel=sleutel;
     const bouw=()=>{
      if(box.querySelector?.("#rbOnthul"))return;
      const o=g.rbOnthulling;
      const mijn=o.keuzes.find(k=>k.id===playerId);
      const paneel=document.createElement("section");
      paneel.id="rbOnthul";
      paneel.setAttribute("aria-label","Uitslag: wie koos wat");
      paneel.innerHTML=`
       <div class="rb-persoonlijk">${mijn
        ?(mijn.correct?"✅ Goed gedaan!":"🏁 Jouw ronde")+": "+
         esc(mijn.keuze)+" · <span class='rb-mijn-pts'>+0</span>"+
         " · plek "+mijn.naar+" "+bewegingHtml(mijn.beweging)
        :"🏁 Uitslag van deze ronde"}</div>
       <div class="rb-top5">${(o.top5||[]).map((t,i)=>
        `<span class="rb-top-chip${t.id===playerId?" rb-ik":""}">`+
        `${["🥇","🥈","🥉","4.","5."][i]||""} ${esc(t.naam)} · ${t.score} `+
        `${bewegingHtml(t.beweging)}</span>`).join("")}</div>
       <div class="rb-keuzes">${o.keuzes.map((k,i)=>`
        <div class="rb-keuze-rij" style="animation-delay:${i*90}ms">
         <span>${k.correct?"✅":"❌"}</span>
         <span class="rb-wie">${esc(k.naam)}${k.id===playerId?" (jij)":""}</span>
         <span class="rb-wat">${esc(k.keuze)}</span>
         <span class="rb-pts" data-rb-pts="${k.punten}">+0</span>
         ${bewegingHtml(k.beweging)}
        </div>`).join("")}</div>`;
      box.appendChild(paneel);
      paneel.querySelectorAll("[data-rb-pts]").forEach(el=>
       telOp(el,Number(el.dataset.rbPts)||0));
      if(mijn)telOp(paneel.querySelector(".rb-mijn-pts"),mijn.punten);
     };
     if(rustig())bouw();
     else{
      // Spanningspauze: tromgeroffel-moment vóór de uitslag
      let pauze=$("rbPauze");
      if(!pauze){
       pauze=document.createElement("div");pauze.id="rbPauze";
       pauze.setAttribute("aria-live","polite");
       document.body.appendChild(pauze);
      }
      pauze.textContent="🥁 …en de uitslag is…";
      pauze.classList.add("rb-aan");
      piep(392);piep(392,.18);piep(392,.36);
      setTimeout(()=>{pauze.classList.remove("rb-aan");bouw()},900);
     }
    }
   }
   // Podium-superlatieven
   if(g.id==="podium"&&(g.rbSuperlatieven||[]).length){
    const sleutel="podium:"+JSON.stringify(g.rbSuperlatieven);
    if(sleutel!==podiumSleutel&&!box.querySelector?.("#rbSuper")){
     podiumSleutel=sleutel;
     const blok=document.createElement("section");
     blok.id="rbSuper";
     blok.setAttribute("aria-label","Superlatieven van de avond");
     blok.innerHTML=`<h3>🏅 Superlatieven van de avond</h3>`+
      g.rbSuperlatieven.map(s=>`<div class="rb-super-rij">
       <span>${esc(s.icoon)}</span>
       <span class="rb-super-titel">${esc(s.titel)}:</span>
       <span class="rb-super-wie">${esc(s.naam)}</span>
       <span class="rb-super-detail">${esc(s.detail)}</span>
      </div>`).join("");
     const pane=box.querySelector?.(".es-pod-pane.es-aan")||box;
     pane.appendChild(blok);
    }
   }
  }catch(e){}
 };
}
const RONDE_B_JS="("+rondeBClient.toString()+")();";
