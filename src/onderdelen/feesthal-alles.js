// ============================================================
// FEESTHAL alles: moeilijkheid, badges, alltime-klassement, geluid, meer vragen
// 1. Plak dit blok NA feesthal-meer.js en vóór `export default{`.
// 2. Voeg aan de HTML-injectie toe: <script src="/alles.js"></script> (na /meer.js).
// 3. Voeg in `export default` twee routes toe:
//    if(u.pathname==="/alles.js")return new Response(ALLES_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
//    if(u.pathname==="/api/lb")return env.ROOMS.get(env.ROOMS.idFromName("GLOBAL")).fetch("https://room/lb-get");
// ============================================================

// ---------- Meer vragen (toegevoegd aan de bestaande banken) ----------
QUIZ.push(
["Hoe heet de hoofdstad van Japan?","Tokio","Osaka","Kyoto","Nagoya"],
["Hoeveel procent van de lucht bestaat ongeveer uit zuurstof?","21 procent","78 procent","50 procent","10 procent"],
["Welke planeet staat het dichtst bij de zon?","Mercurius","Venus","Mars","Aarde"],
["Wie schilderde De Nachtwacht?","Rembrandt","Vermeer","Van Gogh","Frans Hals"],
["Hoeveel zijden heeft een achthoek?","8","6","7","10"],
["Welke kleuren heeft de Nederlandse vlag van boven naar beneden?","Rood, wit, blauw","Blauw, wit, rood","Rood, geel, blauw","Oranje, wit, blauw"],
["Welk getokkeld instrument heeft zes snaren?","Gitaar","Viool","Cello","Harp"],
["Wat is de grootste ster in ons zonnestelsel?","De zon","Sirius","Betelgeuze","De maan"],
["Wie schreef de roman 'Max Havelaar'?","Multatuli","Vondel","Gorter","Hooft"],
["In welk jaar werd het Koninkrijk der Nederlanden gesticht?","1815","1848","1900","1945"],
["Welk land won het WK voetbal in 2010?","Spanje","Nederland","Duitsland","Brazilië"],
["Welk is het hoogste gebergte van Europa?","De Alpen","De Pyreneeën","De Karpaten","De Apennijnen"],
["Welk dier met een zwart-witte vacht eet vooral bamboe?","De reuzenpanda","De koala","De luiaard","De wasbeer"],
["Hoeveel is 12 × 12?","144","124","132","121"],
["Welke vitamine maakt je lichaam aan door zonlicht?","Vitamine D","Vitamine C","Vitamine A","Vitamine B12"],
["Welk orgaan pompt het bloed door het lichaam?","Het hart","De lever","De longen","De nieren"],
["Hoeveel kleuren heeft een klassieke regenboog?","7","6","5","8"]
);
SPREUK.push(
["Oost west,","thuis best"],
["Een goed begin is het halve","werk"],
["Lege vaten klinken het","hardst"],
["Ieder voor zich en God voor","ons allen"],
["Wie zoekt,","die vindt"],
["Men moet het ijzer smeden","terwijl het heet is"],
["Ochtendstond","heeft goud in de mond"],
["Vele handen maken","licht werk"]
);

// ---------- Moeilijkheid ----------
let MEER_DIFF="normaal";
const DIFF_FACTOR={makkelijk:1.4,normaal:1,moeilijk:0.7};
FeesthalRoom.prototype.meerFactor=function(){return DIFF_FACTOR[this.data.difficulty]||1};

// Alle speltijden (ook geo, draw, estimate en Hoger of Lager) via deze wrapper
const allesBaseTimer=FeesthalRoom.prototype.timer;
FeesthalRoom.prototype.timer=function(id){return Math.max(5,Math.round(allesBaseTimer.call(this,id)*this.meerFactor()))};

// Rekenopgaven per moeilijkheid
function meerRekenen(n,diff){
 const easy=diff==="makkelijk",hard=diff==="moeilijk"||(diff!=="makkelijk"&&n>=4);
 const op=["+","−","×"][xrnd(0,2)];
 const hi=easy?30:hard?199:99,mul=easy?10:hard?19:12;
 let a,b,r;
 if(op==="+"){a=xrnd(easy?5:10,hi);b=xrnd(easy?5:10,hi);r=a+b}
 else if(op==="−"){a=xrnd(easy?10:20,hard?300:99);b=xrnd(1,a);r=a-b}
 else{a=xrnd(2,mul);b=xrnd(2,mul);r=a*b}
 return{prompt:`${a} ${op} ${b} = ?`,answer:String(r)};
}

// Extra-spellen: rekenopgaven en tijd per moeilijkheid
const allesBaseExtra=FeesthalRoom.prototype.extraRound;
FeesthalRoom.prototype.extraRound=function(id,n){
 MEER_DIFF=this.data.difficulty||"normaal";
 allesBaseExtra.call(this,id,n);
 const g=this.data.game;
 if(!g||g.id!==id)return;
 if(id==="rekenen"){const r=meerRekenen(n,MEER_DIFF);this.extra.answer=r.answer;g.prompt=r.prompt}
 // Geen extra tijdscaling hier: extraRound gebruikt this.timer(id) en die
 // wrapper past de moeilijkheidsfactor al toe. Dubbel schalen maakte
 // makkelijk 1,96x en moeilijk 0,49x zo lang.
};

// Moeilijkheid meesturen in de status, zodat de admin-keuze klopt
const allesBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=allesBaseState.call(this,viewerId);
 m.difficulty=this.data.difficulty||"normaal";
 return m;
};

// ---------- Badges: rondewinnaar en langste combo ----------
const allesBaseRC=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return allesBaseRC.call(this);
 const before={};
 for(const pid of Object.keys(this.data.players))before[pid]=this.data.players[pid].score||0;
 await allesBaseRC.call(this);
 if(!g.revealed)return;
 let best=0,ids=[];
 for(const pid of Object.keys(this.data.players)){
  const p=this.data.players[pid],gain=(p.score||0)-before[pid];
  if(gain>best){best=gain;ids=[pid]}
  else if(gain>0&&gain===best)ids.push(pid);
  const n=this.meerStreak?.[pid]||0;
  if(n>(p.maxCombo||0))p.maxCombo=n;
 }
 for(const pid of ids)this.data.players[pid].wins=(this.data.players[pid].wins||0)+1;
};

// ---------- Alltime-klassement: aparte opslag, bijgewerkt bij elk podium ----------
const allesBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 allesBasePodium.call(this);
 const rows=[];
 for(const p of Object.values(this.data.players)){
  const delta=(p.score||0)-(p.credited||0);
  if(delta>0)rows.push({id:p.id,name:p.name,pts:delta});
  p.credited=p.score||0;
 }
 if(rows.length&&this.env?.ROOMS){
  this.ctx.waitUntil(this.env.ROOMS.get(this.env.ROOMS.idFromName("GLOBAL"))
   .fetch("https://room/lb-add",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({rows})}).catch(()=>{}));
 }
};

// Routes op het GLOBAL-object: /lb-add (schrijven) en /lb-get (top 15)
const allesBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 const u=new URL(req.url);
 if(u.pathname==="/lb-add"&&req.method==="POST"){
  const body=await req.json().catch(()=>({}));
  const rows=Array.isArray(body.rows)?body.rows:[];
  await this.ctx.blockConcurrencyWhile(async()=>{
   const lb=(await this.ctx.storage.get("lb"))||{};
   for(const r of rows){
    if(!r||!r.id)continue;
    const e=lb[r.id]||{name:"",pts:0};
    lb[r.id]={name:String(r.name||e.name).slice(0,18),pts:e.pts+Math.max(0,Number(r.pts)||0)};
   }
   await this.ctx.storage.put("lb",lb);
  });
  return json({ok:true});
 }
 if(u.pathname==="/lb-get"){
  const lb=(await this.ctx.storage.get("lb"))||{};
  return json({top:Object.values(lb).sort((a,b)=>b.pts-a.pts).slice(0,15)});
 }
 return allesBaseFetch.call(this,req);
};

// ---------- Berichten: moeilijkheid instellen (alleen host) ----------
const allesBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p&&p.type==="difficulty"){
  await this.ready;
  const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
  if(me?.host&&["makkelijk","normaal","moeilijk"].includes(p.value)){
   this.data.difficulty=p.value;
   await this.save();
   this.broadcast();
  }
  return;
 }
 return allesBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: wordt geladen via /alles.js ----------
function allesClient(){
 const st=document.createElement("style");
 st.textContent="#cbSnd{all:unset;cursor:pointer;font-size:16px;padding:0 4px}";
 document.head.appendChild(st);

 // Geluid met Web Audio: geen bestanden nodig
 let AC=null,muted=localStorage.getItem("feesthal-mute")==="1";
 const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
 document.addEventListener("pointerdown",()=>{const c=ac();if(c&&c.state!=="running")c.resume()});
 function beep(f,dur,delay,vol,type){
  const c=ac();if(!c||localStorage.getItem("feesthal-mute")==="1")return; // mute vers lezen: ook uitzetten via Uiterlijk/presets dempt direct
  const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;
  o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(c.destination);
  o.start(t);o.stop(t+dur+0.02);
 }
 const SFX={
  round:()=>{beep(660,.1,0,.06,"sine");beep(880,.14,.12,.06,"sine")},
  reveal:()=>{beep(520,.12,0,.06,"triangle");beep(390,.18,.12,.06,"triangle")},
  good:()=>{beep(784,.1,0,.06,"sine");beep(988,.16,.1,.06,"sine")},
  combo:()=>{[523,659,784,1047].forEach((f,i)=>beep(f,.12,i*.09,.07,"triangle"))},
  podium:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>beep(f,.16,i*.13,.07,"triangle"))}
 };

 // Geluidsknop in de codebalk
 const cb=$("codeBar");
 if(cb){
  const b=document.createElement("button");
  b.id="cbSnd";b.type="button";b.textContent=muted?"🔇":"🔊";
  b.onclick=()=>{muted=!muted;localStorage.setItem("feesthal-mute",muted?"1":"0");b.textContent=muted?"🔇":"🔊"};
  cb.append(b);
 }

 // Moeilijkheid in de admin
 const card=document.querySelector("#panel-admin .card");
 if(card){
  const sec=document.createElement("div");
  sec.className="setting-section";
  sec.innerHTML='<h3>🧭 Moeilijkheid</h3><p class="note">Geldt voor alle spellen met tijd of rekenwerk.</p><select id="diffSel"><option value="makkelijk">Makkelijk: meer tijd</option><option value="normaal">Normaal</option><option value="moeilijk">Moeilijk: minder tijd, zwaarder rekenen</option></select>';
  card.append(sec);
  $("diffSel").onchange=()=>send("difficulty",{value:$("diffSel").value});
 }

 // Alltime-klassement in de lobby
 const lb=document.createElement("div");
 lb.className="card";
 lb.innerHTML='<div class="topbar"><h2>Alltime klassement</h2><span class="eyebrow">Alle avonden</span></div><div id="lbList" class="players"><p class="hint">Laden…</p></div>';
 $("panel-home").append(lb);
 let lbLaatst=0;
 function refreshLB(){
  // Zuinig pollen: alleen zichtbaar in de lobby, niet op het
  // startscherm, niet tijdens een spel, niet in achtergrond.
  // Max 1x per minuut (visibilitychange vuurt vaak).
  if(Date.now()-lbLaatst<60000)return;
  if(document.hidden)return;
  if(!document.body.hasAttribute?.("data-inroom"))return;
  if(document.body.hasAttribute?.("data-ingame"))return;
  if($("panel-home")?.classList.contains("hidden"))return;
  lbLaatst=Date.now();
  fetch("/api/lb").then(r=>r.json()).then(d=>{
   const lijst=$("lbList");if(!lijst)return;
   lijst.innerHTML=(d.top||[]).map((x,i)=>`<div class="player"><b>${i+1}</b><span class="player-name">${escapeHtml(x.name)}</span><span class="score">${x.pts} ${escapeHtml(pointUnit())}</span></div>`).join("")||'<p class="hint">Nog geen scores.</p>';
  }).catch(()=>{});
 }
 refreshLB();
 setInterval(refreshLB,900000) // 15 min: DO-requests zijn beperkt op gratis tier;
 document.addEventListener?.("visibilitychange",()=>{if(!document.hidden)refreshLB()});

 // Badges op het podium
 function addBadges(){
  const box=$("gameContent");
  if(!box)return;
  $("allesBadges")?.remove();
  const lines=[];
  for(const p of state?.players||[]){
   const b=[];
   if(p.wins)b.push(`🏆 ${p.wins}× rondewinnaar`);
   if((p.maxCombo||0)>=3)b.push(`🔥 combo ×${p.maxCombo}`);
   if(b.length)lines.push(`<div class="player"><span class="player-name">${escapeHtml(p.name)}</span><span class="player-meta">${b.join(" · ")}</span></div>`);
  }
  if(!lines.length)return;
  const d=document.createElement("div");
  d.id="allesBadges";
  d.innerHTML=`<div class="eyebrow" style="margin-top:8px">Badges</div><div class="players">${lines.join("")}</div>`;
  box.appendChild(d);
 }

 // Geluid bij rondes, onthullingen en het podium
 let lastRound="",lastRev=false,lastPodium=false;
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  const sel=$("diffSel");
  if(sel&&d.difficulty&&document.activeElement!==sel)sel.value=d.difficulty;
 };
 const baseGame=renderGame;
 renderGame=function(g){
  baseGame(g);
  if(!g)return;
  if(g.id==="podium"){
   addBadges();
   if(!lastPodium){lastPodium=true;SFX.podium();refreshLB()}
   return;
  }
  lastPodium=false;
  const rk=g.id+":"+g.startedAt+":"+g.round;
  if(rk!==lastRound){lastRound=rk;lastRev=false;SFX.round()}
  if(g.revealed&&!lastRev){lastRev=true;SFX.reveal()}
 };

 // Aankondigingen van de server: geluid bij combo's en dubbele punten
 const baseAdd=addMessage;
 addMessage=function(m){
  baseAdd(m);
  if(m.name==="Feesthal"&&Date.now()-(m.at||0)<6000){
   if(/combo/.test(m.text))SFX.combo();
   else if(/Dubbele/.test(m.text))SFX.good();
  }
 };
}
const ALLES_JS="("+allesClient.toString()+")();";
