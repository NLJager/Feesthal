// ============================================================
// RONDE CM — Franks screenshots 30-12 (script cm).
// 1. Start: Meedoen opent echt het codeveld (was onvindbaar).
// 2. Lobby = precies 2 cleane schermen met verplichte snap:
//    scherm 1 welkom + hoe joinen + wisselende tips,
//    scherm 2 de volledige tafel. Geen half zichtbare
//    overgang, geen "Kies een spel" op scherm 1 (dat zit
//    onder Spellen in de menubalk).
// 3. Kamercode alleen bovenaan, niet meer op de tafel
//    (daar stond een oude/andere code dan bovenaan).
// 4. Niks half onder menu-/emoji-balk: balken dekkend en
//    scrollruimte eindigt erboven, binnen gemeten hoogte.
// 5. Stoellabel: eerst naam, dan Partyleader/speler, dan
//    punten. Geen overlappend "... wacht" meer.
// 6. "Ik ben klaar" weg: wie joint, speelt direct mee.
// Alleen Waar ben ik? / Teken & Raad / Mr White, telefoon.
// ============================================================
function rondeCmClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 const css=document.createElement("style");css.id="cmCss";
 css.textContent=`
 /* --- 1. Codeveld op start altijd bereikbaar via Meedoen --- */
 html body.cm-join-open #setup #joinBox{display:flex!important;
  align-items:center;gap:10px;padding:10px 12px;flex:none}
 html body #setup #joinBox input{min-height:52px;font-size:24px;
  letter-spacing:8px;text-align:center;text-transform:uppercase}
 html body #setup #joinBox #join{min-height:52px;white-space:nowrap}
 /* --- 2. Lobby: precies twee schermen, verplichte snap --- */
 html body{--cm-scherm:calc(var(--app-hoogte,100svh) - 252px)}
 html body.ru-lobby #lobby{scroll-snap-type:y mandatory!important;
  padding-bottom:calc(var(--lq-balken-hoogte,124px) + 28px)!important;
  scroll-padding-top:0!important;
  scroll-padding-bottom:calc(var(--lq-balken-hoogte,124px) + 28px)!important}
 html body.ru-lobby #panel-home{gap:14px!important}
 html body.ru-lobby #panel-home>*{scroll-snap-align:none!important}
 html body.ru-lobby #cmScherm1,html body.ru-lobby #lqTafelKaart{
  scroll-snap-align:start!important;scroll-snap-stop:always!important;
  height:var(--cm-scherm)!important;min-height:var(--cm-scherm)!important;
  max-height:var(--cm-scherm)!important;overflow:hidden!important;
  display:flex!important;flex-direction:column!important;gap:10px;
  box-sizing:border-box;margin:0!important}
 #cmScherm1>*{flex:none;margin:0!important}
 #cmScherm1 #rzWelkom{text-align:center;padding:14px 10px 2px}
 #cmScherm1 #rzWelkom h2{font-size:28px;margin:0 0 6px}
 #cmScherm1 #rzWelkom p{margin:0;font-size:15px;line-height:1.45;
  color:var(--lq-dim,#cfd3e0)}
 #cmTip{margin-top:auto!important;padding:12px 14px;border-radius:16px;
  border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.24);
  font-size:14.5px;line-height:1.4;text-align:center;
  transition:opacity .35s ease}
 #cmTip.cm-tip-wissel{opacity:0}
 #cmScherm1 #avondKaart,#cmScherm1 #rbVoor{padding:10px 12px!important}
 #cmScherm1 #avondKaart .hint{display:none!important}
 /* Scherm 2: tafel volledig in beeld, niks afgesneden */
 html body.ru-lobby #lqTafelKaart{padding:12px 10px 10px!important}
 html body.ru-lobby #lqTafel{flex:1 1 auto!important;height:auto!important;
  min-height:0!important;margin:30px 6px 6px!important;overflow:visible!important}
 html body.ru-lobby #lqTafelKaart .hint{display:none!important}
 html body.ru-lobby #ruActies{display:flex;gap:6px;flex:none;margin:4px 0 0}
 html body.ru-lobby #ruActies button{flex:1 1 30%;min-height:44px;
  font-size:13px;padding:6px 4px}
 /* --- 3. Code alleen bovenaan --- */
 html body #lqTafelCode{display:none!important}
 html body #lqTafelMidden .lq-sub{font-size:15px;font-weight:800}
 /* --- 4. Balken dekkend, niks er half onderuit --- */
 html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
  background:linear-gradient(150deg,var(--lq-gloed-a),var(--lq-kaart) 55%,var(--lq-gloed-b))!important;
  box-shadow:0 -6px 24px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.4)!important}
 .ru-switch{top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 196px)!important;
  right:12px!important;z-index:57!important}
 /* --- 5. Stoellabel: naam, functie, punten --- */
 html body.ru-lobby .lq-label{max-width:118px!important;padding:4px 8px!important}
 html body.ru-lobby .lq-naam{white-space:normal!important;overflow:visible!important;
  text-overflow:clip!important;line-height:1.15}
 html body.ru-lobby .lq-punten{white-space:normal!important;line-height:1.25}
 html body .rb-ready-badge{display:none!important}
 /* --- 6. Klaar-functie weg --- */
 html body #acReady,html body #bjKlaarPoort{display:none!important}
 @media (prefers-reduced-motion:reduce){#cmTip{transition:none}}`;
 document.head.appendChild(css);

 // --- 1. Meedoen opent het codeveld ---
 const openJoin=()=>{
  document.body.classList.add("rz-join-open","cm-join-open");
  const box=$("joinBox");if(box)box.classList.remove("hidden");
  setTimeout(()=>{
   box?.scrollIntoView?.({behavior:"smooth",block:"center"});
   $("roomcode")?.focus?.();
  },90);
 };
 const koppelJoin=()=>{
  const toon=$("showJoin");
  if(toon&&!toon.dataset.cm){
   toon.dataset.cm="1";toon.textContent="Meedoen";
   toon.addEventListener("click",openJoin);
  }
  const params=new URLSearchParams(location.search||"");
  if(/^[A-HJ-NP-Z]{4}$/.test((params.get("kamer")||params.get("code")||"").toUpperCase()))
   document.body.classList.add("cm-join-open");
 };
 koppelJoin();

 // --- 7. Wisselende tips op scherm 1 ---
 const TIPS=[
  "💡 Vrienden joinen met de code bovenaan, of scan de QR via Deel / QR.",
  "💡 Iedereen die binnenkomt speelt direct mee — geen klaar-knop nodig.",
  "💡 Een spel kiezen doe je onderaan bij Spellen.",
  "💡 Tik op iemand aan tafel voor een proost. 🍺",
  "💡 Waar ben ik? Kijk naar taal, rijrichting en kenteken.",
  "💡 Teken & Raad: iedereen ziet elkaars antwoorden live.",
  "💡 Mr White: één woord als hint, niet te duidelijk!",
  "💡 Henk de Hausmeister gooit af en toe een gespreksstarter in de chat.",
  "💡 Thema wisselen? Instellingen kleurt de hele app om, ook landenthema's.",
  "💡 Punten kunnen bitterballen, oliebollen of turfjes zijn — partyleader kiest.",
  "💡 Hele avond spelen kan met avondmodus: automatisch spel na spel.",
  "💡 Vrije stoel tikken = vrienden uitnodigen met link of QR.",
  "💡 Laatkomer? Halverwege aansluiten kan altijd.",
  "💡 Emoji-balk onderaan werkt ook tijdens het spel."];
 let tipIdx=Math.floor(Math.random()*TIPS.length);
 const wisselTip=()=>{
  const tip=$("cmTip");if(!tip||document.hidden)return;
  tip.classList.add("cm-tip-wissel");
  setTimeout(()=>{
   tipIdx=(tipIdx+1)%TIPS.length;
   tip.textContent=TIPS[tipIdx];
   tip.classList.remove("cm-tip-wissel");
  },360);
 };
 setInterval(wisselTip,7000);

 // --- 2/3/5/6. Lobby herstructureren ---
 const SCHERM1=["rzWelkom","rnFeest","avondKaart","rbVoor","bcOefenOpen","bcOefen"];
 const lobbyCm=()=>{
  try{
   koppelJoin();
   // Weg ermee: Kies een spel op scherm 1 + klaar-functie.
   $("uxKiesSpel")?.remove();
   $("acReady")?.remove();
   $("bjKlaarPoort")?.remove();
   qsa(".rb-ready-badge").forEach(b=>b.remove());
   const home=$("panel-home");if(!home)return;
   let scherm1=$("cmScherm1");
   if(!scherm1){
    scherm1=document.createElement("section");scherm1.id="cmScherm1";
    scherm1.setAttribute("aria-label","Welkom en hoe je meedoet");
    home.prepend(scherm1);
   }
   const welkom=$("rzWelkom");
   if(welkom&&welkom.dataset.cm!=="1"){
    welkom.dataset.cm="1";
    welkom.innerHTML=`<h2>Welkom aan tafel 🍺</h2>
     <p>Vrienden doen mee met de code bovenaan of via Deel / QR.
     Wie binnenkomt, speelt direct mee. Daarna kies je samen
     een spel onderaan bij <b>Spellen</b>.</p>`;
   }
   SCHERM1.forEach(id=>{
    const el=$(id);
    if(el&&el.parentElement!==scherm1)scherm1.appendChild(el);
   });
   if(!$("cmTip")){
    const tip=document.createElement("div");tip.id="cmTip";
    tip.textContent=TIPS[tipIdx];scherm1.appendChild(tip);
   }
   // Tafel altijd als tweede scherm, direct na scherm 1.
   const tafel=$("lqTafelKaart");
   if(tafel&&tafel.previousElementSibling!==scherm1)
    scherm1.after(tafel);
   // Code van de tafel af; alleen bovenaan.
   const tafelCode=$("lqTafelCode");
   if(tafelCode)tafelCode.textContent="";
   // Stoellabels: naam / functie / punten, geen wacht-badge.
   qsa("#lqTafel .lq-stoel .lq-label").forEach(label=>{
    const naam=label.querySelector(".lq-naam");
    const punten=label.querySelector(".lq-punten");
    if(!naam||!punten||punten.dataset.cm)return;
    const stoel=label.closest(".lq-stoel");
    const host=!!stoel?.querySelector(".lq-kroon")
     ||/Partyleader/.test(punten.textContent||"");
    const score=(punten.textContent||"").match(/(\d+)\s*punten/);
    const weg=stoel?.classList.contains("lq-offline");
    punten.dataset.cm="1";
    punten.textContent=(host?"Partyleader":"Speler")
     +(weg?" · even weg":"")
     +" · "+(score?score[1]:"0")+" punten";
   });
  }catch(e){}
 };
 lobbyCm();
 let gepland=false;
 new MutationObserver(()=>{
  if(gepland||document.hidden)return;
  gepland=true;setTimeout(()=>{gepland=false;lobbyCm()},140);
 }).observe(document.body,{childList:true,subtree:true});
 setInterval(()=>{if(!document.hidden)lobbyCm()},2500);
}
const RONDE_CM_JS="("+rondeCmClient.toString()+")();";
