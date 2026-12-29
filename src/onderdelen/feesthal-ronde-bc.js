// ============================================================
// RONDE BC — oefenmoment, schaduwvoorspelling, tap-gevoel
// (script by). Onderzoek: Jackbox/Kahoot/Gartic/skribbl/
// GeoGuessr (oefenen tijdens wachten, publiek laten
// meespelen) en mobiele web-performance (touch-action,
// directe tap-feedback, vibratie alleen als bonus).
// - Lobby-oefenmoment: 3 mini-opdrachten (één per spel van
//   Frank), volledig lokaal, geen score, geen serververkeer,
//   wegklikbaar en onthouden op het toestel. Wachten wordt
//   leren; niemand houdt de lobby op.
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

 // ---------- Tap-gevoel (client-only) ----------
 if(!$("bcStijl")){
  const st=document.createElement("style");st.id="bcStijl";
  st.textContent="button{touch-action:manipulation}"
   +"button:active{transform:scale(.98)}"
   +"@media (prefers-reduced-motion:reduce){"
   +"button:active{transform:none}}";
  document.head.appendChild(st);
 }

 // ---------- Lobby-oefenmoment ----------
 const OEFEN=[
  {spel:"🌍 Waar ben ik?",
   stappen:"Kijk rond → let op taal, verkeer en borden → zet je pin.",
   vraag:"Je ziet: links rijden, Engelse borden en een rode dubbeldekker. Welk land?",
   opties:["Duitsland","Engeland","Frankrijk","Spanje"],
   juist:"Engeland",
   uitleg:"Precies zo werkt het: eerst kijken, dan pas pinnen. Landfase helpt als je twijfelt."},
  {spel:"✏️ Teken & Raad",
   stappen:"Eén tekent → de rest raadt in de chat → lettervakjes helpen mee.",
   vraag:"Tekenopdracht: ‘oliebollenkraam’. Waar begin je mee?",
   opties:["De grote vorm van de kraam","Alle details en versiering","Het woord erbij schrijven","De achtergrond helemaal vol"],
   juist:"De grote vorm van de kraam",
   uitleg:"Grote vorm eerst, details later. Zo raadt de tafel het snelst."},
  {spel:"🕵️ Mr White",
   stappen:"Iedereen krijgt een woord → geef één hint → stem wie blufft.",
   vraag:"Woorden aan tafel: strand en zwembad. Welke hint is slim?",
   opties:["Je wordt er nat","Zand tussen je tenen","Chloorlucht overal","Mijn lievelingsplek ooit"],
   juist:"Je wordt er nat",
   uitleg:"Slimme hint past bij beide woorden en verraadt niets. Henk knikt goedkeurend."},
 ];
 let oefenIdx=0,oefenGoed=0,oefenBeantwoord=false;
 const oefenWeg=()=>{try{return !!localStorage
  .getItem("fhOefenWeg")}catch(e){return false}};

 const tekenOefen=kaart=>{
  if(oefenIdx>=OEFEN.length){
   kaart.innerHTML='<div style="font-weight:900;font-size:18px;'
    +'text-align:center">🎯 Oefenen klaar: '+oefenGoed
    +' van '+OEFEN.length+' goed</div>'
    +'<div style="text-align:center;margin:6px 0">'
    +(oefenGoed===OEFEN.length
      ?"Henk: “Aan tafel met jou wordt het gevaarlijk.”"
      :"Henk: “Mooi. Zo werkt het straks ook, maar dan echt.”")
    +'</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
    +'<button id="bcOefenOpnieuw" style="min-height:52px;font-weight:800;border-radius:14px">↻ Nog een keer</button>'
    +'<button id="bcOefenWeg" style="min-height:52px;font-weight:800;border-radius:14px">Verberg oefenen</button></div>';
  }else{
   const o=OEFEN[oefenIdx];
   kaart.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center">'
    +'<div style="font-weight:900;font-size:18px">🎯 Even oefenen</div>'
    +'<div style="font-weight:800;opacity:.85">'
    +(oefenIdx+1)+' / '+OEFEN.length+'</div></div>'
    +'<div style="font-weight:800;margin-top:4px">'+esc(o.spel)+'</div>'
    +'<div style="opacity:.9;margin:2px 0 8px">'+esc(o.stappen)+'</div>'
    +'<div style="font-weight:700;margin-bottom:8px">'+esc(o.vraag)+'</div>'
    +'<div style="display:grid;gap:8px">'
    +o.opties.map(x=>'<button data-bc-oefen="'+esc(x)+'" '
      +'style="min-height:52px;font-size:17px;font-weight:800;'
      +'border-radius:14px;text-align:left;padding:8px 12px">'
      +esc(x)+'</button>').join("")
    +'</div><div id="bcOefenFeedback" aria-live="polite"></div>';
  }
  kaart.querySelectorAll("[data-bc-oefen]").forEach(b=>
   b.addEventListener("click",()=>{
    if(oefenBeantwoord)return;oefenBeantwoord=true;
    const o=OEFEN[oefenIdx],goed=b.dataset.bcOefen===o.juist;
    if(goed)oefenGoed++;
    kaart.querySelectorAll("[data-bc-oefen]").forEach(x=>{
     x.disabled=true;
     if(x.dataset.bcOefen===o.juist){
      x.style.background="#1d7a3a";x.style.color="#fff";}
     else if(x===b){x.style.background="#a12622";x.style.color="#fff";}
    });
    try{if(navigator.vibrate)navigator.vibrate(goed?25:60)}
    catch(e){}
    const fb=$("bcOefenFeedback");
    if(fb)fb.innerHTML='<div style="margin:10px 0;font-weight:700">'
     +(goed?"✅ Goed! ":"💡 ")+esc(o.uitleg)+'</div>'
     +'<button id="bcOefenVolgende" style="width:100%;min-height:52px;'
     +'font-size:17px;font-weight:900;border-radius:14px">'
     +(oefenIdx+1>=OEFEN.length?"Naar de uitslag →":"Volgende oefening →")
     +'</button>';
    $("bcOefenVolgende")?.addEventListener("click",()=>{
     oefenIdx++;oefenBeantwoord=false;tekenOefen(kaart);});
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
     b.textContent="🎯 Even oefenen (30 sec)";
     b.style.cssText="width:100%;min-height:52px;margin-top:8px;"
      +"font-weight:800;border-radius:14px";
     b.onclick=()=>{try{localStorage.removeItem("fhOefenWeg")}
      catch(e){}b.remove();oefenKaart();};
     doel.appendChild(b);
    }
    return;
   }
   if(bestaand)return;
   const kaart=document.createElement("div");kaart.id="bcOefen";
   kaart.style.cssText="margin-top:10px;padding:12px;"
    +"border-radius:16px;background:rgba(0,0,0,.28);"
    +"border:2px dashed rgba(255,255,255,.35)";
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
