// ============================================================
// RONDE AP — professionele party-UX (onderzoek Jackbox /
// Kahoot / AirConsole / skribbl / GeoGuessr / WorldGuessr).
//
// Lessen die hier landen, zonder nieuwe spellen:
// 1. Eerste minuut: altijd zichtbaar in welke stap je zit
//    (1 naam & karakter -> 2 host of meedoen). Jackbox/Kahoot
//    vragen nooit meer dan nodig om te starten.
// 2. Eén duidelijke volgende actie: een rustige "Nu doen:"-
//    balk die per spel/fase zegt wat JIJ nu moet doen, ook
//    voor beginners en meekijkers. Nooit raden wat de bedoeling
//    is (skribbl/GeoGuessr houden de kernactie altijd in beeld).
// 3. Score-feedback: delta (+punten) en rangwijziging bij
//    onthulling/podium, zoals Kahoot/GeoGuessr dat tonen.
// 4. Mobiel/toegankelijk: focus-ring zichtbaar, grote
//    raakvlakken voor hoofdacties, reduced-motion gerespecteerd,
//    aria-live voor fasewissels (niet voor elke seconde).
// Alleen Franks 3 spellen: Waar ben ik?, Teken & Raad, Mr White.
// ============================================================
function rondeApClient(){
 const $=id=>document.getElementById(id);
 const st=document.createElement("style");st.id="apStijl";
 st.textContent=`
 #apStappen{display:flex;gap:6px;flex:none;margin:2px 0 8px}
 #apStappen span{flex:1;text-align:center;padding:7px 4px;border-radius:999px;
  font-size:12.5px;font-weight:700;opacity:.55;
  border:1px solid var(--line,rgba(255,255,255,.25))}
 #apStappen span.ap-actief{opacity:1;background:rgba(255,255,255,.14);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
 #apNu{position:sticky;top:6px;z-index:6;flex:none;margin:6px 0;
  padding:9px 12px;border-radius:14px;font-size:14.5px;font-weight:700;
  line-height:1.35;text-align:center;
  background:rgba(0,0,0,.38);border:1px solid rgba(255,255,255,.28);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
 #apNu:empty{display:none}
 #apNu b{color:var(--gold,#ffd479)}
 .ap-delta{display:inline-block;margin-left:6px;padding:1px 7px;
  border-radius:999px;font-size:12px;font-weight:800;
  background:rgba(80,220,140,.22);color:#b9ffd6}
 .ap-delta.ap-min{background:rgba(255,110,110,.2);color:#ffc4c4}
 button:focus-visible,input:focus-visible,[tabindex]:focus-visible{
  outline:3px solid var(--gold,#ffd479)!important;outline-offset:2px}
 #setup button,#selCtaBalk button{min-height:48px}
 @media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;
   animation-iteration-count:1!important;transition-duration:.01ms!important;
   scroll-behavior:auto!important}
 }
 `;
 document.head.appendChild(st);

 // --- 1. Stappenbalk op het startscherm ---
 const setup=$("setup");
 if(setup&&!$("apStappen")){
  const balk=document.createElement("div");balk.id="apStappen";
  balk.setAttribute("aria-label","Stappen om te starten");
  balk.innerHTML="<span data-ap-stap=\"1\">1 · Naam &amp; karakter</span>"+
   "<span data-ap-stap=\"2\">2 · Host of meedoen</span>";
  setup.prepend(balk);
  const naam=$("name")||setup.querySelector("input[type='text'],input:not([type])");
  const werkStappen=()=>{
   const klaar=!!(naam&&String(naam.value||"").trim());
   balk.querySelectorAll("span").forEach(s=>{
    const actief=(s.dataset.apStap==="1")!==klaar;
    s.classList.toggle("ap-actief",actief);
    if(actief)s.setAttribute("aria-current","step");
    else s.removeAttribute("aria-current");
   });
  };
  naam?.addEventListener?.("input",werkStappen);
  werkStappen();
 }

 // --- 2. "Nu doen:"-balk ---
 let apNu=$("apNu");
 if(!apNu){
  apNu=document.createElement("div");apNu.id="apNu";
  apNu.setAttribute("role","status");
  apNu.setAttribute("aria-live","polite");
  const anker=$("gameView")||$("room")||document.body;
  anker.prepend(apNu);
 }
 let apLaatsteTekst="";
 const zetNu=tekst=>{
  if(!tekst||tekst===apLaatsteTekst)return;
  apLaatsteTekst=tekst;
  apNu.innerHTML="<b>Nu doen:</b> "+tekst;
 };
 const wisNu=()=>{apLaatsteTekst="";apNu.innerHTML=""};

 function apActie(d){
  const ps=d?.players||[];
  const ik=ps.find(p=>p.id===playerId);
  const host=!!ik?.host;
  const g=d?.game;
  if(!g){
   if(ps.length<2)return host?
    "Deel de code of QR met je vrienden — daarna kies je een spel.":
    "Je zit aan tafel. Wacht tot er meer spelers zijn.";
   return host?
    "Kies een spel hieronder en start als iedereen zit.":
    "Proost aan tafel 🍺 — de partyleader start zo een spel.";
  }
  if(g.id==="podium")return host?
   "Bekijk het podium en kies: nog een keer of terug naar de lobby.":
   "Bekijk het podium — de partyleader kiest wat hierna komt.";
  if(g.id==="pano"||g.id==="geo"){
   if(g.revealed||g.phase==="reveal")
    return "Bekijk waar het was en hoeveel punten je kreeg.";
   if(g.mijnPin||g.pin||g.guessed)
    return "Je pin staat. Wacht tot iedereen geraden heeft.";
   return "Kijk rond, zoek aanwijzingen en zet je pin op de kaart.";
  }
  if(g.id==="draw"){
   if(g.revealed||g.phase==="reveal")
    return "Bekijk het woord en de punten van deze ronde.";
   const tekenaar=g.drawerId||g.tekenaarId||g.currentDrawer;
   if(tekenaar&&tekenaar===playerId)
    return g.word||g.woord?
     "Teken je woord — geen letters schrijven!":
     "Kies een woord om te tekenen.";
   return "Raad wat er getekend wordt en typ je antwoord.";
  }
  if(g.id==="mrwhite"){
   const fase=g.phase||g.fase||"";
   if(fase==="onthul"||fase==="reveal"||fase==="kaart")
    return "Houd je kaart ingedrukt en onthoud je woord.";
   if(fase==="hint"||fase==="hints")
    return "Geef om de beurt één hint-woord. Niet te duidelijk!";
   if(fase==="discussie"||fase==="discussion")
    return "Bespreek aan tafel wie Mr White is.";
   if(fase==="stem"||fase==="stemmen"||fase==="vote")
    return "Stem in het geheim op wie jij verdenkt.";
   if(fase==="raad"||fase==="guess")
    return "Mr White mag nog één keer het woord raden.";
   if(fase==="einde"||fase==="end")
    return "Bekijk wie Mr White was en de punten.";
   return "Luister naar de hints en zoek Mr White.";
  }
  return "";
 }

 // --- 3. Score-delta bij spelerslijst ---
 let apVorigeScores={};
 function apDelta(d){
  const ps=d?.players||[];
  const nieuw={};
  for(const p of ps){
   nieuw[p.id]=p.score||0;
   const oud=apVorigeScores[p.id];
   if(oud!=null&&nieuw[p.id]!==oud){
    const verschil=nieuw[p.id]-oud;
    document.querySelectorAll("#players .player,#scores .player")
     .forEach(rij=>{
      if(!(rij.textContent||"").includes(p.name))return;
      if(rij.querySelector(".ap-delta"))return;
      const chip=document.createElement("span");
      chip.className="ap-delta"+(verschil<0?" ap-min":"");
      chip.textContent=(verschil>0?"+":"")+verschil;
      rij.appendChild(chip);
     });
   }
  }
  apVorigeScores=nieuw;
 }

 const apBinnenState=renderState;
 renderState=function(d){
  const uit=apBinnenState(d);
  try{
   const setupZichtbaar=setup&&!setup.classList.contains("hidden")&&
    setup.offsetParent!==null;
   if(setupZichtbaar)wisNu();
   else zetNu(apActie(d));
   apDelta(d);
  }catch(e){}
  return uit;
 };
}
const RONDE_AP_JS="("+rondeApClient.toString()+")();";
