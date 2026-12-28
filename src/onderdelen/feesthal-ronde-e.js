// ============================================================
// FEESTHAL ronde E: Duel aan tafel + bugfixes in eerdere lagen.
// Laatste laag vóór het eindblok (na ronde-d), script
// /ronde-e.js, scriptversie y.
//
// Nieuw spel Duel aan tafel (eigen uitvoering van het
// duel+jury-principe uit het onderzoek: twee spelers tegen
// elkaar, de rest van de tafel is jury):
// - Minimaal 3 spelers (2 duelisten + jury), maximaal 12.
// - Elke ronde een nieuw duelpaar (wachtrij, iedereen komt aan
//   de beurt), één absurde opdracht, beide duelisten schrijven
//   tegelijk een antwoord.
// - Daarna stemt de jury anoniem op antwoord A of B (namen pas
//   bij de onthulling). Publiek/laatkomers stemmen als geest
//   mee: halve stem, publiekstotaal per antwoord maximaal 2.
// - Winnaar 600 + 100 per jury-stem, verliezer 200 + 50 per
//   stem, gelijkspel 400 + 75 per stem. Jury met smaak (stemde
//   op de winnaar) krijgt 300, bij gelijkspel 150.
// Bugfixes van deze ronde zitten in de lagen zelf: golf-steal-
// scherm (zat als dode code in de server), dubbele punten bij
// aangepast rondenaantal (meerTotal/g.total), Wereldraadsel-
// hint meteen door als iedereen hem gebruikte, briefing
// overslaan door de host, keten/duel in voorbeeldkaarten+rad.
// ============================================================

// ---------- Registratie van het nieuwe spel ----------
if(!ALL_GAME_IDS.includes("duel"))ALL_GAME_IDS.push("duel");
DEFAULT_TIMERS.duel=45;
ROUNDS.duel=6;
ALLE_NAMEN.duel="Duel aan tafel";
MEER_NAMES.duel="Duel aan tafel";
if(!MEER_IDS.includes("duel"))MEER_IDS.push("duel");
if(!AVOND_POOL.includes("duel"))AVOND_POOL.push("duel");

const RE_DUEL_MIN=3;
const RE_GEEST_GEWICHT=0.5;
const RE_GEEST_CAP=2;
const RE_PROMPTS=[
 "De slechtste smoes om te laat op je werk te komen",
 "Een nieuwe naam voor de snackbar om de hoek",
 "Wat je zegt als je baas je slapend betrapt",
 "De titel van Bruno de beagle zijn autobiografie",
 "Een waarschuwing die op elk biertje zou moeten staan",
 "Het slechtste cadeau voor een bruiloft",
 "Wat de kat echt denkt als hij je aankijkt",
 "Een slogan voor Klazienaveen als vakantiebestemming",
 "De ergste openingszin op een datingsite",
 "Wat je roept als je de loterij wint, maar het is een grap",
 "Een nieuwe regel voor aan tafel tijdens spelletjesavond",
 "Het geheim ingrediënt van oma's soep",
 "Wat de buurman 's nachts in zijn schuur doet",
 "Een excuus om de afwas niet te doen",
 "De naam van een band die alleen in de badkamer optreedt",
 "Wat je tegen een verkeersagent zegt met een mond vol bitterballen",
 "Een uitvinding waar niemand op zit te wachten",
 "Het slechtste advies voor een eerste date",
 "Wat er echt in de gehaktbal van de kantine zit",
 "Een nieuwe feestdag die Nederland nodig heeft",
 "De tekst op het graf van een kapotte paraplu",
 "Wat je hond zou zeggen als hij kon praten",
 "Een verbod dat in elke kroeg zou moeten gelden",
 "Het ergste wat je kunt zeggen tegen je schoonmoeder",
 "Een naam voor een café dat alleen op maandag open is",
 "Wat de maan over de aarde denkt",
 "Een smoes om niet naar de sportschool te gaan",
 "De slechtste plek om je sleutels te verstoppen",
 "Wat je schrijft op een ansichtkaart uit Zwartemeer",
 "Een nieuwe smaak chips die niemand wil",
 "Het geheim van de geheime zender",
 "Wat je zegt als je per ongeluk de verkeerde bruid kust",
 "Een beroep dat nog niet bestaat maar wel moet",
 "De ergste ringtone aller tijden, beschrijf hem",
 "Wat er gebeurt als Bruno de baas van het dorp wordt",
 "Een excuus voor een gat in je broek op een sollicitatie",
 "De titel van een film over jouw leven",
 "Wat je fluistert tegen je plant om hem te laten groeien",
 "Een nieuwe regel in het verkeer, bedacht om 2 uur 's nachts",
 "Het slechtste moment om te niezen",
 "Wat de frituurpan droomt als hij uit staat",
 "Een slogan voor een tandarts die bang is voor tanden",
 "De naam van je eigen geheime zender",
 "Wat je doet met een miljoen, maar je mag het aan niemand vertellen",
];

// ---------- Content erbij waar de banken dun waren ----------
BLUF.push(
["Een groep kraaien noem je een ___ .","moord"],
["De toren van Pisa helt ongeveer ___ graden over.","vier"],
["Een menselijke neus kan ongeveer ___ geuren onderscheiden.","een biljoen"],
["Het kleinste land ter wereld is ___ .","Vaticaanstad"],
["Een octopus heeft ___ armen.","acht"],
["De eerste frietjes werden verkocht in ___ .","België"]
);
WAARSCHIJNLIJK.push(
"Wie zou als eerste zijn telefoon in de sloot laten vallen?",
"Wie wint een wedstrijd bitterballen eten?",
"Wie zou per ongeluk in slaap vallen tijdens zijn eigen verjaardag?",
"Wie kan het langst een geheim bewaren over een verrassingsfeest?",
"Wie zou Bruno als eerste een extra snack geven?",
"Wie verdwaalt zelfs met navigatie aan?"
);
GOLF.push(
["Zacht","Hard"],["Goedkoop","Duur"],["Saai","Spannend"],
["Klein","Groot"],["Langzaam","Snel"],["Nat","Droog"]
);
ZEG.push(
"Iets in de koelkast","Een geluid in de nacht","Iets wat je verliest",
"Een plek om te verstoppen","Iets met wielen","Een woord dat rijmt op bier"
);
EMOJI.push(
["🐶📻🎶","Bruno bij de geheime zender","Hond luistert radio","Beagle zingt mee","Radio in de tuin"],
["🍺🪑🎲","Biertje aan de spelletjestafel","Kroegavond","Dobbelspel","Stoelendans"],
["🌧️🚲☂️","Fietsen in de regen met paraplu","Stormachtige rit","Nat worden","Paraplu kopen"],
["🎂🎉🐾","Verjaardag van de hond","Taart eten","Pootafdruk","Feestje bouwen"]
);
SPREUK.push(
["Beter een goede buur dan","een verre vriend"],
["Wie het laatst lacht,","lacht het best"],
["Een ezel stoot zich in het gemeen","geen tweemaal aan dezelfde steen"],
["Als de kat van huis is,","dansen de muizen op tafel"],
["Oost west,","thuis best"],
["Wie wind zaait,","zal storm oogsten"]
);
WIE.push(
["🦔","Egel","Dier"],["🦩","Flamingo","Dier"],["🍄","Paddenstoel","Eten"],
["🚁","Helikopterpiloot","Beroep"],["🧲","Magneet","Voorwerp"],["🏰","Kasteel","Plek"]
);

// ---------- Server: duel-state ----------
function reRestore(room){
 if(room._reRestored||!room.data)return;
 room._reRestored=true;
 const s=room.data.secret||{};
 if(room.duel===undefined)room.duel=s.duel||null;
}
const reBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 await reBaseSave.call(this);
 if(this.data&&this._reRestored){
  this.data.secret={...(this.data.secret||{}),duel:this.duel||null};
  await this.ctx.storage.put("data",this.data);
 }
};

// Paar kiezen uit de wachtrij: iedereen duelleert om de beurt,
// laatkomers sluiten achteraan aan, vertrekkers vallen eruit.
function reKiesPaar(room,ids){
 const d=room.duel;
 d.wachtrij=(d.wachtrij||[]).filter(pid=>ids.includes(pid));
 for(const pid of ids)if(!d.wachtrij.includes(pid))d.wachtrij.push(pid);
 if(d.wachtrij.length<2)d.wachtrij=shuffle(ids);
 const a=d.wachtrij.shift();
 if(!d.wachtrij.length)
  d.wachtrij=shuffle(ids.filter(pid=>pid!==a));
 const b=d.wachtrij.shift();
 return[a,b];
}
function reTelling(room){
 const g=room.data.game,d=room.duel;
 const gewicht={},geest={},stemmers={};
 for(const pid of g.duelisten){gewicht[pid]=0;geest[pid]=0;stemmers[pid]=[]}
 for(const[pid,idx]of Object.entries(d?.stemmen||{})){
  const doel=d.volgorde[idx];
  if(!doel||gewicht[doel]===undefined)continue;
  const naam=room.data.players[pid]?.name||"Speler";
  if(g.participants.includes(pid)&&!room.data.players[pid]?.publiek){
   gewicht[doel]+=1;stemmers[doel].push(naam);
  }else{
   geest[doel]+=1;
   stemmers[doel].push("👻 "+naam);
  }
 }
 for(const pid of g.duelisten)
  gewicht[pid]+=Math.min(RE_GEEST_CAP,geest[pid]*RE_GEEST_GEWICHT);
 return{gewicht,geest,stemmers};
}
Object.assign(FeesthalRoom.prototype,{
 reDuelStart(round){
  const ids=this.connectedIds();
  if(ids.length<RE_DUEL_MIN)return false;
  if(!this.duel)this.duel={wachtrij:[],gebruiktePrompts:[]};
  const gebruikt=new Set(this.duel.gebruiktePrompts||[]);
  let vers=RE_PROMPTS.filter(p=>!gebruikt.has(p));
  if(!vers.length){gebruikt.clear();vers=RE_PROMPTS.slice()}
  const prompt=vers[Math.floor(Math.random()*vers.length)];
  gebruikt.add(prompt);
  const paar=reKiesPaar(this,ids);
  this.duel={...this.duel,gebruiktePrompts:[...gebruikt],
   antwoorden:{},stemmen:{},volgorde:shuffle(paar)};
  const startedAt=Date.now();
  this.data.game={id:"duel",phase:"playing",round:round||0,
   total:this.roundsFor("duel"),participants:ids,guesses:{},results:{},
   revealed:false,fase:"schrijf",prompt,duelisten:paar,
   startedAt,endsAt:startedAt+this.timer("duel")*1000};
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  this.meerSay(`⚔️ Duel: ${naam(paar[0])} tegen ${naam(paar[1])}! De rest is jury.`);
  return true;
 },
 reDuelVolgende(){
  const g=this.data.game;
  if(this.goalDone()||g.round+1>=this.roundsFor("duel")
     ||this.connectedIds().length<RE_DUEL_MIN){
   if(this.connectedIds().length<RE_DUEL_MIN&&g.round+1<this.roundsFor("duel"))
    this.meerSay("⚔️ Te weinig spelers aan tafel voor een nieuw duel: naar het podium!");
   this.makePodium();
  }else this.reDuelStart(g.round+1);
 },
});

// Fase-overgang + scoring via extraReveal, net als keten: zo
// loopt de bestaande onthullingsketen mee (dubbele punten,
// combo, score-uitleg, auto-doorgaan, verborgen stand).
const reBaseExtraReveal=FeesthalRoom.prototype.extraReveal;
FeesthalRoom.prototype.extraReveal=function(){
 const g=this.data.game;
 if(!g||g.id!=="duel")return reBaseExtraReveal.call(this);
 const d=this.duel||(this.duel={antwoorden:{},stemmen:{},volgorde:g.duelisten});
 if(g.fase==="schrijf"){
  for(const pid of g.duelisten)
   if(!d.antwoorden[pid])
    d.antwoorden[pid]="(geen antwoord — te druk met het biertje 🍺)";
  g.fase="stem";g.guesses={};
  g.startedAt=Date.now();
  g.endsAt=g.startedAt+Math.max(20,Math.round(this.timer("duel")*0.75))*1000;
  this.meerSay("⚖️ De jury mag stemmen: antwoord A of B?");
  return;
 }
 g.revealed=true;
 const{gewicht,geest,stemmers}=reTelling(this);
 const[a,b]=g.duelisten;
 const winnaar=gewicht[a]===gewicht[b]?null:(gewicht[a]>gewicht[b]?a:b);
 const naam=pid=>this.data.players[pid]?.name||"Speler";
 g.uitslag={winnaar,
  kanten:d.volgorde.map(pid=>({pid,naam:naam(pid),
   antwoord:d.antwoorden[pid]||"",gewicht:Math.round(gewicht[pid]*2)/2,
   geest:geest[pid],stemmers:stemmers[pid]}))};
 const personal={};
 g.results={};
 for(const pid of g.participants){
  let pts,correct,rol;
  if(g.duelisten.includes(pid)){
   rol="duelist";
   if(winnaar===pid){pts=600+Math.round(100*gewicht[pid]);correct=true}
   else if(winnaar===null){pts=400+Math.round(75*gewicht[pid]);correct=true}
   else{pts=200+Math.round(50*gewicht[pid]);correct=false}
   g.results[pid]={points:pts,correct,rol,
    antwoord:d.antwoorden[pid]||"",
    stemmen:Math.round(gewicht[pid]*2)/2,
    keuze:winnaar===pid?"won het duel 🏆":winnaar===null?"gelijkspel 🤝":"verloor het duel"};
  }else{
   rol="jury";
   const idx=d.stemmen[pid];
   const gekozen=idx!=null?d.volgorde[idx]:null;
   correct=winnaar!==null&&gekozen===winnaar;
   pts=winnaar===null?(gekozen?150:0):(correct?300:0);
   g.results[pid]={points:pts,correct,rol,
    keuze:gekozen?"stemde op "+naam(gekozen):"stemde niet"};
  }
  personal[pid]=pts;
 }
 // Duel is per definitie individueel; teams-modus negeren.
 this.award(g,personal,{});
};

// Iedereen klaar met deze fase? Dan meteen door.
const reBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data?.game;
 if(g?.id==="duel"&&g.phase==="playing"&&!g.revealed&&!g.pausedAt){
  const pool=g.fase==="schrijf"?g.duelisten
   :g.participants.filter(pid=>!g.duelisten.includes(pid));
  const live=pool.filter(pid=>this.data.players[pid]?.connected);
  if(live.length&&live.every(pid=>g.guesses[pid]))
   await this.revealCurrent();
  return;
 }
 return reBaseAuto.call(this);
};

// Volgende ronde (auto-doorgaan + host-skip na onthulling).
const reBaseVbNext=FeesthalRoom.prototype.vbNext;
FeesthalRoom.prototype.vbNext=function(){
 const g=this.data.game;
 if(g?.id==="duel"&&g.revealed){this.reDuelVolgende();return true}
 return reBaseVbNext.call(this);
};

// Podium-stemming: duel starten als het wint.
const reBaseMeerStart=FeesthalRoom.prototype.meerStart;
FeesthalRoom.prototype.meerStart=async function(forceerPick){
 const t=this.meerTally(),vals=Object.values(t);
 const best=vals.length?Math.max(...vals):0;
 const top=best?Object.keys(t).filter(k=>t[k]===best):[this.meerLast||"quiz"];
 const pick=forceerPick&&MEER_IDS.includes(forceerPick)
  ?forceerPick:top[Math.floor(Math.random()*top.length)];
 if(pick!=="duel")return reBaseMeerStart.call(this,pick);
 if(this.connectedIds().length<RE_DUEL_MIN){
  this.meerSay(`⚔️ Duel aan tafel heeft minimaal ${RE_DUEL_MIN} spelers nodig (2 duelisten + jury). Kies een ander spel!`);
  return;
 }
 this.freshStartIfNeeded();
 this.data.gameStarted=true;
 this.reDuelStart(0);
 this.votes={};
 this.meerSay("Volgend spel: "+MEER_NAMES.duel);
};
// Avondmodus: duel mag meedoen, maar niet met te weinig spelers.
const reBaseAvondSpeel=FeesthalRoom.prototype.avondSpeel;
FeesthalRoom.prototype.avondSpeel=async function(){
 const av=this.data.avond;
 if(av?.active&&av.queue[av.index]==="duel"){
  if(this.connectedIds().length<RE_DUEL_MIN){
   av.queue[av.index]="zeg";
   this.meerSay("⚔️ Te weinig spelers voor Duel aan tafel: we spelen Zeg hetzelfde.");
  }else{
   av.startScores={};
   for(const pid of Object.keys(this.data.players))
    av.startScores[pid]=this.data.players[pid].score||0;
   this.reDuelStart(0);
   return;
  }
 }
 return reBaseAvondSpeel.call(this);
};

// Album-moment: het winnende duel-antwoord.
const reBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 await reBaseReveal.call(this);
 if(!g||g.id!=="duel"||!g.revealed||g.reAlbumGeteld)return;
 g.reAlbumGeteld=true;
 try{
  const win=g.uitslag?.kanten?.find(k=>k.pid===g.uitslag.winnaar)
   ||g.uitslag?.kanten?.[0];
  if(win){
   const rc=rcData(this);
   rc.album.push({id:"duel:"+g.round+":"+(g.startedAt||""),spel:"duel",
    icoon:"⚔️",titel:g.uitslag.winnaar?"Winnend duel-antwoord":"Duel eindigde gelijk",
    wie:win.naam,tekst:"“"+win.antwoord+"”",
    detail:"Opdracht: "+g.prompt+" · "+win.gewicht+" jury-stemmen"});
   if(rc.album.length>30)rc.album=rc.album.slice(-30);
  }
 }catch(e){}
};

// ---------- Berichten ----------
const reBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 reRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const att=ws.deserializeAttachment?.()||{};
 if(att.tv)return reBaseHandle.call(this,ws,raw);
 const id=att.id,me=id?this.data?.players?.[id]:null;
 if(!p||!me)return reBaseHandle.call(this,ws,raw);
 const g=this.data.game;
 const fout=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};

 if(p.type==="startGame"&&p.gameId==="duel"){
  if(me.publiek){fout("👻 Publiek kan geen spel starten.");return}
  if(!me.host)return;
  if(g&&g.id!=="podium"){fout("Er loopt al een spel. Beëindig het eerst.");return}
  if(this.data.avond?.active&&g?.id==="podium"){
   fout("De avondmodus loopt: gebruik de knop voor het volgende spel.");return;
  }
  if(this.connectedIds().length<RE_DUEL_MIN){
   fout(`⚔️ Duel aan tafel heeft minimaal ${RE_DUEL_MIN} spelers aan tafel nodig (2 duelisten + jury, nu ${this.connectedIds().length}). Publiek telt niet mee als duelist!`);
   return;
  }
  this.freshStartIfNeeded();
  this.data.gameStarted=true;
  this.reDuelStart(0);
  return this.commit();
 }
 if(g?.id==="duel"&&g.phase==="playing"&&!g.revealed
    &&["duelAntwoord","duelStem","duelReveal"].includes(p.type)){
  if(g.pausedAt){fout("Even pauze 🍺 De partyleider hervat het spel zo weer.");return}
  if(p.type==="duelReveal"){
   if(!me.host)return;
   if(g.fase==="schrijf")await this.extraReveal(g);
   else if(g.fase==="stem")await this.extraReveal(g,true);
   return this.commit();
  }
  if(p.type==="duelAntwoord"&&g.fase==="schrijf"){
   if(!g.duelisten.includes(id)||g.guesses[id])return;
   const tekst=String(p.value??"").replace(/[\u0000-\u001f]/g,"")
    .trim().slice(0,90);
   if(tekst.length<2){fout("✍️ Schrijf een antwoord van minstens 2 tekens.");return}
   this.duel.antwoorden[id]=tekst;
   g.guesses[id]=true;
   await this.autoReveal();
   return this.commit();
  }
  if(p.type==="duelStem"&&g.fase==="stem"){
   if(g.duelisten.includes(id)){
    fout("⚔️ Duelisten stemmen niet op hun eigen duel. De jury beslist!");return;
   }
   const idx=Number(p.value);
   if(idx!==0&&idx!==1)return;
   // Jury én geest (publiek/laatkomer) mogen stemmen; dit loopt
   // bewust vóór de publiek-blokkade van ronde D langs.
   this.duel.stemmen[id]=idx;
   if(g.participants.includes(id)&&!me.publiek){
    g.guesses[id]=true;
    await this.autoReveal();
   }
   return this.commit();
  }
  return;
 }
 if(p.type==="duelNext"&&me.host&&g?.id==="duel"&&g.revealed){
  this.reDuelVolgende();
  return this.commit();
 }
 return reBaseHandle.call(this,ws,raw);
};

// ---------- Status: anonieme antwoorden, eigen rol/stem ----------
const reBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=reBaseState.call(this,viewerId);
 if(!this.data)return m;
 reRestore(this);
 const g=m.game,echt=this.data.game;
 if(g&&echt&&echt.id==="duel"){
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  const d=this.duel||{antwoorden:{},stemmen:{},volgorde:echt.duelisten};
  const jury=echt.participants.filter(pid=>!echt.duelisten.includes(pid));
  g.duel={
   duelisten:echt.duelisten.map(pid=>({id:pid,naam:naam(pid)})),
   mijnRol:echt.duelisten.includes(viewerId)?"duelist"
    :echt.participants.includes(viewerId)?"jury":"geest",
   mijnAntwoord:d.antwoorden[viewerId]||null,
   // Anoniem A/B tijdens het stemmen; namen pas in de uitslag.
   antwoorden:echt.fase==="stem"&&!echt.revealed
    ?d.volgorde.map(pid=>({tekst:d.antwoorden[pid]||""})):null,
   mijnStem:d.stemmen[viewerId]??null,
   stemmenAantal:Object.keys(d.stemmen).length,
   juryKlaar:jury.filter(pid=>echt.guesses[pid]).length,
   juryAantal:jury.length,
   duelistenKlaar:echt.duelisten.filter(pid=>echt.guesses[pid]).length,
  };
  if(!echt.revealed)delete g.uitslag;
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-e.js ----------
function rondeEClient(){
 const esc=s=>escapeHtml(String(s??""));
 const st=document.createElement("style");
 st.textContent=`
 .re-tegelbeeld{width:100%;border-radius:12px;overflow:hidden;line-height:0}
 .re-tegelbeeld svg{width:100%;height:auto;display:block}
 #reDuel{display:flex;flex-direction:column;gap:8px;min-height:0}
 html body[data-ingame] #reDuel{flex:1 1 auto;overflow:hidden}
 #reDuel>*{flex:none;min-height:0}
 #reDuel .players{flex:0 1 auto;overflow-y:auto;min-height:0}
 .re-vs{display:flex;align-items:center;justify-content:center;gap:10px;
  font-weight:900;font-size:clamp(17px,5vw,23px);text-align:center}
 .re-vs .re-tegen{font-size:26px}
 .re-opdracht{font-size:clamp(19px,5.5vw,26px);font-weight:900;
  text-align:center;line-height:1.25;margin:2px 0}
 .re-antwoorden{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 @media(max-width:420px){.re-antwoorden{grid-template-columns:1fr}}
 .re-antwoord{min-height:96px;font-size:17px;font-weight:800;line-height:1.3;
  display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;
  padding:14px 10px}
 .re-antwoord .re-letter{font-size:12px;letter-spacing:.14em;opacity:.75;
  text-transform:uppercase}
 .re-antwoord.gekozen{outline:3px solid #fff;outline-offset:2px;
  box-shadow:0 0 0 5px #f5d04a;transform:scale(1.02)}
 .re-antwoord.winnaar{border:3px solid #65dfa0!important;
  box-shadow:0 0 22px #46d98a55}
 .re-uitslag-stemmers{font-size:12px;opacity:.85;font-weight:600}
 `;
 document.head.appendChild(st);

 // ---------- Speltegel + instellingen-optie ----------
 try{
  const raster=$("esSpelRaster");
  const kaart=document.querySelector("#panel-games .card");
  if((raster||kaart)&&!$("start_duel")){
   const t=document.createElement("div");
   t.className="game-tile lq-spelkaart";
   t.dataset.game="duel";t.dataset.esCat="bluf";
   t.innerHTML=`<span class="re-tegelbeeld"><svg viewBox="0 0 200 110"
     preserveAspectRatio="xMidYMid slice" role="img" aria-label="Duel aan tafel">
     <rect width="200" height="110" fill="#3b0a2a"/>
     <circle cx="52" cy="46" r="24" fill="#f59e0b"/>
     <circle cx="148" cy="46" r="24" fill="#38bdf8"/>
     <text x="40" y="55" font-size="24">✍️</text>
     <text x="136" y="55" font-size="24">✍️</text>
     <text x="88" y="58" font-size="26">⚔️</text>
     <text x="34" y="96" font-size="17" font-weight="bold" fill="#fde68a">2 schrijven · jury stemt</text>
     </svg></span>
    <div class="lq-speltekst"><h3>Duel aan tafel</h3>
    <p>Twee spelers schrijven een antwoord op dezelfde opdracht, de rest van de tafel is jury!</p>
    <span class="lq-spelmeta" id="reDuelMeta">👥 3–12 spelers · 6 duels · ±8 min</span></div>
    <button id="start_duel" class="hidden">Start</button>`;
   if(raster)raster.appendChild(t);
   else $("gameNotice")?.before(t);
   $("start_duel").onclick=()=>send("startGame",{gameId:"duel"});
   t.addEventListener("click",e=>{
    if(e.target.closest("button"))return;
    const me=state?.players?.find(p=>p.id===playerId);
    if(me?.host)$("start_duel").click();
    else{
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Stem straks op het podium mee over het volgende spel!";
    }
   });
   document.querySelectorAll("#panel-games button").forEach(chip=>{
    chip.addEventListener("click",()=>{
     const label=chip.textContent||"";
     if(/Alles|Bluf|Kennis|Snelheid|Creatief/.test(label))
      t.classList.toggle("es-verborgen",!/Alles|Bluf/.test(label));
    });
   });
  }
  const admin=$("adminGame");
  if(admin&&![...admin.options||[]].some(o=>o.value==="duel"))
   admin.add(new Option("Duel aan tafel","duel"));
 }catch(e){}

 // ---------- Duel-scherm ----------
 let D=null;
 function duelHtml(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const host=!!me?.host;
  const duel=g.duel||{};
  const namen=(duel.duelisten||[]).map(d=>d.naam);
  const kop=`<div class="eyebrow">⚔️ Duel aan tafel · Duel ${g.round+1} / ${g.total}</div>
   <div class="re-vs"><span>${esc(namen[0]||"?")}</span>
   <span class="re-tegen">⚔️</span><span>${esc(namen[1]||"?")}</span></div>
   <p class="re-opdracht">${esc(g.prompt||"")}</p>
   <p class="eyebrow" id="reClock" style="text-align:center"></p>`;
  let body="";
  if(g.revealed&&g.uitslag){
   const win=g.uitslag.kanten.find(k=>k.pid===g.uitslag.winnaar);
   body=`<p class="hint" style="text-align:center;font-size:17px;font-weight:800">${
     win?"🏆 "+esc(win.naam)+" wint het duel!":"🤝 Gelijkspel! De jury kon niet kiezen."}</p>
    <div class="re-antwoorden">${g.uitslag.kanten.map((k,i)=>`
     <div class="choice re-antwoord${g.uitslag.winnaar===k.pid?" winnaar":""}">
      <span class="re-letter">Antwoord ${i===0?"A":"B"} · ${esc(k.naam)}${g.uitslag.winnaar===k.pid?" 🏆":""}</span>
      <span>“${esc(k.antwoord)}”</span>
      <span class="re-uitslag-stemmers">${String(k.gewicht).replace(".",",")} jury-stemmen${
        k.geest?" (waarvan 👻 "+k.geest+")":""}${
        k.stemmers.length?" · "+k.stemmers.map(esc).join(", "):""}</span>
     </div>`).join("")}</div>
    <div class="players">${Object.entries(g.results||{})
      .sort((x,y)=>y[1].points-x[1].points).map(([pid,r])=>{
       const pl=state?.players?.find(x=>x.id===pid);
       return `<div class="player"><span class="player-name">${esc(pl?.name||"Speler")}</span>
        <span class="player-meta">${esc(r.keuze||"")}</span>
        <span class="score">${r.points} ${esc(pointUnit())}</span></div>`;
      }).join("")}</div>`
    +(host?`<div class="actions">
       <button id="reNext">${g.round+1>=g.total?"🏆 Naar het podium":"Volgende duel"}</button>
       <button id="reEnd" class="secondary">Spel beëindigen</button></div>`
      :'<p class="hint" style="text-align:center">Wachten op de partyleader…</p>');
  }else if(g.fase==="schrijf"){
   if(duel.mijnRol==="duelist"&&!g.guesses?.[playerId]){
    body=`<p class="hint" style="text-align:center">Jij duelleert! Schrijf het antwoord waar de jury het hardst om lacht.</p>
     <form id="reForm" class="chatrow">
      <input id="reInput" maxlength="90" autocomplete="off"
       placeholder="Jouw antwoord…" value="${esc(D?.tekst||"")}">
      <button type="submit">Lever in</button></form>`;
   }else if(duel.mijnRol==="duelist"){
    body=`<p class="hint" style="text-align:center;font-size:16px">✓ Ingeleverd: “${esc(duel.mijnAntwoord||"")}”<br>Wachten op je tegenstander…</p>`;
   }else{
    body=`<p class="hint" style="text-align:center">⚖️ Jij bent jury. De duelisten schrijven…<br>
     <span id="reKlaar">${duel.duelistenKlaar||0} van 2 antwoorden binnen</span></p>`;
   }
   if(host)body+=`<button id="reReveal" class="secondary">Door naar het stemmen</button>`;
  }else{ // stem
   const antwoorden=duel.antwoorden||[];
   body=`<div class="re-antwoorden">${antwoorden.map((a,i)=>`
     <button type="button" class="choice re-antwoord${duel.mijnStem===i?" gekozen":""}"
      data-re-stem="${i}" aria-pressed="${duel.mijnStem===i}"
      ${duel.mijnRol==="duelist"?"disabled":""}>
      <span class="re-letter">Antwoord ${i===0?"A":"B"}${duel.mijnStem===i?" · jouw stem ✓":""}</span>
      <span>“${esc(a.tekst)}”</span></button>`).join("")}</div>`
    +(duel.mijnRol==="duelist"
      ?'<p class="hint" style="text-align:center">⚔️ Jij duelleert: de jury beslist. Spannend!</p>'
      :duel.mijnStem!=null
       ?`<p class="hint" style="text-align:center">✓ Gestemd. <span id="reKlaar">Jury: ${duel.juryKlaar||0}/${duel.juryAantal||0} klaar</span></p>`
       :`<p class="hint" style="text-align:center">⚖️ ${duel.mijnRol==="geest"?"Geest-stem: jouw stem telt half mee. ":""}Welk antwoord wint?</p>`)
    +(host?`<button id="reReveal" class="secondary">Onthul nu</button>`:"");
  }
  return kop+body;
 }
 function bindDuel(g){
  $("reInput")?.addEventListener("input",e=>{if(D)D.tekst=e.target.value});
  const form=$("reForm");
  if(form)form.onsubmit=e=>{
   e.preventDefault();
   const v=$("reInput").value.trim();
   if(v.length>=2)send("duelAntwoord",{value:v});
  };
  document.querySelectorAll("[data-re-stem]").forEach(b=>{
   b.onclick=()=>send("duelStem",{value:Number(b.dataset.reStem)});
  });
  $("reReveal")?.addEventListener("click",()=>send("duelReveal"));
  $("reNext")?.addEventListener("click",()=>send("duelNext"));
  $("reEnd")?.addEventListener("click",()=>send("endGame"));
 }
 function toonDuel(g){
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin","panel-look"]
   .forEach(i=>$(i)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  // Sig zonder andermans voortgang: typen verliest nooit focus
  // doordat iemand anders inlevert; tellers werken via de klok bij.
  const sleutel=g.round+":"+g.fase+":"+g.revealed
   +":"+!!g.guesses?.[playerId]+":"+(g.duel?.mijnStem??"");
  if(!D||D.sleutel!==sleutel){
   const bewaard=D&&D.ronde===g.round?D:null;
   D={sleutel,ronde:g.round,tekst:bewaard?.tekst||""};
   const box=$("gameContent");
   if(box){
    box.innerHTML='<div id="reDuel"></div>';
    $("reDuel").innerHTML=duelHtml(g);
    bindDuel(g);
   }
  }
  const klok=$("reClock");
  if(klok&&!g.revealed&&g.endsAt){
   const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
  }
  const klaar=$("reKlaar");
  if(klaar&&g.duel){
   klaar.textContent=g.fase==="schrijf"
    ?(g.duel.duelistenKlaar||0)+" van 2 antwoorden binnen"
    :"Jury: "+(g.duel.juryKlaar||0)+"/"+(g.duel.juryAantal||0)+" klaar";
  }
 }
 function podiumDuelKnop(g){
  const grid=document.querySelector("#meerVote .meer-grid");
  if(!grid||grid.querySelector?.("[data-vote='duel']"))return;
  const aantal=g.votes?.duel;
  const b=document.createElement("button");
  b.type="button";b.dataset.vote="duel";
  b.textContent="⚔️ Duel aan tafel"
   +(aantal?" · "+String(aantal).replace(".",","):"");
  b.onclick=()=>send("vote",{gameId:"duel"});
  grid.appendChild(b);
 }

 // ---------- State/render wrappers ----------
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   $("start_duel")?.classList.toggle("hidden",!me?.host);
   const meta=$("reDuelMeta");
   const spelers=d.rd?.spelersAantal??(d.players||[]).filter(p=>!p.publiek).length;
   if(meta)meta.textContent=spelers>=3
    ?"👥 3–12 spelers · 6 duels · ±8 min"
    :`👥 Nog ${3-spelers} speler(s) nodig (min. 3)`;
  }catch(e){}
 };
 const basisGame=renderGame;
 renderGame=function(g){
  if(g?.id==="duel"){
   toonDuel(g);
   basisGame(g); // statusstrip, host-knoppen, onthulling eromheen
   const box=$("gameContent"),blok=$("reDuel");
   if(box&&blok&&blok.parentElement!==box)box.prepend(blok);
   // Geest-jury mag stemmen, ook als de meekijk-laag invoer uitzet.
   document.querySelectorAll("[data-re-stem]").forEach(b=>{b.disabled=false});
   return;
  }
  D=null;
  basisGame(g);
  try{if(g?.id==="podium")podiumDuelKnop(g)}catch(e){}
 };
 setInterval(()=>{
  const g=state?.game;
  if(g?.id==="duel"&&!g.revealed){
   const klok=$("reClock");
   if(klok&&g.endsAt){
    const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
    klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
   }
  }
 },500);
}
const RONDE_E_JS="("+rondeEClient.toString()+")();";
