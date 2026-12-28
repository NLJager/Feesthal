// ============================================================
// FEESTHAL ronde D: Doorfluistertekening, publiek/geest-stemmen
// en geluidsmix. Laatste laag vóór het eindblok (na ronde-c),
// script /ronde-d.js, scriptversie x.
//
// 1. Nieuw spel Doorfluistertekening (eigen uitvoering van het
//    bekende doorfluister-principe): iedereen start een keten
//    met een absurde zin, tekent de zin van een ander, de
//    volgende schrijft wat hij ziet, enzovoort. Maximaal
//    6 stappen, minimaal 4 spelers, iedereen tegelijk bezig
//    (parallelle ketens, roulatie zodat niemand zijn eigen
//    keten terugziet). Beloning = het album: alle ketens
//    naast elkaar, stem op je favoriet. Tekeningen gebruiken
//    hetzelfde stroke-formaat als Teken & Raad.
// 2. Publiek/jury: de tafel blijft 12 spelers, maar wie
//    daarna binnenkomt (of zelf kiest voor meekijken) wordt
//    publiek: kijkt mee, chat mee en stemt als "geest" mee
//    met begrensd gewicht (halve stem, publiekstotaal per
//    keuze maximaal 2). Geest-stemmen tellen mee bij de
//    podium-stemming, het keten-album en Meest
//    waarschijnlijke…; bij de Blufquiz zijn ze alleen
//    zichtbaar (geen punten te farmen). Laatkomers die nog
//    niet in de ronde zitten stemmen ook als geest mee.
//    Zodra er een stoel vrij is kan publiek speler worden.
// 3. Geluidsmix op het eigen toestel: muziek / effecten /
//    stem apart, lobby-muziek als gegenereerde loop (geen
//    bestanden), presentator-stem optioneel (standaard uit).
// ============================================================

// ---------- Registratie van het nieuwe spel ----------
if(!ALL_GAME_IDS.includes("keten"))ALL_GAME_IDS.push("keten");
DEFAULT_TIMERS.keten=60;
ROUNDS.keten=2;
ALLE_NAMEN.keten="Doorfluistertekening";
MEER_NAMES.keten="Doorfluistertekening";
if(!MEER_IDS.includes("keten"))MEER_IDS.push("keten");
if(!AVOND_POOL.includes("keten"))AVOND_POOL.push("keten");

const RD_KETEN_MIN=4;
const RD_KETEN_MAX_STAPPEN=6;
const RD_PUBLIEK_MAX=24;
const RD_GEEST_GEWICHT=0.5;
const RD_GEEST_CAP=2; // max. totaal geest-gewicht per keuze
const RD_PROMPTS=[
 "Een beagle rijdt op een bakfiets door Klazienaveen",
 "De burgemeester eet bitterballen in een luchtballon",
 "Een pinguïn opent een snackbar op de Noordpool",
 "Oma doet een wheelie op een scootmobiel",
 "Een octopus speelt drums in een fanfare",
 "De maan wordt gestolen door een wasbeer",
 "Een ridder vecht tegen een stofzuiger",
 "Twee eenden trouwen in een kerk van kaas",
 "Een astronaut maait het gras op Mars",
 "De kat van de buren wint de loterij",
 "Een spook doet boodschappen in pyjama",
 "Een krokodil leert balletdansen",
 "De trein naar Zwartemeer wordt getrokken door geiten",
 "Een visser vangt een onderzeeër met een hengel",
 "Sinterklaas surft op een golf van pepernoten",
 "Een robot wordt verliefd op een broodrooster",
 "De tandarts bouwt een kasteel van tanden",
 "Een olifant past in een telefooncel",
 "Een heks bezorgt pizza's op haar bezem",
 "De vuurtoren draagt een zonnebril",
 "Een koe geeft een concert op de accordeon",
 "Een piraat zoekt schat in de koelkast",
 "De kerstman doet aan waterskiën",
 "Een slak wint een race van een raceauto",
 "Een vampier werkt als zonnebrandverkoper",
 "De kapper knipt het haar van een leeuw",
 "Een kikker wordt koning van de sloot",
 "Een boer melkt een wolk boven het weiland",
 "De geheime zender zendt uit vanaf een hooiberg",
 "Een giraffe speelt verstoppertje in de stad",
 "Een bijenkorf wordt verbouwd tot hotel",
 "De postbode bezorgt een brief aan de maan",
 "Een dino doet mee aan een schoonheidswedstrijd",
 "Twee pinguïns bouwen een iglo van ijsjes",
 "Een tovenaar verandert de regen in limonade",
 "Bruno de beagle bewaakt een berg bitterballen",
];

// ---------- Helpers ----------
const rdIsPubliek=(room,pid)=>!!room.data?.players?.[pid]?.publiek;
function rdPubliekIds(room){
 return Object.values(room.data?.players||{})
  .filter(p=>p.connected&&p.publiek).map(p=>p.id);
}
// Publiek telt niet mee als speler: deelnemers, klaar-tellers,
// host-overdracht en "iedereen klaar" kijken alleen naar de tafel.
FeesthalRoom.prototype.connectedIds=function(){
 return Object.values(this.data?.players||{})
  .filter(p=>p.connected&&!p.publiek).map(p=>p.id);
};
function rdRestore(room){
 if(room._rdRestored||!room.data)return;
 room._rdRestored=true;
 const s=room.data.secret||{};
 if(room.keten===undefined)room.keten=s.keten||null;
 if(room.rdGeest===undefined)room.rdGeest=s.rdGeest||null;
}
// Keten/geest-stemmen overleven een Durable-Object-herstart via
// data.secret (zelfde truc als feesthal-fix.js, die de sleutel
// zelf overschrijft; daarom hier ná de basis-save aanvullen en
// nogmaals wegschrijven).
const rdBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 await rdBaseSave.call(this);
 if(this.data&&this._rdRestored){
  this.data.secret={...(this.data.secret||{}),
   keten:this.keten||null,rdGeest:this.rdGeest||null};
  await this.ctx.storage.put("data",this.data);
 }
};

// ---------- Publiek: joinen als de tafel vol is (of op verzoek) ----------
const rdBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 rdRestore(this);
 const u=new URL(req.url);
 if(this.data&&(u.pathname==="/check"||u.pathname==="/ws")){
  const id=(u.searchParams.get("id")||"").slice(0,64);
  const bestaand=id?this.data.players[id]:null;
  const spelersVol=this.connectedIds().length>=12;
  const wilPubliek=u.searchParams.get("publiek")==="1";
  const wordtPubliek=!!(bestaand?.publiek)||wilPubliek||(!bestaand&&spelersVol);
  if(u.pathname==="/check"&&!bestaand&&spelersVol
     &&!this.data.kamerOpSlot&&!(id&&this.data.kicked?.[id])){
   // Tafel vol is geen weigering meer: je komt als publiek binnen.
   return json({ok:true,publiek:true});
  }
  if(u.pathname==="/ws"&&wordtPubliek&&id&&id!==this.data.hostId){
   const name=(u.searchParams.get("name")||"")
    .replace(/[\u0000-\u001f]/g,"").trim().slice(0,18);
   if(!name)return new Response("Naam ontbreekt",{status:400});
   if(!bestaand){
    if(id&&this.data.kicked?.[id])
     return new Response("Uit de kamer gezet",{status:403});
    if(this.data.kamerOpSlot)
     return new Response("🔒 Deze kamer is op slot gezet door de partyleider. Vraag de partyleider om de kamer weer te openen.",{status:403});
    if(rdPubliekIds(this).length>=RD_PUBLIEK_MAX)
     return new Response("Ook het publiek zit vol",{status:409});
   }
   const avatar=/^[a-z]{3,16}$/.test(u.searchParams.get("avatar")||"")
    ?u.searchParams.get("avatar"):"captain";
   const color=/^#[0-9a-fA-F]{6}$/.test(u.searchParams.get("color")||"")
    ?u.searchParams.get("color"):"#e8ad55";
   const pair=new WebSocketPair(),client=pair[0],server=pair[1];
   this.ctx.acceptWebSocket(server);
   server.serializeAttachment({id});
   const old=bestaand||{};
   this.data.players[id]={...old,id,name,avatar,color,connected:true,
    host:false,publiek:true,score:old.score||0};
   await this.save();
   this.broadcast();
   for(const m of this.data.chat||[])
    server.send(JSON.stringify({type:"chat",message:m}));
   if(!bestaand)this.meerSay(`👻 ${name} kijkt mee als publiek en stemt als geest mee.`);
   return new Response(null,{status:101,webSocket:client});
  }
 }
 return rdBaseFetch.call(this,req);
};

// ---------- Doorfluistertekening: starten ----------
function rdKetenOpdracht(room,pid){
 const g=room.data.game,k=room.keten;
 if(!g||g.id!=="keten"||!k)return null;
 const i=g.participants.indexOf(pid);
 if(i<0)return null;
 const n=g.participants.length;
 const c=((i-g.stap)%n+n)%n;
 const keten=k.ketens[c];
 if(!keten)return null;
 if(g.fase==="teken"){
  const tekst=g.stap===0?keten.prompt:keten.stappen[g.stap-1]?.tekst;
  return{type:"teken",tekst:tekst||keten.prompt,stap:g.stap+1,
   stappen:g.stappenTotaal};
 }
 if(g.fase==="zin"){
  const vorige=keten.stappen[g.stap-1];
  return{type:"zin",tekening:vorige?.strokes||[],stap:g.stap+1,
   stappen:g.stappenTotaal};
 }
 return null;
}
function rdKetenAlbum(room,metStemmen){
 const g=room.data.game,k=room.keten;
 if(!k)return[];
 const naam=pid=>room.data.players[pid]?.name||"Speler";
 const telling=rdKetenTelling(room);
 return k.ketens.map((keten,c)=>({
  starter:naam(keten.starter),starterId:keten.starter,
  prompt:keten.prompt,
  stappen:keten.stappen.map(s=>({
   type:s.type,door:naam(s.door),leeg:!!s.leeg,
   ...(s.type==="zin"?{tekst:s.tekst}:{strokes:s.strokes||[]}),
  })),
  stemmen:metStemmen?telllingRond(telling[c]?.gewicht||0):null,
  geestStemmen:metStemmen?(telling[c]?.geest||0):null,
 }));
}
const telllingRond=v=>Math.round(v*2)/2;
function rdKetenTelling(room){
 const g=room.data.game,k=room.keten;
 const telling=(k?.ketens||[]).map(()=>({gewicht:0,geest:0,geestGewicht:0}));
 if(!k)return telling;
 for(const[pid,idx]of Object.entries(k.stemmen||{})){
  if(!telling[idx])continue;
  if(g.participants.includes(pid)&&!rdIsPubliek(room,pid)){
   telling[idx].gewicht+=1;
  }else{
   telling[idx].geest+=1;
   telling[idx].geestGewicht+=RD_GEEST_GEWICHT;
  }
 }
 for(const t of telling)
  t.gewicht+=Math.min(RD_GEEST_CAP,t.geestGewicht);
 return telling;
}
Object.assign(FeesthalRoom.prototype,{
 rdKetenStart(round){
  const ids=this.connectedIds();
  if(ids.length<RD_KETEN_MIN)return false;
  const stappenTotaal=Math.min(RD_KETEN_MAX_STAPPEN,ids.length);
  const gebruikt=new Set(this.keten?.gebruiktePrompts||[]);
  let vers=RD_PROMPTS.filter(p=>!gebruikt.has(p));
  if(vers.length<ids.length){gebruikt.clear();vers=RD_PROMPTS.slice()}
  const prompts=shuffle(vers).slice(0,ids.length);
  prompts.forEach(p=>gebruikt.add(p));
  this.keten={
   gebruiktePrompts:[...gebruikt],
   ketens:ids.map((pid,i)=>({starter:pid,prompt:prompts[i],stappen:[]})),
   stemmen:{},ingeleverd:{},
  };
  const startedAt=Date.now();
  this.data.game={id:"keten",phase:"playing",round:round||0,
   total:this.roundsFor("keten"),participants:ids,guesses:{},results:{},
   revealed:false,fase:"teken",stap:0,stappenTotaal,
   startedAt,endsAt:startedAt+this.timer("keten")*1000};
  return true;
 },
 rdKetenVolgende(){
  const g=this.data.game;
  if(this.goalDone()||g.round+1>=this.roundsFor("keten")
     ||this.connectedIds().length<RD_KETEN_MIN){
   if(this.connectedIds().length<RD_KETEN_MIN&&g.round+1<this.roundsFor("keten"))
    this.meerSay("👻 Te weinig spelers aan tafel voor een nieuwe keten: naar het podium!");
   this.makePodium();
  }else this.rdKetenStart(g.round+1);
 },
});

// Fase-overgang + eindscoring via extraReveal: zo loopt de hele
// bestaande onthullingsketen mee (dubbele punten, album,
// score-uitleg, auto-doorgaan) en onthult de timer/host-skip
// gewoon via revealCurrent.
const rdBaseExtraReveal=FeesthalRoom.prototype.extraReveal;
FeesthalRoom.prototype.extraReveal=function(){
 const g=this.data.game;
 if(!g||g.id!=="keten")return rdBaseExtraReveal.call(this);
 const k=this.keten;
 if(!k){g.revealed=true;g.results={};return}
 if(g.fase==="teken"||g.fase==="zin"){
  // Ontbrekende schakels opvullen, anders loopt de keten vast.
  const n=g.participants.length;
  for(let c=0;c<k.ketens.length;c++){
   if(k.ketens[c].stappen[g.stap])continue;
   const door=g.participants[(c+g.stap)%n];
   k.ketens[c].stappen[g.stap]=g.fase==="teken"
    ?{type:"tekening",door,strokes:[],leeg:true}
    :{type:"zin",door,tekst:"Iets heel mysterieus gebeurt hier",leeg:true};
  }
  g.stap++;
  g.guesses={};
  g.startedAt=Date.now();
  if(g.stap>=g.stappenTotaal){
   g.fase="stem";
   g.endsAt=g.startedAt+Math.max(30,Math.round(this.timer("keten")*0.75))*1000;
   this.meerSay("📖 Het album gaat open! Blader door de ketens en stem op je favoriet.");
  }else{
   g.fase=g.stap%2===0?"teken":"zin";
   g.endsAt=g.startedAt+this.timer("keten")*1000;
  }
  return;
 }
 // Fase "stem" -> eindonthulling met punten.
 g.revealed=true;
 const telling=rdKetenTelling(this);
 const maxGewicht=Math.max(0,...telling.map(t=>t.gewicht));
 g.favoriet=maxGewicht>0
  ?telling.map((t,c)=>t.gewicht===maxGewicht?c:-1).filter(c=>c>=0):[];
 g.album=rdKetenAlbum(this,true);
 const personal={};
 g.results={};
 const naam=pid=>this.data.players[pid]?.name||"Speler";
 for(const pid of g.participants){
  const ingeleverd=k.ingeleverd[pid]||0;
  let pts=200+ingeleverd*50;
  const eigenKeten=k.ketens.findIndex(keten=>keten.starter===pid);
  const favorietStemmen=eigenKeten>=0?telllingRond(telling[eigenKeten].gewicht):0;
  pts+=Math.round(favorietStemmen*200);
  // Bijdragers aan een geliefde keten delen een beetje mee.
  k.ketens.forEach((keten,c)=>{
   if(telling[c].gewicht>0&&keten.stappen.some(s=>s.door===pid&&!s.leeg))
    pts+=Math.round(telling[c].gewicht*30);
  });
  personal[pid]=pts;
  const mijnStem=k.stemmen[pid];
  g.results[pid]={points:pts,
   correct:ingeleverd>=Math.ceil(g.stappenTotaal/2),
   ingeleverd,favorietStemmen,
   keuze:mijnStem!=null&&k.ketens[mijnStem]
    ?"favoriete keten: die van "+naam(k.ketens[mijnStem].starter)
    :"keten doorgefluisterd"};
 }
 this.award(g,personal,this.data.settings.games.keten);
};

// Iedereen klaar met deze stap? Dan meteen door (publiek blokkeert nooit).
const rdBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data?.game;
 if(g?.id==="keten"&&g.phase==="playing"&&!g.revealed&&!g.pausedAt){
  const live=g.participants.filter(pid=>this.data.players[pid]?.connected);
  if(live.length&&live.every(pid=>g.guesses[pid]))
   await this.revealCurrent();
  return;
 }
 return rdBaseAuto.call(this);
};

// Volgende ronde (auto-doorgaan + host-skip na onthulling).
const rdBaseVbNext=FeesthalRoom.prototype.vbNext;
FeesthalRoom.prototype.vbNext=function(){
 const g=this.data.game;
 if(g?.id==="keten"&&g.revealed){this.rdKetenVolgende();return true}
 return rdBaseVbNext.call(this);
};

// Podium-stemming: publiek stemt als geest mee (begrensd gewicht).
FeesthalRoom.prototype.meerTally=function(){
 const t={},geest={};
 for(const pid of Object.keys(this.votes||{})){
  const v=this.votes[pid];
  if(!v||!this.data.players[pid]?.connected)continue;
  if(rdIsPubliek(this,pid))geest[v]=(geest[v]||0)+RD_GEEST_GEWICHT;
  else t[v]=(t[v]||0)+1;
 }
 for(const[v,w]of Object.entries(geest))
  t[v]=(t[v]||0)+Math.min(RD_GEEST_CAP,w);
 return t;
};
// Winnaar is de keten? Dan starten wij hem (meerStart kent hem niet).
const rdBaseMeerStart=FeesthalRoom.prototype.meerStart;
FeesthalRoom.prototype.meerStart=async function(forceerPick){
 const t=this.meerTally(),vals=Object.values(t);
 const best=vals.length?Math.max(...vals):0;
 const top=best?Object.keys(t).filter(k=>t[k]===best):[this.meerLast||"quiz"];
 const pick=forceerPick&&MEER_IDS.includes(forceerPick)
  ?forceerPick:top[Math.floor(Math.random()*top.length)];
 if(pick!=="keten")return rdBaseMeerStart.call(this,pick);
 if(this.connectedIds().length<RD_KETEN_MIN){
  this.meerSay(`🔗 Doorfluistertekening heeft minimaal ${RD_KETEN_MIN} spelers nodig. Kies een ander spel!`);
  return;
 }
 this.freshStartIfNeeded();
 this.data.gameStarted=true;
 this.rdKetenStart(0);
 this.votes={};
 this.meerSay("Volgend spel: "+MEER_NAMES.keten);
};
// Avondmodus: keten mag meedoen, maar niet met te weinig spelers.
const rdBaseAvondSpeel=FeesthalRoom.prototype.avondSpeel;
FeesthalRoom.prototype.avondSpeel=async function(){
 const av=this.data.avond;
 if(av?.active&&av.queue[av.index]==="keten"){
  if(this.connectedIds().length<RD_KETEN_MIN){
   av.queue[av.index]="zeg";
   this.meerSay("🔗 Te weinig spelers voor Doorfluistertekening: we spelen Zeg hetzelfde.");
  }else{
   av.startScores={};
   for(const pid of Object.keys(this.data.players))
    av.startScores[pid]=this.data.players[pid].score||0;
   this.rdKetenStart(0);
   return;
  }
 }
 return rdBaseAvondSpeel.call(this);
};

// Podium-ranglijst: alleen spelers, publiek staat ernaast.
const rdBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 rdBasePodium.call(this);
 const g=this.data.game;
 if(g?.id==="podium"){
  g.ranking=(g.ranking||[]).filter(p=>!this.data.players[p.id]?.publiek);
  g.publiekAantal=rdPubliekIds(this).length;
 }
};

// ---------- Geest-stemmen bij Blufquiz / Meest waarschijnlijke ----------
function rdGeestKey(g){return g.id+":"+g.round+":"+(g.startedAt||"")}
function rdGeestVotes(room,g){
 if(!room.rdGeest||room.rdGeest.key!==rdGeestKey(g))return{};
 return room.rdGeest.votes||{};
}
const rdBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 await rdBaseReveal.call(this);
 if(!g||!g.revealed)return;
 try{
  // Blufquiz: geest-stemmen alleen zichtbaar, geen punten.
  if(g.id==="bluf"&&g.optiesUitslag){
   const votes=rdGeestVotes(this,g);
   const telling={};
   for(const v of Object.values(votes))telling[v]=(telling[v]||0)+1;
   g.optiesUitslag.forEach((o,i)=>{o.geest=telling[i]||0});
   g.geestTotaal=Object.keys(votes).length;
  }
  // Meest waarschijnlijke…: geest-gewicht telt echt mee.
  if(g.id==="waarschijnlijk"){
   const votes=rdGeestVotes(this,g);
   const geestPer={};
   for(const doel of Object.values(votes))
    geestPer[doel]=(geestPer[doel]||0)+RD_GEEST_GEWICHT;
   g.geestTotaal=Object.keys(votes).length;
   if(g.geestTotaal&&this.data.settings.games.waarschijnlijk?.mode!=="teams"){
    const zat=this.zat||{};
    const telling={};
    for(const pid of g.participants)
     if(zat.picks?.[pid])telling[zat.picks[pid]]=(telling[zat.picks[pid]]||0)+1;
    for(const[doel,w]of Object.entries(geestPer))
     telling[doel]=(telling[doel]||0)+Math.min(RD_GEEST_CAP,w);
    const max=Math.max(0,...Object.values(telling));
    const winnaars=Object.keys(telling).filter(pid=>telling[pid]===max&&max>0);
    const naam=pid=>this.data.players[pid]?.name||"Speler";
    const factor=g.round+1>=g.total?2:1; // dubbele punten laatste ronde
    for(const pid of g.participants){
     const goed=winnaars.includes(zat.picks?.[pid]);
     let pts=goed?600:0;
     if(winnaars.includes(pid))pts+=300;
     const oud=g.results[pid]?.points||0;
     const delta=pts-oud;
     if(delta){
      this.addScore(pid,delta*factor);
      if(g.scoreUitleg?.[pid]){
       g.scoreUitleg[pid].basis=Math.max(0,g.scoreUitleg[pid].basis+delta);
       g.scoreUitleg[pid].totaal+=delta*factor;
       if(factor===2)g.scoreUitleg[pid].dubbel+=delta;
      }
      const rij=g.rbOnthulling?.keuzes?.find(k=>k.id===pid);
      if(rij){rij.punten+=delta*factor;rij.correct=goed}
     }
     g.results[pid]={...g.results[pid],points:pts,correct:goed,
      stemmen:telllingRond(telling[pid]||0),
      geestStemmen:Object.values(votes).filter(v=>v===pid).length};
    }
    g.winnaars=winnaars.map(naam);
   }
  }
  // Keten-album als avondmoment (ronde-c kent dit spel niet).
  if(g.id==="keten"&&!g.rdAlbumGeteld){
   g.rdAlbumGeteld=true;
   const fav=(g.favoriet||[])[0];
   const album=g.album||[];
   if(fav!=null&&album[fav]){
    const rc=rcData(this);
    rc.album.push({id:"keten:"+g.round+":"+(g.startedAt||""),spel:"keten",
     icoon:"🔗",titel:"Favoriete doorfluisterketen",
     wie:album[fav].starter,
     tekst:"“"+album[fav].prompt+"”",
     detail:"Eindigde als: “"+(album[fav].stappen.filter(s=>s.type==="zin").at(-1)?.tekst
       ||"een tekening")+"” · "+album[fav].stemmen+" stemmen"
       +(album[fav].geestStemmen?" (waarvan "+album[fav].geestStemmen+" geest)":"")});
    if(rc.album.length>30)rc.album=rc.album.slice(-30);
   }
  }
 }catch(e){}
};

// ---------- Berichten ----------
const RD_PUBLIEK_TOEGESTAAN=["chat","reactie","profiel","vote","rbReady",
 "rbPoll","rdGeestStem","rdWordSpeler","ketenStem"];
const rdBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 rdRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const att=ws.deserializeAttachment?.()||{};
 if(att.tv)return rdBaseHandle.call(this,ws,raw);
 const id=att.id,me=id?this.data?.players?.[id]:null;
 if(!p||!me)return rdBaseHandle.call(this,ws,raw);
 const g=this.data.game;
 const fout=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};

 if(me.publiek&&!RD_PUBLIEK_TOEGESTAAN.includes(p.type)){
  fout("👻 Je bent publiek: je kijkt mee en stemt als geest mee, maar speelt niet mee. Er is een stoel vrij zodra iemand weggaat!");
  return;
 }
 if(p.type==="hostOverdracht"&&me.host&&this.data.players[p.targetId]?.publiek){
  fout("👻 Publiek kan geen partyleider worden. Kies een speler aan tafel.");
  return;
 }
 if(p.type==="rdWordSpeler"&&me.publiek){
  if(this.connectedIds().length>=12){
   fout("🪑 De tafel zit nog vol (12 spelers). Zodra er een stoel vrij is, kun je aanschuiven!");
   return;
  }
  me.publiek=false;
  this.meerSay(`🪑 ${me.name} schuift aan tafel en speelt vanaf de volgende ronde mee!`);
  return this.commit();
 }
 if(p.type==="rdWordPubliek"&&!me.publiek){
  if(me.host){fout("👑 De partyleider kan geen publiek worden. Draag eerst het leiderschap over.");return}
  me.publiek=true;
  // Niet meer meetellen in de lopende ronde, anders blokkeert
  // publiek de onthulling (mag niet pinnen/raden, telt wel mee).
  if(g?.participants)g.participants=g.participants.filter(x=>x!==id);
  if(g?.guessers)g.guessers=g.guessers.filter(x=>x!==id);
  this.meerSay(`👻 ${me.name} kijkt voortaan mee als publiek.`);
  await this.autoReveal();
  return this.commit();
 }
 if(p.type==="rdGeestStem"){
  if(!g||g.revealed||g.phase!=="playing"||g.pausedAt)return;
  if(g.participants?.includes(id))return; // spelers stemmen gewoon mee
  const geldig=(g.id==="bluf"&&g.fase==="stem"
     &&Number.isInteger(Number(p.value))&&(g.options||[])[Number(p.value)]!==undefined)
   ||(g.id==="waarschijnlijk"&&g.participants.includes(String(p.value)));
  if(!geldig)return;
  const key=rdGeestKey(g);
  if(!this.rdGeest||this.rdGeest.key!==key)this.rdGeest={key,votes:{}};
  this.rdGeest.votes[id]=g.id==="bluf"?Number(p.value):String(p.value);
  return this.commit();
 }
 if(p.type==="startGame"&&p.gameId==="keten"){
  if(!me.host)return;
  if(g&&g.id!=="podium"){fout("Er loopt al een spel. Beëindig het eerst.");return}
  if(this.data.avond?.active&&g?.id==="podium"){
   fout("De avondmodus loopt: gebruik de knop voor het volgende spel.");return;
  }
  if(this.connectedIds().length<RD_KETEN_MIN){
   fout(`🔗 Doorfluistertekening heeft minimaal ${RD_KETEN_MIN} spelers aan tafel nodig (nu ${this.connectedIds().length}). Publiek telt niet mee!`);
   return;
  }
  this.freshStartIfNeeded();
  this.data.gameStarted=true;
  this.rdKetenStart(0);
  return this.commit();
 }
 if(g?.id==="keten"&&g.phase==="playing"&&!g.revealed&&g.pausedAt
    &&["ketenReveal","ketenStem","ketenZin","ketenTekening"].includes(p.type)){
  fout("Even pauze 🍺 De partyleider hervat het spel zo weer.");
  return;
 }
 if(g?.id==="keten"&&g.phase==="playing"&&!g.revealed
    &&["ketenReveal","ketenStem","ketenZin","ketenTekening"].includes(p.type)){
  if(p.type==="ketenReveal"&&me.host){await this.revealCurrent();return this.commit()}
  if(p.type==="ketenStem"&&g.fase==="stem"){
   const idx=Number(p.value);
   if(!Number.isInteger(idx)||!this.keten?.ketens[idx])return;
   if(this.keten.ketens[idx].starter===id){
    fout("🔗 Stem op de keten van een ander, niet op je eigen startzin.");return;
   }
   this.keten.stemmen[id]=idx;
   if(g.participants.includes(id)){
    g.guesses[id]=true;
    await this.autoReveal();
   }
   return this.commit();
  }
  if(!g.participants.includes(id))return rdBaseHandle.call(this,ws,raw);
  if(g.guesses[id])return;
  const opdracht=rdKetenOpdracht(this,id);
  if(!opdracht)return;
  const n=g.participants.length;
  const i=g.participants.indexOf(id);
  const c=((i-g.stap)%n+n)%n;
  if(p.type==="ketenZin"&&g.fase==="zin"){
   const tekst=String(p.value??"").replace(/[\u0000-\u001f]/g,"")
    .trim().slice(0,90);
   if(tekst.length<2){fout("✍️ Schrijf een zin van minstens 2 tekens.");return}
   this.keten.ketens[c].stappen[g.stap]={type:"zin",door:id,tekst};
  }else if(p.type==="ketenTekening"&&g.fase==="teken"){
   const strokes=(Array.isArray(p.strokes)?p.strokes:[]).slice(0,25)
    .map(st=>{
     const pts=(Array.isArray(st?.points)?st.points:[])
      .filter(pt=>Array.isArray(pt)&&pt.length===2
       &&pt.every(v=>Number.isFinite(v)&&v>=0&&v<=1))
      .filter((pt,j,arr)=>j===0||j===arr.length-1
       ||Math.hypot(pt[0]-arr[j-1][0],pt[1]-arr[j-1][1])>0.004)
      .slice(0,60)
      .map(pt=>[Math.round(pt[0]*1000)/1000,Math.round(pt[1]*1000)/1000]);
     return{color:/^#[0-9a-fA-F]{6}$/.test(st?.color||"")?st.color:"#202331",
      width:clamp(st?.width,1,18,5),points:pts};
    }).filter(st=>st.points.length>=2);
   if(!strokes.length){fout("✏️ Teken eerst iets voordat je inlevert.");return}
   this.keten.ketens[c].stappen[g.stap]={type:"tekening",door:id,strokes};
  }else return rdBaseHandle.call(this,ws,raw);
  this.keten.ingeleverd[id]=(this.keten.ingeleverd[id]||0)+1;
  g.guesses[id]=true;
  await this.autoReveal();
  return this.commit();
 }
 if(p.type==="ketenNext"&&me.host&&g?.id==="keten"&&g.revealed){
  this.rdKetenVolgende();
  return this.commit();
 }
 return rdBaseHandle.call(this,ws,raw);
};

// ---------- Status: opdracht/album/geest/publiek meesturen ----------
const rdBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rdBaseState.call(this,viewerId);
 if(!this.data)return m;
 rdRestore(this);
 // Spelers eerst, publiek achteraan (tafel toont de eerste 12).
 m.players=(m.players||[]).slice()
  .sort((a,b)=>(a.publiek?1:0)-(b.publiek?1:0));
 const publiek=rdPubliekIds(this);
 m.rd={
  publiekIds:publiek,
  publiekNamen:publiek.map(pid=>this.data.players[pid]?.name||"Publiek"),
  mijnPubliek:rdIsPubliek(this,viewerId),
  spelersAantal:this.connectedIds().length,
  publiekAantal:publiek.length,
  kanMeedoen:rdIsPubliek(this,viewerId)&&this.connectedIds().length<12,
 };
 const g=m.game,echt=this.data.game;
 if(g&&echt){
  if(echt.id==="keten"){
   if(!echt.revealed&&echt.fase!=="stem"){
    g.mijnOpdracht=rdKetenOpdracht(this,viewerId);
    delete g.album;
   }else{
    g.album=echt.revealed?(echt.album||rdKetenAlbum(this,true))
     :rdKetenAlbum(this,false);
    g.mijnStem=this.keten?.stemmen?.[viewerId]??null;
   }
  }
  if((echt.id==="bluf"&&echt.fase==="stem")||echt.id==="waarschijnlijk"){
   const votes=rdGeestVotes(this,echt);
   g.geest={aantal:Object.keys(votes).length,
    mijn:votes[viewerId]??null,
    magStemmen:!echt.participants?.includes(viewerId)
     &&!!this.data.players[viewerId]};
  }
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-d.js ----------
function rondeDClient(){
 const esc=s=>escapeHtml(String(s??""));
 const rustig=()=>document.body.dataset.effects==="off"
  ||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const st=document.createElement("style");
 st.textContent=`
 .rd-tegelbeeld{width:100%;border-radius:12px;overflow:hidden;line-height:0}
 .rd-tegelbeeld svg{width:100%;height:auto;display:block}
 .rd-publiek-strip{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:#ffffff14;border:1px dashed #ffffff55;font-weight:700}
 .rd-geest{margin:10px 0;padding:12px;border-radius:16px;
  background:#2a1a3a;border:1px solid #7a4a9a;color:#ecd9ff}
 .rd-geest .geo-choices{margin:8px 0 0}
 .rd-geest-knop.gekozen{outline:3px solid #fff;outline-offset:2px;
  box-shadow:0 0 0 5px #b07fe8}
 #rdKeten{display:flex;flex-direction:column;gap:8px;min-height:0}
 html body[data-ingame] #rdKeten{flex:1 1 auto;overflow:hidden}
 #rdKeten>*{flex:none;min-height:0}
 #rdKeten .rd-album{flex:1 1 auto;min-height:0}
 #rdKeten .players{flex:0 1 auto;overflow-y:auto;min-height:0}
 #rdKeten .rd-opdracht{font-size:clamp(18px,5vw,24px);font-weight:900;
  text-align:center;margin:2px 0}
 #rdCanvas{width:100%;height:min(40dvh,340px);min-height:110px;flex:0 1 auto;
  background:#fff;border-radius:16px;border:2px solid #d5d9e2;touch-action:none}
 .rd-kleuren{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
 .rd-kleur{width:38px;height:38px;border-radius:50%;padding:0;flex:none;
  border:2px solid #ffffff66;box-shadow:none}
 .rd-kleur.gekozen{outline:3px solid #fff;outline-offset:2px;
  transform:scale(1.15)}
 .rd-album{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;
  padding:4px 2px 10px;min-height:0}
 .rd-ketenkaart{flex:0 0 min(86vw,340px);scroll-snap-align:center;
  background:#ffffff12;border:1px solid #ffffff33;border-radius:18px;
  padding:12px;display:flex;flex-direction:column;gap:8px;
  overflow-y:auto;max-height:100%;overscroll-behavior:contain}
 .rd-ketenkaart.favoriet{border:2px solid #f5d04a;
  box-shadow:0 0 24px #f5d04a44}
 .rd-stap{animation:rdStapIn .45s ease both}
 .rd-stap .rd-door{font-size:11px;opacity:.75;font-weight:800;
  text-transform:uppercase;letter-spacing:.06em}
 .rd-stap-zin{font-size:17px;font-weight:800;line-height:1.3}
 .rd-tekening{width:100%;aspect-ratio:4/3;background:#fff;border-radius:12px}
 @keyframes rdStapIn{from{opacity:0;transform:translateY(10px)}
  to{opacity:1;transform:none}}
 .rd-stemknop{position:sticky;bottom:0;margin-top:auto}
 .rd-stemknop.gekozen{outline:3px solid #fff;outline-offset:2px;
  box-shadow:0 0 0 5px #f5d04a}
 .rd-mix-rij{display:grid;grid-template-columns:110px 1fr 44px;gap:8px;
  align-items:center;margin:8px 0}
 .rd-mix-rij input[type=range]{min-height:40px}
 @media (prefers-reduced-motion:reduce){
  .rd-stap{animation:none}.rd-kleur.gekozen{transform:none}}
 body[data-effects="off"] .rd-stap{animation:none}
 `;
 document.head.appendChild(st);

 // ---------- Geluidsmix (alleen dit toestel) ----------
 const MIX_KEY="feesthal-geluidmix";
 let mix={muziek:0.5,effecten:0.8,stem:0,lobbyMuziek:false};
 try{mix={...mix,...JSON.parse(localStorage.getItem(MIX_KEY)||"{}")}}catch(e){}
 const bewaarMix=()=>{try{localStorage.setItem(MIX_KEY,JSON.stringify(mix))}catch(e){}};
 const gedempt=()=>localStorage.getItem("feesthal-mute")==="1";
 // Effecten-volume: bestaande geluiden maken hun AudioContext pas
 // bij het eerste geluid aan, dus een wrapper om de constructor
 // kan alle effecten door één master-gain sturen.
 const EchteAC=window.AudioContext||window.webkitAudioContext;
 const effectGains=[];
 if(EchteAC&&!window.__rdMixPatch){
  window.__rdMixPatch=true;
  const Gewikkeld=function(...args){
   const ctx=new EchteAC(...args);
   try{
    const gain=ctx.createGain();
    gain.gain.value=gedempt()?0:mix.effecten;
    gain.connect(ctx.destination);
    Object.defineProperty(ctx,"destination",{value:gain});
    effectGains.push(gain);
   }catch(e){}
   return ctx;
  };
  Gewikkeld.prototype=EchteAC.prototype;
  window.AudioContext=Gewikkeld;
  if(window.webkitAudioContext)window.webkitAudioContext=Gewikkeld;
 }
 const zetEffecten=()=>effectGains.forEach(g=>{
  try{g.gain.value=gedempt()?0:mix.effecten}catch(e){}});
 // Lobby-muziek: zachte gegenereerde loop, geen bestanden.
 let muziekCtx=null,muziekTimer=null,muziekStap=0;
 const AKKOORDEN=[[261.6,329.6,392],[220,261.6,329.6],
  [174.6,220,261.6],[196,246.9,293.7]];
 function muziekNoot(){
  if(!muziekCtx||gedempt()||mix.muziek<=0)return;
  const akkoord=AKKOORDEN[Math.floor(muziekStap/4)%AKKOORDEN.length];
  const freq=akkoord[muziekStap%akkoord.length]*(muziekStap%8>=4?2:1);
  muziekStap++;
  try{
   const o=muziekCtx.createOscillator(),g=muziekCtx.createGain();
   const t=muziekCtx.currentTime;
   o.type="sine";o.frequency.value=freq;
   g.gain.setValueAtTime(0.0001,t);
   g.gain.exponentialRampToValueAtTime(0.05*mix.muziek,t+0.04);
   g.gain.exponentialRampToValueAtTime(0.0001,t+0.85);
   o.connect(g);g.connect(muziekCtx.destination);
   o.start(t);o.stop(t+0.9);
  }catch(e){}
 }
 function zetLobbyMuziek(inLobby){
  const aan=!!(mix.lobbyMuziek&&inLobby&&mix.muziek>0&&!gedempt());
  if(aan&&!muziekTimer){
   try{
    if(!muziekCtx&&EchteAC)muziekCtx=new EchteAC();
    muziekCtx?.resume?.();
   }catch(e){}
   muziekNoot();
   muziekTimer=setInterval(muziekNoot,620);
  }else if(!aan&&muziekTimer){
   clearInterval(muziekTimer);muziekTimer=null;
  }
 }
 document.addEventListener("pointerdown",()=>{
  try{muziekCtx?.resume?.()}catch(e){}
  zetLobbyMuziek(!state?.game||state.game.id==="podium");
 });
 // Presentator-stem (standaard uit: volume 0).
 let laatsteStem="";
 function spreek(tekst,sleutel){
  if(!mix.stem||mix.stem<=0||gedempt()||!window.speechSynthesis)return;
  const dedupe=(sleutel||"")+":"+tekst;
  if(dedupe===laatsteStem)return;
  laatsteStem=dedupe;
  try{
   speechSynthesis.cancel();
   const u=new SpeechSynthesisUtterance(tekst);
   u.lang="nl-NL";u.volume=Math.min(1,mix.stem);u.rate=1.05;
   speechSynthesis.speak(u);
  }catch(e){}
 }
 // Mix-paneel in Uiterlijk & voorkeuren.
 try{
  const kaart=document.querySelector("#panel-look .card");
  if(kaart&&!$("rdMix")){
   const sec=document.createElement("div");
   sec.className="setting-section";sec.id="rdMix";
   sec.innerHTML=`<h3>🎚️ Geluidsmix</h3>
    <p class="note">Alleen voor dit toestel. De algemene geluidsknop blijft de hoofdschakelaar.</p>
    ${[["muziek","🎵 Muziek"],["effecten","💥 Effecten"],["stem","🎙️ Stem"]]
     .map(([k,label])=>`<div class="rd-mix-rij"><label for="rdMix-${k}">${label}</label>
      <input type="range" id="rdMix-${k}" min="0" max="100" value="${Math.round(mix[k]*100)}">
      <span id="rdMix-${k}-waarde">${Math.round(mix[k]*100)}%</span></div>`).join("")}
    <button type="button" id="rdLobbyMuziek" class="secondary" aria-pressed="${!!mix.lobbyMuziek}">
     ${mix.lobbyMuziek?"🎵 Lobby-muziek: aan":"🔇 Lobby-muziek: uit"}</button>
    <p class="note">Stem = de presentator leest spelstart, onthulling en podium voor. Standaard uit.</p>`;
   kaart.appendChild(sec);
   ["muziek","effecten","stem"].forEach(k=>{
    $("rdMix-"+k)?.addEventListener("input",e=>{
     mix[k]=Number(e.target.value)/100;
     const w=$("rdMix-"+k+"-waarde");
     if(w)w.textContent=e.target.value+"%";
     bewaarMix();zetEffecten();
     zetLobbyMuziek(!state?.game||state.game.id==="podium");
    });
   });
   $("rdLobbyMuziek")?.addEventListener("click",()=>{
    mix.lobbyMuziek=!mix.lobbyMuziek;bewaarMix();
    const b=$("rdLobbyMuziek");
    b.textContent=mix.lobbyMuziek?"🎵 Lobby-muziek: aan":"🔇 Lobby-muziek: uit";
    b.setAttribute("aria-pressed",String(!!mix.lobbyMuziek));
    zetLobbyMuziek(!state?.game||state.game.id==="podium");
   });
  }
 }catch(e){}

 // ---------- Publiek kiezen op het startscherm ----------
 let publiekAan=localStorage.getItem("feesthal-publiek")==="1";
 try{
  const joinBox=$("joinBox");
  if(joinBox&&!$("rdPubliekKeuze")){
   const b=document.createElement("button");
   b.type="button";b.id="rdPubliekKeuze";b.className="secondary";
   const zetLabel=()=>{
    b.textContent=publiekAan
     ?"👻 Je komt binnen als publiek (geest-stemmen)"
     :"👻 Alleen meekijken als publiek";
    b.setAttribute("aria-pressed",String(publiekAan));
    b.classList.toggle("gekozen",publiekAan);
   };
   zetLabel();
   b.onclick=()=>{
    publiekAan=!publiekAan;
    localStorage.setItem("feesthal-publiek",publiekAan?"1":"0");
    zetLabel();
   };
   joinBox.appendChild(b);
  }
  if(typeof profileData==="function"){
   const basisProfile=profileData;
   profileData=function(){
    const p=basisProfile();
    if(p&&publiekAan)p.publiek="1";
    return p;
   };
  }
 }catch(e){}

 // ---------- Speltegel + instellingen-optie ----------
 try{
  const raster=$("esSpelRaster");
  const kaart=document.querySelector("#panel-games .card");
  if((raster||kaart)&&!$("start_keten")){
   const t=document.createElement("div");
   t.className="game-tile lq-spelkaart";
   t.dataset.game="keten";t.dataset.esCat="creatief";
   t.innerHTML=`<span class="rd-tegelbeeld"><svg viewBox="0 0 200 110"
     preserveAspectRatio="xMidYMid slice" role="img" aria-label="Doorfluistertekening">
     <rect width="200" height="110" fill="#fef3c7"/>
     <rect x="14" y="18" width="52" height="36" rx="10" fill="#fff"/>
     <text x="24" y="44" font-size="22">💬</text>
     <text x="70" y="48" font-size="20">➡️</text>
     <rect x="92" y="14" width="46" height="46" rx="6" fill="#fff" stroke="#d6c48a"/>
     <path d="M100 48c8-18 14 2 24-14" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
     <text x="142" y="48" font-size="20">➡️</text>
     <rect x="162" y="18" width="34" height="36" rx="10" fill="#bfdbfe"/>
     <text x="168" y="44" font-size="20">❓</text>
     <text x="52" y="94" font-size="17" font-weight="bold" fill="#78350f">zin → tekening → zin…</text>
     </svg></span>
    <div class="lq-speltekst"><h3>Doorfluistertekening</h3>
    <p>Teken de zin van een ander, de volgende raadt wat hij ziet. Het album is de beloning!</p>
    <span class="lq-spelmeta" id="rdKetenMeta">👥 4–12 spelers · 2 albums · ±10 min</span></div>
    <button id="start_keten" class="hidden">Start</button>`;
   if(raster)raster.appendChild(t);
   else $("gameNotice")?.before(t);
   $("start_keten").onclick=()=>send("startGame",{gameId:"keten"});
   t.addEventListener("click",e=>{
    if(e.target.closest("button"))return;
    const me=state?.players?.find(p=>p.id===playerId);
    if(me?.host)$("start_keten").click();
    else{
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Stem straks op het podium mee over het volgende spel!";
    }
   });
   // Categoriechips kennen deze tegel nog niet: zelf meefilteren.
   document.querySelectorAll("#panel-games button").forEach(chip=>{
    chip.addEventListener("click",()=>{
     const label=chip.textContent||"";
     if(/Alles|Bluf|Kennis|Snelheid|Creatief/.test(label))
      t.classList.toggle("es-verborgen",
       !/Alles|Creatief/.test(label));
    });
   });
  }
  const admin=$("adminGame");
  if(admin&&![...admin.options||[]].some(o=>o.value==="keten"))
   admin.add(new Option("Doorfluistertekening","keten"));
 }catch(e){}

 // ---------- Keten-scherm ----------
 let K=null;
 const KLEUREN=["#202331","#e63946","#1d6fb8","#2a9d4a","#f59e0b",
  "#7b2d8b","#ff7a00","#ffffff"];
 function tekeningSvg(strokes){
  const lijnen=(strokes||[]).map(st=>
   `<polyline fill="none" stroke="${esc(st.color||"#202331")}"
     stroke-width="${Math.max(1.5,(st.width||5)*0.9)}"
     stroke-linecap="round" stroke-linejoin="round"
     points="${(st.points||[]).map(p=>Math.round(p[0]*400)+","+
       Math.round(p[1]*300)).join(" ")}"/>`).join("");
  return `<svg class="rd-tekening" viewBox="0 0 400 300" role="img"
   aria-label="Doorfluistertekening">${lijnen||'<text x="200" y="155" text-anchor="middle" font-size="20" fill="#888">leeg vel…</text>'}</svg>`;
 }
 function albumHtml(g){
  const album=g.album||[];
  return `<div class="rd-album" id="rdAlbum">${album.map((keten,c)=>`
   <section class="rd-ketenkaart${(g.favoriet||[]).includes(c)?" favoriet":""}"
    aria-label="Keten van ${esc(keten.starter)}">
    <div class="eyebrow">Keten van ${esc(keten.starter)}
     ${(g.favoriet||[]).includes(c)?"· ⭐ favoriet":""}</div>
    <div class="rd-stap" style="animation-delay:0ms">
     <div class="rd-door">Startzin</div>
     <div class="rd-stap-zin">“${esc(keten.prompt)}”</div></div>
    ${keten.stappen.map((s,i)=>`<div class="rd-stap"
      style="animation-delay:${rustig()?0:(i+1)*140}ms">
      <div class="rd-door">${s.type==="zin"?"✍️ Zin":"✏️ Tekening"} van ${esc(s.door)}${s.leeg?" (tijd om)":""}</div>
      ${s.type==="zin"
       ?`<div class="rd-stap-zin">“${esc(s.tekst)}”</div>`
       :tekeningSvg(s.strokes)}
     </div>`).join("")}
    ${g.revealed
     ?`<p class="hint">🗳️ ${keten.stemmen} stemmen${keten.geestStemmen
        ?` · 👻 ${keten.geestStemmen} geest`:""}</p>`
     :keten.starterId===playerId
       ?'<p class="hint">Dit is jouw startketen — stem op een andere!</p>'
       :`<button type="button" class="rd-stemknop${g.mijnStem===c?" gekozen":""}"
          data-rd-stem="${c}" aria-pressed="${g.mijnStem===c}">
          ${g.mijnStem===c?"✓ Jouw favoriet":"⭐ Dit is mijn favoriet"}</button>`}
   </section>`).join("")}</div>`;
 }
 function ketenHtml(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const host=!!me?.host,doeMee=g.participants.includes(playerId);
  const klaar=!!g.guesses?.[playerId];
  let body="";
  if(g.revealed){
   body=`<h2 style="margin:4px 0;text-align:center">📖 Het album!</h2>`
    +albumHtml(g)
    +`<div class="players">${Object.entries(g.results||{})
      .sort((a,b)=>b[1].points-a[1].points).map(([pid,r])=>{
       const pl=state?.players?.find(x=>x.id===pid);
       return `<div class="player"><span class="player-name">${esc(pl?.name||"Speler")}</span>
        <span class="player-meta">${r.ingeleverd} schakels · ⭐ ${r.favorietStemmen} op eigen keten</span>
        <span class="score">${r.points} ${esc(pointUnit())}</span></div>`;
      }).join("")}</div>`;
  }else if(g.fase==="stem"){
   body=`<h2 style="margin:4px 0;text-align:center">📖 Het album gaat open!</h2>
    <p class="hint" style="text-align:center">Blader door de ketens. Hoe is de startzin veranderd?
    Stem op je favoriet${doeMee?"":" — als geest, met halve stem 👻"}.</p>`
    +albumHtml(g)
    +(klaar?'<p class="hint" style="text-align:center">✓ Gestemd. Wachten op de tafel…</p>':"");
  }else if(!doeMee){
   body=`<div class="game-stage"><h2>👀 Je kijkt mee</h2>
    <p class="hint">De ketens worden doorgefluisterd… Bij het album stem je als geest mee op je favoriet!</p></div>`;
  }else if(klaar){
   body=`<div class="game-stage"><h2>✓ Doorgefluisterd!</h2>
    <p class="hint">Wachten tot iedereen klaar is met stap ${g.stap+1} van ${g.stappenTotaal}…</p></div>`;
  }else if(g.fase==="teken"){
   body=`<p class="hint" style="text-align:center;margin:0">Stap ${g.stap+1}/${g.stappenTotaal} · Teken deze zin — geen woorden of letters!</p>
    <div class="rd-opdracht">“${esc(g.mijnOpdracht?.tekst||"…")}”</div>
    <canvas id="rdCanvas" aria-label="Tekenvel"></canvas>
    <div class="rd-kleuren" role="group" aria-label="Tekenkleur">
     ${KLEUREN.map(k=>`<button type="button" class="rd-kleur${K.kleur===k?" gekozen":""}"
       data-rd-kleur="${k}" style="background:${k}" aria-label="Kleur ${k}"
       aria-pressed="${K.kleur===k}"></button>`).join("")}
     <button type="button" class="secondary" id="rdDikte">Dikte: ${K.dikte}</button>
     <button type="button" class="secondary" id="rdUndo">↩ Lijn terug</button>
     <button type="button" class="secondary" id="rdWis">🧹 Wis</button>
    </div>
    <button type="button" id="rdLeverIn" style="width:100%;min-height:54px;font-size:17px">
     ✏️ Lever tekening in</button>`;
  }else{
   body=`<p class="hint" style="text-align:center;margin:0">Stap ${g.stap+1}/${g.stappenTotaal} · Wat zie je? Schrijf er één zin bij.</p>
    ${tekeningSvg(g.mijnOpdracht?.tekening||[])}
    <form id="rdZinForm" class="chatrow">
     <input id="rdZinInput" maxlength="90" autocomplete="off"
      placeholder="Bijv. Een beagle steelt bitterballen…" value="${esc(K.zin||"")}">
     <button type="submit">Fluister door</button></form>`;
  }
  const btns=host
   ?(g.revealed
     ?`<button id="rdNext">${g.round+1>=g.total?"🏆 Naar het podium":"📖 Volgend album"}</button>
       <button id="rdEnd" class="secondary">Spel beëindigen</button>`
     :`<button id="rdReveal" class="secondary">${g.fase==="stem"?"Onthul de favoriet":"⏭️ Stap overslaan"}</button>`)
   :(g.revealed?'<p class="hint">Wachten op de partyleader…</p>':"");
  return `<div class="eyebrow">🔗 Doorfluistertekening · Album ${g.round+1} / ${g.total}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${esc(pointUnit())}</div>
   ${body}<p id="rdClock" class="eyebrow"></p>
   <div class="actions" style="margin-top:6px">${btns}</div>`;
 }
 function tekenOpCanvas(){
  const canvas=$("rdCanvas");
  if(!canvas)return;
  const ratio=window.devicePixelRatio||1;
  const breedte=canvas.clientWidth||340,hoogte=canvas.clientHeight||300;
  canvas.width=Math.max(1,Math.floor(breedte*ratio));
  canvas.height=Math.max(1,Math.floor(hoogte*ratio));
  const ctx=canvas.getContext("2d");
  const lijn=st=>{
   ctx.strokeStyle=st.color;ctx.lineWidth=st.width*ratio;
   ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();
   st.points.forEach((p,i)=>{
    const x=p[0]*canvas.width,y=p[1]*canvas.height;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   });
   ctx.stroke();
  };
  (K.strokes||[]).forEach(lijn);
  let punten=null;
  const punt=e=>{
   const r=canvas.getBoundingClientRect();
   return[Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),
          Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))];
  };
  canvas.addEventListener("pointerdown",e=>{
   canvas.setPointerCapture?.(e.pointerId);
   punten=[punt(e)];
  });
  canvas.addEventListener("pointermove",e=>{
   if(!punten)return;
   const p=punt(e),vorige=punten[punten.length-1];
   if(Math.hypot(p[0]-vorige[0],p[1]-vorige[1])<0.003)return;
   punten.push(p);
   lijn({color:K.kleur,width:K.dikte,points:[vorige,p]});
  });
  const klaarTekenen=()=>{
   if(!punten)return;
   if(punten.length>1)
    K.strokes.push({color:K.kleur,width:K.dikte,points:punten});
   punten=null;
  };
  canvas.addEventListener("pointerup",klaarTekenen);
  canvas.addEventListener("pointercancel",klaarTekenen);
 }
 function bindKeten(g){
  document.querySelectorAll("[data-rd-kleur]").forEach(b=>{
   b.onclick=()=>{
    K.kleur=b.dataset.rdKleur;
    document.querySelectorAll("[data-rd-kleur]").forEach(x=>{
     x.classList.toggle("gekozen",x===b);
     x.setAttribute("aria-pressed",String(x===b));
    });
   };
  });
  $("rdDikte")?.addEventListener("click",()=>{
   K.dikte=K.dikte>=11?3:K.dikte+4;
   $("rdDikte").textContent="Dikte: "+K.dikte;
  });
  $("rdUndo")?.addEventListener("click",()=>{K.strokes.pop();tekenOpCanvas()});
  $("rdWis")?.addEventListener("click",()=>{K.strokes=[];tekenOpCanvas()});
  $("rdLeverIn")?.addEventListener("click",()=>{
   if(!K.strokes.length){
    $("rdLeverIn").textContent="✏️ Teken eerst iets!";
    return;
   }
   send("ketenTekening",{strokes:K.strokes});
  });
  const form=$("rdZinForm");
  if(form){
   $("rdZinInput")?.addEventListener("input",e=>{K.zin=e.target.value});
   form.onsubmit=e=>{
    e.preventDefault();
    const v=$("rdZinInput").value.trim();
    if(v.length>=2)send("ketenZin",{value:v});
   };
  }
  document.querySelectorAll("[data-rd-stem]").forEach(b=>{
   b.onclick=()=>send("ketenStem",{value:Number(b.dataset.rdStem)});
  });
  $("rdReveal")?.addEventListener("click",()=>send("ketenReveal"));
  $("rdNext")?.addEventListener("click",()=>send("ketenNext"));
  $("rdEnd")?.addEventListener("click",()=>send("endGame"));
  tekenOpCanvas();
 }
 function toonKeten(g){
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin","panel-look"]
   .forEach(i=>$(i)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  const sleutel=g.round+":"+g.stap+":"+g.fase+":"+g.revealed
   +":"+!!g.guesses?.[playerId]+":"+(g.mijnStem??"");
  if(!K||K.sleutel!==sleutel){
   const bewaard=K&&K.ronde===g.round&&K.stap===g.stap?K:null;
   K={sleutel,ronde:g.round,stap:g.stap,
    strokes:bewaard?.strokes||[],kleur:bewaard?.kleur||"#202331",
    dikte:bewaard?.dikte||6,zin:bewaard?.zin||""};
   const box=$("gameContent");
   if(box){
    box.innerHTML='<div id="rdKeten"></div>';
    $("rdKeten").innerHTML=ketenHtml(g);
    bindKeten(g);
   }
  }
  const klok=$("rdClock");
  if(klok&&!g.revealed&&g.endsAt){
   const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
  }
 }

 // ---------- Geest-stem-UI + podium-knop ----------
 function geestUi(g){
  if(!g||g.revealed||!g.geest?.magStemmen)return;
  if($("rdGeest"))return;
  const box=$("gameContent");
  if(!box)return;
  const w=document.createElement("div");
  w.id="rdGeest";w.className="rd-geest";
  let knoppen="";
  if(g.id==="bluf"&&g.fase==="stem"){
   knoppen=(g.options||[]).map((o,i)=>
    `<button type="button" class="choice geo-choice rd-geest-knop${g.geest.mijn===i?" gekozen":""}"
      data-rd-geest="${i}" aria-pressed="${g.geest.mijn===i}">👻 ${esc(o)}</button>`).join("");
  }else if(g.id==="waarschijnlijk"){
   knoppen=(g.participants||[]).map(pid=>{
    const pl=state?.players?.find(x=>x.id===pid);
    return `<button type="button" class="choice geo-choice rd-geest-knop${g.geest.mijn===pid?" gekozen":""}"
     data-rd-geest="${esc(pid)}" aria-pressed="${g.geest.mijn===pid}">👻 ${esc(pl?.name||"Speler")}</button>`;
   }).join("");
  }else return;
  w.innerHTML=`<b>👻 Geest-stem</b> <span class="hint" style="color:#d9c2f5">
   Jij speelt deze ronde niet mee, maar je stem telt half mee
   (publiek samen maximaal 2). ${g.geest.aantal} geest-stemmen tot nu toe.</span>
   <div class="geo-choices">${knoppen}</div>`;
  box.appendChild(w);
  w.querySelectorAll("[data-rd-geest]").forEach(b=>{
   b.onclick=()=>send("rdGeestStem",
    {value:g.id==="bluf"?Number(b.dataset.rdGeest):b.dataset.rdGeest});
  });
 }
 function podiumKetenKnop(g){
  const grid=document.querySelector("#meerVote .meer-grid");
  if(!grid||grid.querySelector?.("[data-vote='keten']"))return;
  const aantal=g.votes?.keten;
  const b=document.createElement("button");
  b.type="button";b.dataset.vote="keten";
  b.textContent="🔗 Doorfluistertekening"
   +(aantal?" · "+String(aantal).replace(".",","):"");
  b.onclick=()=>send("vote",{gameId:"keten"});
  grid.appendChild(b);
 }

 // ---------- State/render wrappers ----------
 let laatsteSpelSleutel="";
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   const rd=d.rd||{};
   // Startknop alleen voor host; meta waarschuwt bij te weinig spelers.
   $("start_keten")?.classList.toggle("hidden",!me?.host);
   const meta=$("rdKetenMeta");
   if(meta)meta.textContent=(rd.spelersAantal||0)>=4
    ?"👥 4–12 spelers · 2 albums · ±10 min"
    :`👥 Nog ${4-(rd.spelersAantal||0)} speler(s) nodig (min. 4)`;
   // Teller: spelers/12 + publiek apart.
   const tel=$("count");
   if(tel)tel.textContent=(rd.spelersAantal??(d.players||[]).length)+"/12"
    +(rd.publiekAantal?" · 👻 "+rd.publiekAantal:"");
   // Publiek-badge in de spelerslijst (rijen lopen gelijk met d.players).
   const rijen=$("players")?.children||[];
   (d.players||[]).forEach((p,i)=>{
    const rij=rijen[i];
    if(rij&&p.publiek&&!rij.dataset?.rdPubliek){
     if(rij.dataset)rij.dataset.rdPubliek="1";
     const badge=document.createElement("span");
     badge.className="player-meta";badge.textContent="👻 publiek";
     rij.appendChild(badge);
    }
   });
   // Publiek-strip in de lobby.
   let strip=$("rdPubliekStrip");
   const home=$("panel-home");
   if(home&&!strip){
    strip=document.createElement("div");
    strip.id="rdPubliekStrip";strip.className="rd-publiek-strip hidden";
    home.appendChild(strip);
   }
   if(strip){
    const namen=rd.publiekNamen||[];
    strip.classList.toggle("hidden",!namen.length&&!rd.mijnPubliek);
    strip.innerHTML=namen.length
     ?`👻 Publiek (${namen.length}): ${namen.map(esc).join(", ")}`
       +(rd.mijnPubliek
         ?(rd.kanMeedoen
           ?' <button type="button" id="rdWordSpeler">🪑 Er is een stoel vrij — speel mee!</button>'
           :' <span class="hint">De tafel zit vol; je stemt als geest mee.</span>')
         :"")
     :"";
    $("rdWordSpeler")?.addEventListener("click",()=>send("rdWordSpeler"));
   }
   zetLobbyMuziek(!d.game||d.game.id==="podium");
   // Presentator-stem bij spelstart/podium (alleen als aangezet).
   const g=d.game;
   if(g){
    const sleutel=g.id+":"+(g.round??0)+":"+(g.startedAt||"");
    if(sleutel!==laatsteSpelSleutel){
     laatsteSpelSleutel=sleutel;
     if(g.id==="podium"){
      const kampioen=g.ranking?.[0];
      if(kampioen)spreek(kampioen.name+" wint deze spelavond!",sleutel);
     }else if(g.round===0&&!g.revealed){
      spreek("We spelen "+({keten:"Doorfluistertekening"}[g.id]||"een nieuw spel")+"!",sleutel);
     }
    }
   }
  }catch(e){}
 };
 const basisGame=renderGame;
 renderGame=function(g){
  if(g?.id==="keten"){
   toonKeten(g);
   basisGame(g); // statusstrip, host-knoppen, onthulling eromheen
   // Basis-lagen kunnen het scherm hebben aangeraakt; zorg dat
   // ons blok vooraan blijft staan zonder canvas te wissen.
   const box=$("gameContent"),blok=$("rdKeten");
   if(box&&blok&&blok.parentElement!==box)box.prepend(blok);
   // Publiek/laatkomers zijn "meekijkers": de verbeter-laag zet dan
   // alle invoer uit, maar hun geest-stem op het album mag juist wel.
   document.querySelectorAll("[data-rd-stem]").forEach(b=>{b.disabled=false});
   return;
  }
  K=null;
  basisGame(g);
  try{
   geestUi(g);
   if(g?.id==="podium")podiumKetenKnop(g);
   if(g?.revealed)spreek("De uitslag is bekend!",g.id+":"+(g.round??0)+":"+(g.startedAt||""));
  }catch(e){}
 };
 // Klok van het keten-scherm bijwerken zonder rerender.
 setInterval(()=>{
  const g=state?.game;
  if(g?.id==="keten"&&!g.revealed){
   const klok=$("rdClock");
   if(klok&&g.endsAt){
    const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
    klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
   }
  }
 },500);
}
const RONDE_D_JS="("+rondeDClient.toString()+")();";
