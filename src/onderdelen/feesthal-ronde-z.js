// ============================================================
// FEESTHAL ronde Z (scriptversie au): Franks feedback.
// - Geen code in de topbalk: die staat al groot in de lobby.
// - Startscherm privé: geen onthouden/vooraf ingevulde code.
// - Feestdagbanner zonder vraag/groet-knoppen.
// - Henk de Hausmeister: presentator-bot met af en toe een
//   gespreksstarter in de chat, feestdag-bewust, niet spammen,
//   door de partyleader uit te zetten in Leader.
// - Lobby: geen lege balk/tafelkaart met "Verbinden..." als
//   iedereen al verbonden is.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

const RZ_STARTERS=[
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie aan tafel heeft de sterkste blufpokerface?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wat is jullie beste zaterdagavond-herinnering?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: bitterballen, oliebollen of frikandellen — kies één kampioen.",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie zou in Klazienaveen het beste de weg weten zonder kaart?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: welke geheime-zender-plaat moet vanavond zeker voorbij komen?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie tekent het slechtst, maar met het meeste zelfvertrouwen?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: als Bruno aan tafel zat, welk spel zou hij winnen?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wat is de meest nutteloze superkracht aan deze tafel?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie heeft het beste excuus als hij of zij verliest?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: proost even op degene links van je — waarom verdient die het?",
];
const RZ_FEEST_STARTERS={
 oudennieuw:[
  "🎆 Henk de Hausmeister, droogjes: oliebollen met of zonder krenten?",
  "🎆 Henk de Hausmeister, droogjes: wat was jullie hoogtepunt van dit jaar?",
  "🎆 Henk de Hausmeister, droogjes: welk goede voornemen sneuvelt als eerste?",
 ],
 kerst:[
  "🎄 Henk de Hausmeister, droogjes: kerststol met of zonder spijs?",
  "🎄 Henk de Hausmeister, droogjes: wie aan tafel kiest de beste cadeaus?",
 ],
 advent:[
  "🕯️ Henk de Hausmeister, droogjes: wanneer gaat bij jullie de kerstboom staan?",
 ],
 sinterklaas:[
  "🎁 Henk de Hausmeister, droogjes: pepernoten of kruidnoten — en ja, er is verschil!",
  "🎁 Henk de Hausmeister, droogjes: mooiste surprise die je ooit kreeg?",
 ],
 pasen:[
  "🐣 Henk de Hausmeister, droogjes: wie vindt de paaseieren het snelst?",
  "🐣 Henk de Hausmeister, droogjes: wat hoort echt op de paasbrunchtafel?",
 ],
 pinksteren:[
  "🕊️ Henk de Hausmeister, droogjes: wat doe je het liefst met een lang weekend?",
 ],
 hemelvaart:[
  "☁️ Henk de Hausmeister, droogjes: dauwtrappen of uitslapen?",
 ],
 driekoningen:[
  "👑 Henk de Hausmeister, droogjes: wie aan tafel zou de beste koning zijn?",
 ],
 goedvrijdag:[
  "🕯️ Henk de Hausmeister, droogjes: waar ben je deze week dankbaar voor?",
 ],
};

function rzFeestSleutel(nu=new Date()){
 // Nederlandse datum, korte aanloop zoals in ronde N/S.
 let dag,maand,jaar;
 try{
  const delen=new Intl.DateTimeFormat("en-CA",{
   timeZone:"Europe/Amsterdam",year:"numeric",month:"2-digit",day:"2-digit",
  }).formatToParts(nu);
  const v=t=>Number(delen.find(d=>d.type===t)?.value);
  jaar=v("year");maand=v("month");dag=v("day");
 }catch(e){
  jaar=nu.getFullYear();maand=nu.getMonth()+1;dag=nu.getDate();
 }
 const md=(m,d)=>maand===m&&dag===d;
 if(md(12,27)||md(12,28)||md(12,29)||md(12,30)||md(12,31)||md(1,1))return"oudennieuw";
 if(md(12,24)||md(12,25)||md(12,26))return"kerst";
 if(maand===12&&dag>=16&&dag<=23)return"advent";
 if((maand===11&&dag>=28)||(maand===12&&dag<=5))return"sinterklaas";
 if(md(1,4)||md(1,5)||md(1,6))return"driekoningen";
 // Pasen (computus), alleen korte aanloop/dagen zelf.
 const a=jaar%19,b=Math.floor(jaar/100),c=jaar%100,d=Math.floor(b/4),e=b%4,
  f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
  h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
  l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
  pm=Math.floor((h+l-7*m+114)/31),pd=((h+l-7*m+114)%31)+1;
 const vandaag=Date.UTC(jaar,maand-1,dag);
 const pasen=Date.UTC(jaar,pm-1,pd);
 const verschil=Math.round((vandaag-pasen)/864e5);
 if(verschil===-2)return"goedvrijdag";
 if(verschil>=-1&&verschil<=1)return"pasen";
 if(verschil>=37&&verschil<=39)return"hemelvaart";
 if(verschil>=47&&verschil<=50)return"pinksteren";
 return null;
}

FeesthalRoom.prototype.mrFeesthalSay=function(text){
 const m={id:"henk-hausmeister",name:"Henk de Hausmeister",text,at:Date.now()};
 this.data.chat=[...(this.data.chat||[]),m].slice(-40);
 this.broadcast({type:"chat",message:m});
 return m;
};

FeesthalRoom.prototype.mrFeesthalCheck=async function(nu=Date.now()){
 const d=this.data;
 if(!d||d.mrFeesthal===false)return false;
 if(d.game&&d.game.id!=="podium")return false;
 if(this.connectedIds().length<2)return false;
 const laatsteBot=d.mrFeesthalLaatste||0;
 const chat=d.chat||[];
 const laatsteChat=chat.length?chat[chat.length-1].at||0:0;
 // Niet spammen: eerste starter pas als de lobby even staat,
 // daarna hooguit elke 5 minuten en alleen als de chat stil is.
 if(!laatsteBot&&nu-(d.createdAt||nu)<45000)return false;
 if(laatsteBot&&nu-laatsteBot<5*60*1000)return false;
 if(laatsteChat&&nu-laatsteChat<90*1000)return false;
 const sleutel=rzFeestSleutel(new Date(nu));
 const pool=[...(RZ_FEEST_STARTERS[sleutel]||[]),...RZ_STARTERS];
 let idx=Number.isInteger(d.mrFeesthalIndex)?d.mrFeesthalIndex:0;
 const tekst=pool[idx%pool.length];
 d.mrFeesthalIndex=idx+1;
 d.mrFeesthalLaatste=nu;
 this.mrFeesthalSay(tekst);
 await this.save();
 return true;
};

const rzBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 if(p&&(p.type==="mrFeesthalCheck"||p.type==="mrFeesthalToggle")){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  const me=this.data?.players?.[id];
  if(!me)return;
  if(p.type==="mrFeesthalToggle"){
   if(!me.host)return;
   this.data.mrFeesthal=p.value!==false;
   if(this.data.mrFeesthal)this.data.mrFeesthalLaatste=Date.now()-4*60*1000;
   await this.commit();
   return;
  }
  // Alleen de host-client tikt de bot aan; de server bewaakt
  // cooldown, spelstand en schakelaar.
  if(me.host)await this.mrFeesthalCheck();
  return;
 }
 return rzBaseHandle.call(this,ws,raw);
};

const rzBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rzBaseState.call(this,viewerId);
 m.mrFeesthal=this.data?.mrFeesthal!==false;
 return m;
};

function rondeZClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 const st=document.createElement("style");st.id="rzStijl";
 st.textContent=`
 /* Topbalk zonder code: alleen home/geluid/trillen/fullscreen/kruisje.
    De code staat al groot in de lobbykaart eronder. */
 html body #codeBar #cbCode{display:none!important}
 html body #codeBar{justify-content:flex-end!important;gap:6px!important}
 html body #codeBar #lqStartKnop{margin-right:auto!important}
 /* Warm welkom + echt 2 schermen: scherm 1 alleen welkom,
    code/Deel/QR, spelkeuze/avond en compacte banner.
    Spelers/scores staan aan tafel/podium; instellingen in Leader. */
 #rzWelkom{padding:14px 16px 4px;text-align:center}
 #rzWelkom h2{margin:0;font-size:clamp(24px,7vw,34px);line-height:1.08}
 #rzWelkom p{margin:6px 0 0;opacity:.92}
 html body.ru-lobby #panel-home>.es-segment,
 html body.ru-lobby #panel-home>.es-pane,
 html body.ru-lobby #panel-home>#rbVoor{display:none!important}
 html body.ru-lobby #rnFeest{padding:8px 12px!important}
 /* Code één keer: groot op scherm 1, niet nog eens in tafelblad. */
 html body.ru-lobby #lqTafelBlad .lq-tafelcode,
 html body.ru-lobby #lqTafelBlad #lqTafelCode{display:none!important}
 /* Feestdagbanner zonder vraag/groet-knoppen */
 html body #rnFeest .rn-knoppen{display:none!important}
 /* Startscherm privé: join alleen na tik op kamercode-knop
    of via een echte join-link. */
 html body:not(.rz-join-open) #setup #joinBox{display:none!important}
 .rz-verberg{display:none!important}
 /* Henk de Hausmeister-schakelaar in Leader */
 #rzBot{display:flex;gap:10px;align-items:center;justify-content:space-between;
  padding:12px 14px;border-radius:14px;margin:10px 0;
  border:1px solid rgba(255,255,255,.22)}
 #rzBot button{min-height:44px;white-space:nowrap}
 /* Echte visuele tafel terug als hart van het lobby-onder-scherm:
    ovaal blad, stoelen rondom, code in het midden. */
 html body.ru-lobby #lqTafelKaart{display:flex!important;flex-direction:column!important;
  min-height:calc(var(--app-hoogte,100svh) - 245px)!important}
 html body.ru-lobby #lqTafel{flex:1 1 auto!important;
  height:auto!important;min-height:430px!important;
  margin:34px 2px 18px!important;overflow:visible!important}
 html body.ru-lobby #lqTafelBlad{left:20%!important;right:20%!important;
  top:23%!important;bottom:23%!important;border-radius:50%!important}
 html body.ru-lobby .lq-stoel{width:min(92px,26%)!important;z-index:3!important}
 html body.ru-lobby .lq-label{max-width:92px!important}
 html body.ru-lobby #lqTafel.lq-veel .lq-stoel{width:76px!important}
 html body.ru-lobby #lqTafel.lq-veel .lq-label{max-width:78px!important}
 @media (max-height:700px){
  html body.ru-lobby #lqTafel{min-height:390px!important;margin-top:28px!important}
 }
 `;
 document.head.appendChild(st);

 // Privé start: onthouden code wissen en veld leeg houden,
 // tenzij de speler via een join-link binnenkomt.
 function priveStart(){
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  const params=new URLSearchParams(location.search||"");
  const viaLink=/^[A-HJ-NP-Z]{4}$/.test((params.get("kamer")||params.get("code")||"").toUpperCase());
  const veld=$("roomcode");
  if(veld&&!viaLink&&document.body.hasAttribute("data-inroom")===false){
   // Alleen wissen zolang de gebruiker zelf nog niets typte.
   if(!veld.dataset.rzGetypt)veld.value="";
  }
  if(viaLink)document.body.classList.add("rz-join-open");
  const kop=document.querySelector("#joinBox h2");
  if(kop)kop.textContent="Kamercode invoeren";
  const join=$("join");
  if(join)join.textContent="Meedoen";
 }
 const veld=$("roomcode");
 veld?.addEventListener?.("input",()=>{veld.dataset.rzGetypt="1"});
 const toon=$("showJoin");
 if(toon&&!toon.dataset.rz){
  toon.dataset.rz="1";
  toon.addEventListener("click",()=>{
   document.body.classList.add("rz-join-open");
   $("joinBox")?.classList.remove("hidden");
   setTimeout(()=>$("roomcode")?.focus?.(),80);
  });
 }
 priveStart();

 // Lobby opruimen: geen lege balk boven Kies een spel en geen
 // tafelkaart die "Verbinden..." zegt terwijl we verbonden zijn.
 function lobbySchoon(){
  const home=$("panel-home");
  if(home&&!$("rzWelkom")){
   const w=document.createElement("div");w.id="rzWelkom";
   w.innerHTML=`<h2>Welkom aan tafel 🍺</h2>
    <p>Schuif aan, deel de code en kies samen een spel.</p>`;
   home.prepend(w);
  }
  if(home){
   qsa(":scope > .card,:scope > section,:scope > div",home).forEach(el=>{
    if(el.id==="lqTafelKaart"||el.id==="rnFeest"||el.id==="uxKiesSpel")return;
    const tekst=(el.textContent||"").trim();
    const heeftKnop=!!el.querySelector("button,input,select");
    if(!tekst&&!heeftKnop)el.classList.add("rz-verberg");
    else if(el.classList.contains("rz-verberg")&&tekst)
     el.classList.remove("rz-verberg");
   });
  }
  const hint=$("lqTafelHint");
  const verbonden=document.body.hasAttribute("data-inroom");
  if(hint&&verbonden&&/Verbinden met de kamer/.test(hint.textContent||"")){
   hint.textContent="Iedereen die binnenkomt, schuift hier aan.";
   $("lqTafelKaart")?.classList.remove("lq-laden");
   const sub=$("lqTafelSub");
   if(sub&&/Verbinden/.test(sub.textContent||""))
    sub.textContent="Aan tafel";
  }
  // Bannerknoppen ook echt uit de DOM halen als ze nog bestaan.
  qsa("#rnVraag,#rnGroet").forEach(b=>b.remove());
  // Tafelkaart altijd zichtbaar in lobby-home, onder join/spelkeuze.
  const tafelKaart=$("lqTafelKaart");
  if(home&&tafelKaart&&tafelKaart.parentElement===home){
   tafelKaart.classList.remove("rz-verberg","hidden");
   const anker=$("rbVoor")||$("avondKaart")||$("uxKiesSpel");
   if(anker&&anker.parentElement===home&&
      tafelKaart.compareDocumentPosition(anker)&Node.DOCUMENT_POSITION_FOLLOWING)
    anker.after(tafelKaart);
  }
 }
 lobbySchoon();

 // Henk de Hausmeister-schakelaar in Leader (alleen host kan wijzigen;
 // niet-hosts zien de stand, knop uitgeschakeld).
 function botSchakelaar(){
  const kaart=document.querySelector("#panel-admin .card");
  if(!kaart)return;
  let rij=$("rzBot");
  if(!rij){
   rij=document.createElement("div");rij.id="rzBot";
   rij.innerHTML=`<span><b>Henk de Hausmeister</b><br>
    <span class="hint">Huisbaas-bot die droogjes af en toe een
    gespreksstarter in de chat zet. Niet tijdens een spel.</span></span>
    <button type="button" id="rzBotKnop" aria-pressed="true">Aan</button>`;
   kaart.appendChild(rij);
   $("rzBotKnop").onclick=()=>{
    const aan=$("rzBotKnop").getAttribute("aria-pressed")!=="true";
    if(typeof send==="function")send("mrFeesthalToggle",{value:aan});
   };
  }
  const aan=typeof state==="undefined"||!state||state.mrFeesthal!==false;
  const knop=$("rzBotKnop");
  if(knop){
   knop.textContent=aan?"Aan ✓":"Uit";
   knop.setAttribute("aria-pressed",aan?"true":"false");
   knop.disabled=!document.body.hasAttribute("data-host");
   knop.title=knop.disabled?"Alleen de partyleader kan dit wijzigen":"";
  }
 }
 botSchakelaar();

 // Host-client tikt periodiek; server beslist of Henk de Hausmeister
 // iets zegt (cooldown, alleen lobby/podium, chat stil).
 setInterval(()=>{
  priveStart();lobbySchoon();botSchakelaar();
  if(document.hidden)return;
  if(!document.body.hasAttribute("data-host"))return;
  if(!document.body.hasAttribute("data-inroom"))return;
  if(document.body.hasAttribute("data-ingame"))return;
  if(typeof send==="function")send("mrFeesthalCheck");
 },30000);
}
const RONDE_Z_JS="("+rondeZClient.toString()+")();";
