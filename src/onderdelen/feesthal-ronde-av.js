// ============================================================
// RONDE AV — Mr White professioneler (onderzoek 28-12).
// Bronnen o.a. PartyGo/Kode Foundry/Decka (Mr White-regels,
// gelijkspel, punten), Among Us/Werewolf/Avalon (meeting,
// verdediging, stemhistorie, ghosts zonder lek).
// Alleen Mr White; GEEN Undercover-rol toegevoegd.
// 1. Woordbank opgeschoond: ongerichte dedup, categorie
//    verklapt nooit het woord, brede categorieen, nieuwe
//    tafelparen (keuken/huis/kleding/school/auto/dieren).
// 2. Balans: max 2 stemmingen (3 bij 9-12 spelers), daarna
//    overleeft Mr White; minstens 2 burgerhints voor de
//    eerste White-beurt; geen White-herhaling achter elkaar;
//    categorie-cooldown + lokaal max 1x per sessie.
// 3. Gelijkspel: eerst verdedigingsspotlight (discussie),
//    daarna herstemming tussen de gelijkspelers.
// 4. Bewijsbord: stemhistorie publiek na elke stemming;
//    uitgeschakelde spelers voorspellen prive wie Mr White
//    is (tribune-punten, geen invloed/lek).
// 5. Punten: burgers 200, goed stemmen +100, White
//    overleven 400, woord raden 300 (+150 partner-White).
// ============================================================

// ---------- Woordbank opschonen + aanvullen ----------
const AV_CATEGORIE={
 Borrel:"Eten & drinken",Eten:"Eten & drinken",Ontbijt:"Eten & drinken",
 Vis:"Eten & drinken",Winterkost:"Eten & drinken",Snacks:"Eten & drinken",
 Gebak:"Eten & drinken",Koek:"Eten & drinken",Drank:"Eten & drinken",
 Snoep:"Eten & drinken",Lunch:"Eten & drinken",
 Tuin:"Tuin & buiten",Buiten:"Tuin & buiten",Bos:"Natuur & water",
 Natuur:"Natuur & water",Water:"Natuur & water",Bloemen:"Natuur & water",
 Dorp:"Dorp & straat",Straat:"Dorp & straat",Buurt:"Dorp & straat",
 Gebouwen:"Dorp & straat",Nederland:"Dorp & straat",
 Verkeer:"Auto & verkeer",Auto:"Auto & verkeer",Onderweg:"Auto & verkeer",
 Vervoer:"Auto & verkeer",
 Sport:"Sport & spel",Spel:"Sport & spel",Kaarten:"Sport & spel",
 Feest:"Feest & café","Café":"Feest & café",Uitgaan:"Feest & café",
 Vakantie:"Reizen & vakantie",Zomer:"Weer & seizoenen",
 Winter:"Weer & seizoenen",Weer:"Weer & seizoenen",Kerst:"Weer & seizoenen",
 Oudjaar:"Weer & seizoenen",Sinterklaas:"Weer & seizoenen",
 Feestdagen:"Weer & seizoenen",
 Werk:"Werk & school",School:"Werk & school",
 Muziek:"Muziek & media",Media:"Muziek & media",
 Winkels:"Winkels & geld",Supermarkt:"Winkels & geld",Geld:"Winkels & geld",
 Markt:"Winkels & geld",
 Verzorging:"Kleding & verzorging",Kleding:"Kleding & verzorging",
 Schoenen:"Kleding & verzorging",Badkamer:"Kleding & verzorging",
 Zorg:"Kleding & verzorging",
 Huis:"Huis & keuken",Keuken:"Huis & keuken",Schoonmaak:"Huis & keuken",
 Klus:"Huis & keuken",
 Honden:"Dieren",Boerderij:"Dieren",
 Klazienaveen:"Ons dorp",
};
const AV_EXTRA=[
 ["koekenpan","steelpan","Huis & keuken"],["broodrooster","waterkoker","Huis & keuken"],
 ["snijplank","vergiet","Huis & keuken"],["pannenlap","theedoek","Huis & keuken"],
 ["kapstok","schoenenrek","Huis & keuken"],["stofzuiger","dweil","Huis & keuken"],
 ["wasdroger","wasrek","Huis & keuken"],["eettafel","salontafel","Huis & keuken"],
 ["sjaal","handschoenen","Kleding & verzorging"],["spijkerbroek","joggingbroek","Kleding & verzorging"],
 ["badjas","pyjama","Kleding & verzorging"],["tandenborstel","tandpasta","Kleding & verzorging"],
 ["shampoo","zeep","Kleding & verzorging"],["handdoek","waslap","Kleding & verzorging"],
 ["postbode","pakketbezorger","Dorp & straat"],["glijbaan","schommel","Dorp & straat"],
 ["lantaarnpaal","verkeersbord","Dorp & straat"],["zebrapad","fietspad","Dorp & straat"],
 ["brievenbus","pakketautomaat","Dorp & straat"],["stadhuis","postkantoor","Dorp & straat"],
 ["leraar","leerling","Werk & school"],["schooltas","gymtas","Werk & school"],
 ["potlood","vulpen","Werk & school"],["laptop","beeldscherm","Werk & school"],
 ["mobieltje","tablet","Muziek & media"],["oplader","powerbank","Muziek & media"],
 ["stuur","gaspedaal","Auto & verkeer"],["tankstation","wasstraat","Auto & verkeer"],
 ["parkeerplaats","laadpaal","Auto & verkeer"],["kenteken","rijbewijs","Auto & verkeer"],
 ["portemonnee","pinpas","Winkels & geld"],["winkelwagen","boodschappentas","Winkels & geld"],
 ["kassabon","spaarkaart","Winkels & geld"],
 ["kat","konijn","Dieren"],["paard","koe","Dieren"],["varken","schaap","Dieren"],
 ["spin","mier","Dieren"],["vlinder","bij","Tuin & buiten"],
 ["eik","dennenboom","Natuur & water"],["paddenstoel","dennenappel","Natuur & water"],
 ["drumstel","piano","Muziek & media"],["microfoon","luidspreker","Muziek & media"],
 ["koptelefoon","oortjes","Muziek & media"],
 ["schaakbord","dambord","Sport & spel"],["badminton","volleybal","Sport & spel"],
 ["slinger","ballon","Feest & café"],["verjaardagstaart","kaarsjes","Feest & café"],
 ["zonnebrand","zwembroek","Weer & seizoenen"],["ijsje","limonade","Weer & seizoenen"],
 ["picknickkleed","koelbox","Weer & seizoenen"],["boterham","tosti","Eten & drinken"],
 ["ijshockey","kunstschaatsen","Weer & seizoenen"],["vakantiehuis","hotelkamer","Reizen & vakantie"],
 ["voetbal","handbal","Sport & spel"],["accordeon","mondharmonica","Muziek & media"],
 ["nestkastje","insectenhotel","Tuin & buiten"],["tompouce","slagroomtaart","Eten & drinken"],
 ["stamtafel","barkruk","Feest & café"],["agenda","notitieboek","Werk & school"],
 ["hondenmand","hondenriem","Dieren"],["dj","zanger","Feest & café"],
 ["sushi","noedels","Eten & drinken"],["patat","mayonaise","Eten & drinken"],
];
const AV_SCHRAP=new Set([
 "schaatsbaan|ijsbaan","hostel|jeugdherberg","hotel|bed and breakfast",
 "voetbal|zaalvoetbal","geheime zender|piratenradio","accordeon|harmonica",
 "vogelhuisje|nestkastje","tompouce|millefeuille","tompouce|gebakje",
 "lobbytafel|stamtafel","kanaalbrug|sluisdeur","vergadering|pauze",
 "vaasje|fluitje","hondenmand|bench","karaoke|dj","kerk|moskee",
 "sushi|poke bowl","patat|aardappelschijfjes","zwembad|strandmeer",
 "kerstbal|piek","turfsteker|veenarbeider",
]);
function avPaarSleutel(a,b){
 return [mrNormaliseer(a),mrNormaliseer(b)].sort().join("|");
}
{
 const gezien=new Set(),schoon=[];
 for(const paar of [...MR_WOORDEN,...AV_EXTRA]){
  if(!Array.isArray(paar)||paar.length<3)continue;
  const sleutel=avPaarSleutel(paar[0],paar[1]);
  if(gezien.has(sleutel)||AV_SCHRAP.has(sleutel))continue;
  gezien.add(sleutel);
  let categorie=AV_CATEGORIE[paar[2]]||paar[2];
  // Categorie mag nooit een van de woorden verklappen.
  if(mrNormaliseer(categorie)===mrNormaliseer(paar[0])
   ||mrNormaliseer(categorie)===mrNormaliseer(paar[1]))
   categorie="Ons dorp";
  schoon.push([paar[0],paar[1],categorie]);
 }
 MR_WOORDEN.length=0;MR_WOORDEN.push(...schoon);
}
const AV_MOEILIJK=new Set(["millefeuille","turfsteker","veenarbeider",
 "kniepertje","eierbal","maaidorser","visafslag","strandmeer",
 "aardappelschijfjes","poke bowl","bench","hostel","latte","sneakers"]);

// ---------- Server: selectie met balans ----------
const avBaseWoord=FeesthalRoom.prototype.mrWoord;
FeesthalRoom.prototype.mrWoord=function(n){
 const ids=this.connectedIds();
 if(!this.mr)this.mr={gebruikt:[],scores:{}};
 const vorigeWhites=new Set(this.mr.vorigeWhites||[]);
 const vorigeCategorieen=new Set(this.mr.vorigeCategorieen||[]);
 avBaseWoord.call(this,n);
 const g=this.data.game;
 if(!g||g.id!=="mrwhite")return;
 // Woordkeuze verfijnen: categorie-cooldown, lokaal max 1x,
 // eerste woord niet moeilijk/lokaal. Herkies binnen de bank
 // zonder gebruikte indexen te herhalen.
 const gebruikt=new Set(this.mr.gebruikt||[]);
 const lokaalAl=[...(this.mr.vorigeCategorieen||[])]
  .includes("Ons dorp");
 const past=(paar,woord)=>{
  if(vorigeCategorieen.has(paar[2]))return false;
  if(paar[2]==="Ons dorp"&&lokaalAl)return false;
  if(n===0&&(paar[2]==="Ons dorp"||AV_MOEILIJK.has(mrNormaliseer(woord))))
   return false;
  return true;
 };
 if(!past(this.mr.paar,this.mr.woord)){
  const kandidaten=MR_WOORDEN.map((paar,i)=>({paar,i}))
   .filter(({paar,i})=>!gebruikt.has(i)
    &&(past(paar,paar[0])||past(paar,paar[1])));
  if(kandidaten.length){
   const keuze=kandidaten[Math.floor(Math.random()*kandidaten.length)];
   // Oude index vrijgeven, nieuwe vastleggen.
   const oud=this.mr.gebruikt.at(-1);
   this.mr.gebruikt=this.mr.gebruikt.filter(i=>i!==oud);
   this.mr.gebruikt.push(keuze.i);
   const opties=[keuze.paar[0],keuze.paar[1]]
    .filter(w=>past(keuze.paar,w));
   this.mr.woord=opties[Math.floor(Math.random()*opties.length)];
   this.mr.paar=keuze.paar;this.mr.categorie=keuze.paar[2];
  }
 }
 // Rollen: geen White-herhaling achter elkaar als het kan,
 // 1 White t/m 8 spelers, 2 vanaf 9 (onderzoek: sweet spot).
 const aantalWhite=ids.length>=9?2:1;
 let pool=ids.filter(id=>!vorigeWhites.has(id));
 if(pool.length<aantalWhite+2)pool=[...ids];
 const whites=shuffle(pool).slice(0,aantalWhite);
 const rollen={};
 for(const id of ids)rollen[id]=whites.includes(id)?"mrwhite":"burger";
 this.mr.rollen=rollen;
 this.mr.vorigeWhites=whites;
 this.mr.vorigeCategorieen=[...(this.mr.vorigeCategorieen||[]),
  this.mr.categorie].slice(-3);
 // Volgorde: burger start, minstens 2 burgerhints voor de
 // eerste White-beurt (beginner-White niet meteen bluffen).
 const burgers=shuffle(ids.filter(id=>rollen[id]==="burger"));
 const start=burgers[0];
 let volgorde=[];let pos=ids.indexOf(start);
 for(let i=0;i<ids.length;i++){volgorde.push(ids[pos%ids.length]);pos++}
 let guard=0;
 while(volgorde.slice(0,2).some(id=>rollen[id]==="mrwhite")
  &&guard++<20){
  const wi=volgorde.findIndex(id=>rollen[id]==="mrwhite");
  const bi=volgorde.findIndex((id,i)=>i>wi&&rollen[id]==="burger");
  if(bi<0)break;
  [volgorde[wi],volgorde[bi]]=[volgorde[bi],volgorde[wi]];
 }
 g.volgorde=volgorde;g.beurt=0;g.aantalWhites=aantalWhite;
 g.maxStemmingen=ids.length>=9?3:2;
 g.stemmingen=0;g.stemHistorie=[];g.goedeStemmers={};
 g.voorspellingen={};g.verdediging=null;
};

// Hintvolgorde omkeren per hintronde + timers schalen.
const avBaseNaarHints=FeesthalRoom.prototype.mrNaarHints;
FeesthalRoom.prototype.mrNaarHints=function(g){
 if(g.hintRonde>1&&Array.isArray(g.volgorde))
  g.volgorde=[...g.volgorde].reverse();
 avBaseNaarHints.call(this,g);
 const levend=this.mrLevenden(g).length;
 g.endsAt=Date.now()+(levend>=8?30000:45000);
};
const avBaseVolgende=FeesthalRoom.prototype.mrVolgendeBeurt;
FeesthalRoom.prototype.mrVolgendeBeurt=function(g){
 avBaseVolgende.call(this,g);
 if(g.mrFase==="hints")
  g.endsAt=Date.now()+(this.mrLevenden(g).length>=8?30000:45000);
};
const avBaseDiscussie=FeesthalRoom.prototype.mrNaarDiscussie;
FeesthalRoom.prototype.mrNaarDiscussie=function(g){
 avBaseDiscussie.call(this,g);
 const levend=this.mrLevenden(g).length;
 g.endsAt=Date.now()+(g.verdediging?30000:levend<=5?60000:90000);
};
// Verdediging -> herstemming zodra discussie naar stemmen gaat.
const avBaseStemmen=FeesthalRoom.prototype.mrNaarStemmen;
FeesthalRoom.prototype.mrNaarStemmen=function(g){
 avBaseStemmen.call(this,g);
 if(Array.isArray(g.verdediging)&&g.verdediging.length){
  g.herstemming=true;g.gelijkspel=[...g.verdediging];
  g.verdediging=null;g.endsAt=Date.now()+45000;
 }
};

// Wincheck met stemmingenplafond.
const avBaseWinCheck=FeesthalRoom.prototype.mrWinCheck;
FeesthalRoom.prototype.mrWinCheck=function(g){
 const basis=avBaseWinCheck.call(this,g);
 if(basis)return basis;
 if((g.stemmingen||0)>=(g.maxStemmingen||2))
  return "mrwhite-overleefd";
 return null;
};

// Stemming: verdediging bij gelijkspel, historie, plafond.
FeesthalRoom.prototype.mrTally=function(g){
 const telling={};
 for(const [stemmer,doel] of Object.entries(g.stemmen||{})){
  if(!g.levend[stemmer]||!g.levend[doel])continue;
  telling[doel]=(telling[doel]||0)+1;
 }
 const max=Math.max(0,...Object.values(telling));
 const top=Object.keys(telling).filter(id=>telling[id]===max&&max>0);
 const levend=this.mrLevenden(g);
 g.stemHistorie=[...(g.stemHistorie||[]),{
  hintRonde:g.hintRonde,herstemming:!!g.herstemming,
  stemmen:{...(g.stemmen||{})},telling:{...telling},
  uit:top.length===1?top[0]:null,
 }];
 if(top.length!==1){
  if(!g.herstemming&&top.length>1&&top.length<levend.length){
   // Eerst verdedigen, dan herstemmen (Werewolf-les).
   g.verdediging=top;g.gelijkspel=top;g.laatsteUit=null;
   g.stemmen={};g.stemTeller=0;
   this.mrNaarDiscussie(g);
   return;
  }
  // Tweede gelijkspel / iedereen gelijk: stemming verbruikt.
  g.herstemming=false;g.gelijkspel=null;g.verdediging=null;
  g.laatsteUit=null;g.stemmingen=(g.stemmingen||0)+1;
  const win=this.mrWinCheck(g);
  if(win){this.mrEindePartij(g,win);return}
  g.hintRonde++;this.mrNaarHints(g);return;
 }
 g.herstemming=false;g.gelijkspel=null;g.verdediging=null;
 g.stemmingen=(g.stemmingen||0)+1;
 const uit=top[0];
 g.levend[uit]=false;
 const rol=this.mr.rollen[uit];
 g.afgevallen.push({id:uit,rol,hintRonde:g.hintRonde});
 g.laatsteUit={id:uit,rol};
 if(rol==="mrwhite"){
  g.goedeStemmers=g.goedeStemmers||{};
  for(const [stemmer,doel] of Object.entries(g.stemmen||{}))
   if(doel===uit&&this.mr.rollen[stemmer]==="burger")
    g.goedeStemmers[stemmer]=(g.goedeStemmers[stemmer]||0)+1;
  g.mrFase="raden";g.poging=null;g.endsAt=Date.now()+30000;
  return;
 }
 g.mrFase="eliminatie";g.endsAt=null;
};

// Punten: eerlijker schema + tribune-voorspelling.
FeesthalRoom.prototype.mrEindePartij=function(g,winnaar){
 g.winnaar=winnaar;g.mrFase="einde";g.revealed=true;g.endsAt=null;
 g.woord=this.mr.woord;g.categorie=this.mr.categorie;
 g.rollen={...this.mr.rollen};
 const personal={};
 for(const id of g.participants){
  let pts=0;
  if(winnaar==="burgers"&&this.mr.rollen[id]==="burger")pts=200;
  if(winnaar==="mrwhite-overleefd"
   &&this.mr.rollen[id]==="mrwhite"&&g.levend[id])pts=400;
  if(winnaar==="mrwhite-geraden"&&g.poging?.id===id&&g.poging.correct)
   pts=300;
  else if(winnaar==="mrwhite-geraden"
   &&this.mr.rollen[id]==="mrwhite")pts=150;
  pts+=(g.goedeStemmers?.[id]||0)*100;
  const voorspeld=g.voorspellingen?.[id];
  if(voorspeld&&this.mr.rollen[voorspeld]==="mrwhite")pts+=100;
  personal[id]=pts;
  g.results[id]={points:pts,rol:this.mr.rollen[id]};
 }
 this.award(g,personal,this.data.settings.games.mrwhite||{});
 // Ronde AW: combo-streak ook voor Mr White (Kahoot-les).
 // Dit einde loopt niet via revealCurrent, dus hier tellen:
 // 150+ punten in een partij = raak; 3 op rij = bonus.
 try{
  this.meerStreak=this.meerStreak||{};
  const msgs=[];
  for(const id of g.participants){
   if((g.results[id]?.points||0)<150){this.meerStreak[id]=0;continue}
   const n=(this.meerStreak[id]||0)+1;this.meerStreak[id]=n;
   if(n>=3){
    const bonus=Math.min(500,(n-2)*100);
    this.addScore(id,bonus);
    msgs.push(`🔥 ${this.data.players[id]?.name||"Speler"}: combo x${n} (+${bonus})`);
   }
  }
  if(msgs.length)this.meerSay?.(msgs.join("  ·  "));
 }catch(e){}
};

// Voorspelling van uitgeschakelde spelers (prive, geen lek).
const avBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id;
 const g=this.data?.game;
 if(p?.type==="mrVoorspel"&&g?.id==="mrwhite"
  &&g.participants.includes(id)&&!g.levend[id]
  &&g.mrFase!=="einde"){
  const doel=String(p.doel||"");
  if(g.participants.includes(doel)&&doel!==id){
   g.voorspellingen=g.voorspellingen||{};
   g.voorspellingen[id]=doel;
   return this.commit();
  }
  return;
 }
 return avBaseHandle.call(this,ws,raw);
};
// Voorspellingen van anderen nooit in de payload.
const avBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=avBaseState.call(this,viewerId);
 const g=m?.game;
 if(g?.id==="mrwhite"){
  g.mijnVoorspelling=g.voorspellingen?.[viewerId]||null;
  if(g.mrFase!=="einde")delete g.voorspellingen;
  delete g.goedeStemmers;
 }
 return m;
};

// ---------- Browserkant: /ronde-av.js ----------
function rondeAvClient(){
 const st=document.createElement("style");st.id="avStijl";
 st.textContent=`
 .av-bord{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.30);font-size:14px;line-height:1.5}
 .av-bord b{font-size:15px}
 .av-spot{margin:8px 0;padding:12px;border-radius:16px;
  background:rgba(255,255,255,.16);border:3px solid #fff;
  font-size:18px;font-weight:900;line-height:1.4}
 .av-coach{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(255,255,255,.14);font-size:15px;line-height:1.45}
 .av-voorspel{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
 .av-voorspel button{min-height:48px;flex:1 1 40%}`;
 document.head.appendChild(st);
 const avBaseGame=renderGame;
 renderGame=function(g){
  avBaseGame(g);
  try{
   if(g?.id!=="mrwhite")return;
   const inhoud=$("gameContent");if(!inhoud)return;
   const naam=id=>state?.players?.find(p=>p.id===id)?.name||"Speler";
   const blok=document.createElement("div");
   let html="";
   if(g.mrFase==="onthullen"){
    html+=`<div class="av-coach">🎯 <b>Zo werkt het:</b> iedereen ziet
     hetzelfde woord, behalve Mr White. De categorie ziet
     <b>iedereen</b>, ook Mr White. Voorbeeld: woord “pinguïn” —
     goede hint “waggelen”, te vaag “leuk”, te duidelijk “ijs”.</div>`;
   }
   if(g.mrFase==="hints"){
    html+=`<div class="av-coach">💡 Hint één stap smaller dan de
     categorie: bewijs dat je het woord kent, zonder het weg te
     geven. Mr White begint nooit en heeft nu al hints gehoord.</div>`;
   }
   if(g.mrFase==="discussie"&&Array.isArray(g.verdediging)
    &&g.verdediging.length){
    html+=`<div class="av-spot">🛡️ Verdediging: ${
     g.verdediging.map(id=>escapeHtml(naam(id))).join(" en ")}
     ${g.verdediging.length>1?"verdedigen":"verdedigt"} zich.
     Eén zin, geen nieuwe hint. Daarna herstemmen we.</div>`;
   }else if(g.mrFase==="discussie"){
    html+=`<div class="av-coach">🗣️ Wijs naar hints, niet naar
     stilte: welke hint past het minst? Wie herhaalde een
     eerdere hint? Wie was te vaag — of juist te specifiek?</div>`;
   }
   if(g.mrFase==="stemmen"){
    const levend=g.participants.filter(id=>g.levend[id]).length;
    html+=`<div class="av-coach">🗳️ Geheim stemmen: ${
     g.stemTeller||0} van ${levend} stemmen binnen.
     Stemming ${Math.min((g.stemmingen||0)+1,g.maxStemmingen||2)}
     van ${g.maxStemmingen||2} — daarna overleeft Mr White.</div>`;
   }
   if(Array.isArray(g.stemHistorie)&&g.stemHistorie.length){
    const regels=g.stemHistorie.map((h,i)=>{
     const stemmen=Object.entries(h.stemmen||{})
      .map(([a,b])=>escapeHtml(naam(a))+"→"+escapeHtml(naam(b)))
      .join(", ");
     return `<div>Stemming ${i+1}${h.herstemming?" (herstemming)":""}: ${
      h.uit?escapeHtml(naam(h.uit))+" eruit":"niemand eruit"}${
      stemmen?" · "+stemmen:""}</div>`;
    }).join("");
    html+=`<div class="av-bord"><b>🔎 Bewijsbord — stemhistorie</b>${regels}</div>`;
   }
   if(g.doetMee&&!g.levend[playerId]&&g.mrFase!=="einde"){
    const kandidaten=g.participants.filter(id=>g.levend[id]);
    html+=`<div class="av-bord"><b>👻 Tribune:</b> mond dicht over
     het woord. Voorspel privé wie Mr White is (+100 als het klopt).
     <div class="av-voorspel">${kandidaten.map(id=>
      `<button type="button" data-av-voorspel="${id}"
       aria-pressed="${g.mijnVoorspelling===id}"
       class="${g.mijnVoorspelling===id?"":"secondary"}">${
       g.mijnVoorspelling===id?"✓ ":""}${escapeHtml(naam(id))}</button>`
     ).join("")}</div></div>`;
   }
   if(g.mrFase==="einde"){
    html+=`<div class="av-coach">🏆 Debrief: Mr White, wat dacht
     je dat het woord was? Burgers 200, goed stemmen +100,
     overleven 400, woord raden 300.</div>`;
   }
   if(!html)return;
   blok.innerHTML=html;
   inhoud.appendChild(blok);
   blok.querySelectorAll("[data-av-voorspel]").forEach(b=>
    b.onclick=()=>send("mrVoorspel",{doel:b.dataset.avVoorspel}));
  }catch(e){/* ronde AV mag het spel nooit breken */}
 };
}
const RONDE_AV_JS="("+rondeAvClient.toString()+")();";
