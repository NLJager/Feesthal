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
// Clean (ronde CL): de hulpbalken (pin/raad/hint) herhaalden
// wat het scherm al zegt en zijn echt verwijderd.
function rondePClient(){}
const RONDE_P_JS="("+rondePClient.toString()+")();";
