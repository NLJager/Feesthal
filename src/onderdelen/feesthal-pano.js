// ============================================================
// FEESTHAL – modus "Waar ligt dit?" (360° foto + wereldkaart)
// Plak dit blok in feesthal-backend-v2.js DIRECT NA de sluitende } van
// `export class FeesthalRoom{...}` en vóór `export default{`.
// ============================================================

function cleanText(s){return String(s||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().slice(0,120)}

// Zoekt n echte 360°-foto's (equirectangulair, 2:1, met coördinaten) op
// Wikimedia Commons. Geen API-sleutel nodig.
// LET OP: geosearch rond een stad werkt hiervoor niet: de dichtstbijzijnde
// 50 foto's zijn bijna nooit equirectangulair, dus het deck bleef leeg en
// het spel kon live nooit starten. Zoeken op "360x180 panorama" levert
// juist tientallen geschikte foto's per pagina. colimit=500 is nodig,
// anders geeft de API maar voor 10 pagina's coördinaten terug.
async function fetchPanoDeck(n){
 const api=params=>fetch("https://commons.wikimedia.org/w/api.php?"+new URLSearchParams({format:"json",origin:"*",...params}),{headers:{"User-Agent":"FeesthalGame/1.0 (party game)"}}).then(r=>r.json()).catch(()=>({}));
 const basis={action:"query",prop:"imageinfo|coordinates",iiprop:"url|size|extmetadata",iiurlwidth:"2048",colimit:"500"};
 const offset=()=>String(Math.floor(Math.random()*80));
 const strategieen=[
  {...basis,generator:"search",gsrsearch:'"spherical panorama"',gsrnamespace:"6",gsrlimit:"50",gsroffset:offset()},
  {...basis,generator:"search",gsrsearch:"360x180 panorama",gsrnamespace:"6",gsrlimit:"50",gsroffset:offset()},
  {...basis,generator:"search",gsrsearch:'deepcat:"360° panoramas"',gsrnamespace:"6",gsrlimit:"50",gsroffset:offset()},
  {...basis,generator:"categorymembers",gcmtitle:"Category:360° panoramas",gcmnamespace:"6",gcmtype:"file",gcmlimit:"50"},
 ];
 const out=[],seen=new Set(),plekken=new Set();
 for(const params of strategieen){
  if(out.length>=n)break;
  const d=await api(params);
  for(const pg of shuffle(Object.values(d.query?.pages||{}))){
   if(out.length>=n)break;
   const ii=pg.imageinfo?.[0],co=pg.coordinates?.[0];
   if(!ii?.thumburl||!co||seen.has(pg.title)||!/\.jpe?g$/i.test(pg.title))continue;
   if(/mapillary/i.test(pg.title))continue; // willekeurige straatbeelden, geen herkenbare plekken
   if(!ii.width||!ii.height||ii.width<2000)continue;
   const ratio=ii.width/ii.height;
   if(ratio<1.95||ratio>2.05)continue;
   // Niet twee foto's van (bijna) dezelfde plek in één spel
   const plek=Math.round(co.lat*10)+","+Math.round(co.lon*10);
   if(plekken.has(plek))continue;
   seen.add(pg.title);plekken.add(plek);
   const meta=ii.extmetadata||{};
   out.push({img:ii.thumburl,lat:co.lat,lon:co.lon,name:pg.title.replace(/^File:/,"").replace(/\.\w+$/,"").replace(/_/g," "),credit:cleanText(meta.Artist?.value)||"Onbekende fotograaf",creditUrl:ii.descriptionurl,license:cleanText(meta.LicenseShortName?.value)});
  }
 }
 return shuffle(out);
}

// Server-methoden voor de nieuwe modus. Geheime antwoorden blijven in geheugen, niet in de opslag.
Object.assign(FeesthalRoom.prototype,{
 async panoMessage(p,id,me,fail){
  const g=this.data.game;
  if(!this.pano)this.pano={deck:[],answer:null,guesses:{}};
  if(p.type==="startGame"&&p.gameId==="pano"){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   if(this.connectedIds().length<2){fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");return true}
   const deck=await fetchPanoDeck(ROUNDS.pano);
   if(deck.length<ROUNDS.pano){fail("Er konden geen geschikte 360°-foto's worden geladen. Probeer het zo nog eens.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.pano={deck,answer:null,guesses:{}};
   this.panoSetRound(0);
   return true;
  }
  if(p.type==="panoGuess"){
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const lat=Number(p.lat),lon=Number(p.lng);
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return true;
   this.pano.guesses[id]={lat,lon};
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(!me.host)return false;
  if(p.type==="panoReveal"){
   if(g?.id==="pano"&&g.phase==="playing"&&!g.revealed)await this.revealCurrent();
   return true;
  }
  if(p.type==="nextPano"){
   if(g?.id==="pano"&&g.revealed){
    if(this.goalDone()||g.round+1>=ROUNDS.pano)this.makePodium();
    else this.panoSetRound(g.round+1);
   }
   return true;
  }
  return false;
 },
 panoSetRound(n){
  const item=this.pano.deck[n];
  this.pano.answer=item;this.pano.guesses={};
  const startedAt=Date.now();
  this.data.game={id:"pano",phase:"playing",round:n,total:ROUNDS.pano,current:{img:item.img},guesses:{},results:{},revealed:false,participants:this.connectedIds(),startedAt,endsAt:startedAt+this.timer("pano")*1000};
 },
 revealPano(){
  const g=this.data.game,a=this.pano?.answer;
  g.revealed=true;g.results={};
  if(!a)return;
  g.answer={lat:a.lat,lon:a.lon,name:a.name,credit:a.credit,creditUrl:a.creditUrl,license:a.license};
  const personal={};
  for(const pid of g.participants){
   const gs=this.pano.guesses[pid],km=gs?distKm(gs,a):null;
   const pts=gs?Math.round(1000*Math.exp(-km/1500)):0;
   personal[pid]=pts;
   g.results[pid]={km:km==null?null:Math.round(km),lat:gs?gs.lat:null,lon:gs?gs.lon:null,points:pts};
  }
  this.award(g,personal,this.data.settings.games.pano);
 }
});

// ---------- Browserkant: draait in de pagina via /pano.js ----------
function panoClient(){
 const LIBS=[
  ["css","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"],
  ["js","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"],
  ["css","https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"],
  ["js","https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"]
 ];
 const loads={};
 const loadLib=(kind,src)=>loads[src]||(loads[src]=new Promise((res,rej)=>{
  const el=document.createElement(kind==="css"?"link":"script");
  if(kind==="css"){el.rel="stylesheet";el.href=src}else el.src=src;
  el.onload=res;el.onerror=()=>rej(new Error("Kon niet laden: "+src));
  document.head.appendChild(el);
 }));
 const loadAll=()=>Promise.all(LIBS.map(([k,s])=>loadLib(k,s)));
 let P=null;

 // Knop in de spellenlijst en optie in het admin-paneel
 const tile=document.createElement("div");
 tile.className="game-tile";
 tile.innerHTML=`<div class="game-art">🌐</div><div><h3>Waar ligt dit?</h3><p>Je krijgt een echte 360°-foto. Kijk rond en zet je pin op de wereldkaart. Hoe dichter je zit, hoe meer punten.</p><span class="eyebrow">Speelbaar · 360° + wereldkaart</span></div><button id="startPano" class="hidden">Start</button>`;
 $("gameNotice").before(tile);
 $("startPano").onclick=()=>send("startGame",{gameId:"pano"});
 $("adminGame").add(new Option("Waar ligt dit? (360°)","pano"));

 // Bestaande render-functies uitbreiden (de HTML roept ze op naam aan)
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  if(!d.game)panoStop();
  const me=(d.players||[]).find(p=>p.id===playerId);
  $("startPano").classList.toggle("hidden",!(me&&me.host));
 };
 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&g.id==="pano")showPano(g);
  else{panoStop();baseGame(g)}
 };

 function panoStop(){
  if(!P)return;
  clearInterval(P.clock);
  try{P.viewer&&P.viewer.destroy()}catch(e){}
  try{P.map&&P.map.remove()}catch(e){}
  P=null;
 }

 function showPano(g){
  const me=state?.players?.find(p=>p.id===playerId);
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter").classList.remove("hidden");$("codeFooter").textContent=room;
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id).classList.add("hidden"));
  document.querySelector(".tabs").classList.add("hidden");
  const key=g.startedAt+":"+g.round;
  if(!P||P.key!==key){
   panoStop();
   P={key,g,viewer:null,map:null,marker:null,pin:null,layers:[],clock:null,revealDrawn:false};
   $("gameContent").innerHTML=`
    <div class="eyebrow">Waar ligt dit? · Ronde ${g.round+1} / ${g.total||5}</div>
    <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
    <div id="panoView" style="width:100%;height:min(52vh,440px);border-radius:16px;overflow:hidden;background:#0c0e15"></div>
    <p class="hint" style="margin:10px 0 6px">Sleep om rond te kijken. Zet daarna je pin op de kaart.</p>
    <div id="panoMap" style="width:100%;height:min(44vh,380px);border-radius:16px;overflow:hidden"></div>
    <div id="panoStatus" class="hint" style="margin-top:10px"></div>
    <div id="panoActions" class="actions" style="margin-top:8px"></div>
    <p id="panoClock" class="eyebrow"></p>
    <div id="panoResults" class="players"></div>
    <div id="panoCredit" class="note"></div>`;
   const k=key;
   P.clock=setInterval(()=>{
    const el=$("panoClock");if(!el||!P)return;
    const cur=P.g;
    el.textContent=cur.revealed?"":"Nog "+Math.max(0,Math.ceil((cur.endsAt-Date.now())/1000))+" seconden";
   },1000);
   loadAll().then(()=>{if(P&&P.key===k)initRound()}).catch(err=>{const el=$("panoStatus");if(el)el.textContent=err.message});
  }
  P.g=g;
  paint(g,me);
 }

 function initRound(){
  const g=P.g;
  P.viewer=pannellum.viewer("panoView",{type:"equirectangular",panorama:g.current.img,autoLoad:true,hfov:110,minHfov:50,maxHfov:120,compass:false,showFullscreenCtrl:false});
  P.map=L.map("panoMap",{minZoom:1,worldCopyJump:true}).setView([20,0],2);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap-bijdragers"}).addTo(P.map);
  P.map.on("click",e=>{if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(e.latlng)});
  setTimeout(()=>{if(P&&P.map)P.map.invalidateSize()},60);
  if(P.g.revealed)drawReveal(P.g);
 }

 function setPin(ll){
  P.pin=ll;
  if(P.marker)P.marker.setLatLng(ll);
  else P.marker=L.circleMarker(ll,{radius:8,color:"#6fc3ff",fillColor:"#6fc3ff",fillOpacity:.9,weight:2}).addTo(P.map);
  paint(P.g,state?.players?.find(p=>p.id===playerId));
 }

 function drawReveal(g){
  P.revealDrawn=true;
  const a=g.answer;if(!a||!P.map)return;
  const pts=[[a.lat,a.lon]];
  P.layers.push(L.circleMarker([a.lat,a.lon],{radius:10,color:"#edc477",fillColor:"#edc477",fillOpacity:1,weight:2}).addTo(P.map).bindTooltip("Hier is de foto gemaakt"));
  for(const r of Object.values(g.results||{})){
   if(r.lat==null)continue;
   pts.push([r.lat,r.lon]);
   P.layers.push(L.polyline([[r.lat,r.lon],[a.lat,a.lon]],{color:"#ff8f91",weight:2,dashArray:"6 6"}).addTo(P.map));
   P.layers.push(L.circleMarker([r.lat,r.lon],{radius:7,color:"#6fc3ff",fillColor:"#6fc3ff",fillOpacity:.9}).addTo(P.map));
  }
  P.map.fitBounds(L.latLngBounds(pts),{padding:[30,30],maxZoom:6});
 }

 function paint(g,me){
  const st=$("panoStatus"),acts=$("panoActions");
  if(!st||!acts||!P)return;
  const locked=!!g.guesses?.[playerId];
  if(g.revealed){
   st.textContent="";
   acts.innerHTML=me?.host
    ?`<button id="panoNext">${g.round+1>=(g.total||5)?"Afronden":"Volgende locatie"}</button><button id="panoEnd" class="secondary">Spel beëindigen</button>`
    :'<span class="hint">Wachten op de partyleader…</span>';
   if(P.map&&!P.revealDrawn)drawReveal(g);
   renderReveal(g);
  }else{
   st.textContent=locked?"✓ Je pin staat vast. Wachten op de anderen.":(P.pin?"Bevestig je pin, of klik nog eens om hem te verplaatsen.":"Klik op de kaart om je pin te zetten.");
   acts.innerHTML=(locked?"":`<button id="panoSubmit" ${P.pin?"":"disabled"}>Bevestig mijn pin</button>`)
    +(me?.host?'<button id="panoRevealHost" class="secondary">Onthul nu</button>':"");
  }
  $("panoSubmit")?.addEventListener("click",()=>{if(P.pin)send("panoGuess",{lat:P.pin.lat,lng:P.pin.lng})});
  $("panoRevealHost")?.addEventListener("click",()=>send("panoReveal"));
  $("panoNext")?.addEventListener("click",()=>send("nextPano"));
  $("panoEnd")?.addEventListener("click",()=>send("endGame"));
 }

 function renderReveal(g){
  const a=g.answer||{};
  $("panoResults").innerHTML=Object.entries(g.results||{}).sort((x,y)=>y[1].points-x[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${r.km==null?"Geen pin":r.km.toLocaleString("nl-NL")+" km"}</span><span class="score">${r.points} ${escapeHtml(pointUnit())}</span></div>`;
  }).join("")||'<p class="hint">Geen pins geplaatst.</p>';
  $("panoCredit").innerHTML=a.name
   ?`Locatie: <strong>${escapeHtml(a.name)}</strong><br>Foto: ${escapeHtml(a.credit||"")}${a.license?" · "+escapeHtml(a.license):""} · <a href="${escapeHtml(a.creditUrl||"#")}" target="_blank" rel="noopener">bekijk op Wikimedia Commons ↗</a>`
   :"";
  const clock=$("panoClock");if(clock)clock.textContent="";
 }
}
const PANO_JS="("+panoClient.toString()+")();";
