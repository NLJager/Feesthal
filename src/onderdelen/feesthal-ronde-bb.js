// ============================================================
// RONDE BB — landfase voor beginners + DO-zuinig (script bx).
// Onderzoek GeoGuessr/WorldGuessr (Country Guesser als
// instap, continent->land->pin), Jackbox/skribbl (leren
// tijdens spelen) en Cloudflare DO-limieten (rows written
// is de bottleneck: elke setAlarm/save telt, reset 01:00 NL).
// - Landfase opt-in per speler: 4 grote landknoppen,
//   plausibele afleiders uit dezelfde pool/werelddeel,
//   privé, 1 poging per ronde. Openen kapt punten op 85%
//   (zoals een hint), goed land = +50 bonus bij onthulling.
//   Fout vertelt alleen dat dat land het niet is.
// - Hint-stap-token: client stuurt verwachte stap mee,
//   dubbeltik/stale klik koopt nooit twee stappen.
// - DO-zuinig: syncAlarm slaat identieke setAlarm/
//   deleteAlarm over (cache per kamer), save slaat
//   ongewijzigde state over (hash-guard).
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================
const BB_LAND_BONUS=50,BB_LAND_CAP=85;
function bbLandOpties(room,a){
 const juist=panoLand(a);
 if(!juist)return null;
 const deel=panoWerelddeel(a);
 const kandidaten=new Set();
 for(const x of PANO_PLEKKEN){
  const land=panoLand(x);
  if(!land||land===juist)continue;
  if(room.data.game?.modus==="europa"||panoWerelddeel(x)===deel)
   kandidaten.add(land);
 }
 let afleiders=shuffle([...kandidaten]).slice(0,3);
 if(afleiders.length<3){
  const extra=["Duitsland","België","Frankrijk","Spanje",
   "Italië","Polen","Zweden","Portugal"]
   .filter(l=>l!==juist&&!afleiders.includes(l));
  afleiders=[...afleiders,...shuffle(extra)].slice(0,3);
 }
 return shuffle([juist,...afleiders]);
}
function bbLadder(room,id,round){
 room.pano.hintLadder=room.pano.hintLadder||{};
 let ladder=room.pano.hintLadder[id];
 if(!ladder||ladder.round!==round)
  ladder=room.pano.hintLadder[id]=
   {round,stap:0,maxPct:100,teksten:[]};
 return ladder;
}

const bbBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 if(!p||!me)return bbBaseHandle.call(this,ws,raw);
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify(
  {type:"error",message:m}))}catch{}};

 // Hint-token: alleen de stap kopen die de speler zag.
 if(p.type==="panoHint"&&g?.id==="pano"){
  const ladder=this.pano?.hintLadder?.[id];
  const huidige=ladder&&ladder.round===g.round?ladder.stap:0;
  if(Number.isFinite(p.stap)&&p.stap!==huidige)return;
  return bbBaseHandle.call(this,ws,raw);
 }

 if(p.type==="panoLandFase"){
  if(g?.id!=="pano"||g.phase!=="playing"||g.revealed
   ||!g.participants.includes(id)||g.guesses[id])return;
  if(g.modus==="nl"){fail("In Nederland-modus is het land al bekend.");return}
  const a=this.pano?.answer;if(!a)return;
  const ladder=bbLadder(this,id,g.round);
  if(ladder.teksten.some(t=>t.includes("Het land is"))){
   fail("Je hebt het land al als hint.");return}
  this.pano.landFase=this.pano.landFase||{};
  let lf=this.pano.landFase[id];
  if(!lf||lf.round!==g.round){
   const opties=bbLandOpties(this,a);
   if(!opties)return;
   lf=this.pano.landFase[id]={round:g.round,opties,
    gekozen:null,juist:null};
   // Openen is een hint: puntenkap 85%, stap schuift niet.
   ladder.maxPct=Math.min(ladder.maxPct,BB_LAND_CAP);
  }
  if(p.keuze&&!lf.gekozen&&lf.opties.includes(p.keuze)){
   lf.gekozen=p.keuze;
   lf.juist=p.keuze===panoLand(a);
  }
  return this.commit();
 }
 return bbBaseHandle.call(this,ws,raw);
};

// Landbonus bij onthulling, bovenop de pinpunten.
const bbBaseRevealPano=FeesthalRoom.prototype.revealPano;
if(typeof bbBaseRevealPano==="function"){
 FeesthalRoom.prototype.revealPano=function(){
  bbBaseRevealPano.call(this);
  const g=this.data.game;
  if(!g||g.id!=="pano")return;
  for(const pid of g.participants||[]){
   const lf=this.pano?.landFase?.[pid];
   if(lf&&lf.round===g.round&&lf.gekozen){
    const r=g.results?.[pid];
    if(r){r.landGekozen=lf.gekozen;r.landJuist=!!lf.juist;
     if(lf.juist){r.landBonus=BB_LAND_BONUS;
      r.points=(r.points||0)+BB_LAND_BONUS;
      this.addScore(pid,BB_LAND_BONUS);}}
   }
  }
 };
}

// State: landfase alleen voor de speler zelf; hintVolgende
// krijgt het stapnummer als token voor de client.
const bbBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=bbBaseState.call(this,viewerId);
 const g=m?.game;
 if(g?.id==="pano"){
  const ladder=this.pano?.hintLadder?.[viewerId];
  if(g.hintVolgende)
   g.hintVolgende.stapNr=
    ladder&&ladder.round===g.round?ladder.stap:0;
  const lf=this.pano?.landFase?.[viewerId];
  g.mijnLandFase=lf&&lf.round===g.round&&!g.revealed
   ?{opties:[...lf.opties],gekozen:lf.gekozen,
     juist:lf.juist}:null;
  g.landFaseMag=!!(g.participants?.includes(viewerId)
   &&!g.revealed&&!g.guesses?.[viewerId]&&g.modus!=="nl"
   &&!(g.mijnHintTeksten||[])
     .some(t=>t.includes("Het land is")));
 }
 return m;
};

// ---------- DO-zuinig: alarm- en save-dedupe ----------
// Elke setAlarm/deleteAlarm/save = 1 row written op de
// gratis tier. Identieke herhalingen overslaan scheelt
// per commit al snel de helft van het verbruik.
FeesthalRoom.prototype.syncAlarm=async function(){
 const momenten=typeof acAlarmMomenten==="function"
  ?acAlarmMomenten(this):[];
 if(!momenten.length){
  if(this.__bbAlarm===null)return;
  this.__bbAlarm=null;
  try{await this.ctx.storage.deleteAlarm()}catch(e){}
  return;
 }
 const eerst=Math.max(Math.min(...momenten),Date.now()+100);
 if(this.__bbAlarm===eerst&&eerst>Date.now()+1000)return;
 this.__bbAlarm=eerst;
 try{await this.ctx.storage.setAlarm(eerst)}catch(e){}
};
const bbBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 let sleutel=null;
 try{sleutel=JSON.stringify(this.data)}catch(e){}
 if(sleutel&&sleutel===this.__bbSaveSleutel)return;
 this.__bbSaveSleutel=sleutel;
 return bbBaseSave.call(this);
};

// ---------- Browserkant: /ronde-bb.js ----------
function rondeBbClient(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??"").replace(/[&<>"]/g,
  c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 let laatsteJuistSleutel=null;

 const landFaseHtml=g=>{
  const lf=g.mijnLandFase;
  if(!lf){
   if(!g.landFaseMag)return "";
   return '<button id="bbLandOpen" class="secondary" '
    +'style="width:100%;margin-top:8px;min-height:52px;'
    +'font-size:17px;font-weight:800">🌍 Landfase: welk '
    +'land is dit? (beginner, max '+85+'% + bonus)</button>';
  }
  const knoppen=lf.opties.map(land=>{
   const gekozen=lf.gekozen===land;
   const kleur=gekozen?(lf.juist?"#1d7a3a":"#a12622"):"";
   return '<button data-bb-land="'+esc(land)+'" '
    +(lf.gekozen?"disabled ":"")
    +'style="min-height:56px;font-size:18px;font-weight:800;'
    +'border-radius:14px;'+(kleur
      ?"background:"+kleur+";color:#fff":"")+'">'
    +esc(land)+(gekozen?(lf.juist?" ✅":" ❌"):"")
    +"</button>";
  }).join("");
  const kop=lf.gekozen
   ?(lf.juist?"✅ Land goed! +50 bonus, zet nu je pin."
     :"❌ Niet "+esc(lf.gekozen)+". Kijk nog eens naar "
      +"borden en taal, zet dan je pin.")
   :"🌍 Welk land is dit? Eén poging, goed = +50 bonus.";
  return '<div id="bbLandFase" style="margin-top:8px">'
   +'<div style="font-weight:800;text-align:center;'
   +'margin-bottom:6px">'+kop+'</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;'
   +'gap:8px">'+knoppen+"</div></div>";
 };

 const kijkroutine=()=>{
  try{
   if(localStorage.getItem("fhKijkroutineWeg"))return "";
  }catch(e){}
  return '<div id="bbKijk" style="margin-top:8px;padding:8px;'
   +'border-radius:12px;background:rgba(0,0,0,.25);'
   +'text-align:center;font-weight:700">👀 Kijk eerst: '
   +'🚗 rijrichting · 🔤 taal op borden · 🏳️ kenteken · '
   +'🌳 landschap <button id="bbKijkWeg" aria-label="'
   +'Kijkroutine verbergen" style="margin-left:6px">✕'
   +"</button></div>";
 };

 const werkBij=()=>{
  try{
   const g=(typeof state!=="undefined")?state?.game:null;
   const doel=$("gameContent");
   // Hintknop: token meesturen + direct uitschakelen.
   const hint=$("panoHint");
   if(hint&&g?.hintVolgende&&!hint.dataset.bb){
    hint.dataset.bb="1";
    hint.onclick=()=>{
     hint.disabled=true;
     try{send("panoHint",{stap:g.hintVolgende.stapNr||0})}
     catch(e){}
    };
   }
   if(!g||g.id!=="pano"||!doel)return;
   const sleutel=g.round+"-"+(g.mijnLandFase
     ?(g.mijnLandFase.gekozen||"open"):"dicht")
    +"-"+(g.landFaseMag?"mag":"magniet")
    +"-"+(g.guesses?.[typeof playerId!=="undefined"
      ?playerId:""]?"pin":"geenpin");
   if($("bbBlok")?.dataset.sleutel===sleutel)return;
   $("bbBlok")?.remove();
   if(g.revealed||g.guesses?.[typeof playerId!=="undefined"
     ?playerId:""])return;
   const blok=document.createElement("div");
   blok.id="bbBlok";blok.dataset.sleutel=sleutel;
   blok.innerHTML=landFaseHtml(g)+kijkroutine();
   if(!blok.innerHTML)return;
   doel.appendChild(blok);
   $("bbLandOpen")?.addEventListener("click",e=>{
    e.currentTarget.disabled=true;
    try{send("panoLandFase",{})}catch(err){}
   });
   blok.querySelectorAll("[data-bb-land]").forEach(b=>
    b.addEventListener("click",()=>{
     blok.querySelectorAll("[data-bb-land]")
      .forEach(x=>x.disabled=true);
     try{send("panoLandFase",{keuze:b.dataset.bbLand})}
     catch(err){}
    }));
   $("bbKijkWeg")?.addEventListener("click",()=>{
    try{localStorage.setItem("fhKijkroutineWeg","1")}
    catch(e){}
    $("bbKijk")?.remove();
   });
   // Land-streak lokaal bijhouden (geen serververkeer).
   const lf=g.mijnLandFase;
   if(lf?.gekozen){
    const k=g.round+"-"+lf.gekozen;
    if(laatsteJuistSleutel!==k){
     laatsteJuistSleutel=k;
     try{
      let streak=Number(localStorage
       .getItem("fhLandStreak")||0);
      streak=lf.juist?streak+1:0;
      localStorage.setItem("fhLandStreak",String(streak));
      if(lf.juist&&streak>=3)
       window.__fhToast?.("🌍 Land-streak",
        streak+" landen op rij goed! Henk is onder de indruk.",
        {duur:4000});
     }catch(e){}
    }
   }
  }catch(e){}
 };
 werkBij();setInterval(()=>{if(!document.hidden)werkBij()},800);
}
const RONDE_BB_JS="("+rondeBbClient.toString()+")();";
