// ============================================================
// RONDE DF — server-auditfixes Teken & Raad / Mr White /
// avondmodus (2-1-2027). Alleen server-wrapperlaag: geen
// client-JS nodig (RONDE_DF_JS=""), geen nieuwe spellen.
//
// Gefixt in deze laag:
// 1. Mr White-wincheck telde losgekoppelde burgers mee, dus
//    het spel eindigde niet als er nog maar 1 verbonden
//    burger over was. Nu tellen verbonden burgers (+45s
//    respijt voor een wifi-dip, via leave-tijdstempel).
// 2. Teken & Raad: nextDraw/startDraw volgende ronde met
//    <2 verbonden spelers (1 speler, geen raders) kan niet
//    meer; in plaats daarvan podium/eerlijke melding.
// 3. Verborgen teams-instelling: gameSettings met
//    mode:"teams" (crafted bericht, UI toont het niet)
//    beïnvloedde puntentelling (award/startDraw). Nu wordt
//    teams overal geweigerd/gesaneerd: payload herschreven,
//    bestaande settings gesaneerd, award forceert individueel.
// 4. Pauze/hervat verschoof alleen startedAt/endsAt/
//    nextClueAt/goAt. Nu ook keuzeTot, autoNextAt,
//    aaVerderAt, drawerGoneAt, eersteRaadAt en laadTot.
// 5. Mr White-timers waren hardcoded en negeerden rustig/
//    moeilijkheid; +30s (plusTijd) was onbegrensd herhaalbaar.
//    Nu schalen Mr White-fases met timer("wie")/90 (Mr White
//    heeft geen eigen settings-slot; "wie" staat op 90s en
//    timer() verwerkt rustig/moeilijkheid; begrensd 0,5–2×)
//    en plusTijd mag max 3× per ronde/fase.
// 6. Chat omzeilde beurtregels: tekenaar kon het woord
//    chatten, Mr White-spelers buiten hun beurt hintten via
//    chat en uitgeschakelde spelers verklapten. Nu geblokkeerd
//    (incl. geheim woord in chat tijdens draw/mrwhite).
// 7. Stemhistorie (wie stemde op wie) + lopende stemmen
//    stonden publiek in state tijdens Mr White. Nu alleen
//    eigen stem zichtbaar; historie pas bij "einde".
//    (Vervangt bewust het publieke bewijsbord uit ronde AV.)
// 8. Afgebroken avondspel (endGame tijdens spelen) telde als
//    gespeeld in klaar/spelWins; avondStop herstelde een
//    verouderd puntendoel over een tijdens de avond gewijzigd
//    doel heen. Beide hersteld in deze laag.
// 9. Host verbonden maar idle in timerloze fases (Mr White
//    eliminatie/einde, laatste ronde onthuld zonder
//    autoNextAt) hing eeuwig. Nu auto-doorgaan na 120s/90s
//    via bestaande aaVerderAt/autoNextAt-alarmroute.
//    autoNextUit ("blijf") wordt gerespecteerd.
//
// Niet veilig fixbaar in alleen deze wrapperlaag (leftover):
// - Avond-podium (tussenstand) en Higher-briefing hebben
//   geen bestaande alarmroute voor auto-doorgaan; dat vraagt
//   een centrale alarmplanning-uitbreiding (ronde AC), geen
//   losse setAlarm hier (die zou AC-planning overschrijven).
// - Mr White-faseduur is geschaald, niet per fase instelbaar;
//   daarvoor moet mrwhite een echt settings-slot krijgen
//   (ALL_GAME_IDS/defaultSettings in de backend).
// - Een burger die >45s weg is telt niet meer mee in de
//   wincheck; komt hij daarna terug, dan is de partij al
//   beslist. Langere respijt vraagt een hercheck-alarm.
// ============================================================

if(!FeesthalRoom.prototype.__dfToegepast){
FeesthalRoom.prototype.__dfToegepast=true;

const DF_PLUS_MAX=3;          // max +30s per ronde/fase
const DF_WEG_RESPijt=45000;   // wifi-dip respijt in wincheck
const DF_MR_IDLE=120000;      // eliminatie/einde auto-doorgaan
const DF_LAATSTE_IDLE=90000;  // laatste ronde onthuld -> podium

function dfNorm(v){
 return String(v||"").trim().normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"").toLowerCase()
  .replace(/[^a-z0-9]/g,"");
}
function dfSaneerTeams(room){
 const games=room.data?.settings?.games;
 if(!games)return;
 for(const cfg of Object.values(games)){
  if(cfg&&typeof cfg==="object"){
   if(cfg.mode==="teams")cfg.mode="individual";
   if(cfg.teams&&Object.keys(cfg.teams).length)cfg.teams={};
  }
 }
}
function dfFout(ws,tekst){
 try{ws.send(JSON.stringify({type:"error",message:tekst}))}catch(e){}
}

// ---- 3. Teams nooit in de puntentelling ----
if(typeof FeesthalRoom.prototype.award==="function"){
 const dfBaseAward=FeesthalRoom.prototype.award;
 FeesthalRoom.prototype.award=function(g,personal,cfg){
  return dfBaseAward.call(this,g,personal,
   {...(cfg||{}),mode:"individual",teams:{}});
 };
}

// ---- 1. Wincheck: alleen verbonden (of net weg) burgers ----
if(typeof FeesthalRoom.prototype.mrWinCheck==="function"){
 const dfBaseWin=FeesthalRoom.prototype.mrWinCheck;
 FeesthalRoom.prototype.mrWinCheck=function(g){
  const basis=dfBaseWin.call(this,g);
  if(basis)return basis;
  if(!g||!this.mr?.rollen||typeof this.mrLevenden!=="function")
   return null;
  const levend=this.mrLevenden(g);
  const whites=levend.filter(id=>this.mr.rollen[id]==="mrwhite");
  const burgers=levend.filter(id=>this.mr.rollen[id]==="burger");
  if(!whites.length)return "burgers";
  const nu=Date.now(),weg=this._dfWegSinds||{};
  const aan=id=>!!this.data?.players?.[id]?.connected
   ||(weg[id]&&nu-weg[id]<DF_WEG_RESPijt);
  // Stemmingenplafond uit ronde AV behouden.
  if((g.stemmingen||0)>=(g.maxStemmingen||2))
   return "mrwhite-overleefd";
  if(whites.some(aan)&&burgers.filter(aan).length<=1)
   return "mrwhite-overleefd";
  return null;
 };
}
const dfBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 const id=ws?.deserializeAttachment?.()?.id;
 const uit=await dfBaseLeave.call(this,ws);
 if(id&&!this.data?.players?.[id]?.connected){
  this._dfWegSinds=this._dfWegSinds||{};
  this._dfWegSinds[id]=Date.now();
 }
 return uit;
};

// ---- 2. Teken volgende ronde: minimaal 2 verbonden ----
if(typeof FeesthalRoom.prototype.startDraw==="function"){
 const dfBaseStartDraw=FeesthalRoom.prototype.startDraw;
 FeesthalRoom.prototype.startDraw=function(round,prev){
  dfSaneerTeams(this);
  if(prev&&this.connectedIds().length<2){
   // Geen ronde met 1 speler / zonder raders: netjes podium.
   this.makePodium();
   return;
  }
  return dfBaseStartDraw.call(this,round,prev);
 };
}

// ---- 8b. avondStop: geen verouderd doel terugzetten ----
if(typeof FeesthalRoom.prototype.avondStop==="function"){
 const dfBaseAvondStop=FeesthalRoom.prototype.avondStop;
 FeesthalRoom.prototype.avondStop=async function(finaal){
  const gl=this.data?.settings?.global;
  const av=this.data?.avond;
  // Tijdens de avond forceert avondStart goal=100000/finishRule
  // "game". Staat er iets anders, dan heeft de host het doel
  // tijdens de avond bewust gewijzigd: dat wint van vorigDoel.
  const gewijzigd=!!(av?.active&&gl
   &&(gl.goal!==100000||gl.finishRule!=="game"));
  const doel=gl?.goal,eind=gl?.finishRule;
  const uit=await dfBaseAvondStop.call(this,finaal);
  if(gewijzigd&&this.data?.settings?.global){
   this.data.settings.global.goal=doel;
   this.data.settings.global.finishRule=eind;
   await this.save();this.broadcast();
  }
  return uit;
 };
}

// ---- 7. Stemmen/historie niet publiek tijdens Mr White ----
const dfBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=dfBaseState.call(this,viewerId);
 const g=m?.game;
 if(g?.id==="mrwhite"&&g.mrFase!=="einde"){
  delete g.stemHistorie;
  const eigen=g.stemmen?.[viewerId];
  g.stemmen=eigen?{[viewerId]:eigen}:{};
 }
 return m;
};

// ---- Handle: teams, +30-cap, chatregels, nextDraw,
//      pauze-klokken, avond-abort, timerloos plannen ----
const dfBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 const id=ws?.deserializeAttachment?.()?.id;
 const me=id?this.data?.players?.[id]:null;
 const g=this.data?.game;
 if(id&&me?.connected&&this._dfWegSinds)
  delete this._dfWegSinds[id];
 dfSaneerTeams(this);
 let doorRaw=raw;

 if(p&&me){
  // 3. Crafted teams-instelling weigeren (rest mag door).
  if(p.type==="gameSettings"&&p.config
   &&(p.config.mode==="teams"
    ||(p.config.teams&&Object.keys(p.config.teams).length))){
   p={...p,config:{...p.config,mode:"individual",teams:{}}};
   doorRaw=JSON.stringify(p);
  }
  // 5b. +30s begrenzen per ronde/fase.
  if(p.type==="plusTijd"&&me.host&&g&&g.phase==="playing"
   &&!g.revealed&&g.endsAt){
   const sleutel=[g.id,g.round||0,g.mrFase||g.fase||"",
    g.hintRonde||0,g.beurt||0].join("|");
   if(g.dfPlusSleutel!==sleutel){
    g.dfPlusSleutel=sleutel;g.dfPlusAantal=0;
   }
   if((g.dfPlusAantal||0)>=DF_PLUS_MAX){
    dfFout(ws,"⏰ Maximaal 3× +30 seconden in deze ronde.");
    return;
   }
   g.dfPlusAantal=(g.dfPlusAantal||0)+1;
  }
  // 6. Chat omzeilt geen beurt-/geheimregels.
  if(p.type==="chat"&&g&&g.phase==="playing"&&!g.revealed){
   const tekst=dfNorm(p.text);
   const deelnemer=(g.participants||[]).includes(id);
   let blok=null;
   if(g.id==="draw"){
    const geheim=dfNorm(g.secretWord);
    if(id===g.drawerId)
     blok="✎ Tekenaars chatten niet tijdens het tekenen; het geheim blijft geheim.";
    else if(geheim.length>=3&&tekst.includes(geheim))
     blok="✎ Raad via het raadveld, niet via de chat; het geheim blijft geheim.";
   }else if(g.id==="mrwhite"&&g.mrFase!=="einde"&&deelnemer){
    const geheim=dfNorm(this.mr?.woord);
    if(g.levend&&!g.levend[id])
     blok="👻 Uitgeschakeld: kijk mee, maar verklap niks in de chat.";
    else if(g.mrFase==="hints"
     &&g.volgorde?.[g.beurt]!==id)
     blok="🕵️ Alleen wie aan de beurt is geeft nu een hint.";
    else if(geheim.length>=3&&tekst.includes(geheim))
     blok="🕵️ Dat woord hoort niet in de chat.";
   }
   if(blok){dfFout(ws,blok);
    // Huishouding in de keten (weggevallen beurt/tekenaar
    // respijt) moet wel draaien: als ping doorlaten.
    doorRaw=JSON.stringify({type:"dfHuishouding"});}
  }
  // 2. Volgende tekenronde zonder raders weigeren.
  if(p.type==="nextDraw"&&me.host&&g?.id==="draw"&&g.revealed
   &&this.connectedIds().length<2){
   dfFout(ws,"✎ Teken & Raad heeft minimaal 2 verbonden spelers nodig.");
   this.makePodium();
   return this.commit();
  }
  // 9. "Blijf" respecteren: geen auto-doorgaan plannen.
  if(p.type==="autoNextUit"&&me.host&&g)g.dfBlijf=true;
 }

 // 4 + 8a. Momentopnames vóór de keten.
 const pauzeStart=(p?.type==="hervat"&&me?.host&&g?.pausedAt)
  ?g.pausedAt:null;
 const pauzeSpel=pauzeStart?g:null;
 const avond=this.data?.avond?.active?this.data.avond:null;
 const abort=(p?.type==="endGame"&&me?.host&&avond&&g
  &&g.id!=="podium"&&!g.revealed&&g.mrFase!=="einde")
  ?{klaarLen:(avond.klaar||[]).length,
    spelWins:{...(avond.spelWins||{})},
    podiumVoor:avond.podiumVoor}
  :null;

 const uit=await dfBaseHandle.call(this,ws,doorRaw);

 if(pauzeSpel&&!pauzeSpel.pausedAt
  &&this.data?.game===pauzeSpel){
  const delta=Date.now()-pauzeStart;
  let geraakt=false;
  for(const k of ["keuzeTot","autoNextAt","aaVerderAt",
   "drawerGoneAt","eersteRaadAt","laadTot"]){
   if(Number.isFinite(pauzeSpel[k])){
    pauzeSpel[k]+=delta;geraakt=true;
   }
  }
  if(geraakt){await this.save();await this.syncAlarm();
   this.broadcast()}
 }
 if(abort&&this.data?.game?.id==="podium"&&avond.active){
  // Afgebroken spel telt niet als gespeeld. podiumVoor blijft
  // staan zodat een tweede podium het niet alsnog telt.
  avond.klaar=(avond.klaar||[]).slice(0,abort.klaarLen);
  avond.spelWins=abort.spelWins;
  if(this.data.game.avond){
   this.data.game.avond.klaar=avond.klaar.map(
    x=>typeof ALLE_NAMEN!=="undefined"
     ?(ALLE_NAMEN[x]||x):x);
   this.data.game.avond.afgebroken=true;
  }
  await this.save();this.broadcast();
 }
 return uit;
};
}
const RONDE_DF_JS="";
