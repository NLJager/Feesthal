// ============================================================
// FEESTHAL ronde K (scriptversie af): dooritereren aan de 3
// aangegeven spellen. Alleen: 🌍 Waar ben ik? · ✎ Teken & Raad
// · 🕵️ Mr White. Geen nieuwe spellen, geen Undercover-modus.
// Iteraties 11+ per spel, zie ITERATIES-3-SPELLEN.md.
// ============================================================

// Teken & Raad: extra Nederlandse tafelwoorden (eigen bank).
const RK_TEKEN_EXTRA=[
 ["bitterbal","Borrel"],["oliebollen","Oudjaar"],["frikandel speciaal","Snacks"],
 ["kroket","Snacks"],["tompouce","Gebak"],["hagelslag","Ontbijt"],
 ["klompen","Nederland"],["tulp","Bloemen"],["kaas","Eten"],
 ["drop","Snoep"],["pepernoten","Sinterklaas"],["kerstbal","Kerst"],
 ["vuurwerk","Oudjaar"],["schaatsen","Winter"],["paraplu","Weer"],
 ["fietsbel","Verkeer"],["bushalte","Straat"],["rotonde","Verkeer"],
 ["kanaal","Dorp"],["brug","Water"],["sluis","Water"],
 ["windmolen","Nederland"],["beagle","Dieren"],["hondenmand","Dieren"],
 ["tractor","Boerderij"],["kruiwagen","Tuin"],["barbecue","Tuin"],
 ["karaoke","Feest"],["dj","Feest"],["discobal","Feest"],
 ["dartbord","Café"],["biljart","Café"],["accordeon","Muziek"],
 ["geheime zender","Klazienaveen"],["turf","Klazienaveen"],
 ["kampvuur","Buiten"],["tent","Vakantie"],["caravan","Vakantie"],
 ["strandbal","Zomer"],["zonnebril","Zomer"],["sneeuwbal","Winter"],
];
for(const [word,category] of RK_TEKEN_EXTRA)
 if(!DRAW_WORDS.some(w=>w.word===word))DRAW_WORDS.push({word,category});

// Mr White: extra woordparen (eigen bank, puur Mr White).
const RK_MR_EXTRA=[
 ["bitterbal","eierbal","Borrel"],["oliebollen","appelflappen","Oudjaar"],
 ["klompen","sneakers","Schoenen"],["fietsbel","toeter","Verkeer"],
 ["kanaal","rivier","Water"],["brug","tunnel","Verkeer"],
 ["karaoke","playbackshow","Feest"],["dartbord","sjoelbak","Café"],
 ["accordeon","harmonica","Muziek"],["kampvuur","vuurkorf","Buiten"],
 ["strandbal","voetbal","Sport"],["zonnebril","pet","Zomer"],
 ["sneeuwbal","sneeuwpop","Winter"],["kerstbal","piek","Kerst"],
 ["drop","lolly","Snoep"],["kaas","worst","Borrel"],
 ["hagelslag","jam","Ontbijt"],["tulp","roos","Bloemen"],
 ["beagle","labrador","Honden"],["tractor","vrachtwagen","Boerderij"],
 ["barbecue","gourmetstel","Eten"],["tent","bungalow","Vakantie"],
 ["schaatsen","skiën","Winter"],["paraplu","regenpak","Weer"],
 ["geheime zender","radio","Klazienaveen"],["turfsteker","veenarbeider","Klazienaveen"],
 ["discobal","stroboscoop","Feest"],["biljart","poolen","Café"],
 ["frikandel","kroket","Snacks"],["tompouce","gebakje","Gebak"],
];
for(const paar of RK_MR_EXTRA)
 if(!MR_WOORDEN.some(p=>p[0]===paar[0]&&p[1]===paar[1]))MR_WOORDEN.push(paar);

// Mr White: burgers zien de categorie als extra houvast voor
// hun hint (Mr White en publiek niet: dat zou hem helpen).
const rkBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rkBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="mrwhite"&&this.mr&&this.mr.rollen?.[viewerId]==="burger"
    &&g.mrFase!=="einde")
  g.categorieHint=this.mr.categorie;
 return m;
};

// ---------- Browserkant: /ronde-k.js ----------
function rondeKClient(){
 const st=document.createElement("style");
 st.textContent=`
 .rk-chip{display:inline-block;margin:6px 0;padding:7px 12px;border-radius:999px;
  background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.35);
  font-weight:850;font-size:15px}
 .rk-tip{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.28);font-size:15px;line-height:1.4}`;
 document.head.appendChild(st);

 const GEO_TIPS=[
  "💡 Tip: lees de borden. Welke taal zie je?",
  "💡 Tip: kijk naar auto's en kentekenplaten.",
  "💡 Tip: planten en bomen verraden het klimaat.",
  "💡 Tip: rijdt het verkeer links of rechts?",
  "💡 Tip: zoek een vlag, kerk of bekend gebouw.",
 ];
 let tipNr=0;

 const rkBaseGame=renderGame;
 renderGame=function(g){
  rkBaseGame(g);
  try{
   const inhoud=$("gameContent");if(!inhoud||!g)return;
   // Waar ben ik?: roulerende beginners-tip onder de hint.
   if(g.id==="pano"&&!g.revealed&&!$("rkGeoTip")){
    const d=document.createElement("div");
    d.id="rkGeoTip";d.className="rk-tip";
    d.innerHTML=GEO_TIPS[tipNr%GEO_TIPS.length]
     +' <button type="button" id="rkTipVolgende" class="secondary" '
     +'style="min-height:44px;margin-left:6px">Nieuwe tip</button>';
    inhoud.appendChild(d);
    d.querySelector("#rkTipVolgende").onclick=()=>{
     tipNr++;d.firstChild.textContent=GEO_TIPS[tipNr%GEO_TIPS.length]+" ";
    };
   }
   // Mr White: categorie-chip alleen als server hem meegeeft
   // (alleen burgers krijgen categorieHint).
   if(g.id==="mrwhite"&&g.categorieHint&&!$("rkCategorie")){
    const c=document.createElement("div");
    c.id="rkCategorie";c.className="rk-chip";
    c.textContent="Categorie: "+g.categorieHint
     +" — geef een hint die hierbij past, maar zeg het woord niet!";
    inhoud.prepend(c);
   }
   // Teken & Raad: teller bij de raad-feed voor beginners.
   if(g.id==="draw"&&Array.isArray(g.guessFeed)&&g.guessFeed.length
      &&!$("rkFeedTeller")){
    const feed=$("riFeed");
    if(feed){
     const t=document.createElement("p");
     t.id="rkFeedTeller";t.className="hint";t.style.margin="6px 0 0";
     const goed=g.guessFeed.filter(f=>f.correct).length;
     t.textContent="Raadpogingen: "+g.guessFeed.length
      +(goed?" · "+goed+" goed geraden ✓":" · nog niemand goed, blijf proberen!");
     feed.before(t);
    }
   }
  }catch(e){/* ronde K mag het spel nooit breken */}
 };
}
const RONDE_K_JS="("+rondeKClient.toString()+")();";
