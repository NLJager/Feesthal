// ============================================================
// FEESTHAL verbeter: join-link + QR, meekijken, onthullingsritme,
// geluid/trillen overal, host-controls, meer content, comeback,
// rustige timers. Laatste laag vóór het eindblok: wrappers op de
// room-class (server) + /verbeter.js (browser, als laatste script).
// ============================================================

// ---------- Content: dunne banken verdiepen (eigen NL-content) ----------
EMOJI.push(
["🦄🌈✨","Eenhoorn onder de regenboog","Paard op vakantie","Regenboogvis","Sprookjesbos"],
["🍔🍟🥤","Fastfoodmenu met frisdrank","Barbecue in de tuin","Picknickmand","Kookles"],
["🐧❄️🧊","Pinguïn op het ijs","Sneeuwpop smelt","Winterjas kopen","IJshockeywedstrijd"],
["🎤🎶🌟","Zanger wordt een ster","Karaokeavond","Radio uitzenden","Concertkaartjes"],
["🚁🏥🚨","Traumahelikopter onderweg","Vliegles","Helikoptertour","Brandweerladder"],
["🧀🇳🇱🐄","Nederlandse kaas van de koe","Kaasmarkt in Alkmaar","Melkboer op pad","Boerderijwinkel"],
["🏖️🍹😎","Cocktail op het strand","Zonnebrand smeren","Strandhuis huren","Surfschool"],
["🦉🎓📚","Uil studeert af","Bibliotheek openen","Examen halen","Boekenclub"],
["🚀🌍👨‍🚀","Astronaut kijkt naar de aarde","Raketschip bouwen","Satelliet lanceren","Ruimtestation"],
["🍩☕📰","Donut bij de ochtendkoffie","Bakker opent vroeg","Ontbijt op bed","Krant lezen"],
["🐘💦🌴","Olifant spuit water","Dierentuinbezoek","Safari in Afrika","Circusolifant"],
["🎿⛷️🏔️","Skiën in de Alpen","Sneeuwballengevecht","Bergbeklimmen","Wintersportvakantie"],
["🧑‍🍳🍳🔥","Kok bakt een ei","Kookprogramma op tv","Restaurant openen","Barbecue aansteken"],
["🦋🌸🌞","Vlinder op een bloem","Lente in de tuin","Bloemen plukken","Vlindertuin"],
["🚴‍♂️💨🏆","Wielrenner wint de race","Fietstocht maken","Tour de France kijken","Fiets repareren"],
["🎃👻🦇","Halloween met spoken","Pompoen uithollen","Verkleedfeest","Spookhuis bezoeken"],
["🍇🍷🧀","Wijn en kaas proeven","Wijngaard bezoeken","Druiven plukken","Kaasplank maken"],
["🐢🏁🐇","Schildpad verslaat de haas","Hardloopwedstrijd","Dierenrace","Schildpad als huisdier"],
["🏰⚔️🐉","Ridder vecht met een draak","Kasteel belegeren","Draak verslaan","Middeleeuws feest"],
["🍦🚚🔔","IJscowagen komt langs","IJsje halen","Zomerfeest","IJssalon openen"],
["🦁🦓🦒","Dieren van de savanne","Safaripark","Dierentuin","Leeuwen voeren"],
["🎮🕹️👾","Retro-games spelen","Gameavond met vrienden","Arcadehal","Nieuwe game kopen"],
["🌻🐝☀️","Bij bij de zonnebloem","Zonnebloemveld","Honing oogsten","Tuinieren in de zomer"],
["🚢⚓🌊","Schip vaart uit","Haven van Rotterdam","Bootreis maken","Anker lichten"],
["🧁🎉🎈","Cupcakes op een feestje","Verjaardag vieren","Bakken voor vrienden","Feestversiering"],
["🐺🌕🌲","Wolf huilt naar de maan","Boswandeling 's nachts","Volle maan","Wolvenroedel"],
["🍎📚🏫","Appel voor de juf","Eerste schooldag","Huiswerk maken","Schoolreisje"],
["🏄‍♀️🌊🏝️","Surfen bij een eiland","Strandvakantie","Golven trotseren","Surfbord huren"],
["🎻🎼🎭","Vioolconcert in het theater","Orkest speelt","Muziekschool","Opera bezoeken"],
["🦀🏖️🪣","Krab op het strand","Emmertje schelpen","Stranddag met kinderen","Krabben vangen"],
["🍕🚲📦","Pizzabezorger op de fiets","Pizza bestellen","Italiaans eten","Bezorgdienst"],
["🧙‍♂️🪄📖","Tovenaar leest een spreukenboek","Toverles","Magische bibliotheek","Sprookje vertellen"],
["🐳🌊💙","Walvis in de oceaan","Walvissen spotten","Duiken in zee","Aquarium bezoeken"],
["🥞🍯☕","Pannenkoeken met honing","Ontbijt in bed","Pannenkoekenrestaurant","Zondagochtend"]
);
SPREUK.push(
["Wie het laatst lacht,","lacht het best"],
["De aanhouder","wint"],
["Baat het niet,","dan schaadt het niet"],
["Een zwaluw maakt nog geen","zomer"],
["Wie wind zaait,","zal storm oogsten"],
["Het is niet alles goud","wat er blinkt"],
["Beter laat","dan nooit"],
["Stille wateren hebben","diepe gronden"],
["Wie een kuil graaft voor een ander,","valt er zelf in"],
["De tijd heelt","alle wonden"],
["Twee weten meer","dan één"],
["Na regen komt","zonneschijn"],
["Wie boter op zijn hoofd heeft,","moet uit de zon blijven"],
["Een ongeluk komt","zelden alleen"],
["Oude liefde","roest niet"],
["Wie het kleine niet eert,","is het grote niet weerd"],
["De beste stuurlui staan","aan wal"],
["Als de wijn is in de man,","is de wijsheid in de kan"],
["Een ezel stoot zich in het gemeen","geen tweemaal aan dezelfde steen"],
["Wie kaatst,","moet de bal verwachten"],
["Het bloed kruipt","waar het niet gaan kan"],
["De pot verwijt de ketel","dat hij zwart ziet"],
["Wie voor een dubbeltje geboren is,","wordt nooit een kwartje"],
["Liefde maakt","blind"],
["Een goede buur is beter dan","een verre vriend"],
["Wie zijn billen brandt,","moet op de blaren zitten"],
["De kogel is","door de kerk"],
["Oefening baart","kunst"],
["Met onwillige honden is het slecht","hazen vangen"],
["Een vos verliest wel zijn haren,","maar niet zijn streken"],
["Wie hoog klimt,","valt diep"],
["De waarheid komt altijd","aan het licht"],
["Wie zwijgt,","stemt toe"],
["Een gewaarschuwd mens telt","voor twee"],
["Wie het eerst komt,","wie het eerst maalt"],
["Wie schrijft,","die blijft"],
["Wie goed doet,","goed ontmoet"]
);
BLUF.push(
["De oudste universiteit van Nederland staat in ___ .","Leiden"],
["Een groep vissen heet een ___ .","school"],
["Het eerste Nederlandse volkslied heette ___ .","Wilhelmus"],
["Een spin heeft ___ poten.","acht"],
["De langste rivier van Nederland is de ___ .","Waal"],
["In de woestijn kan het 's nachts ___ worden.","vriezen"],
["Een honingbij leeft in de zomer maar ongeveer ___ weken.","zes"],
["Het kleinste botje in je lichaam zit in je ___ .","oor"],
["De eerste maanlanding was in het jaar ___ .","1969"],
["Een giraffe heeft evenveel nekwervels als een ___ .","mens"],
["Het Nederlandse woord voor 'computer' was ooit ___ .","rekenautomaat"],
["Een slak heeft meer tanden dan een ___ .","haai"],
["De hoogste berg van Afrika heet ___ .","Kilimanjaro"],
["In Nederland wonen meer ___ dan mensen.","fietsen"],
["Een krokodil kan zijn ___ niet uitsteken.","tong"],
["Het hart van een garnaal zit in zijn ___ .","kop"]
);
WAARSCHIJNLIJK.push(
"Wie vergeet als eerste waar de auto geparkeerd staat?",
"Wie zou een heel weekend zonder telefoon overleven?",
"Wie bestelt altijd hetzelfde in een restaurant?",
"Wie wint een potje armworstelen van de hele tafel?",
"Wie zou stiekem het laatste stuk taart opeten?",
"Wie danst het eerst op een bruiloft?",
"Wie kan het beste een geheim bewaren voor één dag?",
"Wie zou verdwalen in een eigen straat?",
"Wie raakt als eerste zijn sleutels kwijt op een festival?",
"Wie houdt het langst vol zonder koffie?",
"Wie zou zonder voorbereiding een speech geven?",
"Wie vergeet altijd de verjaardag van de anderen?"
);
GOLF.push(
["Nat","Droog"],["Vroeg","Laat"],["Dichtbij","Ver weg"],["Vol","Leeg"],
["Open","Dicht"],["Binnen","Buiten"],["Boven","Beneden"],["Voor","Achter"],
["Links","Rechts"],["Begin","Einde"],["Droom","Werkelijkheid"],["Stad","Platteland"],
["Zomer","Winter"],["Dag","Nacht"],["Honger","Dorst"],["Lachen","Huilen"],
["Winnen","Verliezen"],["Geven","Nemen"],["Zoeken","Vinden"],["Spreken","Zwijgen"]
);
ZEG.push(
"Een stripfiguur","Een eiland","Een bordspel","Iets wat je met je handen eet",
"Een dier in de dierentuin","Iets wat licht geeft","Een automerk","Iets in je broekzak",
"Een liedje dat iedereen kent","Iets wat nat is","Iets wat je doet voor het slapen",
"Een bekende sporter","Iets wat rond is","Iets wat je meeneemt naar school",
"Een superheld","Iets wat je op een verjaardag krijgt"
);

// ---------- Herhalingsgeheugen voor de zaterdagspellen ----------
// Deck begint bij nog-niet-gespeelde vragen in deze kamer; pas als
// de bank op is, begint de lijst opnieuw (zoals quiz/spreuk al deden).
FeesthalRoom.prototype.zatStart=function(id){
 const bank={bluf:BLUF,waarschijnlijk:WAARSCHIJNLIJK,golf:GOLF,zeg:ZEG,emoji:EMOJI,wie:WIE}[id];
 const rondes=ZAT[id].rounds;
 let gebruikt=(this.data.zatUsed=this.data.zatUsed||{})[id]||[];
 let vers=bank.map((_,i)=>i).filter(i=>!gebruikt.includes(i));
 if(vers.length<rondes){gebruikt=[];vers=bank.map((_,i)=>i)}
 const deck=[...shuffle(vers),...shuffle(gebruikt)];
 this.data.zatUsed[id]=[...gebruikt,...deck.slice(0,rondes)];
 this.zat={deck,fakes:{},votes:{},options:[],words:{},picks:{},times:{},hint:null,target:null,answer:null,identiteiten:{},optiesPerSpeler:{}};
 this.zatRound(id,0);
};

// ---------- Rustige timers: host-instelling, alles ×1,5 ----------
const vbBaseTimer=FeesthalRoom.prototype.timer;
FeesthalRoom.prototype.timer=function(id){
 const t=vbBaseTimer.call(this,id);
 return this.data?.rustig?Math.round(t*1.5):t;
};

// ---------- Volgende ronde (gedeeld door overslaan + auto-doorgaan) ----------
FeesthalRoom.prototype.vbNext=function(){
 const g=this.data.game;
 if(!g||g.id==="podium"||!g.revealed)return false;
 delete g.autoNextAt;
 if(g.id==="higher"){
  if(this.goalDone()||g.round+1>=g.deck.length)this.makePodium();else this.setHigherRound(g.round+1);
 }else if(g.id==="geo"||g.id==="estimate"){
  const n=g.round+1;
  if(this.goalDone()||n>=(g.total||ROUNDS[g.id]))this.makePodium();
  else if(g.id==="geo")this.startGeo(n,g.order);else this.startEstimate(n,g.order);
 }else if(g.id==="draw"){
  const n=g.round+1;
  if(this.goalDone()||n>=(g.total||ROUNDS.draw))this.makePodium();else this.startDraw(n,g);
 }else if(g.id==="pano"){
  if(this.goalDone()||g.round+1>=(g.total||ROUNDS.pano))this.makePodium();else this.panoSetRound(g.round+1);
 }else if(EXTRA_IDS.includes(g.id)){
  if(this.goalDone()||g.round+1>=(g.total||EXTRA[g.id].rounds))this.makePodium();else this.extraRound(g.id,g.round+1);
 }else if(ZAT_IDS.includes(g.id)){
  this.zatNext();
 }else return false;
 return true;
};

// ---------- Onthulling: auto-doorgaan plannen + comeback in de finale ----------
// Bestaande balans blijft: dubbele punten laatste ronde + combo's (meer.js).
// Nieuw: in de laatste ronde van het laatste avondspel krijgt de speler die
// onderaan staat +25% over wat hij die ronde verdiende (max 250), zodat de
// finale tot het einde spannend blijft zonder de koploper te benadelen.
const vbBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return vbBaseReveal.call(this);
 const voor={};
 for(const pid of Object.keys(this.data.players))voor[pid]=this.data.players[pid].score||0;
 const scoresVoor=Object.values(voor);
 const laagste=scoresVoor.length?Math.min(...scoresVoor):0;
 const hoogste=scoresVoor.length?Math.max(...scoresVoor):0;
 await vbBaseReveal.call(this);
 if(!g.revealed)return; // bijv. reflex: eerst het groene signaal
 const av=this.data.avond;
 const laatsteRonde=g.round+1>=meerTotal(g);
 if(av?.active&&av.index+1>=av.queue.length&&laatsteRonde&&hoogste>laagste){
  for(const pid of Object.keys(this.data.players)){
   if(voor[pid]!==laagste)continue;
   const gewonnen=(this.data.players[pid].score||0)-voor[pid];
   if(gewonnen>0){
    const bonus=Math.min(250,Math.round(gewonnen*0.25));
    if(bonus>0){this.addScore(pid,bonus);((g.bonusUitleg=g.bonusUitleg||{})[pid]=g.bonusUitleg[pid]||{}).comeback=bonus;this.meerSay(`🚀 Comeback-bonus voor ${this.data.players[pid].name}: +${bonus}`)}
   }
  }
 }
 if(this.data.game===g&&g.id!=="podium"&&g.round+1<(g.total||meerTotal(g)))g.autoNextAt=Date.now()+25000;
};

// Alarm ook voor auto-doorgaan na de onthulling.
const vbBaseSync=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const g=this.data.game;
 if(g?.revealed&&g.autoNextAt&&!g.pausedAt){await this.ctx.storage.setAlarm(g.autoNextAt);return}
 return vbBaseSync.call(this);
};
const vbBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(g?.revealed&&g.autoNextAt&&!g.pausedAt&&Date.now()>=g.autoNextAt-500){
  if(this.vbNext())return this.commit();
  return;
 }
 return vbBaseAlarm.call(this);
};

// ---------- Status: klaar-teller, wie nog moet, meekijken, streaks ----------
function vbPool(g){
 if(!g||g.id==="podium")return[];
 if(g.id==="draw")return g.guessers||[];
 if(g.id==="golf"&&g.fase==="hint")return[g.zenderId];
 if(g.id==="golf"&&g.fase==="raad")return(g.participants||[]).filter(x=>x!==g.zenderId);
 if(g.id==="golf"&&g.fase==="steal")return g.stealVoor||[];
 return g.participants||[];
}
function vbDone(room,g,pid){
 if(g.id==="higher")return pid in (g.answers||{});
 if(g.id==="geo")return (g.rawPoints?.[pid]>0)||!!g.guesses?.[pid]?.[2];
 if(g.id==="estimate")return pid in (g.guesses||{});
 return !!g.guesses?.[pid];
}
const vbBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=vbBaseState.call(this,viewerId);
 m.rustig=!!this.data.rustig;
 const echt=this.data.game,g=m.game;
 if(echt&&g&&echt.id!=="podium"){
  const pool=vbPool(echt).filter(pid=>this.data.players[pid]?.connected);
  const klaar=pool.filter(pid=>vbDone(this,echt,pid));
  g.doneCount=klaar.length;
  g.doneTotal=pool.length;
  g.wachtOp=pool.filter(pid=>!klaar.includes(pid))
   .map(pid=>this.data.players[pid]?.name).filter(Boolean);
  g.meekijken=!!(viewerId&&echt.phase==="playing"&&!(echt.participants||[]).includes(viewerId));
  g.streaks={...(this.meerStreak||{})};
 }
 return m;
};

// ---------- Host-controls + rustig (server-side host-check) ----------
const vbBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id],g=this.data?.game;
 const VB=["kick","skipRound","plusTijd","hostOverdracht","rustig","autoNextUit"];
 if(p&&me&&VB.includes(p.type)){
  if(!me.host)return;
  if(p.type==="rustig"){
   this.data.rustig=!!p.value;
   this.meerSay(this.data.rustig?"🐢 Rustige timers aan: extra tijd voor iedereen (logisch begrensd, max 1,75× de basistijd).":"⏱️ Rustige timers uit.");
   return this.commit();
  }
  if(p.type==="kick"){
   const doel=String(p.targetId||"");
   if(!doel||doel===id||!this.data.players[doel])return;
   const naam=this.data.players[doel].name;
   (this.data.kicked=this.data.kicked||{})[doel]=Date.now();
   delete this.data.players[doel];
   for(const s of this.ctx.getWebSockets()){
    if(s.deserializeAttachment()?.id===doel){
     try{s.send(JSON.stringify({type:"kicked",message:"Je bent door de partyleider uit de kamer gezet."}))}catch{}
     try{s.close(4001,"kick")}catch{}
    }
   }
   this.meerSay(`🚪 ${naam} is uit de kamer gezet.`);
   await this.autoReveal();
   return this.commit();
  }
  if(p.type==="hostOverdracht"){
   const doel=String(p.targetId||"");
   if(!doel||doel===id||!this.data.players[doel]?.connected)return;
   this.data.hostId=doel;this.data.origHostId=doel;this.data.hostAuto=false;this.data.hostGoneAt=null;
   for(const x of Object.values(this.data.players))x.host=x.id===doel;
   this.meerSay(`👑 ${this.data.players[doel].name} is nu de partyleader.`);
   return this.commit();
  }
  if(p.type==="plusTijd"){
   if(!g||g.phase!=="playing"||g.revealed||!g.endsAt)return;
   g.endsAt+=30000;
   if(g.nextClueAt&&g.nextClueAt>Date.now())g.nextClueAt+=30000;
   if(g.goAt)g.goAt+=0; // reflex-signaal niet verschuiven
   this.meerSay("⏰ +30 seconden erbij!");
   return this.commit();
  }
  if(p.type==="autoNextUit"){
   if(g)delete g.autoNextAt;
   return this.commit();
  }
  if(p.type==="skipRound"){
   if(!g||g.id==="podium")return;
   if(g.id==="mrwhite"){
    // Fase overslaan via Mr White-logica, nooit revealCurrent (corruptie).
    if(g.mrFase==="onthullen")this.mrNaarHints?.(g);
    else if(g.mrFase==="hints")this.mrNaarDiscussie?.(g);
    else if(g.mrFase==="discussie")this.mrNaarStemmen?.(g);
    else if(g.mrFase==="stemmen")this.mrTally?.(g);
    return this.commit();
   }
   // Briefing (Hoger of Lager): host kan starten zonder dat
   // iedereen op "klaar" tikt, anders blokkeert één idle telefoon.
   if(g.phase==="briefing"){this.beginHigher();return this.commit()}
   if(g.revealed){if(this.vbNext())return this.commit();return}
   if(g.phase==="playing"){await this.revealCurrent();return this.commit()}
   return;
  }
 }
 return vbBaseHandle.call(this,ws,raw);
};

// Gekickte spelers komen er niet meteen weer in.
const vbBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 const u=new URL(req.url);
 if((u.pathname==="/ws"||u.pathname==="/check")&&this.data?.kicked){
  const id=u.searchParams.get("id")||"";
  if(id&&this.data.kicked[id]){
   return u.pathname==="/check"
    ?json({error:"Je bent door de partyleider uit deze kamer gezet."},403)
    :new Response("Uit de kamer gezet",{status:403});
  }
 }
 return vbBaseFetch.call(this,req);
};

// ---------- Browserkant: wordt geladen via /verbeter.js (als laatste) ----------
function verbeterClient(){
 const st=document.createElement("style");
 st.textContent=`
 .vb-invite{margin:14px 0;padding:16px;border:1px solid var(--line);border-radius:20px;text-align:center;background:#ffffff10}
 .vb-invite canvas{background:#fff;border-radius:12px;padding:8px;max-width:220px;width:60vw;height:auto}
 .vb-link{word-break:break-all;font-size:13px;color:var(--muted);margin:8px 0}
 .vb-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
 .vb-row button{flex:1;min-width:130px}
 .vb-strip{margin:10px 0;padding:10px 14px;border-radius:14px;background:#ffffff14;border:1px solid var(--line);font-weight:700}
 .vb-meekijk{background:#3a2a10;border-color:#8a6420;color:#ffe1a8}
 .vb-bar{height:10px;border-radius:6px;background:#ffffff22;overflow:hidden;margin:8px 0}
 .vb-bar i{display:block;height:100%;background:linear-gradient(90deg,#ffb703,#ff7a00);border-radius:6px;transition:width .25s linear}
 .vb-bar.vb-laag i{background:linear-gradient(90deg,#ff5a5f,#e63946)}
 .vb-host{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
 .vb-host button{flex:1;min-width:110px}
 .vb-mini{all:unset;cursor:pointer;font-size:15px;padding:4px 6px}
 @keyframes vbOp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
 .vb-stagger>*{animation:vbOp .45s ease both}
 .vb-stagger>*:nth-child(1){animation-delay:.05s}.vb-stagger>*:nth-child(2){animation-delay:.35s}
 .vb-stagger>*:nth-child(3){animation-delay:.65s}.vb-stagger>*:nth-child(4){animation-delay:.95s}
 .vb-stagger>*:nth-child(5){animation-delay:1.25s}.vb-stagger>*:nth-child(6){animation-delay:1.55s}
 .podium-col{animation:vbOp .6s ease both}
 .podium-col:nth-child(3){animation-delay:.1s}
 .podium-col:nth-child(1){animation-delay:.9s}
 .podium-col:nth-child(2){animation-delay:1.7s}
 #vbCount{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:60;font-size:110px;font-weight:900;color:var(--gold);text-shadow:0 6px 30px #000c}
 @media (prefers-reduced-motion:reduce){.vb-stagger>*,.podium-col{animation:none}}
 body[data-effects="off"] .vb-stagger>*,body[data-effects="off"] .podium-col{animation:none}
 `;
 document.head.appendChild(st);

 const trilAan=()=>localStorage.getItem("feesthal-tril")!=="0";
 const tril=patroon=>{try{if(trilAan()&&navigator.vibrate)navigator.vibrate(patroon)}catch(e){}};
 // Trilknop naast de geluidsknop
 const cb=$("codeBar");
 if(cb){
  const b=document.createElement("button");
  b.id="vbTril";b.type="button";b.className="vb-mini";
  b.textContent=trilAan()?"📳":"📴";b.title="Trillen aan/uit";
  b.onclick=()=>{localStorage.setItem("feesthal-tril",trilAan()?"0":"1");b.textContent=trilAan()?"📳":"📴";tril(30)};
  cb.append(b);
 }

 // ---------- Geluid voor alle spellen (ook zaterdag) ----------
 let AC=null;
 const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
 document.addEventListener("pointerdown",()=>{const c=ac();if(c&&c.state!=="running")c.resume()});
 function beep(f,dur,delay,vol,type){
  if(localStorage.getItem("feesthal-mute")==="1")return;
  const c=ac();if(!c)return;
  try{
   const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(delay||0);
   o.type=type||"sine";o.frequency.value=f;
   g.gain.setValueAtTime(vol||.06,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
   o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+0.02);
  }catch(e){}
 }
 const SFX={
  ronde:()=>{beep(660,.1,0);beep(880,.14,.12)},
  goed:()=>{beep(784,.1,0);beep(988,.18,.1)},
  fout:()=>{beep(330,.16,0,.05,"triangle");beep(262,.22,.14,.05,"triangle")},
  onthul:()=>{beep(520,.12,0,.06,"triangle");beep(784,.2,.12,.06,"triangle")},
  tik:()=>beep(1200,.05,0,.035,"square"),
  podium:()=>{[523,659,784,1047,784,1047,1319].forEach((f,i)=>beep(f,.18,i*.13,.07,"triangle"))}
 };

 // ---------- QR-code (eigen encoder, byte-modus, foutcorrectie M) ----------
 function qrMatrix(tekst){
  const TABEL={1:[26,10,1,0,0],2:[44,16,1,18,7],3:[70,26,1,22,7],4:[100,18,2,26,7],5:[134,24,2,30,7],6:[172,16,4,34,7]};
  const bytes=[];const utf8=unescape(encodeURIComponent(tekst));
  for(let i=0;i<utf8.length;i++)bytes.push(utf8.charCodeAt(i));
  let versie=0,dataCw=0;
  for(let v=1;v<=6;v++){const t=TABEL[v];const dc=t[0]-t[1]*t[2];if(bytes.length<=dc-2){versie=v;dataCw=dc;break}}
  if(!versie)return null;
  const [totaal,ecPerBlok,blokken,align,restBits]=TABEL[versie];
  // Bitstroom: modus 0100, lengte, data, terminator, padding
  const bits=[];
  const push=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>i)&1)};
  push(4,4);push(bytes.length,8);bytes.forEach(b=>push(b,8));
  push(0,Math.min(4,dataCw*8-bits.length));
  while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
  for(let i=0;data.length<dataCw;i++)data.push(i%2?0x11:0xec);
  // Reed-Solomon
  const EXP=new Array(512),LOG=new Array(256);
  for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11d}
  for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
  const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  let gen=[1];
  for(let i=0;i<ecPerBlok;i++){const ng=new Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){ng[j]^=mul(gen[j],EXP[i]);ng[j+1]^=gen[j]}gen=ng}
  const ecVan=blok=>{
   const res=new Array(ecPerBlok).fill(0);
   for(const b of blok){
    const factor=b^res.shift();res.push(0);
    for(let i=0;i<ecPerBlok;i++)res[i]^=mul(gen[ecPerBlok-1-i],factor);
   }
   return res;
  };
  const perBlok=dataCw/blokken,blokData=[],blokEc=[];
  for(let i=0;i<blokken;i++){const b=data.slice(i*perBlok,(i+1)*perBlok);blokData.push(b);blokEc.push(ecVan(b))}
  const cw=[];
  for(let i=0;i<perBlok;i++)for(let b=0;b<blokken;b++)cw.push(blokData[b][i]);
  for(let i=0;i<ecPerBlok;i++)for(let b=0;b<blokken;b++)cw.push(blokEc[b][i]);
  // Matrix
  const size=17+4*versie;
  const m=Array.from({length:size},()=>new Array(size).fill(null));
  const zet=(x,y,v)=>{if(x>=0&&x<size&&y>=0&&y<size)m[y][x]=v};
  const finder=(x0,y0)=>{
   for(let dy=-1;dy<8;dy++)for(let dx=-1;dx<8;dx++){
    const x=x0+dx,y=y0+dy;
    if(x<0||x>=size||y<0||y>=size)continue;
    const ring=dx>=0&&dx<7&&(dy===0||dy===6)||dy>=0&&dy<7&&(dx===0||dx===6);
    const kern=dx>=2&&dx<5&&dy>=2&&dy<5;
    m[y][x]=(ring||kern)?1:0;
   }
  };
  finder(0,0);finder(size-7,0);finder(0,size-7);
  for(let i=8;i<size-8;i++){const v=i%2?0:1;if(m[6][i]===null)m[6][i]=v;if(m[i][6]===null)m[i][6]=v}
  if(align){
   for(const cy of[6,align])for(const cx of[6,align]){
    if(m[cy][cx]!==null)continue;
    for(let dy=-2;dy<3;dy++)for(let dx=-2;dx<3;dx++)
     m[cy+dy][cx+dx]=(Math.max(Math.abs(dx),Math.abs(dy))!==1)?1:0;
   }
  }
  // Formaatinfo reserveren (masker 0, niveau M)
  for(let i=0;i<9;i++){if(m[8][i]===null)m[8][i]=0;if(m[i][8]===null)m[i][8]=0}
  for(let i=0;i<8;i++){if(m[8][size-1-i]===null)m[8][size-1-i]=0;if(m[size-1-i][8]===null)m[size-1-i][8]=0}
  m[size-8][8]=1;
  // Data plaatsen (zigzag, masker 0: (rij+kolom) even = omkeren)
  const databits=[];
  cw.forEach(b=>{for(let i=7;i>=0;i--)databits.push((b>>i)&1)});
  for(let i=0;i<restBits;i++)databits.push(0);
  let idx=0,op=true;
  for(let x=size-1;x>0;x-=2){
   if(x===6)x=5;
   for(let i=0;i<size;i++){
    const y=op?size-1-i:i;
    for(const xx of[x,x-1]){
     if(m[y][xx]!==null)continue;
     let bit=idx<databits.length?databits[idx++]:0;
     if((y+xx)%2===0)bit^=1;
     m[y][xx]=bit;
    }
   }
   op=!op;
  }
  // Formaatbits (BCH) plaatsen
  let fmt=0;{let d=0<<10;for(let i=14;i>=10;i--)if((d>>i)&1)d^=0x537<<(i-10);fmt=((0<<10)|d)^0x5412}
  const bit=i=>(fmt>>i)&1;
  for(let i=0;i<6;i++)m[i][8]=bit(i);
  m[7][8]=bit(6);m[8][8]=bit(7);m[8][7]=bit(8);
  for(let i=9;i<15;i++)m[8][14-i]=bit(i);
  for(let i=0;i<8;i++)m[8][size-1-i]=bit(i);
  for(let i=8;i<15;i++)m[size-15+i][8]=bit(i);
  m[size-8][8]=1;
  return m;
 }
 function tekenQr(canvas,tekst){
  const m=qrMatrix(tekst);
  if(!m)return false;
  const n=m.length,schaal=8,rand=4;
  canvas.width=(n+rand*2)*schaal;canvas.height=(n+rand*2)*schaal;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#10121b";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)
   if(m[y][x])ctx.fillRect((x+rand)*schaal,(y+rand)*schaal,schaal,schaal);
  return true;
 }

 // ---------- Join-link, QR en delen in de lobby ----------
 const joinLink=()=>location.origin+location.pathname+"?kamer="+(room||"");
 let inviteEl=null,qrVoor="";
 function toonInvite(){
  const host=$("roomInvite");
  if(!host||!room)return;
  if(!inviteEl){
   inviteEl=document.createElement("div");
   inviteEl.className="vb-invite";inviteEl.id="vbInvite";
   inviteEl.innerHTML=`<div class="eyebrow">📱 Laat vrienden scannen of deel de link</div>
    <canvas id="vbQr" width="264" height="264" aria-label="QR-code om mee te doen"></canvas>
    <div class="vb-link" id="vbLink"></div>
    <div class="vb-row">
     <button type="button" id="vbDeel">🔗 Deel uitnodiging</button>
     <button type="button" id="vbWhats" class="secondary">💬 WhatsApp</button>
     <button type="button" id="vbKopieer" class="secondary">📋 Kopieer link</button>
    </div>`;
   host.appendChild(inviteEl);
   $("vbDeel").onclick=async()=>{
    const tekst=`Doe mee met Feesthal! Kamer ${room}: ${joinLink()}`;
    try{
     if(navigator.share){await navigator.share({title:"Feesthal",text:tekst,url:joinLink()});return}
     throw new Error("geen share");
    }catch(e){
     try{await navigator.clipboard.writeText(joinLink());$("vbDeel").textContent="✓ Link gekopieerd"}catch(e2){}
    }
   };
   $("vbWhats").onclick=()=>{
    const tekst=encodeURIComponent(`Doe mee met Feesthal! Kamer ${room}: ${joinLink()}`);
    window.open("https://wa.me/?text="+tekst,"_blank");
   };
   $("vbKopieer").onclick=async()=>{
    try{await navigator.clipboard.writeText(joinLink());$("vbKopieer").textContent="✓ Gekopieerd"}catch(e){}
   };
  }
  if(qrVoor!==room){
   qrVoor=room;
   $("vbLink").textContent=joinLink();
   tekenQr($("vbQr"),joinLink());
  }
 }

 // ---------- Kleurkeuze bij join respecteren + kamercode onthouden ----------
 const basisProfiel=profileData;
 profileData=function(){
  const p=basisProfiel();
  if(!p)return p;
  try{
   const pref=JSON.parse(localStorage.getItem("feesthal-voorkeuren")||"{}");
   if(/^#[0-9a-fA-F]{6}$/.test(pref.kleur||""))p.color=pref.kleur;
  }catch(e){}
  return p;
 };
 const basisEnter=enterLobby;
 enterLobby=function(){
  basisEnter();
  // Kamercode blijft privé: niet onthouden/voorinvullen op start.
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  toonInvite();
 };
 // Gekickt: niet eindeloos opnieuw verbinden
 const basisConnect=connect;
 connect=function(){
  basisConnect();
  try{
   socket?.addEventListener?.("message",e=>{
    try{
     const d=JSON.parse(e.data);
     if(d.type==="kicked"){
      leaving=true;
      try{socket.close()}catch(err){}
      $("lobby").classList.add("hidden");
      $("setup").classList.remove("hidden");
      $("error").textContent=d.message||"Je bent uit de kamer gezet.";
     }
    }catch(err){}
   });
  }catch(e){}
 };

 // ---------- ?kamer=CODE, onthouden code, auto-submit ----------
 (function joinInit(){
  const params=new URLSearchParams(location.search||"");
  const uitUrl=(params.get("kamer")||params.get("code")||"").toUpperCase();
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  const code=/^[A-HJ-NP-Z]{4}$/.test(uitUrl)?uitUrl:"";
  const veld=$("roomcode");
  if(code&&veld&&!veld.value)veld.value=code;
  if(uitUrl&&code){
   $("joinBox")?.classList.remove("hidden");
   const naam=$("name").value.trim();
   if(naam){
    // Naam/karakter al bekend: direct de lobby in.
    setTimeout(()=>joinRoom(),50);
   }else{
    $("error").textContent="Je bent uitgenodigd. Vul je naam in en je zit er zo in!";
    setTimeout(()=>$("name").focus?.(),50);
   }
  }
  veld?.addEventListener?.("input",()=>{
   veld.value=veld.value.toUpperCase().replace(/[^A-HJ-NP-Z]/g,"").slice(0,4);
   if(/^[A-HJ-NP-Z]{4}$/.test(veld.value)&&$("name").value.trim())joinRoom();
  });
 })();

 // ---------- Rustige timers: host-schakelaar in de instellingen ----------
 (function rustigUi(){
  const card=document.querySelector("#panel-admin .card");
  if(!card||$("vbRustig"))return;
  const sec=document.createElement("div");
  sec.className="setting-section";
  sec.innerHTML=`<h3>🐢 Rustige timers</h3>
   <p class="note">Iedereen extra tijd. Fijn als lezen of tikken wat langer duurt. Samen met de moeilijkheid logisch begrensd: makkelijk + rustig is maximaal 1,75× de basistijd, moeilijk + rustig geeft de normale tijd (het rekenwerk blijft zwaarder).</p>
   <button type="button" id="vbRustig" class="secondary">Rustige timers: uit</button>`;
  card.append(sec);
  $("vbRustig").onclick=()=>{
   const aan=!(state&&state.rustig);
   send("rustig",{value:aan});
  };
 })();

 // ---------- Host-knoppen bij spelers (kick / overdragen) ----------
 function hostSpelerKnoppen(d){
  const me=(d.players||[]).find(p=>p.id===playerId);
  const lijst=$("players");
  if(!lijst||!me?.host)return;
  const rijen=lijst.children||[];
  (d.players||[]).forEach((p,i)=>{
   const rij=rijen[i];
   if(!rij||p.id===playerId||rij.dataset?.vb)return;
   if(rij.dataset)rij.dataset.vb="1";
   const maak=(label,titel,actie)=>{
    const b=document.createElement("button");
    b.type="button";b.className="vb-mini";b.textContent=label;b.title=titel;
    b.onclick=()=>actie();
    rij.appendChild(b);
   };
   maak("👑","Maak partyleader",()=>{if(typeof confirm!=="function"||confirm(`${p.name} partyleader maken? Jij bent het dan niet meer.`))send("hostOverdracht",{targetId:p.id})});
   maak("🚪","Zet uit de kamer",()=>{
    if(typeof confirm!=="function"||confirm(`${p.name} uit de kamer zetten?`))
     send("kick",{targetId:p.id});
   });
  });
 }

 // ---------- Spelscherm versieren: status, balk, ritme, geluid ----------
 let laatsteRonde="",laatsteOnthuld=false,laatstePodium=false,tikVoor=-1,balkTimer=null;
 function telOp(el,doel){
  if(!el)return;
  let stapNr=0;const stappen=18;
  const stap=()=>{
   stapNr++;
   const f=Math.min(1,stapNr/stappen);
   el.textContent=Math.round(doel*(1-Math.pow(1-f,3)));
   if(f<1)setTimeout(stap,50);
  };
  stap();
 }
 function countdown(){
  if($("vbCount"))return;
  const el=document.createElement("div");
  el.id="vbCount";document.body.appendChild(el);
  const stappen=["3","2","1","GO! 🎉"];
  // Frank 29-12: 3-2-1 ging veel te snel (450ms). Rustig
  // aftellen: bijna een seconde per stap, GO! even laten staan.
  stappen.forEach((s,i)=>setTimeout(()=>{
   el.textContent=s;beep(i===3?1047:660,.12,0,.07,"triangle");
   if(i===3)setTimeout(()=>el.remove(),700);
  },i*950));
 }
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  toonInvite();
  hostSpelerKnoppen(d);
  const rb=$("vbRustig");
  if(rb)rb.textContent="Rustige timers: "+(d.rustig?"aan (extra tijd)":"uit");
  // Streak-vlammetjes in de spelerslijst
  const streaks=d.game?.streaks||{};
  const rijen=$("players")?.children||[];
  (d.players||[]).forEach((p,i)=>{
   const rij=rijen[i],n=streaks[p.id]||0;
   if(rij&&n>=2&&!rij.dataset?.vbStreak){
    if(rij.dataset)rij.dataset.vbStreak="1";
    const s=document.createElement("span");
    s.className="player-meta";s.textContent=`🔥×${n}`;
    rij.appendChild(s);
   }
  });
 };
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  clearInterval(balkTimer);balkTimer=null;
  if(!g)return;
  const box=$("gameContent");
  if(!box)return;
  const me=(state?.players||[]).find(p=>p.id===playerId);
  const host=!!me?.host;

  if(g.id==="podium"){
   if(!laatstePodium){laatstePodium=true;tril([80,60,80,60,160])} // podiumgeluid doet alles.js al
   // Punten tellen op terwijl het podium 3→2→1 opbouwt (CSS-delay)
   box.querySelectorAll?.(".podium-points").forEach(el=>{
    const doel=parseInt(el.textContent,10);
    if(Number.isFinite(doel)&&doel>0){
     const eenheid=el.textContent.replace(/^[0-9]+/,"");
     const span=document.createElement("span");
     el.textContent="";el.appendChild(span);
     const t=document.createElement("span");t.textContent=eenheid;el.appendChild(t);
     telOp(span,doel);
    }
   });
   return;
  }
  laatstePodium=false;

  const rondeSleutel=g.id+":"+(g.round??0)+":"+(g.fase||"")+":"+(g.startedAt||"");
  const nieuweRonde=rondeSleutel!==laatsteRonde;
  if(nieuweRonde){
   laatsteRonde=rondeSleutel;laatsteOnthuld=false;tikVoor=-1;
   if(!g.revealed&&g.phase==="playing"){
    // alles.js speelt rondegeluid voor de andere spellen; de
    // zaterdagspellen sloegen dat over (wrapper-volgorde), die doen wij.
    if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(g.id))SFX.ronde();
    if(g.round===0&&(g.endsAt-g.startedAt)>=20000)countdown();
    if(g.drawerId===playerId||g.zenderId===playerId)tril(120);
   }
  }
  if(g.revealed&&!laatsteOnthuld){
   laatsteOnthuld=true;
   const mijn=g.results?.[playerId];
   if(mijn&&typeof mijn.correct==="boolean"){
    if(mijn.correct){SFX.goed();tril(60)}else{SFX.fout();tril([40,40,40])}
   }else if(mijn&&(mijn.points||0)>0){SFX.goed();tril(60)}
   else if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(g.id))SFX.onthul();
   // Gefaseerde onthulling: uitslagregels komen één voor één op
   box.classList?.add("vb-stagger");
  }
  if(!g.revealed)box.classList?.remove("vb-stagger");

  const strip=document.createElement("div");
  strip.id="vbStrip";
  strip.setAttribute?.("aria-live","polite");
  let html="";
  if(g.meekijken&&!g.revealed)
   html+=`<div class="vb-strip vb-meekijk">👀 Je kijkt mee met deze ronde. Volgende ronde doe je automatisch mee!</div>`;
  if(!g.revealed&&g.phase==="playing"&&typeof g.doneCount==="number"){
   const wacht=(g.wachtOp||[]).length?` · wacht op: ${g.wachtOp.map(escapeHtml).join(", ")}`:"";
   html+=`<div class="vb-strip">✅ ${g.doneCount}/${g.doneTotal} klaar${wacht}</div>`;
  }
  if(g.revealed){
   const mijn=g.results?.[playerId];
   const uitleg=g.scoreUitleg?.[playerId];
   if(mijn||uitleg){
    const totaal=uitleg?uitleg.totaal:(typeof mijn==="number"?mijn:(mijn?.points||0));
    const icoon=mijn&&typeof mijn.correct==="boolean"?(mijn.correct?"✅ Goed!":"❌ Helaas"):(totaal>0?"✅ Goed!":"🏁 Uitslag");
    let delen="";
    if(uitleg&&(uitleg.dubbel||uitleg.combo||uitleg.comeback||uitleg.steal)){
     const stukken=[`basis ${uitleg.basis}`];
     if(uitleg.dubbel)stukken.push(`⭐ dubbel +${uitleg.dubbel}`);
     if(uitleg.combo)stukken.push(`🔥 combo ×${uitleg.comboN} +${uitleg.combo}`);
     if(uitleg.comeback)stukken.push(`🚀 comeback +${uitleg.comeback}`);
     if(uitleg.steal)stukken.push(`🎯 steal +${uitleg.steal}`);
     delen=`<div style="font-weight:600;font-size:13px;opacity:.9">${stukken.join(" · ")}</div>`;
    }
    html+=`<div class="vb-strip">${icoon} · <span id="vbPunten">0</span> ${escapeHtml(pointUnit())} deze ronde${delen}</div>`;
   }
   if(g.autoNextAt)
    html+=`<div class="vb-strip">⏭️ Volgende ronde over <span id="vbAutoSec">15</span>s<div class="vb-bar"><i id="vbAutoBar" style="width:100%"></i></div></div>`;
  }
  if(g.endsAt&&g.startedAt&&!g.revealed&&g.phase==="playing"&&!g.pausedAt)
   html+=`<div class="vb-bar" id="vbTimerBar"><i id="vbTimerFill" style="width:100%"></i></div>`;
  if(host&&(g.phase==="playing"||g.phase==="briefing")){
   html+=`<div class="vb-host">
    ${!g.revealed?`<button type="button" class="secondary" id="vbPlus">⏰ +30s</button>
    <button type="button" class="secondary" id="vbSkip">⏭️ Ronde overslaan</button>`:""}
    ${g.revealed&&g.autoNextAt?`<button type="button" id="vbVersnel">⏩ Nu door</button>
    <button type="button" class="secondary" id="vbBlijf">⏸️ Blijf hier</button>`:""}
   </div>`;
  }
  strip.innerHTML=html;
  box.querySelector?.("#vbStrip")?.remove();
  box.prepend(strip);
  $("vbPlus")?.addEventListener?.("click",()=>send("plusTijd"));
  $("vbSkip")?.addEventListener?.("click",()=>send("skipRound"));
  $("vbVersnel")?.addEventListener?.("click",()=>send("skipRound"));
  $("vbBlijf")?.addEventListener?.("click",()=>send("autoNextUit"));
  if(g.revealed&&(g.results?.[playerId]||g.scoreUitleg?.[playerId])){
   const mijn=g.results?.[playerId];
   telOp($("vbPunten"),g.scoreUitleg?.[playerId]?.totaal??(typeof mijn==="number"?mijn:(mijn?.points||0)));
  }
  if(g.meekijken&&!g.revealed){
   // Invoer uit voor laatkomers (host-knoppen en chat blijven werken)
   box.querySelectorAll?.("button,input,select,textarea").forEach(el=>{
    if(!["vbPlus","vbSkip"].includes(el.id))el.disabled=true;
   });
  }
  // Timerbalk + laatste-5-seconden-tik + auto-doorgaan-balk
  const werkBij=()=>{
   const nu=Date.now();
   const fill=$("vbTimerFill"),bar=$("vbTimerBar");
   if(fill&&g.endsAt){
    const totaal=Math.max(1,g.endsAt-g.startedAt);
    const rest=Math.max(0,g.endsAt-nu);
    fill.style.width=Math.min(100,rest/totaal*100)+"%";
    bar?.classList?.toggle("vb-laag",rest<=5000);
    const sec=Math.ceil(rest/1000);
    if(sec<=5&&sec>0&&sec!==tikVoor){tikVoor=sec;SFX.tik();if(sec<=3)tril(25)}
   }
   const autoBar=$("vbAutoBar"),autoSec=$("vbAutoSec");
   if(autoBar&&g.autoNextAt){
    const rest=Math.max(0,g.autoNextAt-nu);
    autoBar.style.width=Math.min(100,rest/150)+"%";
    if(autoSec)autoSec.textContent=Math.ceil(rest/1000);
   }
  };
  werkBij();
  balkTimer=setInterval(werkBij,250);
 };
}
const VERBETER_JS="("+verbeterClient.toString()+")();";
