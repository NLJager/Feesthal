// ============================================================
// FEESTHAL zaterdagavond: vijf nieuwe spellen + avondmodus + pauze
// Spellen: Blufquiz, Meest waarschijnlijke…, Golflengte,
// Zeg hetzelfde en Emoji-raadsel. Allemaal servergestuurd,
// 2–12 spelers, punten via award() (teams middelen dus mee),
// onthulling via de bestaande revealCurrent-keten (dubbele
// punten, combo's, badges en leiding-meldingen werken mee).
// Geheimen (echte antwoord, auteurs van blufs, doelpositie)
// staan alleen in this.zat en worden in data.secret bewaard
// (zie feesthal-fix.js), nooit in de status naar spelers.
// ============================================================

const ZAT={bluf:{rounds:5},waarschijnlijk:{rounds:6},golf:{rounds:6},zeg:{rounds:6},emoji:{rounds:8},wie:{rounds:4}};
const ZAT_IDS=Object.keys(ZAT);
const ZAT_NAMES={bluf:"Blufquiz",waarschijnlijk:"Meest waarschijnlijke…",golf:"Golflengte",zeg:"Zeg hetzelfde",emoji:"Emoji-raadsel",wie:"Wie ben ik?"};
const ALLE_NAMEN={higher:"Hoger of Lager",geo:"Wereldraadsel",draw:"Teken & Raad",estimate:"Schat het!",pano:"🌍 Waar ben ik? (Geo-raadspel)",rekenen:"Snelrekenen",stroop:"Kleurenkwis",spreuk:"Spreekwoorden",quiz:"Weetjes-quiz",reflex:"Wachten op groen",...ZAT_NAMES};

// Blufquiz: [zin met ___, echt antwoord]. Eigen zinnen, antwoorden
// zijn gewone feiten; de lol zit in de verzonnen antwoorden.
const BLUF=[
["Een octopus heeft ___ harten.","drie"],
["De eerste Nederlandse astronaut heette ___ .","Wubbo Ockels"],
["Een groep flamingo's noem je een ___ .","flamboyance"],
["Het langste woord in het Nederlands dat je met één hand typt is ___ .","stewardess"],
["Een koe kan geen trap ___ .","aflopen"],
["De uitvinder van de pindakaas heette ___ .","Marcellus Gilmore Edson"],
["In Zwitserland is het verboden om na tien uur 's avonds ___ door te spoelen.","de wc"],
["Een slak kan wel ___ jaar slapen.","drie"],
["Het hart van een blauwe vinvis is zo groot als een ___ .","kleine auto"],
["De eerste computerbug was echt een ___ .","mot"],
["In Schotland is de eenhoorn het ___ dier.","nationale"],
["Een dag op Venus duurt langer dan een ___ op Venus.","jaar"],
["Het woord 'robot' komt uit het Tsjechisch en betekent ___ .","dwangarbeid"],
["Zeepaardjes zijn de enige dieren waarbij het ___ zwanger wordt.","mannetje"],
["De Eiffeltoren wordt in de zomer door de warmte ___ centimeter hoger.","vijftien"],
["Een groep uilen heet een ___ .","parlement"],
["Het eerste wat in de ruimte werd gegeten was ___ .","appelmoes"],
["In Japan kun je ijs kopen met de smaak ___ .","inktvis"],
["Een mens deelt ongeveer de helft van zijn DNA met een ___ .","banaan"],
["De oudste boom ter wereld is ruim ___ jaar oud.","vijfduizend"],
["Kangoeroes kunnen niet ___ lopen.","achteruit"],
["Het geluid van een eend heeft geen ___ .","echo"],
["In IJsland zijn er geen ___ .","muggen"],
["Een wolk weegt gemiddeld evenveel als ___ olifanten.","honderd"],
["De eerste sms ooit luidde: ___ .","vrolijk kerstfeest"],
["Zeesterren hebben geen ___ .","hersenen"],
["Het nationale dier van Schotland is de ___ .","eenhoorn"],
["Een bij moet voor één pot honing ongeveer ___ bloemen bezoeken.","twee miljoen"],
["In Frankrijk mag je een varken geen ___ noemen.","Napoleon"],
["De tong van een giraffe is ___ van kleur.","blauw"],
["Het langste plaatsnaam in Nederland is ___ .","Gasselterboerveenschemond"],
["Een groep kraaien heet een ___ .","moord"],
["Astronauten kunnen in de ruimte niet ___ .","boeren"],
["Het eerste dier in een heteluchtballon was een ___ .","schaap"],
["In Australië zijn er meer ___ dan mensen.","kangoeroes"],
["Een menselijke neus kan ongeveer ___ geuren onderscheiden.","een biljoen"]
];

// Meest waarschijnlijke…: stem op een speler aan tafel.
const WAARSCHIJNLIJK=[
"Wie valt als eerste in slaap op de bank?",
"Wie zou het langst overleven op een onbewoond eiland?",
"Wie wordt als eerste miljonair?",
"Wie vergeet altijd waar de sleutels liggen?",
"Wie kan het beste een geheim bewaren?",
"Wie zou zonder aarzelen een spin oppakken?",
"Wie is het meest verslaafd aan de telefoon?",
"Wie wint een eetwedstrijd bitterballen?",
"Wie zou verdwalen mét navigatie aan?",
"Wie wordt ooit beroemd op internet?",
"Wie huilt het eerst bij een zielige film?",
"Wie is het slechtst in liegen?",
"Wie zou een week zonder koffie niet overleven?",
"Wie danst het wildst als niemand kijkt?",
"Wie komt altijd te laat?",
"Wie zou het beste een toespraak improviseren?",
"Wie praat het meest tegen huisdieren?",
"Wie wordt als eerste opa of oma van de groep?",
"Wie kan het langst zonder lachen blijven kijken?",
"Wie zou meedoen aan een survivalprogramma?",
"Wie heeft de rommeligste auto?",
"Wie vergeet verjaardagen het vaakst?",
"Wie zou een spookhuis als eerste uitrennen?",
"Wie is het meest competitief bij bordspellen?",
"Wie kan het beste koken voor een heel gezelschap?",
"Wie zou per ongeluk een hele serie in één nacht kijken?",
"Wie heeft altijd honger, ook net na het eten?",
"Wie zou het eerst een eigen café openen?",
"Wie is het beste in het raden van liedjes?",
"Wie zou verdwalen in een eigen woonplaats?",
"Wie geeft de beste knuffels?",
"Wie zou een marathon uitlopen zonder training?",
"Wie is het meest bang voor onweer?",
"Wie kan het beste geheimen van anderen doorvertellen?",
"Wie zou als eerste op het podium klimmen bij karaoke?",
"Wie heeft de luidste lach?",
"Wie zou een maand zonder internet volhouden?",
"Wie wordt het eerst herkend door de snackbar?",
"Wie kan het beste een baby in slaap krijgen?",
"Wie zou een schatkaart het snelst oplossen?"
];

// Golflengte: [linkerpool, rechterpool]
const GOLF=[
["Koud","Heet"],["Saai","Spannend"],["Goedkoop","Duur"],["Zacht","Hard"],
["Langzaam","Snel"],["Stil","Luidruchtig"],["Lelijk","Mooi"],["Gevaarlijk","Veilig"],
["Oud","Nieuw"],["Klein","Groot"],["Smerig","Schoon"],["Moeilijk","Makkelijk"],
["Verdrietig","Vrolijk"],["Licht","Zwaar"],["Droog","Nat"],["Scherp","Bot"],
["Arm","Rijk"],["Zwak","Sterk"],["Donker","Licht"],["Vies","Lekker"],
["Traag","Vlug"],["Nutteloos","Nuttig"],["Kinderachtig","Volwassen"],["Gewoon","Bijzonder"],
["Vriendelijk","Onvriendelijk"],["Rustig","Druk"],["Plat","Hoog"],["Smal","Breed"],
["Zuur","Zoet"],["Bros","Stevig"],["Vervelend","Gezellig"],["Onbekend","Beroemd"]
];

// Zeg hetzelfde: categorie, iedereen schrijft één woord.
const ZEG=[
"Een kleur","Een dier op de boerderij","Iets in de koelkast","Een Nederlandse stad",
"Een sport","Iets wat je meeneemt naar het strand","Een muziekinstrument","Een groente",
"Een beroep","Iets in de badkamer","Een filmgenre","Een drankje",
"Iets wat rolt","Een boom","Een voertuig","Iets wat je aantrekt in de winter",
"Een insect","Iets in een gereedschapskist","Een maand","Een lichaamsdeel",
"Iets wat vliegt","Een snoepje","Een meubelstuk","Iets wat geluid maakt",
"Een land in Europa","Iets in de keuken","Een vis","Iets wat je leest",
"Een feestdag","Iets wat smelt","Een bloem","Iets in de slaapkamer",
"Een huisdier","Iets wat je op vakantie doet","Een getal onder de tien","Iets wat groen is"
];

// Emoji-raadsel: [emoji's, goed antwoord, drie foute]
const EMOJI=[
["🐶🚀🌙","Hond in de ruimte","Ruimtehondje","Maanwandeling","Sterrenhond"],
["🍟🧀🥓","Patat met kaas en spek","Kapsalon","Frikandel speciaal","Hamburger"],
["🌧️☂️💃","Dansen in de regen","Regenjas","Paraplu verkopen","Zingen onder de douche"],
["🏠🔥🚒","Brandweer blust huisbrand","Kampvuur","Huis te koop","Verhuizing"],
["🐱👑🏰","Kat is koning van het kasteel","Prinses op de erwt","Kattenhotel","Ridder te paard"],
["⚽🏆🎉","Voetbalteam wint de beker","Verjaardagsfeest","Sportdag op school","Goal!"],
["🚲🌷🇳🇱","Fietsen tussen de tulpen","Vakantie in Frankrijk","Tulpen plukken","Rondvaart"],
["🍕🍍🤔","Ananas op pizza: ja of nee?","Pizza bakken","Italiaans restaurant","Fruitmand"],
["🦁👑🌅","Koning van de savanne","Zonsopgang","Safari","Dierentuin"],
["📚🐛🤓","Boekenwurm","Studeren voor examen","Bibliotheek","Leesclub"],
["🎸🔥🤘","Rockconcert","Gitaarles","Kampvuurliedjes","Muziekfestival"],
["🐷💰🏦","Spaarvarken","Bankoverval","Varkensstal","Geld verdienen"],
["🌊🏄‍♂️☀️","Surfen op zee","Zwemles","Stranddag","Bootje varen"],
["🍰🎂🕯️","Verjaardagstaart met kaarsjes","Bakkerij","Bruiloft","High tea"],
["🚗💨🏁","Autorace","File op de snelweg","Rijles","Tankstation"],
["🦉🌙📖","Uil leest 's nachts","Avondschool","Sprookje voor het slapengaan","Nachtdienst"],
["🍦☀️😋","IJsje in de zon","Zomerfeest","IJssalon","Smeltende sneeuwpop"],
["🐝🍯🌻","Bij maakt honing","Bloemenwinkel","Zonnebloemveld","Picknick"],
["🎩🐰✨","Goochelaar tovert konijn","Circus","Toverstaf","Verkleedfeest"],
["🏋️💪🥇","Sterkste van de sportschool","Olympische Spelen","Krachttraining","Winnaar"],
["🌴🥥🏝️","Onbewoond eiland","Kokosnoot plukken","Tropische vakantie","Piraat"],
["🚂🌉🏔️","Trein door de bergen","Bergbeklimmen","Station","Rondreis"],
["🍓🥛🥤","Aardbeienmilkshake","Ontbijt","Smoothiebar","Koeien melken"],
["🦊🍇🌳","Vos en de druiven","Wijngaard","Boswandeling","Fruit plukken"],
["🎣🐟🌅","Vissen bij zonsopgang","Visrestaurant","Aquarium","Boot huren"],
["🧀🐭🕳️","Muis steelt kaas","Kaasmarkt","Muizenval","Gatenkaas"],
["🚀👨‍🚀🪐","Astronaut naar een andere planeet","Maanlanding","Sterrenkijken","Ruimteschip"],
["🍻🎉🪩","Feestavond met vrienden","Verjaardag","Discotheek","Café"]
];


// Wie ben ik?: iedereen ziet de identiteit van de anderen, behalve
// die van zichzelf. Stel ja/nee-vragen aan tafel en raad wie je bent.
// [emoji, identiteit, categorie]
const WIE=[
["🦁","Leeuw","Dier"],["🐧","Pinguïn","Dier"],["🦒","Giraffe","Dier"],["🐙","Octopus","Dier"],
["🦉","Uil","Dier"],["🐷","Varken","Dier"],["🦊","Vos","Dier"],["🐢","Schildpad","Dier"],
["🎅","Sinterklaas","Personage"],["🏴‍☠️","Piraat","Personage"],["🧙","Tovenaar","Personage"],
["👸","Prinses","Personage"],["🦸","Superheld","Personage"],["🧛","Vampier","Personage"],
["🤖","Robot","Personage"],["👽","Alien","Personage"],["🧑‍🚀","Astronaut","Beroep"],
["👨‍🍳","Kok","Beroep"],["👩‍⚕️","Dokter","Beroep"],["👮","Politieagent","Beroep"],
["🧑‍🚒","Brandweerman","Beroep"],["👨‍🏫","Leraar","Beroep"],["🦷","Tandarts","Beroep"],
["🎤","Zanger","Beroep"],["⚽","Voetballer","Beroep"],["🍕","Pizza","Eten"],
["🍦","IJsje","Eten"],["🧀","Kaas","Eten"],["🍌","Banaan","Eten"],["🌭","Hotdog","Eten"],
["🎂","Verjaardagstaart","Eten"],["🍟","Patat","Eten"],["🚲","Fiets","Voorwerp"],
["☂️","Paraplu","Voorwerp"],["🎸","Gitaar","Voorwerp"],["📱","Telefoon","Voorwerp"],
["🕰️","Klok","Voorwerp"],["🚀","Raket","Voorwerp"],["🏰","Kasteel","Plek"],
["🌋","Vulkaan","Plek"],["🏝️","Onbewoond eiland","Plek"],["🎪","Circus","Plek"],
["⚓","Kapitein","Beroep"],["🕵️","Detective","Personage"],["🧜","Zeemeermin","Personage"],
["🐲","Draak","Personage"],["🦄","Eenhoorn","Dier"],["🍄","Paddenstoel","Natuur"],
["🌻","Zonnebloem","Natuur"],["❄️","Sneeuwpop","Personage"],
["🐶","Bruno de beagle","Dier"],["🦩","Flamingo","Dier"],["🦔","Egel","Dier"],
["🦭","Zeehond","Dier"],["🦜","Papegaai","Dier"],["🐄","Koe","Dier"],
["🦓","Zebra","Dier"],["🐺","Wolf","Dier"],["🦇","Vleermuis","Dier"],
["🎩","Goochelaar","Personage"],["🧟","Zombie","Personage"],["👻","Spook","Personage"],
["🧚","Fee","Personage"],["🎅","Kerstman","Personage"],["🦸‍♀️","Superheldin","Personage"],
["🕺","Disco-danser","Personage"],["🧑‍🌾","Boer","Beroep"],["🧑‍🎨","Kunstenaar","Beroep"],
["🧑‍🔬","Wetenschapper","Beroep"],["💈","Kapper","Beroep"],["🧑‍⚖️","Rechter","Beroep"],
["🏋️","Gewichtheffer","Beroep"],["🧀","Kaasboer","Beroep"],["🍺","Bierbrouwer","Beroep"],
["🥞","Pannenkoek","Eten"],["🍩","Donut","Eten"],["🧇","Wafel","Eten"],
["🌮","Taco","Eten"],["🍣","Sushi","Eten"],["🥒","Augurk","Eten"],
["🧅","Ui","Eten"],["🍰","Gebakje","Eten"],["🎺","Trompet","Voorwerp"],
["🧭","Kompas","Voorwerp"],["🔦","Zaklamp","Voorwerp"],["🪁","Vlieger","Voorwerp"],
["🛼","Rolschaats","Voorwerp"],["🧸","Knuffelbeer","Voorwerp"],["🏖️","Strand","Plek"],
["🎡","Reuzenrad","Plek"],["🏟️","Stadion","Plek"],["🌉","Brug","Plek"],
["⛺","Tent","Plek"],["🌈","Regenboog","Natuur"],["⛈️","Onweersbui","Natuur"],
["🌵","Cactus","Natuur"],["🍁","Herfstblad","Natuur"]
];

const zatNorm=v=>String(v||"").trim().toLowerCase().replace(/\s+/g," ");
const zatDeck=bank=>shuffle(bank.map((_,i)=>i));

Object.assign(FeesthalRoom.prototype,{
 // ---------- Starten ----------
 async zatMessage(p,id,me,fail){
  const g=this.data.game;
  if(p.type==="startGame"&&ZAT_IDS.includes(p.gameId)){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   if(this.connectedIds().length<2){fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.zatStart(p.gameId);
   return true;
  }
  if(!g||!ZAT_IDS.includes(g.id)||g.revealed||g.phase!=="playing")return false;
  if(p.type==="zReveal"&&me.host){await this.revealCurrent();return true}
  if(!g.participants.includes(id))return true; // halverwege erbij: meekijken, volgende ronde meedoen
  if(g.guesses[id])return true; // één keer per fase, dubbele tikken tellen niet
  const tekst=String(p.value??"").trim().slice(0,60);
  if(p.type==="zTekst"&&(g.id==="bluf"&&g.fase==="schrijf"||g.id==="zeg")){
   if(tekst.length<1)return true;
   if(g.id==="bluf")this.zat.fakes[id]=tekst;else this.zat.words[id]=tekst;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zHint"&&g.id==="golf"&&g.fase==="hint"&&id===g.zenderId){
   if(tekst.length<1)return true;
   this.zat.hint=tekst;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zStem"&&g.id==="bluf"&&g.fase==="stem"){
   const idx=Number(p.value);
   if(!Number.isInteger(idx)||!this.zat.options[idx])return true;
   if(this.zat.options[idx].author===id)return true; // niet op je eigen bluf stemmen
   this.zat.votes[id]=idx;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zKies"&&g.id==="wie"){
   const idx=Number(p.value);
   const opties=this.zat.optiesPerSpeler?.[id]||[];
   if(!Number.isInteger(idx)||!opties[idx])return true;
   this.zat.picks[id]=opties[idx];
   this.zat.times[id]=Date.now();
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zKies"&&(g.id==="waarschijnlijk"||g.id==="emoji")){
   if(g.id==="waarschijnlijk"){
    if(!g.participants.includes(String(p.value)))return true;
    this.zat.picks[id]=String(p.value);
   }else{
    const idx=Number(p.value);
    if(!Number.isInteger(idx)||!g.options[idx])return true;
    this.zat.picks[id]=idx;
   }
   this.zat.times[id]=Date.now();
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zSteal"&&g.id==="golf"&&g.fase==="steal"&&(g.stealVoor||[]).includes(id)){
   if(!["links","rechts"].includes(p.value))return true;
   (this.zat.steal=this.zat.steal||{})[id]=p.value;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zSlider"&&g.id==="golf"&&g.fase==="raad"&&id!==g.zenderId){
   const v=Number(p.value);
   if(!Number.isFinite(v))return true;
   this.zat.picks[id]=Math.max(0,Math.min(100,Math.round(v)));
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  return false;
 },
 zatStart(id){
  const bank={bluf:BLUF,waarschijnlijk:WAARSCHIJNLIJK,golf:GOLF,zeg:ZEG,emoji:EMOJI,wie:WIE}[id];
  this.zat={deck:zatDeck(bank),fakes:{},votes:{},options:[],words:{},picks:{},times:{},hint:null,target:null,answer:null,identiteiten:{},optiesPerSpeler:{}};
  this.zatRound(id,0);
 },
 zatRound(id,n){
  const z=this.zat,idx=z.deck[n%z.deck.length];
  const startedAt=Date.now(),endsAt=startedAt+this.timer(id)*1000;
  const basis={id,phase:"playing",round:n,total:this.roundsFor(id),participants:this.connectedIds(),
   guesses:{},results:{},revealed:false,startedAt,endsAt};
  z.fakes={};z.votes={};z.options=[];z.words={};z.picks={};z.times={};z.hint=null;z.target=null;z.answer=null;z.steal={};z.stealGedaan=false;z.eigenAuteurId=null;
  if(id==="bluf"){z.answer=BLUF[idx][1];this.data.game={...basis,fase:"schrijf",prompt:BLUF[idx][0]}}
  else if(id==="waarschijnlijk"){this.data.game={...basis,fase:"stem",prompt:WAARSCHIJNLIJK[idx]}}
  else if(id==="golf"){
   const ids=basis.participants;
   z.target=5+Math.floor(Math.random()*91);
   this.data.game={...basis,fase:"hint",prompt:"De zender ziet een geheime plek op de schaal en geeft één hint.",
    links:GOLF[idx][0],rechts:GOLF[idx][1],zenderId:ids[n%ids.length]};
  }
  else if(id==="zeg"){this.data.game={...basis,fase:"schrijf",prompt:ZEG[idx]}}
  else if(id==="wie"){
   // Unieke identiteit per speler; opties: eigen identiteit + 3 afleiders
   // uit dezelfde categorie (of willekeurig als de categorie te klein is).
   const ids=basis.participants;
   const gekozen=shuffle(WIE.map((_,i)=>i)).slice(0,ids.length);
   z.identiteiten={};z.optiesPerSpeler={};
   ids.forEach((pid,i)=>{
    const eigen=WIE[gekozen[i]];
    z.identiteiten[pid]=eigen;
    const zelfdeCat=shuffle(WIE.filter(w=>w[2]===eigen[2]&&w[1]!==eigen[1]));
    const rest=shuffle(WIE.filter(w=>w[2]!==eigen[2]));
    const afleiders=[...zelfdeCat,...rest].slice(0,3);
    z.optiesPerSpeler[pid]=shuffle([eigen,...afleiders]).map(w=>w[0]+" "+w[1]);
   });
   this.data.game={...basis,fase:"raad",prompt:"Wie ben ik?"};
  }
  else{const e=EMOJI[idx];z.answer=e[1];this.data.game={...basis,fase:"kies",prompt:e[0],options:shuffle(e.slice(1))}}
 },
 // Fase-overgang of onthulling; één ingang voor timer, host en iedereen-klaar.
 zatReveal(){
  const g=this.data.game,z=this.zat;
  if(g.id==="bluf"&&g.fase==="schrijf"){
   // Opties: echt antwoord + unieke blufs (niet het echte antwoord).
   const gezien=new Set([zatNorm(z.answer)]),opts=[{text:z.answer,author:null}];
   for(const pid of g.participants){
    const f=z.fakes[pid];
    if(!f||gezien.has(zatNorm(f)))continue;
    gezien.add(zatNorm(f));opts.push({text:f,author:pid});
   }
   // Te weinig opties (iedereen schreef het echte antwoord of niets):
   // vul aan met antwoorden uit andere vragen als afleiders.
   for(const item of shuffle(BLUF)){
    if(opts.length>=4)break;
    if(!gezien.has(zatNorm(item[1]))){gezien.add(zatNorm(item[1]));opts.push({text:item[1],author:null,afleider:true})}
   }
   z.options=shuffle(opts);z.votes={};
   g.fase="stem";g.options=z.options.map(o=>o.text);
   g.guesses={};
   // Wie het echte antwoord al schreef, stemt niet mee (die weet het al).
   for(const pid of g.participants)if(z.fakes[pid]&&zatNorm(z.fakes[pid])===zatNorm(z.answer))g.guesses[pid]=true;
   // Persoonlijke blufvraag: de auteur kent het antwoord en stemt
   // niet mee (bluf schrijven om anderen te vangen mag wel).
   if(z.eigenAuteurId&&g.participants.includes(z.eigenAuteurId))g.guesses[z.eigenAuteurId]=true;
   g.startedAt=Date.now();g.endsAt=g.startedAt+Math.max(20,this.timer("bluf"))*1000;
   return;
  }
  if(g.id==="golf"&&g.fase==="hint"){
   if(!z.hint)z.hint="(geen hint gegeven)";
   g.fase="raad";g.hint=z.hint;z.picks={};
   g.guesses={[g.zenderId]:true};
   g.startedAt=Date.now();g.endsAt=g.startedAt+this.timer("golf")*1000;
   return;
  }
  if(g.id==="golf"&&g.fase==="raad"&&!z.stealGedaan){
   // Steal-kans (zoals Wavelength): wie ruim miste (>10 ernaast)
   // mag nog gokken of het doel links of rechts van de eigen
   // slider zit. Goed = +200. Wie dichtbij zat, kijkt toe.
   const kandidaten=g.participants.filter(pid=>pid!==g.zenderId
    &&z.picks[pid]!=null&&Math.abs(z.picks[pid]-z.target)>10);
   if(kandidaten.length){
    z.stealGedaan=true;z.steal={};
    g.fase="steal";g.stealVoor=kandidaten;
    g.guesses={};
    for(const pid of g.participants)g.guesses[pid]=!kandidaten.includes(pid);
    g.startedAt=Date.now();
    g.endsAt=g.startedAt+Math.max(15,Math.ceil(this.timer("golf")/2))*1000;
    return;
   }
  }
  g.revealed=true;g.results={};
  const personal={};
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  if(g.id==="bluf"){
   const echtIdx=z.options.findIndex(o=>o.author===null&&!o.afleider);
   for(const pid of g.participants){
    let pts=0,correct=false;
    if(z.fakes[pid]&&zatNorm(z.fakes[pid])===zatNorm(z.answer)&&pid!==z.eigenAuteurId){pts+=1000;correct=true}
    else if(z.votes[pid]===echtIdx){pts+=1000;correct=true}
    const gevangen=Object.values(z.votes).filter(v=>z.options[v]?.author===pid).length;
    pts+=gevangen*500;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct,gevangen,bluf:z.fakes[pid]||null};
   }
   g.answer=z.answer;
   g.optiesUitslag=z.options.map((o,i)=>({text:o.text,echt:i===echtIdx,
    auteur:o.author?naam(o.author):null,
    stemmen:Object.keys(z.votes).filter(pid=>z.votes[pid]===i).map(naam)}));
  }else if(g.id==="waarschijnlijk"){
   const telling={};
   for(const pid of g.participants)if(z.picks[pid])telling[z.picks[pid]]=(telling[z.picks[pid]]||0)+1;
   const max=Math.max(0,...Object.values(telling));
   const winnaars=Object.keys(telling).filter(pid=>telling[pid]===max&&max>0);
   for(const pid of g.participants){
    const goed=winnaars.includes(z.picks[pid]);
    let pts=goed?600:0;
    if(winnaars.includes(pid))pts+=300;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct:goed,stemmen:telling[pid]||0,keuze:z.picks[pid]?naam(z.picks[pid]):null};
   }
   g.winnaars=winnaars.map(naam);
  }else if(g.id==="golf"){
   const raders=g.participants.filter(pid=>pid!==g.zenderId);
   let som=0,geteld=0;
   for(const pid of raders){
    const v=z.picks[pid],afstand=v==null?null:Math.abs(v-z.target);
    const basis=afstand==null?0:afstand<=5?1000:Math.max(0,1000-afstand*20);
    if(v!=null){som+=basis;geteld++}
    const stealKeuze=z.steal?.[pid]||null;
    const stealGoed=!!stealKeuze&&v!=null&&((stealKeuze==="links"&&z.target<v)||(stealKeuze==="rechts"&&z.target>v));
    const pts=basis+(stealGoed?200:0);
    if(stealGoed)((g.bonusUitleg=g.bonusUitleg||{})[pid]=g.bonusUitleg[pid]||{}).steal=200;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct:afstand!=null&&afstand<=10,waarde:v??null,afstand,
     steal:stealKeuze?{keuze:stealKeuze,goed:stealGoed,bonus:stealGoed?200:0}:null};
   }
   const zenderPts=geteld?Math.round(som/geteld/2):0;
   personal[g.zenderId]=zenderPts;
   g.results[g.zenderId]={points:zenderPts,correct:zenderPts>=250,waarde:null,afstand:null,zender:true};
   g.doel=z.target;g.hint=z.hint;
  }else if(g.id==="zeg"){
   const groepen={};
   for(const pid of g.participants){
    const w=z.words[pid];if(!w)continue;
    (groepen[zatNorm(w)]||=[]).push(pid);
   }
   for(const pid of g.participants){
    const w=z.words[pid],match=w?(groepen[zatNorm(w)]||[]).length-1:0;
    const pts=match>0?400+match*200:0;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct:match>0,woord:w||null,match};
   }
  }else if(g.id==="wie"){
   for(const pid of g.participants){
    const eigen=z.identiteiten[pid];
    const keuze=z.picks[pid]||null;
    const correct=!!eigen&&keuze===eigen[0]+" "+eigen[1];
    const duur=Math.max(1,g.endsAt-g.startedAt);
    const snelheid=correct&&z.times[pid]?Math.round(400*(1-(z.times[pid]-g.startedAt)/duur)):0;
    const pts=correct?800+Math.max(0,snelheid):0;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct,identiteit:eigen?eigen[0]+" "+eigen[1]:null,keuze};
   }
  }else if(g.id==="emoji"){
   for(const pid of g.participants){
    const keuze=z.picks[pid]==null?null:g.options[z.picks[pid]];
    const correct=keuze===z.answer;
    const duur=Math.max(1,g.endsAt-g.startedAt);
    const pts=correct?Math.max(100,Math.min(1000,Math.round(1000*(1-(z.times[pid]-g.startedAt)/duur)))):0;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct,value:keuze};
   }
   g.answer=z.answer;
  }
  this.award(g,personal,this.data.settings.games[g.id]);
 },
 zatNext(){
  const g=this.data.game;
  if(this.goalDone()||g.round+1>=this.roundsFor(g.id))this.makePodium();
  else this.zatRound(g.id,g.round+1);
 }
});

// Iedereen klaar? Dan fase verder of onthullen. Alleen verbonden
// spelers tellen mee: even weg zijn straft dus niemand en blokkeert niets.
const zatBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data.game;
 if(!g||g.revealed||g.phase!=="playing"||!ZAT_IDS.includes(g.id))return zatBaseAuto.call(this);
 let pool=g.participants;
 if(g.id==="golf"&&g.fase==="hint")pool=[g.zenderId];
 else if(g.id==="golf"&&g.fase==="raad")pool=g.participants.filter(pid=>pid!==g.zenderId);
 else if(g.id==="golf"&&g.fase==="steal")pool=g.stealVoor||[];
 const live=pool.filter(pid=>this.data.players[pid]?.connected);
 if(live.length&&live.every(pid=>g.guesses[pid]))await this.revealCurrent();
};

// zNext alleen na de onthulling (host), via dezelfde ingang als de rest.
const zatBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id],g=this.data?.game;
 if(p&&me){
  // Pauze: alleen chat, profiel en hervatten gaan door.
  if(g?.pausedAt&&!["hervat","chat","profiel"].includes(p.type)){
   try{ws.send(JSON.stringify({type:"error",message:"Even pauze 🍺 De partyleider hervat het spel zo weer."}))}catch{}
   return;
  }
  if(p.type==="pauze"&&me.host&&g&&g.phase==="playing"&&!g.revealed&&!g.pausedAt){
   g.pausedAt=Date.now();
   this.meerSay("⏸️ Pauze! Even een biertje halen.");
   return this.commit();
  }
  if(p.type==="hervat"&&me.host&&g?.pausedAt){
   const delta=Date.now()-g.pausedAt;
   for(const k of ["startedAt","endsAt","nextClueAt","goAt"])if(g[k])g[k]+=delta;
   delete g.pausedAt;
   this.meerSay("▶️ We gaan weer verder!");
   return this.commit();
  }
  if(p.type==="profiel"){
   const naam=String(p.name||"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,18);
   if(naam)me.name=naam;
   if(/^[a-z]{3,16}$/.test(p.avatar||""))me.avatar=p.avatar;
   if(/^#[0-9a-fA-F]{6}$/.test(p.color||""))me.color=p.color;
   return this.commit();
  }
  if(p.type==="zNext"&&me.host&&g&&ZAT_IDS.includes(g.id)&&g.revealed){
   this.zatNext();
   return this.commit();
  }
  // Avondmodus
  if(p.type==="avondStart"&&me.host)return this.avondStart(p);
  if(p.type==="avondNext"&&me.host)return this.avondNext();
  if(p.type==="avondStop"&&me.host)return this.avondStop();
  if(this.data.avond?.active){
   if(p.type==="vote"||p.type==="voteStart")return; // de reeks ligt vast
   if(p.type==="startGame"&&g?.id==="podium"){
    try{ws.send(JSON.stringify({type:"error",message:"De avondmodus loopt: gebruik de knop voor het volgende spel."}))}catch{}
    return;
   }
   if(p.type==="endGame"&&me.host&&g&&g.id!=="podium"){this.makePodium();return this.commit()}
   if(p.type==="continue"&&me.host&&g?.id==="podium")return this.avondNext();
  }
 }
 return zatBaseHandle.call(this,ws,raw);
};

// Pauze: alarm uitzetten zolang er gepauzeerd is; alarm dat toch
// afgaat tijdens pauze onthult niets.
const zatBaseSync=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 if(this.data.game?.pausedAt){await this.ctx.storage.deleteAlarm();return}
 return zatBaseSync.call(this);
};
const zatBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 if(this.data?.game?.pausedAt)return;
 return zatBaseAlarm.call(this);
};

// Geheimen uit de status houden + avond/pauze meesturen.
const zatBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=zatBaseState.call(this,viewerId),g=m.game;
 if(g&&ZAT_IDS.includes(g.id)&&!g.revealed){
  delete g.answer;delete g.optiesUitslag;delete g.winnaars;
  if(g.id==="golf"){
   if(viewerId===g.zenderId)g.doel=this.zat?.target??null;else delete g.doel;
  }
  if(g.id==="wie"){
   const ident=this.zat?.identiteiten||{};
   g.anderen=(g.participants||[]).filter(pid=>pid!==viewerId)
    .map(pid=>({id:pid,naam:this.data.players[pid]?.name||"Speler",
     identiteit:ident[pid]?ident[pid][0]+" "+ident[pid][1]:"?"}));
   g.opties=this.zat?.optiesPerSpeler?.[viewerId]||[];
   g.categorie=ident[viewerId]?ident[viewerId][2]:null;
   delete g.identiteiten;
  }
  if(g.id==="bluf"&&g.fase==="stem"){
   const mijn=this.zat?.options?.findIndex(o=>o.author===viewerId);
   g.mijnOptie=mijn>=0?mijn:null;
  }
 }
 const av=this.data.avond;
 m.avond=av?.active?{index:av.index,total:av.queue.length,
  huidige:ALLE_NAMEN[av.queue[av.index]]||av.queue[av.index],
  volgende:av.queue[av.index+1]?ALLE_NAMEN[av.queue[av.index+1]]:null,
  klaar:av.klaar.map(x=>ALLE_NAMEN[x]||x)}:null;
 return m;
};

// ---------- Avondmodus: reeks spellen, tussenstanden, finale ----------
// Frank (28-12): alleen spellen die hij zelf aangeeft. Nu: Waar ben ik?, Teken & Raad en Mr White.
const AVOND_POOL=["pano","draw","mrwhite"];
Object.assign(FeesthalRoom.prototype,{
 async avondStart(p){
  const g=this.data.game;
  if(g&&g.id!=="podium"){this.meerSay("Er loopt al een spel. Beëindig het eerst.");return}
  if(this.connectedIds().length<2){this.meerSay("Er moeten minimaal twee spelers verbonden zijn om te starten.");return}
  const aantal=[3,5,7].includes(Number(p.aantal))?Number(p.aantal):5;
  for(const x of Object.values(this.data.players)){x.score=0;x.credited=0;x.wins=0;x.maxCombo=0}
  this.meerStreak={};
  const pool=this.connectedIds().length>=4?AVOND_POOL:AVOND_POOL.filter(x=>x!=="mrwhite");
  const queue=[];while(queue.length<aantal){const cyclus=shuffle(pool);if(queue.length&&cyclus[0]===queue[queue.length-1])cyclus.push(cyclus.shift());queue.push(...cyclus)}
  this.data.avond={active:true,queue:queue.slice(0,aantal),index:0,klaar:[],
   startScores:{},spelWins:{},podiumVoor:-1,
   vorigDoel:this.data.settings.global.goal,vorigEind:this.data.settings.global.finishRule};
  // Tijdens de avond beslist de reeks wanneer het klaar is, niet het puntendoel.
  this.data.settings.global.goal=100000;
  this.data.settings.global.finishRule="game";
  this.data.gameStarted=true;
  this.meerSay(`🌙 De zaterdagavond begint! ${aantal} spellen: ${this.data.avond.queue.map(x=>ALLE_NAMEN[x]).join(" → ")}`);
  await this.avondSpeel();
  return this.commit();
 },
 async avondSpeel(){
  const av=this.data.avond,id=av.queue[av.index];
  av.startScores={};
  for(const pid of Object.keys(this.data.players))av.startScores[pid]=this.data.players[pid].score||0;
  const host=Object.values(this.data.players).find(x=>x.host)||Object.values(this.data.players)[0];
  const fail=m=>this.meerSay(m);
  if(id==="higher")this.startHigher();
  else if(id==="geo")this.startGeo(0,shuffle(GEO_LOCATIONS.map((_,i)=>i)));
  else if(id==="draw")this.startDraw(0,null);
  else if(id==="estimate")this.startEstimate(0,shuffle(ESTIMATE_QUESTIONS.map((_,i)=>i)));
  else if(id==="mrwhite"&&typeof this.mrStart==="function")this.mrStart();
  else if(ZAT_IDS.includes(id))this.zatStart(id);
  else if(id==="pano")await this.panoMessage({type:"startGame",gameId:"pano"},host.id,host,fail);
  else await this.extraMessage({type:"startGame",gameId:id},host.id,host,fail);
 },
 async avondNext(){
  const av=this.data.avond;
  if(!av?.active||this.data.game?.id!=="podium")return;
  if(av.index+1>=av.queue.length)return this.avondStop(true);
  av.index++;
  this.meerSay(`🎮 Spel ${av.index+1} van ${av.queue.length}: ${ALLE_NAMEN[av.queue[av.index]]}`);
  await this.avondSpeel();
  return this.commit();
 },
 async avondStop(finaal){
  const av=this.data.avond;
  if(av){
   this.data.settings.global.goal=av.vorigDoel??1500;
   this.data.settings.global.finishRule=av.vorigEind??"round";
  }
  this.data.avond=null;
  this.data.game=null;
  if(!finaal)this.meerSay("🌙 De avondmodus is gestopt. Jullie staan weer in de lobby.");
  return this.commit();
 }
});

// Podium tijdens de avond: tussenstand of finale met titels.
const zatBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 zatBasePodium.call(this);
 const av=this.data.avond;
 if(!av?.active)return;
 const g=this.data.game;
 if(av.podiumVoor!==av.index){
  av.podiumVoor=av.index;
  av.klaar.push(av.queue[av.index]);
  // Wie won dit spel (grootste scorewinst sinds de start ervan)?
  let best=-Infinity,winnaars=[];
  for(const pid of Object.keys(this.data.players)){
   const winst=(this.data.players[pid].score||0)-(av.startScores[pid]||0);
   if(winst>best){best=winst;winnaars=[pid]}
   else if(winst===best)winnaars.push(pid);
  }
  if(best>0)for(const pid of winnaars)av.spelWins[pid]=(av.spelWins[pid]||0)+1;
 }
 const finale=av.index+1>=av.queue.length;
 g.avond={index:av.index,total:av.queue.length,finale,
  gespeeld:ALLE_NAMEN[av.queue[av.index]],
  volgende:finale?null:ALLE_NAMEN[av.queue[av.index+1]],
  klaar:av.klaar.map(x=>ALLE_NAMEN[x]||x)};
 if(finale){
  const ranking=g.ranking||[],titels=[];
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  if(ranking[0])titels.push({naam:ranking[0].name,titel:"👑 Kampioen van de avond"});
  const spelWin=Object.entries(av.spelWins).sort((a,b)=>b[1]-a[1])[0];
  if(spelWin&&spelWin[1]>0)titels.push({naam:naam(spelWin[0]),titel:`🏅 Won ${spelWin[1]} spel${spelWin[1]>1?"len":""} deze avond`});
  const combo=Object.values(this.data.players).sort((a,b)=>(b.maxCombo||0)-(a.maxCombo||0))[0];
  if(combo&&(combo.maxCombo||0)>=3)titels.push({naam:combo.name,titel:`🔥 Combo-koning(in) ×${combo.maxCombo}`});
  const rondes=Object.values(this.data.players).sort((a,b)=>(b.wins||0)-(a.wins||0))[0];
  if(rondes&&(rondes.wins||0)>0)titels.push({naam:rondes.name,titel:`⭐ ${rondes.wins}× rondewinnaar`});
  if(ranking[1])titels.push({naam:ranking[1].name,titel:"🥈 Net niet… maar wat een avond!"});
  if(ranking.length>2)titels.push({naam:ranking.at(-1).name,titel:"🍺 Bierhaler van de avond"});
  g.titels=titels;
 }
};

// ---------- Browserkant: wordt geladen via /zaterdag.js ----------
function zaterdagClient(){
 const GAMES=[
  {id:"bluf",name:"Blufquiz",icon:"🤥",desc:"Verzin een nep-antwoord, stem op het echte. Wie trapt er in jouw bluf?",tag:"5 rondes · bluf & stem"},
  {id:"waarschijnlijk",name:"Meest waarschijnlijke…",icon:"👉",desc:"Wie aan tafel past het beste bij de vraag? Stemmen maar!",tag:"6 rondes · stemspel"},
  {id:"golf",name:"Golflengte",icon:"🎚️",desc:"De zender ziet een geheime plek op de schaal en geeft één hint. Waar zit het?",tag:"6 rondes · hint & slider"},
  {id:"zeg",name:"Zeg hetzelfde",icon:"🗣️",desc:"Iedereen schrijft één woord bij de categorie. Match met iemand = punten!",tag:"6 rondes · snel denken"},
  {id:"emoji",name:"Emoji-raadsel",icon:"😀",desc:"Welke zin zeggen deze emoji's? Snel goed is meer punten.",tag:"8 rondes · raden"},
  {id:"wie",name:"Wie ben ik?",icon:"🎭",desc:"Iedereen ziet wie jij bent, behalve jijzelf. Stel ja/nee-vragen aan tafel!",tag:"4 rondes · vragen & raden"}
 ];
 const info=id=>GAMES.find(x=>x.id===id);
 let Z=null;

 GAMES.forEach(x=>{
  const t=document.createElement("div");
  t.className="game-tile";
  t.dataset.game=x.id;
  t.innerHTML=`<div class="game-art">${x.icon}</div><div><h3>${x.name}</h3><p>${x.desc}</p><span class="eyebrow">${x.tag}</span></div><button id="start_${x.id}" class="hidden">Start</button>`;
  $("gameNotice").before(t);
  $("start_"+x.id).onclick=()=>send("startGame",{gameId:x.id});
  $("adminGame").add(new Option(x.name,x.id));
 });

 // Avondmodus-kaart in de lobby
 const avondKaart=document.createElement("div");
 avondKaart.className="card";
 avondKaart.id="avondKaart";
 $("panel-home").prepend(avondKaart);
 function renderAvond(d){
  const me=(d.players||[]).find(p=>p.id===playerId),host=!!me?.host,av=d.avond;
  if(av){
   avondKaart.innerHTML=`<div class="eyebrow">🌙 Zaterdagavond bezig</div>
    <h2>Spel ${av.index+1} van ${av.total}: ${escapeHtml(av.huidige)}</h2>
    <p class="hint">${av.klaar.length?"Gespeeld: "+av.klaar.map(escapeHtml).join(" ✓ · ")+" ✓":""}</p>
    <p class="hint">${av.volgende?"Hierna: "+escapeHtml(av.volgende):"Dit is het laatste spel — daarna de finale! 🏆"}</p>`
    +(host?'<button id="avondStop" class="secondary" style="width:100%">Avondmodus stoppen</button>':"");
   $("avondStop")?.addEventListener("click",()=>send("avondStop"));
   return;
  }
  avondKaart.innerHTML=`<div class="eyebrow">🌙 Zaterdagavond</div>
   <h2>Speel een hele avond achter elkaar</h2>
   <p class="hint">Een reeks spellen met tussenstanden en een finale-podium met titels. Halverwege aansluiten kan altijd.</p>`
   +(host?`<div class="actions">
      <button data-avond="3" class="secondary">Kort · 3 spellen</button>
      <button data-avond="5">Klassiek · 5 spellen</button>
      <button data-avond="7" class="secondary">Marathon · 7 spellen</button>
     </div>`:'<p class="hint">De partyleader kan de avond starten.</p>');
  avondKaart.querySelectorAll("[data-avond]").forEach(b=>b.onclick=()=>send("avondStart",{aantal:Number(b.dataset.avond)}));
 }

 // Pauzeknop + overlay
 const pauzeKnop=document.createElement("button");
 pauzeKnop.id="pauzeKnop";pauzeKnop.type="button";pauzeKnop.className="ghost hidden";
 pauzeKnop.style.cssText="width:auto;margin:0";
 pauzeKnop.textContent="⏸️ Pauze";
 $("backLobby").after(pauzeKnop);
 const overlay=document.createElement("div");
 overlay.id="pauzeOverlay";overlay.className="hidden";
 overlay.style.cssText="position:fixed;inset:0;z-index:80;background:#140a02d9;display:grid;place-items:center;text-align:center;padding:24px";
 overlay.innerHTML=`<div><div style="font-size:64px">🍺</div><h2 style="font-size:34px;margin:8px 0">Even pauze</h2>
  <p class="hint" style="font-size:16px">Haal een biertje, rek je uit. De klok staat stil.</p>
  <button id="hervatKnop" class="hidden" style="min-height:56px;padding:14px 28px;font-size:18px">▶️ Verder spelen</button></div>`;
 document.body.appendChild(overlay);
 pauzeKnop.onclick=()=>send("pauze");
 $("hervatKnop").onclick=()=>send("hervat");

 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  const me=(d.players||[]).find(p=>p.id===playerId);
  GAMES.forEach(x=>$("start_"+x.id)?.classList.toggle("hidden",!(me&&me.host)));
  renderAvond(d);
  const g=d.game,gepauzeerd=!!g?.pausedAt;
  overlay.classList.toggle("hidden",!gepauzeerd);
  $("hervatKnop").classList.toggle("hidden",!me?.host);
  pauzeKnop.classList.toggle("hidden",!(me?.host&&g&&g.phase==="playing"&&!g.revealed&&!gepauzeerd));
  if(!g||!info(g.id))Z=null;
 };

 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&info(g.id)){showZ(g);return}
  baseGame(g);
  if(g?.id==="podium")podiumExtra(g);
 };

 function podiumExtra(g){
  const box=$("gameContent");if(!box)return;
  if(g.avond)$("meerVote")?.remove(); // tijdens de avond ligt de reeks vast, geen stemronde
  const me=state?.players?.find(p=>p.id===playerId),host=!!me?.host;
  const w=document.createElement("div");w.id="avondPodium";
  if(g.avond&&!g.avond.finale){
   w.innerHTML=`<div class="eyebrow" style="margin-top:10px">🌙 Tussenstand na ${escapeHtml(g.avond.gespeeld)} · spel ${g.avond.index+1}/${g.avond.total}</div>
    <p class="hint">Gespeeld: ${g.avond.klaar.map(escapeHtml).join(" ✓ · ")} ✓</p>
    <h3 style="margin:8px 0">Volgende spel: ${escapeHtml(g.avond.volgende)}</h3>`
    +(host?'<button id="avondNext" style="width:100%;min-height:56px;font-size:18px">▶️ Start '+escapeHtml(g.avond.volgende)+'</button><button id="avondStop2" class="secondary" style="width:100%;margin-top:8px">Avond hier stoppen</button>'
           :'<p class="hint">De partyleader start het volgende spel…</p>');
   box.appendChild(w);
   $("avondNext")?.addEventListener("click",()=>send("avondNext"));
   $("avondStop2")?.addEventListener("click",()=>send("avondStop"));
   const c=$("continueGame");if(c)c.classList.add("hidden");
  }else if(g.avond?.finale){
   w.innerHTML=`<div class="eyebrow" style="margin-top:10px">🏆 Finale van de zaterdagavond</div>`
    +(g.titels?.length?`<div class="players">${g.titels.map(t=>`<div class="player"><span class="player-name">${escapeHtml(t.naam)}</span><span class="player-meta" style="font-size:14px">${escapeHtml(t.titel)}</span></div>`).join("")}</div>`:"")
    +(host?'<button id="avondKlaar" style="width:100%;min-height:56px;font-size:18px;margin-top:10px">🌙 Terug naar de lobby</button>'
           :'<p class="hint">Wat een avond! De partyleader sluit af.</p>');
   box.appendChild(w);
   $("avondKlaar")?.addEventListener("click",()=>send("avondNext"));
   const c=$("continueGame");if(c)c.classList.add("hidden");
  }
 }

 function tick(){
  const el=$("zClock");if(!el||!Z)return;
  const g=Z.g;
  if(g.revealed||g.pausedAt){el.textContent=g.pausedAt?"⏸️ Pauze":"";return}
  const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
  el.textContent="⏱️ Nog "+s+" s";
  el.style.color=s<=5?"#ff8f91":"";
 }

 function showZ(g){
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter").classList.add("hidden");
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin","panel-look"].forEach(i=>$(i)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  const key=g.id+":"+g.round+":"+g.fase+":"+g.startedAt;
  if(!Z||Z.key!==key){
   if(Z)clearInterval(Z.clock);
   Z={key,g,pick:null,clock:setInterval(tick,250)};
   $("gameContent").innerHTML='<div id="zBox"></div>';
   Z.sig="";
  }
  Z.g=g;
  const sig=[g.fase,g.revealed,!!g.guesses?.[playerId],Z.pick,g.pausedAt||0].join("|");
  if(sig!==Z.sig){Z.sig=sig;$("zBox").innerHTML=html(g);bind(g)}
  tick();
 }

 function uitslag(g){
  return Object.entries(g.results||{}).sort((a,b)=>b[1].points-a[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   let detail="";
   if(g.id==="bluf")detail=(r.bluf?"Bluf: “"+escapeHtml(r.bluf)+"”":"Geen bluf")+(r.gevangen?" · "+r.gevangen+"× iemand laten trappen 🎣":"");
   else if(g.id==="waarschijnlijk")detail=(r.keuze?"Stemde op "+escapeHtml(r.keuze):"Geen stem")+" · kreeg "+(r.stemmen||0)+" stem"+(r.stemmen===1?"":"men");
   else if(g.id==="golf")detail=(r.zender?"De zender 🎙️":r.waarde==null?"Geen gok":"Zette op "+r.waarde+" ("+r.afstand+" ernaast)")+(r.steal?(r.steal.goed?" · steal gelukt +200 🎯":" · steal mis ("+r.steal.keuze+")"):"");
   else if(g.id==="wie")detail=(r.correct?"✓ Was: ":"Was: ")+escapeHtml(r.identiteit||"?")+(r.keuze&&!r.correct?" · gokte: "+escapeHtml(r.keuze):"");
   else if(g.id==="zeg")detail=r.woord?"“"+escapeHtml(r.woord)+"”"+(r.match?" · match met "+r.match+" speler"+(r.match>1?"s":"")+" 🎉":" · niemand zei dit"):"Geen woord";
   else detail=r.value==null?"Geen antwoord":(r.correct?"✓ ":"✗ ")+escapeHtml(r.value);
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${detail}</span><span class="score">${r.points} ${escapeHtml(pointUnit())}</span></div>`;
  }).join("")||'<p class="hint">Geen antwoorden.</p>';
 }

 function html(g){
  const I=info(g.id),me=state?.players?.find(p=>p.id===playerId),host=!!me?.host;
  const doeMee=g.participants.includes(playerId),klaar=!!g.guesses?.[playerId];
  let body="";
  if(!doeMee&&!g.revealed)body='<div class="game-stage"><h2>👀 Je kijkt mee</h2><p class="hint">Je bent halverwege aangesloten en doet automatisch mee vanaf de volgende ronde.</p></div>';
  else if(g.revealed)body="";
  else if(g.id==="bluf"&&g.fase==="schrijf"){
   body=`<h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Verzin een antwoord dat echt klinkt. Wie trapt erin?</p>`
    +(klaar?'<p class="hint" style="font-size:16px">✓ Bluf ingeleverd. Wachten op de anderen…</p>'
      :`<form id="zForm" class="chatrow"><input id="zInput" maxlength="60" placeholder="Jouw verzonnen antwoord…" autocomplete="off"><button type="submit">Lever in</button></form>`);
  }else if(g.id==="bluf"&&g.fase==="stem"){
   body=`<h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Eén van deze antwoorden is echt. De rest is bluf van je vrienden!</p>
    <div class="geo-choices">`
    +(g.options||[]).map((o,i)=>{
      const eigen=g.mijnOptie===i;
      return `<button class="choice geo-choice ${Z.pick===i?"picked":""}" data-stem="${i}" ${klaar||eigen?"disabled":""}>${escapeHtml(o)}${eigen?" (jouw bluf)":""}</button>`;
    }).join("")+"</div>"
    +(klaar?'<p class="hint">✓ Gestemd. Wachten op de anderen…</p>':"");
  }else if(g.id==="waarschijnlijk"){
   body=`<h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Stem op wie het beste past. De meeste stemmen winnen.</p>
    <div class="geo-choices">`
    +g.participants.map(pid=>{
      const pl=state?.players?.find(x=>x.id===pid);
      return `<button class="choice geo-choice ${Z.pick===pid?"picked":""}" data-kies="${pid}" ${klaar?"disabled":""}>${escapeHtml(pl?.name||"Speler")}${pid===playerId?" (jij)":""}</button>`;
    }).join("")+"</div>"
    +(klaar?'<p class="hint">✓ Gestemd. Wachten op de anderen…</p>':"");
  }else if(g.id==="golf"&&g.fase==="hint"){
   const zender=state?.players?.find(x=>x.id===g.zenderId);
   body=`<div class="eyebrow">${escapeHtml(g.links)} ⟷ ${escapeHtml(g.rechts)}</div>`
    +(playerId===g.zenderId
      ?`<h2 style="margin:10px 0">Jij bent de zender 🎙️</h2>
        <p class="hint">Het geheime punt staat op <b style="font-size:20px">${g.doel}</b> van de 100
        (0 = helemaal ${escapeHtml(g.links)}, 100 = helemaal ${escapeHtml(g.rechts)}).
        Geef één hint waarmee de rest het kan vinden.</p>`
        +(klaar?'<p class="hint">✓ Hint gegeven!</p>'
          :`<form id="zForm" class="chatrow"><input id="zInput" maxlength="60" placeholder="Jouw hint…" autocomplete="off"><button type="submit">Geef hint</button></form>`)
      :`<h2 style="margin:10px 0">${escapeHtml(zender?.name||"De zender")} is de zender 🎙️</h2>
        <p class="hint">Wachten op de hint… Bedenk alvast waar het punt zou kunnen staan.</p>`);
  }else if(g.id==="golf"&&g.fase==="raad"){
   body=`<div class="eyebrow">${escapeHtml(g.links)} ⟷ ${escapeHtml(g.rechts)}</div>
    <h2 style="margin:10px 0">Hint: “${escapeHtml(g.hint||"")}”</h2>`
    +(playerId===g.zenderId?'<p class="hint">Jouw hint is gegeven. Kijk hoe dichtbij ze komen!</p>'
      :klaar?'<p class="hint" style="font-size:16px">✓ Vastgezet op '+Z.pick+'. Wachten op de anderen…</p>'
      :`<div style="display:flex;justify-content:space-between;font-weight:800"><span>${escapeHtml(g.links)}</span><span id="zSliderVal" style="font-size:24px">50</span><span>${escapeHtml(g.rechts)}</span></div>
        <input id="zSlider" type="range" min="0" max="100" value="50" style="width:100%;min-height:48px">
        <button id="zSliderBtn" style="width:100%;min-height:56px;font-size:18px">Zet vast</button>
        <p class="hint">Ruim ernaast? Dan krijg je nog een steal-kans: links of rechts?</p>`);
  }else if(g.id==="golf"&&g.fase==="steal"){
   const ikMag=(g.stealVoor||[]).includes(playerId);
   body=`<div class="eyebrow">${escapeHtml(g.links)} ⟷ ${escapeHtml(g.rechts)}</div>
    <h2 style="margin:10px 0">🎯 Steal-kans!</h2>
    <p class="hint">Hint was: “${escapeHtml(g.hint||"")}”. Wie ruim miste, mag nog gokken:
    zit het doel <b>links</b> of <b>rechts</b> van je eigen slider? Goed = +200.</p>`
    +(ikMag
      ?(klaar?'<p class="hint" style="font-size:16px">✓ Steal ingezet. Wachten op de anderen…</p>'
        :`<div class="geo-choices">
           <button class="choice geo-choice" data-steal="links">⬅️ Links van mijn slider</button>
           <button class="choice geo-choice" data-steal="rechts">Rechts van mijn slider ➡️</button>
          </div>`)
      :'<p class="hint">Jij zat dichtbij genoeg (of gaf de hint). Kijk hoe de anderen stelen…</p>');
  }else if(g.id==="zeg"){
   body=`<div class="eyebrow">Categorie</div><h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Schrijf één woord. Zegt iemand hetzelfde? Dan scoren jullie allebei!</p>`
    +(klaar?'<p class="hint" style="font-size:16px">✓ Ingeleverd. Wachten op de anderen…</p>'
      :`<form id="zForm" class="chatrow"><input id="zInput" maxlength="60" placeholder="Jouw woord…" autocomplete="off"><button type="submit">Lever in</button></form>`);
  }else if(g.id==="wie"){
   body=`<p class="hint wie-hint" style="text-align:center">🎭 Stel <b>ja/nee-vragen</b> aan tafel. Jij bent een <b>${escapeHtml(g.categorie||"mysterie")}</b>… maar wie?</p>
    <div class="players wie-anderen" style="margin:6px 0">`
    +(g.anderen||[]).map(a=>`<div class="player"><span class="player-name">${escapeHtml(a.naam)}</span><span class="score">${escapeHtml(a.identiteit)}</span></div>`).join("")
    +`</div><p class="hint wie-hint" style="text-align:center">👆 Zo zien de anderen eruit. En jij bent…</p>
    <div class="geo-choices">`
    +(g.opties||[]).map((o,i)=>`<button class="choice geo-choice ${Z.pick===i?"picked":""}" data-kies="${i}" ${klaar?"disabled":""}>${escapeHtml(o)}</button>`).join("")
    +"</div>"+(klaar?'<p class="hint">✓ Geraden! Wachten op de anderen…</p>':"");
  }else if(g.id==="emoji"){
   body=`<div style="font-size:56px;text-align:center;margin:14px 0">${escapeHtml(g.prompt)}</div>
    <p class="hint" style="text-align:center">Wat zeggen deze emoji's?</p>
    <div class="geo-choices">`
    +(g.options||[]).map((o,i)=>`<button class="choice geo-choice ${Z.pick===i?"picked":""}" data-kies="${i}" ${klaar?"disabled":""}>${escapeHtml(o)}</button>`).join("")
    +"</div>"+(klaar?'<p class="hint">✓ Gekozen. Wachten op de anderen…</p>':"");
  }
  let reveal="";
  if(g.revealed){
   let kop="Uitslag";
   if(g.id==="bluf")kop="Het echte antwoord: "+escapeHtml(g.answer||"—");
   else if(g.id==="wie")kop="🎭 Iedereen onthuld!";
   else if(g.id==="emoji")kop="Het was: "+escapeHtml(g.answer||"—");
   else if(g.id==="waarschijnlijk")kop=g.winnaars?.length?"Meeste stemmen: "+g.winnaars.map(escapeHtml).join(" & "):"Niemand stemde";
   else if(g.id==="golf")kop="Het punt stond op "+g.doel+" · hint: “"+escapeHtml(g.hint||"")+"”";
   reveal=`<p class="eyebrow" style="margin-top:12px">${kop}</p>`;
   if(g.id==="bluf"&&g.optiesUitslag)reveal+=`<div class="players">${g.optiesUitslag.map(o=>
     `<div class="player"><span class="player-name">${o.echt?"✅":"🤥"} ${escapeHtml(o.text)}</span>
      <span class="player-meta">${o.echt?"echt antwoord":"bluf van "+escapeHtml(o.auteur||"de Feesthal")}${o.stemmen.length?" · gestemd door "+o.stemmen.map(escapeHtml).join(", "):""}</span></div>`).join("")}</div>`;
   if(g.id==="golf")reveal+=`<div style="position:relative;height:14px;border-radius:7px;background:linear-gradient(90deg,#4da3ff,#f5d04a,#ff5a5f);margin:12px 0">
     <span style="position:absolute;left:calc(${g.doel}% - 3px);top:-5px;width:6px;height:24px;background:#fff;border-radius:3px;box-shadow:0 0 0 2px #0008"></span></div>
     <div style="display:flex;justify-content:space-between" class="hint"><span>${escapeHtml(g.links)}</span><span>${escapeHtml(g.rechts)}</span></div>`;
   reveal+=`<div class="players">${uitslag(g)}</div>`;
  }
  const btns=host
   ?(g.revealed?`<button id="zNext">${g.round+1>=g.total?"🏆 Naar het podium":"Volgende ronde"}</button><button id="zEnd" class="secondary">Spel beëindigen</button>`
     :`<button id="zReveal" class="secondary">${(g.id==="bluf"&&g.fase==="schrijf")||(g.id==="golf"&&g.fase==="hint")?"Door naar de volgende fase":"Onthul nu"}</button>`)
   :(g.revealed?'<p class="hint">Wachten op de partyleader…</p>':"");
  return `<div class="eyebrow">${I.icon} ${escapeHtml(I.name)} · Ronde ${g.round+1} / ${g.total}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
   ${body}<p id="zClock" class="eyebrow"></p>${reveal}
   <div class="actions" style="margin-top:10px">${btns}</div>`;
 }

 function bind(g){
  const f=$("zForm");
  if(f)f.onsubmit=e=>{
   e.preventDefault();
   const v=$("zInput").value.trim();if(!v)return;
   Z.pick=v;
   send(g.id==="golf"?"zHint":"zTekst",{value:v});
  };
  document.querySelectorAll("#zBox [data-steal]").forEach(b=>b.onclick=()=>{Z.pick=b.dataset.steal;send("zSteal",{value:Z.pick})});
  document.querySelectorAll("#zBox [data-stem]").forEach(b=>b.onclick=()=>{Z.pick=Number(b.dataset.stem);send("zStem",{value:Z.pick})});
  document.querySelectorAll("#zBox [data-kies]").forEach(b=>b.onclick=()=>{
   Z.pick=(g.id==="emoji"||g.id==="wie")?Number(b.dataset.kies):b.dataset.kies;
   send("zKies",{value:Z.pick});
  });
  const sl=$("zSlider");
  if(sl)sl.oninput=()=>{$("zSliderVal").textContent=sl.value};
  $("zSliderBtn")?.addEventListener("click",()=>{Z.pick=Number(sl.value);send("zSlider",{value:Z.pick})});
  $("zReveal")?.addEventListener("click",()=>send("zReveal"));
  $("zNext")?.addEventListener("click",()=>send("zNext"));
  $("zEnd")?.addEventListener("click",()=>send("endGame"));
 }
}
const ZATERDAG_JS="("+zaterdagClient.toString()+")();";
