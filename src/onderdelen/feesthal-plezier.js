// ============================================================
// FEESTHAL plezier (alleen browserkant, laatste client-laag)
// De show-laag bovenop de één-scherm-shell:
// - presentator met grappige Nederlandse teksten op de momenten
//   dat het ertoe doet (ronde, onthulling, podium, avondstart)
// - confetti bij goed antwoord, podium en finale (respecteert
//   rustige weergave / reduced motion)
// - complimenten & plagen via de chat (💌), gericht aan tafel
// - tafelkaarten (🎲): trek een lach/proost/bluf/durf/Klazienaveen-
//   kaart, wijs automatisch iemand aan tafel aan en stuur hem naar
//   de groepschat — lach tussen de spellen door, zonder spel te starten
// - rad van de tafel (🎡): draai voor wie begint, welk spel er komt
//   of een taak voor de tafel (drankjes halen, bitterballen, proost)
//   — beslist eerlijk en met tromgeroffel wat de tafel niet kan kiezen
// - eretitels van de avond (🏅): kies iemand aan tafel, onthul met
//   fanfare een eretitel (held/lach/tafelheld) en stuur hem naar de
//   groepschat — kleine ceremonie tussen de spellen door
// De vier plezier-knoppen staan gelabeld in een balk onder de
// chatkop, zodat ze vindbaar zijn zonder de kop vol te proppen.
// - finale-drama: spotlight, tromgeroffel, fanfare, applaus en
//   een deel-knop voor het kampioensmoment
// - lobby-ticker met subtiele Klazienaveen-grapjes
// - score-pop en comeback-alert
// Alles past binnen het ene telefoonscherm: toasts en overlays
// zijn fixed en verlengen de pagina nooit.
// ============================================================

function plezierClient(){
 const st=document.createElement("style");
 st.id="plStijl";
 st.textContent=`
 #plPresentator{position:fixed;left:50%;top:calc(58px + env(safe-area-inset-top,0px));
  transform:translate(-50%,-14px);z-index:85;max-width:92vw;padding:10px 16px;
  border-radius:999px;background:#ffffff;color:#241407;font-size:15px;font-weight:850;
  text-align:center;box-shadow:0 12px 30px #000a;opacity:0;pointer-events:none;
  transition:opacity .22s ease,transform .22s ease}
 #plPresentator.pl-zichtbaar{opacity:1;transform:translate(-50%,0)}
 .pl-confetti{position:fixed;top:-24px;z-index:86;pointer-events:none;
  animation:plVal linear forwards}
 @keyframes plVal{to{transform:translateY(108dvh) rotate(720deg);opacity:.15}}
 body[data-effects="off"] .pl-confetti{display:none}
 #plSpotlight{position:fixed;inset:0;z-index:64;pointer-events:none;opacity:0;
  background:radial-gradient(ellipse 62% 46% at 50% 38%,transparent 0 46%,#000c 78%);
  transition:opacity .8s ease}
 #plSpotlight.pl-aan{opacity:1}
 .pl-score-pop{animation:plPop .45s ease}
 @keyframes plPop{35%{transform:scale(1.14)}}
 body[data-effects="off"] .pl-score-pop{animation:none}
 #plCompliment .pl-lijst{flex:1 1 auto;min-height:0;overflow-y:auto;
  display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}
 #plCompliment .pl-lijst button{min-height:54px;font-size:15px;text-align:left;
  padding:10px 14px}
 #plCompliment .pl-kop{color:#ffe6c7;font-size:14px;font-weight:800;margin:6px 0 0}
 #plTafelkaart .pl-chips{display:flex;flex-wrap:wrap;gap:8px;flex:none}
 #plTafelkaart .pl-chip{min-height:44px;width:auto;padding:8px 13px;
  border-radius:999px;font-size:15px;font-weight:800}
 #plTafelkaart .pl-chip.pl-gekozen{outline:3px solid #ffffff;outline-offset:2px;
  box-shadow:0 0 0 6px #ff7a00;font-weight:950}
 #plTafelkaart .pl-kaart{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:14px;text-align:center;
  background:linear-gradient(160deg,#fff7e8,#ffd9a0);color:#241407;
  border-radius:22px;padding:22px 18px;box-shadow:0 16px 38px #0009}
 #plTafelkaart .pl-kaart-soort{font-size:15px;font-weight:950;
  letter-spacing:.06em;text-transform:uppercase;color:#9a4a00}
 #plTafelkaart .pl-kaart-tekst{font-size:clamp(22px,6.4vw,30px);
  line-height:1.28;font-weight:900}
 #plTafelkaart .pl-kaart-wie{font-size:17px;font-weight:850;
  background:#241407;color:#ffe6c7;border-radius:999px;padding:8px 16px}
 #plTafelkaart .pl-kaart-knoppen{display:flex;gap:10px;flex:none}
 #plTafelkaart .pl-kaart-knoppen button{flex:1;min-height:56px;font-size:17px}
 .pl-kaart-pop{animation:plKaartPop .42s ease}
 @keyframes plKaartPop{0%{transform:scale(.92) rotate(-1.6deg)}
  55%{transform:scale(1.03) rotate(1deg)}}
 body[data-effects="off"] .pl-kaart-pop{animation:none}
 #plRad .pl-chips{display:flex;flex-wrap:wrap;gap:8px;flex:none}
 #plRad .pl-chip{min-height:44px;width:auto;padding:8px 13px;
  border-radius:999px;font-size:15px;font-weight:800}
 #plRad .pl-chip.pl-gekozen{outline:3px solid #ffffff;outline-offset:2px;
  box-shadow:0 0 0 6px #ff7a00;font-weight:950}
 #plRad .pl-rad-vak{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:14px;text-align:center;
  background:radial-gradient(circle at 50% 32%,#fff7e8,#ffd9a0 72%);
  color:#241407;border-radius:22px;padding:22px 18px;
  box-shadow:0 16px 38px #0009}
 #plRad .pl-rad-wiel{font-size:54px;line-height:1}
 #plRad .pl-rad-draait .pl-rad-wiel{animation:plRadDraai .7s linear infinite}
 @keyframes plRadDraai{to{transform:rotate(360deg)}}
 body[data-effects="off"] #plRad .pl-rad-draait .pl-rad-wiel{animation:none}
 #plRad .pl-rad-uitkomst{font-size:clamp(24px,7vw,34px);
  line-height:1.25;font-weight:950}
 #plRad .pl-rad-sub{font-size:16px;font-weight:850;color:#9a4a00}
 #plRad .pl-rad-knoppen{display:flex;gap:10px;flex:none}
 #plRad .pl-rad-knoppen button{flex:1;min-height:56px;font-size:17px}
 #plRad .pl-rad-knoppen button:disabled{opacity:.45}
 #plBalk{display:flex;gap:8px;flex:none}
 #plBalk button{flex:1;min-height:48px;padding:8px 4px;font-size:14px;
  font-weight:850;white-space:nowrap;overflow:hidden}
 #plEretitel .pl-kop{color:#ffe6c7;font-size:14px;font-weight:800;margin:2px 0 0}
 #plEretitel .pl-chips{display:flex;flex-wrap:wrap;gap:8px;flex:none}
 #plEretitel .pl-speler-chips{flex:0 1 auto;min-height:0;max-height:140px;
  overflow-y:auto;overscroll-behavior:contain}
 #plEretitel .pl-chip{min-height:44px;width:auto;padding:8px 13px;
  border-radius:999px;font-size:15px;font-weight:800}
 #plEretitel .pl-chip.pl-gekozen{outline:3px solid #ffffff;outline-offset:2px;
  box-shadow:0 0 0 6px #ff7a00;font-weight:950}
 #plEretitel .pl-ere-vak{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:10px;text-align:center;
  background:radial-gradient(circle at 50% 30%,#fff7e8,#ffd9a0 74%);
  color:#241407;border-radius:22px;padding:22px 18px;
  box-shadow:0 16px 38px #0009}
 #plEretitel .pl-ere-medaille{font-size:54px;line-height:1}
 #plEretitel .pl-ere-wie{font-size:17px;font-weight:850;color:#9a4a00}
 #plEretitel .pl-ere-titel{font-size:clamp(24px,7vw,34px);
  line-height:1.25;font-weight:950}
 #plEretitel .pl-ere-knoppen{display:flex;gap:10px;flex:none}
 #plEretitel .pl-ere-knoppen button{flex:1;min-height:56px;font-size:17px}
 #plEretitel .pl-ere-knoppen button:disabled{opacity:.45}
 @media (prefers-reduced-motion:reduce){
  .pl-confetti{display:none}#plPresentator{transition:none}
  .pl-score-pop{animation:none}#plSpotlight{transition:none}
  .pl-kaart-pop{animation:none}
  #plRad .pl-rad-draait .pl-rad-wiel{animation:none}}
 `;
 document.head.appendChild(st);

 const qsa=(sel,root)=>{try{return [...(root||document).querySelectorAll(sel)]}catch(e){return[]}};
 const kies=a=>a[Math.floor(Math.random()*a.length)];
 const rustig=()=>document.body.dataset.effects==="off"
  ||(typeof window!=="undefined"&&window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

 // ---------- Geluid: fanfare, tromgeroffel, applaus ----------
 let AC=null;
 const ac=()=>{try{
  if(localStorage.getItem("feesthal-mute")==="1")return null;
  if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state!=="running")AC.resume();
  return AC;
 }catch(e){return null}};
 function toon(freq,delay,dur,vol,type){
  const c=ac();if(!c)return;
  const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;
  o.type=type||"triangle";o.frequency.value=freq;
  g.gain.setValueAtTime(vol||.06,t);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.03);
 }
 const fanfare=()=>[523,659,784,1047,784,1047,1319,1568]
  .forEach((f,i)=>toon(f,i*.13,.22,.07));
 const tromgeroffel=()=>{
  const c=ac();if(!c)return;
  for(let i=0;i<16;i++)toon(90+Math.random()*40,i*.07,.06,.09,"sine");
 };
 const applaus=()=>{
  const c=ac();if(!c)return;
  const duur=1.1,buf=c.createBuffer(1,c.sampleRate*duur,c.sampleRate);
  const data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++)
   data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,1.6)*.5;
  const src=c.createBufferSource();src.buffer=buf;
  const f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=1400;
  const g=c.createGain();g.gain.value=.16;
  src.connect(f);f.connect(g);g.connect(c.destination);src.start();
 };
 const tril=patroon=>{try{
  if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
   navigator.vibrate(patroon);
 }catch(e){}};

 // ---------- Presentator ----------
 let presTimer=null;
 function presenteer(tekst,ms){
  let el=$("plPresentator");
  if(!el){
   el=document.createElement("div");el.id="plPresentator";
   el.setAttribute?.("aria-live","polite");
   document.body.appendChild(el);
  }
  el.textContent=tekst;
  el.classList.add("pl-zichtbaar");
  clearTimeout(presTimer);
  presTimer=setTimeout(()=>el.classList.remove("pl-zichtbaar"),ms||3200);
 }
 const RONDE_TEKSTEN=[
  "🎙️ Daar gaan we weer!","🎙️ De spanning stijgt aan tafel…",
  "🎙️ Niemand knipperen nu!","🎙️ Dit wordt er eentje voor de boeken.",
  "🎙️ Zet je schrap, sterren van de avond!","🎙️ De Feesthal houdt de adem in…",
  "🎙️ Biertjes neer, ogen op het scherm!","🎙️ Wie durft, die wint!"];
 const GOED_TEKSTEN=[
  "🎉 BAM! Dat is raak!","🎉 Kijk dat eens, pure klasse!",
  "🎉 De tafel ontploft!","🎉 Alsof je het wist! (Wist je het?)",
  "🎉 Klazienaveen is trots op je!","🎉 Dat verdient een bitterbal!",
  "🎉 Bruno blaft van blijdschap! 🐶"];
 const FOUT_TEKSTEN=[
  "😅 Oei. Dat was… creatief.","😅 De jury kijkt even de andere kant op.",
  "😅 Volgende ronde, nieuwe kansen!","😅 Zelfs de beste struikelen wel eens.","😅 Dat antwoord gaat het archief in.",
  "😅 Moedig. Fout, maar moedig."];
 const WACHT_TEKSTEN=[
  "🤔 Iemand denkt nog héél diep na…","⏳ De klok tikt, de tafel wacht…",
  "🍺 Perfect moment voor een slokje.","🤫 Sst… er wordt gebluft.",
  "🎲 De spanning is om te snijden."];

 // ---------- Confetti ----------
 function confetti(aantal){
  if(rustig())return;
  const tekens=["🎉","🎊","✨","🧡","🟠","🇳🇱","⭐","🎈"];
  for(let i=0;i<(aantal||26);i++){
   const s=document.createElement("span");
   s.className="pl-confetti";s.textContent=kies(tekens);
   s.style.left=(Math.random()*92)+"%";
   s.style.fontSize=(14+Math.random()*14)+"px";
   s.style.animationDuration=(1.7+Math.random()*1.5)+"s";
   s.style.animationDelay=(Math.random()*.45)+"s";
   document.body.appendChild(s);
   setTimeout(()=>s.remove(),3800);
  }
 }

 // ---------- Plezier-balk in de chat ----------
 // Gelabelde knoppen onder de chatkop in plaats van losse emoji's
 // in de kop: vindbaar, grote tikdoelen, en de kop blijft rustig
 // op een smal telefoonscherm. Valt terug op de kop als de
 // chat-overlay onverhoopt ontbreekt.
 const plBalk=document.createElement("div");plBalk.id="plBalk";
 let plBalkGeplaatst=false;
 try{
  const chatOverlay=document.querySelector("#esChat");
  if(chatOverlay){
   chatOverlay.insertBefore(plBalk,chatOverlay.children?.[1]||null);
   plBalkGeplaatst=true;
  }
 }catch(e){}
 function plezierKnop(id,label,aria,actie){
  const b=document.createElement("button");
  b.type="button";b.id=id;b.textContent=label;
  b.setAttribute?.("aria-label",aria);
  b.onclick=actie;
  if(plBalkGeplaatst){plBalk.appendChild(b);return b}
  try{
   const chatKop=document.querySelector("#esChat .es-overlay-kop");
   if(chatKop)chatKop.insertBefore?.(b,chatKop.lastElementChild);
  }catch(e){}
  return b;
 }

 // ---------- Complimenten & plagen ----------
 const COMPLIMENTEN=[
  "💌 Je bent echt een aanwinst voor deze tafel!",
  "💌 Die lach van jou maakt de hele avond beter.",
  "💌 Als er een prijs was voor gezelligheid, won jij hem.",
  "💌 Je speelt als een kampioen, dat zie je zo.",
  "💌 Zonder jou was dit maar een halve spelavond.",
  "💌 Je bent officieel de MVP van Klazienaveen.",
  "💌 Jij maakt zelfs verliezen gezellig.",
  "💌 Als gezelligheid punten gaf, stond jij bovenaan."];
 const PLAGEN=[
  "😜 Die vorige ronde… zullen we het er maar niet over hebben?",
  "😜 Je blufgezicht is echt hopeloos, en dat is prachtig.",
  "😜 De bierhaler-trofee heeft je naam er al op staan.",
  "😜 Zelfs Zwartemeer had die vraag goed gehad.",
  "😜 Je speelt alsof de punten optioneel zijn.",
  "😜 Dat was zo fout dat het bijna weer goed was.",
  "😜 Je strategie is… een mysterie voor iedereen.",
  "😜 De comeback van de eeuw begint nu, toch?"];
 const sheet=document.createElement("div");
 sheet.className="es-overlay";sheet.id="plCompliment";
 const kop=document.createElement("div");kop.className="es-overlay-kop";
 const titel=document.createElement("h2");titel.textContent="💌 Compliment of plaag";
 const sluit=document.createElement("button");
 sluit.className="secondary";sluit.type="button";sluit.textContent="Sluiten ✕";
 sluit.onclick=()=>sheet.classList.remove("es-open");
 kop.append(titel,sluit);sheet.appendChild(kop);
 const lijst=document.createElement("div");lijst.className="pl-lijst";
 const voegToe=(kopTekst,teksten)=>{
  const h=document.createElement("p");h.className="pl-kop";h.textContent=kopTekst;
  lijst.appendChild(h);
  teksten.forEach(t=>{
   const b=document.createElement("button");
   b.type="button";b.className="secondary";b.textContent=t;
   b.onclick=()=>{
    const me=(state?.players||[]).find(p=>p.id===playerId);
    send("chat",{text:t});
    sheet.classList.remove("es-open");
    presenteer(t.startsWith("💌")?"💌 Compliment verstuurd!":"😜 Plaag verstuurd!",2200);
    tril(25);
   };
   lijst.appendChild(b);
  });
 };
 voegToe("💌 Geef een compliment",COMPLIMENTEN);
 voegToe("😜 Plaag de tafel",PLAGEN);
 sheet.appendChild(lijst);
 document.body.appendChild(sheet);
 plezierKnop("plComplimentKnop","💌 Compliment",
  "Compliment of plaag sturen",()=>sheet.classList.add("es-open"));

 // ---------- Tafelkaarten: lach tussen de spellen door ----------
 const TAFELKAARTEN={
  "😂 Lach":[
   "Doe je beste imitatie van iemand aan tafel. De tafel raadt wie.",
   "Vertel in 20 seconden je meest gênante moment van dit jaar.",
   "Praat de komende minuut als een sportcommentator over de tafel.",
   "Doe alsof je een weerbericht presenteert over deze kamer.",
   "Zing het refrein van het eerste liedje dat in je opkomt.",
   "Beschrijf je buurman alsof het een natuurdocumentaire is.",
   "Doe je beste dansmove zittend op je stoel. Vol overtuiging.",
   "Vertel een mop. Niemand lacht? Dan vertelt de tafel er één terug.",
   "Imiteer een dier tot iemand het raadt. Geluid verplicht.",
   "Geef iedereen aan tafel een bijnaam en leg er één uit.",
   "Doe alsof je een prijs wint en bedank de tafel overdreven emotioneel.",
   "Spreek de volgende zin uit met een bekakt accent: de bitterballen zijn op."],
  "🍺 Proost":[
   "Proost op de persoon links van je en zeg waarom die geweldig is.",
   "Iedereen heft het glas: op Klazienaveen! 🧡",
   "Proost met je buurman zonder je ellebogen van tafel te halen.",
   "De tafel kiest: wie verdient er nu een proost? Die persoon heft als eerste.",
   "Proost op de verliezer van de vorige ronde. Comeback komt eraan!",
   "Drink (of doe alsof) als een koning/koningin die net is gekroond.",
   "Proost op Bruno! 🐶 Iedereen doet één blaf. Ja, echt.",
   "Verzin een proostspreuk van maximaal vijf woorden. De tafel herhaalt hem.",
   "Proost achterstevoren: glas omhoog, dan pas kijken naar wie je proost.",
   "Iedereen proost op de persoon tegenover zich. Oogcontact verplicht!",
   "Proost op de kok, de gastheer of degene met de lekkerste snacks.",
   "Water telt ook: proost op morgen, dat we ons dit nog herinneren."],
  "🤥 Bluf":[
   "Vertel twee waarheden en één leugen over jezelf. De tafel stemt.",
   "Bluf: hoeveel bitterballen passen er in deze kamer? Grootste bluf wint.",
   "Verzin ter plekke een excuus waarom je te laat zou komen. Overtuig de tafel.",
   "Doe alsof je een expert bent en leg uit hoe een koelkast écht werkt.",
   "Bluf een feit over Klazienaveen. Klinkt het echt, dan telt het.",
   "Verkoop de tafel een denkbeeldig product in 20 seconden.",
   "Vertel een vakantieverhaal dat half waar is. Waar zit de leugen?",
   "Doe alsof je de burgemeester bent en open officieel deze spelavond.",
   "Bluf: wat staat er op de achterkant van je telefoon? Niemand mag kijken.",
   "Verzin een nieuwe spelregel voor vanavond en verdedig hem bloedserieus.",
   "Doe alsof je net een wereldrecord hebt gebroken. Welke? Jij kiest.",
   "Vertel wat je gisteren at, maar maak er één spectaculair detail bij."],
  "💪 Durf":[
   "Kijk iemand 20 seconden aan zonder te lachen. Lukt het?",
   "Doe 10 seconden je beste standbeeld. De tafel maakt een foto in gedachten.",
   "Zeg het alfabet achterstevoren zo ver als je komt. Hardop!",
   "Balanceer een lepel op je neus tot de volgende kaart.",
   "Doe een compliment aan iedereen aan tafel, één voor één, zonder te stoppen.",
   "Praat één minuut zonder de letter e. De tafel telt je fouten.",
   "Doe alsof de vloer lava is tot de volgende ronde begint.",
   "Laat de tafel je kapsel beoordelen met een cijfer. Accepteer het vonnis.",
   "Fluit een liedje tot iemand het raadt. Geen hints!",
   "Doe je beste robotdans, zittend, met geluidseffecten.",
   "Noem in 15 seconden zoveel mogelijk dingen die oranje zijn.",
   "Wissel één minuut van stoel met iemand. Nieuwe plek, nieuw geluk."],
  "🌷 Klazienaveen":[
   "Roep: Klazienaveen is het mooiste dorp van de wereld! De tafel antwoordt: JA!",
   "Verzin een slogan voor Klazienaveen die op een bord langs de weg kan.",
   "Doe alsof de geheime zender live is en kondig het volgende spel aan. 📻",
   "Benoem drie dingen waar Klazienaveen beter in is dan Zwartemeer.",
   "Zing of neurie een zelfverzonnen Klazienaveen-refrein van twee regels.",
   "Vertel je mooiste herinnering aan Klazienaveen of deze streek.",
   "Doe alsof je een toerist rondleidt: wat is dé bezienswaardigheid hier?",
   "Verzin een nieuwe feestdag voor Klazienaveen. Wat vieren we en hoe?",
   "Bruno krijgt een standbeeld: waar komt het te staan en wat staat erop? 🐶",
   "Doe je beste Drentse uitspraak en vertaal hem voor de tafel.",
   "Als Klazienaveen een eigen vlag kreeg: wat staat erop? Beschrijf hem.",
   "Proost op de geheime zender en wie er vanavond allemaal meeluisteren. 📻"]
 };
 const kaartSheet=document.createElement("div");
 kaartSheet.className="es-overlay";kaartSheet.id="plTafelkaart";
 const kaartKop=document.createElement("div");kaartKop.className="es-overlay-kop";
 const kaartTitel=document.createElement("h2");kaartTitel.textContent="🎲 Tafelkaart";
 const kaartSluit=document.createElement("button");
 kaartSluit.className="secondary";kaartSluit.type="button";
 kaartSluit.textContent="Sluiten ✕";
 kaartSluit.onclick=()=>kaartSheet.classList.remove("es-open");
 kaartKop.append(kaartTitel,kaartSluit);kaartSheet.appendChild(kaartKop);
 const chips=document.createElement("div");chips.className="pl-chips";
 let gekozenSoort="Alles",huidigeKaart=null,vorigeKaart="";
 const kaartVak=document.createElement("div");kaartVak.className="pl-kaart";
 const kaartSoort=document.createElement("div");kaartSoort.className="pl-kaart-soort";
 const kaartTekst=document.createElement("div");kaartTekst.className="pl-kaart-tekst";
 const kaartWie=document.createElement("div");kaartWie.className="pl-kaart-wie";
 kaartVak.append(kaartSoort,kaartTekst,kaartWie);
 const trekKaart=(stil)=>{
  const soorten=gekozenSoort==="Alles"?Object.keys(TAFELKAARTEN):[gekozenSoort];
  let soort=kies(soorten),tekst=kies(TAFELKAARTEN[soort]);
  for(let i=0;i<8&&tekst===vorigeKaart;i++){
   soort=kies(soorten);tekst=kies(TAFELKAARTEN[soort]);
  }
  vorigeKaart=tekst;
  const spelers=(typeof state!=="undefined"&&state?.players||[])
   .filter(p=>p&&p.name&&p.connected!==false);
  const wie=spelers.length?kies(spelers).name:"de hele tafel";
  huidigeKaart={soort,tekst,wie};
  kaartSoort.textContent=soort;
  kaartTekst.textContent=tekst;
  kaartWie.textContent="👉 Aan de beurt: "+wie;
  kaartVak.classList.remove("pl-kaart-pop");
  void kaartVak.offsetWidth;
  kaartVak.classList.add("pl-kaart-pop");
  if(!stil){tril(30);toon(660,0,.09,.045);toon(880,.09,.11,.05)}
 };
 const chipKnoppen={};
 ["Alles",...Object.keys(TAFELKAARTEN)].forEach(soort=>{
  const b=document.createElement("button");
  b.type="button";b.className="secondary pl-chip";
  b.onclick=()=>{gekozenSoort=soort;verversChips();trekKaart()};
  chipKnoppen[soort]=b;chips.appendChild(b);
 });
 function verversChips(){
  Object.entries(chipKnoppen).forEach(([soort,b])=>{
   const aan=soort===gekozenSoort;
   b.classList.toggle("pl-gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
   b.textContent=(aan?"✓ Gekozen: ":"")+(soort==="Alles"?"🎲 Alles":soort);
  });
 }
 kaartSheet.appendChild(chips);
 kaartSheet.appendChild(kaartVak);
 const kaartKnoppen=document.createElement("div");
 kaartKnoppen.className="pl-kaart-knoppen";
 const nieuweKnop=document.createElement("button");
 nieuweKnop.type="button";nieuweKnop.className="secondary";
 nieuweKnop.textContent="🎲 Nieuwe kaart";
 nieuweKnop.onclick=()=>trekKaart();
 const stuurKnop=document.createElement("button");
 stuurKnop.type="button";stuurKnop.textContent="📣 Stuur naar tafel";
 stuurKnop.onclick=()=>{
  if(!huidigeKaart)trekKaart();
  const tekst=("🎲 Tafelkaart ("+huidigeKaart.soort+") voor "
   +huidigeKaart.wie+": "+huidigeKaart.tekst).slice(0,240);
  if(typeof send==="function")send("chat",{text:tekst});
  kaartSheet.classList.remove("es-open");
  presenteer("🎲 Kaart naar de tafel gestuurd!",2400);
  confetti(14);tril([35,40,70]);
 };
 kaartKnoppen.append(nieuweKnop,stuurKnop);
 kaartSheet.appendChild(kaartKnoppen);
 document.body.appendChild(kaartSheet);
 verversChips();trekKaart(true);
 plezierKnop("plTafelkaartKnop","🎲 Tafelkaart","Tafelkaart trekken",
  ()=>{trekKaart();kaartSheet.classList.add("es-open")});

 // ---------- Rad van de tafel: het rad beslist ----------
 const RAD_SPELLEN=["Hoger of Lager","Wereldraadsel","Teken & Raad",
  "Schat het!","🌍 Waar ben ik? (Geo-raadspel)","Snelrekenen","Kleurenkwis",
  "Spreekwoorden","Weetjes-quiz","Wachten op groen","Blufquiz",
  "Meest waarschijnlijke…","Golflengte","Zeg hetzelfde",
  "Emoji-raadsel","Wie ben ik?","Doorfluistertekening","Duel aan tafel"];
 const RAD_TAKEN=[
  "haalt de volgende ronde drankjes 🍺",
  "zorgt voor bitterballen of iets lekkers 🍟",
  "brengt een proost uit op Klazienaveen 🌷",
  "kiest het volgende spel 🎮",
  "doet de presentatie van het volgende spel 🎙️",
  "haalt water voor de hele tafel 💧 (held!)",
  "zet de muziek een tandje harder 🎶",
  "vertelt een mop aan tafel 😂",
  "is de officiële scheidsrechter van de volgende ronde ⚖️",
  "mag als eerste een tafelkaart trekken 🎲",
  "krijgt een applaus van de hele tafel 👏",
  "kiest wie er na hem/haar aan de beurt is 👉",
  "doet een dansje, zittend mag ook 💃",
  "proost met iedereen aan tafel, één voor één 🍻",
  "bewaakt de snacks tegen Bruno 🐶",
  "roept: Klazienaveen is het mooiste dorp van de wereld! 🌷"];
 const RAD_MODI={
  "👤 Wie begint?":{
   sub:"begint de volgende ronde!",
   opties:()=>{
    const spelers=(typeof state!=="undefined"&&state?.players||[])
     .filter(p=>p&&p.name&&p.connected!==false).map(p=>p.name);
    return spelers.length?spelers:["de hele tafel"];
   }},
  "🎮 Welk spel?":{
   sub:"dat wordt het volgende spel!",
   opties:()=>RAD_SPELLEN},
  "🍺 Taak":{
   sub:"de tafel heeft besloten!",
   opties:()=>{
    const spelers=(typeof state!=="undefined"&&state?.players||[])
     .filter(p=>p&&p.name&&p.connected!==false).map(p=>p.name);
    const wie=spelers.length?spelers:["De hele tafel"];
    return wie.flatMap(naam=>RAD_TAKEN.map(taak=>naam+" "+taak));
   }}
 };
 const radSheet=document.createElement("div");
 radSheet.className="es-overlay";radSheet.id="plRad";
 const radKop=document.createElement("div");radKop.className="es-overlay-kop";
 const radTitel=document.createElement("h2");
 radTitel.textContent="🎡 Rad van de tafel";
 const radSluit=document.createElement("button");
 radSluit.className="secondary";radSluit.type="button";
 radSluit.textContent="Sluiten ✕";
 radSluit.onclick=()=>radSheet.classList.remove("es-open");
 radKop.append(radTitel,radSluit);radSheet.appendChild(radKop);
 const radChips=document.createElement("div");radChips.className="pl-chips";
 let radModus="👤 Wie begint?",radUitkomst="",radVorige="",radDraait=false;
 const radVak=document.createElement("div");radVak.className="pl-rad-vak";
 const radWiel=document.createElement("div");radWiel.className="pl-rad-wiel";
 radWiel.textContent="🎡";
 const radTekst=document.createElement("div");
 radTekst.className="pl-rad-uitkomst";
 radTekst.textContent="Draai aan het rad!";
 const radSub=document.createElement("div");radSub.className="pl-rad-sub";
 radSub.textContent="Het rad beslist, de tafel gehoorzaamt.";
 radVak.append(radWiel,radTekst,radSub);
 const radKnoppen=document.createElement("div");
 radKnoppen.className="pl-rad-knoppen";
 const draaiKnop=document.createElement("button");
 draaiKnop.type="button";draaiKnop.textContent="🎡 Draai!";
 const radStuurKnop=document.createElement("button");
 radStuurKnop.type="button";radStuurKnop.className="secondary";
 radStuurKnop.textContent="📣 Stuur naar tafel";
 radStuurKnop.disabled=true;
 radKnoppen.append(draaiKnop,radStuurKnop);
 function radKlaar(uitkomst){
  radDraait=false;radUitkomst=uitkomst;radVorige=uitkomst;
  radTekst.textContent=uitkomst;
  radSub.textContent=RAD_MODI[radModus].sub;
  radVak.classList.remove("pl-rad-draait");
  draaiKnop.disabled=false;radStuurKnop.disabled=false;
  confetti(16);tril([40,40,90]);
  toon(784,0,.14,.06);toon(1047,.13,.2,.065);
 }
 function draaiRad(){
  if(radDraait)return;
  const opties=RAD_MODI[radModus].opties();
  let uitkomst=kies(opties);
  for(let i=0;i<8&&opties.length>1&&uitkomst===radVorige;i++)
   uitkomst=kies(opties);
  radUitkomst="";radStuurKnop.disabled=true;
  if(rustig()||opties.length<2){radKlaar(uitkomst);return}
  radDraait=true;draaiKnop.disabled=true;
  radVak.classList.add("pl-rad-draait");
  radSub.textContent="Het rad draait… 🎡";
  let stap=0;
  const stappen=16+Math.floor(Math.random()*6);
  const tik=()=>{
   stap++;
   if(stap>=stappen){radKlaar(uitkomst);return}
   radTekst.textContent=kies(opties);
   toon(440+stap*22,0,.05,.035,"square");
   tril(8);
   setTimeout(tik,55+stap*stap*1.15);
  };
  tik();
 }
 draaiKnop.onclick=draaiRad;
 radStuurKnop.onclick=()=>{
  if(!radUitkomst)return;
  const tekst=("🎡 Rad van de tafel ("+radModus+"): "
   +radUitkomst+" — "+RAD_MODI[radModus].sub).slice(0,240);
  if(typeof send==="function")send("chat",{text:tekst});
  radSheet.classList.remove("es-open");
  presenteer("🎡 Het rad heeft gesproken!",2600);
  confetti(14);tril([35,40,70]);
 };
 const radChipKnoppen={};
 Object.keys(RAD_MODI).forEach(modus=>{
  const b=document.createElement("button");
  b.type="button";b.className="secondary pl-chip";
  b.onclick=()=>{
   if(radDraait)return;
   radModus=modus;radVorige="";verversRadChips();
   radTekst.textContent="Draai aan het rad!";
   radSub.textContent="Het rad beslist, de tafel gehoorzaamt.";
   radUitkomst="";radStuurKnop.disabled=true;
  };
  radChipKnoppen[modus]=b;radChips.appendChild(b);
 });
 function verversRadChips(){
  Object.entries(radChipKnoppen).forEach(([modus,b])=>{
   const aan=modus===radModus;
   b.classList.toggle("pl-gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
   b.textContent=(aan?"✓ Gekozen: ":"")+modus;
  });
 }
 verversRadChips();
 radSheet.append(radChips,radVak,radKnoppen);
 document.body.appendChild(radSheet);
 plezierKnop("plRadKnop","🎡 Rad","Rad van de tafel draaien",
  ()=>radSheet.classList.add("es-open"));

 // ---------- Eretitels van de avond: kleine ceremonie ----------
 const ERETITELS={
  "🏆 Held":[
   "Kampioen van de Feesthal",
   "Legende van Klazienaveen 🌷",
   "MVP van de tafel",
   "Ster van de zaterdagavond ⭐",
   "Meester van de comeback 🚀",
   "Scherpschutter van de avond 🎯",
   "Gouden brein van de tafel 🧠",
   "Trots van de geheime zender 📻",
   "Ereburger van Klazienaveen 🌷",
   "Held van de laatste ronde 🔥"],
  "😂 Lach":[
   "Blufgezicht van het jaar 🤥",
   "Kampioen creatief antwoorden",
   "Officieel snackbewaker tegen Bruno 🐶",
   "Meest verdachte speler aan tafel 👀",
   "Kampioen bijna-goed 😅",
   "Recordhouder net-niet",
   "Grootmeester van de smoes",
   "Levend standbeeld van de avond",
   "Ster in verliezen met stijl",
   "Hoofdverdachte van Zwartemeer 👀"],
  "🍺 Tafelheld":[
   "Bitterballenbaas van de avond 🍟",
   "Proostmeester van Klazienaveen 🍻",
   "Held van de drankronde 🍺",
   "Bewaker van de snacks",
   "Sfeermaker van de tafel 🎉",
   "Beste gast aan tafel",
   "Muziekchef van de avond 🎶",
   "Scheidsrechter met het laatste woord ⚖️",
   "Aanvoerder van de proost 🍻",
   "Redder van de lege glazen"]
 };
 const ereSheet=document.createElement("div");
 ereSheet.className="es-overlay";ereSheet.id="plEretitel";
 const ereKop=document.createElement("div");ereKop.className="es-overlay-kop";
 const ereTitelKop=document.createElement("h2");
 ereTitelKop.textContent="🏅 Eretitel van de avond";
 const ereSluit=document.createElement("button");
 ereSluit.className="secondary";ereSluit.type="button";
 ereSluit.textContent="Sluiten ✕";
 ereSluit.onclick=()=>ereSheet.classList.remove("es-open");
 ereKop.append(ereTitelKop,ereSluit);ereSheet.appendChild(ereKop);
 const ereWieKop=document.createElement("p");ereWieKop.className="pl-kop";
 ereWieKop.textContent="Wie krijgt de eretitel?";
 const ereSpelerChips=document.createElement("div");
 ereSpelerChips.className="pl-chips pl-speler-chips";
 const ereSoortKop=document.createElement("p");ereSoortKop.className="pl-kop";
 ereSoortKop.textContent="Wat voor titel?";
 const ereSoortChips=document.createElement("div");
 ereSoortChips.className="pl-chips";
 let ereWie="",ereSoort="🎲 Verrassing",ereTitel="";
 const ereUitgedeeld=new Set();
 const ereVak=document.createElement("div");ereVak.className="pl-ere-vak";
 const ereMedaille=document.createElement("div");
 ereMedaille.className="pl-ere-medaille";ereMedaille.textContent="🏅";
 const ereWieTekst=document.createElement("div");
 ereWieTekst.className="pl-ere-wie";
 const ereTitelTekst=document.createElement("div");
 ereTitelTekst.className="pl-ere-titel";
 ereVak.append(ereMedaille,ereWieTekst,ereTitelTekst);
 const ereKnoppen=document.createElement("div");
 ereKnoppen.className="pl-ere-knoppen";
 const ereOnthulKnop=document.createElement("button");
 ereOnthulKnop.type="button";ereOnthulKnop.textContent="🏅 Onthul eretitel";
 const ereStuurKnop=document.createElement("button");
 ereStuurKnop.type="button";ereStuurKnop.className="secondary";
 ereStuurKnop.textContent="📣 Stuur naar tafel";
 ereStuurKnop.disabled=true;
 ereKnoppen.append(ereOnthulKnop,ereStuurKnop);
 function ereReset(){
  ereTitel="";ereStuurKnop.disabled=true;
  ereWieTekst.textContent=ereWie?ereWie+" wordt…":"Kies iemand aan tafel";
  ereTitelTekst.textContent="…en de eretitel is?";
 }
 function ereChip(label,aan,actie){
  const b=document.createElement("button");
  b.type="button";b.className="secondary pl-chip";
  b.classList.toggle("pl-gekozen",aan);
  b.setAttribute?.("aria-pressed",aan?"true":"false");
  b.textContent=(aan?"✓ Gekozen: ":"")+label;
  b.onclick=actie;
  return b;
 }
 function verversEreSpelers(){
  const spelers=(typeof state!=="undefined"&&state?.players||[])
   .filter(p=>p&&p.name&&p.connected!==false).map(p=>p.name);
  const namen=spelers.length?spelers:["de hele tafel"];
  if(!namen.includes(ereWie))ereWie=kies(namen);
  if(ereSpelerChips.replaceChildren)ereSpelerChips.replaceChildren();
  else if(Array.isArray(ereSpelerChips.children))
   ereSpelerChips.children.length=0;
  namen.forEach(naam=>{
   ereSpelerChips.appendChild(ereChip(naam,naam===ereWie,()=>{
    ereWie=naam;verversEreSpelers();ereReset();tril(20);
   }));
  });
 }
 function verversEreSoorten(){
  if(ereSoortChips.replaceChildren)ereSoortChips.replaceChildren();
  else if(Array.isArray(ereSoortChips.children))
   ereSoortChips.children.length=0;
  ["🎲 Verrassing",...Object.keys(ERETITELS)].forEach(soort=>{
   ereSoortChips.appendChild(ereChip(soort,soort===ereSoort,()=>{
    ereSoort=soort;verversEreSoorten();ereReset();tril(20);
   }));
  });
 }
 ereOnthulKnop.onclick=()=>{
  if(!ereWie)verversEreSpelers();
  const pool=ereSoort==="🎲 Verrassing"
   ?Object.values(ERETITELS).flat():ERETITELS[ereSoort];
  let beschikbaar=pool.filter(t=>!ereUitgedeeld.has(t));
  if(!beschikbaar.length){
   pool.forEach(t=>ereUitgedeeld.delete(t));
   beschikbaar=pool;
  }
  ereTitel=kies(beschikbaar);
  ereUitgedeeld.add(ereTitel);
  ereWieTekst.textContent=ereWie+" is vanaf nu:";
  ereTitelTekst.textContent=ereTitel;
  ereVak.classList.remove("pl-kaart-pop");
  void ereVak.offsetWidth;
  ereVak.classList.add("pl-kaart-pop");
  ereStuurKnop.disabled=false;
  fanfare();confetti(20);tril([50,50,120]);
 };
 ereStuurKnop.onclick=()=>{
  if(!ereTitel||!ereWie)return;
  const tekst=("🏅 Eretitel van de avond: "+ereWie
   +" is vanaf nu "+ereTitel+"! 👏").slice(0,240);
  if(typeof send==="function")send("chat",{text:tekst});
  ereSheet.classList.remove("es-open");
  presenteer("🏅 Eretitel uitgereikt!",2600);
  confetti(14);tril([35,40,70]);
 };
 verversEreSpelers();verversEreSoorten();ereReset();
 ereSheet.append(ereWieKop,ereSpelerChips,ereSoortKop,ereSoortChips,
  ereVak,ereKnoppen);
 document.body.appendChild(ereSheet);
 plezierKnop("plEretitelKnop","🏅 Eretitel",
  "Eretitel van de avond uitreiken",()=>{
   verversEreSpelers();ereReset();
   ereSheet.classList.add("es-open");
  });

 // ---------- Lobby-ticker met Klazienaveen-grapjes ----------
 const TICKER=[
  "Verbonden ✓ · Groeten uit Klazienaveen, mooiste dorp van de wereld 🌷",
  "Verbonden ✓ · Zwartemeer kijkt jaloers toe 👀",
  "Verbonden ✓ · Tip: bluf met een stalen gezicht 🤥",
  "Verbonden ✓ · De geheime zender draait weer 📻",
  "Verbonden ✓ · Bitterballen pauze mag altijd 🍺",
  "Verbonden ✓ · Wie wordt er vanavond legendarisch? 🏆",
  "Verbonden ✓ · Bruno houdt de stand bij 🐶",
  "Verbonden ✓ · Verliezer haalt de volgende ronde 🍺"];
 let tickerIdx=0;
 setInterval(()=>{
  const status=$("connection");
  const inLobby=!$("lobby")?.classList?.contains("hidden")
   &&$("gameView")?.classList?.contains("hidden");
  if(!status||!inLobby)return;
  if(!/Verbonden|klaar om te spelen|Klazienaveen|Zwartemeer|geheime zender|Bitterballen|legendarisch|stalen gezicht|Bruno|Verliezer haalt/.test(status.textContent))return;
  tickerIdx=(tickerIdx+1)%TICKER.length;
  status.textContent=TICKER[tickerIdx];
 },6000);

 // ---------- Momenten: ronde, onthulling, podium, finale ----------
 let laatsteRonde="",laatsteOnthuld=false,laatstePodium=false,
     laatsteScore=null,avondGezien=false,wachtGetoond="";
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   if(me&&laatsteScore!==null&&me.score!==laatsteScore){
    qsa(".live-score").forEach(el=>{
     el.classList.remove("pl-score-pop");
     void el.offsetWidth;
     el.classList.add("pl-score-pop");
    });
   }
   if(me)laatsteScore=me.score;
   if(d.avond&&!avondGezien){
    avondGezien=true;
    presenteer("🌙 De zaterdagavond begint! "+d.avond.total+" spellen, één kampioen.",4200);
    confetti(20);
   }
   if(!d.avond)avondGezien=false;
  }catch(e){}
 };
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{
   if(!g){laatstePodium=false;return}
   if(g.id==="podium"){
    if(!laatstePodium){
     laatstePodium=true;
     const kampioen=g.ranking?.[0];
     if(g.avond?.finale){
      presenteer("🏆 DE FINALE! "+(kampioen?kampioen.name+" is kampioen van de avond!":"Wat een avond!"),5200);
      tromgeroffel();
      setTimeout(()=>{fanfare();applaus();confetti(34)},900);
      setTimeout(()=>confetti(22),1900);
      let spot=$("plSpotlight");
      if(!spot){spot=document.createElement("div");spot.id="plSpotlight";
       document.body.appendChild(spot)}
      spot.classList.add("pl-aan");
      setTimeout(()=>spot.classList.remove("pl-aan"),5200);
      tril([80,60,80,60,180]);
      deelKnop(kampioen);
     }else if(g.avond){
      presenteer("🌙 Tussenstand! "+(kampioen?kampioen.name+" leidt de avond.":""),3600);
      confetti(18);
     }else{
      presenteer("🏆 "+(kampioen?kampioen.name+" wint deze spelavond!":"Podium!"),4000);
      fanfare();applaus();confetti(28);
      deelKnop(kampioen);
     }
    }
    return;
   }
   laatstePodium=false;
   const sleutel=g.id+":"+(g.round??0)+":"+(g.fase||"")+":"+(g.startedAt||"");
   if(sleutel!==laatsteRonde&&g.phase==="playing"&&!g.revealed){
    laatsteRonde=sleutel;laatsteOnthuld=false;
    if((g.round??0)===0&&!g.fase)presenteer(kies(RONDE_TEKSTEN),2600);
    else if(g.fase&&["schrijf","hint"].includes(g.fase))presenteer(kies(RONDE_TEKSTEN),2400);
   }
   // Wachten op de rest, met humor (één keer per ronde/fase)
   if(!g.revealed&&g.phase==="playing"&&g.guesses?.[playerId]
      &&typeof g.doneCount==="number"&&g.doneCount<g.doneTotal
      &&wachtGetoond!==sleutel){
    wachtGetoond=sleutel;
    setTimeout(()=>presenteer(kies(WACHT_TEKSTEN),2600),1400);
   }
   if(g.revealed&&!laatsteOnthuld){
    laatsteOnthuld=true;
    const mijn=g.results?.[playerId];
    if(mijn&&typeof mijn.correct==="boolean"){
     if(mijn.correct){
      presenteer(kies(GOED_TEKSTEN),3000);confetti(24);tril([40,40,80]);
     }else presenteer(kies(FOUT_TEKSTEN),3000);
    }else if(mijn&&(mijn.points||0)>=700){
     presenteer("🔥 Wat een score deze ronde!",3000);confetti(20);
    }
    // Comeback-alert: onderste speler pakt de meeste punten
    const spelers=state?.players||[];
    if(spelers.length>2&&g.results){
     const gesorteerd=[...spelers].sort((a,b)=>(a.score||0)-(b.score||0));
     const onderste=gesorteerd[0];
     const beste=Object.entries(g.results)
      .sort((a,b)=>(b[1].points||0)-(a[1].points||0))[0];
     if(beste&&beste[0]===onderste.id&&(beste[1].points||0)>=600
        &&onderste.id!==playerId)
      setTimeout(()=>presenteer("🚀 Comeback-alert! "+onderste.name+" komt eraan!",3400),1600);
    }
   }
   if(!g.revealed)laatsteOnthuld=false;
  }catch(e){}
 };
 function deelKnop(kampioen){
  const cta=$("esPodiumCta");
  if(!cta||$("plDeel")||!kampioen)return;
  const b=document.createElement("button");
  b.type="button";b.id="plDeel";b.className="secondary";
  b.textContent="📸 Deel kampioen";
  b.onclick=async()=>{
   const tekst="🏆 "+kampioen.name+" is kampioen van de Feesthal-avond met "
    +(kampioen.score||0)+" punten! 🇳🇱🎉";
   try{
    if(navigator.share){await navigator.share({title:"Feesthal",text:tekst});return}
    throw new Error("geen share");
   }catch(e){
    try{await navigator.clipboard.writeText(tekst);
     b.textContent="✓ Gekopieerd!"}catch(e2){}
   }
  };
  cta.appendChild(b);
 }
}
const PLEZIER_JS="("+plezierClient.toString()+")();";
