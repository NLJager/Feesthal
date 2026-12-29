// ============================================================
// FEESTHAL ronde C: geo-modi, avondalbum, tv-modus, hints.
// Laatste laag vóór het eindblok (na ronde-b), script
// /ronde-c.js, scriptversie w.
//
// 1. Geo verder (in feesthal-pano.js): plekken getagd op regio
//    (nl/europa/wereld) en niveau, Nederland-/Europa-/Wereld-
//    modus met eigen puntenschaal en kaartstart, niveau-keuze,
//    sneller laden (1280px starten, 1920px verscherpen,
//    volgende locatie preloaden tijdens de onthulling).
//    Hier zit de host-keuze (rcPanoKeuze) in de lobby.
// 2. Avondalbum: bij elke onthulling wordt het mooiste moment
//    gelogd (beste leugen, tekening, citaat, foto-finish,
//    beste pin...). Op het podium opent de host de slideshow:
//    één moment per scherm, iedereen (ook tv) kijkt mee,
//    deelknop erbij. Album leeft alleen in deze kamer: nieuwe
//    avond of wissen = weg, niets wordt bewaard na de kamer.
// 3. Presentator/tv-modus (?tv=1&kamer=CODE): alleen-lezen
//    scherm voor de tv aan tafel. Neemt geen spelersplek in,
//    kan ook als de kamer vol of op slot zit, en krijgt een
//    server-side geredigeerde status: geen geheime woorden,
//    identiteiten, doelen of antwoorden, en geen scores
//    zolang de stand verborgen is. Lobby met QR + grote code,
//    spel groot in beeld, podium en album gesynchroniseerd.
// 4. Progressieve hints: Teken & Raad onthult letters naarmate
//    de tijd verstrijkt; Wereldraadsel geeft vanaf hint 2 de
//    beginletter en lengte. Laatkomers kijken al mee en doen
//    de volgende ronde mee; de tv is hun publiekscherm.
// ============================================================

// ---------- Server: ronde-C-state ----------
function rcData(room){
 if(!room.data.rc)room.data.rc={album:[],albumOpen:false,albumIndex:0,
  panoModus:"wereld",panoNiveau:"normaal",panoBeweging:"bewegen"};
 return room.data.rc;
}
const RC_MODI=["nl","europa","wereld"];
const RC_NIVEAUS=["makkelijk","normaal","moeilijk"];

// ---------- Server: avondalbum-momenten ----------
function rcMoment(room,g){
 const naam=pid=>room.data.players[pid]?.name||"Speler";
 const res=g.results||{};
 const deelnemers=(g.participants||[]).filter(pid=>room.data.players[pid]);
 const beste=(lijst,score)=>lijst.slice().sort((a,b)=>score(b)-score(a))[0];
 if(g.id==="bluf"){
  const leugenaar=beste(deelnemers,pid=>res[pid]?.gevangen||0);
  if(leugenaar&&(res[leugenaar]?.gevangen||0)>=1)return{
   icoon:"🤥",titel:"Beste leugen van de avond",wie:naam(leugenaar),
   tekst:"“"+(res[leugenaar].bluf||"")+"”",
   detail:res[leugenaar].gevangen===1?"1 speler trapte erin":
    res[leugenaar].gevangen+" spelers trapten erin · het echte antwoord was “"+(g.answer||"")+"”"};
  const doorziener=deelnemers.find(pid=>res[pid]?.correct);
  if(doorziener)return{icoon:"🕵️",titel:"Niemand trapte erin",wie:naam(doorziener),
   tekst:"Het echte antwoord was “"+(g.answer||"")+"”",
   detail:"Alle blufs doorzien deze ronde"};
 }
 if(g.id==="draw"){
  const geraden=Object.keys(res).length;
  // Tekening bewaren als verkleinde momentopname (alleen in deze kamer).
  const tekening=(room.strokes||[]).slice(0,60).map(st=>({
   color:st.color,width:st.width,
   points:(st.points||[]).filter((_,i)=>i%Math.ceil((st.points||[]).length/120||1)===0)}));
  return{icoon:"🎨",titel:"Tekening van de avond",wie:naam(g.drawerId),
   tekst:"Het woord was “"+(g.secretWord||"")+"”",
   detail:geraden===0?"Niemand raadde het":geraden===1?"1 speler raadde het":geraden+" spelers raadden het",
   tekening};
 }
 if(g.id==="zeg"){
  const match=beste(deelnemers,pid=>res[pid]?.match||0);
  if(match&&(res[match]?.match||0)>=1)return{
   icoon:"🧠",titel:"Zelfde golflengte",wie:naam(match),
   tekst:"“"+(res[match].woord||"")+"”",
   detail:(res[match].match+1)+" spelers zeiden hetzelfde"};
  const uniek=beste(deelnemers,pid=>(res[pid]?.woord||"").length);
  if(uniek&&res[uniek]?.woord)return{icoon:"💬",titel:"Citaat van de avond",
   wie:naam(uniek),tekst:"“"+res[uniek].woord+"”",
   detail:"Niemand zei hetzelfde bij “"+(g.prompt||"")+"”"};
 }
 if(g.id==="golf"&&g.hint){
  const raders=deelnemers.filter(pid=>pid!==g.zenderId&&res[pid]?.afstand!=null);
  const dichtste=beste(raders,pid=>-(res[pid].afstand));
  return{icoon:"🎚️",titel:"Hint van de avond",wie:naam(g.zenderId),
   tekst:"“"+g.hint+"”",
   detail:(g.links||"")+" ⟷ "+(g.rechts||"")+" · doel op "+g.doel+
    (dichtste?" · "+naam(dichtste)+" zat er "+res[dichtste].afstand+" naast":"")};
 }
 if(g.id==="waarschijnlijk"&&(g.winnaars||[]).length){
  const winnaar=deelnemers.find(pid=>naam(pid)===g.winnaars[0]);
  return{icoon:"👉",titel:"Meest waarschijnlijke…",wie:g.winnaars.join(" & "),
   tekst:g.prompt||"",
   detail:winnaar?(res[winnaar]?.stemmen||0)+" stemmen van de tafel":"De tafel was het eens"};
 }
 if(g.id==="pano"){
  const pinnen=deelnemers.filter(pid=>res[pid]?.km!=null);
  const bestePin=beste(pinnen,pid=>-res[pid].km);
  if(bestePin)return{icoon:"📍",titel:"Beste pin van de avond",wie:naam(bestePin),
   tekst:g.answer?.name||"Onbekende plek",
   detail:"Pin op "+res[bestePin].km.toLocaleString("nl-NL")+" km · "+
    (res[bestePin].geoPoints??res[bestePin].points)+" van 5000 punten"};
 }
 if(g.id==="geo"){
  const snel=deelnemers.find(pid=>res[pid]?.stage===1);
  const goed=deelnemers.find(pid=>res[pid]?.correct);
  const wie=snel||goed;
  if(wie)return{icoon:"🌍",titel:snel?"Geraden bij de eerste hint":"Wereldraadsel gekraakt",
   wie:naam(wie),tekst:g.location?.name||"De plek",
   detail:snel?"Alleen het continent was bekend":"Geraden bij hint "+res[wie].stage};
 }
 if(g.id==="reflex"){
  const tijden=deelnemers.filter(pid=>res[pid]?.ms!=null&&!res[pid]?.early)
   .sort((a,b)=>res[a].ms-res[b].ms);
  if(tijden.length>=2&&res[tijden[1]].ms-res[tijden[0]].ms<60)return{
   icoon:"🏁",titel:"Foto-finish!",wie:naam(tijden[0])+" vs "+naam(tijden[1]),
   tekst:res[tijden[0]].ms+" ms tegen "+res[tijden[1]].ms+" ms",
   detail:"Slechts "+(res[tijden[1]].ms-res[tijden[0]].ms)+" ms verschil"};
  if(tijden.length)return{icoon:"⚡",titel:"Snelste vinger van de avond",
   wie:naam(tijden[0]),tekst:res[tijden[0]].ms+" ms",
   detail:"Reactietijd bij Wachten op groen"};
 }
 if(g.id==="estimate"){
  const schatters=deelnemers.filter(pid=>res[pid]?.errorPercent!=null);
  const dichtste=beste(schatters,pid=>-res[pid].errorPercent);
  if(dichtste&&res[dichtste].errorPercent<=5)return{
   icoon:"🎯",titel:"Bloedlink geschat",wie:naam(dichtste),
   tekst:"Schatting: "+res[dichtste].guess,
   detail:"Maar "+res[dichtste].errorPercent+"% ernaast"};
 }
 if(["emoji","quiz","rekenen","stroop","spreuk","wie","higher"].includes(g.id)){
  const klapper=beste(deelnemers,pid=>
   typeof res[pid]==="number"?res[pid]:(res[pid]?.points||0));
  const punten=klapper?(typeof res[klapper]==="number"?res[klapper]:(res[klapper]?.points||0)):0;
  if(klapper&&punten>=900)return{icoon:"💥",titel:"Klapper van de avond",
   wie:naam(klapper),tekst:"+"+punten+" punten in één ronde",
   detail:"Bij "+(g.id==="wie"?"Wie ben ik?":g.id==="emoji"?"Emoji-raadsel":"de quiz")};
 }
 return null;
}

const rcBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 await rcBaseReveal.call(this);
 if(!g||!g.revealed||g.id==="podium"||g.rcAlbumGeteld)return;
 // Fase-overgangen (bluf schrijven→stemmen, golf hint→raden) zetten
 // revealed niet, dus dit loopt alleen bij de echte onthulling.
 g.rcAlbumGeteld=true;
 try{
  const moment=rcMoment(this,g);
  if(moment){
   const rc=rcData(this);
   rc.album.push({id:g.id+":"+(g.round??0)+":"+(g.startedAt||""),spel:g.id,...moment});
   if(rc.album.length>30)rc.album=rc.album.slice(-30);
  }
 }catch(e){}
};

// ---------- Server: berichten (keuze, album, tv negeren) ----------
const rcBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(raw)}catch{}
 const att=ws.deserializeAttachment?.()||{};
 if(att.tv)return; // tv is alleen-lezen
 const id=att.id,me=id?this.data?.players?.[id]:null;
 if(p&&me&&p.type==="rcPanoKeuze"&&me.host){
  const rc=rcData(this);
  if(RC_MODI.includes(p.modus))rc.panoModus=p.modus;
  if(RC_NIVEAUS.includes(p.niveau))rc.panoNiveau=p.niveau;
  if(["bewegen","vast"].includes(p.beweging))rc.panoBeweging=p.beweging;
  return this.commit();
 }
 if(p&&me&&p.type==="rcAlbum"&&me.host){
  const rc=rcData(this);
  if(p.actie==="open"&&rc.album.length){rc.albumOpen=true;rc.albumIndex=0}
  else if(p.actie==="sluit")rc.albumOpen=false;
  else if(p.actie==="volgende")rc.albumIndex=Math.min(rc.album.length-1,rc.albumIndex+1);
  else if(p.actie==="vorige")rc.albumIndex=Math.max(0,rc.albumIndex-1);
  else if(p.actie==="wis"){rc.album=[];rc.albumOpen=false;rc.albumIndex=0}
  return this.commit();
 }
 // Nieuwe avond = nieuw album (niets bewaren na de kamer/avond).
 if(p&&me&&p.type==="avondStart"&&me.host){
  const rc=rcData(this);rc.album=[];rc.albumOpen=false;rc.albumIndex=0;
 }
 return rcBaseHandle.call(this,ws,raw);
};

// ---------- Server: tv-join (geen spelersplek, ook vol/op slot) ----------
const rcBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 const u=new URL(req.url);
 if(u.pathname==="/ws"&&u.searchParams.get("tv")==="1"){
  if(this.data&&Date.now()-this.data.createdAt>21600000){
   this.data=null;this.strokes=[];await this.ctx.storage.delete("data");
  }
  if(!this.data)return new Response("Kamer bestaat niet",{status:404});
  const pair=new WebSocketPair(),client=pair[0],server=pair[1];
  this.ctx.acceptWebSocket(server);
  const tvId="__tv__"+crypto.randomUUID().slice(0,8);
  server.serializeAttachment({id:tvId,tv:true});
  try{server.send(JSON.stringify(this.stateMessage(tvId)))}catch(e){}
  return new Response(null,{status:101,webSocket:client});
 }
 return rcBaseFetch.call(this,req);
};

// ---------- Server: status (album, hints, tv-redactie) ----------
function rcHintMask(g){
 const woord=String(g.secretWord||"");
 if(!woord||!g.startedAt||!g.endsAt)return null;
 const f=(Date.now()-g.startedAt)/Math.max(1,g.endsAt-g.startedAt);
 const letters=[...woord].filter(c=>c!==" ").length;
 const toon=f<1/3?0:f<2/3?1:Math.ceil(letters/2);
 let gezien=0;
 const mask=[...woord].map(c=>{
  if(c===" ")return " ";
  gezien++;
  return gezien<=toon?c:"_";
 }).join(" ");
 return{mask,letters,volgendeHint:toon===0?"eerste letter op 1/3 van de tijd":
  toon<Math.ceil(letters/2)?"meer letters op 2/3 van de tijd":null};
}
const rcBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rcBaseState.call(this,viewerId);
 if(!this.data)return m;
 const rc=rcData(this);
 m.rc={panoModus:rc.panoModus,panoNiveau:rc.panoNiveau,panoBeweging:rc.panoBeweging||"bewegen",
  albumAantal:rc.album.length,albumOpen:rc.albumOpen,
  albumIndex:rc.albumIndex,
  // Tekeningen zijn zwaar: album alleen meesturen als het open staat.
  album:rc.albumOpen?rc.album:undefined};
 const g=m.game,echt=this.data.game;
 const isTv=String(viewerId||"").startsWith("__tv__");
 if(g&&echt&&!g.revealed&&echt.phase==="playing"){
  if(g.id==="draw"&&viewerId!==echt.drawerId)g.hintMask=rcHintMask(echt);
  if(g.id==="geo"&&(echt.clueStage||0)>=1&&echt.location?.name){
   const naam=echt.location.name;
   g.letterHint="Begint met een "+naam[0].toUpperCase()+" · "+naam.replace(/\s/g,"").length+" letters";
  }
 }
 if(isTv){
  m.tv=true;
  // Geheimen eruit, ook als een eerdere laag ze voor een speler
  // had klaargezet (wie-identiteiten, golf-doel, tekenwoord).
  if(g){
   delete g.secretWord;delete g.location;delete g.answer;
   delete g.doel;delete g.optiesUitslag;delete g.winnaars;
   if(g.id==="wie"){g.anderen=[];g.opties=[];g.categorie=null}
   if(g.id==="bluf")g.mijnOptie=null;
   if(m.standVerborgen){
    if(g.rbOnthulling){
     g.rbOnthulling={keuzes:(g.rbOnthulling.keuzes||[]).map(k=>({...k,punten:0})),
      top5:(g.rbOnthulling.top5||[]).map(t=>({...t,score:null}))};
    }
   }
  }
  if(m.standVerborgen)
   m.players=(m.players||[]).map(p=>({...p,score:null}));
  if(m.eigenVragen?.bluf)
   m.eigenVragen={...m.eigenVragen,
    bluf:m.eigenVragen.bluf.map(x=>({...x,antwoord:null}))};
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-c.js ----------
function rondeCClient(){
 const esc=s=>escapeHtml(String(s??""));
 const st=document.createElement("style");
 st.id="rcStijl";
 st.textContent=`
 #rcStrip{margin:10px 0;padding:10px 12px;border-radius:16px;
  background:linear-gradient(145deg,#0c2a1e,#071a12);color:#eafff2;
  border:1px solid #2f9e63}
 #rcStrip .rc-kop{font-weight:900;font-size:15px;margin-bottom:6px}
 #rcStrip .rc-sub{font-size:12.5px;color:#b7f0d0;margin:4px 0 8px}
 .rc-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
 .rc-chip{flex:1;min-width:92px;min-height:52px;padding:8px 10px;
  border-radius:14px;background:#0f3d29!important;color:#eafff2!important;
  border:2px solid #2f9e63!important;box-shadow:none!important;
  font-weight:800;text-align:center}
 .rc-chip.gekozen{background:#ffffff!important;color:#10121b!important;
  border-color:#10121b!important;
  box-shadow:0 0 0 3px #10121b,0 8px 20px #0009!important}
 .rc-chip.gekozen::after{content:"✓ Gekozen";display:block;font-size:11px;
  font-weight:900;margin-top:2px}
 .rc-chip:disabled{opacity:.75}
 .rc-chip:focus-visible,#rcStrip button:focus-visible,
 #rcAlbum button:focus-visible{outline:3px solid #fff!important;
  outline-offset:2px;box-shadow:0 0 0 6px #10121b!important}
 #rcHint{flex:none;margin:0 0 8px;padding:9px 12px;border-radius:14px;
  background:#123524;color:#eafff2;border:2px solid #2f9e63;
  font-size:17px;font-weight:800;text-align:center;letter-spacing:2px}
 #rcHint .rc-hint-sub{display:block;font-size:12px;font-weight:700;
  color:#a7f3c9;letter-spacing:0;margin-top:2px}
 #rcAlbumKnop{width:100%;min-height:56px;font-size:17px;margin-top:12px}
 #rcAlbum{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:100dvh;height:100svh;height:var(--app-hoogte,100svh);z-index:97;
  display:none;align-items:center;justify-content:center;
  background:#071a12e8;backdrop-filter:blur(6px);padding:16px}
 #rcAlbum.rc-open{display:flex}
 .rc-album-kaart{background:linear-gradient(160deg,#0c2a1e,#071a12);
  color:#eafff2;border:2px solid #2f9e63;border-radius:22px;padding:22px;
  max-width:520px;width:100%;max-height:100%;overflow-y:auto;
  overscroll-behavior:contain;text-align:center;box-shadow:0 24px 60px #000c}
 .rc-album-icoon{font-size:64px;line-height:1.1}
 .rc-album-titel{font-size:15px;font-weight:900;letter-spacing:1px;
  text-transform:uppercase;color:#a7f3c9;margin-top:6px}
 .rc-album-wie{font-size:30px;font-weight:900;margin:6px 0}
 .rc-album-tekst{font-size:21px;line-height:1.4;margin:8px 0}
 .rc-album-detail{font-size:15px;color:#b7f0d0;margin:6px 0 12px}
 .rc-album-tekening{width:100%;aspect-ratio:4/3;background:#fff;
  border-radius:14px;margin:10px 0}
 .rc-album-nav{display:flex;gap:8px;margin-top:14px}
 .rc-album-nav button{flex:1;min-height:56px;font-size:16px}
 .rc-album-voortgang{font-size:13px;font-weight:800;color:#a7f3c9;
  margin-top:10px}
 /* TV-modus: groot, rustig, van de bank te lezen */
 #rcTv{position:fixed;inset:0;z-index:200;display:none;overflow:hidden;
  background:radial-gradient(120% 120% at 50% 0%,#3a2408,#120a02 70%);
  color:#fff8ee;font-family:inherit;padding:4vh 5vw;box-sizing:border-box}
 #rcTv.rc-open{display:flex;flex-direction:column}
 #rcTv .rc-tv-kop{display:flex;align-items:center;gap:2vw;flex:none}
 #rcTv .rc-tv-logo{font-size:4.5vh;font-weight:900}
 #rcTv .rc-tv-code{margin-left:auto;font-size:5vh;font-weight:900;
  letter-spacing:.35em;background:#fff;color:#10121b;border-radius:2vh;
  padding:.5vh 2.5vw}
 #rcTv .rc-tv-main{flex:1;display:flex;flex-direction:column;
  align-items:center;justify-content:center;text-align:center;min-height:0}
 #rcTv h1{font-size:8vh;margin:1vh 0;line-height:1.05}
 #rcTv h2{font-size:5.5vh;margin:1vh 0;line-height:1.15}
 #rcTv .rc-tv-sub{font-size:3.2vh;color:#ffe6c7;margin:1vh 0}
 #rcTv .rc-tv-spelers{display:flex;gap:1.2vw;flex-wrap:wrap;
  justify-content:center;margin-top:3vh;max-width:90vw}
 #rcTv .rc-tv-speler{font-size:3.4vh;font-weight:900;border:3px solid;
  border-radius:999px;padding:1vh 2vw;background:#00000055}
 #rcTv .rc-tv-speler.rc-weg{opacity:.45}
 #rcTv .rc-tv-qr{width:34vh;height:34vh;background:#fff;border-radius:2vh;
  padding:1.5vh;box-sizing:border-box}
 #rcTv .rc-tv-timer{font-size:9vh;font-weight:900;font-variant-numeric:tabular-nums}
 #rcTv .rc-tv-opties{display:flex;gap:1.5vw;flex-wrap:wrap;justify-content:center;
  margin-top:2vh;max-width:92vw}
 #rcTv .rc-tv-optie{font-size:3.6vh;font-weight:800;background:#ffffff1c;
  border:2px solid #ffb703;border-radius:2vh;padding:1.6vh 2.2vw}
 #rcTv .rc-tv-pano{width:92vw;height:52vh;object-fit:cover;border-radius:2.5vh;
  animation:rcPan 40s ease-in-out infinite alternate}
 @keyframes rcPan{from{object-position:0% 50%}to{object-position:100% 50%}}
 #rcTv .rc-tv-tekening{width:min(88vw,110vh);aspect-ratio:4/3;background:#fff;
  border-radius:2.5vh}
 #rcTv .rc-tv-rij{display:flex;gap:2vw;align-items:center;justify-content:center;
  width:100%;min-height:0}
 #rcTv .rc-tv-uitslag{font-size:3.4vh;text-align:left;line-height:1.5}
 #rcTv .rc-tv-podium{font-size:4.2vh;line-height:1.6;font-weight:800}
 #rcTv input{font-size:6vh;text-align:center;letter-spacing:.4em;
  text-transform:uppercase;border-radius:2vh;border:3px solid #ffb703;
  padding:1.5vh 2vw;background:#10121b;color:#fff;width:9ch}
 #rcTv button{font-size:3.6vh;min-height:8vh;padding:1vh 3vw;border-radius:2vh}
 @media (prefers-reduced-motion:reduce){#rcTv .rc-tv-pano{animation:none}}
 `;
 document.head.appendChild(st);

 const params=new URLSearchParams(location.search);
 const isTv=params.get("tv")==="1";

 // ---------- Album-slideshow (telefoon + tv delen de render) ----------
 function albumMomentHtml(moment){
  if(!moment)return"";
  let tekening="";
  if(moment.tekening?.length){
   const lijnen=moment.tekening.map(st=>
    `<polyline fill="none" stroke="${esc(st.color||"#202331")}" `+
    `stroke-width="${Math.max(2,(st.width||4)/2)}" stroke-linecap="round" `+
    `points="${(st.points||[]).map(p=>(p[0]*400).toFixed(1)+","+(p[1]*300).toFixed(1)).join(" ")}"/>`).join("");
   tekening=`<svg class="rc-album-tekening" viewBox="0 0 400 300" role="img" `+
    `aria-label="Tekening van ${esc(moment.wie)}">${lijnen}</svg>`;
  }
  return `<div class="rc-album-icoon">${esc(moment.icoon||"📸")}</div>
   <div class="rc-album-titel">${esc(moment.titel||"Moment van de avond")}</div>
   <div class="rc-album-wie">${esc(moment.wie||"")}</div>
   ${tekening}
   <div class="rc-album-tekst">${esc(moment.tekst||"")}</div>
   <div class="rc-album-detail">${esc(moment.detail||"")}</div>`;
 }
 function albumDeelTekst(d){
  const regels=["📸 Avondalbum van de Feesthal"];
  const ranking=d?.game?.id==="podium"?d.game.ranking||[]:[];
  if(ranking.length)regels.push("🏆 "+ranking.slice(0,3)
   .map((p,i)=>["🥇","🥈","🥉"][i]+" "+p.name+" ("+(p.score||0)+")").join(" · "));
  for(const m of d?.rc?.album||[])
   regels.push(`${m.icoon||"📸"} ${m.titel}: ${m.wie} — ${m.tekst} (${m.detail})`);
  return regels.join("\n");
 }

 // QR-encoder (zelfde eigen encoder als in de verbeter-laag,
 // hier herhaald zodat de tv-lobby zelfstandig een QR tekent).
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

 // ---------- TV-modus: alleen-lezen presentatiescherm ----------
 if(isTv){
  const tv=document.createElement("div");tv.id="rcTv";tv.className="rc-open";
  tv.setAttribute("aria-live","polite");
  document.body.appendChild(tv);
  let tvState=null,tvSocket=null,tvTimer=null,tvStrokes=[];
  const SPEL_NAMEN={higher:"Hoger of Lager",geo:"Wereldraadsel",draw:"Teken & Raad",
   estimate:"Schat het!",pano:"🌍 Waar ben ik?",rekenen:"Snelrekenen",
   stroop:"Kleurenkwis",spreuk:"Spreekwoorden",quiz:"Weetjes-quiz",
   reflex:"Wachten op groen",bluf:"Blufquiz",waarschijnlijk:"Meest waarschijnlijke…",
   golf:"Golflengte",zeg:"Zeg hetzelfde",emoji:"Emoji-raadsel",wie:"Wie ben ik?"};
  const joinUrl=code=>location.origin+location.pathname+"?kamer="+code;
  function tvKop(code){
   return `<div class="rc-tv-kop"><div class="rc-tv-logo">🎉 Feesthal</div>`+
    (code?`<div class="rc-tv-code">${esc(code)}</div>`:"")+`</div>`;
  }
  function tvVraagCode(){
   tv.innerHTML=tvKop("")+`<div class="rc-tv-main">
    <h1>📺 Tv-modus</h1>
    <p class="rc-tv-sub">Vul de kamercode in die op de telefoon van de partyleader staat.</p>
    <p><input id="rcTvCode" maxlength="4" autocomplete="off" aria-label="Kamercode"></p>
    <p><button type="button" id="rcTvStart">Verbinden</button></p></div>`;
   const input=document.getElementById("rcTvCode");
   input.focus();
   const start=()=>{
    const code=input.value.trim().toUpperCase();
    if(/^[A-HJ-NP-Z]{4}$/.test(code))tvVerbind(code);
    else input.focus();
   };
   document.getElementById("rcTvStart").onclick=start;
   input.onkeydown=e=>{if(e.key==="Enter")start()};
  }
  function tvVerbind(code){
   try{tvSocket?.close()}catch(e){}
   const u=new URL("/api/ws/"+code,location.href);
   u.protocol=location.protocol==="https:"?"wss:":"ws:";
   u.searchParams.set("tv","1");
   tvSocket=new WebSocket(u);
   tv.innerHTML=tvKop(code)+`<div class="rc-tv-main"><h2>Verbinden met kamer ${esc(code)}…</h2></div>`;
   tvSocket.onopen=()=>{window.__rcTvPogingen=0};
   tvSocket.onmessage=e=>{
    let d;try{d=JSON.parse(e.data)}catch{return}
    if(d.type==="state"){tvState=d;tvState._code=code;tvRender()}
    else if(d.type==="drawStroke"&&d.stroke){tvStrokes.push(d.stroke);tvRender()}
    else if(d.type==="drawClear"){tvStrokes=[];tvRender()}
   };
   tvSocket.onclose=()=>{
    window.__rcTvPogingen=(window.__rcTvPogingen||0)+1;
    const wacht=Math.min(60000,2500*2**Math.min(5,window.__rcTvPogingen));
    setTimeout(()=>{if(!document.hidden)tvVerbind(code);
     else setTimeout(()=>tvVerbind(code),60000)},wacht);
   };
  }
  function tvSpelers(d){
   return `<div class="rc-tv-spelers">${(d.players||[]).map(p=>
    `<span class="rc-tv-speler${p.connected?"":" rc-weg"}" style="border-color:${esc(p.color||"#ffb703")}">`+
    `${p.host?"👑 ":""}${esc(p.name)}${p.score!=null?" · "+p.score:""}</span>`).join("")}</div>`;
  }
  function tvPrompt(g){
   if(g.id==="pano")return{groot:g.revealed?(g.answer?.name||""):"Waar ligt dit?",
    sub:{nl:"🇳🇱 Nederland-modus",europa:"🇪🇺 Europa-modus",wereld:"🌍 Wereld-modus"}[g.modus]||""};
   if(g.id==="draw")return{groot:"✏️ Teken & Raad",
    sub:g.revealed?"Het woord was: "+(g.secretWord||""):
     "Raad het woord!"+(g.hintMask?"  "+g.hintMask.mask:"")};
   if(g.id==="geo")return{groot:(g.question?.clues||[]).at(-1)||"Wereldraadsel",
    sub:g.revealed?"":(g.letterHint||"")};
   if(g.id==="higher"&&g.question?.a)return{
    groot:g.question.a.label+"  of  "+g.question.b.label,sub:"Welke heeft het hoogste aantal?"};
   if(g.id==="estimate")return{groot:g.question?.prompt||"Schat het!",sub:""};
   if(g.id==="golf")return{groot:(g.links||"")+" ⟷ "+(g.rechts||""),
    sub:g.hint?"Hint: “"+g.hint+"”":"De zender bedenkt een hint…"};
   if(g.id==="bluf")return{groot:g.prompt||"Blufquiz",
    sub:g.fase==="schrijf"?"Schrijf je beste bluf!":"Welke is echt?"};
   return{groot:g.prompt||SPEL_NAMEN[g.id]||"Feesthal",sub:""};
  }
  function tvRender(){
   const d=tvState;if(!d)return;
   const code=d._code||"";
   clearInterval(tvTimer);
   // Album-slideshow heeft voorrang: iedereen kijkt hetzelfde moment.
   if(d.rc?.albumOpen&&(d.rc.album||[]).length){
    const moment=d.rc.album[d.rc.albumIndex||0];
    tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
     <div style="max-width:80vw">${albumMomentHtml(moment)}</div>
     <p class="rc-tv-sub">📸 Avondalbum · ${(d.rc.albumIndex||0)+1} / ${d.rc.album.length}</p></div>`;
    return;
   }
   const g=d.game;
   if(!g){
    tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
     <div class="rc-tv-rij">
      <canvas class="rc-tv-qr" id="rcTvQr" aria-label="QR-code om mee te doen"></canvas>
      <div><h1>Doe mee!</h1>
      <p class="rc-tv-sub">Scan de QR-code of ga naar<br><b>${esc(location.host)}</b> en vul code <b>${esc(code)}</b> in.</p>
      <p class="rc-tv-sub">${(d.players||[]).filter(p=>p.connected).length} spelers aan tafel</p></div>
     </div>${tvSpelers(d)}</div>`;
    tekenQr(document.getElementById("rcTvQr"),joinUrl(code));
    return;
   }
   if(g.id==="podium"){
    const ranking=g.ranking||[];
    tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
     <h1>🏆 ${esc(ranking[0]?.name||"")} wint!</h1>
     <div class="rc-tv-podium">${ranking.map((p,i)=>
      `${["🥇","🥈","🥉"][i]||(i+1)+"."} ${esc(p.name)} · ${p.score||0}`).join("<br>")}</div>
     ${(g.rbSuperlatieven||[]).length?`<p class="rc-tv-sub">`+
      g.rbSuperlatieven.map(s=>`${esc(s.icoon)} ${esc(s.titel)}: <b>${esc(s.naam)}</b>`).join(" · ")+`</p>`:""}
     ${d.rc?.albumAantal?`<p class="rc-tv-sub">📸 Het avondalbum met ${d.rc.albumAantal} momenten staat klaar — de partyleader opent het zo.</p>`:""}
     </div>`;
    return;
   }
   const p=tvPrompt(g);
   let midden="";
   if(g.id==="pano"&&g.current?.imgHoog)
    midden=`<img class="rc-tv-pano" src="${esc(g.current.imgHoog)}" alt="360-graden foto van de te raden plek">`;
   else if(g.id==="draw"){
    const strokes=g.revealed||tvStrokes.length?tvStrokes:(g.strokes||[]);
    const lijnen=(strokes.length?strokes:(g.strokes||[])).map(st=>
     `<polyline fill="none" stroke="${esc(st.color||"#202331")}" stroke-width="${Math.max(2,(st.width||4)/2)}" `+
     `stroke-linecap="round" points="${(st.points||[]).map(pt=>(pt[0]*400).toFixed(1)+","+(pt[1]*300).toFixed(1)).join(" ")}"/>`).join("");
    midden=`<svg class="rc-tv-tekening" viewBox="0 0 400 300" role="img" aria-label="Live tekening">${lijnen}</svg>`;
   }
   const opties=(g.options||[]).length&&!g.revealed
    ?`<div class="rc-tv-opties">${g.options.map(o=>
      `<span class="rc-tv-optie">${esc(typeof o==="string"?o:o.text||o)}</span>`).join("")}</div>`:"";
   const uitslag=g.revealed&&g.rbOnthulling?.keuzes?.length
    ?`<div class="rc-tv-uitslag">${g.rbOnthulling.keuzes.slice(0,8).map(k=>
      `${k.correct?"✅":"❌"} <b>${esc(k.naam)}</b>: ${esc(k.keuze)}${k.punten?" · +"+k.punten:""}`).join("<br>")}</div>`:"";
   tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
    <p class="rc-tv-sub">${esc(SPEL_NAMEN[g.id]||"")} · ronde ${(g.round??0)+1}${g.total?" / "+g.total:""}</p>
    <h2>${esc(p.groot)}</h2>
    ${p.sub?`<p class="rc-tv-sub">${esc(p.sub)}</p>`:""}
    ${midden}${opties}${uitslag}
    ${!g.revealed&&g.endsAt?`<div class="rc-tv-timer" id="rcTvTimer"></div>
     <p class="rc-tv-sub">${g.doneCount??0} van ${g.doneTotal??(g.participants||[]).length} klaar</p>`:""}
    </div>`;
   if(!g.revealed&&g.endsAt){
    const tick=()=>{
     const el=document.getElementById("rcTvTimer");if(!el)return;
     el.textContent=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
    };
    tick();tvTimer=setInterval(tick,250);
   }
   if(g.id!=="draw")tvStrokes=[];
  }
  const beginCode=(params.get("kamer")||"").toUpperCase();
  if(/^[A-HJ-NP-Z]{4}$/.test(beginCode))tvVerbind(beginCode);
  else tvVraagCode();
  return; // tv doet verder niets: geen lobby, geen knoppen
 }

 // ---------- Telefoon: lobby-strip (geo-modi + tv-link) ----------
 const strip=document.createElement("section");
 strip.id="rcStrip";
 strip.setAttribute("aria-label","Waar ben ik-modus en tv-scherm");
 const MODI=[["nl","🇳🇱 Nederland"],["europa","🇪🇺 Europa"],["wereld","🌍 Wereld"]];
 const NIVEAUS=[["makkelijk","😊 Makkelijk"],["normaal","😐 Normaal"],["moeilijk","🥵 Moeilijk"]];
 strip.innerHTML=`<div class="rc-kop">🌍 Waar ben ik? — modus</div>
  <div class="rc-chips" id="rcModi">${MODI.map(([id,label])=>
   `<button type="button" class="rc-chip" data-rc-modus="${id}" aria-pressed="false">${label}</button>`).join("")}</div>
  <div class="rc-chips" id="rcNiveaus">${NIVEAUS.map(([id,label])=>
   `<button type="button" class="rc-chip" data-rc-niveau="${id}" aria-pressed="false">${label}</button>`).join("")}</div>
  <div class="rc-chips" id="rcBeweging">
   <button type="button" class="rc-chip" data-rc-beweging="bewegen" aria-pressed="false">🚶 Bewegen</button>
   <button type="button" class="rc-chip" data-rc-beweging="vast" aria-pressed="false">🚫 Niet bewegen</button></div>
  <p class="rc-sub" id="rcModusUitleg"></p>
  <div class="rc-kop">📺 Tv aan tafel?</div>
  <p class="rc-sub">Open de tv-modus op een groot scherm: iedereen ziet het spel, de stand en straks het avondalbum. De tv speelt niet mee en ziet geen geheimen.</p>
  <div class="rc-chips">
   <button type="button" class="rc-chip" id="rcTvLink">📺 Kopieer tv-link</button>
   <button type="button" class="rc-chip" id="rcTvOpen">↗️ Open tv-modus</button>
  </div>`;
 try{$("panel-home")?.appendChild(strip)}catch(e){}
 const tvUrl=()=>location.origin+location.pathname+"?tv=1&kamer="+(room||"");
 strip.querySelectorAll("[data-rc-modus]").forEach(b=>
  b.onclick=()=>send("rcPanoKeuze",{modus:b.dataset.rcModus}));
 strip.querySelectorAll("[data-rc-niveau]").forEach(b=>
  b.onclick=()=>send("rcPanoKeuze",{niveau:b.dataset.rcNiveau}));
 strip.querySelectorAll("[data-rc-beweging]").forEach(b=>
  b.onclick=()=>send("rcPanoKeuze",{beweging:b.dataset.rcBeweging}));
 $("rcTvLink").onclick=async()=>{
  try{await navigator.clipboard.writeText(tvUrl());
   $("rcTvLink").textContent="✓ Tv-link gekopieerd";
   setTimeout(()=>$("rcTvLink").textContent="📺 Kopieer tv-link",2500);
  }catch(e){$("rcTvLink").textContent=tvUrl()}
 };
 $("rcTvOpen").onclick=()=>window.open(tvUrl(),"_blank");

 // ---------- Telefoon: album-overlay ----------
 const albumOverlay=document.createElement("div");
 albumOverlay.id="rcAlbum";
 albumOverlay.setAttribute("role","dialog");
 albumOverlay.setAttribute("aria-label","Avondalbum");
 document.body.appendChild(albumOverlay);
 let albumSleutel="";
 function toonAlbum(d){
  const rc=d.rc||{};
  const open=!!rc.albumOpen&&(rc.album||[]).length>0;
  albumOverlay.classList.toggle("rc-open",open);
  if(!open){albumSleutel="";return}
  const sleutel=(rc.albumIndex||0)+":"+rc.album.length+":"+(rc.album[rc.albumIndex]?.id||"");
  if(sleutel===albumSleutel)return;
  albumSleutel=sleutel;
  const me=(d.players||[]).find(p=>p.id===playerId);
  const host=!!me?.host;
  const moment=rc.album[rc.albumIndex||0];
  albumOverlay.innerHTML=`<div class="rc-album-kaart">
   ${albumMomentHtml(moment)}
   <div class="rc-album-voortgang">📸 Avondalbum · ${(rc.albumIndex||0)+1} / ${rc.album.length}</div>
   <div class="rc-album-nav">
    ${host?`<button type="button" class="secondary" id="rcAlbumVorige" ${(rc.albumIndex||0)===0?"disabled":""}>⬅️ Vorige</button>
    <button type="button" id="rcAlbumVolgende" ${(rc.albumIndex||0)>=rc.album.length-1?"disabled":""}>Volgende ➡️</button>`
    :`<span class="rc-album-detail">De partyleader bladert door het album…</span>`}
   </div>
   <div class="rc-album-nav">
    <button type="button" class="secondary" id="rcAlbumDeel">🔗 Deel album</button>
    ${host?`<button type="button" class="secondary" id="rcAlbumSluit">Sluiten ✕</button>`:""}
   </div></div>`;
  $("rcAlbumVorige")?.addEventListener("click",()=>send("rcAlbum",{actie:"vorige"}));
  $("rcAlbumVolgende")?.addEventListener("click",()=>send("rcAlbum",{actie:"volgende"}));
  $("rcAlbumSluit")?.addEventListener("click",()=>send("rcAlbum",{actie:"sluit"}));
  $("rcAlbumDeel")?.addEventListener("click",async()=>{
   const tekst=albumDeelTekst(state);
   try{
    if(navigator.share){await navigator.share({title:"Avondalbum van de Feesthal",text:tekst});return}
    throw new Error("geen share");
   }catch(e){
    try{await navigator.clipboard.writeText(tekst);
     $("rcAlbumDeel").textContent="✓ Album gekopieerd";
    }catch(e2){}
   }
  });
 }

 // ---------- Telefoon: status verwerken ----------
 const rcBaseRenderState=renderState;
 renderState=function(d){
  rcBaseRenderState(d);
  try{
   const rc=d.rc||{};
   const me=(d.players||[]).find(p=>p.id===playerId);
   const host=!!me?.host;
   strip.querySelectorAll("[data-rc-modus]").forEach(b=>{
    const gekozen=b.dataset.rcModus===(rc.panoModus||"wereld");
    b.classList.toggle("gekozen",gekozen);
    b.setAttribute("aria-pressed",String(gekozen));
    b.disabled=!host;
   });
   strip.querySelectorAll("[data-rc-niveau]").forEach(b=>{
    const gekozen=b.dataset.rcNiveau===(rc.panoNiveau||"normaal");
    b.classList.toggle("gekozen",gekozen);
    b.setAttribute("aria-pressed",String(gekozen));
    b.disabled=!host;
   });
   strip.querySelectorAll("[data-rc-beweging]").forEach(b=>{
    const gekozen=b.dataset.rcBeweging===(rc.panoBeweging||"bewegen");
    b.classList.toggle("gekozen",gekozen);
    b.setAttribute("aria-pressed",String(gekozen));
    b.disabled=!host;
   });
   $("rcModusUitleg").textContent={
    nl:"Pins in en rond Nederland, punten op NL-schaal: 90 km ernaast is al flink mis. De kaart start op Nederland.",
    europa:"Alleen Europese plekken, punten op Europa-schaal. De kaart start op Europa.",
    wereld:"Alle plekken wereldwijd, punten op wereldschaal. De kaart start op de wereldbol.",
   }[rc.panoModus||"wereld"]+(host?"":" Alleen de partyleader kiest de modus.");
   toonAlbum(d);
   const g=d.game,box=$("gameContent");
   // Albumknop op het podium
   if(g?.id==="podium"&&box&&!box.querySelector("#rcAlbumKnop")&&(rc.albumAantal||0)>0){
    const knop=document.createElement("button");
    knop.type="button";knop.id="rcAlbumKnop";
    knop.textContent=host
     ?"📸 Open het avondalbum ("+rc.albumAantal+" momenten)"
     :"📸 Avondalbum: "+rc.albumAantal+" momenten (de partyleader opent het)";
    knop.disabled=!host;
    knop.onclick=()=>send("rcAlbum",{actie:"open"});
    box.appendChild(knop);
   }
   // Progressieve hints in Teken & Raad en Wereldraadsel
   if(g&&box&&!g.revealed&&(g.hintMask||g.letterHint)){
    let hint=$("rcHint");
    if(!hint){
     hint=document.createElement("div");hint.id="rcHint";
     hint.setAttribute("aria-live","polite");
     box.prepend(hint);
    }
    hint.innerHTML=g.hintMask
     ?"💡 "+esc(g.hintMask.mask)+
      `<span class="rc-hint-sub">${g.hintMask.letters} letters`+
      (g.hintMask.volgendeHint?" · "+esc(g.hintMask.volgendeHint):"")+"</span>"
     :"💡 "+esc(g.letterHint);
   }else $("rcHint")?.remove();
  }catch(e){}
 };
}
const RONDE_C_JS="("+rondeCClient.toString()+")();";
