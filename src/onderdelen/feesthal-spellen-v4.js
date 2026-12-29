// ============================================================
// FEESTHAL spellen v4: vijf nieuwe spellen
// Plak dit blok direct na de sluitende } van `class FeesthalRoom`,
// vóór `export default{`. De wijzigingen in de rest van de backend
// staan in het antwoord.
// ============================================================

const EXTRA={rekenen:{rounds:8,timer:15},stroop:{rounds:8,timer:10},spreuk:{rounds:8,timer:20},quiz:{rounds:8,timer:20},reflex:{rounds:5,timer:8}};
const EXTRA_IDS=Object.keys(EXTRA);
const norm=v=>String(v).trim().toLowerCase();
const xrnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));

// Spreekwoorden: [begin, afmaking]
const SPREUK=[
["Hoge bomen vangen veel","wind"],
["Rome is niet in één dag","gebouwd"],
["Wie A zegt, moet ook","B zeggen"],
["Beter een vogel in de hand dan","tien in de lucht"],
["Als de kat van huis is,","dansen de muizen op tafel"],
["Eigen haard is","goud waard"],
["Morgen is er ook nog","een dag"],
["Kleine kinderen, kleine zorgen; grote kinderen,","grote zorgen"],
["Een appel valt niet ver van de","boom"],
["Wie de schoen past,","trekke hem aan"],
["Doe maar gewoon, dan doe je","al gek genoeg"],
["Dat is koren op zijn","molen"],
["Geen rook zonder","vuur"],
["Hoe meer haast,","hoe minder spoed"],
["Met de deur in huis","vallen"],
["De kat uit de boom","kijken"],
["Alle wegen leiden naar","Rome"]
];

// Weetjes-quiz: [vraag, goed antwoord, fout, fout, fout]
const QUIZ=[
["Welke rivier stroomt door Parijs?","De Seine","De Rijn","De Loire","De Maas"],
["Hoeveel spelers staan er per team op het veld bij voetbal?","11","9","10","12"],
["Welk metaal is bij kamertemperatuur vloeibaar?","Kwik","IJzer","Koper","Zilver"],
["In welk jaar viel de Berlijnse Muur?","1989","1961","1975","1991"],
["Wat is de hoofdstad van Australië?","Canberra","Sydney","Melbourne","Perth"],
["Welk dier is het snelste landdier?","De cheetah","De leeuw","De struisvogel","Het paard"],
["Welke kleur krijg je als je blauw en geel mengt?","Groen","Paars","Oranje","Bruin"],
["Wat is de chemische formule van water?","H₂O","CO₂","NaCl","O₂"],
["In welke plaats ligt het pretpark de Efteling?","Kaatsheuvel","Eindhoven","Tilburg","Breda"],
["Wie schreef het dagboek 'Het Achterhuis'?","Anne Frank","Multatuli","Harry Mulisch","Jan de Hartog"],
["Welk zoogdier kan echt vliegen?","De vleermuis","De egel","De mol","Het konijn"],
["Welk land is het grootste ter wereld qua oppervlakte?","Rusland","Canada","China","De Verenigde Staten"],
["Welk element heeft het scheikundige symbool Fe?","IJzer","Fosfor","Fluor","Zilver"],
["Wat is de hoofdstad van Canada?","Ottawa","Toronto","Montréal","Vancouver"],
["Welke sport speel je met een shuttle?","Badminton","Tennis","Squash","Tafeltennis"],
["In welk jaar werd de euro als rekeneenheid ingevoerd?","1999","1992","2002","2005"],
["Welke oceaan is de grootste?","De Stille Oceaan","De Atlantische Oceaan","De Indische Oceaan","De Noordelijke IJszee"],
["Hoeveel harten heeft een kikker?","3","2","4","1"]
];

// Maakt één ronde. Het antwoord gaat alleen naar het geheugen van de server.
function xMake(id,n,deck){
 if(id==="rekenen"){
  const hard=n>=4,op=["+","−","×"][xrnd(0,2)];
  let a,b,r;
  if(op==="+"){a=xrnd(10,hard?199:99);b=xrnd(10,hard?199:99);r=a+b}
  else if(op==="−"){a=xrnd(20,hard?300:99);b=xrnd(1,a);r=a-b}
  else{a=xrnd(2,hard?19:12);b=xrnd(2,hard?19:12);r=a*b}
  return{prompt:`${a} ${op} ${b} = ?`,answer:String(r)};
 }
 if(id==="stroop"){
  const names=["rood","blauw","groen","geel"],word=names[xrnd(0,3)];
  let ink;do{ink=names[xrnd(0,3)]}while(ink===word);
  return{prompt:"Welke kleur heeft de tekst? Niet het woord zelf.",word,ink,options:names,answer:ink};
 }
 if(id==="spreuk"){
  const s=SPREUK[deck[n%deck.length]],wrong=shuffle(SPREUK.filter(x=>x!==s).map(x=>x[1])).slice(0,3);
  return{prompt:s[0]+" …",options:shuffle([s[1],...wrong]),answer:s[1]};
 }
 if(id==="quiz"){
  const q=QUIZ[deck[n%deck.length]];
  return{prompt:q[0],options:shuffle(q.slice(1)),answer:q[1]};
 }
 return{prompt:"Klik zodra het groen wordt!",answer:null};
}

Object.assign(FeesthalRoom.prototype,{
 async extraMessage(p,id,me,fail){
  const g=this.data.game,live=EXTRA_IDS.includes(g?.id);
  if(!this.extra)this.extra={deck:[],answer:null,answers:{},times:{},clicks:{},early:{}};
  if(p.type==="startGame"&&EXTRA_IDS.includes(p.gameId)){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   if(this.connectedIds().length<2){fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.extra={deck:shuffle(p.gameId==="spreuk"?SPREUK.map((_,i)=>i):p.gameId==="quiz"?QUIZ.map((_,i)=>i):[0]),answer:null,answers:{},times:{},clicks:{},early:{}};
   this.extraRound(p.gameId,0);
   return true;
  }
  if(p.type==="xAnswer"){
   if(!live||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const v=String(p.value??"").trim().slice(0,40);
   if(!v)return true;
   this.extra.answers[id]=v;this.extra.times[id]=Date.now();g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="xClick"){
   if(g?.id!=="reflex"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   if(g.goAt==null)g.early[id]=true;
   else this.extra.clicks[id]=Date.now()-g.goAt;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(!me.host)return false;
  if(p.type==="xReveal"){if(live&&!g.revealed)await this.revealCurrent();return true}
  if(p.type==="xNext"){
   if(live&&g.revealed){if(this.goalDone()||g.round+1>=this.roundsFor(g.id))this.makePodium();else this.extraRound(g.id,g.round+1)}
   return true;
  }
  return false;
 },
 extraRound(id,n){
  const cfg=EXTRA[id],r=xMake(id,n,this.extra.deck||[]);
  const startedAt=Date.now();
  this.extra={...this.extra,answer:r.answer,answers:{},times:{},clicks:{},early:{}};
  const end=id==="reflex"?startedAt+2000+Math.random()*4000:startedAt+this.timer(id)*1000;
  this.data.game={id,phase:"playing",round:n,total:this.roundsFor(id),prompt:r.prompt,options:r.options||null,word:r.word||null,ink:r.ink||null,goAt:null,participants:this.connectedIds(),guesses:{},early:{},results:{},revealed:false,startedAt,endsAt:end};
 },
 extraReveal(){
  const g=this.data.game;
  // Reflex: eerst de wachttijd, daarna het groene signaal met een klikvenster.
  // Heeft iedereen al te vroeg geklikt, dan is er niets meer te wachten.
  if(g.id==="reflex"&&g.goAt==null){
   // Alleen verbonden spelers tellen: klikte iedereen die er nog
   // is te vroeg (de rest is offline), dan is de ronde voorbij
   // in plaats van een leeg groen signaal waar niemand op kan klikken.
   const live=g.participants.filter(pid=>this.data.players[pid]?.connected);
   if(!(live.length&&live.every(pid=>g.early[pid]))){g.goAt=Date.now();g.endsAt=g.goAt+6000;return}
  }
  g.revealed=true;
  const personal={};g.results={};
  if(g.id==="reflex"){
   const order=Object.keys(this.extra.clicks).sort((a,b)=>this.extra.clicks[a]-this.extra.clicks[b]);
   for(const pid of g.participants){
    const r=order.indexOf(pid),pts=r<0?0:([1000,800,600,400,200,100][r]??100);
    personal[pid]=pts;
    g.results[pid]={ms:this.extra.clicks[pid]??null,early:!!g.early[pid],points:pts};
   }
  }else{
   const ans=this.extra.answer;
   for(const pid of g.participants){
    const v=this.extra.answers[pid],ok=v!=null&&ans!=null&&norm(v)===norm(ans);
    const duur=Math.max(1,g.endsAt-g.startedAt);
    const pts=ok?Math.max(100,Math.min(1000,Math.round(1000*(1-(this.extra.times[pid]-g.startedAt)/duur)))):0;
    personal[pid]=pts;
    g.results[pid]={value:v??null,correct:ok,points:pts};
   }
   g.answer=ans??null;
  }
  this.award(g,personal,this.data.settings.games[g.id]);
 }
});

// ---------- Browserkant: wordt geladen via /extras.js ----------
function extrasClient(){
 const GAMES=[
  {id:"rekenen",name:"Snelrekenen",icon:"➗",desc:"Reken zo snel mogelijk uit. Hoe sneller goed, hoe meer punten.",tag:"Speelbaar · 8 rondes"},
  {id:"stroop",name:"Kleurenkwis",icon:"🎨",desc:"Welke kleur heeft de tekst? Let op de kleur, niet op het woord.",tag:"Speelbaar · 8 rondes"},
  {id:"spreuk",name:"Spreekwoorden",icon:"📜",desc:"Maak het Nederlandse spreekwoord af voordat de tijd op is.",tag:"Speelbaar · 8 rondes"},
  {id:"quiz",name:"Weetjes-quiz",icon:"🧠",desc:"Vier antwoorden, één goed. Wie snel is, scoort meer.",tag:"Speelbaar · 8 rondes"},
  {id:"reflex",name:"Wachten op groen",icon:"🚦",desc:"Wacht op het groene signaal en klik meteen. Te vroeg? Dan ben je uit.",tag:"Speelbaar · 5 rondes"}
 ];
 const COLORS={rood:"#ff5a5f",blauw:"#4da3ff",groen:"#5fd39a",geel:"#f5d04a"};
 const info=id=>GAMES.find(x=>x.id===id);
 let X=null;

 GAMES.forEach(x=>{
  const t=document.createElement("div");
  t.className="game-tile";
  t.innerHTML=`<div class="game-art">${x.icon}</div><div><h3>${x.name}</h3><p>${x.desc}</p><span class="eyebrow">${x.tag}</span></div><button id="start_${x.id}" class="hidden">Start</button>`;
  $("gameNotice").before(t);
  $("start_"+x.id).onclick=()=>send("startGame",{gameId:x.id});
  $("adminGame").add(new Option(x.name,x.id));
 });

 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  if(!d.game)stopX();
  const me=(d.players||[]).find(p=>p.id===playerId);
  GAMES.forEach(x=>$("start_"+x.id)?.classList.toggle("hidden",!(me&&me.host)));
 };
 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&info(g.id))showX(g);
  else{stopX();baseGame(g)}
 };

 function stopX(){if(!X)return;clearInterval(X.clock);X=null}

 function tick(){
  const el=$("xClock");if(!el||!X)return;
  const g=X.g;
  if(g.revealed||(g.id==="reflex"&&!g.goAt)){el.textContent="";return}
  el.textContent="Nog "+Math.max(0,Math.ceil((g.endsAt-Date.now())/1000))+" s";
 }

 function showX(g){
  const me=state?.players?.find(p=>p.id===playerId);
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter")?.classList.remove("hidden");if($("codeFooter"))$("codeFooter").textContent=room;
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(i=>$(i).classList.add("hidden"));
  document.querySelector(".tabs").classList.add("hidden");
  const key=g.id+":"+g.startedAt;
  if(!X||X.key!==key){
   stopX();
   X={key,g,pick:null,sig:"",clock:setInterval(tick,250)};
   $("gameContent").innerHTML='<div id="xBox"></div>';
  }
  X.g=g;
  // Alleen de box opnieuw opbouwen als er echt iets verandert, zodat getypte tekst blijft staan.
  const sig=[g.startedAt,g.revealed,g.goAt,X.pick,!!g.early?.[playerId]].join("|");
  if(sig!==X.sig){X.sig=sig;$("xBox").innerHTML=html(g,me);bind(g,!!me?.host)}
  tick();
 }

 function results(g){
  return Object.entries(g.results||{}).sort((a,b)=>b[1].points-a[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   const detail=g.id==="reflex"?(r.early?"Te vroeg":r.ms==null?"Geen klik":r.ms+" ms"):(r.value==null?"Geen antwoord":(r.correct?"✓ ":"✗ ")+escapeHtml(r.value));
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${detail}</span><span class="score">${r.points} ${escapeHtml(pointUnit())}</span></div>`;
  }).join("")||'<p class="hint">Geen antwoorden.</p>';
 }

 function html(g,me){
  const I=info(g.id),host=!!me?.host,early=!!g.early?.[playerId],mine=X.pick;
  let body="";
  if(g.id==="reflex"){
   if(g.revealed)body="";
   else if(early)body='<div class="game-stage"><h2>Te vroeg!</h2><p class="hint">Wacht op de volgende ronde.</p></div>';
   else if(!g.goAt)body='<button id="xWait" style="width:100%;min-height:200px;background:linear-gradient(145deg,#8c2432,#6b1d26);color:#fff;border-radius:20px"><span style="font-size:26px;font-weight:900">Wacht op groen…</span><br><span class="hint">Niet klikken, dan ben je uit.</span></button>';
   else body=`<button id="xGo" ${mine?"disabled":""} style="width:100%;min-height:200px;font-size:30px;background:linear-gradient(145deg,#2fbf71,#17794a);color:#fff">${mine?"✓ Geklikt":"KLIK!"}</button>`;
  }else if(g.id==="rekenen"){
   body=`<h2 style="font-size:36px;margin:18px 0">${escapeHtml(g.prompt)}</h2>`
    +(g.revealed?"":mine?`<p class="hint">✓ Verstuurd: ${escapeHtml(mine)}</p>`:`<form id="xForm" class="chatrow"><input id="xInput" inputmode="numeric" placeholder="Jouw antwoord…" autocomplete="off"><button type="submit">Stuur</button></form>`);
  }else{
   body=(g.id==="stroop"?`<div style="font-size:52px;font-weight:900;color:${COLORS[g.ink]};margin:14px 0">${escapeHtml(g.word)}</div>`:"")
    +`<h2 style="margin:8px 0 14px">${escapeHtml(g.prompt)}</h2><div class="geo-choices">`
    +(g.options||[]).map(o=>{
      const cls=g.revealed?(o===g.answer?"correct":mine===o?"incorrect":""):(mine===o?"picked":"");
      return `<button class="choice geo-choice ${cls}" data-v="${escapeHtml(o)}" ${g.revealed||mine?"disabled":""}>${escapeHtml(o)}</button>`;
    }).join("")+"</div>";
  }
  const reveal=g.revealed?`<p class="eyebrow" style="margin-top:12px">${g.id==="reflex"?"Uitslag":"Het juiste antwoord: "+escapeHtml(String(g.answer??"—"))}</p><div class="players">${results(g)}</div>`:"";
  const btns=host
   ?(g.revealed?`<button id="xNext">${g.round+1>=g.total?"Afronden":"Volgende ronde"}</button><button id="xEnd" class="secondary">Spel beëindigen</button>`:`<button id="xReveal" class="secondary">Onthul nu</button>`)
   :(g.revealed?"":'<p class="hint">Wachten op de partyleader…</p>');
  return `<div class="eyebrow">${escapeHtml(I.name)} · Ronde ${g.round+1} / ${g.total}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
   ${body}<p id="xClock" class="eyebrow"></p>${reveal}<div class="actions" style="margin-top:10px">${btns}</div>`;
 }

 function bind(g,host){
  document.querySelectorAll("#xBox [data-v]").forEach(b=>b.onclick=()=>{X.pick=b.dataset.v;send("xAnswer",{value:b.dataset.v})});
  const f=$("xForm");
  if(f)f.onsubmit=e=>{e.preventDefault();const v=$("xInput").value.trim();if(!v)return;X.pick=v;send("xAnswer",{value:v})};
  $("xGo")?.addEventListener("click",()=>{X.pick="go";send("xClick",{})});
  $("xWait")?.addEventListener("click",()=>{X.pick="early";send("xClick",{})});
  $("xReveal")?.addEventListener("click",()=>send("xReveal"));
  $("xNext")?.addEventListener("click",()=>send("xNext"));
  $("xEnd")?.addEventListener("click",()=>send("endGame"));
 }
}
const EXTRA_JS="("+extrasClient.toString()+")();";
