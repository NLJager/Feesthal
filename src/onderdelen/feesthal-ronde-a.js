// ============================================================
// FEESTHAL ronde A: bugjacht-vervolg + onderzoeksideeën.
// Laatste laag vóór het eindblok (na liquid), script /ronde-a.js.
//
// 1. Timer-stapeling moeilijkheid × rustig logisch begrensd.
// 2. Score-uitleg per ronde (basis + dubbel/combo/comeback =
//    totaal), zodat de score-strip klopt met wat er echt bijkwam.
// 3. Niemand blijft hangen op een offline speler: is de hele
//    actieve pool weg (bijv. alleen de tekenaar is nog online,
//    of de golflengte-zender verdwijnt tijdens de hint), dan
//    gaat de fase/onthulling meteen door.
// 4. Verborgen stand tijdens het laatste avondspel: scores
//    geblurd tot het finale-podium, leiding-meldingen onderdrukt.
// 5. Gefaseerde Blufquiz-onthulling (blufs eerst, echt antwoord
//    als laatste) + offline-spelers grijs in ranglijsten.
// 6. Content erbij waar de banken dun waren (NL-humor,
//    Klazienaveen subtiel).
// Golflengte-steal en persoonlijke blufvragen zitten in
// feesthal-zaterdag.js resp. feesthal-features.js.
// ============================================================

// ---------- Content: dunne banken aanvullen ----------
BLUF.push(
["De hoofdstad van Friesland is ___ .","Leeuwarden"],
["Een voetbalwedstrijd duurt normaal ___ minuten.","negentig"],
["Het chemische symbool voor goud is ___ .","Au"],
["De langste dag van het jaar valt in de maand ___ .","juni"],
["Een bakkersdozijn telt ___ stuks.","dertien"],
["In een week zitten ___ uur.","168"],
["Een vlinder proeft met zijn ___ .","poten"],
["Het grootste orgaan van de mens is de ___ .","huid"],
["Een beagle uit Klazienaveen luistert naar de naam ___ .","Bruno"],
["Het mooiste dorp van de wereld heet volgens de Feesthal ___ .","Klazienaveen"],
["De eerste man op de maan heette ___ .","Neil Armstrong"]
);
WAARSCHIJNLIJK.push(
"Wie zou als eerste de karaokemicrofoon pakken?",
"Wie vergeet altijd de boodschappenlijst, maar komt met snacks thuis?",
"Wie wint een staring contest tegen Bruno de beagle?",
"Wie zou verdwalen tussen Klazienaveen en Zwartemeer?",
"Wie bestelt als eerste bitterballen voor de hele tafel?",
"Wie kan het beste een geheim bewaren tot na het toetje?",
"Wie zou per ongeluk de hele avond dezelfde grap herhalen?",
"Wie wordt als eerste herkend door de snackbar om de hoek?"
);
GOLF.push(
["Kattenmens","Hondenmens"],["Vroeg naar bed","Nachtbraker"],
["Bergen","Strand"],["Koffie","Thee"],["Stilte","Feest"],
["Thuisblijven","Op reis"],["Sparen","Uitgeven"],["Slaperig","Wakker"]
);
ZEG.push(
"Iets in de schuur","Een snack uit de frituur","Een plaats in Drenthe",
"Iets wat je in de regen draagt","Iets op een verjaardagstafel",
"Een dier dat in de sloot leeft","Iets wat Bruno zou stelen",
"Een liedje van vroeger"
);
EMOJI.push(
["🐶🌷🏡","Bruno thuis in Klazienaveen","Hond in de tuin","Beagle op vakantie","Tulpen plukken"],
["🍺🎲🃏","Bier en spelletjes aan tafel","Caféavond","Kaarten in de kroeg","Dobbelsteen gooien"],
["🚲🌧️💨","Fietsen door de regen","Storm op zee","Nat pak halen","Wind mee"],
["🧀🍷🕯️","Kaas en wijn bij kaarslicht","Kaasmarkt","Wijnproeverij","Romantisch diner"],
["🎤📻🌙","Geheime zender in de nacht","Radio luisteren","Karaokeavond","Nachtdienst"],
["🐄🌾🚜","Boerderij in het weiland","Koeien melken","Tractor rijden","Hooibalen stapelen"],
["🍟🥤🎉","Patatje op een feestje","Snacks halen","Frituuravond","Kinderfeestje"],
["🦉📚☕","Uil leest met koffie","Avondschool","Boekenclub","Nachtbraker"]
);
SPREUK.push(
["Wie niet waagt,","die niet wint"],
["Als het kalf verdronken is,","dempt men de put"],
["Een man een man,","een woord een woord"],
["Gedane zaken nemen geen","keer"],
["Honger maakt rauwe bonen","zoet"],
["Kleine potjes hebben grote","oren"],
["Na gedane arbeid is het goed","rusten"],
["Wie het onderste uit de kan wil,","krijgt het lid op de neus"]
);
WIE.push(
["🦫","Bever","Dier"],["🐌","Slak","Dier"],["🦥","Luiaard","Dier"],
["🎣","Visser","Beroep"],["🪂","Parachutespringer","Beroep"],
["🧙‍♀️","Heks","Personage"],["🛸","Ufo","Voorwerp"],
["🎠","Draaimolen","Plek"],["🍿","Popcorn","Eten"]
);

// ---------- Timer: moeilijkheid × rustig begrensd ----------
// Vroeger vermenigvuldigde alles: makkelijk (1,4×) + rustig (1,5×)
// maakte tekenen 189 seconden en moeilijk + rustig werd stiekem
// makkelijker dan normaal. Nu één logische tabel op de basistijd:
//   moeilijk 0,7× · normaal 1× · makkelijk 1,4×
//   + rustig: moeilijk 1× (tijdsdruk weg, rekenen blijft zwaarder)
//             normaal 1,5× · makkelijk 1,75× (plafond, geen 2,1×)
const RA_TIMER_FACTOR={
 makkelijk:{uit:1.4,aan:1.75},
 normaal:{uit:1,aan:1.5},
 moeilijk:{uit:0.7,aan:1},
};
FeesthalRoom.prototype.timer=function(id){
 const basis=clamp(this.data?.settings?.games?.[id]?.timer,5,600,DEFAULT_TIMERS[id]||40);
 const rij=RA_TIMER_FACTOR[this.data?.difficulty]||RA_TIMER_FACTOR.normaal;
 const factor=this.data?.rustig?rij.aan:rij.uit;
 return Math.max(5,Math.round(basis*factor));
};

// ---------- Wie moet er nog iets doen? (pool per spel/fase) ----------
function raPool(g){
 if(!g||g.id==="podium")return[];
 if(g.id==="draw")return g.guessers||[];
 if(g.id==="golf"&&g.fase==="hint")return[g.zenderId];
 if(g.id==="golf"&&g.fase==="raad")return(g.participants||[]).filter(x=>x!==g.zenderId);
 if(g.id==="golf"&&g.fase==="steal")return g.stealVoor||[];
 if(g.id==="duel"&&g.fase==="schrijf")return g.duelisten||[];
 if(g.id==="duel")return(g.participants||[]).filter(x=>!(g.duelisten||[]).includes(x));
 return g.participants||[];
}
function raKlaar(g,pid){
 if(g.id==="higher")return pid in (g.answers||{});
 if(g.id==="geo")return (g.rawPoints?.[pid]>0)||!!g.guesses?.[pid]?.[2];
 if(g.id==="estimate")return pid in (g.guesses||{});
 return !!g.guesses?.[pid];
}
// Kan de ronde door? Alleen verbonden spelers tellen; is de hele
// pool offline maar zit er nog iemand aan tafel, dan ook door
// (anders wacht iedereen op een timer van minuten).
function raKanDoor(room,g){
 if(!g||g.phase!=="playing"||g.revealed||g.pausedAt)return false;
 const pool=raPool(g);
 // Lege raadpool (bv. teams allemaal in A) is nooit "klaar":
 // anders onthult de ronde direct met het woord open en bloot.
 if(g.id==="draw"&&!pool.length)return false;
 const live=pool.filter(pid=>room.data.players[pid]?.connected);
 if(!live.length)return room.connectedIds().length>0;
 return live.every(pid=>raKlaar(g,pid));
}

const raBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data.game;
 if(g?.pausedAt)return; // tijdens pauze onthult er niets
 if(raKanDoor(this,g)&&!raPool(g).some(pid=>this.data.players[pid]?.connected)){
  // Hele pool weg (tekenaar alleen online, zender verdwenen, …):
  // meteen fase/onthulling door in plaats van timer uitzitten.
  await this.revealCurrent();
  return;
 }
 return raBaseAuto.call(this);
};

// ---------- Onthulling: score-uitleg + fase-doorcheck ----------
function raStandVerborgen(room){
 const av=room.data?.avond,g=room.data?.game;
 return !!(av?.active&&av.index+1>=av.queue.length&&g&&g.id!=="podium");
}
const raBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return raBaseReveal.call(this);
 const voor={};
 for(const pid of Object.keys(this.data.players))voor[pid]=this.data.players[pid].score||0;
 // Verborgen stand: geen "X neemt de leiding over" in de chat
 // tijdens het laatste avondspel, dat verklapt de stand.
 const verberg=raStandVerborgen(this);
 const echteSay=this.meerSay;
 if(verberg)this.meerSay=function(tekst){
  if(/leiding/i.test(String(tekst)))return;
  return echteSay.call(this,tekst);
 };
 try{
  await raBaseReveal.call(this);
 }finally{
  if(verberg)delete this.meerSay;
 }
 if(g.revealed){
  // Score-uitleg: basis + bonussen = totaal. De strip toonde
  // alleen results.points en miste dubbel/combo/comeback,
  // waardoor er "1000 deze ronde" stond terwijl er 2500 bijkwam.
  g.scoreUitleg={};
  for(const pid of Object.keys(this.data.players)){
   const totaal=(this.data.players[pid].score||0)-(voor[pid]||0);
   const b=g.bonusUitleg?.[pid]||{};
   const dubbel=b.dubbel||0,combo=b.combo||0,comeback=b.comeback||0,steal=b.steal||0;
   g.scoreUitleg[pid]={
    basis:Math.max(0,totaal-dubbel-combo-comeback-steal),
    dubbel,combo,comboN:b.comboN||0,comeback,steal,totaal,
   };
  }
  return;
 }
 // Fase-overgang (bluf schrijf→stem, golf hint→raad/steal):
 // kan iedereen die nog moet al klaar zijn (iedereen schreef het
 // echte antwoord, steal-kandidaten zijn offline)? Dan meteen door.
 this._raDiepte=(this._raDiepte||0)+1;
 try{
  if(this._raDiepte<=3&&raKanDoor(this,this.data.game))await this.revealCurrent();
 }finally{
  this._raDiepte--;
 }
};

// Vangnet: na elk bericht (bijv. hervatten na pauze waarin iemand
// offline ging) alsnog door als iedereen die er is klaar is.
const raBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 const uit=await raBaseHandle.call(this,ws,raw);
 const g=this.data?.game;
 if(g&&raKanDoor(this,g)){
  await this.autoReveal();
  if(this.data.game!==g||g.revealed||g.fase)return this.commit();
 }
 return uit;
};

// ---------- Status: verborgen stand meesturen ----------
const raBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=raBaseState.call(this,viewerId);
 m.standVerborgen=raStandVerborgen(this);
 if(m.game&&m.standVerborgen)m.game.standVerborgen=true;
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-a.js ----------
function rondeAClient(){
 const st=document.createElement("style");
 st.textContent=`
 .player-offline{opacity:.55;filter:grayscale(.85)}
 .player-offline .player-name{text-decoration:underline dotted}
 .ra-weg{font-size:11px;font-weight:800;color:var(--muted);white-space:nowrap}
 .ra-banner{margin:8px 0;padding:9px 12px;border-radius:12px;background:#2a1a3a;border:1px solid #7a4a9a;color:#ecd9ff;font-weight:800;text-align:center}
 body[data-stand-verborgen="1"] .score,
 body[data-stand-verborgen="1"] .live-score,
 body[data-stand-verborgen="1"] .lq-score,
 body[data-stand-verborgen="1"] .podium-points{filter:blur(7px)}
 .ra-fase-verborgen{visibility:hidden}
 `;
 document.head.appendChild(st);

 const rustigWeergave=()=>document.body.dataset.effects==="off"
  ||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

 // Gefaseerde Blufquiz-onthulling: eerst de blufs (wie trapte
 // erin?), het echte antwoord als laatste klap. Alleen visueel;
 // de punten staan al vast. Rustige weergave = alles meteen.
 let raBlufSleutel="";
 function blufFase(g){
  if(!g||g.id!=="bluf"||!g.revealed||rustigWeergave())return;
  const sleutel=g.round+":"+(g.startedAt||"");
  if(sleutel===raBlufSleutel)return;
  const box=$("gameContent");
  const lijsten=box?.querySelectorAll?.("#zBox .players");
  if(!lijsten||lijsten.length<1)return;
  const opties=[...(lijsten[0].children||[])];
  if(opties.length<2)return;
  raBlufSleutel=sleutel;
  const echt=opties.find(r=>(r.textContent||"").includes("✅"));
  const blufs=opties.filter(r=>r!==echt);
  const kop=[...(box.querySelectorAll?.("#zBox .eyebrow")||[])]
   .find(e=>(e.textContent||"").startsWith("Het echte antwoord"));
  const uitslag=lijsten[1]||null;
  const strip=$("vbStrip");
  const verberg=el=>el?.classList?.add("ra-fase-verborgen");
  const toon=el=>el?.classList?.remove("ra-fase-verborgen");
  opties.forEach(verberg);verberg(kop);verberg(uitslag);verberg(strip);
  let stap=0;
  const volgorde=[...blufs,...(echt?[echt]:[])];
  const volgende=()=>{
   if(stap<volgorde.length){
    toon(volgorde[stap++]);
    setTimeout(volgende,650);
   }else{
    toon(kop);toon(uitslag);toon(strip);
   }
  };
  setTimeout(volgende,450);
 }

 const raBasisState=renderState;
 renderState=function(d){
  raBasisState(d);
  document.body.dataset.standVerborgen=d?.standVerborgen?"1":"0";
 };
 const raBasisGame=renderGame;
 renderGame=function(g){
  raBasisGame(g);
  if(!g)return;
  document.body.dataset.standVerborgen=g.standVerborgen?"1":"0";
  const box=$("gameContent");
  if(box&&g.standVerborgen&&!box.querySelector?.("#raStandBanner")){
   const b=document.createElement("div");
   b.id="raStandBanner";b.className="ra-banner";
   b.textContent="🙈 Finale! De stand blijft verborgen tot het podium…";
   box.prepend(b);
  }
  try{blufFase(g)}catch(e){}
 };
}
const RONDE_A_JS="("+rondeAClient.toString()+")();";
