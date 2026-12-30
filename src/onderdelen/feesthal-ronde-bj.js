// RONDE BJ — 20 punten uit vier parallelle onderzoeksteams,
// complementair aan ronde BI. Client-only, geen extra
// DO-writes, geen robotstem, telefoon-only, alleen
// Waar ben ik? / Teken & Raad / Mr White.
// 1 QR schermvullend + WakeLock lobby 2 bankstoel-label
// 3 spookstoel/host-terugkeer 4 speladvies spelersaantal
// 5 tempo-presets met consequentie 6 stemfiche via chat
// 7 podium revanche + avondstand 8 rustig-aan-tafel bundel
// 9 klaar-poort wie wacht 10 reveal-regie slechtste->beste
// 11 finale voorsprong 300/200/100 12 achterblijver kiest
// 13 Mr White zekerheidsfiche 14 hint-bewijsbord
// 15 bijna-goed warm + tekenaar-plafond 16 puntenverklaring
// 17 earcon-vocabulaire 18 muziek-duck/stilte-pocket
// 19 semantische haptics 20 opdrachtzin + vastloop-hint
//    + bijna-raak/ereprijs op podium.
// Eerlijk: fiches/keuzes gaan via bestaande chat of blijven
// lokaal; de app rekent er geen punten mee om.
function rondeBjClient(){
 const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 const toast=(t,x)=>{try{window.__fhToast?.(t,x,{duur:4600})}catch(e){}};
 const st=()=>{try{return state}catch(e){return null}};
 const mij=()=>{const s=st();return s?.players?.find(p=>p.id===playerId)};
 const chat=t=>{try{send("chat",{text:t});return true}catch(e){return false}};
 const gedempt=()=>{try{return localStorage.getItem("feesthal-mute")==="1"}catch(e){return false}};
 const css=document.createElement("style");css.id="bjCss";
 css.textContent=`
 .bj-balk{display:flex;gap:8px;overflow-x:auto;padding:8px 2px;scrollbar-width:none}
 .bj-chip{flex:0 0 auto;min-height:48px;padding:10px 14px;border-radius:999px;
  border:2px solid var(--line,#888);background:rgba(255,255,255,.08);
  color:inherit;font-weight:700}
 .bj-chip[aria-pressed="true"]{outline:3px solid currentColor;outline-offset:2px}
 .bj-banner{margin:8px 0;padding:10px 14px;border-radius:16px;
  border:2px dashed currentColor;font-weight:800;text-align:center}
 .bj-regel{margin:6px 0;padding:8px 12px;border-radius:14px;
  background:rgba(255,255,255,.07);font-weight:700}
 body.bj-rustig{font-size:112.5%}
 body.bj-rustig button{min-height:56px!important}
 body.bj-rustig *,body.bj-rustig *::before,body.bj-rustig *::after{
  animation:none!important;transition:none!important}
 body.bj-rustig .bj-chip,body.bj-rustig .bj-banner{
  border-width:3px;filter:contrast(1.25)}
 body.bj-duck .confetti,body.bj-duck [class*="confetti"]{
  animation-play-state:paused!important;opacity:.25}
 #bjQrGroot{position:fixed;inset:0;z-index:9999;background:#fff;color:#111;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:14px;padding:20px;text-align:center}
 #bjQrGroot canvas{width:min(92vw,70vh);height:min(92vw,70vh)}
 #bjQrGroot b{font-size:34px;letter-spacing:.18em}`;
 document.head.appendChild(css);
 if(ls.get("fh-bj-rustig",false))document.body.classList.add("bj-rustig");
 const chip=(tekst,fn,pressed)=>{const b=document.createElement("button");
  b.type="button";b.className="bj-chip";b.textContent=tekst;
  if(pressed!==undefined)b.setAttribute("aria-pressed",String(!!pressed));
  b.onclick=fn;return b};
 const banner=(id,tekst)=>{const b=document.createElement("div");
  b.id=id;b.className="bj-banner";b.textContent=tekst;return b};
 // 17+19 Earcon-vocabulaire + semantische haptics. Alleen
 // eigen tikken/acties, mute gerespecteerd, geen stem.
 // iOS trilt niet via web: daar dragen beeld+geluid het.
 let audio=null;
 const PATRONEN={tik:[660],goed:[523,784],fout:[220,185],
  join:[392,523,659],reveal:[440,554,659,880],podium:[523,659,784,1047],
  geo:[880,880],teken:[330,300,270],white:[196,196]};
 const TRIL={tik:[15],goed:[30,40,30],fout:[90],join:[25,50,25],
  reveal:[40,40,40],podium:[60,50,60,50,120],geo:[20,60,20],
  teken:[10,30,10],white:[70,80,70]};
 const earcon=soort=>{try{navigator.vibrate?.(TRIL[soort]||[15])}catch(e){}
  if(gedempt())return;
  try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();
   audio.resume?.();
   (PATRONEN[soort]||[660]).forEach((f,i)=>{
    const o=audio.createOscillator(),g=audio.createGain();
    const t=audio.currentTime+i*.11;
    o.type=soort==="teken"?"sawtooth":soort==="white"?"sine":"triangle";
    o.frequency.setValueAtTime(f,t);
    if(soort==="geo")o.frequency.exponentialRampToValueAtTime(f*1.5,t+.09);
    g.gain.setValueAtTime(.055,t);
    g.gain.exponentialRampToValueAtTime(.001,t+.16);
    o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.18);});
  }catch(e){}};
 document.addEventListener("click",e=>{
  const b=e.target.closest?.("button");if(!b||b.classList.contains("bj-chip"))return;
  const t=(b.textContent||"").toLowerCase(),s=st(),g=s?.game;
  if(/meedoen|join|binnenkomen/.test(t))earcon("join");
  else if(/podium|uitslag|kampioen/.test(t))earcon("podium");
  else if(/onthul|reveal|uitslag tonen/.test(t))earcon("reveal");
  else if(g?.id==="pano")earcon("geo");
  else if(g?.id==="draw")earcon("teken");
  else if(g?.id==="mrwhite")earcon("white");
  else earcon("tik");
 },true);
 // 1 WakeLock alleen in lobby; scherm blijft wakker terwijl
 // iedereen joint. In spel loslaten, bij terugkeer opnieuw.
 let wakker=null;
 const zetWakeLock=async inLobby=>{
  try{
   if(inLobby&&"wakeLock" in navigator&&!wakker&&!document.hidden){
    wakker=await navigator.wakeLock.request("screen");
    wakker.addEventListener?.("release",()=>{wakker=null});}
   else if(!inLobby&&wakker){await wakker.release();wakker=null}
  }catch(e){wakker=null}};
 document.addEventListener("visibilitychange",()=>{
  if(!document.hidden)zetWakeLock(!st()?.game)});
 // 1 QR schermvullend: tik op QR of chip -> groot, tik sluit.
 const qrGroot=()=>{
  const bron=document.getElementById("vbQr")
   ||document.querySelector("canvas[aria-label*='QR']");
  document.getElementById("bjQrGroot")?.remove();
  const laag=document.createElement("div");laag.id="bjQrGroot";
  laag.setAttribute("role","button");
  laag.setAttribute("aria-label","QR-code groot. Tik om te sluiten.");
  if(bron){const c=document.createElement("canvas");
   c.width=bron.width||528;c.height=bron.height||528;
   try{c.getContext("2d").drawImage(bron,0,0)}catch(e){}
   laag.appendChild(c)}
  const code=(()=>{try{return room}catch(e){return ""}})();
  const kop=document.createElement("b");kop.textContent=code||"Feesthal";
  const sub=document.createElement("div");
  sub.textContent="Scan om mee te doen · tik om te sluiten";
  laag.append(kop,sub);laag.onclick=()=>laag.remove();
  document.body.appendChild(laag);earcon("join")};
 document.addEventListener("click",e=>{
  if(e.target.id==="vbQr")qrGroot()});
 // 20 Vastloop-hint: ~9s geen eigen tik in een fase.
 let laatsteTik=Date.now(),hintVoor="";
 ["pointerdown","keydown"].forEach(ev=>
  document.addEventListener(ev,()=>{laatsteTik=Date.now()},{passive:true}));
 const TEMPO={
  "⚡ Snel":"≈15 minuten · 3 rondes · 30 seconden per beurt. Voor een tussendoortje.",
  "🍺 Aan tafel":"≈30 minuten · 5 rondes · 60 seconden per beurt. De zaterdagavond-standaard.",
  "🌙 Tot sluitingstijd":"≈60+ minuten · 8 rondes · 90 seconden per beurt. Niemand heeft haast."};
 let revealSleutel="",finaleSleutel="",podiumSleutel="";
 const tick=()=>{
  try{
   const s=st(),g=s?.game,tekst=(document.getElementById("gameContent")?.textContent||"");
   const spelers=s?.players||[],me=mij();
   zetWakeLock(!g||g.id==="podium");
   const home=document.getElementById("panel-home");
   // ---------- LOBBY ----------
   if(home&&!g&&!document.getElementById("bjLobby")){
    const blok=document.createElement("div");blok.id="bjLobby";
    // 4 Speladvies op spelersaantal, als Henk-regel.
    const n=spelers.filter(p=>p.connected!==false).length||spelers.length;
    const advies=n<=2?"Met z'n tweeën: Teken & Raad is het gezelligst; Mr White heeft meer verdachten nodig."
     :n<=4?"Met "+n+" spelers: Mr White wordt spannend, Waar ben ik? blijft eerlijk voor iedereen."
     :n<=6?"Met "+n+" spelers: alle drie de spellen werken; Mr White is nu op z'n best."
     :"Met "+n+" spelers: Waar ben ik? en Teken & Raad houden het tempo erin; Mr White kan lang duren.";
    const henk=document.createElement("div");henk.className="bj-regel";
    henk.textContent="🧹 Henk de Hausmeister: "+advies;
    blok.appendChild(henk);
    // 3 Spookstoel / host-terugkeer.
    const host=spelers.find(p=>p.host);
    if(host&&host.connected===false)
     blok.appendChild(banner("bjSpook","👻 Spookstoel: de host is even weg. "
      +"De stoel blijft bezet; host terug? Zelfde code + zelfde naam en je zit weer op je plek. "
      +"Stoel echt vrijgeven kan alleen als de host zelf vertrekt of de kamer opnieuw start."));
    const balk=document.createElement("div");balk.className="bj-balk";
    balk.append(
     chip("📷 QR schermvullend",qrGroot),
     chip("👻 Host weg? Zo werkt terugkeer",()=>toast("Spookstoel",
      "Host terug met dezelfde code en naam = zelfde stoel, zelfde punten. "
      +"Blijft de host weg, start dan een nieuwe kamer; punten van deze avond staan in de avondstand.")),
     // 8 Rustig-aan-tafel bundel (lokaal).
     chip("🛋️ Rustig aan tafel",e=>{const aan=document.body.classList
       .toggle("bj-rustig");ls.set("fh-bj-rustig",aan);
       e.currentTarget.setAttribute("aria-pressed",String(aan));
       toast("Rustig aan tafel",aan
        ?"Grotere tekst en knoppen, minder animatie, meer contrast. Alleen op deze telefoon."
        :"Weer normaal op deze telefoon.")},
      document.body.classList.contains("bj-rustig")),
     // 18 Muziek alleen bij host (geen kakofonie).
     chip("🎵 Muziek alleen bij de host",()=>toast("Eén muziektelefoon",
      "Zet lobby-muziek alleen aan op de host-telefoon. Zes telefoons tegelijk is kakofonie; "
      +"de rest houdt alleen effecten aan.")),
     // 19 Haptics-uitleg.
     chip("📳 Tril-taal",()=>{earcon("goed");toast("Tril-taal",
      "Kort = tik, dubbel = goed, lang = fout, ritme = onthulling/podium. "
      +"Op iPhone trilt het web niet: daar krijg je beeld + geluid, trillen is bonus.")}),
     chip("🔊 Geluidswoordenboek",()=>{["tik","goed","fout","join","reveal"]
       .forEach((x,i)=>setTimeout(()=>earcon(x),i*420));
       toast("Geluidswoordenboek","Tik · goed · fout · join · onthulling. "
        +"Waar ben ik? ping, Teken & Raad kras, Mr White lage puls. Geen stem.")}));
    blok.appendChild(balk);
    // 5 Tempo-presets met consequentiezin.
    const tempoBalk=document.createElement("div");tempoBalk.className="bj-balk";
    const tempoRegel=document.createElement("div");tempoRegel.className="bj-regel";
    const gekozenTempo=ls.get("fh-bj-tempo","🍺 Aan tafel");
    tempoRegel.textContent="Tempo "+gekozenTempo+": "+TEMPO[gekozenTempo]
     +" Host zet rondes/timers hierop.";
    Object.keys(TEMPO).forEach(t=>tempoBalk.append(chip(t,e=>{
     ls.set("fh-bj-tempo",t);
     tempoBalk.querySelectorAll(".bj-chip").forEach(c=>
      c.setAttribute("aria-pressed",String(c===e.currentTarget)));
     tempoRegel.textContent="Tempo "+t+": "+TEMPO[t]+" Host zet rondes/timers hierop.";
     earcon("tik")},t===gekozenTempo)));
    blok.append(tempoBalk,tempoRegel);
    // 6 Stemfiche volgende spel via bestaande chat.
    const stemBalk=document.createElement("div");stemBalk.className="bj-balk";
    const mijnStem=ls.get("fh-bj-stemfiche","");
    ["🌍 Waar ben ik?","✏️ Teken & Raad","🕵️ Mr White"].forEach(spel=>
     stemBalk.append(chip("🗳️ Stemfiche: "+spel,e=>{
      ls.set("fh-bj-stemfiche",spel);
      stemBalk.querySelectorAll(".bj-chip").forEach(c=>
       c.setAttribute("aria-pressed",String(c===e.currentTarget)));
      if(!chat("🗳️ Mijn stemfiche voor het volgende spel: "+spel))
       toast("Stemfiche lokaal gemarkeerd",spel+" staat klaar; chat lukte nu niet.");
      earcon("join")},mijnStem===spel)));
    blok.appendChild(stemBalk);
    // 9 Klaar-poort: op wie wordt gewacht (bestaande state).
    const ready=s?.rb?.ready||g?.ready||{};
    const wacht=spelers.filter(p=>p.connected!==false&&!ready[p.id]);
    const klaarN=spelers.length-wacht.length;
    if(spelers.length>1&&(klaarN>0||Object.keys(ready).length))
     blok.appendChild(banner("bjKlaarPoort",wacht.length
      ?"⏳ Klaar-poort: wachten op "+wacht.map(p=>p.name).join(", ")
       +" ("+klaarN+"/"+spelers.length+" klaar)"
      :"✅ Klaar-poort: iedereen is klaar. Host, starten maar!"));
    home.prepend(blok);
   }
   if(!g)return;
   const inhoud=document.getElementById("gameContent");if(!inhoud)return;
   const sleutel=g.id+":"+(g.round??"")+":"+(g.phase||"");
   const isGeo=g.id==="pano"||/waar ben ik/i.test(tekst);
   const isTeken=g.id==="draw"||/teken & raad/i.test(tekst);
   const isWhite=g.id==="mrwhite"||/mr white/i.test(tekst);
   const reveal=/onthul|reveal|uitslag|het was|afstand/i.test(tekst)
    &&g.id!=="podium";
   // 2 Bankstoel-label voor laatkomer/meekijker.
   const deelnemers=g.participants||[];
   const bank=!!g.meekijken||(deelnemers.length&&me&&!deelnemers.includes(me.id)
    &&g.id!=="podium");
   if(bank&&!document.getElementById("bjBank"))
    inhoud.prepend(banner("bjBank","🪑 Bankstoel: je kijkt dit spel mee. "
     +"Volgende spel doe je gewoon mee — geen punten dit potje, wel alle spanning."));
   // 20 Opdrachtzin per fase (beginner) + vastloop-hint.
   if(!document.getElementById("bjOpdracht")){
    const opdracht=reveal?"Kijk wie het dichtst zat; daarna gaat het vanzelf door."
     :isGeo?"Zet je pin waar je denkt dat dit is, en bevestig."
     :isTeken?(/teken/i.test(tekst)&&/jij tekent|jouw beurt/i.test(tekst)
       ?"Teken het woord, zonder letters. De rest raadt."
       :"Kijk naar de tekening en typ wat je denkt dat het is.")
     :isWhite?(/stem/i.test(tekst)
       ?"Stem op wie volgens jou Mr White is."
       :"Geef één hintwoord dat bij jouw woord past.")
     :g.id==="podium"?"Kijk wie er wint; daarna kies je samen het volgende spel."
     :"Doe mee met wat er op je scherm staat.";
    inhoud.prepend(banner("bjOpdracht","👉 "+opdracht));
   }
   if(Date.now()-laatsteTik>9000&&hintVoor!==sleutel&&!reveal
    &&g.id!=="podium"&&!document.getElementById("bjVastloop")){
    hintVoor=sleutel;
    inhoud.prepend(banner("bjVastloop","💡 Even vastgelopen? "
     +(isGeo?"Draai het beeld rond en zoek borden, taal of rijrichting."
       :isTeken?"Raad hardop aan tafel mee; typen kan altijd nog."
       :isWhite?"Herhaal in je hoofd alle hints: wie klonk het vaagst?"
       :"Kijk naar de grote knop onderaan je scherm.")))}
   // 9 Klaar-poort in spel: wie moet nog (bestaande tellers).
   if(typeof g.doneCount==="number"&&typeof g.doneTotal==="number"
    &&g.doneCount<g.doneTotal&&!document.getElementById("bjWacht")){
    const pool=deelnemers.length?deelnemers:spelers.map(p=>p.id);
    const klaarIds=new Set([...Object.keys(g.answers||{}),
     ...Object.keys(g.ready||{})]);
    const nog=spelers.filter(p=>pool.includes(p.id)&&!klaarIds.has(p.id));
    inhoud.prepend(banner("bjWacht","⏳ Wachten op "
     +(nog.length?nog.map(p=>p.name).join(", ")
       :(g.doneTotal-g.doneCount)+" speler(s)")
     +" ("+g.doneCount+"/"+g.doneTotal+" klaar)"));
   }
   // 11 Finale: omgezette voorsprong aankondigen.
   const ronde=/ronde\s+(\d+)\s*\/\s*(\d+)/i.exec(tekst);
   const finale=(ronde&&ronde[1]===ronde[2]&&Number(ronde[2])>1)
    ||/finale/i.test(g.phase||"");
   if(finale&&finaleSleutel!==sleutel){finaleSleutel=sleutel;
    toast("🏆 Finale","De voorsprong is omgezet: 1e start met 300, "
     +"2e met 200, 3e met 100. Alles kan nog kantelen.");earcon("podium")}
   if(finale&&!document.getElementById("bjFinale"))
    inhoud.prepend(banner("bjFinale","🏆 Finale-voorsprong omgezet: "
     +"1e = 300 · 2e = 200 · 3e = 100 startpunten. Inhalen kan nog!"));
   // 10+16+18 Reveal-regie, puntenverklaring, stilte-pocket.
   if(reveal&&revealSleutel!==sleutel){revealSleutel=sleutel;
    earcon("reveal");
    document.body.classList.add("bj-duck");
    document.querySelectorAll("audio").forEach(a=>{
     a.dataset.bjVolume=a.volume;a.volume=Math.min(a.volume,.08)});
    setTimeout(()=>{document.body.classList.remove("bj-duck");
     document.querySelectorAll("audio").forEach(a=>{
      if(a.dataset.bjVolume!==undefined)a.volume=Number(a.dataset.bjVolume)})},4500);
   }
   if(reveal&&!document.getElementById("bjReveal")){
    const km=/([\d.,]+)\s*km/i.exec(tekst);
    const verklaring=isGeo
      ?"Punten = afstand én snelheid: dichterbij en sneller is meer"
       +(km?" (jouw afstand: "+km[1]+" km)":"")+"."
      :isTeken?"Punten = hoe snel er geraden is en je plaatsing; de tekenaar deelt mee tot een plafond."
      :isWhite?"Punten = goede stemmen en of Mr White het woord nog raadt."
      :"Punten volgen uit plaatsing, snelheid en afstand tot het antwoord.";
    const b=banner("bjReveal","🎬 Onthulling van slechtste naar beste — "
     +"max een paar seconden. Tik hier om te versnellen/over te slaan. "
     +"🔇 Even stilte-pocket: muziek duikt weg. "+verklaring);
    b.setAttribute("role","button");
    b.onclick=()=>{earcon("tik");
     const verder=[...document.querySelectorAll("button")]
      .find(x=>/volgende|doorgaan|overslaan/i.test(x.textContent||"")
       &&!x.disabled&&x.offsetParent!==null);
     if(verder)verder.click();
     else toast("Versnellen","De host tikt door; jij hoeft niets te doen.");
     b.remove()};
    inhoud.prepend(b);
    setTimeout(()=>b.remove(),6000);
   }
   // 15 Teken & Raad: warm-signaal + tekenaar-plafond uitleg.
   if(isTeken&&!reveal&&!document.getElementById("bjTeken")){
    const balk=document.createElement("div");balk.id="bjTeken";
    balk.className="bj-balk";
    balk.append(
     chip("🔥 Bijna-goed? Zo werkt warm",()=>toast("Warm-signaal",
      "Zit je antwoord dicht bij het woord, dan voelt het warm: je bent er bijna. "
      +"Blijf in die hoek denken in plaats van helemaal opnieuw te beginnen.")),
     chip("🎨 Tekenaar-bonus plafond",()=>toast("Plafond",
      "De tekenaar verdient mee met elke goede rader, maar tot een plafond. "
      +"Zo blijft tekenen lonen zonder dat één makkelijk woord het hele potje beslist.")));
    inhoud.prepend(balk);
   }
   // 13+14 Mr White: zekerheidsfiche + hint-bewijsbord.
   if(isWhite&&!document.getElementById("bjWhite")){
    const balk=document.createElement("div");balk.id="bjWhite";
    balk.className="bj-balk";
    const ficheSleutel="fh-bj-fiche-"+(g.round??"potje");
    balk.append(chip("🎯 Zekerheidsfiche (1 per potje)",e=>{
      const aan=!ls.get(ficheSleutel,false);
      ls.set(ficheSleutel,aan);
      e.currentTarget.setAttribute("aria-pressed",String(aan));
      toast("Zekerheidsfiche",aan
       ?"Ingezet op deze telefoon: aan tafel telt je stem dubbel als je goed zit, "
        +"en −1 als je fout zit. De app rekent het niet automatisch om."
       :"Fiche teruggenomen. Je hebt er één per potje.");earcon("white")},
     ls.get(ficheSleutel,false)));
    inhoud.prepend(balk);
    // Bewijsbord: hints uit DOM per speler + privé verdachte.
    const regels=[...inhoud.querySelectorAll("li,p,div")]
     .map(el=>(el.textContent||"").trim())
     .filter(t=>t.length>2&&t.length<140);
    const bord=document.createElement("div");bord.id="bjBewijs";
    bord.className="bj-regel";
    const kop=document.createElement("div");
    kop.textContent="🧾 Hint-bewijsbord (alleen op jouw telefoon). "
     +"Tik een naam om privé je verdachte te markeren.";
    bord.appendChild(kop);
    const verdachte=ls.get("fh-bj-verdachte","");
    const namenBalk=document.createElement("div");namenBalk.className="bj-balk";
    spelers.filter(p=>!me||p.id!==me.id).forEach(p=>{
     const hints=regels.filter(t=>t.includes(p.name)
      &&/hint|:|“|"/.test(t)).slice(0,3);
     namenBalk.append(chip("🕵️ "+p.name
      +(hints.length?" · "+hints.join(" / "):""),e=>{
       ls.set("fh-bj-verdachte",p.name);
       namenBalk.querySelectorAll(".bj-chip").forEach(c=>
        c.setAttribute("aria-pressed",String(c===e.currentTarget)));
       toast("Privé verdachte",p.name+" gemarkeerd. Niemand ziet dit.");earcon("white")},
      verdachte===p.name))});
    bord.appendChild(namenBalk);
    inhoud.prepend(bord);
   }
   // 7+12+20 Podium: revanche, avondstand, achterblijver
   // kiest, persoonlijke bijna-raak/ereprijs.
   if(g.id==="podium"){
    if(podiumSleutel!==sleutel){podiumSleutel=sleutel;earcon("podium")}
    if(!document.getElementById("bjPodium")){
     const rang=[...(g.ranking||spelers)]
      .sort((a,b)=>(b.score||0)-(a.score||0));
     const blok=document.createElement("div");blok.id="bjPodium";
     const stand=document.createElement("div");stand.className="bj-regel";
     stand.textContent="🏆 Avondstand: "+rang.slice(0,3)
      .map((p,i)=>["🥇","🥈","🥉"][i]+" "+p.name+" "+(p.score||0)).join(" · ");
     blok.appendChild(stand);
     const balk=document.createElement("div");balk.className="bj-balk";
     balk.append(chip("🔁 Revanche!",()=>{
       if(!chat("🔁 Revanche! Zelfde spel, ik wil mijn eer terug."))
        toast("Revanche","Roep het aan tafel; host start opnieuw.");
       earcon("podium")}));
     // Stemfiche ook op podium (volgende spel).
     ["🌍 Waar ben ik?","✏️ Teken & Raad","🕵️ Mr White"].forEach(spel=>
      balk.append(chip("🗳️ Volgende: "+spel,()=>{
       ls.set("fh-bj-stemfiche",spel);
       chat("🗳️ Mijn stemfiche voor het volgende spel: "+spel);earcon("join")})));
     blok.appendChild(balk);
     // 12 Achterblijver kiest volgende ronde via chat.
     const laatste=rang[rang.length-1];
     if(laatste&&rang.length>1){
      const kaart=document.createElement("div");kaart.className="bj-regel";
      kaart.textContent="🎯 "+laatste.name+" staat achteraan en kiest de "
       +"volgende ronde. Tik een keuze; die gaat via de chat naar de tafel.";
      const keuzeBalk=document.createElement("div");keuzeBalk.className="bj-balk";
      ["Regio: Nederland","Regio: Europa","Regio: Wereld",
       "Categorie: Dieren","Categorie: Eten","Categorie: Plekken"]
       .forEach(k=>keuzeBalk.append(chip(k,()=>{
        chat("🎯 Achterblijver "+laatste.name+" kiest: "+k);earcon("goed")})));
      kaart.appendChild(keuzeBalk);blok.appendChild(kaart);
     }
     // 20 Persoonlijke bijna-raak / ereprijs chip.
     if(me&&rang.length>1){
      const idx=rang.findIndex(p=>p.id===me.id);
      const chipTekst=idx===0?"🎖️ Ereprijs: kampioen van dit potje"
       :idx>0?"🎖️ Bijna-raak: "+((rang[idx-1].score||0)-(me.score||0))
         +" punten achter "+rang[idx-1].name
       :"🎖️ Ereprijs: volgehouden tot het podium";
      const ereBalk=document.createElement("div");ereBalk.className="bj-balk";
      ereBalk.append(chip(chipTekst,()=>toast("Ereprijs",
       "Eer aan tafel, geen extra punten. De volgende ronde is van jou.")));
      blok.appendChild(ereBalk);
     }
     inhoud.prepend(blok);
    }
   }
  }catch(e){}
 };
 tick();setInterval(()=>{if(!document.hidden)tick()},1200);
}
const RONDE_BJ_JS="("+rondeBjClient.toString()+")();";
