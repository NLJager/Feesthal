// ============================================================
// FEESTHAL ronde I (scriptversie ad): Frank stuurt de spellen.
// "Verwijder eerst alle spellen behalve waar ben ik" +
// "O wacht teken en raad moet blijven" + daarna Mr White
// (door Frank aangegeven) + "Ik wil zelf de spellen aangeven".
// Alleen aangegeven spellen zijn zichtbaar/startbaar via UI,
// bibliotheek, avondmodus, rad, podium-stemming en instellingen:
// 🌍 Waar ben ik? · ✎ Teken & Raad · 🕵️ Mr White.
// Oude spelcode blijft slapend in de bundle (nergens bereikbaar)
// zodat Frank een spel later kan laten terugzetten.
//
// Verder: Mr White volledig (geheimen alleen server-side),
// Teken & Raad: zoom/pan, kleurenpalet, gum, vullen, woordkeuze,
// lettervakjes + hints, ieders raadpoging zichtbaar.
// ============================================================

const AANGEGEVEN_SPELLEN=["pano","draw","mrwhite"];
if(!ALL_GAME_IDS.includes("mrwhite"))ALL_GAME_IDS.push("mrwhite");
DEFAULT_TIMERS.mrwhite=90;
ROUNDS.mrwhite=3;
if(typeof ALLE_NAMEN!=="undefined")ALLE_NAMEN.mrwhite="🕵️ Mr White";

// ---------- Mr White: woordparen (eigen Nederlandse bank) ----------
// [woordA, woordB, categorie] — server kiest willekeurig welk woord
// het burgerwoord is. Puur Mr White: iedereen hetzelfde woord,
// Mr White(s) krijgen niets.
const MR_WOORDEN=[
 ["bitterbal","kroket","Borrel"],["pannenkoek","poffertjes","Eten"],
 ["hagelslag","vlokken","Ontbijt"],["haring","kibbeling","Vis"],
 ["stamppot","erwtensoep","Winterkost"],["speculaas","pepernoten","Sinterklaas"],
 ["frikandel","knakworst","Snacks"],["tompouce","millefeuille","Gebak"],
 ["stroopwafel","kniepertje","Koek"],["oliebollen","appelbeignets","Oudjaar"],
 ["vaasje","fluitje","Café"],["darten","biljarten","Café"],
 ["karaoke","dj","Feest"],["bittergarnituur","borrelplank","Borrel"],
 ["schutting","heg","Tuin"],["barbecue","vuurkorf","Tuin"],
 ["kruiwagen","steekwagen","Klus"],["boormachine","schroevendraaier","Klus"],
 ["tuinstoel","hangmat","Tuin"],["schuur","garage","Huis"],
 ["kanaal","sloot","Dorp"],["brug","sluis","Water"],
 ["bushalte","station","Onderweg"],["rotonde","kruispunt","Verkeer"],
 ["dorpshuis","sporthal","Dorp"],["tractor","maaidorser","Boerderij"],
 ["beagle","teckel","Honden"],["hondenmand","bench","Honden"],
 ["brokken","kluif","Honden"],["eend","zwaan","Dieren"],
 ["dierenarts","trimsalon","Dieren"],["voetbal","zaalvoetbal","Sport"],
 ["schaatsen","skeeleren","Sport"],["klaverjassen","bridgen","Kaarten"],
 ["vissen","jagen","Buiten"],["camping","caravan","Vakantie"],
 ["tent","camper","Vakantie"],["regenjas","paraplu","Weer"],
 ["sneeuwbal","ijspegel","Winter"],["agenda","dagboek","Werk"],
 ["vergadering","pauze","Werk"],["schoolplein","sportveld","School"],
 ["fiets","brommer","Verkeer"],["bakfiets","aanhanger","Verkeer"],
 ["windmolen","vuurtoren","Nederland"],["tulp","narcis","Bloemen"],
 ["kaasmarkt","visafslag","Markt"],["kermis","braderie","Dorp"],
 ["geheime zender","piratenradio","Klazienaveen"],
 ["turf","veen","Klazienaveen"],["Bruno","buurhond","Klazienaveen"],
 ["Klazienaveen","Zwartemeer","Klazienaveen"],
 ["kerstboom","kerststal","Kerst"],["vuurwerk","sterretjes","Oudjaar"],
 ["schaatsbaan","ijsbaan","Winter"],["zwembad","strandmeer","Zomer"],
 ["gitaar","accordeon","Muziek"],["trompet","saxofoon","Muziek"],
 ["bioscoop","theater","Uitgaan"],["museum","bibliotheek","Uitgaan"],
 ["supermarkt","bakker","Winkels"],["slager","groenteboer","Winkels"],
 ["kapper","schoonheidssalon","Verzorging"],["tandarts","huisarts","Zorg"],
 ["vliegtuig","helikopter","Vervoer"],["trein","metro","Vervoer"],
 ["boot","kano","Water"],["zeilen","surfen","Water"],
 ["berg","heuvel","Natuur"],["bos","park","Natuur"],
 ["strand","duinen","Natuur"],["meer","rivier","Water"],
 ["kasteel","paleis","Gebouwen"],["kerk","moskee","Gebouwen"],
 ["hotel","bed and breakfast","Vakantie"],["hostel","jeugdherberg","Vakantie"],
 ["pizza","pasta","Eten"],["sushi","poke bowl","Eten"],
 ["hamburger","hotdog","Snacks"],["patat","aardappelschijfjes","Snacks"],
 ["koffie","thee","Drank"],["cappuccino","latte","Drank"],
 ["wijn","champagne","Drank"],["jenever","likeur","Drank"],
 ["voetbalstadion","racecircuit","Sport"],["tennis","padel","Sport"],
 ["hardlopen","wielrennen","Sport"],["zwemmen","waterpolo","Sport"],
];

function mrNormaliseer(v){
 return String(v||"").trim().toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .replace(/^(de|het|een)\s+/,"").replace(/[^a-z0-9 ]/g,"").trim();
}
function mrEditAfstand(a,b){
 const m=a.length,n=b.length;
 if(Math.abs(m-n)>1)return 9;
 const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
 for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 return d[m][n];
}

// ---------- Server: Mr White + Teken & Raad verbeteringen ----------
Object.assign(FeesthalRoom.prototype,{
 mrStart(){
  const ids=this.connectedIds();
  if(ids.length<4){
   this.meerSay?.("🕵️ Mr White kan vanaf 4 spelers. Nodig nog iemand uit!");
   return false;
  }
  this.freshStartIfNeeded();
  this.data.gameStarted=true;
  this.mr={gebruikt:[],scores:{}};
  this.mrWoord(0);
  return true;
 },
 mrWoord(n){
  const ids=this.connectedIds();
  const vrij=MR_WOORDEN.map((_,i)=>i).filter(i=>!this.mr.gebruikt.includes(i));
  const pool=vrij.length?vrij:MR_WOORDEN.map((_,i)=>i);
  const idx=pool[Math.floor(Math.random()*pool.length)];
  this.mr.gebruikt.push(idx);
  const paar=MR_WOORDEN[idx];
  const woord=Math.random()<.5?paar[0]:paar[1];
  const aantalWhite=ids.length>=8?2:1;
  const geschud=shuffle(ids);
  const whites=geschud.slice(0,aantalWhite);
  const rollen={};
  for(const id of ids)rollen[id]=whites.includes(id)?"mrwhite":"burger";
  // Startspeler is nooit Mr White (huisregel, staat in de uitleg).
  const starters=ids.filter(id=>rollen[id]!=="mrwhite");
  const start=starters[Math.floor(Math.random()*starters.length)];
  const volgorde=[];
  let pos=ids.indexOf(start);
  for(let i=0;i<ids.length;i++){volgorde.push(ids[pos%ids.length]);pos++}
  this.mr.woord=woord;this.mr.rollen=rollen;this.mr.categorie=paar[2];this.mr.paar=paar;
  const nu=Date.now();
  this.data.game={id:"mrwhite",phase:"playing",mrFase:"onthullen",
   round:n,total:this.roundsFor("mrwhite"),participants:ids,
   levend:Object.fromEntries(ids.map(id=>[id,true])),aantalWhites:aantalWhite,
   volgorde,beurt:0,hintRonde:1,hints:[],klaar:{},stemmen:{},
   stemTeller:0,gelijkspel:null,herstemming:false,stemRondesZonderUit:0,
   afgevallen:[],laatsteUit:null,poging:null,winnaar:null,
   guesses:{},results:{},revealed:false,startedAt:nu,endsAt:nu+45000};
 },
 mrLevenden(g){return g.participants.filter(id=>g.levend[id])},
 mrVerbondenLevenden(g){
  return this.mrLevenden(g).filter(id=>this.data.players[id]?.connected);
 },
 mrNaarHints(g){
  g.mrFase="hints";g.beurt=0;g.klaar={};
  // Beurt begint bij eerste levende in de volgorde.
  while(g.beurt<g.volgorde.length&&!g.levend[g.volgorde[g.beurt]])g.beurt++;
  g.endsAt=Date.now()+45000;
 },
 mrNaarDiscussie(g){
  g.mrFase="discussie";g.klaar={};
  g.endsAt=Date.now()+90000;
 },
 mrNaarStemmen(g){
  g.mrFase="stemmen";g.stemmen={};g.stemTeller=0;
  g.endsAt=Date.now()+60000;
 },
 mrWinCheck(g){
  const levend=this.mrLevenden(g);
  const whites=levend.filter(id=>this.mr.rollen[id]==="mrwhite");
  const burgers=levend.filter(id=>this.mr.rollen[id]==="burger");
  if(!whites.length)return "burgers";
  if(burgers.length<=1)return "mrwhite-overleefd";
  return null;
 },
 mrEindePartij(g,winnaar){
  g.winnaar=winnaar;g.mrFase="einde";g.revealed=true;g.endsAt=null;
  g.woord=this.mr.woord;g.categorie=this.mr.categorie;
  g.rollen={...this.mr.rollen};
  const personal={};
  for(const id of g.participants){
   let pts=0;
   if(winnaar==="burgers"&&this.mr.rollen[id]==="burger")pts=200;
   if(winnaar==="mrwhite-overleefd"&&this.mr.rollen[id]==="mrwhite"&&g.levend[id])pts=600;
   if(winnaar==="mrwhite-geraden"&&g.poging?.id===id&&g.poging.correct)pts=600;
   personal[id]=pts;
   g.results[id]={points:pts,rol:this.mr.rollen[id]};
  }
  this.award(g,personal,this.data.settings.games.mrwhite||{});
 },
 mrTally(g){
  const telling={};
  for(const [stemmer,doel] of Object.entries(g.stemmen)){
   if(!g.levend[stemmer]||!g.levend[doel])continue;
   telling[doel]=(telling[doel]||0)+1;
  }
  const max=Math.max(0,...Object.values(telling));
  const top=Object.keys(telling).filter(id=>telling[id]===max&&max>0);
  g.laatsteTelling=telling;
  if(top.length!==1){
   if(!g.herstemming&&top.length>1){
    g.herstemming=true;g.gelijkspel=top;g.stemmen={};g.stemTeller=0;
    g.mrFase="stemmen";g.endsAt=Date.now()+45000;
    return;
   }
   // Tweede gelijkspel: niemand eruit, nieuwe hintronde.
   g.herstemming=false;g.gelijkspel=null;g.laatsteUit=null;
   g.stemRondesZonderUit=(g.stemRondesZonderUit||0)+1;
   if(g.stemRondesZonderUit>=3){this.mrEindePartij(g,"gelijkspel");return}
   g.hintRonde++;this.mrNaarHints(g);return;
  }
  g.herstemming=false;g.gelijkspel=null;g.stemRondesZonderUit=0;
  const uit=top[0];
  g.levend[uit]=false;
  const rol=this.mr.rollen[uit];
  g.afgevallen.push({id:uit,rol,hintRonde:g.hintRonde});
  g.laatsteUit={id:uit,rol};
  if(rol==="mrwhite"){
   g.mrFase="raden";g.poging=null;g.endsAt=Date.now()+30000;
   return;
  }
  g.mrFase="eliminatie";g.endsAt=null;
 },
 async mrMessage(p,id,me,fail){
  const g=this.data.game;
  if(p.type==="startGame"&&p.gameId==="mrwhite"){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   this.mrStart();
   return true;
  }
  if(g?.id!=="mrwhite")return false;
  if(p.type==="mrKlaar"){
   if(!g.participants.includes(id))return true;
   if(g.mrFase==="onthullen"){
    g.klaar[id]=true;
    const live=g.participants.filter(x=>this.data.players[x]?.connected);
    if(live.every(x=>g.klaar[x]))this.mrNaarHints(g);
    return true;
   }
   if(g.mrFase==="discussie"&&g.levend[id]){
    g.klaar[id]=true;
    const levend=this.mrVerbondenLevenden(g);
    const klaar=levend.filter(x=>g.klaar[x]).length;
    if(klaar>levend.length/2)this.mrNaarStemmen(g);
    return true;
   }
   return true;
  }
  if(p.type==="mrHint"){
   if(g.mrFase!=="hints")return true;
   const aanBeurt=g.volgorde[g.beurt];
   if(id!==aanBeurt)return true;
   const hint=String(p.tekst||"").trim().slice(0,24);
   if(!hint||/\s/.test(hint)){fail("Geef precies één hintwoord, zonder spaties.");return true}
   const norm=mrNormaliseer(hint),woordNorm=mrNormaliseer(this.mr.woord);
   if(norm===woordNorm||(norm.length>=4&&(woordNorm.includes(norm)||norm.includes(woordNorm)))){
    fail("Dat is (bijna) het geheime woord zelf. Kies een andere hint.");return true;
   }
   if(g.hints.some(h=>mrNormaliseer(h.tekst)===norm)){
    fail("Die hint is al gegeven. Verzin een nieuwe.");return true;
   }
   g.hints.push({id,tekst:hint,hintRonde:g.hintRonde});
   this.mrVolgendeBeurt(g);
   return true;
  }
  if(p.type==="mrStem"){
   if(g.mrFase!=="stemmen"||!g.levend[id])return true;
   const doel=String(p.doel||"");
   if(!g.levend[doel]||doel===id)return true;
   if(g.herstemming&&g.gelijkspel&&!g.gelijkspel.includes(doel))return true;
   if(g.herstemming&&g.gelijkspel?.includes(id))return true;
   g.stemmen[id]=doel;
   g.stemTeller=Object.keys(g.stemmen).length;
   const stemmers=this.mrVerbondenLevenden(g)
    .filter(x=>!(g.herstemming&&g.gelijkspel?.includes(x)));
   if(stemmers.length&&stemmers.every(x=>g.stemmen[x]))this.mrTally(g);
   return true;
  }
  if(p.type==="mrRaad"){
   if(g.mrFase!=="raden"||g.laatsteUit?.id!==id)return true;
   const poging=String(p.tekst||"").trim().slice(0,40);
   const norm=mrNormaliseer(poging),woordNorm=mrNormaliseer(this.mr.woord);
   const partner=mrNormaliseer(this.mr.paar?.find(w=>mrNormaliseer(w)!==woordNorm)||"");
   const stam=s=>s.replace(/(en|s)$/,"");
   const correct=norm===woordNorm
    ||stam(norm)===stam(woordNorm)
    ||(woordNorm.length>=6&&mrEditAfstand(norm,woordNorm)<=1);
   g.poging={id,tekst:poging,correct};
   if(correct)this.mrEindePartij(g,"mrwhite-geraden");
   else{
    const win=this.mrWinCheck(g);
    if(win)this.mrEindePartij(g,win);
    else{g.mrFase="eliminatie";g.endsAt=null}
   }
   return true;
  }
  if(!me.host)return false;
  if(p.type==="mrVerder"){
   if(g.mrFase==="onthullen"){this.mrNaarHints(g);return true}
   if(g.mrFase==="hints"){this.mrNaarDiscussie(g);return true}
   if(g.mrFase==="discussie"){this.mrNaarStemmen(g);return true}
   if(g.mrFase==="stemmen"){this.mrTally(g);return true}
   if(g.mrFase==="eliminatie"){
    const win=this.mrWinCheck(g);
    if(win)this.mrEindePartij(g,win);
    else{g.hintRonde++;this.mrNaarHints(g)}
    return true;
   }
   return true;
  }
  if(p.type==="mrVolgende"){
   if(g.mrFase!=="einde")return true;
   if(this.goalDone()||g.round+1>=this.roundsFor("mrwhite"))this.makePodium();
   else if(this.connectedIds().length<4){
    // Te weinig spelers over: geen partij met 1-3 man starten.
    this.data.game=null;this.data.gameStarted=false;
    if(this.mrFeesthalSay)this.mrFeesthalSay("🧹 Henk de Hausmeister: Mr White heeft minstens 4 spelers nodig. Nodig nog iemand uit aan tafel!");
   }
   else this.mrWoord(g.round+1);
   return true;
  }
  return false;
 },
 mrVolgendeBeurt(g){
  g.beurt++;
  while(g.beurt<g.volgorde.length&&!g.levend[g.volgorde[g.beurt]])g.beurt++;
  if(g.beurt>=g.volgorde.length){this.mrNaarDiscussie(g);return}
  g.endsAt=Date.now()+45000;
 },
});

// Teken & Raad: woordkeuze voor de tekenaar (3 woorden).
const riBaseStartDraw=FeesthalRoom.prototype.startDraw;
FeesthalRoom.prototype.startDraw=function(round,prev){
 riBaseStartDraw.call(this,round,prev);
 const g=this.data.game;
 if(!g||g.id!=="draw")return;
 const gebruikt=new Set(g.usedWords||[]);
 const opties=[{word:g.secretWord,category:g.category}];
 const rest=shuffle(DRAW_WORDS.filter(w=>!gebruikt.has(w.word)));
 for(const w of rest){if(opties.length>=3)break;opties.push(w)}
 g.keuze=shuffle(opties);
 // Spel start direct (geen wachttijd); tekenaar mag in de eerste
 // 20 seconden, vóór de eerste lijn/poging, nog wisselen van woord.
 g.gekozen=true;
 g.keuzeTot=Date.now()+20000;
 g.guessFeed=[];
};

// State per kijker: Mr White-geheimen + teken-hint/feed redigeren.
const riBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=riBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="mrwhite"&&this.mr){
  const rol=this.mr.rollen?.[viewerId];
  g.benWhite=rol==="mrwhite";
  g.mijnWoord=rol==="burger"?this.mr.woord:null;
  g.doetMee=g.participants.includes(viewerId);
  if(g.mrFase!=="einde"){delete g.woord;delete g.rollen;delete g.categorie}
  g.stemmen=g.stemmen?.[viewerId]?{[viewerId]:g.stemmen[viewerId]}:{};
 }
 if(g?.id==="draw"){
  const echt=this.data.game;
  if(echt&&viewerId!==echt.drawerId){delete g.keuze}
  if(echt?.secretWord&&!g.revealed){
   // Lettervakjes + geleidelijke hints voor raders.
   const woord=echt.secretWord;
   const totaal=Math.max(1,(echt.endsAt||0)-(echt.startedAt||0));
   const deel=Math.min(1,Math.max(0,(Date.now()-(echt.startedAt||Date.now()))/totaal));
   const letters=[...woord];
   g.letterHint=letters.map((ch,i)=>{
    if(ch===" ")return " ";
    if(deel>0.75&&(i===0||i===letters.length-1))return ch;
    if(deel>0.5&&i===0)return ch;
    return "_";
   }).join(" ");
   g.aantalLetters=letters.filter(c=>c!==" ").length;
   g.aantalWoorden=woord.trim().split(/\s+/).length;
  }
  // Ieders raadpoging zichtbaar; het juiste woord alleen voor de
  // tekenaar en na onthulling (anders lekt het antwoord).
  if(Array.isArray(g.guessFeed)&&!g.revealed&&viewerId!==g.drawerId){
   g.guessFeed=g.guessFeed.map(f=>f.correct?{...f,tekst:null}:f);
  }
 }
 return m;
};

// Alarm: Mr White-fasen + teken-keuze timeout.
const riBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 const g=this.data?.game;
 if(g?.id==="mrwhite"&&!g.revealed&&g.endsAt&&Date.now()>=g.endsAt){
  if(g.mrFase==="onthullen")this.mrNaarHints(g);
  else if(g.mrFase==="hints"){
   const aanBeurt=g.volgorde[g.beurt];
   if(aanBeurt&&g.levend[aanBeurt])
    g.hints.push({id:aanBeurt,tekst:"—",hintRonde:g.hintRonde});
   this.mrVolgendeBeurt(g);
  }
  else if(g.mrFase==="discussie")this.mrNaarStemmen(g);
  else if(g.mrFase==="stemmen")this.mrTally(g);
  else if(g.mrFase==="raden"){
   g.poging={id:g.laatsteUit?.id,tekst:"(geen poging)",correct:false};
   const win=this.mrWinCheck(g);
   if(win)this.mrEindePartij(g,win);
   else{g.mrFase="eliminatie";g.endsAt=null}
  }
  return this.commit();
 }
 if(g?.id==="draw"&&!g.gekozen&&g.keuze?.length&&Date.now()>=g.endsAt){
  this.riKiesWoord(g,g.keuze[0]);
  return this.commit();
 }
 return riBaseAlarm.call(this);
};
FeesthalRoom.prototype.riKiesWoord=function(g,keuze){
 g.secretWord=keuze.word;g.category=keuze.category;
 g.gekozen=true;delete g.keuze;delete g.keuzeTot;
 g.usedWords=[...(g.usedWords||[]),keuze.word];
};

// Berichten: Mr White, teken-keuze, vullen, raad-feed.
const riBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 // Pauze geldt ook voor Mr White/tekenen (deze wrapper zit buiten de keten).
 if(p&&me&&this.data?.game?.pausedAt&&!["chat","reactie","profiel","hervat","pause"].includes(p.type)){
  fail("Het spel is gepauzeerd door de partyleader.");return;
 }
 if(p&&me&&typeof this.mrMessage==="function"){
  if(await this.mrMessage(p,id,me,fail))return this.commit();
 }
 if(p&&me&&g?.id==="draw"){
  if(p.type==="drawPick"&&id===g.drawerId&&Array.isArray(g.keuze)
   &&Date.now()<(g.keuzeTot||0)&&!this.strokes.length
   &&!Object.keys(g.guesses||{}).length&&!(g.guessFeed||[]).length){
   const keuze=g.keuze.find(k=>k.word===p.word)||g.keuze[0];
   this.riKiesWoord(g,keuze);
   return this.commit();
  }

  if(p.type==="drawFill"&&id===g.drawerId&&g.phase==="playing"&&!g.revealed&&this.strokes.length<150){
   const kleur=/^#[0-9a-fA-F]{6}$/.test(p.color||"")?p.color:"#ffffff";
   const stroke={playerId:id,fill:kleur,color:kleur,width:1,points:[[0,0],[1,1]]};
   this.strokes.push(stroke);
   this.broadcast({type:"drawStroke",stroke});
   return this.commit();
  }
  if(p.type==="drawGuess"&&g.phase==="playing"&&!g.revealed&&g.guessers.includes(id)&&!g.guesses[id]){
   const word=String(p.word||"").trim().slice(0,50);
   if(!word)return;
   const correct=normalizeWord(word)===normalizeWord(g.secretWord);
   g.guessFeed=[...(g.guessFeed||[]),
    {id,name:me.name,tekst:word,correct,at:Date.now()}].slice(-60);
   if(!correct){
    const bijna=mrEditAfstand(normalizeWord(word),normalizeWord(g.secretWord))<=2;
    try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",status:"rejected",
     message:bijna?"🔥 Bijna! Je zit er heel dichtbij.":"Nog niet goed. Probeer nog eens!"}))}catch{}
    return this.commit();
   }
   const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
   g.guesses[id]=true;g.results[id]=pts;
   g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
   try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",status:"accepted",
    message:"Goed geraden! Je verdient "+pts+" punten."}))}catch{}
   await this.autoReveal();
   return this.commit();
  }
 }
 return riBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: /ronde-i.js ----------
function rondeIClient(){
 const TOEGESTAAN=["pano","draw","mrwhite"];
 const st=document.createElement("style");
 st.textContent=`
 .ri-feed{flex:none;max-height:118px;overflow-y:auto;margin-top:8px;
  display:flex;flex-direction:column;gap:4px}
 .ri-feed div{padding:6px 10px;border-radius:10px;background:#ffffff14;
  font-size:14px}
 .ri-feed .ri-goed{background:#14532dcc;color:#dcfce7;font-weight:800}
 .ri-letters{font-size:24px;font-weight:900;letter-spacing:3px;
  text-align:center;margin:6px 0;font-variant-numeric:tabular-nums}
 .ri-palet{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
 .ri-palet button{width:40px;height:40px;min-height:40px;padding:0;
  border-radius:12px;border:2px solid #ffffff55}
 .ri-palet button.ri-gekozen{border-color:#fff;box-shadow:0 0 0 3px #0009}
 .ri-canvaswrap{position:relative;overflow:hidden;border-radius:16px;
  flex:1 1 auto;min-height:120px;background:#fff}
 .ri-canvaswrap #drawCanvas{width:100%!important;height:100%!important;
  margin:0!important;transform-origin:0 0}
 .ri-zoom{position:absolute;right:8px;bottom:8px;display:flex;gap:6px;z-index:5}
 .ri-zoom button{width:44px;height:44px;min-height:44px;padding:0;
  border-radius:12px;background:#10121bcc;color:#fff;
  border:1px solid #ffffff55;font-size:18px}
 .ri-keuze{display:grid;gap:10px;margin-top:12px}
 .ri-keuze button{min-height:60px;font-size:19px}
 .ri-kaart{margin:14px 0;padding:26px 16px;border-radius:20px;
  text-align:center;background:linear-gradient(160deg,#1f2937,#111827);
  color:#fff;border:2px solid #ffffff44;user-select:none;
  -webkit-user-select:none;-webkit-touch-callout:none;touch-action:none}
 .ri-kaart .ri-woord{font-size:34px;font-weight:900;min-height:44px}
 .ri-hints{display:flex;flex-direction:column;gap:5px;margin:10px 0;
  max-height:34dvh;overflow-y:auto}
 .ri-hints div{padding:7px 11px;border-radius:11px;background:#ffffff14}
 .ri-hints .ri-beurt{outline:2px solid var(--lq-a,#ff7a00);font-weight:850}
 .ri-stem{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
 .ri-stem button{min-height:56px;font-size:16px}
 `;
 document.head.appendChild(st);

 const spelIdVanTegel=t=>{
  if(t.dataset?.game)return t.dataset.game;
  const knop=t.querySelector?.("button[id]");
  if(!knop)return "";
  return ({startHigher:"higher",startGeo:"geo",startDraw:"draw",
   startEstimate:"estimate",startPano:"pano"})[knop.id]
   ||knop.id.replace(/^start_?/,"").toLowerCase();
 };
 // Bibliotheek: alleen aangegeven spellen + Mr White-tegel.
 try{
  document.querySelectorAll("#panel-games .game-tile").forEach(t=>{
   if(!TOEGESTAAN.includes(spelIdVanTegel(t)))t.remove();
  });
  // Categoriechips zijn overbodig met drie spellen.
  document.querySelectorAll("#panel-games .es-segment").forEach(n=>n.remove());
  const raster=$("esSpelRaster");
  if(raster&&!$("start_mrwhite")){
   const t=document.createElement("div");
   t.className="game-tile lq-spelkaart";t.dataset.game="mrwhite";
   t.innerHTML=`<span class="lq-spelbeeld"><svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mr White"><rect width="200" height="110" fill="#111827"/><circle cx="100" cy="46" r="24" fill="#f8fafc"/><rect x="62" y="72" width="76" height="30" rx="14" fill="#f8fafc"/><rect x="70" y="34" width="60" height="10" rx="5" fill="#111827"/><text x="150" y="40" font-size="30">🕵️</text></svg></span>
    <div class="lq-speltekst"><h3>🕵️ Mr White</h3>
    <p>Iedereen kent het geheime woord, behalve Mr White. Geef hints, discussieer en stem hem eruit — maar pas op dat hij het woord niet raadt!</p>
    <span class="lq-spelmeta">👥 4–12 spelers · hints + stemmen · ±15 min</span></div>
    <button id="start_mrwhite" class="hidden">Start</button>`;
   raster.appendChild(t);
   t.addEventListener("click",()=>{
    const me=state?.players?.find(p=>p.id===playerId);
    if(me?.host)send("startGame",{gameId:"mrwhite"});
    else{
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Vraag hem of haar om Mr White te starten!";
    }
   });
  }
  // Instellingen per spel: alleen aangegeven spellen.
  const admin=$("adminGame");
  if(admin){
   [...admin.options].forEach(o=>{if(!TOEGESTAAN.includes(o.value))o.remove()});
   if(![...admin.options].some(o=>o.value==="mrwhite"))
    admin.add(new Option("🕵️ Mr White","mrwhite"));
   if(!TOEGESTAAN.includes(admin.value))admin.value="pano";
  }
  // Eigen vragen hoorden bij verwijderde spellen; het kamerslot blijft.
  const ft=$("ftKaart");
  if(ft){
   ft.querySelectorAll("h2,#ftEigenHint,#ftEigenForm,#ftEigenLijst")
    .forEach(n=>n.remove());
   const kop=ft.querySelector(".eyebrow");
   if(kop)kop.textContent="🔐 Kamer op slot";
  }
  const hint=document.querySelector("#panel-games .hint");
  if(hint)hint.textContent="Drie spellen, gekozen door Frank. Tik op een spel om te starten (partyleader).";
 }catch(e){}

 // Mr White startknop alleen voor host (tegel zelf is klikbaar).
 const riBaseState=renderState;
 renderState=function(d){
  riBaseState(d);
  const me=(d.players||[]).find(p=>p.id===playerId);
  const b=$("start_mrwhite");
  if(b)b.classList.toggle("hidden",!(me&&me.host));
 };

 // ---------- Teken & Raad: zoom, tools, feed, letters, keuze ----------
 let zoom={s:1,x:0,y:0},zoomRonde=null;
 const pasZoomToe=()=>{
  const c=$("drawCanvas");if(!c)return;
  // Pan begrenzen: bord kan nooit helemaal uit beeld schuiven.
  const w=c.parentElement?.clientWidth||c.clientWidth||0;
  const h=c.parentElement?.clientHeight||c.clientHeight||0;
  if(w&&h){
   zoom.x=Math.min(0,Math.max(w-w*zoom.s,zoom.x));
   zoom.y=Math.min(0,Math.max(h-h*zoom.s,zoom.y));
  }
  c.style.transform=`translate(${zoom.x}px,${zoom.y}px) scale(${zoom.s})`;
 };
 const riBasePaint=typeof paintDrawStroke==="function"?paintDrawStroke:null;
 if(riBasePaint){
  paintDrawStroke=function(stroke){
   const c=$("drawCanvas");if(!c)return;
   if(stroke?.fill){
    const ctx=c.getContext("2d");
    ctx.fillStyle=stroke.fill;ctx.fillRect(0,0,c.width,c.height);
    return;
   }
   riBasePaint(stroke);
  };
 }
 function tekenVerbeter(g){
  const canvas=$("drawCanvas");if(!canvas)return;
  // Nieuwe ronde (of nieuwe tekenaar): zoom altijd terug naar normaal,
  // zodat niemand ingezoomd aan een leeg bord begint.
  const rondeSleutel=(g.round??"")+"|"+(g.drawerId||"");
  if(zoomRonde!==rondeSleutel){zoomRonde=rondeSleutel;zoom={s:1,x:0,y:0}}
  const me=state?.players?.find(p=>p.id===playerId);
  const drawer=playerId===g.drawerId;
  // Canvas in een wrap voor zoom/pan (CSS-transform: coördinaten
  // blijven genormaliseerd, dus iedereen ziet dezelfde lijnen).
  if(!canvas.parentElement?.classList?.contains("ri-canvaswrap")){
   const wrap=document.createElement("div");wrap.className="ri-canvaswrap";
   canvas.parentElement.insertBefore(wrap,canvas);
   wrap.appendChild(canvas);
   const zb=document.createElement("div");zb.className="ri-zoom";
   zb.innerHTML=`<button type="button" id="riZoomUit" aria-label="Uitzoomen">−</button>
    <button type="button" id="riZoomReset" aria-label="Zoom resetten">⌂</button>
    <button type="button" id="riZoomIn" aria-label="Inzoomen">+</button>`;
   wrap.appendChild(zb);
   const zetZoom=s=>{
    const oudS=zoom.s;
    zoom.s=Math.max(1,Math.min(4,s));
    if(zoom.s===1){zoom.x=0;zoom.y=0}
    else{
     // Zoom naar het midden van het bord, niet naar de hoek.
     const w=wrap.clientWidth||0,h=wrap.clientHeight||0;
     zoom.x=w/2-(w/2-zoom.x)*(zoom.s/oudS);
     zoom.y=h/2-(h/2-zoom.y)*(zoom.s/oudS);
    }
    pasZoomToe();
   };
   zb.querySelector("#riZoomIn").onclick=()=>zetZoom(zoom.s*1.4);
   zb.querySelector("#riZoomUit").onclick=()=>zetZoom(zoom.s/1.4);
   zb.querySelector("#riZoomReset").onclick=()=>zetZoom(1);
   // Pinch-zoom + pan met twee vingers; één vinger tekent (tekenaar)
   // of pant als er ingezoomd is (kijkers).
   const pointers=new Map();let pinch=null,pan=null;
   canvas.addEventListener("pointerdown",e=>{
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){
     const [a,b]=[...pointers.values()];
     pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:zoom.s,
      mx:(a.x+b.x)/2,my:(a.y+b.y)/2,x:zoom.x,y:zoom.y};
     pan=null;
    }else if(!drawer&&zoom.s>1){
     pan={x:e.clientX,y:e.clientY,zx:zoom.x,zy:zoom.y};
    }
   },true);
   canvas.addEventListener("pointermove",e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&pointers.size===2){
     const [a,b]=[...pointers.values()];
     const d=Math.hypot(a.x-b.x,a.y-b.y);
     zoom.s=Math.max(1,Math.min(4,pinch.s*d/Math.max(1,pinch.d)));
     zoom.x=pinch.x+((a.x+b.x)/2-pinch.mx);
     zoom.y=pinch.y+((a.y+b.y)/2-pinch.my);
     if(zoom.s===1){zoom.x=0;zoom.y=0}
     pasZoomToe();
    }else if(pan){
     zoom.x=pan.zx+(e.clientX-pan.x);
     zoom.y=pan.zy+(e.clientY-pan.y);
     pasZoomToe();
    }
   },true);
   const los=e=>{pointers.delete(e.pointerId);if(pointers.size<2)pinch=null;pan=null};
   canvas.addEventListener("pointerup",los,true);
   canvas.addEventListener("pointercancel",los,true);
   canvas.addEventListener("wheel",e=>{
    e.preventDefault();
    zetZoom(zoom.s*(e.deltaY<0?1.15:0.87));
   },{passive:false});
  }
  pasZoomToe();
  // Lettervakjes + aantal letters: alleen voor raders.
  if(!drawer&&!g.revealed&&g.letterHint&&!$("riLetters")){
   const d=document.createElement("div");
   d.id="riLetters";d.className="ri-letters";
   d.textContent=g.letterHint;
   d.title=(g.aantalLetters||"")+" letters";
   canvas.parentElement.after(d);
   const sub=document.createElement("p");
   sub.className="hint";sub.style.textAlign="center";sub.style.margin="0";
   sub.textContent=(g.aantalLetters||0)+" letters"
    +((g.aantalWoorden||1)>1?" · "+g.aantalWoorden+" woorden":"")
    +" · categorie: "+(g.category||"");
   d.after(sub);
  }
  // Ieders raadpoging zichtbaar.
  if(Array.isArray(g.guessFeed)&&g.guessFeed.length&&!$("riFeed")){
   const feed=document.createElement("div");
   feed.id="riFeed";feed.className="ri-feed";
   feed.innerHTML=g.guessFeed.slice(-60).map(f=>
    `<div class="${f.correct?"ri-goed":""}">${escapeHtml(f.name||"Speler")}: `
    +(f.correct?(f.tekst?escapeHtml(f.tekst)+" ✓ goed!":"✓ goed geraden!")
      :escapeHtml(f.tekst||""))+"</div>").join("");
   const status=$("drawStatus");
   if(status)status.after(feed);else canvas.parentElement.after(feed);
   feed.scrollTop=feed.scrollHeight;
  }
  // Woordkeuze: tekenaar mag nog wisselen vóór de eerste lijn.
  if(drawer&&!g.revealed&&Array.isArray(g.keuze)&&g.keuze.length>1
   &&!(g.strokes||[]).length&&!$("riKeuzeBalk")){
   const balk=document.createElement("div");
   balk.id="riKeuzeBalk";balk.className="ri-palet";
   balk.innerHTML="<span style=\"align-self:center;font-weight:800\">Woord:</span>"
    +g.keuze.map(k=>`<button type="button" data-wissel="${escapeHtml(k.word)}"
      style="width:auto;padding:0 12px;min-height:44px;background:#ffffff22;color:inherit;font-weight:800">${escapeHtml(k.word)}</button>`).join("");
   canvas.parentElement.before(balk);
   balk.querySelectorAll("[data-wissel]").forEach(b=>
    b.onclick=()=>send("drawPick",{word:b.dataset.wissel}));
  }
  // Tekenaar-tools: palet, gum, vullen.
  if(drawer&&!g.revealed&&g.gekozen!==false&&!$("riPalet")){
   const kleuren=["#202331","#e11d48","#f97316","#facc15","#22c55e",
    "#0ea5e9","#2563eb","#9333ea","#ec4899","#92400e","#ffffff"];
   const palet=document.createElement("div");
   palet.id="riPalet";palet.className="ri-palet";
   palet.innerHTML=kLeurenHtml(kleuren)
    +`<button type="button" id="riGum" aria-label="Gum" title="Gum" style="background:#fff;font-size:19px">🧽</button>
      <button type="button" id="riVul" aria-label="Vul het bord met de gekozen kleur" title="Vul het bord met de gekozen kleur" style="background:#e2e8f0;font-size:19px">🪣</button>`;
   const rij=document.querySelector(".es-tekenrij")||$("drawUndo")?.parentElement;
   if(rij)rij.before(palet);
   const kies=k=>{
    const input=$("drawColor");if(input)input.value=k;
    palet.querySelectorAll("[data-kleur]").forEach(b=>
     b.classList.toggle("ri-gekozen",b.dataset.kleur===k));
   };
   palet.querySelectorAll("[data-kleur]").forEach(b=>
    b.onclick=()=>kies(b.dataset.kleur));
   $("riGum").onclick=()=>{kies("#ffffff");
    const w=$("drawWidth");if(w)w.value="11"};
   $("riVul").onclick=()=>{
    const k=$("drawColor")?.value||"#ffffff";
    send("drawFill",{color:k});
    paintDrawStroke({fill:k});
   };
   kies($("drawColor")?.value||"#202331");
  }
  function kLeurenHtml(kleuren){
   return kleuren.map(k=>
    `<button type="button" data-kleur="${k}" aria-label="Kleur ${k}" style="background:${k}"></button>`).join("");
  }
 }
 function tekenKeuze(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const drawer=playerId===g.drawerId;
  const drawerName=state?.players?.find(p=>p.id===g.drawerId)?.name||"De tekenaar";
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  $("gameContent").innerHTML=`
   <div class="eyebrow">Teken & Raad · Ronde ${g.round+1} / ${g.total||5}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
   <div class="game-stage">
    <h2>${drawer?"Kies je woord ✎":escapeHtml(drawerName)+" kiest een woord…"}</h2>
    <p class="hint">${drawer?"Kies iets dat je leuk kunt tekenen. De rest ziet alleen de categorie en het aantal letters."
     :"Even geduld, het tekenen begint zo."}</p>
    ${drawer&&Array.isArray(g.keuze)?`<div class="ri-keuze">
     ${g.keuze.map(k=>`<button type="button" data-woord="${escapeHtml(k.word)}">${escapeHtml(k.word)} <small>· ${escapeHtml(k.category||"")}</small></button>`).join("")}
    </div>`:""}
    <p id="riKeuzeKlok" class="eyebrow"></p>
   </div>`;
  document.querySelectorAll("[data-woord]").forEach(b=>
   b.onclick=()=>send("drawPick",{word:b.dataset.woord}));
  const klok=$("riKeuzeKlok");
  if(klok)klok.textContent="Nog "+Math.max(0,Math.ceil(((g.endsAt||Date.now())-Date.now())/1000))+" seconden";
 }

 // ---------- Mr White scherm ----------
 function mrScherm(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const host=!!me?.host;
  const naam=id=>state?.players?.find(p=>p.id===id)?.name||"Speler";
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  const hintsHtml=()=>{
   const perSpeler=g.volgorde.map(id=>{
    const eigen=g.hints.filter(h=>h.id===id);
    const beurt=g.mrFase==="hints"&&g.volgorde[g.beurt]===id;
    return `<div class="${beurt?"ri-beurt":""}">${g.levend[id]?"":"💀 "}<strong>${escapeHtml(naam(id))}</strong>${id===playerId?" (jij)":""}: `
     +(eigen.length?eigen.map(h=>escapeHtml(h.tekst)).join(" · "):"<em>nog geen hint</em>")
     +(beurt?" ← aan de beurt":"")+"</div>";
   }).join("");
   return `<div class="ri-hints">${perSpeler}</div>`;
  };
  const kaartHtml=()=>{
   if(!g.doetMee)return `<p class="hint">Je kijkt mee als publiek. Mond houden, niet seinen 😉</p>`;
   const inhoud=g.benWhite
    ?"🕵️ Jij bent Mr White!<br><small>Je hebt geen woord. Luister goed en bluf mee.</small>"
    :"Jouw woord:<br>"+escapeHtml(g.mijnWoord||"");
   return `<div class="ri-kaart" id="riKaart" role="button" aria-label="Houd ingedrukt om je kaart te zien">
     <div class="hint" style="color:#cbd5e1">Houd ingedrukt om je kaart te zien · laat los om te verbergen</div>
     <div class="ri-woord" id="riWoord">🂠 🂠 🂠</div></div>
    <div id="riGeheim" hidden>${inhoud}</div>`;
  };
  let body="";
  const kop=`<div class="eyebrow">🕵️ Mr White · Woord ${g.round+1} / ${g.total||3} · Hintronde ${g.hintRonde}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>`;
  if(g.mrFase==="onthullen"){
   const klaarAantal=Object.keys(g.klaar||{}).length;
   body=`<div class="game-stage"><h2>Bekijk je kaart 👀</h2>
    <p class="hint">Iedereen kent het geheime woord, behalve Mr White. Mr White begint nooit met hints.</p>
    ${kaartHtml()}
    ${g.doetMee&&!g.klaar?.[playerId]?`<button id="riKlaar" style="width:100%;min-height:56px">Ik heb het gezien ✓</button>`
      :`<p class="hint">Wachten op de anderen… (${klaarAantal}/${g.participants.length} klaar)</p>`}
    ${host?`<button id="riVerder" class="secondary" style="width:100%;margin-top:8px">Start hints nu (partyleader)</button>`:""}
   </div>`;
  }else if(g.mrFase==="hints"){
   const aanBeurt=g.volgorde[g.beurt];
   const ik=aanBeurt===playerId;
   body=`<div class="game-stage"><h2>${ik?"Jouw hint! 💬":escapeHtml(naam(aanBeurt))+" geeft een hint…"}</h2>
    <p class="hint">Zeg één hintwoord hardop aan tafel en typ het hier. Niet het woord zelf!</p>
    ${kaartHtml()}${hintsHtml()}
    ${ik?`<form id="riHintForm" class="chatrow"><input id="riHintInput" maxlength="24" placeholder="Eén hintwoord…" autocomplete="off"><button type="submit">Geef hint</button></form>`:""}
    ${host?`<button id="riVerder" class="secondary" style="width:100%;margin-top:8px">Overslaan naar stemmen (partyleader)</button>`:""}
   </div>`;
  }else if(g.mrFase==="discussie"){
   const levend=g.participants.filter(id=>g.levend[id]);
   const klaar=levend.filter(id=>g.klaar?.[id]).length;
   body=`<div class="game-stage"><h2>💬 Praat erover aan tafel</h2>
    <p class="hint">Wie gaf een vage hint? Wie praat mee zonder echt iets te zeggen?
    Dat is vaak Mr White. Je mag je woord niet hardop zeggen!</p>
    ${hintsHtml()}
    <p class="eyebrow">${klaar} van ${levend.length} klaar · meerderheid klaar = stemmen</p>
    ${g.levend[playerId]&&!g.klaar?.[playerId]
     ?`<button type="button" id="riMrKlaarStem" class="primary">Ik ben klaar om te stemmen</button>`
     :g.levend[playerId]?`<p class="hint">✓ Jij bent klaar. Wacht op de rest.</p>`
     :!g.doetMee?`<p class="hint">👀 Je kijkt mee als publiek. Volgend woord doe je mee!</p>`
     :`<p class="hint">👻 Jij ligt eruit. Kijk mee, maar zeg niets voor!</p>`}
    ${host?`<button type="button" id="riVerder" class="secondary" style="width:100%;margin-top:8px">Direct naar stemmen (partyleader)</button>`:""}</div>`;
  }else if(g.mrFase==="stemmen"){
   const kandidaten=g.herstemming&&g.gelijkspel?g.gelijkspel
    :g.participants.filter(id=>g.levend[id]);
   const magStemmen=g.doetMee&&g.levend[playerId]
    &&!(g.herstemming&&g.gelijkspel?.includes(playerId));
   body=`<div class="game-stage"><h2>${g.herstemming?"Gelijkspel! Herstemming 🗳️":"Wie is Mr White? 🗳️"}</h2>
    <p class="hint">Discussieer aan tafel en stem geheim. ${g.stemTeller||0} stemmen binnen.</p>
    ${hintsHtml()}
    ${magStemmen?`<div class="ri-stem">${kandidaten.filter(id=>id!==playerId).map(id=>
      `<button type="button" data-stem="${id}" aria-pressed="${g.stemmen?.[playerId]===id}" class="${g.stemmen?.[playerId]===id?"":"secondary"}">${g.stemmen?.[playerId]===id?"✓ ":""}${escapeHtml(naam(id))}</button>`).join("")}</div>`
     :`<p class="hint">${!g.doetMee?"👀 Je kijkt mee als publiek. Volgend woord doe je mee!":g.levend[playerId]?"Je stemt niet mee in de herstemming.":"Je ligt eruit — kijk mee, niet seinen 😉"}</p>`}
    ${host?`<button id="riVerder" class="secondary" style="width:100%;margin-top:8px">Stemmen sluiten (partyleader)</button>`:""}
   </div>`;
  }else if(g.mrFase==="raden"){
   const ik=g.laatsteUit?.id===playerId;
   body=`<div class="game-stage"><h2>🕵️ ${escapeHtml(naam(g.laatsteUit?.id))} was Mr White!</h2>
    <p class="hint">${ik?"Laatste kans: raad het geheime woord en win alleen!"
     :"Mr White doet een poging om het woord te raden…"}</p>
    ${hintsHtml()}
    ${ik?`<form id="riRaadForm" class="chatrow"><input id="riRaadInput" maxlength="40" placeholder="Het geheime woord is…" autocomplete="off"><button type="submit">Raad!</button></form>`:""}
   </div>`;
  }else if(g.mrFase==="eliminatie"){
   const uit=g.laatsteUit;
   body=`<div class="game-stage"><h2>${uit?escapeHtml(naam(uit.id))+" was "+(uit.rol==="mrwhite"?"🕵️ Mr White":"een burger")+"!":"Niemand eruit!"}</h2>
    ${g.poging?`<p class="hint">Mr White raadde “${escapeHtml(g.poging.tekst||"")}” — fout! Het spel gaat door.</p>`:""}
    ${hintsHtml()}
    ${host?`<button id="riVerder" style="width:100%;min-height:56px">Volgende hintronde ▶️</button>`
     :`<p class="hint">De partyleader gaat verder…</p>`}
   </div>`;
  }else if(g.mrFase==="einde"){
   const titels={"burgers":"🎉 De burgers winnen!",
    "mrwhite-overleefd":"🕵️ Mr White wint door te overleven!",
    "mrwhite-geraden":"🕵️ Mr White raadde het woord en wint alleen!",
    "gelijkspel":"🤝 Gelijkspel, niemand wint."};
   body=`<div class="game-stage"><h2>${titels[g.winnaar]||"Partij afgelopen"}</h2>
    <p>Het geheime woord was: <strong>${escapeHtml(g.woord||"")}</strong> (${escapeHtml(g.categorie||"")})</p>
    <div class="players">${g.participants.map(id=>
     `<div class="player"><span class="player-name">${escapeHtml(naam(id))}${id===playerId?" (jij)":""}</span>
      <span class="player-meta">${g.rollen?.[id]==="mrwhite"?"🕵️ Mr White":"Burger"}</span>
      <span class="score">${g.results?.[id]?.points||0} ${escapeHtml(pointUnit())}</span></div>`).join("")}</div>
    ${hintsHtml()}
    ${host?`<button id="riVolgende" style="width:100%;min-height:56px">${g.round+1>=(g.total||3)?"Naar het podium 🏆":"Volgend woord ▶️"}</button>`
     :`<p class="hint">De partyleader gaat verder…</p>`}
   </div>`;
  }
  $("gameContent").innerHTML=kop+body
   +`<p id="riKlok" class="eyebrow"></p>`;
  // Druk-en-houd kaart: tonen alleen tijdens vasthouden.
  const kaart=$("riKaart"),woordEl=$("riWoord"),geheim=$("riGeheim");
  if(kaart&&woordEl&&geheim){
   const toon=e=>{e.preventDefault();woordEl.innerHTML=geheim.innerHTML};
   const verberg=()=>{woordEl.textContent="🂠 🂠 🂠"};
   kaart.addEventListener("pointerdown",toon);
   ["pointerup","pointercancel","pointerleave"].forEach(ev=>
    kaart.addEventListener(ev,verberg));
   document.addEventListener("visibilitychange",verberg);
  }
  $("riKlaar")?.addEventListener("click",()=>send("mrKlaar"));
  $("riMrKlaarStem")?.addEventListener("click",()=>send("mrKlaar"));
  $("riVerder")?.addEventListener("click",()=>send("mrVerder"));
  $("riVolgende")?.addEventListener("click",()=>send("mrVolgende"));
  $("riHintForm")?.addEventListener("submit",e=>{
   e.preventDefault();
   const v=$("riHintInput").value.trim();
   if(v)send("mrHint",{tekst:v});
  });
  $("riRaadForm")?.addEventListener("submit",e=>{
   e.preventDefault();
   const v=$("riRaadInput").value.trim();
   if(v)send("mrRaad",{tekst:v});
  });
  document.querySelectorAll("[data-stem]").forEach(b=>
   b.onclick=()=>send("mrStem",{doel:b.dataset.stem}));
  const klok=$("riKlok");
  if(klok&&g.endsAt)
   klok.textContent="Nog "+Math.max(0,Math.ceil((g.endsAt-(window.__fhServerNu?window.__fhServerNu():Date.now()))/1000))+" seconden";
 }

 const riBaseGame=renderGame;
 renderGame=function(g){
  if(g?.id==="mrwhite"){mrScherm(g);return}
  if(g?.id==="draw"&&g.gekozen===false){tekenKeuze(g);return}
  riBaseGame(g);
  if(g?.id==="draw"){try{tekenVerbeter(g)}catch(e){}}
 };
}
const RONDE_I_JS="("+rondeIClient.toString()+")();";
