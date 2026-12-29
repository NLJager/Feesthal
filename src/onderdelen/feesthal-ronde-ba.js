// ============================================================
// RONDE BA — eigen woorden echt in het spel (script bw).
// Onderzoek Drawful/skribbl/Jackbox + eigen audit:
// - Blind inleveren via serverpool per kamer, nooit via
//   chat (ronde AS lekte het woord aan de hele tafel).
//   State stuurt alleen tellingen + je EIGEN lijst, nooit
//   andermans woorden of indieners.
// - Indiener wordt WOORDBAAS als zijn woord valt: kent het
//   woord, speelt die ronde/partij niet mee voor punten,
//   krijgt bij onthulling de auteursbadge. Zo kan elk
//   woord aan een volle tafel echt vallen zonder voordeel
//   (geen cherry-pick als tekenaar, geen Mr White-burger
//   die het paar kent en stemmen stuurt).
// - Teken: eigen-ronde geforceerd woord, >=4 spelers,
//   cooldown 2 bankrondes, 40% kans, factor gecapt 1,25.
// - Mr White: >=5 deelnemers (baas eruit = >=4 over),
//   niet in partij 1, max 1 eigen paar per spel, 50% kans.
//   Chatfilter op woord+partner (bestond nog niet).
// - Host kan pool wissen; indiener kan eigen woord wissen.
//   Geen host-inzage vooraf (host speelt mee = voordeel).
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================
function baNorm(w){
 return String(w||"").trim().toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()
  .replace(/^(de|het|een) /,"");
}
function baSchoonWoord(tekst){
 const t=String(tekst||"").trim().replace(/\s+/g," ");
 if(t.length<2||t.length>30)return null;
 if(!/^[\p{L}][\p{L} '-]*$/u.test(t))return null;
 if(t.split(" ").length>3)return null;
 return t;
}
const BA_CATEGORIEEN=["Van de tafel","Eten & drinken","Dieren",
 "Café & feest","Ons dorp","Huis & tuin","Sport & spel",
 "Natuur & weer","Werk & school"];
function baPool(room){
 if(!Array.isArray(room.data.eigenWoorden))
  room.data.eigenWoorden=[];
 return room.data.eigenWoorden;
}
const BA_MAX_PER_SPELER=5,BA_MAX_POOL=60;

function baVoegToe(room,id,item){
 const soort=item?.soort==="white"?"white":"teken";
 const pool=baPool(room);
 const categorie=BA_CATEGORIEEN.includes(item?.categorie)
  ?item.categorie:"Van de tafel";
 const mijn=pool.filter(e=>e.soort===soort&&e.indiener===id
  &&!e.gebruikt).length;
 if(mijn>=BA_MAX_PER_SPELER)
  return "Je hebt al "+BA_MAX_PER_SPELER
   +" eigen woorden klaarstaan voor dit spel. Eerst spelen!";
 if(pool.filter(e=>!e.gebruikt).length>=BA_MAX_POOL)
  return "De eigen-woordenpool zit vol. Eerst spelen!";
 room.data.eigenTeller=(room.data.eigenTeller||0)+1;
 const basis={id:room.data.eigenTeller,soort,indiener:id,
  categorie,gebruikt:false,at:Date.now()};
 if(soort==="teken"){
  const woord=baSchoonWoord(item?.tekst);
  if(!woord)return "Eigen tekenwoord: 2-30 tekens, alleen letters en spaties.";
  const norm=baNorm(woord);
  if(pool.some(e=>e.soort==="teken"&&baNorm(e.tekst)===norm))
   return "Dat eigen woord staat al klaar aan tafel.";
  if(typeof DRAW_WORDS!=="undefined"
   &&DRAW_WORDS.some(w=>baNorm(w.word)===norm))
   return "Dat woord zit al in de gewone woordenbank.";
  pool.push({...basis,tekst:woord});
  return null;
 }
 const delen=String(item?.tekst||"").split(/[/|]/)
  .map(s=>baSchoonWoord(s)).filter(Boolean);
 if(delen.length!==2||delen.some(d=>d.length<3)
  ||baNorm(delen[0])===baNorm(delen[1])
  ||baNorm(delen[0]).includes(baNorm(delen[1]))
  ||baNorm(delen[1]).includes(baNorm(delen[0])))
  return "Mr White-paar als: oliebol / appelbol (twee duidelijk verschillende woorden).";
 const sleutel=[baNorm(delen[0]),baNorm(delen[1])].sort().join("|");
 if(pool.some(e=>e.soort==="white"&&e.sleutel===sleutel))
  return "Dat Mr White-paar staat al klaar aan tafel.";
 pool.push({...basis,tekst:delen.join(" / "),paar:delen,sleutel});
 return null;
}

const baBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 if(!p||!me)return baBaseHandle.call(this,ws,raw);
 const fail=m=>{try{ws.send(JSON.stringify(
  {type:"error",message:m}))}catch{}};
 const ack=m=>{try{ws.send(JSON.stringify(
  {type:"ack",action:"eigenWoord",status:"accepted",
   message:m}))}catch{}};
 const g=this.data?.game;

 // Woordbaas doet niet mee voor punten of stemmen.
 if(g?.id==="draw"&&g.eigenBaasId===id
  &&(p.type==="drawLike"||p.type==="drawSkipVote")){
  fail("🙈 Jij bent woordbaas deze ronde: kijk mee, de badge is van jou.");
  return;
 }
 // Mr White-chatfilter: woord of partner nooit in chat
 // (baas kent beide, burgers kennen het woord).
 if(p.type==="chat"&&g?.id==="mrwhite"&&g.mrFase!=="einde"
  &&this.mr?.woord){
  const tekst=baNorm(p.text);
  const geheim=[this.mr.woord,...(this.mr.paar||[])]
   .map(baNorm).filter(Boolean);
  const lekt=geheim.some(w=>new RegExp(
   "(^| )"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"( |$)").test(tekst));
  if(lekt){
   fail("🤫 Het woord blijft geheim tot de onthulling.");
   return;
  }
 }
 if(p.type==="eigenWoordenWis"){
  if(!me.host){fail("Alleen de partyleader kan de eigen-woordenpool wissen.");return}
  this.data.eigenWoorden=[];
  ack("Eigen-woordenpool gewist.");
  return this.commit();
 }
 if(p.type==="eigenWoordVerwijder"){
  const pool=baPool(this);
  const i=pool.findIndex(e=>e.id===p.id&&e.indiener===id
   &&!e.gebruikt);
  if(i<0){fail("Dat eigen woord staat niet (meer) klaar.");return}
  pool.splice(i,1);
  ack("Eigen woord verwijderd.");
  return this.commit();
 }
 if(p.type==="eigenWoord"||p.type==="eigenWoorden"){
  const items=p.type==="eigenWoorden"
   ?(Array.isArray(p.items)?p.items.slice(0,5):[])
   :[{soort:p.soort,tekst:p.tekst,categorie:p.categorie}];
  if(!items.length){fail("Niets om blind in te leveren.");return}
  let gelukt=0;const fouten=[];
  for(const item of items){
   const fout=baVoegToe(this,id,item);
   if(fout)fouten.push(fout);else gelukt++;
  }
  // Snoei gebruikte items: laatste 20 bewaren.
  const pool=baPool(this);
  const gebruikt=pool.filter(e=>e.gebruikt);
  if(gebruikt.length>20)
   this.data.eigenWoorden=pool.filter(e=>!e.gebruikt
    ||gebruikt.slice(-20).includes(e));
  if(gelukt)ack("🙈 Blind ingeleverd ("+gelukt+")! Valt jouw "
   +"woord, dan ben jij woordbaas: meekijken, geen punten, "
   +"wel de badge.");
  if(fouten.length)fail(fouten[0]);
  if(gelukt)return this.commit();
  return;
 }
 return baBaseHandle.call(this,ws,raw);
};

// State: tellingen voor iedereen, eigen lijst alleen voor
// de indiener zelf, auteursbadge pas na onthulling.
const baBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=baBaseState.call(this,viewerId);
 const pool=Array.isArray(this.data?.eigenWoorden)
  ?this.data.eigenWoorden.filter(e=>!e.gebruikt):[];
 m.eigenTelling={
  teken:pool.filter(e=>e.soort==="teken").length,
  white:pool.filter(e=>e.soort==="white").length};
 m.eigenMijn=pool.filter(e=>e.indiener===viewerId)
  .map(e=>({id:e.id,soort:e.soort,tekst:e.tekst}));
 const g=m.game;
 if(g?.eigenBaasId&&(g.revealed||g.mrFase==="einde"))
  g.eigenVan=this.data.players[g.eigenBaasId]?.name||"iemand";
 return m;
};

// Teken & Raad: eigen-ronde met woordbaas.
const baBaseStartDraw=FeesthalRoom.prototype.startDraw;
FeesthalRoom.prototype.startDraw=function(round,prev){
 baBaseStartDraw.call(this,round,prev);
 const g=this.data.game;
 if(!g||g.id!=="draw")return;
 this.data.eigenTekenTeller=(this.data.eigenTekenTeller||0)+1;
 const verbonden=this.connectedIds();
 if(verbonden.length<4)return;
 const laatste=this.data.eigenTekenLaatste||0;
 if(laatste&&this.data.eigenTekenTeller-laatste<3)return;
 const kandidaten=baPool(this).filter(e=>e.soort==="teken"
  &&!e.gebruikt&&verbonden.includes(e.indiener));
 if(!kandidaten.length)return;
 if(Math.random()>=0.4)return;
 const eigen=kandidaten[
  Math.floor(Math.random()*kandidaten.length)];
 eigen.gebruikt=true;
 this.data.eigenTekenLaatste=this.data.eigenTekenTeller;
 const baas=eigen.indiener;
 const deelnemers=g.participants||verbonden;
 if(g.drawerId===baas){
  const i=deelnemers.indexOf(baas);
  g.drawerId=deelnemers[(i+1)%deelnemers.length];
 }
 g.guessers=deelnemers.filter(x=>x!==g.drawerId&&x!==baas);
 g.eigenBaasId=baas;
 g.secretWord=eigen.tekst;
 g.category=eigen.categorie||"Van de tafel";
 const factor=typeof atMoeilijkheid==="function"
  ?Math.min(atMoeilijkheid(eigen.tekst).factor,1.25):1.25;
 g.moeilijkheid="eigen";g.puntenFactor=factor;
 g.keuze=[{word:eigen.tekst,category:g.category,
  label:"eigen",factor,eigen:true}];
 g.gekozen=true;
 g.usedWords=[...(g.usedWords||[]),eigen.tekst];
};

// Mr White: eigen paar met woordbaas buiten de partij.
if(typeof FeesthalRoom.prototype.mrWoord==="function"){
 const baBaseMrWoord=FeesthalRoom.prototype.mrWoord;
 FeesthalRoom.prototype.mrWoord=function(n){
  baBaseMrWoord.call(this,n);
  const g=this.data.game;
  if(!g||g.id!=="mrwhite"||!this.mr)return;
  if(n<1||this.mr.eigenGebruikt)return;
  const deelnemers=g.participants||[];
  const kandidaten=baPool(this).filter(e=>e.soort==="white"
   &&!e.gebruikt&&Array.isArray(e.paar)
   &&(deelnemers.length>=5&&deelnemers.includes(e.indiener)
    ||!deelnemers.includes(e.indiener)));
  if(!kandidaten.length)return;
  if(Math.random()>=0.5)return;
  const eigen=kandidaten[
   Math.floor(Math.random()*kandidaten.length)];
  eigen.gebruikt=true;
  this.mr.eigenGebruikt=true;
  this.mr.paar=[eigen.paar[0],eigen.paar[1],
   eigen.categorie||"Van de tafel"];
  this.mr.categorie=this.mr.paar[2];
  this.mr.woord=Math.random()<.5?eigen.paar[0]:eigen.paar[1];
  if(!deelnemers.includes(eigen.indiener))return;
  // Woordbaas eruit, rollen/volgorde opnieuw zonder baas.
  const baas=eigen.indiener;
  const ids=deelnemers.filter(x=>x!==baas);
  g.participants=ids;
  g.eigenBaasId=baas;
  delete g.levend[baas];
  const aantalWhite=ids.length>=9?2:1;
  const vorige=new Set(this.mr.vorigeWhites||[]);
  let poolIds=ids.filter(x=>!vorige.has(x));
  if(poolIds.length<aantalWhite+2)poolIds=[...ids];
  const whites=shuffle(poolIds).slice(0,aantalWhite);
  const rollen={};
  for(const x of ids)rollen[x]=whites.includes(x)
   ?"mrwhite":"burger";
  this.mr.rollen=rollen;
  this.mr.vorigeWhites=whites;
  const burgers=shuffle(ids.filter(x=>rollen[x]==="burger"));
  let volgorde=[];let pos=ids.indexOf(burgers[0]);
  for(let i=0;i<ids.length;i++)
   volgorde.push(ids[pos++%ids.length]);
  let guard=0;
  while(volgorde.slice(0,2).some(x=>rollen[x]==="mrwhite")
   &&guard++<20){
   const wi=volgorde.findIndex(x=>rollen[x]==="mrwhite");
   const bi=volgorde.findIndex(
    (x,i)=>i>wi&&rollen[x]==="burger");
   if(bi<0)break;
   [volgorde[wi],volgorde[bi]]=[volgorde[bi],volgorde[wi]];
  }
  g.volgorde=volgorde;g.beurt=0;
  g.aantalWhites=aantalWhite;
  g.maxStemmingen=ids.length>=9?3:2;
 };
}

// ---------- Browserkant: /ronde-ba.js ----------
function rondeBaClient(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??"").replace(/[&<>"']/g,
  c=>({"&":"&amp;","<":"&lt;",">":"&gt;",
   '"':"&quot;","'":"&#39;"}[c]));

 // Performance-audit BA: AR-dedupe sloeg nooit aan omdat
 // serverNow elke state uniek maakte. Signatuur zonder
 // serverNow; klokoffset (AZ) leest de socket zelf.
 try{
  const basis=(typeof renderState==="function")?renderState:null;
  if(basis&&!window.__baDedupe){
   window.__baDedupe=true;
   let vorige=null;
   renderState=function(d){
    let sig=null;
    try{
     sig=JSON.stringify({...d,serverNow:0});
     if(sig===vorige)return;
    }catch(e){sig=null}
    const uit=basis(d); // gooit de laag, dan niet dedupen:
    if(sig!==null)vorige=sig; // dezelfde state mag opnieuw
    return uit;
   };
  }
 }catch(e){}

 let aangehaakt=null;
 const haakAan=()=>{
  try{
   if(typeof socket==="undefined"||!socket
    ||socket===aangehaakt)return;
   aangehaakt=socket;
   socket.addEventListener("message",e=>{
    try{const d=JSON.parse(e.data);
     if(d&&d.type==="ack"&&d.action==="eigenWoord")
      window.__fhToast?.("Eigen woorden",d.message,{duur:4500});
    }catch(err){}
   });
  }catch(e){}
 };
 haakAan();setInterval(()=>{if(!document.hidden)haakAan()},1500);

 const tellingTekst=()=>{
  try{
   const t=state?.eigenTelling||{teken:0,white:0};
   const mijn=state?.eigenMijn||[];
   return "🙈 Blind klaar aan tafel: "+t.teken
    +" tekenwoord(en), "+t.white+" Mr White-paar(en)"
    +" · van jou: "+mijn.length
    +". Niemand ziet ze vooraf.";
  }catch(e){return ""}
 };
 const mijnLijst=()=>{
  try{
   const mijn=state?.eigenMijn||[];
   if(!mijn.length)return "";
   return "<div><b>Jouw ingeleverde woorden:</b></div>"
    +mijn.map(e=>'<div class="as-rij"><span>'
     +(e.soort==="white"?"🕵️ ":"✎ ")+esc(e.tekst)
     +'</span><button data-ba-weg="'+e.id
     +'" aria-label="Verwijder eigen woord">✕</button></div>')
     .join("");
  }catch(e){return ""}
 };

 const richtIn=()=>{
  const knop=$("asStuur");
  if(!knop||knop.dataset.ba)return;
  knop.dataset.ba="1";
  knop.textContent="🙈 Blind inleveren aan de tafel";
  const uitleg=document.createElement("div");
  uitleg.id="baUitleg";
  uitleg.textContent="Eigen woorden gaan blind de pool in. "
   +"Valt jouw woord, dan ben jij woordbaas: je kijkt mee, "
   +"geen punten die ronde, wel de auteursbadge.";
  knop.after(uitleg);
  const cat=document.createElement("select");
  cat.id="baCategorie";
  cat.setAttribute("aria-label","Categorie eigen woord");
  cat.innerHTML=["Van de tafel","Eten & drinken","Dieren",
   "Café & feest","Ons dorp","Huis & tuin","Sport & spel",
   "Natuur & weer","Werk & school"]
   .map(c=>'<option value="'+esc(c)+'">'+esc(c)+"</option>")
   .join("");
  uitleg.after(cat);
  const telling=document.createElement("div");
  telling.id="baTelling";
  cat.after(telling);
  const mijn=document.createElement("div");
  mijn.id="baMijn";
  mijn.addEventListener("click",e=>{
   const b=e.target.closest?.("[data-ba-weg]");
   if(b)try{send("eigenWoordVerwijder",
    {id:Number(b.dataset.baWeg)})}catch(err){}
  });
  telling.after(mijn);
  const wis=document.createElement("button");
  wis.id="baWis";
  wis.textContent="🧹 Pool wissen (partyleader)";
  wis.onclick=()=>{try{send("eigenWoordenWis",{})}catch(e){}};
  mijn.after(wis);
  knop.onclick=()=>{
   const items=[];
   const t=$("asTeken")?.value.trim();
   const w=$("asWhite")?.value.trim();
   const categorie=$("baCategorie")?.value||"Van de tafel";
   if(t)items.push({soort:"teken",tekst:t,categorie});
   if(w)items.push({soort:"white",tekst:w,categorie});
   if(!items.length){
    window.__fhToast?.("Nog leeg",
     "Vul eerst een eigen woord in.",{duur:3000});return}
   let ok=false;
   try{ok=send("eigenWoorden",{items})}catch(e){}
   if(ok){
    if($("asTeken"))$("asTeken").value="";
    if($("asWhite"))$("asWhite").value="";
   }else window.__fhToast?.("Niet verbonden",
    "Join eerst een lobby, dan blind inleveren.",{duur:3500});
  };
 };

 // Woordbaas-banner + auteursbadge in het spelscherm.
 const baasBanner=()=>{
  try{
   const g=state?.game,doel=$("gameContent");
   if(!g||!doel||!g.eigenBaasId)return;
   const sleutel=g.id+"-"+g.round+"-"+g.eigenBaasId
    +"-"+(g.revealed||g.mrFase==="einde"?"eind":"spel");
   if($("baBaas")?.dataset.sleutel===sleutel)return;
   $("baBaas")?.remove();
   const d=document.createElement("div");
   d.id="baBaas";d.dataset.sleutel=sleutel;
   d.style.cssText="margin:8px 0;padding:10px 12px;"
    +"border-radius:14px;background:rgba(0,0,0,.30);"
    +"border:2px dashed rgba(255,255,255,.45);"
    +"font-weight:800;text-align:center";
   if(g.revealed||g.mrFase==="einde")
    d.textContent="✏️ Eigen woord van "
     +(g.eigenVan||"de tafel")+" — woordbaas-badge!";
   else if(g.eigenBaasId===(typeof playerId!=="undefined"
    ?playerId:null))
    d.textContent="🙈 Jouw woord valt — jij bent woordbaas. "
     +"Kijk mee, geen punten deze ronde.";
   else{
    const baas=(state.players||[])
     .find(p=>p.id===g.eigenBaasId);
    d.textContent="🙈 Eigen woord van de tafel! "
     +(baas?baas.name:"Iemand")
     +" is woordbaas en kijkt mee.";
   }
   doel.prepend(d);
  }catch(e){}
 };

 const werkBij=()=>{
  richtIn();
  baasBanner();
  if(!$("asPaneel")?.classList.contains("open"))return;
  const el=$("baTelling");
  if(el)el.textContent=tellingTekst();
  const mijn=$("baMijn");
  if(mijn)mijn.innerHTML=mijnLijst();
 };
 werkBij();setInterval(()=>{if(!document.hidden)werkBij()},2000);
}
const RONDE_BA_JS="("+rondeBaClient.toString()+")();";
