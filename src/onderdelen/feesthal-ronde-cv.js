// ============================================================
// RONDE CV — Franks bugs 30-12 (script cv).
// 1. Verkeerde kamercode: na een mislukte join bleef het
//    codeveld onbereikbaar (foutmelding scrollde het scherm
//    naar de karakterkaart, codeveld onder de CTA-balk), dus
//    de code was niet te wijzigen. Nu: fout bij de code,
//    veld open + geselecteerd + focus, direct corrigeren.
// 2. Vastlopen zodra iemand joint: join geeft een burst
//    (state + chatgeschiedenis + Henk + commit-state) en
//    elke state rendert door ~79 lagen, ook identieke
//    states (serverNow maakte elke signatuur anders, dus
//    de AR-dedupe greep nooit). Nu dedupeert de buitenste
//    laag op inhoud zonder serverNow; thema alleen
//    toepassen als het echt verandert.
// 3. Thema: startscherm altijd standaard oranje. In een
//    kamer geldt de keuze van de partyleader voor
//    iedereen (settings.global.kamerThema, server bewaakt
//    host + whitelist). Host-keuze wordt onthouden als
//    voorkeur voor de volgende keer dat hij host is.
// Alleen Waar ben ik? / Teken & Raad / Mr White, telefoon.
// ============================================================

// ---------- Server: kamerthema alleen door de host ----------
const CV_THEMAS=["oranje","paars","ijs","groen","roze","goud",
 "nl","de","il","be","fr","it","es","eng","us","br","jp","gr",
 "se","ie","ua","kerst","sinterklaas","pasen","koningsdag","oudennieuw"];
const cvBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 if(p&&p.type==="kamerThema"){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  const me=this.data?.players?.[id];
  if(!me||!me.host)return;
  if(!CV_THEMAS.includes(p.thema))return;
  this.data.settings=this.data.settings||{};
  this.data.settings.global=this.data.settings.global||{};
  if(this.data.settings.global.kamerThema===p.thema)return;
  this.data.settings.global.kamerThema=p.thema;
  return this.commit();
 }
 return cvBaseHandle.call(this,ws,raw);
};

function rondeCvClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 const KLEUR={oranje:["#ff8c1a","#e85d04"],paars:["#a855f7","#6d28d9"],
  ijs:["#38bdf8","#2563eb"],groen:["#34d399","#059669"],
  roze:["#f472b6","#db2777"],goud:["#f5c451","#b8860b"],
  nl:["#ae1c28","#21468b"],de:["#ffce00","#dd0000"],
  il:["#4d8dff","#0038b8"],be:["#fdda24","#ef3340"],
  fr:["#4d7cff","#ef4135"],it:["#2fbf71","#cd212a"],
  es:["#c60b1e","#ffc400"],eng:["#ffffff","#ce1124"],
  us:["#5b8cff","#b22234"],br:["#009739","#ffdf00"],
  jp:["#ffffff","#bc002d"],gr:["#0d5eaf","#ffffff"],
  se:["#006aa7","#fecc02"],ie:["#169b62","#ff883e"],
  ua:["#0057b7","#ffd700"],
  kerst:["#16804a","#b52335"],sinterklaas:["#bf1e2e","#d9a628"],
  pasen:["#ad83d4","#e9839c"],koningsdag:["#ff7a00","#21468b"],
  oudennieuw:["#8b5cf6","#0ea5e9"]};
 const OUD={neon:"paars",tropisch:"groen",middernacht:"ijs"};
 const leesPref=()=>{try{return JSON.parse(
  localStorage.getItem("feesthal-voorkeuren")||"{}")}catch(e){return{}}};
 const prefThema=()=>{
  const t=OUD[leesPref().thema]||leesPref().thema;
  return KLEUR[t]?t:"oranje";
 };
 const inKamer=()=>document.body.hasAttribute("data-inroom")
  ||($("lobby")&&!$("lobby").classList.contains("hidden"));
 let huidigThema=null,hostVerstuurdVoor="";
 // Thema alleen aanraken als het echt verandert: geen
 // class/aria-mutaties bij elke state (observer-rust).
 const zetThema=(id)=>{
  const thema=KLEUR[id]?id:"oranje";
  if(thema===huidigThema
   &&document.body.dataset.liquidThema===thema)return;
  huidigThema=thema;
  document.body.dataset.liquidThema=thema;
  document.body.style.setProperty?.("--ux-b1",KLEUR[thema][0]);
  document.body.style.setProperty?.("--ux-b2",KLEUR[thema][1]);
  qsa("[data-lq-thema]").forEach(b=>{
   const aan=b.dataset.lqThema===thema;
   b.classList.toggle("gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
  });
 };
 const themaNoot=()=>{
  const acc=$("uxAccenten");
  const noot=acc?.previousElementSibling;
  if(noot&&!/partyleader kiest/.test(noot.textContent||""))
   noot.textContent="De partyleader kiest het thema voor iedereen aan tafel.";
 };
 // Startscherm: altijd standaard oranje, ongeacht voorkeur.
 zetThema("oranje");themaNoot();

 // Thema-kiezer: host kiest voor de kamer, anderen volgen.
 document.addEventListener("click",e=>{
  const knop=e.target?.closest?.("[data-lq-thema]");
  if(!knop||!inKamer())return;
  const me=(typeof state!=="undefined"?state?.players:[])
   ?.find?.(p=>p.id===playerId);
  if(!me?.host){
   // Niet-host: keuze van de partyleader blijft staan.
   e.preventDefault();e.stopPropagation();
   e.stopImmediatePropagation?.();
   try{window.__fhToast?.("Thema",
    "De partyleader kiest het thema voor iedereen.",
    {duur:2600})}catch(err){}
   return;
  }
  const thema=knop.dataset.lqThema;
  if(!KLEUR[thema])return;
  // Voorkeur onthouden voor de volgende keer hosten; de
  // liquid-handler doet dat ook, dit is het vangnet.
  try{const pref=leesPref();pref.thema=thema;
   localStorage.setItem("feesthal-voorkeuren",
    JSON.stringify(pref))}catch(err){}
  zetThema(thema);
  if(typeof send==="function")send("kamerThema",{thema});
 },true);

 // Terug naar start (verlaten/home): weer oranje.
 document.addEventListener("click",e=>{
  if(e.target?.closest?.("#leave,#lqStartJa"))
   setTimeout(()=>{if(!inKamer())zetThema("oranje")},80);
 },true);
 if(window.MutationObserver){
  new MutationObserver(()=>{
   if(!inKamer())zetThema("oranje");
  }).observe(document.body,{attributes:true,
   attributeFilter:["data-inroom"]});
 }

 // ---------- State: dedupe + kamerthema ----------
 try{
  const basis=(typeof renderState==="function")?renderState:null;
  if(basis&&!window.__cvState){
   window.__cvState=true;
   let vorigeSig=null;
   renderState=function(d){
    let sig=null;
    try{
     const kop={...d};delete kop.serverNow;
     sig=JSON.stringify(kop);
    }catch(e){}
    const me=(d?.players||[]).find(p=>p.id===playerId);
    const kamerThema=d?.settings?.global?.kamerThema;
    // Host met nog geen kamerthema: voorkeur wordt de
    // kamerkeuze (één keer per kamer).
    if(me?.host&&!kamerThema&&typeof room!=="undefined"&&room
     &&hostVerstuurdVoor!==room&&typeof send==="function"){
     hostVerstuurdVoor=room;
     send("kamerThema",{thema:prefThema()});
    }
    if(sig&&sig===vorigeSig){
     // Identieke state: niet opnieuw door alle lagen.
     zetThema(kamerThema||(me?.host?prefThema():"oranje"));
     return;
    }
    vorigeSig=sig;
    const uit=basis(d);
    // Na alle lagen (liquid zet lokale voorkeur): kamer
    // wint, buiten kamer oranje.
    zetThema(kamerThema||(me?.host?prefThema():"oranje"));
    themaNoot();
    // Kiezer alleen voor de host bedienbaar in de kamer.
    qsa("[data-lq-thema]").forEach(b=>{
     b.disabled=!me?.host;
     b.title=me?.host?"":"Alleen de partyleader kiest het thema";
    });
    return uit;
   };
  }
 }catch(e){}

 // ---------- Verkeerde code: direct kunnen wijzigen ----------
 const css=document.createElement("style");css.id="cvCss";
 css.textContent=`
 #cvCodeFout{display:none;font-weight:800;color:#ffb4b4;
  background:rgba(120,20,20,.45);border:1px solid rgba(255,140,140,.6);
  border-radius:12px;padding:9px 12px;text-align:center}
 #cvCodeFout.cv-aan{display:block}
 html body.cv-join-fout #setup #joinBox{outline:2px solid rgba(255,140,140,.75)}`;
 document.head.appendChild(css);
 const toonCodeFout=(tekst)=>{
  const box=$("joinBox"),veld=$("roomcode");
  if(!box||!veld)return;
  document.body.classList.add(
   "rz-join-open","cm-join-open","cn-join-open","cv-join-fout");
  box.classList.remove("hidden");
  const balk=$("selCtaBalk");
  if(balk&&box.nextElementSibling!==balk)balk.before?.(box);
  let fout=$("cvCodeFout");
  if(!fout){
   fout=document.createElement("div");fout.id="cvCodeFout";
   fout.setAttribute?.("role","alert");
   box.appendChild(fout);
  }
  fout.textContent=tekst;
  fout.classList.add("cv-aan");
  const join=$("join");if(join)join.disabled=false;
  veld.disabled=false;veld.readOnly=false;
  box.scrollIntoView?.({behavior:"auto",block:"center"});
  setTimeout(()=>{
   try{veld.focus?.({preventScroll:true})}catch(e){veld.focus?.()}
   try{veld.select?.()}catch(e){}
  },60);
 };
 const wisCodeFout=()=>{
  document.body.classList.remove("cv-join-fout");
  $("cvCodeFout")?.classList?.remove("cv-aan");
 };
 $("roomcode")?.addEventListener?.("input",wisCodeFout);
 // Na een join-poging de uitkomst bewaken: fout of lang
 // hangen -> codeveld open, geselecteerd, wijzigen kan.
 document.addEventListener("click",e=>{
  const knop=e.target?.closest?.("#join");
  if(!knop||inKamer())return;
  const code=($("roomcode")?.value||"").trim().toUpperCase();
  if(!/^[A-HJ-NP-Z]{4}$/.test(code))return;
  wisCodeFout();
  const start=Date.now();
  const controleer=()=>{
   if(inKamer())return;
   const fout=($("error")?.textContent||"").trim();
   if(fout&&/kamer|code|bestaat|vol|serverlimiet/i.test(fout)){
    toonCodeFout(fout+" Controleer de code en probeer opnieuw.");
    return;
   }
   if(Date.now()-start>7000){
    toonCodeFout("Verbinden duurt lang. Controleer de code en probeer opnieuw.");
    return;
   }
   setTimeout(controleer,250);
  };
  setTimeout(controleer,250);
 },true);
}
const RONDE_CV_JS="("+rondeCvClient.toString()+")();";
