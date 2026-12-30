// RONDE BI — 20 punten uit platformonderzoek (GeoGuessr,
// Jackbox/Kahoot/Gartic/skribbl, Mr White/Among Us, mobiele
// UX). Client-only, geen DO-verbruik, telefoon-only.
// 1 geen robotstem 2 Henk-motiefje 3 duimzone 4 nooit alleen
// kleur 5 rustige modus 6 tafelreeks 7 persoonlijke streak
// 8 reveal-kampvuur+Henk 9 reveal-like 10 superlatieven
// 11 finale-aankondiging 12 laatkomer-meekijker 13 tempo-
// presets 14 thema-pakketten eigen woorden 15 geo-verrassing
// grijs/blink 16 geo clue-uitleg 17 afstandsband 18 spoiler-
// vrije deelkaart 19 Mr White discussie/stem-fasebalk
// 20 Teken anti-lek + letters-melden. Plus avondstand-chip
// en join-velden (inputmode/autocomplete) als bonus.
function rondeBiClient(){
 const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 const toast=(t,x)=>{try{window.__fhToast?.(t,x,{duur:4200})}catch(e){}};
 const st=()=>{try{return state}catch(e){return null}};
 const mij=()=>{const s=st();return s?.players?.find(p=>p.id===playerId)};
 const css=document.createElement("style");css.id="biCss";
 css.textContent=`
 .bi-balk{display:flex;gap:8px;overflow-x:auto;padding:8px 2px;scrollbar-width:none}
 .bi-chip{flex:0 0 auto;min-height:48px;padding:10px 14px;border-radius:999px;
  border:2px solid var(--line,#888);background:rgba(255,255,255,.08);
  color:inherit;font-weight:700}
 .bi-chip[aria-pressed="true"]{outline:3px solid currentColor;outline-offset:2px}
 button{min-height:48px}
 .actions button,.bi-primair{min-height:56px}
 :focus-visible{outline:3px solid #fff;outline-offset:2px}
 [aria-pressed="true"]{box-shadow:0 0 0 3px currentColor inset}
 body.bi-rustig *,body.bi-rustig *::before,body.bi-rustig *::after{
  animation:none!important;transition:none!important}
 .bi-grijs{filter:grayscale(1)!important}
 .bi-blink{filter:brightness(0)!important}
 .bi-banner{margin:8px 0;padding:10px 14px;border-radius:16px;
  border:2px dashed currentColor;font-weight:800;text-align:center}`;
 document.head.appendChild(css);
 if(ls.get("fh-bi-rustig",false))document.body.classList.add("bi-rustig");
 // Henk-motiefje: twee noten, geen stem.
 let audio=null,laatsteHenk=0;
 const motief=()=>{const nu=Date.now();if(nu-laatsteHenk<4000)return;
  laatsteHenk=nu;try{audio=audio||new(window.AudioContext||
  window.webkitAudioContext)();[392,523].forEach((f,i)=>{
   const o=audio.createOscillator(),g=audio.createGain();
   o.frequency.value=f*(1+(Math.random()*.02-.01));o.type="triangle";
   g.gain.setValueAtTime(.06,audio.currentTime+i*.14);
   g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+i*.14+.22);
   o.connect(g).connect(audio.destination);
   o.start(audio.currentTime+i*.14);o.stop(audio.currentTime+i*.14+.25);});
  }catch(e){}};
 // CX performance: was body.innerText bij ELKE mutatie (layout +
 // hele pagina serialiseren). Nu alleen toegevoegde nodes.
 new MutationObserver(rs=>{for(const r of rs)for(const n of r.addedNodes)
   if(n.nodeType===1&&/Henk de Hausmeister/.test(n.textContent||"")
    &&!document.body.hasAttribute("data-ingame"))
    {motief();return}})
  .observe(document.body,{childList:true,subtree:true});
 const chip=(tekst,fn,pressed)=>{const b=document.createElement("button");
  b.type="button";b.className="bi-chip";b.textContent=tekst;
  if(pressed!==undefined)b.setAttribute("aria-pressed",String(!!pressed));
  b.onclick=fn;return b};
 const pakketten={
  "🏡 Klazienaveen":{teken:["turfsteker","kanaal","oliebollenkraam","geheime zender"],
   white:["Klazienaveen/Zwartemeer","turf/bagger","kanaal/sloot"]},
  "🎆 Oud en Nieuw":{teken:["vuurwerk","oliebollen","champagne","aftellen"],
   white:["oliebollen/appelflappen","vuurpijl/rotje","champagne/bier"]},
  "🍺 Aan tafel":{teken:["bitterballen","frikandel","kaasplank","borrelnootjes"],
   white:["bitterbal/kroket","bier/wijn","kaas/worst"]}};
 let laatsteScore=null,streak=ls.get("fh-bi-streak",0),
  revealSleutel="",podiumSleutel="";
 const weekSleutel=()=>{const d=new Date();
  return d.getFullYear()+"-W"+Math.ceil((((d-new Date(d.getFullYear(),0,1))/864e5)+1)/7)};
 const tick=()=>{
  try{
   // Stem-schuif weghalen als oudere laag hem nog tekent.
   document.querySelectorAll("#rdMix-stem").forEach(el=>{
    el.closest(".rd-mix-rij")?.remove()});
   document.querySelectorAll("p.note").forEach(p=>{
    if(/presentator leest/.test(p.textContent))
     p.textContent="Henk blijft tekst, met een kort motiefje. Geen robotstem."});
   // Join-velden: juiste toetsenbord + onthouden.
   const code=document.getElementById("roomcode");
   if(code){code.setAttribute("autocomplete","one-time-code");
    code.setAttribute("autocapitalize","characters");
    code.setAttribute("enterkeyhint","go")}
   const naam=document.getElementById("name");
   if(naam)naam.setAttribute("autocomplete","nickname");
   const s=st(),g=s?.game,tekst=(document.getElementById("gameContent")?.textContent||"");
   // Lobby-balk: avondstand, tafelreeks, tempo, laatkomer, rustig.
   const home=document.getElementById("panel-home");
   if(home&&!g&&!document.getElementById("biLobby")){
    const balk=document.createElement("div");balk.id="biLobby";
    balk.className="bi-balk";
    const top=[...(s?.players||[])].sort((a,b)=>(b.score||0)-(a.score||0))
     .slice(0,3).map((p,i)=>["🥇","🥈","🥉"][i]+" "+p.name+" "+(p.score||0)).join(" · ");
    balk.append(
     chip("🏆 Avondstand"+(top?": "+top:""),()=>toast("Avondstand",
      top||"Nog geen punten. Eerste spel bepaalt de toon.")),
     chip("📅 Tafelreeks: "+ls.get("fh-bi-weken",[]).length+" weken",
      ()=>toast("Tafelreeks","Eén ronde meespelen telt al. Geen schuld, alleen aandenken.")),
     chip("👀 Laatkomer? Kijk mee, volgende spel doe je mee",
      ()=>toast("Meekijken","Likes en voorspellen kan al; punten vanaf het volgende spel.")),
     chip("🌙 Rustige modus",e=>{const aan=document.body.classList
       .toggle("bi-rustig");ls.set("fh-bi-rustig",aan);
       e.currentTarget.setAttribute("aria-pressed",String(aan))},
      document.body.classList.contains("bi-rustig")));
    ["🐢 Ontspannen","🎲 Normaal","🔥 Chaos"].forEach(t=>
     balk.append(chip(t,()=>{ls.set("fh-bi-tempo",t);
      toast("Tempo: "+t,"Host: zet timers/hints hierop. Beginners: Ontspannen.")},
      ls.get("fh-bi-tempo","🎲 Normaal")===t)));
    home.prepend(balk);
   }
   // Thema-pakketten in Instellingen.
   const look=document.getElementById("panel-look");
   if(look&&!document.getElementById("biPakketten")){
    const blok=document.createElement("div");blok.id="biPakketten";
    blok.className="setting-section";
    blok.innerHTML="<h3>🎁 Thema-pakketten eigen woorden</h3>"
     +"<p class=\"note\">Eén tik zet ze klaar bij je eigen woorden.</p>";
    const balk=document.createElement("div");balk.className="bi-balk";
    Object.entries(pakketten).forEach(([naam,p])=>balk.append(
     chip(naam,()=>{const e=ls.get("fh-as-eigen",{teken:[],white:[]});
      e.teken=[...new Set([...(e.teken||[]),...p.teken])];
      e.white=[...new Set([...(e.white||[]),...p.white])];
      ls.set("fh-as-eigen",e);toast("Pakket klaar",naam+" staat bij je eigen woorden.")})));
    blok.append(balk);(look.querySelector(".card")||look).appendChild(blok);
   }
   if(!g)return;
   const inhoud=document.getElementById("gameContent");if(!inhoud)return;
   const me=mij();
   if(me&&laatsteScore!==null&&(me.score||0)>laatsteScore){
    streak++;ls.set("fh-bi-streak",streak)}
   if(me)laatsteScore=me.score||0;
   const ronde=/ronde\s+(\d+)\s*\/\s*(\d+)/i.exec(tekst);
   const sleutel=g.id+":"+(g.round??"")+":"+(g.phase||"");
   // Finale-aankondiging laatste ronde.
   if(ronde&&ronde[1]===ronde[2]&&Number(ronde[2])>1
    &&!document.getElementById("biFinale")){
    const b=document.createElement("div");b.id="biFinale";
    b.className="bi-banner";b.textContent="🏁 Finale-ronde — alles telt dubbel mee in de spanning!";
    inhoud.prepend(b)}
   // Reveal: kampvuur, like, clue/afstandsband bij geo.
   const reveal=/onthul|reveal|uitslag|het was|afstand/i.test(tekst)
    &&g.id!=="podium";
   if(reveal&&revealSleutel!==sleutel){revealSleutel=sleutel;
    // DC (Frank): geen Henk-message tijdens het spelen.
    try{navigator.vibrate?.([40,40,40])}catch(e){}}
   if(reveal&&!document.getElementById("biReveal")){
    const balk=document.createElement("div");balk.id="biReveal";
    balk.className="bi-balk";
    let likes=ls.get("fh-bi-likes",0);
    balk.append(chip("❤️ Like dit moment ("+likes+")",e=>{likes++;
      ls.set("fh-bi-likes",likes);
      e.currentTarget.textContent="❤️ Like dit moment ("+likes+")"}));
    if(g.id==="pano"||/waar ben ik/i.test(tekst)){
     balk.append(chip("🔎 Clue-les",()=>toast("Clue-volgorde",
      "Taal op borden → rijrichting → kenteken → landschap → bouwstijl.")));
     const km=/([\d.,]+)\s*km/i.exec(tekst);
     if(km){const d=parseFloat(km[1].replace(",","."));
      const band=d<1?"straat":d<25?"dorp/stad":d<250?"regio":
       d<1500?"land":"continent";
      balk.append(chip("📍 Afstandsband: "+band,()=>{}))}}
    inhoud.prepend(balk)}
   // Geo-verrassing: grijs/blink als opt-in uitdaging.
   if((g.id==="pano"||/waar ben ik/i.test(tekst))&&!reveal
    &&!document.getElementById("biGeo")){
    const balk=document.createElement("div");balk.id="biGeo";
    balk.className="bi-balk";
    const doel=()=>document.querySelector(
     "#panoStage,.pano-stage,canvas,img");
    balk.append(
     chip("⬛⬜ Grijs-uitdaging",()=>doel()?.classList.toggle("bi-grijs")),
     chip("👁️ Blink: 4 sec kijken",()=>{const d=doel();if(!d)return;
      setTimeout(()=>{d.classList.add("bi-blink");
       setTimeout(()=>d.classList.remove("bi-blink"),5000)},4000);
      toast("Blink","Nog 4 seconden kijken, dan zwart. Pin uit geheugen!")}),
     chip("🔥 Streak: "+streak,()=>toast("Streak",
      streak+" keer punten gepakt. Verdedig hem.")));
    inhoud.prepend(balk)}
   // Mr White fasebalk.
   if((g.id==="mrwhite"||/mr white/i.test(tekst))
    &&!document.getElementById("biWhite")){
    const b=document.createElement("div");b.id="biWhite";
    b.className="bi-banner";
    b.textContent=/stem/i.test(tekst)
     ?"🗳️ Eerst discussiëren, dan tegelijk stemmen. Weet je het echt niet? Niemand eruit mag ook."
     :"🕵️ Eén woord per hint. Herhaal geen hint van een ander.";
    inhoud.prepend(b)}
   // Teken anti-lek + letters melden.
   if((g.id==="draw"||/teken/i.test(tekst))
    &&!document.getElementById("biTeken")){
    const balk=document.createElement("div");balk.id="biTeken";
    balk.className="bi-balk";
    balk.append(
     chip("🤫 Goed geraden? Woord blijft geheim",()=>toast("Anti-lek",
      "Alleen dát je het hebt telt. Niet het woord in de chat.")),
     chip("🚫 Letters tekenen!",()=>{try{send("chat",
       {text:"🚫 Letters tekenen! Ronde stoppen?"})}catch(e){
       toast("Letters","Roep het aan tafel; host kan overslaan.")}}));
    inhoud.prepend(balk)}
   // Podium: superlatief, deelkaart, tafelreeks bijwerken.
   if(g.id==="podium"&&podiumSleutel!==sleutel){podiumSleutel=sleutel;
    const weken=ls.get("fh-bi-weken",[]);
    if(!weken.includes(weekSleutel())){weken.push(weekSleutel());
     ls.set("fh-bi-weken",weken)}}
   if(g.id==="podium"&&!document.getElementById("biPodium")){
    const balk=document.createElement("div");balk.id="biPodium";
    balk.className="bi-balk";
    const titels=["🎭 Beste acteur","🧭 Verst verdwaald","🎨 Mooiste mislukking",
     "🔎 Scherpste speurder","⚡ Snelste pin"];
    balk.append(
     chip(titels[Math.floor(Math.random()*titels.length)]+" — wie verdient hem?",
      ()=>toast("Superlatief","Stem aan tafel. Eer, geen punten.")),
     chip("📋 Deel uitslag (spoiler-vrij)",async()=>{
      const top=[...(s?.players||[])].sort((a,b)=>(b.score||0)-(a.score||0))
       .map((p,i)=>["🥇","🥈","🥉"][i]||"🏅"+" "+p.name).join("\n");
      const tekstDeel="🎉 Feesthal-uitslag\n"+top+"\nVolgende zaterdag weer?";
      try{if(navigator.share)await navigator.share({text:tekstDeel});
       else{await navigator.clipboard.writeText(tekstDeel);
        toast("Gekopieerd","Plak in de groepsapp.")}}catch(e){}}),
     chip("🔁 Nog een keer / volgende spel",()=>toast("Door",
      "Host kiest: nog een keer, volgende spel of lobby. Niemand joint opnieuw.")));
    inhoud.prepend(balk)}
  }catch(e){}
 };
 tick();setInterval(()=>{if(!document.hidden)tick()},1500);
}
const RONDE_BI_JS="("+rondeBiClient.toString()+")();";
