// ============================================================
// FEESTHAL UX: logische flow + visuele afwerking (alleen browser)
// - Technische labels weg, begrijpelijke status
// - Startscherm: eerst naam/karakter, dan nieuwe avond of code
// - Eén plek "Uiterlijk & voorkeuren": karakter, kleur, thema,
//   accent, geluid, animaties, grote tekst (+ voor de partyleader:
//   puntnaam, valuta, moeilijkheid — die gelden voor iedereen)
// - Partyleader-instellingen gegroepeerd met snelknoppen,
//   terugknop, grote tikdoelen en automatisch opslaan
// - Spellenbibliotheek in categorieën, hele kaart tikbaar
// - Oranje identiteit + 🇳🇱 blijft; persoonlijke thema's mogen
//   daarvan afwijken, alleen op je eigen telefoon
// ============================================================

function uxClient(){
 const PREF_KEY="feesthal-voorkeuren";
 let pref={thema:"oranje",accent:"#ff7a00",animaties:"aan",groteTekst:"uit",kleur:null};
 try{pref={...pref,...JSON.parse(localStorage.getItem(PREF_KEY)||"{}")}}catch(e){}
 const bewaarPref=()=>{try{
  // Vers lezen en mergen: het liquid-thema (incl. landen) wordt
  // elders gekozen en mag hier niet met een oude kopie worden
  // overschreven (thema sprong anders na herladen terug).
  const vers=JSON.parse(localStorage.getItem(PREF_KEY)||"{}");
  pref={...vers,...pref,thema:vers.thema||pref.thema};
  localStorage.setItem(PREF_KEY,JSON.stringify(pref));
 }catch(e){}};

 const st=document.createElement("style");
 st.textContent=`
 :root{--ux-b1:#ff9f2e;--ux-b2:#e85d04}
 body{font-family:ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif}
 body button{background:linear-gradient(135deg,var(--ux-b1),var(--ux-b2))!important;min-height:52px;font-size:16px;border-radius:16px;transition:transform .12s ease,filter .12s ease}
 body button:active{transform:scale(.97)}
 body button.secondary,body button.ghost{min-height:48px}
 body[data-ux-theme="neon"]{background:radial-gradient(ellipse at 50% -10%,#40306d,#111020 60%,#080914)!important;--gold:#70f0ff}
 body[data-ux-theme="tropisch"]{background:radial-gradient(ellipse at 50% -10%,#276a63,#132d35 60%,#0b1922)!important;--gold:#ffd36e}
 body[data-ux-theme="middernacht"]{background:radial-gradient(ellipse at 50% -10%,#2b2944,#141422 60%,#0a0a12)!important;--gold:#c8b7ff}
 body[data-ux-theme="goud"]{background:radial-gradient(ellipse at 50% -10%,#4a3a2a,#1d1a24 55%,#0e1018)!important;--gold:#edc477}
 .card{border-radius:24px;backdrop-filter:blur(6px)}
 .brand h1{letter-spacing:3px}
 .panel.active{animation:uxOp .28s ease}
 @keyframes uxOp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
 body[data-effects="off"] .panel.active{animation:none}
 .game-tile{cursor:pointer;border-radius:20px;transition:transform .12s ease,border-color .12s ease}
 .game-tile:active{transform:scale(.985)}
 .game-art{font-size:34px;min-width:56px;text-align:center}
 .choice{min-height:60px;font-size:17px;border-radius:16px}
 .choice.picked{outline:3px solid var(--gold);outline-offset:-3px}
 input,select{min-height:52px;font-size:16px;border-radius:14px}
 #roomcode{font-size:30px;font-weight:900;letter-spacing:10px;text-align:center;text-transform:uppercase}
 #name{font-size:18px;font-weight:700}
 .tabs{position:fixed;left:0;right:0;bottom:0;z-index:45;margin:0;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));
  background:#160b03e8;backdrop-filter:blur(10px);border-top:1px solid #5a3418;justify-content:space-around}
 .tab{flex:1;min-height:54px;font-size:14px;border-radius:14px}
 body[data-inroom]:not([data-ingame]) main{padding-bottom:110px}
 body[data-ingame] .tabs{display:none}
 .ux-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
 .ux-chip{flex:1;min-width:96px;min-height:52px;border-radius:14px;background:#2a1a0c!important;color:#ffe6c7!important;
  border:1px solid #7a4b1f!important;box-shadow:none!important;font-size:15px}
 .ux-chip.gekozen{outline:3px solid var(--gold);outline-offset:-3px}
 .ux-swatches{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0}
 .ux-swatch{width:48px;height:48px;min-height:48px;border-radius:50%!important;padding:0;box-shadow:inset 0 0 0 2px #fff5!important}
 .ux-swatch.gekozen{outline:3px solid #fff;outline-offset:2px}
 .ux-cat{margin:20px 0 4px;font-size:15px;letter-spacing:1px;text-transform:uppercase;color:var(--gold)}
 .ux-terug{width:auto!important;margin:0 0 10px}
 .setting-section{border-top:1px solid #5a341866;padding:16px 0 6px;margin-top:14px}
 .setting-section h3{font-size:19px;margin:0 0 4px}
 .ux-preview{display:flex;align-items:center;gap:14px;background:#ffffff14;border:1px solid #ffffff2a;border-radius:20px;padding:14px}
 .ux-preview .portrait{width:72px;height:72px}
 body.ux-groot{font-size:19px}
 body.ux-groot .hint,body.ux-groot .note{font-size:16px}
 body.ux-groot button{font-size:19px;min-height:60px}
 .podium-step{animation:uxPodium .6s ease both}
 @keyframes uxPodium{from{transform:scaleY(.2);transform-origin:bottom}to{transform:scaleY(1)}}
 body[data-effects="off"] .podium-step{animation:none}
 @media (prefers-reduced-motion:reduce){.panel.active,.podium-step{animation:none}button{transition:none}}
 `;
 document.head.appendChild(st);

 function pasVoorkeurenToe(){
  document.body.dataset.uxTheme=pref.thema;
  document.body.style.setProperty?.("--ux-b1",pref.accent);
  document.body.style.setProperty?.("--ux-b2",pref.accent);
  document.body.classList.toggle("ux-groot",pref.groteTekst==="aan");
  if(pref.animaties==="uit")document.body.dataset.effects="off";
  else if(state?.settings?.global?.celebrations!=="off")document.body.dataset.effects="on";
 }
 pasVoorkeurenToe();

 // ---------- Startscherm: naam/karakter eerst, dan pas de keuze ----------
 const setup=$("setup"),hero=setup.querySelector(".hero"),joinBox=$("joinBox");
 const karakterKaart=[...setup.children].find(el=>el!==hero&&el!==joinBox);
 if(karakterKaart&&hero){
  setup.append(karakterKaart,hero,joinBox); // volgorde: wie ben je -> wat wil je -> code
  hero.querySelector("h2").textContent="Klaar voor de spelavond? 🍺";
  const p=hero.querySelector("p");
  if(p)p.textContent="Start een nieuwe avond en deel de code, of spring bij je vrienden naar binnen met hun code.";
  $("create").textContent="✦ Start een nieuwe spelavond";
  $("showJoin").textContent="Ik heb een kamercode";
 }
 joinBox.classList.remove("hidden");
 $("showJoin").onclick=()=>{
  joinBox.scrollIntoView?.({behavior:"smooth",block:"center"});
  setTimeout(()=>$("roomcode").focus?.(),350);
 };
 // Naam en karakter onthouden op dit toestel
 const bewaardeNaam=localStorage.getItem("feesthal-naam");
 if(bewaardeNaam&&!$("name").value)$("name").value=bewaardeNaam;
 const bewaardAvatar=localStorage.getItem("feesthal-avatar");
 if(bewaardeNaam&&bewaardAvatar&&AVATARS.some(a=>a.id===bewaardAvatar)){
  selectedAvatar=bewaardAvatar;
  document.querySelectorAll(".avatar-choice").forEach(x=>x.classList.toggle("selected",x.dataset.avatar===selectedAvatar));
 }
 const onthoud=()=>{
  const n=$("name").value.trim();
  if(n)localStorage.setItem("feesthal-naam",n);
  localStorage.setItem("feesthal-avatar",selectedAvatar);
 };
 $("create").addEventListener("click",onthoud);
 $("join").addEventListener("click",onthoud);

 // ---------- Tabs: begrijpelijke namen + Uiterlijk erbij ----------
 const tabsBalk=document.querySelector(".tabs");
 const tabNamen={home:"🏠 Lobby",games:"🎮 Spellen",admin:"👑 Leader"};
 document.querySelectorAll("[data-tab]").forEach(b=>{
  if(tabNamen[b.dataset.tab])b.textContent=tabNamen[b.dataset.tab];
 });
 const lookTab=document.createElement("button");
 lookTab.className="tab";lookTab.dataset.tab="look";lookTab.textContent="🎨 Uiterlijk";
 tabsBalk.appendChild(lookTab);
 const lookPanel=document.createElement("section");
 lookPanel.className="panel";lookPanel.id="panel-look";
 $("panel-admin").after(lookPanel);
 function gaNaarTab(naam){
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===naam));
  document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id==="panel-"+naam));
  window.scrollTo?.({top:0,behavior:"smooth"});
 }
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>gaNaarTab(b.dataset.tab));

 // ---------- Uiterlijk & voorkeuren ----------
 const THEMAS=[
  {id:"oranje",naam:"🧡 Oranje feest",bg:"linear-gradient(135deg,#ff8c1a,#7a2f00)"},
  {id:"neon",naam:"💜 Neon arcade",bg:"linear-gradient(135deg,#40306d,#70f0ff)"},
  {id:"tropisch",naam:"🌴 Tropisch",bg:"linear-gradient(135deg,#276a63,#ffd36e)"},
  {id:"middernacht",naam:"🌙 Middernacht",bg:"linear-gradient(135deg,#2b2944,#c8b7ff)"},
  {id:"goud",naam:"👑 Koninklijk goud",bg:"linear-gradient(135deg,#4a3a2a,#edc477)"}
 ];
 const ACCENTEN=["#ff7a00","#e63946","#2a9d8f","#4361ee","#9b5de5","#f15bb5","#00bbf9","#80b918"];
 const KLEUREN=["#ff7a00","#e63946","#ffb703","#2a9d8f","#4361ee","#9b5de5","#f15bb5","#ffffff"];
 lookPanel.innerHTML=`<div class="card">
  <button class="ghost ux-terug" id="lookTerug">← Terug naar de lobby</button>
  <div class="eyebrow">Alleen op jouw telefoon</div>
  <h2>🎨 Uiterlijk &amp; voorkeuren</h2>
  <p class="hint">Alles hieronder geldt alleen voor jou en werkt meteen, zonder opnieuw laden.</p>
  <div class="ux-preview" id="uxPreview"></div>
  <div class="setting-section"><h3>🙋 Wie ben je?</h3>
   <label for="uxNaam">Jouw naam</label>
   <input id="uxNaam" maxlength="18" placeholder="Spelersnaam">
   <p class="note">Kies je karakter:</p>
   <div class="avatar-grid" id="uxAvatars"></div>
   <p class="note">Jouw kleur in de spelerslijst:</p>
   <div class="ux-swatches" id="uxKleuren"></div>
  </div>
  <div class="setting-section"><h3>🌈 Thema</h3>
   <div class="ux-chips" id="uxThemas"></div>
   <p class="note">Accentkleur van de knoppen:</p>
   <div class="ux-swatches" id="uxAccenten"></div>
  </div>
  <div class="setting-section"><h3>🔊 Geluid &amp; beweging</h3>
   <div class="ux-chips">
    <button class="ux-chip" id="uxGeluid"></button>
    <button class="ux-chip" id="uxAnimaties"></button>
    <button class="ux-chip" id="uxGroot"></button>
   </div>
  </div>
  <div class="setting-section" id="uxHostBlok">
   <h3>👑 Voor iedereen aan tafel</h3>
   <p class="note">Alleen de partyleader ziet dit. Deze keuzes gelden voor de hele kamer.</p>
   <div id="uxHostSecties"></div>
  </div>
  <p class="note" style="text-align:center;margin-top:18px">Feesthal · 3 spellen · gemaakt voor zaterdagavond 🇳🇱</p>
 </div>`;
 $("lookTerug").onclick=()=>gaNaarTab("home");

 function mijnProfiel(){
  const me=state?.players?.find(p=>p.id===playerId);
  return me||{name:$("name").value.trim()||"Speler",avatar:selectedAvatar,color:pref.kleur||"#ff7a00",score:0};
 }
 function renderPreview(){
  const me=mijnProfiel(),a=AVATARS.find(x=>x.id===me.avatar)||AVATARS[0];
  $("uxPreview").innerHTML=avatarSvg(a)+
   `<div><div style="font-size:22px;font-weight:900;color:${escapeHtml(me.color||"#fff")}">${escapeHtml(me.name)}</div>
    <div class="hint">${escapeHtml(a.name)} · ${me.score||0} ${escapeHtml(pointUnit())}</div></div>`;
  if(document.activeElement!==$("uxNaam"))$("uxNaam").value=me.name||"";
 }
 $("uxAvatars").innerHTML=AVATARS.map(a=>
  `<button class="avatar-choice" data-ux-avatar="${a.id}">${avatarSvg(a)}<span>${a.name}</span></button>`).join("");
 $("uxAvatars").querySelectorAll("[data-ux-avatar]").forEach(b=>b.onclick=()=>{
  selectedAvatar=b.dataset.uxAvatar;
  localStorage.setItem("feesthal-avatar",selectedAvatar);
  document.querySelectorAll(".avatar-choice").forEach(x=>
   x.classList.toggle("selected",x.dataset.avatar===selectedAvatar||x.dataset.uxAvatar===selectedAvatar));
  const a=AVATARS.find(x=>x.id===selectedAvatar);
  send("profiel",{avatar:selectedAvatar,color:pref.kleur||a.color});
  renderPreview();
 });
 $("uxNaam").addEventListener("change",()=>{
  const n=$("uxNaam").value.trim();if(!n)return;
  $("name").value=n;localStorage.setItem("feesthal-naam",n);
  send("profiel",{name:n});renderPreview();
 });
 $("uxKleuren").innerHTML=KLEUREN.map(k=>
  `<button class="ux-swatch" data-kleur="${k}" style="background:${k}" aria-label="Kleur ${k}"></button>`).join("");
 $("uxKleuren").querySelectorAll("[data-kleur]").forEach(b=>b.onclick=()=>{
  pref.kleur=b.dataset.kleur;bewaarPref();
  send("profiel",{color:pref.kleur});markeerKeuzes();renderPreview();
 });
 $("uxThemas").innerHTML=THEMAS.map(t=>
  `<button class="ux-chip" data-thema="${t.id}" style="background:${t.bg}!important;color:#fff!important;text-shadow:0 1px 4px #000a">${t.naam}</button>`).join("");
 $("uxThemas").querySelectorAll("[data-thema]").forEach(b=>b.onclick=()=>{
  pref.thema=b.dataset.thema;bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 });
 $("uxAccenten").innerHTML=ACCENTEN.map(k=>
  `<button class="ux-swatch" data-accent="${k}" style="background:${k}" aria-label="Accent ${k}"></button>`).join("");
 $("uxAccenten").querySelectorAll("[data-accent]").forEach(b=>b.onclick=()=>{
  pref.accent=b.dataset.accent;bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 });
 function markeerKeuzes(){
  document.querySelectorAll("[data-thema]").forEach(b=>b.classList.toggle("gekozen",b.dataset.thema===pref.thema));
  document.querySelectorAll("[data-accent]").forEach(b=>b.classList.toggle("gekozen",b.dataset.accent===pref.accent));
  document.querySelectorAll("[data-kleur]").forEach(b=>b.classList.toggle("gekozen",b.dataset.kleur===pref.kleur));
  const me=mijnProfiel();
  document.querySelectorAll("[data-ux-avatar]").forEach(b=>b.classList.toggle("selected",b.dataset.uxAvatar===me.avatar));
  const muted=localStorage.getItem("feesthal-mute")==="1";
  $("uxGeluid").textContent=muted?"🔇 Geluid uit":"🔊 Geluid aan";
  $("uxGeluid").classList.toggle("gekozen",!muted);
  $("uxAnimaties").textContent=pref.animaties==="uit"?"🐢 Rustig":"✨ Animaties aan";
  $("uxAnimaties").classList.toggle("gekozen",pref.animaties!=="uit");
  $("uxGroot").textContent=pref.groteTekst==="aan"?"🔠 Grote tekst aan":"🔡 Grote tekst uit";
  $("uxGroot").classList.toggle("gekozen",pref.groteTekst==="aan");
 }
 $("uxGeluid").onclick=()=>{
  const muted=localStorage.getItem("feesthal-mute")==="1";
  localStorage.setItem("feesthal-mute",muted?"0":"1");
  const cb=$("cbSnd");if(cb)cb.textContent=muted?"🔊":"🔇";
  markeerKeuzes();
 };
 $("uxAnimaties").onclick=()=>{
  pref.animaties=pref.animaties==="uit"?"aan":"uit";
  bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 };
 $("uxGroot").onclick=()=>{
  pref.groteTekst=pref.groteTekst==="aan"?"uit":"aan";
  bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 };
 renderPreview();markeerKeuzes();

 // ---------- Partyleader-instellingen: groeperen + host-keuzes naar Uiterlijk ----------
 const adminCard=document.querySelector("#panel-admin .card");
 const secties=[...document.querySelectorAll("#panel-admin .setting-section")];
 const zoekSectie=id=>secties.find(s=>s.querySelector("#"+id));
 const wedstrijd=zoekSectie("goal"),perSpel=zoekSectie("adminGame"),
       sfeer=zoekSectie("celebrations"),klassement=zoekSectie("resetScores"),
       moeilijkheid=zoekSectie("diffSel"),valuta=zoekSectie("curSel");
 if(adminCard){
  const kop=adminCard.querySelector("h2");
  if(kop)kop.textContent="👑 Partyleader-instellingen";
  const uitleg=adminCard.querySelector(".hint");
  if(uitleg)uitleg.textContent="Alles voor de hele kamer. Wijzigingen worden meteen opgeslagen. Je eigen uiterlijk regel je bij 🎨 Uiterlijk.";
  const terug=document.createElement("button");
  terug.className="ghost ux-terug";terug.textContent="← Terug naar de lobby";
  terug.onclick=()=>gaNaarTab("home");
  adminCard.prepend(terug);
  const nav=document.createElement("div");
  nav.className="ux-chips";
  nav.innerHTML=[["🏆 Wedstrijd",wedstrijd],["🎮 Per spel",perSpel],["🧹 Klassement",klassement]]
   .filter(([,s])=>s).map(([label],i)=>`<button class="ux-chip" data-nav="${i}">${label}</button>`).join("");
  const doelen=[wedstrijd,perSpel,klassement].filter(Boolean);
  nav.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>
   doelen[Number(b.dataset.nav)]?.scrollIntoView?.({behavior:"smooth",block:"start"}));
  kop?.after(nav);
  if(wedstrijd)wedstrijd.querySelector("h3").textContent="🏆 Wedstrijd";
  if(perSpel)perSpel.querySelector("h3").textContent="🎮 Per spel";
  if(klassement)klassement.querySelector("h3").textContent="🧹 Klassement";
  // Logische volgorde in de kaart
  [wedstrijd,perSpel,klassement].forEach(s=>{if(s)adminCard.appendChild(s)});
  const note=$("adminnote");if(note)adminCard.appendChild(note);
  // Dode keuze weg: teamindeling doet altijd de partyleader
  const tc=$("teamControl");
  if(tc){tc.classList.add("hidden");document.querySelector('label[for="teamControl"]')?.classList.add("hidden")}
  // Automatisch opslaan bij wijzigen (knoppen blijven als bevestiging)
  const opgeslagen=()=>{const n=$("adminnote");if(n)n.textContent="✓ Opgeslagen"};
  ["goal","finishRule"].forEach(id=>$(id)?.addEventListener("change",()=>{$("saveGlobal").click();opgeslagen()}));
  ["gameTimer","gameMode"].forEach(id=>$(id)?.addEventListener("change",()=>{$("saveGame").click();opgeslagen()}));
 }
 // Sfeer/valuta/moeilijkheid horen bij "Uiterlijk & voorkeuren" (host-blok)
 [sfeer,valuta,moeilijkheid].forEach(s=>{if(s)$("uxHostSecties").appendChild(s)});
 if(sfeer){
  sfeer.querySelector("h3").textContent="✨ Punten & presentatie";
  ["celebrations"].forEach(id=>
   $(id)?.addEventListener("change",()=>$("saveLook").click()));
 }

 // ---------- Lobby: één grote knop naar de spellen ----------
 const kiesKnop=document.createElement("button");
 kiesKnop.id="uxKiesSpel";
 kiesKnop.style.cssText="width:100%;min-height:64px;font-size:20px;margin:4px 0 12px";
 kiesKnop.textContent="🎮 Kies een spel";
 kiesKnop.onclick=()=>gaNaarTab("games");
 $("avondKaart")?.after(kiesKnop);

 // ---------- Spellenbibliotheek in categorieën, hele kaart tikbaar ----------
 const CATEGORIEEN=[
  ["🤥 Bluf & stemmen",["bluf","waarschijnlijk","zeg","wie"]],
  ["🧠 Kennis & schatten",["quiz","spreuk","higher","estimate","geo"]],
  ["⚡ Snelheid & reflex",["rekenen","stroop","reflex","emoji"]],
  ["🎨 Creatief & kijken",["draw","pano","golf"]]
 ];
 const KNOP_NAAR_SPEL={startHigher:"higher",startGeo:"geo",startDraw:"draw",startEstimate:"estimate",start_pano:"pano"};
 function spelVanTegel(tegel){
  if(tegel.dataset?.game)return tegel.dataset.game;
  const knop=tegel.querySelector("button[id]");
  if(!knop)return null;
  if(KNOP_NAAR_SPEL[knop.id])return KNOP_NAAR_SPEL[knop.id];
  return knop.id.replace(/^start_?/,"").toLowerCase();
 }
 const gamesCard=document.querySelector("#panel-games .card");
 if(gamesCard){
  const hint=gamesCard.querySelector(".hint");
  if(hint)hint.textContent="Tik op een spel om te starten (partyleader). Iedereen speelt mee op de eigen telefoon, 2 tot 12 spelers.";
  const tegels=[...gamesCard.querySelectorAll(".game-tile")];
  const perSpelId={};
  tegels.forEach(t=>{const id=spelVanTegel(t);if(id)perSpelId[id]=t});
  const anker=$("gameNotice");
  for(const [label,ids] of CATEGORIEEN){
   const kop=document.createElement("h3");
   kop.className="ux-cat";kop.textContent=label;
   anker.before(kop);
   ids.forEach(id=>{if(perSpelId[id])anker.before(perSpelId[id])});
  }
  tegels.forEach(t=>{
   t.addEventListener("click",e=>{
    if(e.target.closest("button"))return; // startknop doet het zelf
    const me=state?.players?.find(p=>p.id===playerId);
    const knop=t.querySelector("button[id]");
    if(me?.host&&knop&&!knop.classList.contains("hidden"))knop.click();
    else if(!me?.host){
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Stem straks op het podium mee over het volgende spel!";
    }
   });
  });
 }

 // ---------- Begrijpelijke labels, dubbele elementen weg ----------
 function poetsLabels(){
  $("versieBadge")?.remove();
  const c=$("connection");
  if(c&&/spelmotor|Verbonden ·/.test(c.textContent))c.textContent="Verbonden ✓ klaar om te spelen";
  const tel=$("count");
  if(tel&&/\/6$/.test(tel.textContent))tel.textContent=tel.textContent.replace(/\/6$/,"/12");
  $("roomCodeFooter")?.classList.add("hidden"); // code staat al bovenaan (codeBar)
  document.querySelectorAll(".game-tile .eyebrow").forEach(e=>{
   if(e.textContent.startsWith("Speelbaar · "))e.textContent=e.textContent.replace("Speelbaar · ","");
  });
  document.querySelectorAll("#panel-home .note").forEach(e=>{
   if(/Maximaal 6 spelers/.test(e.textContent))
    e.textContent="Iedereen die binnenkomt, verschijnt hier live. Maximaal 12 spelers — halverwege aansluiten kan altijd.";
  });
  const eyebrow=document.querySelector(".brand .eyebrow");
  if(eyebrow&&eyebrow.textContent==="De digitale spelshow")eyebrow.textContent="🇳🇱 De zaterdagavond-spelshow";
  const live=document.querySelector("#lobby .hero .eyebrow");
  if(live&&live.textContent==="Live spelkamer")live.textContent="Jullie spelkamer";
 }
 poetsLabels();
 setInterval(()=>{if(!document.hidden)poetsLabels()},2000);

 // ---------- State: voorkeuren blijven leidend op dit toestel ----------
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  pasVoorkeurenToe();
  const me=(d.players||[]).find(p=>p.id===playerId);
  $("uxHostBlok").classList.toggle("hidden",!me?.host);
  kiesKnop.textContent=me?.host?"🎮 Kies een spel":"🎮 Bekijk de spellen";
  renderPreview();markeerKeuzes();
  poetsLabels();
 };
 const baseGame=renderGame;
 renderGame=function(g){
  baseGame(g);
  if(g)$("panel-look").classList.add("hidden");
 };
}
const UX_JS="("+uxClient.toString()+")();";
