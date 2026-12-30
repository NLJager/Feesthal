// ============================================================
// RONDE BC — oefenmoment, schaduwvoorspelling, tap-gevoel
// (script by). Onderzoek: Jackbox/Kahoot/Gartic/skribbl/
// GeoGuessr (oefenen tijdens wachten, publiek laten
// meespelen) en mobiele web-performance (touch-action,
// directe tap-feedback, vibratie alleen als bonus).
// - Lobbytraining: 9 korte vragen over drie spellen, uitleg
//   na ieder antwoord en een persoonlijke eindscore. Volledig
//   lokaal, geen serververkeer, wegklikbaar en per toestel
//   te verbergen. Wachten wordt leren; niemand houdt de lobby op.
// - Schaduwvoorspelling voor meekijkers/laatkomers: privé
//   voorspellen wie de ronde wint, bij onthulling feedback
//   + lokale streak. Plus hype-knop (alleen eigen telefoon).
// - Tap-gevoel: touch-action manipulation (geen dubbeltik-
//   vertraging) en directe :active-feedback, uit bij
//   prefers-reduced-motion.
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================
function rondeBcClient(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??"").replace(/[&<>\"]/g,
  c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

 // ---------- Tap-gevoel + oefenkaartstijl (client-only) ----------
 if(!$("bcStijl")){
  const st=document.createElement("style");st.id="bcStijl";
  st.textContent=`
   button{touch-action:manipulation}
   button:active{transform:scale(.98)}
   #bcOefen{position:relative;margin:10px 0 0;padding:14px;border-radius:20px;
    background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(7,13,28,.48));
    border:1px solid rgba(255,255,255,.24);box-shadow:0 12px 30px rgba(0,0,0,.24),
    inset 0 1px 0 rgba(255,255,255,.32);color:#fff;
    backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%)}
   .bc-training-head{display:flex;justify-content:space-between;align-items:center;gap:8px}
   .bc-training-title{font-size:18px;font-weight:900;letter-spacing:-.25px}
   .bc-training-step{font-size:12px;font-weight:850;padding:5px 9px;border-radius:999px;
    background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);white-space:nowrap}
   .bc-training-meter{height:5px;margin:9px 0 12px;overflow:hidden;border-radius:99px;
    background:rgba(255,255,255,.14)}
   .bc-training-meter i{display:block;height:100%;border-radius:inherit;
    background:linear-gradient(90deg,var(--lq-glow,#ffd166),var(--lq-a,#ff8c1a));transition:width .2s ease}
   .bc-training-category{font-size:10px;font-weight:900;letter-spacing:.8px;
    text-transform:uppercase;color:#ffe0a6}
   .bc-training-intro{font-size:12px;line-height:1.35;color:rgba(255,255,255,.76);margin:3px 0 8px}
   .bc-training-question{font-size:16px;line-height:1.35;font-weight:800;margin:0 0 9px}
   .bc-training-question:focus{outline:none}
   .bc-training-options{display:grid;gap:7px}
   #bcOefen button.bc-training-option{display:block;width:100%;min-height:46px;padding:9px 12px;
    border-radius:14px!important;text-align:left;font-size:14px;line-height:1.3;font-weight:750;
    color:#fff!important;background:rgba(255,255,255,.085)!important;
    border:1px solid rgba(255,255,255,.2)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.1)!important;text-shadow:none}
   #bcOefen button.bc-training-option:hover:not(:disabled){background:rgba(255,255,255,.15)!important}
   #bcOefen button.bc-training-option:focus-visible,#bcOefen button.bc-training-next:focus-visible,
   #bcOefen button.bc-training-action:focus-visible{outline:3px solid #fff;outline-offset:2px}
   #bcOefen button.bc-training-option:disabled{opacity:1;cursor:default}
   #bcOefen button.bc-training-option.bc-good{background:rgba(19,122,75,.9)!important;border-color:#86efac!important}
   #bcOefen button.bc-training-option.bc-wrong{background:rgba(153,45,49,.92)!important;border-color:#fca5a5!important}
   .bc-training-feedback{margin-top:9px;padding:10px 11px;border-radius:14px;
    background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.14);
    font-size:12px;line-height:1.45}
   .bc-training-feedback strong{display:block;margin-bottom:2px;font-size:13px}
   #bcOefen button.bc-training-next{width:100%;min-height:46px;margin-top:8px;
    border-radius:14px!important;font-size:14px;font-weight:900}
   .bc-training-result{text-align:center}
   .bc-training-score{font-size:32px;font-weight:950;line-height:1.1;margin:7px 0}
   .bc-training-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
   #bcOefen button.bc-training-action{min-height:44px;padding:8px;border-radius:13px!important;
    font-size:12px;font-weight:850}
   @media (max-width:380px){#bcOefen{padding:11px}.bc-training-title{font-size:16px}
    .bc-training-question{font-size:15px}.bc-training-actions{grid-template-columns:1fr}}
   @media (prefers-reduced-motion:reduce){button:active{transform:none}
    .bc-training-meter i{transition:none}#bcOefen{backdrop-filter:none;-webkit-backdrop-filter:none}}
   body[data-effects="off"] #bcOefen{backdrop-filter:none;-webkit-backdrop-filter:none}
  `;
  document.head.appendChild(st);
 }

 // ---------- Lobby-oefensessie ----------
 // Leert betere keuzes maken; bewust geen landenquiz met één verklappende clue.
 const OEFEN=[
  {spel:"🌍 Waar ben ik? · Taal",stappen:"Taal is een aanwijzing, geen eindantwoord.",
   vraag:"Op een wegwijzer staat alleen Engelse tekst. Wat kun je daaruit afleiden?",
   opties:["Alleen Engeland blijft over","Er zijn meerdere mogelijke landen; taal is een startpunt","De plek ligt zeker in het VK"],
   juist:"Er zijn meerdere mogelijke landen; taal is een startpunt",
   uitleg:"Engels komt op veel plekken voor. Gebruik taal om kandidaten te vormen, niet om het land al vast te zetten."},
  {spel:"🌍 Waar ben ik? · Combineren",stappen:"Gebruik de tweede clue om je shortlist te verfijnen.",
   vraag:"Je ziet Engelse tekst én verkeer links. Wat is de beste volgende stap?",
   opties:["Direct Engeland kiezen","De regio beperken en een ander soort aanwijzing zoeken","De taal negeren en willekeurig prikken"],
   juist:"De regio beperken en een ander soort aanwijzing zoeken",
   uitleg:"Links rijden helpt, maar komt in meerdere landen voor. Kijk daarna naar bijvoorbeeld wegmarkeringen, voertuigen, bebouwing en landschap."},
  {spel:"🌍 Waar ben ik? · Bewijskracht",stappen:"Tel onafhankelijke aanwijzingen, geen herhalingen.",
   vraag:"Je ziet vier Engelse borden langs dezelfde straat. Hoeveel losse aanwijzingen zijn dat?",
   opties:["Vier onafhankelijke aanwijzingen","Vooral één aanwijzing: de gebruikte taal","Geen aanwijzing, want borden tellen nooit mee"],
   juist:"Vooral één aanwijzing: de gebruikte taal",
   uitleg:"Meerdere borden kunnen dezelfde bron herhalen. Een andere categorie geeft meer extra informatie dan nog een tekstbord."},
  {spel:"🌍 Waar ben ik? · Scannen",stappen:"Neem de hele scène mee in je redenering.",
   vraag:"Je wilt je landkeuze zekerder maken. Welke aanpak geeft meestal de meeste extra informatie?",
   opties:["Nog drie keer dezelfde wegwijzer lezen","Alleen de kleur van één auto volgen","Taal combineren met weg, voertuigen en omgeving"],
   juist:"Taal combineren met weg, voertuigen en omgeving",
   uitleg:"Verschillende soorten aanwijzingen helpen elkaar controleren. Zo voorkom je dat één opvallend detail al het andere overstemt."},
  {spel:"🌍 Waar ben ik? · Twijfel",stappen:"Een goede speler past de hypothese aan als nieuwe info binnenkomt.",
   vraag:"Je eerste gok was Engeland, maar nieuwe aanwijzingen passen er slecht bij. Wat doe je?",
   opties:["Bij Engeland blijven omdat de tekst Engels is","Je shortlist opnieuw wegen en je gok aanpassen","De nieuwe aanwijzingen wegklikken"],
   juist:"Je shortlist opnieuw wegen en je gok aanpassen",
   uitleg:"Laat een eerste indruk niet vastgroeien. Vergelijk je sterkste aanwijzingen en verander van koers als het totaalbeeld dat vraagt."},
  {spel:"✏️ Teken & Raad · Opbouw",stappen:"Maak eerst iets herkenbaars; verfijn daarna.",
   vraag:"Je krijgt ‘oliebollenkraam’ als opdracht. Waar begin je mee?",
   opties:["De grote vorm van de kraam","Alle kleine versieringen","Het woord bij de tekening schrijven"],
   juist:"De grote vorm van de kraam",
   uitleg:"Een duidelijke buitenvorm geeft de tafel snel houvast. Details komen pas als het basisbeeld staat."},
  {spel:"✏️ Teken & Raad · Herkenning",stappen:"Kies details die samen het idee overbrengen.",
   vraag:"Je hebt weinig tijd. Wat helpt de tafel het snelst raden?",
   opties:["Een paar kenmerkende vormen en voorwerpen","Een volle achtergrond met losse krabbels","Alleen een perfecte kleurkeuze"],
   juist:"Een paar kenmerkende vormen en voorwerpen",
   uitleg:"Een paar duidelijke kenmerken zijn sneller te lezen dan veel decoratie. Houd ruimte over voor een extra herkenbaar detail."},
  {spel:"🕵️ Mr White · Veilige hint",stappen:"Maak de hint bruikbaar voor beide woorden.",
   vraag:"Aan tafel liggen ‘strand’ en ‘zwembad’. Welke hint past bij allebei?",
   opties:["Je wordt er nat","Zand tussen je tenen","Chloorlucht overal"],
   juist:"Je wordt er nat",
   uitleg:"Een gedeelde eigenschap helpt de spelers, maar verraadt niet welk van de twee woorden jij hebt gekregen."},
  {spel:"🕵️ Mr White · Doseren",stappen:"Geef genoeg richting om mee te doen, maar niet het antwoord.",
   vraag:"Je wilt geloofwaardig klinken zonder het woord weg te geven. Wat werkt het best?",
   opties:["Een brede eigenschap die bij meerdere opties past","Het exacte woord noemen","Een heel specifiek detail dat maar bij één woord past"],
   juist:"Een brede eigenschap die bij meerdere opties past",
   uitleg:"Een brede, passende hint houdt de ronde spannend. Te specifiek helpt de tafel het woord direct wegstrepen."},
 ];
 let oefenIdx=0,oefenGoed=0,oefenBeantwoord=false;
 const oefenWeg=()=>{try{return !!localStorage
  .getItem("fhOefenWeg")}catch(e){return false}};

 const tekenOefen=kaart=>{
  if(oefenIdx>=OEFEN.length){
   const pct=Math.round(oefenGoed/OEFEN.length*100);
   kaart.innerHTML='<div class="bc-training-result">'
    +'<div class="bc-training-category">Sessie afgerond</div>'
    +'<div class="bc-training-title">🎯 Sterk gespeeld</div>'
    +'<div class="bc-training-score">'+oefenGoed+' <span style="font-size:16px">/ '+OEFEN.length+'</span></div>'
    +'<div class="bc-training-intro">'+pct+'% goed · Deze score telt niet mee in de kamerstand.</div>'
    +'<div class="bc-training-feedback" role="status">'
    +(pct===100?"Alles raak. De tafel mag zich alvast zorgen maken."
      :pct>=70?"Goede basis. Blijf verschillende soorten aanwijzingen combineren."
      :"Mooie oefenronde. De uitleg helpt je straks sneller patronen zien.")
    +'</div><div class="bc-training-actions">'
    +'<button class="bc-training-action" id="bcOefenOpnieuw">↻ Opnieuw oefenen</button>'
    +'<button class="bc-training-action" id="bcOefenWeg">Verberg training</button></div></div>';
  }else{
   const o=OEFEN[oefenIdx];
   const voortgang=Math.round(((oefenIdx+1)/OEFEN.length)*100);
   kaart.innerHTML='<div class="bc-training-head">'
    +'<div class="bc-training-title">🎯 Tafeltraining</div>'
    +'<div class="bc-training-step">Vraag '+(oefenIdx+1)+' / '+OEFEN.length+'</div></div>'
    +'<div class="bc-training-meter" role="progressbar" aria-label="Voortgang oefensessie" '
      +'aria-valuemin="0" aria-valuemax="'+OEFEN.length+'" aria-valuenow="'+(oefenIdx+1)+'">'
      +'<i style="width:'+voortgang+'%"></i></div>'
    +'<div class="bc-training-category">'+esc(o.spel)+'</div>'
    +'<div class="bc-training-intro">'+esc(o.stappen)+'</div>'
    +'<h3 class="bc-training-question" data-bc-oefen-kop tabindex="-1">'+esc(o.vraag)+'</h3>'
    +'<div class="bc-training-options" role="group" aria-label="Antwoorden">'
    +o.opties.map(x=>'<button class="bc-training-option" data-bc-oefen="'+esc(x)+'">'
      +esc(x)+'</button>').join("")
    +'</div><div id="bcOefenFeedback" aria-live="polite"></div>';
  }
  kaart.scrollTop=0;
  kaart.querySelectorAll("[data-bc-oefen]").forEach(b=>
   b.addEventListener("click",()=>{
    if(oefenBeantwoord)return;oefenBeantwoord=true;
    const o=OEFEN[oefenIdx],goed=b.dataset.bcOefen===o.juist;
    if(goed)oefenGoed++;
    kaart.querySelectorAll("[data-bc-oefen]").forEach(x=>{
     x.disabled=true;
     if(x.dataset.bcOefen===o.juist)x.classList.add("bc-good");
     else if(x===b)x.classList.add("bc-wrong");
    });
    try{if(navigator.vibrate)navigator.vibrate(goed?20:35)}catch(e){}
    const fb=$("bcOefenFeedback");
    if(fb)fb.innerHTML='<div class="bc-training-feedback">'
     +'<strong>'+(goed?"✅ Goed gezien":"💡 Neem deze mee")+'</strong>'
     +esc(o.uitleg)+'</div>'
     +'<button class="bc-training-next" id="bcOefenVolgende">'
     +(oefenIdx+1>=OEFEN.length?"Bekijk score →":"Volgende vraag →")+'</button>';
    $("bcOefenVolgende")?.addEventListener("click",()=>{
     oefenIdx++;oefenBeantwoord=false;tekenOefen(kaart);
     $("bcOefen")?.querySelector?.("[data-bc-oefen-kop]")?.focus?.({preventScroll:true});
    });
   }));
  $("bcOefenOpnieuw")?.addEventListener("click",()=>{
   oefenIdx=0;oefenGoed=0;oefenBeantwoord=false;tekenOefen(kaart);});
  $("bcOefenWeg")?.addEventListener("click",()=>{
   try{localStorage.setItem("fhOefenWeg","1")}catch(e){}
   kaart.remove();});
 };

 const oefenKaart=()=>{
  try{
   const inLobby=typeof state!=="undefined"&&state
    &&(state.players||[]).length&&!state.game;
   const bestaand=$("bcOefen");
   if(!inLobby){bestaand?.remove();$("bcOefenOpen")?.remove();return}
   const doel=$("panel-home");if(!doel)return;
   if(oefenWeg()){
    bestaand?.remove();
    if(!$("bcOefenOpen")){
     const b=document.createElement("button");b.id="bcOefenOpen";
     b.textContent="🎯 Tafeltraining · 9 korte vragen";
     b.style.cssText="width:100%;min-height:52px;margin-top:8px;"
      +"font-weight:800;border-radius:14px";
     b.onclick=()=>{try{localStorage.removeItem("fhOefenWeg")}
      catch(e){}b.remove();oefenKaart();};
     doel.appendChild(b);
    }
    return;
   }
   if(bestaand)return;
   const kaart=document.createElement("section");kaart.id="bcOefen";
   kaart.setAttribute("aria-label","Tafeltraining");
   doel.appendChild(kaart);tekenOefen(kaart);
  }catch(e){}
 };

 // ---------- Schaduwvoorspelling + hype (meekijkers) ----------
 let schaduw={sleutel:null,keuze:null,beoordeeld:false};
 let hype=0;
 const schaduwKaart=()=>{
  try{
   const g=(typeof state!=="undefined")?state?.game:null;
   const doel=$("gameContent");
   if(!g||!doel||!g.meekijken){$("bcSchaduw")?.remove();return}
   const sleutel=g.id+"-"+g.round+"-"
    +(g.revealed?"onthuld":"spel")+"-"+(schaduw.keuze||"geen");
   if($("bcSchaduw")?.dataset.sleutel===sleutel)return;
   if(schaduw.sleutel!==g.id+"-"+g.round){
    schaduw={sleutel:g.id+"-"+g.round,keuze:null,beoordeeld:false};
    hype=0;
   }
   $("bcSchaduw")?.remove();
   const spelers=(state.players||[])
    .filter(p=>(g.participants||[]).includes(p.id));
   if(!spelers.length)return;
   const kaart=document.createElement("div");kaart.id="bcSchaduw";
   kaart.dataset.sleutel=sleutel;
   kaart.style.cssText="margin:8px 0;padding:12px;"
    +"border-radius:16px;background:rgba(0,0,0,.28);"
    +"border:2px dashed rgba(255,255,255,.35)";
   let html='<div style="font-weight:900;font-size:17px;text-align:center">'
    +'👀 Schaduwvoorspelling</div>'
    +'<div style="text-align:center;opacity:.92;margin:4px 0 8px">'
    +'Je kijkt mee en doet volgende ronde automatisch mee. '
    +'Wie wint deze ronde volgens jou? Alleen op jouw telefoon.</div>';
   if(!g.revealed){
    html+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
     +spelers.map(p=>'<button data-bc-schaduw="'+esc(p.id)+'" '
       +'style="min-height:52px;font-size:17px;font-weight:800;'
       +'border-radius:14px;'+(schaduw.keuze===p.id
         ?"background:#1d7a3a;color:#fff":"")+'">'
       +esc(p.name)+(schaduw.keuze===p.id?" 🎯":"")+'</button>').join("")
     +'</div>';
   }else if(schaduw.keuze){
    const res=g.results||{};
    let winnaar=null,beste=-Infinity;
    for(const pid of Object.keys(res)){
     const pt=Number(res[pid]?.points);
     if(Number.isFinite(pt)&&pt>beste){beste=pt;winnaar=pid}
    }
    const gekozen=spelers.find(p=>p.id===schaduw.keuze);
    if(winnaar&&!schaduw.beoordeeld){
     schaduw.beoordeeld=true;
     try{
      let streak=Number(localStorage.getItem("fhSchaduwStreak")||0);
      streak=winnaar===schaduw.keuze?streak+1:0;
      localStorage.setItem("fhSchaduwStreak",String(streak));
      kaart.dataset.streak=String(streak);
     }catch(e){}
    }
    html+='<div style="text-align:center;font-weight:800;font-size:17px">'
     +(winnaar===schaduw.keuze
       ?"🎯 Schaduwvoorspelling raak! Henk noteert het."
       :"Je voorspelde "+esc(gekozen?gekozen.name:"iemand")
        +". Volgende ronde speel je zelf mee.")
     +'</div>';
   }else{
    html+='<div style="text-align:center;font-weight:700">'
     +'Geen voorspelling deze ronde. Volgende ronde speel je zelf mee.</div>';
   }
   html+='<button id="bcHype" style="width:100%;min-height:52px;'
    +'margin-top:10px;font-size:17px;font-weight:900;border-radius:14px">'
    +'👏 Hype!'+(hype?" ×"+hype:"")+'</button>';
   kaart.innerHTML=html;
   doel.appendChild(kaart);
   kaart.querySelectorAll("[data-bc-schaduw]").forEach(b=>
    b.addEventListener("click",()=>{
     schaduw.keuze=b.dataset.bcSchaduw;
     try{if(navigator.vibrate)navigator.vibrate(20)}catch(e){}
     schaduwKaart();
    }));
   $("bcHype")?.addEventListener("click",()=>{
    hype++;
    try{if(navigator.vibrate)navigator.vibrate(15)}catch(e){}
    const knop=$("bcHype");
    if(knop)knop.textContent="👏 Hype! ×"+hype
     +(hype>=10?" — de tafel voelt het!":"");
   });
  }catch(e){}
 };

 const werkBij=()=>{oefenKaart();schaduwKaart();};
 werkBij();setInterval(()=>{if(!document.hidden)werkBij()},900);
}
const RONDE_BC_JS="("+rondeBcClient.toString()+")();";
