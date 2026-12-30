// ============================================================
// FEESTHAL backend v2
// Verwijder in je bestand alles vanaf de regel `const QUESTIONS=[`
// tot het einde en plak deze inhoud daarvoor in de plaats.
// `const HTML` en `const GEO_LOCATIONS` blijven ongewijzigd staan.
// ============================================================

const GAME_IDS=["higher","geo","draw","estimate"];
// Alle tien spellen: instellingen (timer/modus/teams) bestaan voor elk spel,
// ook voor pano en de extra-spellen die via panoMessage/extraMessage starten.
const ALL_GAME_IDS=["higher","geo","draw","estimate","pano","rekenen","stroop","spreuk","quiz","reflex","bluf","waarschijnlijk","golf","zeg","emoji","wie"];
const DEFAULT_TIMERS={higher:40,geo:40,draw:90,estimate:40,pano:60,rekenen:15,stroop:10,spreuk:20,quiz:20,reflex:8,bluf:45,waarschijnlijk:30,golf:40,zeg:30,emoji:20,wie:90};
const ROUNDS={higher:8,geo:8,estimate:8,draw:5,pano:5,rekenen:8,stroop:8,spreuk:8,quiz:8,reflex:5,bluf:5,waarschijnlijk:6,golf:6,zeg:6,emoji:8,wie:4};
const REVEAL=new Map([["reveal","higher"],["geoReveal","geo"],["estimateReveal","estimate"],["drawReveal","draw"]]);
const NEXT=new Map([["nextGeo","geo"],["nextEstimate","estimate"],["nextDraw","draw"]]);
const ROOM_CODE=/^[A-HJ-NP-Z]{4}$/;
const POINT_UNITS=["punten","munten","XP","sterren","tickets"];
const THEMES=["royal","neon","tropical","midnight"];

// Hoger of Lager: [label A, waarde A, label B, waarde B, uitleg]
// Het juiste antwoord volgt uit de waarden. De kant (links/rechts) wordt per ronde willekeurig gekozen.
const HIGHER_ITEMS=[
["Eiffeltoren: hoogte (m)",330,"Big Ben-toren: hoogte (m)",96,"De Eiffeltoren is inclusief antenne 330 meter hoog. De toren van Big Ben is ongeveer 96 meter."],
["Mount Everest: hoogte (m)",8849,"K2: hoogte (m)",8611,"Everest is de hoogste berg ter wereld. K2 is de op één na hoogste."],
["Aconcagua (Andes): hoogte (m)",6961,"Mont Blanc (Alpen): hoogte (m)",4806,"De Aconcagua is de hoogste berg buiten Azië. De Mont Blanc is de hoogste van de Alpen."],
["Hoogste punt van Nederland (m)",322,"Hoogste punt van België (m)",694,"Het Vaalserberg is 322 meter. De Signal de Botrange in België is 694 meter."],
["Domtoren Utrecht: hoogte (m)",112,"Martinitoren Groningen: hoogte (m)",97,"De Dom is ruim 112 meter hoog. De Martinitoren is ongeveer 97 meter."],
["Afsluitdijk: lengte (km)",32,"Zeelandbrug: lengte (km)",5,"De Afsluitdijk is ongeveer 32 kilometer lang. De Zeelandbrug is ruim 5 kilometer."],
["Oppervlakte Nederland (km²)",41543,"Oppervlakte België (km²)",30688,"Nederland is ruim een derde groter dan België."],
["Tanden van een volwassene",32,"Melktanden van een kind",20,"Volwassenen hebben 32 tanden. Kinderen hebben 20 melktanden."],
["Botten van een pasgeboren baby (ongeveer)",270,"Botten van een volwassene",206,"Baby's hebben er ongeveer 270. Een deel van die botjes groeit later samen."],
["Burj Khalifa: hoogte (m)",828,"Empire State Building: hoogte tot dak (m)",381,"De Burj Khalifa in Dubai is 828 meter hoog. Het Empire State Building is 381 meter tot het dak."],
["Landen in Afrika",54,"Landen in Zuid-Amerika",12,"Afrika telt 54 erkende landen. Zuid-Amerika telt er 12."],
["Spelers per ijshockeyploeg op het ijs",6,"Spelers per basketbalploeg op het veld",5,"Ijshockey: zes spelers inclusief keeper. Basketbal: vijf."],
["Lengte officieel voetbalveld (m, maximaal)",105,"Lengte officieel basketbalveld (m)",28,"Een voetbalveld is maximaal 105 meter lang. Een basketbalveld is 28 meter."],
["Smeltpunt ijzer (°C)",1538,"Kookpunt water op zeeniveau (°C)",100,"IJzer smelt bij ongeveer 1538 graden. Water kookt op zeeniveau bij 100 graden."],
["Lengte van de Rijn (km)",1230,"Lengte van de Maas (km)",925,"De Rijn is ongeveer 1230 kilometer lang. De Maas is ongeveer 925 kilometer."],
["Diameter van de aarde (km)",12742,"Diameter van Mars (km)",6779,"De aarde is bijna twee keer zo breed als Mars."],
["Topsnelheid cheetah (km/u)",110,"Duikvlucht slechtvalk (km/u)",390,"Een slechtvalk haalt in een duik ruim 380 kilometer per uur."],
["Giraf: hoogte van een mannetje (m, tot de kop)",5.5,"Afrikaanse olifant: schouderhoogte (m)",3.5,"Mannelijke giraffen worden tot ongeveer 5,5 meter hoog. Olifanten tot ongeveer 3,5 meter aan de schouder."],
["Kilimanjaro: hoogte (m)",5895,"Elbroes: hoogte (m)",5642,"De Kilimanjaro is de hoogste berg van Afrika. De Elbroes in Rusland is de hoogste van Europa."]
];

// Schat het!: [vraag, antwoord, eenheid, uitleg]
const ESTIMATE_ITEMS=[
["Hoeveel toetsen heeft een standaard piano?",88,"toetsen","52 witte en 36 zwarte toetsen."],
["Hoeveel vakjes heeft een schaakbord?",64,"vakjes","Acht rijen van acht vakjes."],
["Hoeveel kaarten zitten er in een standaard kaartspel zonder jokers?",52,"kaarten","Vier kleuren van elk dertien kaarten."],
["Hoeveel kilometer is een officiële marathon?",42.195,"km","42 kilometer en 195 meter."],
["Hoeveel meter lang is een olympisch wedstrijdzwembad?",50,"meter","Een olympisch bad is 50 meter lang."],
["Hoeveel stukken heeft elke speler aan het begin van een schaakpartij?",16,"stukken","Acht pionnen en acht stukken."],
["Hoeveel botten heeft een volwassen mens?",206,"botten","Een volwassen skelet telt meestal 206 botten."],
["Hoeveel minuten zitten er in één etmaal?",1440,"minuten","24 uur × 60 minuten."],
["Hoeveel stippen staan er samen op alle zes zijden van een dobbelsteen?",21,"stippen","1 + 2 + 3 + 4 + 5 + 6 = 21."],
["Hoeveel stickers heeft een standaard Rubik's kubus in totaal?",54,"stickers","Zes vlakken van negen stickers."],
["Hoeveel landen zijn lid van de Europese Unie?",27,"landen","Sinds de Brexit telt de EU 27 lidstaten."],
["Hoeveel seconden zitten er in één uur?",3600,"seconden","60 minuten × 60 seconden."],
["Hoeveel kilometer is de omtrek van de aarde langs de evenaar?",40075,"km","Ongeveer 40.075 kilometer."],
["Hoeveel kilometer is de aarde gemiddeld van de maan?",384400,"km","Gemiddeld ongeveer 384.400 kilometer."],
["Hoeveel meter breed is een officieel voetbaldoel tussen de palen?",7.32,"meter","7,32 meter."],
["Hoeveel spelers staan er per rugbyploeg op het veld?",15,"spelers","Rugby union: vijftien spelers."],
["Hoeveel vlakken heeft een dodecaëder?",12,"vlakken","Twaalf vijfhoekige vlakken."],
["Hoeveel snaren heeft een standaard gitaar?",6,"snaren","Zes snaren."],
["Hoeveel graden is een rechte hoek?",90,"graden","Een rechte hoek is 90 graden."],
["Hoeveel graden tellen de binnenhoeken van een driehoek samen op?",180,"graden","Altijd 180 graden."]
];
const ESTIMATE_QUESTIONS=ESTIMATE_ITEMS.map(([prompt,answer,unit,explanation])=>({prompt,answer,unit,explanation}));

const DRAW_WORDS=[
{word:"fiets",category:"Vervoer"},{word:"vuurtoren",category:"Gebouwen"},{word:"olifant",category:"Dieren"},{word:"achtbaan",category:"Pretpark"},{word:"pannenkoek",category:"Eten"},{word:"vliegtuig",category:"Vervoer"},{word:"paraplu",category:"Voorwerpen"},{word:"kasteel",category:"Gebouwen"},{word:"ijsbeer",category:"Dieren"},{word:"gitaar",category:"Muziek"},{word:"regenboog",category:"Natuur"},{word:"sneeuwpop",category:"Winter"},{word:"brandweerauto",category:"Vervoer"},{word:"hamburger",category:"Eten"},{word:"ruimteraket",category:"Ruimte"},{word:"tandarts",category:"Beroepen"},{word:"achtarmige octopus",category:"Dieren"},{word:"voetbalstadion",category:"Sport"},{word:"verkeerslicht",category:"Straat"},{word:"draaimolen",category:"Pretpark"},{word:"schatkist",category:"Avontuur"},{word:"zonnebloem",category:"Natuur"},{word:"saxofoon",category:"Muziek"},{word:"wasmachine",category:"Voorwerpen"},{word:"sinterklaas",category:"Feest"},{word:"duikboot",category:"Vervoer"},{word:"luchtballon",category:"Vervoer"},{word:"krokodil",category:"Dieren"},{word:"pinguïn",category:"Dieren"},{word:"giraf",category:"Dieren"},{word:"kangoeroe",category:"Dieren"},{word:"schildpad",category:"Dieren"},{word:"flamingo",category:"Dieren"},{word:"vulkaan",category:"Natuur"},{word:"waterval",category:"Natuur"},{word:"windmolen",category:"Gebouwen"},{word:"telescoop",category:"Ruimte"},{word:"kompas",category:"Avontuur"},{word:"trampoline",category:"Sport"},{word:"koffiezetapparaat",category:"Voorwerpen"},{word:"stofzuiger",category:"Voorwerpen"},{word:"microfoon",category:"Muziek"},{word:"camera",category:"Voorwerpen"},{word:"kroon",category:"Voorwerpen"},{word:"ridder",category:"Personages"},{word:"spook",category:"Personages"},{word:"robot",category:"Techniek"},{word:"vampier",category:"Personages"},{word:"superheld",category:"Personages"},{word:"sneeuwvlok",category:"Winter"},{word:"kerstboom",category:"Feest"},{word:"paasei",category:"Feest"},{word:"verjaardagstaart",category:"Eten"},{word:"ijsje",category:"Eten"},{word:"pizza",category:"Eten"},{word:"stroopwafel",category:"Eten"},{word:"frikandel",category:"Eten"},{word:"patat",category:"Eten"},{word:"sushi",category:"Eten"},{word:"watermeloen",category:"Eten"},{word:"ananas",category:"Eten"},{word:"aardbei",category:"Eten"},{word:"broodrooster",category:"Voorwerpen"},{word:"koffer",category:"Voorwerpen"},{word:"parachute",category:"Avontuur"},{word:"duikbril",category:"Sport"},{word:"surfplank",category:"Sport"},{word:"racefiets",category:"Vervoer"},{word:"tractor",category:"Vervoer"},{word:"graafmachine",category:"Vervoer"},{word:"brandblusser",category:"Voorwerpen"},{word:"verrekijker",category:"Avontuur"},{word:"schaats",category:"Sport"},{word:"skateboard",category:"Sport"},{word:"trompet",category:"Muziek"},{word:"viool",category:"Muziek"},{word:"drumstel",category:"Muziek"},{word:"maanlander",category:"Ruimte"},{word:"satelliet",category:"Ruimte"},{word:"raket",category:"Ruimte"},{word:"dinosaurus",category:"Dieren"},{word:"neushoorn",category:"Dieren"},{word:"pauw",category:"Dieren"},{word:"bijenkorf",category:"Natuur"},{word:"kameleon",category:"Dieren"},{word:"zaklamp",category:"Voorwerpen"},{word:"brandweerhelm",category:"Voorwerpen"},{word:"sneeuwscooter",category:"Vervoer"},{word:"duizendpoot",category:"Dieren"}
];

function defaultSettings(){
 const games={};
 for(const id of ALL_GAME_IDS)games[id]={timer:DEFAULT_TIMERS[id],rounds:ROUNDS[id]||5,mode:"individual",teams:{}};
 return{global:{goal:100000,finishRule:"game",pointUnit:"punten",visualTheme:"royal",celebrations:"on",kamerThema:null},games};
}
function mergeSettings(s){
 const d=defaultSettings(),o=s||{};
 d.global={...d.global,...(o.global||{})};
 // Migratie: oude standaard (doel 1500, einde na ronde) liet elk spel na 1 ronde eindigen
 if(d.global.goal<=1500&&d.global.finishRule==="round"){d.global.goal=100000;d.global.finishRule="game"}
 for(const id of ALL_GAME_IDS)d.games[id]={...d.games[id],...(o.games?.[id]||{})};
 return d;
}
function shuffle(a){const o=a.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
function makeHigher([la,va,lb,vb,explain]){
 const L={label:la,value:va},R={label:lb,value:vb};
 const [a,b]=Math.random()<.5?[L,R]:[R,L];
 return{a,b,correct:a.value>b.value?"A":"B",explain};
}
function geoContinent(country){
 const map={"Frankrijk":"Europa","Italië":"Europa","Verenigde Staten":"Noord-Amerika","India":"Azië","Australië":"Oceanië","Brazilië":"Zuid-Amerika","Spanje":"Europa","Verenigd Koninkrijk":"Europa","Peru":"Zuid-Amerika","Japan":"Azië","Duitsland":"Europa","België":"Europa","Griekenland":"Europa","Verenigde Arabische Emiraten":"Azië","Nederland":"Europa","Zuid-Afrika":"Afrika","Jordanië":"Azië","Cambodja":"Azië","China":"Azië","Egypte":"Afrika","Turkije":"Azië","Canada":"Noord-Amerika","Mexico":"Noord-Amerika","Chili":"Zuid-Amerika","IJsland":"Europa","Singapore":"Azië","Maleisië":"Azië","Zwitserland":"Europa","Tsjechië":"Europa","Rusland":"Europa/Azië","Tanzania":"Afrika"};
 return map[country]||"de wereld";
}
function distKm(a,b){
 const R=6371,t=x=>x*Math.PI/180;
 const dLat=t(b.lat-a.lat),dLon=t(b.lon-a.lon);
 const h=Math.sin(dLat/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dLon/2)**2;
 return 2*R*Math.asin(Math.sqrt(h));
}
function normalizeWord(v){return String(v||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")}
function randomCode(){const c="ABCDEFGHJKLMNPQRSTUVWXYZ",b=new Uint8Array(4);crypto.getRandomValues(b);return Array.from(b,x=>c[x%c.length]).join("")}
function json(d,s=200){return new Response(JSON.stringify(d),{status:s,headers:{"content-type":"application/json"}})}
function clamp(v,min,max,def){return Math.max(min,Math.min(max,Number(v)||def))}

export class FeesthalRoom{
 constructor(ctx,env){
  this.ctx=ctx;this.env=env;this.data=null;this.strokes=[];this.queue=Promise.resolve();
  this.ready=ctx.blockConcurrencyWhile(async()=>{
   this.data=(await ctx.storage.get("data"))||null;
   if(this.data)this.data.settings=mergeSettings(this.data.settings);
  });
 }

 async fetch(req){
  await this.ready;
  const u=new URL(req.url);
  if(this.data&&Date.now()-this.data.createdAt>21600000){this.data=null;this.strokes=[];await this.ctx.storage.delete("data")}
  if(u.pathname==="/create"&&req.method==="POST"){
   if(this.data)return json({error:"Kamer bestaat al"},409);
   const b=await req.json();
   this.data={code:b.code,hostId:String(b.hostId||""),createdAt:Date.now(),players:{},chat:[],settings:defaultSettings(),game:null,gameStarted:false};
   this.strokes=[];this.extra=null;this.pano=null;this.meerStreak={};this.votes={};
   await this.save();
   return json({code:b.code},201);
  }
  if(u.pathname==="/check"){
   if(!this.data)return json({error:"Deze kamer bestaat niet (meer)."},404);
   const id=u.searchParams.get("id")||"";
   if(!this.data.players[id]&&this.connectedIds().length>=12)return json({error:"Deze kamer is vol (maximaal 12 spelers)."},409);
   return json({ok:true});
  }
  if(u.pathname==="/ws"){
   if(!this.data)return new Response("Kamer bestaat niet",{status:404});
   const q=u.searchParams,id=(q.get("id")||"").slice(0,64);
   const name=(q.get("name")||"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,18);
   const avatar=/^[a-z]{3,16}$/.test(q.get("avatar")||"")?q.get("avatar"):"captain";
   const color=/^#[0-9a-fA-F]{6}$/.test(q.get("color")||"")?q.get("color"):"#e8ad55";
   if(!id||!name)return new Response("Naam ontbreekt",{status:400});
   if(!this.data.players[id]&&this.connectedIds().length>=12)return new Response("Kamer vol",{status:409});
   const pair=new WebSocketPair(),client=pair[0],server=pair[1];
   this.ctx.acceptWebSocket(server);
   server.serializeAttachment({id});
   const old=this.data.players[id]||{};
   this.data.players[id]={...old,id,name,avatar,color,connected:true,host:id===this.data.hostId,score:old.score||0};
   await this.save();
   this.broadcast();
   for(const m of this.data.chat||[])server.send(JSON.stringify({type:"chat",message:m}));
   return new Response(null,{status:101,webSocket:client});
  }
  return new Response("Not found",{status:404});
 }

 webSocketMessage(ws,msg){
  this.queue=this.queue.then(()=>this.handle(ws,String(msg))).catch(()=>{try{ws.send(JSON.stringify({type:"error",message:"De actie kon niet worden verwerkt. Probeer opnieuw."}))}catch{}});
  return this.queue;
 }
 webSocketClose(ws){this.queue=this.queue.then(()=>this.leave(ws)).catch(()=>{});return this.queue}
 webSocketError(ws){return this.webSocketClose(ws)}
 alarm(){this.queue=this.queue.then(()=>this.onAlarm()).catch(()=>{});return this.queue}

 // Compatibiliteit: tests/oude code roepen handleMessage aan.
 async handleMessage(ws,msg){return this.handle(ws,String(msg))}
 async handle(ws,raw){
  await this.ready;
  let p;try{p=JSON.parse(raw)}catch{return}
  const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
  if(!me)return;
  const g=this.data.game;
  const send=o=>{try{ws.send(JSON.stringify(o))}catch{}};
  const ack=(action,message)=>send({type:"ack",action,status:"accepted",message});
  const fail=message=>send({type:"error",message});

  if(p.type==="chat"){
   const text=String(p.text||"").trim().slice(0,240);
   if(!text)return;
   const m={id,name:me.name,text,at:Date.now()};
   this.data.chat=[...(this.data.chat||[]),m].slice(-40);
   await this.save();
   this.broadcast({type:"chat",message:m});
   return;
  }

  if(p.type==="drawStroke"){
   if(g?.id!=="draw"||g.phase!=="playing"||g.revealed||id!==g.drawerId||this.strokes.length>=150)return;
   const st=p.stroke||{};
   const pts=(Array.isArray(st.points)?st.points.slice(0,400):[]).filter(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(n=>Number.isFinite(n)&&n>=0&&n<=1));
   if(pts.length<2)return;
   const stroke={playerId:id,color:/^#[0-9a-fA-F]{6}$/.test(st.color||"")?st.color:"#202331",width:clamp(st.width,1,18,4),points:pts};
   this.strokes.push(stroke);
   this.broadcast({type:"drawStroke",stroke});
   return;
  }
  if(p.type==="drawClear"&&g?.id==="draw"&&g.phase==="playing"&&!g.revealed&&id===g.drawerId){this.strokes=[];this.broadcast({type:"drawClear"});return}
  if(p.type==="drawUndo"&&g?.id==="draw"&&g.phase==="playing"&&!g.revealed&&id===g.drawerId){this.strokes.pop();this.broadcast();return}

  if(p.type==="ready"){
   if(g?.id!=="higher"||g.phase!=="briefing")return;
   g.ready[id]=true;
   if(this.allConnectedReady(g)||me.host&&p.forceer)this.beginHigher();
   return this.commit();
  }

  if(p.type==="answer"){
   if(g?.id!=="higher"||g.phase!=="playing"||g.revealed||!["A","B"].includes(p.choice))return;
   if(!g.participants.includes(id))return fail("Je doet pas mee aan deze ronde.");
   if(g.answers[id])return;
   g.answers[id]=p.choice;
   ack("answer","Antwoord ontvangen.");
   await this.autoReveal();
   return this.commit();
  }

  if(p.type==="geoAnswer"){
   if(g?.id!=="geo"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.rawPoints[id]>0)return;
   const stage=g.clueStage,answer=String(p.answer||"").slice(0,100);
   if(!g.question.options.includes(answer))return;
   g.guesses[id]=g.guesses[id]||{};
   if(g.guesses[id][stage])return fail("Je hebt deze aanwijzing al gebruikt. Wacht op de volgende.");
   const correct=normalizeWord(answer)===normalizeWord(g.location.name);
   g.guesses[id][stage]={answer,correct};
   if(correct)g.rawPoints[id]=[1000,700,400][stage];
   ack("geoAnswer",correct?"Goed gevonden!":"Niet goed. Bij de volgende aanwijzing krijg je een nieuwe kans.");
   await this.autoReveal();
   return this.commit();
  }

  if(p.type==="estimateAnswer"){
   if(g?.id!=="estimate"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||id in g.guesses)return;
   const raw=String(p.value??"").trim(),v=Number(raw);
   if(!raw||!Number.isFinite(v)||v<0||v>1e9)return fail("Vul een geldig getal tussen 0 en 1.000.000.000 in.");
   g.guesses[id]=Math.round(v*100)/100;
   ack("estimateAnswer","Je schatting is vastgelegd.");
   await this.autoReveal();
   return this.commit();
  }

  if(p.type==="drawGuess"){
   if(g?.id!=="draw"||g.phase!=="playing"||g.revealed||!g.guessers.includes(id)||g.guesses[id])return;
   const word=normalizeWord(p.word);
   if(!word)return;
   if(word!==normalizeWord(g.secretWord)){send({type:"ack",action:"drawGuess",status:"rejected",message:"Nog niet goed. Probeer nog eens!"});return}
   const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
   g.guesses[id]=true;g.results[id]=pts;
   // Punten pas bij de onthulling bijschrijven (zoals alle andere spellen),
   // anders missen dubbele punten/combo/badge deze ronde.
   g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
   ack("drawGuess","Goed geraden! Je verdient "+pts+" punten.");
   await this.autoReveal();
   return this.commit();
  }

  // Waar ligt dit? en de vijf extra-spellen leven in latere onderdelen.
  // Zonder deze doorverwijzing werden hun berichten stil genegeerd en
  // konden die zes spellen helemaal niet starten.
  if(typeof this.panoMessage==="function"&&await this.panoMessage(p,id,me,fail))return this.commit();
  if(typeof this.extraMessage==="function"&&await this.extraMessage(p,id,me,fail))return this.commit();
  if(typeof this.zatMessage==="function"&&await this.zatMessage(p,id,me,fail))return this.commit();

  if(!me.host)return;

  if(p.type==="globalSettings"){
   const x=p.settings||{},gl=this.data.settings.global;
   this.data.settings.global={goal:clamp(x.goal,100,100000,gl.goal),finishRule:x.finishRule==="game"?"game":"round",pointUnit:POINT_UNITS.includes(x.pointUnit)?x.pointUnit:"punten",visualTheme:THEMES.includes(x.visualTheme)?x.visualTheme:"royal",celebrations:x.celebrations==="off"?"off":"on",kamerThema:gl.kamerThema??null};
   return this.commit();
  }
  if(p.type==="gameSettings"){
   if(!ALL_GAME_IDS.includes(p.gameId))return;
   const x=p.config||{};
   this.data.settings.games[p.gameId]={timer:clamp(x.timer,5,600,DEFAULT_TIMERS[p.gameId]||40),rounds:clamp(x.rounds,1,20,ROUNDS[p.gameId]||5),mode:x.mode==="teams"?"teams":"individual",teams:this.cleanTeams(x.teams)};
   return this.commit();
  }
  if(p.type==="resetScores"){for(const x of Object.values(this.data.players)){x.score=0;x.credited=0}return this.commit()}
  if(p.type==="startGame"){
   if(!GAME_IDS.includes(p.gameId))return;
   if(g&&g.id!=="podium")return fail("Er loopt al een spel. Beëindig het eerst.");
   if(this.connectedIds().length<2)return fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   if(p.gameId==="higher")this.startHigher();
   else if(p.gameId==="geo")this.startGeo(0,shuffle(GEO_LOCATIONS.map((_,i)=>i)));
   else if(p.gameId==="draw")this.startDraw(0,null);
   else this.startEstimate(0,shuffle(ESTIMATE_QUESTIONS.map((_,i)=>i)));
   return this.commit();
  }
  if(p.type==="endGame"){if(this.goalReached())this.makePodium();else this.data.game=null;return this.commit()}
  if(p.type==="continue"){if(g?.id==="podium")this.data.game=null;return this.commit()}
  if(p.type==="nextQuestion"){
   if(g?.id!=="higher"||!g.revealed)return;
   if(this.goalDone()||g.round+1>=Math.min(g.deck.length,this.roundsFor("higher")))this.makePodium();else this.setHigherRound(g.round+1);
   return this.commit();
  }
  if(REVEAL.has(p.type)){
   if(g?.id===REVEAL.get(p.type)&&g.phase==="playing"&&!g.revealed)await this.revealCurrent();
   return this.commit();
  }
  if(NEXT.has(p.type)){
   const gid=NEXT.get(p.type);
   if(g?.id!==gid||!g.revealed)return;
   const n=g.round+1;
   if(this.goalDone()||n>=this.roundsFor(gid))this.makePodium();
   else if(gid==="geo")this.startGeo(n,g.order);
   else if(gid==="estimate")this.startEstimate(n,g.order);
   else this.startDraw(n,g);
   return this.commit();
  }
 }

 async leave(ws){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  const pl=this.data?.players?.[id];if(!pl)return;
  if(!this.ctx.getWebSockets().some(s=>s!==ws&&s.deserializeAttachment()?.id===id))pl.connected=false;
  const g=this.data.game;
  if(g?.id==="higher"&&g.phase==="briefing"&&this.allConnectedReady(g))this.beginHigher();
  await this.autoReveal();
  return this.commit();
 }

 async onAlarm(){
  await this.ready;
  const g=this.data?.game;
  if(!g||g.revealed||g.phase!=="playing")return;
  if(g.id==="geo"&&Date.now()<g.endsAt){
   g.clueStage=Math.min(2,g.clueStage+1);
   const d=g.endsAt-g.startedAt;
   g.nextClueAt=g.clueStage<2?g.startedAt+Math.ceil(d*(g.clueStage+1)/3):g.endsAt;
  }else await this.revealCurrent();
  return this.commit();
 }

 async commit(){await this.syncAlarm();await this.save();this.broadcast()}
 async syncAlarm(){
  const g=this.data.game;
  if(g&&g.phase==="playing"&&!g.revealed)await this.ctx.storage.setAlarm(g.id==="geo"?g.nextClueAt:g.endsAt);
  else await this.ctx.storage.deleteAlarm();
 }
 async save(){await this.ctx.storage.put("data",this.data)}
 connectedIds(){return Object.values(this.data.players).filter(p=>p.connected).map(p=>p.id)}
 allConnectedReady(g){const live=this.connectedIds();return live.length>0&&live.every(x=>g.ready[x])}
 timer(id){return clamp(this.data.settings.games[id]?.timer,5,600,DEFAULT_TIMERS[id]||40)}
 roundsFor(id){return clamp(this.data.settings.games[id]?.rounds,1,20,ROUNDS[id]||5)}
 goalReached(){return Object.values(this.data.players).some(p=>(p.score||0)>=this.data.settings.global.goal)}
 goalDone(){return this.data.settings.global.finishRule==="round"&&this.goalReached()}
 // Nieuw spel vanaf het podium terwijl het doel al bereikt was: scores
 // resetten, anders eindigt elk volgend spel na de eerste ronde opnieuw.
 freshStartIfNeeded(){
  if(this.data.game?.id!=="podium"||!this.goalReached())return;
  for(const x of Object.values(this.data.players)){x.score=0;x.credited=0}
 }
 addScore(pid,pts){const p=this.data.players[pid];if(p)p.score=(p.score||0)+pts}
 cleanTeams(t){const out={};for(const[k,v]of Object.entries(t||{}))if(this.data.players[k]&&(v==="A"||v==="B"))out[k]=v;return out}
 makePodium(){
  this.data.game={id:"podium",ranking:Object.values(this.data.players).sort((a,b)=>(b.score||0)-(a.score||0)).map(({id,name,avatar,color,score,connected})=>({id,name,avatar,color,score:score||0,connected:!!connected}))};
 }

 broadcast(extra){
  for(const ws of this.ctx.getWebSockets()){
   try{ws.send(JSON.stringify(extra??this.stateMessage(ws.deserializeAttachment()?.id)))}catch{}
  }
 }
 stateMessage(viewerId){
  const g=this.data.game?structuredClone(this.data.game):null;
  if(g){
   delete g.usedWords;delete g.order;
   if(g.id==="higher"){
    delete g.deck;
    if(!g.revealed){delete g.question.correct;delete g.question.explain}
   }
   if(g.id==="geo"&&!g.revealed){
    const own=g.guesses[viewerId];
    delete g.location;delete g.rawPoints;delete g.results;
    g.question.clues=g.question.clues.slice(0,g.clueStage+1);
    g.guesses=own?{[viewerId]:own}:{};
   }
   if(g.id==="estimate"&&!g.revealed){
    const own=g.guesses[viewerId];
    delete g.answer;delete g.explanation;
    g.guesses=own!=null?{[viewerId]:own}:{};
   }
   if(g.id==="draw"){
    if(!g.revealed&&viewerId!==g.drawerId)delete g.secretWord;
    g.strokes=this.strokes;
   }
  }
  return{type:"state",serverNow:Date.now(),players:Object.values(this.data.players),settings:this.data.settings,game:g,gameStarted:!!this.data.gameStarted};
 }

 // ---------- Hoger of Lager ----------
 startHigher(){
  const deck=shuffle(HIGHER_ITEMS.map((_,i)=>i));
  this.data.game={id:"higher",phase:"briefing",round:0,total:Math.min(deck.length,this.roundsFor("higher")),deck,question:makeHigher(HIGHER_ITEMS[deck[0]]),answers:{},ready:{},participants:[],revealed:false,startedAt:null,endsAt:null};
 }
 beginHigher(){
  const g=this.data.game;
  g.phase="playing";g.participants=this.connectedIds();g.answers={};
  g.startedAt=Date.now();g.endsAt=g.startedAt+this.timer("higher")*1000;
 }
 setHigherRound(n){
  const g=this.data.game,startedAt=Date.now();
  this.data.game={...g,phase:"playing",round:n,question:makeHigher(HIGHER_ITEMS[g.deck[n]]),answers:{},participants:this.connectedIds(),revealed:false,startedAt,endsAt:startedAt+this.timer("higher")*1000};
 }
 revealHigher(){
  const g=this.data.game,cfg=this.data.settings.games.higher;
  g.revealed=true;
  if(cfg.mode==="teams"){
   const teams={};
   for(const pid of g.participants){(teams[cfg.teams?.[pid]||"A"]||=[]).push(pid)}
   for(const members of Object.values(teams)){
    const a=members.filter(x=>g.answers[x]==="A").length,b=members.filter(x=>g.answers[x]==="B").length;
    if(a!==b&&(a>b?"A":"B")===g.question.correct)for(const pid of members)this.addScore(pid,100);
   }
  }else for(const pid of g.participants)if(g.answers[pid]===g.question.correct)this.addScore(pid,100);
 }

 // ---------- Wereldraadsel ----------
 startGeo(round,order){
  const target=GEO_LOCATIONS[order[round]];
  const startedAt=Date.now(),endsAt=startedAt+this.timer("geo")*1000;
  this.data.game={id:"geo",phase:"playing",round,total:this.roundsFor("geo"),order,location:{...target},
   question:{clues:[`Deze plek ligt op het continent ${geoContinent(target.country)}.`,`Je zoekt in ${target.country}.`,target.clue],options:this.geoOptions(target)},
   participants:this.connectedIds(),guesses:{},rawPoints:{},results:{},clueStage:0,revealed:false,startedAt,endsAt,
   nextClueAt:startedAt+Math.ceil((endsAt-startedAt)/3)};
 }
 geoOptions(t){
  const cont=geoContinent(t.country);
  const far=GEO_LOCATIONS.filter(x=>x.name!==t.name&&distKm(x,t)>80);
  const near=shuffle(far.filter(x=>geoContinent(x.country)===cont));
  const rest=shuffle(far.filter(x=>geoContinent(x.country)!==cont));
  return shuffle([t.name,...[...near.slice(0,2),...rest].slice(0,3).map(x=>x.name)]);
 }
 revealGeo(){
  const g=this.data.game;
  g.revealed=true;g.results={};
  const personal={};
  for(const pid of g.participants){
   const pts=g.rawPoints[pid]||0,att=g.guesses[pid]||{};
   const win=Object.keys(att).find(k=>att[k]?.correct);
   personal[pid]=pts;
   g.results[pid]={points:pts,correct:pts>0,stage:win==null?null:Number(win)+1};
  }
  this.award(g,personal,this.data.settings.games.geo);
 }

 // ---------- Schat het! ----------
 startEstimate(round,order){
  const q=ESTIMATE_QUESTIONS[order[round]],startedAt=Date.now();
  this.data.game={id:"estimate",phase:"playing",round,total:this.roundsFor("estimate"),order,question:{prompt:q.prompt,unit:q.unit},answer:q.answer,explanation:q.explanation,
   participants:this.connectedIds(),guesses:{},results:{},revealed:false,startedAt,endsAt:startedAt+this.timer("estimate")*1000};
 }
 revealEstimate(){
  const g=this.data.game;
  g.revealed=true;g.results={};
  const personal={};
  for(const pid of g.participants){
   const guess=g.guesses[pid]??null,diff=guess==null?null:Math.abs(guess-g.answer);
   const err=guess==null?1:Math.min(1,diff/Math.max(1,Math.abs(g.answer)));
   const pts=guess==null?0:Math.round(1000*(1-err));
   personal[pid]=pts;
   g.results[pid]={guess,difference:diff,errorPercent:Math.round(err*10000)/100,points:pts};
  }
  this.award(g,personal,this.data.settings.games.estimate);
 }

 // ---------- Teken & Raad ----------
 startDraw(round,prev){
  const cfg=this.data.settings.games.draw,ids=this.connectedIds();
  let drawerId,guessers;
  if(cfg.mode==="teams"){
   const team=pid=>cfg.teams?.[pid]||"A",side=round%2===0?"A":"B";
   const cands=ids.filter(x=>team(x)===side),choices=cands.length?cands:ids;
   drawerId=choices[Math.floor(round/2)%choices.length];
   guessers=ids.filter(x=>team(x)!==side&&x!==drawerId);
  }else{
   drawerId=ids[round%ids.length];
   guessers=ids.filter(x=>x!==drawerId);
  }
  let used=prev?.usedWords||[];
  let words=DRAW_WORDS.filter(w=>!used.includes(w.word));
  if(!words.length){used=[];words=DRAW_WORDS}
  const w=words[Math.floor(Math.random()*words.length)];
  const startedAt=Date.now();
  this.strokes=[];
  this.data.game={id:"draw",phase:"playing",round,total:this.roundsFor("draw"),drawerId,guessers,secretWord:w.word,category:w.category,usedWords:[...used,w.word],
   participants:ids,guesses:{},results:{},drawerBonus:0,scored:false,revealed:false,startedAt,endsAt:startedAt+this.timer("draw")*1000};
 }

 revealDraw(){
  const g=this.data.game;
  g.revealed=true;
  if(g.scored)return;
  g.scored=true;
  for(const [pid,pts] of Object.entries(g.results||{}))this.addScore(pid,pts);
  if(g.drawerBonus)this.addScore(g.drawerId,g.drawerBonus);
 }

 // ---------- Gedeeld ----------
 award(g,personal,cfg={}){
  if(cfg.mode==="teams"){
   const teams={};
   for(const pid of g.participants){(teams[cfg.teams?.[pid]||"A"]||=[]).push(pid)}
   for(const members of Object.values(teams)){
    const earned=Math.round(members.reduce((s,pid)=>s+(personal[pid]||0),0)/members.length);
    for(const pid of members){this.addScore(pid,earned);g.results[pid]={...g.results[pid],points:earned,teamAverage:true}}
   }
  }else for(const pid of g.participants){
   this.addScore(pid,personal[pid]||0);
   g.results[pid]={...g.results[pid],points:personal[pid]||0};
  }
 }
 async autoReveal(){
  const g=this.data.game;
  if(!g||g.revealed||g.phase!=="playing")return;
  let pool,done;
  if(g.id==="higher"){pool=g.participants;done=x=>x in g.answers}
  else if(g.id==="estimate"){pool=g.participants;done=x=>x in g.guesses}
  else if(g.id==="geo"){
   // Iedereen heeft deze aanwijzing gebruikt (goed of fout)? Dan
   // meteen door naar de volgende hint in plaats van de timer
   // uitzitten; wie goed zat, blijft goed zitten (ronde E).
   const liveGeo=g.participants.filter(x=>this.data.players[x]?.connected);
   const stage=g.clueStage||0;
   if(liveGeo.length&&stage<2&&liveGeo.some(x=>!(g.rawPoints[x]>0))&&liveGeo.every(x=>g.rawPoints[x]>0||g.guesses[x]?.[stage])){
    g.clueStage=stage+1;
    const d=g.endsAt-g.startedAt;
    g.nextClueAt=g.clueStage<2?g.startedAt+Math.ceil(d*(g.clueStage+1)/3):g.endsAt;
    if(g.nextClueAt<=Date.now())g.nextClueAt=Date.now()+Math.ceil(d/3);
    return;
   }
   pool=g.participants;done=x=>g.rawPoints[x]>0||!!g.guesses[x]?.[2]}
  else if(g.id==="draw"){pool=g.guessers;done=x=>!!g.guesses[x]}
  else if(g.id==="pano"||["rekenen","stroop","spreuk","quiz","reflex"].includes(g.id)){pool=g.participants;done=x=>!!g.guesses[x]}
  else return;
  const live=pool.filter(x=>this.data.players[x]?.connected);
  if(live.length&&live.every(done))await this.revealCurrent();
 }
 async revealCurrent(){
  const g=this.data.game;
  if(!g||g.revealed)return;
  if(g.id==="higher")this.revealHigher();
  else if(g.id==="estimate")this.revealEstimate();
  else if(g.id==="geo")this.revealGeo();
  else if(g.id==="draw")this.revealDraw();
  else if(g.id==="pano")this.revealPano();
  else if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(g.id)&&typeof this.zatReveal==="function")this.zatReveal();
  else if(typeof this.extraReveal==="function")this.extraReveal();
  // Doel bereikt? Dan volgt het podium pas als de host na de onthulling
  // op "volgende" drukt (goalDone in de next-handlers), zodat spelers
  // eerst de uitslag en alle bonuspunten zien.
 }
}

export default{
 async fetch(request,env){
  const u=new URL(request.url);
  if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
  if(u.pathname==="/api/rooms"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const hostId=String(b.hostId||"").slice(0,64);
   if(!hostId)return json({error:"Ontbrekende speler-id."},400);
   for(let i=0;i<8;i++){
    const code=randomCode();
    const r=await env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({hostId,code})});
    if(r.status===201)return r;
   }
   return json({error:"Kon geen vrije kamer maken."},503);
  }
  if(u.pathname==="/api/join"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const code=String(b.code||"").toUpperCase();
   if(!ROOM_CODE.test(code))return json({error:"Ongeldige kamercode."},400);
   return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/check?id="+encodeURIComponent(String(b.id||"").slice(0,64)));
  }
  const m=u.pathname.match(/^\/api\/ws\/([A-HJ-NP-Z]{4})$/);
  if(m&&request.headers.get("Upgrade")?.toLowerCase()==="websocket")return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(new Request(new URL("https://room/ws"+u.search),request));
  return new Response("Not found",{status:404});
 }
};
