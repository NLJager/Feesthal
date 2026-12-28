// ============================================================
// FEESTHAL ronde P (scriptversie ak): dooritereren aan de 3
// aangegeven spellen. Alleen: Waar ben ik? · Teken & Raad ·
// Mr White. Geen nieuwe spellen, geen Undercover-modus.
// ============================================================

// Teken & Raad: nog meer Nederlandse tafelwoorden.
const RP_TEKEN_EXTRA=[
 ["appelflap","Oudjaar"],["champagne","Feest"],["sterretje","Oudjaar"],
 ["sneeuwpop","Winter"],["ijsbaan","Winter"],["erwtensoep","Winter"],
 ["stamppot","Eten"],["gehaktbal","Eten"],["pannenkoek","Eten"],
 ["stroopwafel","Gebak"],["speculaas","Sinterklaas"],["chocoladeletter","Sinterklaas"],
 ["paasei","Pasen"],["kerstboom","Kerst"],["sneeuwvlok","Winter"],
 ["regenboog","Weer"],["vuurtoren","Water"],["molensteen","Nederland"],
 ["hondenhok","Dieren"],["kattenluik","Dieren"],["vogelhuisje","Tuin"],
 ["gieter","Tuin"],["sneeuwschep","Winter"],["ijskrabber","Winter"],
];
for(const [word,category] of RP_TEKEN_EXTRA)
 if(!DRAW_WORDS.some(w=>w.word===word))DRAW_WORDS.push({word,category});

// Mr White: extra woordparen, dicht bij elkaar maar te onderscheiden.
const RP_MR_EXTRA=[
 ["appelflap","oliebol","Oudjaar"],["champagne","bier","Feest"],
 ["sneeuwpop","sneeuwbal","Winter"],["erwtensoep","tomatensoep","Eten"],
 ["stamppot","hutspot","Eten"],["pannenkoek","poffertjes","Eten"],
 ["stroopwafel","speculaas","Gebak"],["paasei","chocoladeletter","Feestdagen"],
 ["kerstboom","kerstkrans","Kerst"],["regenboog","onweer","Weer"],
 ["vuurtoren","kerktoren","Gebouwen"],["hondenhok","hondenmand","Dieren"],
 ["vogelhuisje","nestkastje","Tuin"],["gieter","tuinslang","Tuin"],
 ["sneeuwschep","bezem","Winter"],["ijskrabber","ruitenwisser","Auto"],
 ["sterretje","vuurpijl","Oudjaar"],["ijsbaan","schaatsbaan","Winter"],
 ["gehaktbal","hamburger","Eten"],["kattenluik","hondenluik","Dieren"],
];
for(const paar of RP_MR_EXTRA)
 if(!MR_WOORDEN.some(p=>p[0]===paar[0]&&p[1]===paar[1]))MR_WOORDEN.push(paar);

// ---------- Browserkant: /ronde-p.js ----------
function rondePClient(){
 const st=document.createElement("style");
 st.textContent=`
 .rp-hulp{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.30);border:2px dashed rgba(255,255,255,.45);
  font-size:15px;font-weight:800;line-height:1.4;text-align:center}`;
 document.head.appendChild(st);
 const rpBaseGame=renderGame;
 renderGame=function(g){
  rpBaseGame(g);
  try{
   const inhoud=$("gameContent");if(!inhoud||!g)return;
   // Waar ben ik?: beginners zien waarom bevestigen nog uit staat.
   if(g.id==="pano"&&!g.revealed&&!$("rpPinHulp")){
    const knop=$("panoSubmit");
    if(knop&&knop.disabled){
     const d=document.createElement("div");
     d.id="rpPinHulp";d.className="rp-hulp";
     d.textContent="📍 Zet eerst je pin op de kaart. Tik op de kaart, die wordt dan groot.";
     knop.before(d);
    }
   }
   // Teken & Raad: herinnering dat ieders poging zichtbaar is.
   if(g.id==="draw"&&!g.revealed&&!$("rpRaadHulp")){
    const feed=$("riFeed");
    if(feed){
     const d=document.createElement("p");
     d.id="rpRaadHulp";d.className="hint";d.style.margin="6px 0 0";
     d.textContent="👀 Iedereen ziet elkaars raadpogingen hieronder.";
     feed.before(d);
    }
   }
   // Mr White: één zinnetje dat de hintregel scherp houdt.
   if(g.id==="mrwhite"&&g.mrFase==="hints"&&!$("rpHintHulp")){
    const d=document.createElement("div");
    d.id="rpHintHulp";d.className="rp-hulp";
    d.textContent="🤫 Eén hintwoord per beurt. Niet te duidelijk, anders snapt Mr White het!";
    inhoud.prepend(d);
   }
  }catch(e){/* ronde P mag het spel nooit breken */}
 };
}
const RONDE_P_JS="("+rondePClient.toString()+")();";
