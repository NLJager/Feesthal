// ============================================================
// FEESTHAL liquid UI (alleen browserkant, allerlaatste laag)
// Frank 28-12: startscherm werkt; vink bij gekozen karakter
// weg, karakters groter. Lobby is onspeelbaar omdat delen
// afgesneden zijn en scrollen niet kan: op het lobbyscherm
// mag scrollen wel. Maak er een echte lobby van waar mensen
// zien dat ze samen aan een tafel zitten. Oranjestijl blijft
// standaard maar instelbaar met echte kleurthema's die het
// hele UI omkleuren (niet alleen tekstkleur). Hele UI
// moderner, liquid crystal / liquid glass achtig.
// Spelschermen blijven één scherm zonder scrollen; lobby,
// instellingen en lijsten scrollen met vaste balken onderaan.
//
// Vervolgfix (scriptversie q, echte-browser controle):
// 1. Reactie- + tabbalk stonden in de scrollende lobby-flex en
//    scrollden mee weg. Ze staan nu fixed onderaan binnen de
//    gemeten app-hoogte (--app-top + --app-hoogte), content
//    scrollt eronder met padding-bottom. Altijd zichtbaar.
// 2. Code/Deel/Verlaten-rij (hero) staat buiten het scroll-
//    gebied, vast onder de codebalk: geen overlap meer.
// 3. Stoel-labels staan buiten het tafelblad (bovenste stoelen
//    label erboven) in een leesbare donkere pill.
// 4. Thema-previewkaarten dragen hun eigen kleuren in
//    --lq-eigen-a/b, onafhankelijk van het actieve thema.
// 5/6. Achtergrond-gloed was ongeldige CSS (var(--lq-a)+hexalpha:
//    hex-alpha achter var() bestaat niet), waardoor de hele
//    background-declaratie wegviel en alles zwart/donkergrijs
//    bleef. Nu rgba-vars per thema: gloed + kaarttint kleuren
//    zichtbaar mee en het glas (blur/transparantie) is te zien.
// 7. Start-CTA's iets hoger boven de onderrand.
//
// Kleine vervolgfixes (scriptversie r, echte-browser controle):
// 1. Uiterlijk-karakterraster stak onder de kaart uit: globale
//    startscherm-regels (.avatar-grid{height:100%}, rijen 1fr,
//    tegels min-height 96px) golden ook in Uiterlijk. Nu scoped
//    gereset: raster op natuurlijke hoogte, kaart omsluit alles.
// 2. Reactiebalk bleef donkerbruin op Uiterlijk: expliciete
//    thema-gradient op balk + knoppen, op elk scherm.
// 3. Hostlabel brak "pt" af: score+pt als één woord (nbsp).
// 4. Lobby-tussenstand bij laden: nette "Verbinden…"-status.
// ============================================================

function liquidClient(){
 const THEMAS=[
  {id:"oranje",naam:"🧡 Oranje feest",a:"#ff8c1a",b:"#e85d04",hint:"Warm & energiek"},
  {id:"paars",naam:"💜 Paars neon",a:"#a855f7",b:"#6d28d9",hint:"Fel & futuristisch"},
  {id:"ijs",naam:"🧊 Blauw ijs",a:"#38bdf8",b:"#2563eb",hint:"Koel & rustig"},
  {id:"groen",naam:"🌿 Groen",a:"#34d399",b:"#059669",hint:"Fris & natuurlijk"},
  {id:"roze",naam:"🌸 Roze",a:"#f472b6",b:"#db2777",hint:"Zacht & vrolijk"},
  {id:"goud",naam:"👑 Donker goud",a:"#f5c451",b:"#b8860b",hint:"Feestelijk chic"},
  {id:"nl",naam:"🇳🇱 Nederland",a:"#AE1C28",b:"#21468B",groep:"land",hint:"Rood · wit · blauw",vlag:["#AE1C28","#FFFFFF","#21468B"]},
  {id:"de",naam:"🇩🇪 Duitsland",a:"#ffce00",b:"#dd0000",groep:"land",hint:"Zwart · rood · goud",vlag:["#000000","#DD0000","#FFCE00"]},
  {id:"il",naam:"🇮🇱 Israël",a:"#4d8dff",b:"#0038b8",groep:"land",hint:"Wit · blauw · davidster",vlag:["#FFFFFF"],vlagType:"il"},
  {id:"be",naam:"🇧🇪 België",a:"#fdda24",b:"#ef3340",groep:"land",hint:"Zwart · geel · rood",vlag:["#000000","#FDE100","#EF3340"],vlagRichting:"vert"},
  {id:"fr",naam:"🇫🇷 Frankrijk",a:"#4d7cff",b:"#ef4135",groep:"land",hint:"Blauw · wit · rood",vlag:["#002395","#FFFFFF","#ED2939"],vlagRichting:"vert"},
  {id:"it",naam:"🇮🇹 Italië",a:"#2fbf71",b:"#cd212a",groep:"land",hint:"Groen · wit · rood",vlag:["#009246","#FFFFFF","#CE2B37"],vlagRichting:"vert"},
  {id:"es",naam:"🇪🇸 Spanje",a:"#c60b1e",b:"#ffc400",groep:"land",hint:"Rood · geel · rood",vlag:["#AA151B","#F1BF00","#AA151B"]},
  {id:"eng",naam:"🏴󐁧󐁢󐁥󐁮󐁧󐁿 Engeland",a:"#FFFFFF",b:"#ce1124",groep:"land",hint:"Witte vlag · rood kruis",vlag:["#FFFFFF"],vlagType:"eng"},
  {id:"us",naam:"🇺🇸 Amerika",a:"#5b8cff",b:"#b22234",groep:"land",hint:"Sterren · strepen · rood",vlag:["#B22234","#FFFFFF","#B22234","#FFFFFF","#B22234","#FFFFFF","#B22234","#FFFFFF","#B22234","#FFFFFF","#B22234","#FFFFFF","#B22234"],vlagType:"us"},
  {id:"br",naam:"🇧🇷 Brazilië",a:"#009739",b:"#ffdf00",groep:"land",hint:"Groen · geel · blauw",vlag:["#009739"],vlagType:"br"},
  {id:"jp",naam:"🇯🇵 Japan",a:"#FFFFFF",b:"#bc002d",groep:"land",hint:"Witte vlag · rode zon",vlag:["#FFFFFF"],vlagType:"jp"},
  {id:"gr",naam:"🇬🇷 Griekenland",a:"#0d5eaf",b:"#FFFFFF",groep:"land",hint:"Blauw · wit · kruis",vlag:["#0D5EAF","#FFFFFF","#0D5EAF","#FFFFFF","#0D5EAF","#FFFFFF","#0D5EAF","#FFFFFF","#0D5EAF"],vlagType:"gr"},
  {id:"se",naam:"🇸🇪 Zweden",a:"#006aa7",b:"#fecc02",groep:"land",hint:"Blauw · geel kruis",vlag:["#006AA7"],vlagType:"se"},
  {id:"ie",naam:"🇮🇪 Ierland",a:"#169b62",b:"#ff883e",groep:"land",hint:"Groen · wit · oranje",vlag:["#169B62","#FFFFFF","#FF883E"],vlagRichting:"vert"},
  {id:"ua",naam:"🇺🇦 Oekraïne",a:"#0057b7",b:"#ffd700",groep:"land",hint:"Blauw · geel",vlag:["#0057B7","#FFD700"]},
  {id:"kerst",naam:"🎄 Kerst",a:"#16804a",b:"#b52335",glow:"#ffe08a",groep:"feestdag",hint:"Dennen · rood · goud"},
  {id:"sinterklaas",naam:"🎁 Sinterklaas",a:"#bf1e2e",b:"#d9a628",glow:"#ffe9a8",groep:"feestdag",hint:"Warm rood · goud"},
  {id:"pasen",naam:"🐣 Pasen",a:"#ad83d4",b:"#e9839c",glow:"#fff0ad",groep:"feestdag",hint:"Lente · zacht pastel"},
  {id:"koningsdag",naam:"🧡 Koningsdag",a:"#ff7a00",b:"#21468b",glow:"#ffd166",groep:"feestdag",hint:"Oranje · koningsblauw"},
  {id:"oudennieuw",naam:"🎆 Oud & nieuw",a:"#8b5cf6",b:"#0ea5e9",glow:"#fde68a",groep:"feestdag",hint:"Middernacht · vuurwerk"}
 ];
 const OUD_NAAR_NIEUW={neon:"paars",tropisch:"groen",middernacht:"ijs",goud:"goud",oranje:"oranje"};
 function leesPref(){
  try{return JSON.parse(localStorage.getItem("feesthal-voorkeuren")||"{}")}catch(e){return{}}
 }
 let thema=OUD_NAAR_NIEUW[leesPref().thema]||leesPref().thema||"oranje";
 if(!THEMAS.some(t=>t.id===thema))thema="oranje";

 const st=document.createElement("style");
 st.id="lqStijl";
 st.textContent=`
 /* ---------- Thema-variabelen: hele UI kleurt mee ----------
    Let op: alpha-vars zijn echte rgba()-waarden. var(--lq-a)+hexalpha
    (hex-alpha achter var) is ongeldig en liet de hele
    achtergrond-declaratie wegvallen (zwart in elk thema). */
 html body{--lq-a:#ff8c1a;--lq-b:#e85d04;--lq-glow:#ffb35c;
  --lq-bg1:#4a2408;--lq-bg2:#1c0d03;--lq-dim:#ffd9ae;--lq-tekst:#fff6ea;
  --lq-gloed-a:rgba(255,140,26,.62);--lq-gloed-b:rgba(232,93,4,.5);
  --lq-gloed-c:rgba(255,179,92,.34);--lq-kaart:rgba(255,140,26,.2);
  --lq-kaart2:rgba(232,93,4,.13);--lq-tafel-a:rgba(255,140,26,.72);
  --lq-tafel-b:rgba(232,93,4,.62)}
 html body[data-liquid-thema="paars"]{--lq-a:#a855f7;--lq-b:#6d28d9;--lq-glow:#e879f9;
  --lq-bg1:#341463;--lq-bg2:#120826;--lq-dim:#e9d5ff;--lq-tekst:#faf5ff;
  --lq-gloed-a:rgba(168,85,247,.62);--lq-gloed-b:rgba(109,40,217,.52);
  --lq-gloed-c:rgba(232,121,249,.36);--lq-kaart:rgba(168,85,247,.22);
  --lq-kaart2:rgba(109,40,217,.15);--lq-tafel-a:rgba(168,85,247,.72);
  --lq-tafel-b:rgba(109,40,217,.62)}
 html body[data-liquid-thema="ijs"]{--lq-a:#38bdf8;--lq-b:#2563eb;--lq-glow:#a5f3fc;
  --lq-bg1:#0a3a5c;--lq-bg2:#051a2c;--lq-dim:#bae6fd;--lq-tekst:#f0f9ff;
  --lq-gloed-a:rgba(56,189,248,.6);--lq-gloed-b:rgba(37,99,235,.52);
  --lq-gloed-c:rgba(165,243,252,.34);--lq-kaart:rgba(56,189,248,.2);
  --lq-kaart2:rgba(37,99,235,.15);--lq-tafel-a:rgba(56,189,248,.7);
  --lq-tafel-b:rgba(37,99,235,.62)}
 html body[data-liquid-thema="groen"]{--lq-a:#34d399;--lq-b:#059669;--lq-glow:#a7f3d0;
  --lq-bg1:#073b2b;--lq-bg2:#041a12;--lq-dim:#a7f3d0;--lq-tekst:#ecfdf5;
  --lq-gloed-a:rgba(52,211,153,.58);--lq-gloed-b:rgba(5,150,105,.52);
  --lq-gloed-c:rgba(167,243,208,.32);--lq-kaart:rgba(52,211,153,.2);
  --lq-kaart2:rgba(5,150,105,.14);--lq-tafel-a:rgba(52,211,153,.7);
  --lq-tafel-b:rgba(5,150,105,.62)}
 html body[data-liquid-thema="roze"]{--lq-a:#f472b6;--lq-b:#db2777;--lq-glow:#fbcfe8;
  --lq-bg1:#4a0e2e;--lq-bg2:#200714;--lq-dim:#fbcfe8;--lq-tekst:#fdf2f8;
  --lq-gloed-a:rgba(244,114,182,.6);--lq-gloed-b:rgba(219,39,119,.52);
  --lq-gloed-c:rgba(251,207,232,.34);--lq-kaart:rgba(244,114,182,.21);
  --lq-kaart2:rgba(219,39,119,.14);--lq-tafel-a:rgba(244,114,182,.72);
  --lq-tafel-b:rgba(219,39,119,.62)}
 html body[data-liquid-thema="goud"]{--lq-a:#f5c451;--lq-b:#b8860b;--lq-glow:#fde68a;
  --lq-bg1:#3d2c07;--lq-bg2:#1a1203;--lq-dim:#fde68a;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(245,196,81,.58);--lq-gloed-b:rgba(184,134,11,.52);
  --lq-gloed-c:rgba(253,230,138,.34);--lq-kaart:rgba(245,196,81,.2);
  --lq-kaart2:rgba(184,134,11,.14);--lq-tafel-a:rgba(245,196,81,.72);
  --lq-tafel-b:rgba(184,134,11,.62)}
 /* Landenthema's: hele UI in vlagkleuren */
 html body[data-liquid-thema="nl"]{--lq-a:#ae1c28;--lq-b:#21468b;--lq-glow:#fff1f2;
  --lq-bg1:#12275e;--lq-bg2:#060f2a;--lq-dim:#d7e3ff;--lq-tekst:#fff7ea;
  --lq-gloed-a:rgba(174,28,40,0.6);--lq-gloed-b:rgba(33,70,139,0.52);
  --lq-gloed-c:rgba(255,241,242,0.34);--lq-kaart:rgba(174,28,40,0.2);
  --lq-kaart2:rgba(33,70,139,0.14);--lq-tafel-a:rgba(174,28,40,0.72);
  --lq-tafel-b:rgba(33,70,139,0.62)}
 html body[data-liquid-thema="de"]{--lq-a:#ffce00;--lq-b:#dd0000;--lq-glow:#ffe27a;
  --lq-bg1:#26221a;--lq-bg2:#0a0906;--lq-dim:#f5e6c8;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(255,206,0,0.6);--lq-gloed-b:rgba(221,0,0,0.52);
  --lq-gloed-c:rgba(255,226,122,0.34);--lq-kaart:rgba(255,206,0,0.2);
  --lq-kaart2:rgba(221,0,0,0.14);--lq-tafel-a:rgba(255,206,0,0.72);
  --lq-tafel-b:rgba(221,0,0,0.62)}
 html body[data-liquid-thema="il"]{--lq-a:#4d8dff;--lq-b:#0038b8;--lq-glow:#cfe4ff;
  --lq-bg1:#0d2a5e;--lq-bg2:#04122c;--lq-dim:#dbeafe;--lq-tekst:#eff6ff;
  --lq-gloed-a:rgba(77,141,255,0.6);--lq-gloed-b:rgba(0,56,184,0.52);
  --lq-gloed-c:rgba(207,228,255,0.34);--lq-kaart:rgba(77,141,255,0.2);
  --lq-kaart2:rgba(0,56,184,0.14);--lq-tafel-a:rgba(77,141,255,0.72);
  --lq-tafel-b:rgba(0,56,184,0.62)}
 html body[data-liquid-thema="be"]{--lq-a:#fdda24;--lq-b:#ef3340;--lq-glow:#ffec8a;
  --lq-bg1:#2a2110;--lq-bg2:#0d0903;--lq-dim:#fdeec9;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(253,218,36,0.6);--lq-gloed-b:rgba(239,51,64,0.52);
  --lq-gloed-c:rgba(255,236,138,0.34);--lq-kaart:rgba(253,218,36,0.2);
  --lq-kaart2:rgba(239,51,64,0.14);--lq-tafel-a:rgba(253,218,36,0.72);
  --lq-tafel-b:rgba(239,51,64,0.62)}
 html body[data-liquid-thema="fr"]{--lq-a:#4d7cff;--lq-b:#ef4135;--lq-glow:#c7d6ff;
  --lq-bg1:#101c4a;--lq-bg2:#060b24;--lq-dim:#dbe4ff;--lq-tekst:#f5f7ff;
  --lq-gloed-a:rgba(77,124,255,0.6);--lq-gloed-b:rgba(239,65,53,0.52);
  --lq-gloed-c:rgba(199,214,255,0.34);--lq-kaart:rgba(77,124,255,0.2);
  --lq-kaart2:rgba(239,65,53,0.14);--lq-tafel-a:rgba(77,124,255,0.72);
  --lq-tafel-b:rgba(239,65,53,0.62)}
 html body[data-liquid-thema="it"]{--lq-a:#2fbf71;--lq-b:#cd212a;--lq-glow:#b9f4d2;
  --lq-bg1:#0a3320;--lq-bg2:#04170e;--lq-dim:#d1fae5;--lq-tekst:#ecfdf5;
  --lq-gloed-a:rgba(47,191,113,0.6);--lq-gloed-b:rgba(205,33,42,0.52);
  --lq-gloed-c:rgba(185,244,210,0.34);--lq-kaart:rgba(47,191,113,0.2);
  --lq-kaart2:rgba(205,33,42,0.14);--lq-tafel-a:rgba(47,191,113,0.72);
  --lq-tafel-b:rgba(205,33,42,0.62)}
 html body[data-liquid-thema="es"]{--lq-a:#ffc400;--lq-b:#c60b1e;--lq-glow:#ffe08a;
  --lq-bg1:#3d1503;--lq-bg2:#1a0701;--lq-dim:#fde8c9;--lq-tekst:#fff7ea;
  --lq-gloed-a:rgba(255,196,0,0.6);--lq-gloed-b:rgba(198,11,30,0.52);
  --lq-gloed-c:rgba(255,224,138,0.34);--lq-kaart:rgba(255,196,0,0.2);
  --lq-kaart2:rgba(198,11,30,0.14);--lq-tafel-a:rgba(255,196,0,0.72);
  --lq-tafel-b:rgba(198,11,30,0.62)}
 html body[data-liquid-thema="eng"]{--lq-a:#ff6b6b;--lq-b:#ce1124;--lq-glow:#ffd7d7;
  --lq-bg1:#3d0a12;--lq-bg2:#1a0408;--lq-dim:#ffe1e1;--lq-tekst:#fff5f5;
  --lq-gloed-a:rgba(255,107,107,0.6);--lq-gloed-b:rgba(206,17,36,0.52);
  --lq-gloed-c:rgba(255,215,215,0.34);--lq-kaart:rgba(255,107,107,0.2);
  --lq-kaart2:rgba(206,17,36,0.14);--lq-tafel-a:rgba(255,107,107,0.72);
  --lq-tafel-b:rgba(206,17,36,0.62)}
 html body[data-liquid-thema="us"]{--lq-a:#5b8cff;--lq-b:#b22234;--lq-glow:#c9d9ff;
  --lq-bg1:#131f4d;--lq-bg2:#070d26;--lq-dim:#dbe4ff;--lq-tekst:#f5f7ff;
  --lq-gloed-a:rgba(91,140,255,0.6);--lq-gloed-b:rgba(178,34,52,0.52);
  --lq-gloed-c:rgba(201,217,255,0.34);--lq-kaart:rgba(91,140,255,0.2);
  --lq-kaart2:rgba(178,34,52,0.14);--lq-tafel-a:rgba(91,140,255,0.72);
  --lq-tafel-b:rgba(178,34,52,0.62)}
 html body[data-liquid-thema="br"]{--lq-a:#ffdf00;--lq-b:#009739;--lq-glow:#fff3a3;
  --lq-bg1:#0a3d1e;--lq-bg2:#041a0d;--lq-dim:#fef9c3;--lq-tekst:#fefce8;
  --lq-gloed-a:rgba(255,223,0,0.6);--lq-gloed-b:rgba(0,151,57,0.52);
  --lq-gloed-c:rgba(255,243,163,0.34);--lq-kaart:rgba(255,223,0,0.2);
  --lq-kaart2:rgba(0,151,57,0.14);--lq-tafel-a:rgba(255,223,0,0.72);
  --lq-tafel-b:rgba(0,151,57,0.62)}
 html body[data-liquid-thema="jp"]{--lq-a:#ff6b81;--lq-b:#bc002d;--lq-glow:#ffd0d8;
  --lq-bg1:#3d0a18;--lq-bg2:#1a040b;--lq-dim:#ffe1e6;--lq-tekst:#fff5f7;
  --lq-gloed-a:rgba(255,107,129,0.6);--lq-gloed-b:rgba(188,0,45,0.52);
  --lq-gloed-c:rgba(255,208,216,0.34);--lq-kaart:rgba(255,107,129,0.2);
  --lq-kaart2:rgba(188,0,45,0.14);--lq-tafel-a:rgba(255,107,129,0.72);
  --lq-tafel-b:rgba(188,0,45,0.62)}
 html body[data-liquid-thema="gr"]{--lq-a:#4db2ff;--lq-b:#0d5eaf;--lq-glow:#c9e8ff;
  --lq-bg1:#0a2c52;--lq-bg2:#041426;--lq-dim:#dbeafe;--lq-tekst:#eff6ff;
  --lq-gloed-a:rgba(77,178,255,0.6);--lq-gloed-b:rgba(13,94,175,0.52);
  --lq-gloed-c:rgba(201,232,255,0.34);--lq-kaart:rgba(77,178,255,0.2);
  --lq-kaart2:rgba(13,94,175,0.14);--lq-tafel-a:rgba(77,178,255,0.72);
  --lq-tafel-b:rgba(13,94,175,0.62)}
 html body[data-liquid-thema="se"]{--lq-a:#fecc02;--lq-b:#006aa7;--lq-glow:#ffec8a;
  --lq-bg1:#0a3552;--lq-bg2:#041826;--lq-dim:#fef3c7;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(254,204,2,0.6);--lq-gloed-b:rgba(0,106,167,0.52);
  --lq-gloed-c:rgba(255,236,138,0.34);--lq-kaart:rgba(254,204,2,0.2);
  --lq-kaart2:rgba(0,106,167,0.14);--lq-tafel-a:rgba(254,204,2,0.72);
  --lq-tafel-b:rgba(0,106,167,0.62)}
 html body[data-liquid-thema="ie"]{--lq-a:#169b62;--lq-b:#ff883e;--lq-glow:#b9f4d2;
  --lq-bg1:#0a3320;--lq-bg2:#04170e;--lq-dim:#d1fae5;--lq-tekst:#ecfdf5;
  --lq-gloed-a:rgba(22,155,98,0.6);--lq-gloed-b:rgba(255,136,62,0.52);
  --lq-gloed-c:rgba(185,244,210,0.34);--lq-kaart:rgba(22,155,98,0.2);
  --lq-kaart2:rgba(255,136,62,0.14);--lq-tafel-a:rgba(22,155,98,0.72);
  --lq-tafel-b:rgba(255,136,62,0.62)}
 html body[data-liquid-thema="ua"]{--lq-a:#ffd700;--lq-b:#0057b7;--lq-glow:#fff0a3;
  --lq-bg1:#0a2c52;--lq-bg2:#041426;--lq-dim:#fef3c7;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(255,215,0,0.6);--lq-gloed-b:rgba(0,87,183,0.52);
  --lq-gloed-c:rgba(255,240,163,0.34);--lq-kaart:rgba(255,215,0,0.2);
  --lq-kaart2:rgba(0,87,183,0.14);--lq-tafel-a:rgba(255,215,0,0.72);
  --lq-tafel-b:rgba(0,87,183,0.62)}
 html body[data-liquid-thema="kerst"]{--lq-a:#16804a;--lq-b:#b52335;--lq-glow:#ffe08a;
  --lq-bg1:#163627;--lq-bg2:#08150f;--lq-dim:#d9fbe5;--lq-tekst:#fffaf0;
  --lq-gloed-a:rgba(22,128,74,.58);--lq-gloed-b:rgba(181,35,53,.5);
  --lq-gloed-c:rgba(255,224,138,.32);--lq-kaart:rgba(22,128,74,.2);
  --lq-kaart2:rgba(181,35,53,.14);--lq-tafel-a:rgba(22,128,74,.68);
  --lq-tafel-b:rgba(181,35,53,.58)}
 html body[data-liquid-thema="sinterklaas"]{--lq-a:#bf1e2e;--lq-b:#d9a628;--lq-glow:#ffe9a8;
  --lq-bg1:#3b1020;--lq-bg2:#13070d;--lq-dim:#ffe8c7;--lq-tekst:#fff9ef;
  --lq-gloed-a:rgba(191,30,46,.58);--lq-gloed-b:rgba(217,166,40,.44);
  --lq-gloed-c:rgba(255,233,168,.32);--lq-kaart:rgba(191,30,46,.2);
  --lq-kaart2:rgba(217,166,40,.12);--lq-tafel-a:rgba(191,30,46,.7);
  --lq-tafel-b:rgba(217,166,40,.54)}
 html body[data-liquid-thema="pasen"]{--lq-a:#ad83d4;--lq-b:#e9839c;--lq-glow:#fff0ad;
  --lq-bg1:#322143;--lq-bg2:#160d1e;--lq-dim:#f5e6ff;--lq-tekst:#fffaff;
  --lq-gloed-a:rgba(173,131,212,.52);--lq-gloed-b:rgba(233,131,156,.42);
  --lq-gloed-c:rgba(255,240,173,.3);--lq-kaart:rgba(173,131,212,.18);
  --lq-kaart2:rgba(233,131,156,.12);--lq-tafel-a:rgba(173,131,212,.66);
  --lq-tafel-b:rgba(233,131,156,.54)}
 html body[data-liquid-thema="koningsdag"]{--lq-a:#ff7a00;--lq-b:#21468b;--lq-glow:#ffd166;
  --lq-bg1:#1c2b57;--lq-bg2:#0b1330;--lq-dim:#ffe2b3;--lq-tekst:#fffaf2;
  --lq-gloed-a:rgba(255,122,0,.58);--lq-gloed-b:rgba(33,70,139,.5);
  --lq-gloed-c:rgba(255,209,102,.32);--lq-kaart:rgba(255,122,0,.2);
  --lq-kaart2:rgba(33,70,139,.14);--lq-tafel-a:rgba(255,122,0,.7);
  --lq-tafel-b:rgba(33,70,139,.58)}
 html body[data-liquid-thema="oudennieuw"]{--lq-a:#8b5cf6;--lq-b:#0ea5e9;--lq-glow:#fde68a;
  --lq-bg1:#171337;--lq-bg2:#07091b;--lq-dim:#e9ddff;--lq-tekst:#fbfaff;
  --lq-gloed-a:rgba(139,92,246,.56);--lq-gloed-b:rgba(14,165,233,.48);
  --lq-gloed-c:rgba(253,230,138,.3);--lq-kaart:rgba(139,92,246,.2);
  --lq-kaart2:rgba(14,165,233,.13);--lq-tafel-a:rgba(139,92,246,.68);
  --lq-tafel-b:rgba(14,165,233,.58)}
 html body{background:
  radial-gradient(ellipse 95% 58% at 50% -8%,var(--lq-gloed-a),transparent 66%),
  radial-gradient(ellipse 75% 48% at 112% 106%,var(--lq-gloed-b),transparent 62%),
  radial-gradient(ellipse 65% 42% at -12% 82%,var(--lq-gloed-c),transparent 62%),
  radial-gradient(ellipse 55% 36% at 88% 30%,var(--lq-gloed-c),transparent 64%),
  linear-gradient(180deg,var(--lq-bg1),var(--lq-bg2))!important;
  color:var(--lq-tekst)!important}

 /* ---------- Liquid glass: kaarten, balken, tegels ---------- */
 html body .card,html body .brand,html body #codeBar,html body .tabs,
 html body #reactBar,html body #selCtaBalk{
  background:linear-gradient(150deg,rgba(255,255,255,.2),var(--lq-kaart) 42%,var(--lq-kaart2) 78%,rgba(255,255,255,.07))!important;
  border:1px solid rgba(255,255,255,.34)!important;border-radius:24px!important;
  backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.1),
   inset 1px 0 0 rgba(255,255,255,.16),0 18px 40px rgba(0,0,0,.42)!important}
 html body .player,html body .game-tile,html body .game-stage,
 html body .question-card,html body .ux-preview,html body .vb-strip{
  background:linear-gradient(150deg,rgba(255,255,255,.16),var(--lq-kaart2) 60%,rgba(255,255,255,.05))!important;
  border:1px solid rgba(255,255,255,.26)!important;border-radius:18px!important;
  backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 10px 24px rgba(0,0,0,.34)!important}
 html body input,html body select{
  background:rgba(0,0,0,.32)!important;color:var(--lq-tekst)!important;
  border:1px solid rgba(255,255,255,.3)!important;border-radius:16px!important;
  box-shadow:inset 0 2px 8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.18)!important}
 html body .hint,html body .note,html body .muted{color:var(--lq-dim)!important}
 html body .eyebrow{color:var(--lq-glow)!important}
 /* Primaire knoppen: thema-gradient met glans */
 /* Let op: alle :not() op één regel. Een regeleinde ertussen is
    een descendant-combinator: dan krijgt alles IN een knop
    (zoals de thema-previewbalken) de actieve themagradient. */
 html body button:not(.avatar-choice):not(.choice):not(.geo-choice):not(.tab):not(.ux-chip):not(.ux-swatch):not(.secondary):not(.ghost):not(.lq-thema){
  background:linear-gradient(160deg,var(--lq-glow),var(--lq-a) 45%,var(--lq-b))!important;
  color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.35);
  border:1px solid rgba(255,255,255,.45)!important;border-radius:18px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -8px 16px rgba(0,0,0,.18),
   0 12px 28px rgba(0,0,0,.4)!important}
 html body button.secondary,html body button.ghost,
 html body .es-segment button,html body button.ux-chip,html body button.tab,
 html body #reactBar button{
  background:linear-gradient(150deg,rgba(255,255,255,.15),rgba(255,255,255,.05))!important;
  color:var(--lq-tekst)!important;border:1px solid rgba(255,255,255,.25)!important;
  border-radius:16px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 8px 20px rgba(0,0,0,.3)!important}
 html body .es-segment button.es-aan,html body button.tab.active{
  background:linear-gradient(160deg,var(--lq-glow),var(--lq-a) 50%,var(--lq-b))!important;
  color:#fff!important;border-color:rgba(255,255,255,.6)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 0 2px rgba(255,255,255,.85),
   0 12px 28px rgba(0,0,0,.45)!important}
 html body button.tab.active::after{content:none!important;display:none!important}
 html body .brand-mark{background:linear-gradient(150deg,#fff,var(--lq-glow))!important}
 html body #roomInvite .roomcode,html body #cbCode{color:var(--lq-glow)!important}
 html body .score{color:var(--lq-glow)!important}
 html body .sel-gekozen-tekst{background:linear-gradient(150deg,#fff,rgba(255,255,255,.82))!important}

 /* ---------- Startscherm: geen vink, karakters groter ---------- */
 html body button.avatar-choice{
  background:linear-gradient(150deg,rgba(255,255,255,.15),var(--lq-kaart2))!important}
 html body button.avatar-choice.selected{
  background:linear-gradient(150deg,var(--lq-gloed-a),rgba(255,255,255,.14))!important}
 html body #setup button.avatar-choice.selected::after{content:none!important;display:none!important}
 html body #setup button.avatar-choice{min-height:78px;padding:7px 2px;border-radius:18px!important;
  background:linear-gradient(150deg,rgba(255,255,255,.12),rgba(255,255,255,.04))!important;
  border:1px solid rgba(255,255,255,.2)!important}
 html body #setup .avatar-choice .portrait{width:clamp(42px,11.5vw,56px);height:clamp(42px,11.5vw,56px)}
 html body #setup button.avatar-choice span{font-size:11px!important;color:var(--lq-tekst)!important}
 html body #setup button.avatar-choice.selected{
  background:linear-gradient(150deg,var(--lq-gloed-a),rgba(255,255,255,.14))!important;
  box-shadow:0 0 0 3px #fff,0 0 0 6px var(--lq-a),0 14px 30px rgba(0,0,0,.5)!important}
 @media (max-height:700px){
  html body #setup button.avatar-choice{min-height:64px}
  html body #setup .avatar-choice .portrait{width:38px;height:38px}
 }
 @media (max-height:600px){
  html body #setup button.avatar-choice{min-height:52px}
  html body #setup .avatar-choice .portrait{width:30px;height:30px}
 }
 /* Uiterlijk-karakterraster: NIET de startscherm-maten. De globale
    .avatar-grid{height:100%} + grid-template-rows:repeat(4,1fr)
    (één-scherm start) en tegels van 96px (selectie-laag) lieten de
    onderste rij (Drakentemmer t/m Zeemeermin) onder de kaart uit-
    steken; de kaartborder sneed door tegels/labels, ook na scrollen.
    Hier: natuurlijke hoogte, rijen op inhoud, kaart omsluit alles. */
 html body #panel-look #uxAvatars{height:auto!important;flex:none!important;
  min-height:0!important;overflow:visible!important;
  grid-template-rows:none!important;align-content:start!important}
 html body #panel-look #uxAvatars button.avatar-choice{
  min-height:78px;height:auto!important;padding:7px 2px;border-radius:18px!important}
 html body #panel-look #uxAvatars .avatar-choice .portrait{
  width:44px;height:44px}
 html body #panel-look #uxAvatars button.avatar-choice span{
  font-size:11px!important;color:var(--lq-tekst)!important}
 html body #panel-look .card,html body #panel-look .setting-section{
  overflow:visible!important}

 /* ---------- Lobby mag scrollen, balken altijd bereikbaar ---------- */
 html body[data-inroom]:not([data-ingame]) #lobby{
  overflow-y:auto!important;overscroll-behavior:contain;
  -webkit-overflow-scrolling:touch;scrollbar-width:none;
  /* Content scrollt onder de vaste balken door en blijft aan het
     einde volledig bereikbaar: balkhoogte + marge als padding. */
  padding-bottom:calc(var(--lq-balken-hoogte,124px) + 16px);
  scroll-padding-top:10px;scroll-padding-bottom:calc(var(--lq-balken-hoogte,124px) + 16px)}
 html body[data-inroom]:not([data-ingame]) #lobby .panel,
 html body[data-inroom]:not([data-ingame]) #lobby .card{scroll-margin-top:10px}
 html body[data-inroom]:not([data-ingame]) #lobby::-webkit-scrollbar{display:none}
 html body[data-inroom]:not([data-ingame]) .panel{flex:none;overflow:visible}
 html body[data-inroom]:not([data-ingame]) .panel.active{display:flex;flex-direction:column;gap:8px}
 html body[data-inroom]:not([data-ingame]) #panel-home .card,
 html body[data-inroom]:not([data-ingame]) #panel-games .card,
 html body[data-inroom]:not([data-ingame]) #panel-admin .card,
 html body[data-inroom]:not([data-ingame]) #panel-look .card{
  flex:none;min-height:0;overflow:visible}
 html body[data-inroom]:not([data-ingame]) .es-pane{flex:none;min-height:0;overflow:visible}
 html body[data-inroom]:not([data-ingame]) .es-pane>.setting-section,
 html body[data-inroom]:not([data-ingame]) #panel-look .es-pane .setting-section{
  flex:none;min-height:0;overflow:visible}
 html body[data-inroom]:not([data-ingame]) #players,
 html body[data-inroom]:not([data-ingame]) #scores,
 html body[data-inroom]:not([data-ingame]) #lbList,
 html body[data-inroom]:not([data-ingame]) #ftEigenLijst,
 html body[data-inroom]:not([data-ingame]) #uxAvatars,
 html body[data-inroom]:not([data-ingame]) #teamGrid{
  flex:none;min-height:0;overflow:visible!important;max-height:none!important}
 html body[data-inroom]:not([data-ingame]) #scores,
 html body[data-inroom]:not([data-ingame]) #lbList{grid-template-columns:minmax(0,1fr)}
 html body[data-inroom]:not([data-ingame]) #esSpelRaster{
  flex:none;min-height:0;overflow:visible;grid-template-rows:none!important}
 html body[data-inroom]:not([data-ingame]) .game-tile{min-height:76px!important}
 html body[data-inroom]:not([data-ingame]) .player-name{
  white-space:normal!important;overflow:visible!important;text-overflow:clip!important;
  overflow-wrap:anywhere}
 /* Reactie- en tabbalk: echt fixed onderaan BINNEN de gemeten
    app-hoogte. top = --app-top + --app-hoogte - balkoffset, dus
    ook als Opera-balken bewegen blijven ze volledig zichtbaar en
    tikbaar, bovenaan de lobby en in de spellenbibliotheek.
    (In de scroll-flex scrollden ze mee weg: dat was de bug.)
    Hoogtes vast: tabbalk 58 + 6 marge, reactiebalk 54 + 6 gap. */
 html body{--lq-balken-hoogte:124px}
 html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
  position:fixed!important;left:10px;right:10px;max-width:620px;margin:0 auto;
  z-index:55;box-sizing:border-box}
 html body[data-inroom] .tabs{height:58px;padding:4px;gap:6px;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 64px)}
 html body[data-inroom] button.tab{min-height:0!important;height:100%}
 html body[data-inroom] #reactBar{height:54px;padding:3px;gap:6px;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 124px)}
 html body[data-inroom] #reactBar button{min-height:0!important;height:100%}
 /* Reactiebalk volgt ALTIJD het actieve thema, op elk scherm.
    Hij bleef donkerbruin op Uiterlijk (oude bruine knopstijl uit
    de selectie-laag + zwakke kaarttint): nu expliciete thema-
    gradient op balk én knoppen, dus oranje bij oranje en mee
    omkleurend bij elk thema, ook na terugwisselen. */
 html body #reactBar{
  background:linear-gradient(150deg,var(--lq-gloed-a),var(--lq-kaart) 55%,var(--lq-gloed-b))!important;
  border:1px solid rgba(255,255,255,.4)!important}
 html body #reactBar button{
  background:linear-gradient(150deg,rgba(255,255,255,.34),rgba(255,255,255,.12))!important;
  border:1px solid rgba(255,255,255,.42)!important;color:#fff!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 6px 16px rgba(0,0,0,.32)!important}
 /* In een spel: tabbalk weg, reactiebalk alleen onderaan vast;
    het spelscherm houdt er ruimte voor vrij (één scherm). */
 html body[data-ingame] .tabs{display:none!important}
 html body[data-ingame] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 60px)}
 html body[data-ingame] #lobby{padding-bottom:66px}
 /* Buiten een kamer bestaan de balken niet op het startscherm */
 html body:not([data-inroom]) .tabs{display:none!important}
 /* Code/Deel/Verlaten-rij staat buiten het scrollgebied, vast
    onder de codebalk in de shell: scrollen kan er nooit onder
    schuiven of koppen afsnijden. */
 html body #codeBar{order:0}
 html body #lqLobbyKop{flex:none;order:1;padding:7px 10px;text-align:left}
 html body #lobby,html body #setup{order:2}
 html body #lqLobbyKop .topbar{display:none}
 html body #lqLobbyKop .eyebrow{display:none}
 html body #lqLobbyKop .status{justify-content:flex-start;margin:1px 0 0;font-size:11px}
 html body:not([data-inroom]) #lqLobbyKop{display:none!important}
 html body[data-ingame] #lqLobbyKop{display:none!important}
 /* Terug naar start: huis-knop links in de codebalk, altijd
    bereikbaar (lobby én spel), ruim tikdoel. */
 html body #lqStartKnop{flex:none;width:48px;min-width:48px;height:44px;
  min-height:44px;padding:0;font-size:21px;line-height:1}
 /* Bevestiging bij kamer verlaten: overlay binnen gemeten hoogte */
 #lqStartOverlay{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:var(--app-hoogte,100svh);z-index:80;display:none;
  align-items:center;justify-content:center;padding:18px;
  background:rgba(8,4,1,.66);backdrop-filter:blur(8px);
  -webkit-backdrop-filter:blur(8px)}
 #lqStartOverlay.lq-open{display:flex}
 #lqStartKaart{max-width:380px;width:100%;padding:20px!important;text-align:center}
 #lqStartKaart h2{margin:0 0 8px;font-size:20px}
 #lqStartKaart .actions{display:grid;grid-template-columns:1fr;gap:9px;margin-top:14px}
 #lqStartKaart button{min-height:54px;font-size:16px}
 /* Startscherm-CTA's: iets meer lucht boven de onderrand,
    nog steeds fixed binnen de gemeten hoogte. */
 html body #selCtaBalk{bottom:auto;top:calc(var(--app-top,0px) + var(--app-hoogte,100dvh) - 92px)}
 html body #setup{padding-bottom:90px}
 @media (max-height:640px){html body #setup{padding-bottom:84px}}

 /* ---------- De tafel: samen aan één tafel ---------- */
 #lqTafelKaart{padding:12px!important}
 /* Laadstatus: geen leeg tafelblad als tussenstand, maar een
    rustige "Verbinden…"-melding tot de eerste kamerstate er is. */
 #lqTafelKaart.lq-laden #lqTafel{opacity:.55}
 #lqTafelKaart.lq-laden #lqTafelBlad{animation:lqPuls 1.2s ease-in-out infinite alternate}
 @keyframes lqPuls{from{filter:brightness(.85)}to{filter:brightness(1.12)}}
 @media (prefers-reduced-motion:reduce){
  #lqTafelKaart.lq-laden #lqTafelBlad{animation:none}}
 #lqTafelKaart h2{font-size:17px;margin:0 0 2px}
 #lqTafel{position:relative;height:376px;margin:30px 4px 30px;overflow:hidden}
 /* Blad kleiner dan de stoelenkring: labels vallen erbuiten.
    Glasachtig: transparante thema-gradient + blur + glans,
    geen vlak dekkend oranje meer. */
 #lqTafelBlad{position:absolute;left:22%;right:22%;top:24%;bottom:24%;
  border-radius:50%;
  background:radial-gradient(ellipse at 50% 34%,rgba(255,255,255,.42),rgba(255,255,255,.1) 52%,rgba(0,0,0,.22)),
   linear-gradient(160deg,var(--lq-tafel-a),var(--lq-tafel-b));
  border:2px solid rgba(255,255,255,.55);
  backdrop-filter:blur(10px) saturate(170%);-webkit-backdrop-filter:blur(10px) saturate(170%);
  box-shadow:inset 0 3px 0 rgba(255,255,255,.6),inset 0 -18px 34px rgba(0,0,0,.38),
   0 24px 44px rgba(0,0,0,.5)}
 #lqTafelMidden{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  text-align:center;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.5);width:56%}
 #lqTafelMidden .lq-code{font-size:30px;font-weight:900;letter-spacing:7px}
 #lqTafelMidden .lq-sub{font-size:12px;font-weight:700;opacity:.95}
 #lqTafelDeel{margin-top:7px;min-height:46px;padding:7px 14px;font-size:14px}
 .lq-stoel{position:absolute;transform:translate(-50%,-50%);width:min(88px,25%);
  text-align:center;z-index:2;display:flex;flex-direction:column;
  align-items:center;gap:3px}
 /* Bovenste stoelen: label BOVEN het portret, dus buiten het blad
    in plaats van eroverheen richting tafelmitten. */
 .lq-stoel.lq-boven{flex-direction:column-reverse}
 /* Zijstoelen schuiven iets naar binnen zodat labels niet
    tegen/over de kaartrand vallen */
 .lq-stoel.lq-rechts{transform:translate(-68%,-50%)}
 .lq-stoel.lq-links{transform:translate(-32%,-50%)}
 .lq-label{max-width:100%;padding:3px 7px;border-radius:12px;
  background:rgba(10,6,2,.62);border:1px solid rgba(255,255,255,.28);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  box-shadow:0 6px 16px rgba(0,0,0,.4)}
 .lq-stoel .lq-portret{position:relative;width:56px;height:56px;margin:0 auto;
  border-radius:50%;padding:3px;
  background:linear-gradient(150deg,rgba(255,255,255,.5),rgba(255,255,255,.12));
  border:2px solid rgba(255,255,255,.65);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 10px 22px rgba(0,0,0,.45)}
 .lq-stoel .lq-portret svg{width:100%;height:100%;display:block;border-radius:50%}
 .lq-stoel.lq-ik .lq-portret{border-color:#fff;
  box-shadow:0 0 0 3px var(--lq-a),0 0 22px var(--lq-glow),0 10px 22px rgba(0,0,0,.45)}
 .lq-stoel.lq-offline{opacity:.45;filter:grayscale(.7)}
 .lq-kroon{position:absolute;top:-17px;left:50%;transform:translateX(-50%);
  font-size:19px;text-shadow:0 2px 6px rgba(0,0,0,.6)}
 .lq-dot{position:absolute;right:-1px;bottom:1px;width:15px;height:15px;border-radius:50%;
  background:#4ade80;border:3px solid rgba(0,0,0,.55)}
 .lq-stoel.lq-offline .lq-dot{background:#9ca3af}
 .lq-naam{font-size:12px;font-weight:850;line-height:1.15;color:#fff;
  text-shadow:0 1px 5px rgba(0,0,0,.7);overflow-wrap:anywhere;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 .lq-punten{font-size:11px;font-weight:750;line-height:1.25;color:var(--lq-glow)}
 .lq-punten .lq-score{white-space:nowrap}
 /* Veel spelers (tot 12): portretten en labels compacter zodat
    niets overlapt, ook niet met lange namen. */
 #lqTafel.lq-veel .lq-stoel{width:76px}
 #lqTafel.lq-veel .lq-portret{width:44px;height:44px}
 #lqTafel.lq-veel .lq-label{max-width:80px;padding:2px 5px}
 #lqTafel.lq-veel .lq-naam{font-size:11px}
 #lqTafel.lq-veel .lq-punten{font-size:10px}
 .lq-stoel.lq-vrij .lq-portret{background:rgba(255,255,255,.06);
  border:2px dashed rgba(255,255,255,.45);box-shadow:none;
  display:grid;place-items:center;font-size:24px;color:rgba(255,255,255,.75)}
 .lq-stoel.lq-vrij .lq-naam{color:var(--lq-dim);font-weight:700}

 /* ---------- Thema-keuze met preview ---------- */
 #uxThemas{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}
 #uxThemas .lq-mode-kop{grid-column:1/-1;margin:4px 1px 0;color:var(--lq-glow);
  font-size:11px;font-weight:900;letter-spacing:.8px;text-transform:uppercase}
 #uxThemas .lq-mode-grid{grid-column:1/-1;display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
 #uxThemas button.lq-mode{min-height:42px;padding:6px 3px;border-radius:12px!important;
  font-size:11px;font-weight:850;line-height:1.1;color:#fff!important;
  background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.16)!important;
  box-shadow:none!important;text-shadow:none}
 #uxThemas button.lq-mode[aria-pressed="true"]{background:linear-gradient(135deg,var(--lq-a),var(--lq-b))!important;
  border-color:#fff!important;box-shadow:0 0 0 2px rgba(255,255,255,.38)!important}
 #uxThemas .lq-mode-note{grid-column:1/-1;margin:-2px 2px 3px;
  color:var(--lq-dim);font-size:10px;line-height:1.3}
 #uxThemas .lq-thema-filters{grid-column:1/-1;display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:2px 0 3px}
 #uxThemas button.lq-filter{min-height:40px;padding:7px 5px;border-radius:12px!important;
  font-size:12px;font-weight:850;line-height:1.05;color:#fff!important;background:rgba(255,255,255,.07)!important;
  border:1px solid rgba(255,255,255,.15)!important;box-shadow:none!important;text-shadow:none}
 #uxThemas button.lq-filter[aria-pressed="true"]{background:rgba(255,255,255,.18)!important;
  border-color:rgba(255,255,255,.68)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.24)!important}
 #uxThemas button.lq-filter:focus-visible,html body button.lq-thema:focus-visible{
  outline:3px solid #fff!important;outline-offset:3px}
 .lq-thema-groep{grid-column:1/-1;font-weight:900;font-size:11px;letter-spacing:.8px;
  text-transform:uppercase;color:var(--lq-glow);margin:7px 1px 0}
 /* Elke previewkaart draagt haar EIGEN themakleuren in
    --lq-eigen-a/b (inline per kaart gezet): kaart én preview-
    balken blijven dus altijd de eigen kleur tonen, ongeacht
    welk thema actief is. */
 html body button.lq-thema{min-height:78px!important;padding:9px!important;text-align:left;
  border-radius:16px!important;position:relative;overflow:hidden;
  background:linear-gradient(150deg,var(--lq-eigen-a),var(--lq-eigen-b))!important;
  border:2px solid rgba(255,255,255,.35)!important;color:#fff!important;
  text-shadow:0 1px 4px rgba(0,0,0,.55);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 8px 18px rgba(0,0,0,.32)!important}
 html body button.lq-thema .lq-thema-naam{display:block;padding-right:24px;
  font-size:13px;font-weight:900;line-height:1.15}
 html body button.lq-thema .lq-thema-hint{display:block;margin-top:3px;
  font-size:10px;font-weight:700;line-height:1.15;opacity:.86}
 html body button.lq-thema .lq-vlag{display:flex;width:56px;height:34px;margin:0 0 6px;
  border:1px solid rgba(255,255,255,.8);border-radius:4px;overflow:hidden;position:relative;
  box-shadow:0 2px 8px rgba(0,0,0,.3);background:#fff}
 html body button.lq-thema .lq-vlag i{display:block;flex:1;min-width:0;min-height:0}
 html body button.lq-thema .lq-vlag[data-richting="vert"]{flex-direction:row}
 html body button.lq-thema .lq-vlag:not([data-richting="vert"]){flex-direction:column}
 html body button.lq-thema .lq-vlag[data-vlag="eng"]::before,
 html body button.lq-thema .lq-vlag[data-vlag="se"]::before,
 html body button.lq-thema .lq-vlag[data-vlag="gr"]::before{content:"";position:absolute;z-index:2}
 html body button.lq-thema .lq-vlag[data-vlag="eng"]::before{left:40%;top:0;width:20%;height:100%;background:#ce1124}
 html body button.lq-thema .lq-vlag[data-vlag="eng"]::after{content:"";position:absolute;z-index:3;left:0;top:39%;width:100%;height:22%;background:#ce1124}
 html body button.lq-thema .lq-vlag[data-vlag="se"]::before{left:30%;top:0;width:12%;height:100%;background:#fecc02}
 html body button.lq-thema .lq-vlag[data-vlag="se"]::after{content:"";position:absolute;z-index:3;left:0;top:42%;width:100%;height:16%;background:#fecc02}
 html body button.lq-thema .lq-vlag[data-vlag="gr"]::before{left:0;top:0;width:36%;height:56%;
  background:linear-gradient(transparent 40%,#fff 40% 60%,transparent 60%),linear-gradient(90deg,transparent 40%,#fff 40% 60%,transparent 60%),#0d5eaf}
 html body button.lq-thema .lq-vlag[data-vlag="il"]::before{content:"✡";position:absolute;z-index:3;left:50%;top:50%;transform:translate(-50%,-50%);
  color:#0038b8;font-size:13px;font-weight:900;text-shadow:0 0 1px #fff}
 html body button.lq-thema .lq-vlag[data-vlag="il"] i{background:linear-gradient(to bottom,#fff 0 24%,#0038b8 24% 32%,#fff 32% 68%,#0038b8 68% 76%,#fff 76%)!important}
 html body button.lq-thema .lq-vlag[data-vlag="jp"]::before{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:16px;height:16px;border-radius:50%;background:#bc002d}
 html body button.lq-thema .lq-vlag[data-vlag="br"]::before{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:27px;height:22px;background:#ffdf00;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
 html body button.lq-thema .lq-vlag[data-vlag="br"]::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:11px;height:11px;border-radius:50%;background:#002776;border:1px solid rgba(255,255,255,.75)}
 html body button.lq-thema .lq-vlag[data-vlag="us"] i{flex:none;width:100%;height:calc(100% / 6);
  border-bottom:1px solid rgba(255,255,255,.55)}
 html body button.lq-thema .lq-vlag[data-vlag="us"]::before{content:"✦ ✦";position:absolute;z-index:3;left:0;top:0;width:42%;height:55%;
  display:grid;place-items:center;color:#fff;font-size:7px;letter-spacing:-2px;background:#22408b}
 html body button.lq-thema[data-lq-thema="es"] .lq-vlag i:nth-child(2){flex:2}
 html body button.lq-thema[data-lq-groep="land"] .lq-mini{display:none}
 html body button.lq-thema .lq-mini{display:flex;gap:4px;margin-top:6px}
 html body button.lq-thema .lq-mini i{display:block;height:9px;flex:1;border-radius:6px;
  border:1px solid rgba(255,255,255,.55)}
 html body button.lq-thema .lq-mini i.lq-mini-kaart{
  background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(255,255,255,.18))!important}
 html body button.lq-thema .lq-mini i.lq-mini-knop{flex:1.6;
  background:linear-gradient(90deg,var(--lq-eigen-a),var(--lq-eigen-b))!important}
 html body button.lq-thema .lq-mini i.lq-mini-accent{background:var(--lq-eigen-b)!important}
 html body button.lq-thema.gekozen{
  background:linear-gradient(150deg,var(--lq-eigen-a),var(--lq-eigen-b))!important;border-color:#fff!important;
  box-shadow:0 0 0 3px #fff,0 0 0 6px rgba(0,0,0,.65),0 16px 32px rgba(0,0,0,.5)!important}
 html body button.lq-thema.gekozen::after{content:"✓";position:absolute;top:7px;right:9px;
  width:25px;height:25px;display:grid;place-items:center;border-radius:50%;
  background:#fff;color:#10121b;font-size:15px;font-weight:900}
 html body[data-lq-mode="wissel"]{background:
  radial-gradient(ellipse 85% 70% at 15% 15%,rgba(255,190,40,.72),transparent 65%),
  radial-gradient(ellipse 85% 70% at 85% 80%,rgba(233,55,126,.66),transparent 65%),
  linear-gradient(135deg,#102b71,#7428a2,#b42462,#ef7a19,#102b71)!important;
  background-size:100% 100%,100% 100%,360% 360%!important;animation:lqWissel 18s ease-in-out infinite}
 html body[data-lq-mode="party"]{background:
  radial-gradient(ellipse at 12% 18%,rgba(255,213,79,.62),transparent 36%),
  radial-gradient(ellipse at 88% 22%,rgba(255,63,129,.54),transparent 38%),
  radial-gradient(ellipse at 52% 96%,rgba(35,210,190,.48),transparent 42%),
  linear-gradient(135deg,#47217e,#183b79,#8c2469,#47217e)!important;
  background-size:160% 160%,160% 160%,160% 160%,320% 320%!important;
  animation:lqParty 14s ease-in-out infinite}
 html body[data-lq-mode="disco"]{background:
  radial-gradient(ellipse at 18% 24%,rgba(30,239,255,.54),transparent 32%),
  radial-gradient(ellipse at 82% 28%,rgba(255,33,160,.52),transparent 34%),
  radial-gradient(ellipse at 55% 92%,rgba(250,218,58,.42),transparent 38%),
  linear-gradient(130deg,#130d38,#30105e,#101f68,#58105b,#130d38)!important;
  background-size:180% 180%,180% 180%,180% 180%,340% 340%!important;
  animation:lqDisco 9s linear infinite}
 @keyframes lqWissel{0%,100%{background-position:0 0,100% 100%,0% 50%}50%{background-position:100% 100%,0 0,100% 50%}}
 @keyframes lqParty{0%,100%{background-position:0 0,100% 0,50% 100%,0% 50%}50%{background-position:100% 100%,0 100%,100% 0,100% 50%}}
 @keyframes lqDisco{0%{background-position:0 0,100% 0,50% 100%,0% 50%}50%{background-position:100% 100%,0 100%,100% 0,100% 50%}100%{background-position:0 0,100% 0,50% 100%,0% 50%}}
 html body[data-effects="off"][data-lq-mode]{animation:none!important}
 @media (prefers-reduced-motion:reduce){
  html body .card,html body .tabs,html body #reactBar{backdrop-filter:none;-webkit-backdrop-filter:none}
  html body[data-lq-mode]{animation:none!important}
  html body button.lq-thema.gekozen{
  background:linear-gradient(150deg,var(--lq-eigen-a),var(--lq-eigen-b))!important;transform:none}}
 body[data-effects="off"] .card,body[data-effects="off"] .tabs,
 body[data-effects="off"] #reactBar{backdrop-filter:none;-webkit-backdrop-filter:none}

 /* ---------- Herstelronde s: screenshot-bugs Frank+Michelle ---------- */
 /* Spelerskaarten: naam nooit verticaal/afgekapt, meta+score binnen kaart */
 html body #players,html body #scores{grid-template-columns:minmax(0,1fr)!important}
 html body .player{flex-wrap:wrap;overflow:hidden;min-width:0}
 html body .player-name{flex:1 1 90px;min-width:90px;white-space:normal!important;
  overflow-wrap:break-word!important;word-break:normal!important}
 html body .player-meta{flex:0 1 auto;white-space:normal!important;text-align:right}
 html body .player .score{flex:none;white-space:nowrap}
 /* Codebalk: top-2 namen kapt af ("Fr…") -> weg, code+knoppen ruim */
 html body #cbTop{display:none!important}
 html body #codeBar{justify-content:flex-start}
 html body #cbCode{flex:1;text-align:left;font-size:15px}
 /* Tabbalk: 4 gelijke tabs, Leader altijd zichtbaar */
 html body .tabs{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))}
 html body button.tab{font-size:12.5px;padding:6px 2px;white-space:nowrap}
 html body #adminTab{display:block!important}
 html body:not([data-host]) #panel-admin .card{position:relative}
 /* Tekenspel: hulpmiddelen volledig boven reactiebalk, canvas krimpt mee */
 html body[data-ingame] #gameContent{padding-bottom:8px}
 html body #drawCanvas{max-height:34dvh}
 html body .es-tekenrij,html body #gameContent .setting-row{flex:none}
 html body[data-ingame] .live-score{font-size:12px;padding:4px 10px}
 html body .es-spelkop .eyebrow{white-space:normal!important;text-overflow:clip!important}
 /* Bibliotheek: rijke spelkaarten met vaste illustratie, scrollen mag */
 html body #esSpelRaster{grid-template-columns:repeat(2,minmax(0,1fr))!important;
  grid-template-rows:none!important;gap:10px;align-content:start}
 html body .game-tile.lq-spelkaart{flex-direction:column;align-items:stretch;
  padding:0!important;overflow:hidden;min-height:0!important;text-align:left}
 .lq-spelbeeld{display:block;width:100%;height:104px}
 .lq-spelbeeld svg{width:100%;height:100%;display:block}
 .lq-speltekst{padding:9px 11px 11px;display:flex;flex-direction:column;gap:3px}
 .lq-speltekst h3{font-size:16px!important;margin:0!important;line-height:1.15}
 .lq-speltekst p{display:block!important;font-size:12.5px!important;line-height:1.35;
  color:var(--lq-dim)!important;margin:0!important;-webkit-line-clamp:none!important}
 .lq-spelmeta{font-size:11px;font-weight:800;letter-spacing:.4px;color:var(--lq-glow)}
 @media (max-width:380px){.lq-spelbeeld{height:88px}}
 `;
 document.head.appendChild(st);
 // Dit staat in een microtask zodat de gedeelde afwerking na alle
 // synchrone schermlagen wordt toegevoegd, maar vóór de eerste paint.
 try{
  const premium=()=>{
   if(document.getElementById("fhPremiumStijl"))return;
   const stijl=document.createElement("style");stijl.id="fhPremiumStijl";
   stijl.textContent=`
   html body{
    --fh-oppervlak-rand:rgba(255,255,255,.2);
    --fh-oppervlak-schaduw:0 16px 38px rgba(0,0,0,.24);
    --fh-radius-kaart:22px;--fh-radius-knop:15px;
    font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif!important;
    text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased}
   html body .card,html body .brand,html body #codeBar,html body .tabs,
   html body #reactBar,html body #selCtaBalk{
    background:linear-gradient(145deg,rgba(255,255,255,.15),var(--lq-kaart) 40%,var(--lq-kaart2) 100%)!important;
    border:1px solid var(--fh-oppervlak-rand)!important;
    border-radius:var(--fh-radius-kaart)!important;
    backdrop-filter:blur(18px) saturate(155%);-webkit-backdrop-filter:blur(18px) saturate(155%);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.32),inset 0 0 0 1px rgba(255,255,255,.025),
     var(--fh-oppervlak-schaduw)!important}
   html body .player,html body .game-stage,html body .question-card,
   html body .ux-preview,html body .vb-strip{
    background:linear-gradient(145deg,rgba(255,255,255,.11),var(--lq-kaart2) 72%,rgba(255,255,255,.035))!important;
    border:1px solid rgba(255,255,255,.17)!important;border-radius:18px!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 8px 22px rgba(0,0,0,.2)!important}
   html body :is(h1,h2,h3){font-family:inherit!important;letter-spacing:-.018em}
   html body .eyebrow{font-size:11px;font-weight:850;letter-spacing:.075em}
   html body .hint,html body .note,html body .muted{line-height:1.48}
   html body button:not(.avatar-choice):not(.choice):not(.geo-choice):not(.tab):not(.ux-chip):not(.ux-swatch):not(.secondary):not(.ghost):not(.lq-thema){
    min-height:48px;border-radius:var(--fh-radius-knop)!important;
    border:1px solid rgba(255,255,255,.3)!important;
    background:linear-gradient(150deg,var(--lq-glow),var(--lq-a) 48%,var(--lq-b))!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 8px 20px rgba(0,0,0,.25)!important;
    transition:transform .16s ease,filter .16s ease,box-shadow .16s ease,border-color .16s ease}
   html body button.secondary,html body button.ghost,html body button.tab,
   html body button.ux-chip,html body .es-segment button,html body #reactBar button{
    border-radius:var(--fh-radius-knop)!important;
    border-color:rgba(255,255,255,.17)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 6px 16px rgba(0,0,0,.18)!important;
    transition:transform .16s ease,background-color .16s ease,border-color .16s ease,box-shadow .16s ease}
   html body button:disabled{filter:saturate(.65);box-shadow:none!important;transform:none!important}
   html body input,html body select,html body textarea{
    border-radius:14px!important;border-color:rgba(255,255,255,.2)!important;
    transition:border-color .16s ease,box-shadow .16s ease,background-color .16s ease}
   html body :is(button,input,select,textarea,[role="button"]):focus-visible{
    outline:2px solid #fff!important;outline-offset:3px;
    box-shadow:0 0 0 5px color-mix(in srgb,var(--lq-a) 78%,transparent)!important}
   @media (hover:hover){
    html body button:not(:disabled):hover{filter:brightness(1.045)}
    html body button:not(:disabled):not(.tab):not(.lq-thema):hover{transform:translateY(-1px)}
    html body .game-tile:hover{border-color:rgba(255,255,255,.34)!important}}
   html body button:not(:disabled):active{transform:translateY(1px) scale(.99)!important}
   html body[data-effects="off"] button,html body[data-effects="off"] .panel.active,
   html body[data-effects="off"] .podium-step{transition:none!important;animation:none!important}
   @media (prefers-reduced-motion:reduce){
    html body button,html body .panel.active,html body .podium-step{transition:none!important;animation:none!important}
    html body[data-lq-mode="wissel"],html body[data-lq-mode="party"],html body[data-lq-mode="disco"]{animation:none!important}
    html body .card,html body .brand,html body #codeBar,html body .tabs,
    html body #reactBar,html body #selCtaBalk{backdrop-filter:none;-webkit-backdrop-filter:none}}
   `;
   document.head.appendChild(stijl);
  };
  if(typeof queueMicrotask==="function")queueMicrotask(premium);
  else Promise.resolve().then(premium);
 }catch(e){}

 const qsa=(sel,root)=>{try{return [...(root||document).querySelectorAll(sel)]}catch(e){return[]}};
 const el=(tag,cls,tekst)=>{const n=document.createElement(tag);if(cls)n.className=cls;
  if(tekst!=null)n.textContent=tekst;return n};

 // ---------- Thema toepassen + keuze in Uiterlijk ----------
 function pasThemaToe(){
  document.body.dataset.liquidThema=thema;
  const t=THEMAS.find(x=>x.id===thema);
  if(t){
   document.body.style.setProperty?.("--ux-b1",t.a);
   document.body.style.setProperty?.("--ux-b2",t.b);
  }
  qsa("[data-lq-thema]").forEach(b=>{
   const aan=b.dataset.lqThema===thema;
   b.classList.toggle("gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
  });
  const regel=$("selGekozenThema");
  if(regel&&t)regel.textContent="Gekozen thema: "+t.naam;
 }
 try{
  const doos=$("uxThemas");
  if(doos){
   const kaart=t=>{
    const vlag=t.vlag?`<span class="lq-vlag" data-vlag="${t.vlagType||""}" `+
     `data-richting="${t.vlagRichting||"horiz"}" aria-hidden="true">`+
     t.vlag.map(c=>`<i style="background:${c}"></i>`).join("")+`</span>`:"";
    return `<button type="button" class="lq-thema" data-lq-thema="${t.id}" `+
     `data-lq-groep="${t.groep||"kleur"}" aria-pressed="false" `+
     `style="--lq-eigen-a:${t.a};--lq-eigen-b:${t.b}" `+
     `aria-label="Thema ${t.naam}">${vlag}`+
     `<span class="lq-thema-naam">${t.naam}</span>`+
     `<span class="lq-thema-hint">${t.hint||"Feestelijk"}</span>`+
     `<span class="lq-mini"><i class="lq-mini-kaart"></i>`+
     `<i class="lq-mini-knop"></i><i class="lq-mini-accent"></i></span></button>`;
   };
   const sfeerCount=THEMAS.filter(t=>!t.groep).length;
   const landCount=THEMAS.filter(t=>t.groep==="land").length;
   const feestCount=THEMAS.filter(t=>t.groep==="feestdag").length;
   doos.innerHTML=
    `<div class="lq-mode-kop">Kleurmodus</div>`+
    `<div class="lq-mode-grid" role="group" aria-label="Kleurmodus">`+
    `<button type="button" class="lq-mode" data-lq-modus="vast" aria-pressed="true">Vast</button>`+
    `<button type="button" class="lq-mode" data-lq-modus="wissel" aria-pressed="false">🌈 Wissel</button>`+
    `<button type="button" class="lq-mode" data-lq-modus="party" aria-pressed="false">🎉 Party</button>`+
    `<button type="button" class="lq-mode" data-lq-modus="disco" aria-pressed="false">🪩 Disco</button></div>`+
    `<div class="lq-mode-note">Kleurmodus is alleen zichtbaar op jouw scherm.</div>`+
    `<div class="lq-thema-filters" role="group" aria-label="Filter uiterlijkthema's">`+
    `<button type="button" class="lq-filter" data-lq-filter="alles" aria-pressed="true">Alles (${THEMAS.length})</button>`+
    `<button type="button" class="lq-filter" data-lq-filter="kleur" aria-pressed="false">Sfeer (${sfeerCount})</button>`+
    `<button type="button" class="lq-filter" data-lq-filter="land" aria-pressed="false">Landen (${landCount})</button>`+
    `<button type="button" class="lq-filter" data-lq-filter="feestdag" aria-pressed="false">Feestdagen (${feestCount})</button></div>`+
    `<div class="lq-thema-groep" data-lq-groep-kop="kleur">🎨 Sfeerthema's</div>`+
     THEMAS.filter(t=>!t.groep).map(kaart).join("")+
    `<div class="lq-thema-groep" data-lq-groep-kop="land">🌍 Landthema's</div>`+
     THEMAS.filter(t=>t.groep==="land").map(kaart).join("")+
     `<div class="lq-thema-groep" data-lq-groep-kop="feestdag">🎊 Feestdagen</div>`+
     THEMAS.filter(t=>t.groep==="feestdag").map(kaart).join("");
   let kleurmodus="vast";
   try{kleurmodus=localStorage.getItem("feesthal-uiterlijkmodus")||"vast"}catch(e){}
   const geldigeModi=["vast","wissel","party","disco"];
   if(!geldigeModi.includes(kleurmodus))kleurmodus="vast";
   const zetModus=id=>{
    kleurmodus=geldigeModi.includes(id)?id:"vast";
    document.body.dataset.lqMode=kleurmodus;
    try{localStorage.setItem("feesthal-uiterlijkmodus",kleurmodus)}catch(e){}
    qsa("[data-lq-modus]",doos).forEach(x=>
     x.setAttribute("aria-pressed",x.dataset.lqModus===kleurmodus?"true":"false"));
   };
   qsa("[data-lq-modus]",doos).forEach(b=>b.onclick=()=>zetModus(b.dataset.lqModus));
   zetModus(kleurmodus);
   qsa("[data-lq-filter]",doos).forEach(b=>b.onclick=()=>{
    const filter=b.dataset.lqFilter;
    qsa("[data-lq-filter]",doos).forEach(x=>
     x.setAttribute("aria-pressed",x===b?"true":"false"));
    qsa("[data-lq-thema]",doos).forEach(x=>
     x.hidden=filter!=="alles"&&x.dataset.lqGroep!==filter);
    qsa("[data-lq-groep-kop]",doos).forEach(x=>
     x.hidden=filter!=="alles"&&x.dataset.lqGroepKop!==filter);
   });
   qsa("[data-lq-thema]",doos).forEach(b=>b.onclick=()=>{
    thema=b.dataset.lqThema;
    const pref=leesPref();pref.thema=thema;
    try{localStorage.setItem("feesthal-voorkeuren",JSON.stringify(pref))}catch(e){}
    pasThemaToe();
   });
   // Oude accentkeuze (alleen knopkleur) weg: thema kleurt alles om
   const accenten=$("uxAccenten");
   if(accenten){
    accenten.style.display="none";
    const noot=accenten.previousElementSibling;
    if(noot)noot.textContent="Het thema kleurt de hele app om: achtergrond, kaarten, knoppen en accenten. Alleen op jouw telefoon.";
   }
  }
 }catch(e){}
 pasThemaToe();

 // ---------- Vaste balken uit het scrollgebied halen ----------
 // Hero (code/Deel/Verlaten), tabbalk en reactiebalk zaten in de
 // scrollende #lobby: balken scrollden mee weg en koppen schoven
 // onder de bovenbalk. Nu: hero vast in de shell boven het
 // scrollgebied, balken fixed onderaan (zie CSS hierboven).
 try{
  const main=document.querySelector("main");
  const lobby=$("lobby");
  const hero=lobby?.querySelector?.(":scope > .card.hero");
  if(main&&lobby&&hero&&hero.parentNode===lobby){
   hero.id="lqLobbyKop";
   main.insertBefore(hero,lobby);
  }
  const tabs=document.querySelector(".tabs");
  if(main&&tabs&&tabs.parentNode!==main)main.appendChild(tabs);
  const react=$("reactBar");
  if(main&&react&&react.parentNode!==main)main.appendChild(react);
 }catch(e){}

 // ---------- Terug naar de startpagina ----------
 // Huis-knop linksboven in de codebalk. In een kamer eerst
 // bevestigen (je verlaat de kamer echt), buiten een kamer
 // direct naar start. Naam/karakter op het startscherm blijven
 // staan; de kamerstate wordt netjes opgeruimd via Verlaten.
 try{
  const codeBar=$("codeBar");
  const startKnop=el("button","","🏠");
  startKnop.type="button";startKnop.id="lqStartKnop";
  startKnop.setAttribute?.("aria-label","Terug naar de startpagina");
  startKnop.title="Terug naar de startpagina";
  if(codeBar)codeBar.prepend(startKnop);
  const overlay=el("div");overlay.id="lqStartOverlay";
  overlay.innerHTML=`<div class="card" id="lqStartKaart" role="dialog" aria-modal="true">
   <h2>🏠 Terug naar start?</h2>
   <p class="hint">Je verlaat deze kamer. Je naam en karakter blijven bewaard op de startpagina.</p>
   <div class="actions">
    <button type="button" id="lqStartJa">Ja, naar de startpagina</button>
    <button type="button" class="secondary" id="lqStartNee">Blijf in de kamer</button>
   </div></div>`;
  document.body.appendChild(overlay);
  const inKamer=()=>document.body.hasAttribute?.("data-inroom");
  function toonStart(){
   overlay.classList.remove("lq-open");
   qsa(".es-overlay.es-open").forEach(o=>o.classList.remove("es-open"));
   try{if(typeof restoreLobby==="function")restoreLobby()}catch(e){}
   const leave=$("leave");
   if(leave)leave.click();
   else{
    $("lobby")?.classList?.add("hidden");
    $("setup")?.classList?.remove("hidden");
   }
   document.body.removeAttribute?.("data-inroom");
   document.body.removeAttribute?.("data-ingame");
   const lobby=$("lobby");
   if(lobby)lobby.scrollTop=0;
  }
  startKnop.onclick=()=>{
   if(inKamer())overlay.classList.add("lq-open");
   else toonStart();
  };
  $("lqStartJa").onclick=toonStart;
  $("lqStartNee").onclick=()=>overlay.classList.remove("lq-open");
  overlay.onclick=ev=>{if(ev.target===overlay)overlay.classList.remove("lq-open")};
 }catch(e){}

 // ---------- De tafel in de lobby ----------
 const tafelKaart=el("div","card lq-laden");tafelKaart.id="lqTafelKaart";
 tafelKaart.innerHTML=`<h2>🍻 Samen aan tafel</h2>
  <p class="hint" id="lqTafelHint">Verbinden met de kamer…</p>
  <div id="lqTafel"><div id="lqTafelBlad"></div>
   <div id="lqTafelMidden"><div class="lq-code" id="lqTafelCode">····</div>
   <div class="lq-sub" id="lqTafelSub">Verbinden…</div>
   <button type="button" id="lqTafelDeel">📱 Deel / QR</button></div></div>`;
 try{
  const home=$("panel-home");
  if(home)home.prepend(tafelKaart);
 }catch(e){}
 const deel=$("lqTafelDeel");
 if(deel)deel.onclick=()=>{
  const knop=$("esDeelKnop");
  if(knop)knop.click();
  else $("esInvite")?.classList?.add("es-open");
 };
 function stoelPositie(i,aantal){
  const hoek=(-90+(360/Math.max(aantal,1))*i)*Math.PI/180;
  // Kring ruim buiten het blad (blad: 22%-78% x 24%-76%):
  // portret + label blijven zo buiten het tafelblad.
  return[50+36.5*Math.cos(hoek),50+34*Math.sin(hoek),Math.sin(hoek),Math.cos(hoek)];
 }
 function tekenTafel(d){
  const tafel=$("lqTafel");
  if(!tafel)return;
  qsa(".lq-stoel",tafel).forEach(n=>n.remove?.());
  const spelers=(d?.players||[]).slice(0,12);
  if(spelers.length){
   tafelKaart.classList.remove("lq-laden");
   const hint=$("lqTafelHint");
   if(hint)hint.textContent="Iedereen die binnenkomt, schuift hier aan.";
  }
  const stoelen=Math.min(12,Math.max(6,spelers.length+2));
  tafel.classList.toggle("lq-veel",stoelen>8);
  const code=(typeof room!=="undefined"&&room)||d?.code||"";
  const codeEl=$("lqTafelCode");
  if(codeEl)codeEl.textContent=code||"····";
  const sub=$("lqTafelSub");
  if(sub)sub.textContent=spelers.length===1
   ?"1 speler aan tafel · nodig vrienden uit"
   :spelers.length+" spelers aan tafel";
  for(let i=0;i<stoelen;i++){
   const[x,y,sin,cos]=stoelPositie(i,stoelen);
   const p=spelers[i];
   const stoel=el("div","lq-stoel");
   // Bovenste helft: label boven het portret (buiten het blad),
   // onderste helft: label eronder (ook buiten het blad).
   if(sin<-0.3)stoel.classList.add("lq-boven");
   if(cos>0.9)stoel.classList.add("lq-rechts");
   if(cos<-0.9)stoel.classList.add("lq-links");
   stoel.style.left=x+"%";stoel.style.top=y+"%";
   if(p){
    const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
     ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
    if(p.id===playerId)stoel.classList.add("lq-ik");
    if(!p.connected)stoel.classList.add("lq-offline");
    stoel.innerHTML=
     `<div class="lq-portret">${p.host?'<span class="lq-kroon">👑</span>':""}`+
     `${a&&typeof avatarSvg==="function"?avatarSvg(a):""}<span class="lq-dot"></span></div>`+
     `<div class="lq-label"><div class="lq-naam">${escapeHtml(p.name||"Speler")}${p.id===playerId?" (jij)":""}</div>`+
     `<div class="lq-punten">${p.host?"Partyleader · ":""}${p.connected?"Aan tafel":"Even weg"} · <span class="lq-score">${p.score||0} punten</span></div></div>`;
   }else{
    stoel.classList.add("lq-vrij");
    stoel.innerHTML=`<div class="lq-portret">+</div><div class="lq-label"><div class="lq-naam">Vrije stoel</div></div>`;
    stoel.setAttribute?.("aria-label","Vrije stoel, nodig een vriend uit");
   }
   tafel.appendChild(stoel);
  }
 }

 // ---------- Herstelronde s ----------
 // Focus + getypte tekst behouden tijdens rerenders (tekenspel:
 // toetsenbord klapte dicht zodra de tekenaar iets deed).
 try{
  const bewaarFocus=fn=>function(...args){
   const actief=document.activeElement;
   const id=actief?.id,waarde=actief?.value;
   const sel=actief?.selectionStart;
   const uit=fn.apply(this,args);
   if(id&&(id==="drawGuessInput"||id==="chatinput"||id==="estimateInput"||id==="xInput"||id==="zInput"||id==="reInput"||id==="rdZinInput"||id==="ftTekst"||id==="ftAntwoord"||id==="ftLinks"||id==="ftRechts"||id==="uxNaam"||id==="riHintInput"||id==="riRaadInput")){
    const nieuw=$(id);
    if(nieuw&&nieuw!==actief){
     if(waarde!=null&&!nieuw.value)nieuw.value=waarde;
     nieuw.focus?.({preventScroll:true});
     try{nieuw.setSelectionRange(sel,sel)}catch(e){}
    }
   }
   return uit;
  };
  renderGame=bewaarFocus(renderGame);
 }catch(e){}
 // Chat niet dupliceren bij reconnect (historie komt opnieuw binnen)
 try{
  const gezien=new Set();
  const basisMsg=addMessage;
  addMessage=function(m){
   const sleutel=(m.at||"")+"|"+(m.name||"")+"|"+(m.text||"");
   if(m.at&&gezien.has(sleutel))return;
   if(m.at)gezien.add(sleutel);
   basisMsg(m);
  };
 }catch(e){}
 // Host-status op body (Leader-tab altijd zichtbaar, inhoud alleen host)
 try{
  const basisHost=renderState;
  renderState=function(d){
   basisHost(d);
   const me=(d.players||[]).find(p=>p.id===playerId);
   document.body.toggleAttribute?.("data-host",!!me?.host);
   const admin=$("adminTab");
   if(admin)admin.classList.remove("hidden");
   let melding=$("lqLeaderMelding");
   const kaart=document.querySelector("#panel-admin .card");
   if(kaart&&!melding){
    melding=el("p","hint","👑 Alleen de partyleader kan hier iets wijzigen. Vraag de partyleader, of stem op het podium mee over het volgende spel!");
    melding.id="lqLeaderMelding";kaart.prepend(melding);
   }
   if(melding)melding.style.display=me?.host?"none":"block";
   // Niet-host: alle Leader-controls echt uit (niet alleen melding).
   // Navigatie/terug blijft werken om rond te kijken.
   if(kaart)kaart.querySelectorAll("button,input,select,textarea")
    .forEach(c=>{
     if(c.classList?.contains("ux-terug")||c.classList?.contains("ux-chip")
      ||c.closest?.(".es-segment"))return;
     c.disabled=!me?.host;
     if(!me?.host)c.title="Alleen de partyleader kan dit wijzigen";
     else if(c.title==="Alleen de partyleader kan dit wijzigen")c.title="";
    });
  };
 }catch(e){}
 // Spelkeuze: vaste illustratie (inline SVG, verandert nooit per
 // update, geen externe hotlinks) + herkenbare naam + uitleg + meta.
 try{
  const BEELD={
   higher:'<rect width="200" height="110" fill="#1d4ed8"/><rect x="30" y="55" width="34" height="45" rx="4" fill="#93c5fd"/><rect x="80" y="25" width="34" height="75" rx="4" fill="#fbbf24"/><text x="140" y="45" font-size="30">⬆️</text><text x="140" y="85" font-size="30">⬇️</text>',
   geo:'<rect width="200" height="110" fill="#0e7490"/><circle cx="100" cy="55" r="38" fill="#22d3ee"/><path d="M62 55h76M100 17c14 12 14 64 0 76M100 17c-14 12-14 64 0 76" stroke="#164e63" fill="none" stroke-width="3"/><text x="128" y="38" font-size="26">❓</text>',
   draw:'<rect width="200" height="110" fill="#fef3c7"/><rect x="35" y="15" width="95" height="80" rx="6" fill="#fff" stroke="#d6c48a"/><path d="M50 75c15-30 25 5 40-25" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/><text x="128" y="88" font-size="34">✏️</text>',
   estimate:'<rect width="200" height="110" fill="#065f46"/><circle cx="100" cy="55" r="40" fill="#fff"/><circle cx="100" cy="55" r="28" fill="#f87171"/><circle cx="100" cy="55" r="15" fill="#fff"/><circle cx="100" cy="55" r="6" fill="#dc2626"/><text x="142" y="35" font-size="24">🎯</text>',
   pano:'<rect width="200" height="110" fill="#0369a1"/><path d="M0 78 Q50 45 100 70 T200 62 V110 H0Z" fill="#22c55e"/><circle cx="165" cy="28" r="14" fill="#fde047"/><path d="M100 88c-14-16-20-26-20-36a20 20 0 1 1 40 0c0 10-6 20-20 36Z" fill="#ef4444"/><circle cx="100" cy="52" r="8" fill="#fff"/>',
   rekenen:'<rect width="200" height="110" fill="#7c3aed"/><text x="22" y="72" font-size="44" font-weight="bold" fill="#fff">7×8=</text><text x="150" y="72" font-size="44">⚡</text>',
   stroop:'<rect width="200" height="110" fill="#111827"/><text x="28" y="68" font-size="36" font-weight="bold" fill="#38bdf8">ROOD</text><circle cx="168" cy="55" r="17" fill="#ef4444"/>',
   spreuk:'<rect width="200" height="110" fill="#92400e"/><rect x="30" y="22" width="140" height="66" rx="8" fill="#fef3c7"/><text x="45" y="62" font-size="25" fill="#78350f">Wie het laatst…</text>',
   quiz:'<rect width="200" height="110" fill="#be185d"/><circle cx="100" cy="55" r="36" fill="#fbcfe8"/><text x="84" y="76" font-size="52" font-weight="bold" fill="#9d174d">?</text>',
   reflex:'<rect width="200" height="110" fill="#1f2937"/><rect x="82" y="12" width="36" height="86" rx="12" fill="#374151"/><circle cx="100" cy="32" r="11" fill="#ef4444"/><circle cx="100" cy="58" r="11" fill="#f59e0b"/><circle cx="100" cy="84" r="11" fill="#22c55e"/>',
   bluf:'<rect width="200" height="110" fill="#581c87"/><text x="62" y="82" font-size="64">🎭</text><text x="140" y="45" font-size="26">🤥</text>',
   waarschijnlijk:'<rect width="200" height="110" fill="#9a3412"/><circle cx="55" cy="45" r="17" fill="#fdba74"/><circle cx="100" cy="45" r="17" fill="#fca5a5"/><circle cx="145" cy="45" r="17" fill="#fde68a"/><text x="82" y="98" font-size="30">👉</text>',
   golf:'<rect width="200" height="110" fill="#0f766e"/><path d="M25 78a80 80 0 0 1 150 0" fill="none" stroke="#99f6e4" stroke-width="13"/><path d="M100 78 L138 34" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="78" r="9" fill="#fff"/>',
   zeg:'<rect width="200" height="110" fill="#1e40af"/><rect x="25" y="28" width="70" height="42" rx="14" fill="#fff"/><rect x="105" y="28" width="70" height="42" rx="14" fill="#bfdbfe"/><text x="48" y="60" font-size="24">💬</text><text x="128" y="60" font-size="24">💬</text><text x="88" y="98" font-size="22">🟰</text>',
   emoji:'<rect width="200" height="110" fill="#a16207"/><text x="30" y="72" font-size="42">🦁👑🌅</text>',
   wie:'<rect width="200" height="110" fill="#831843"/><circle cx="100" cy="58" r="34" fill="#f9a8d4"/><rect x="68" y="22" width="64" height="30" rx="6" fill="#fff"/><text x="90" y="47" font-size="26" font-weight="bold" fill="#831843">?</text>'
  };
  const INFO={
   higher:["Hoger of Lager","Welke is groter? Raad welke van de twee het hoogste getal heeft.","8 rondes · ±5 min"],
   geo:["Wereldraadsel","Herken de beroemde plek aan 3 steeds duidelijkere hints.","8 rondes · ±6 min"],
   draw:["Teken & Raad","Eén speler tekent live, de rest typt het woord. Zoals skribbl aan tafel!","5 rondes · ±8 min"],
   estimate:["Schat het!","Hoeveel denk je? Wie het dichtst bij het echte getal zit, wint.","8 rondes · ±5 min"],
   pano:["🌍 Waar ben ik?","Geo-raadspel: kijk rond in een 360°-foto en zet je pin op de wereldkaart. Max 5000 punten per ronde!","5 rondes · ±8 min"],
   rekenen:["Snelrekenen","Reken razendsnel uit. Sneller goed = meer punten.","8 rondes · ±3 min"],
   stroop:["Kleurenkwis","Zeg de kleur van de tekst, niet het woord dat er staat!","8 rondes · ±3 min"],
   spreuk:["Spreekwoorden afmaken","Maak het Nederlandse spreekwoord af voordat de tijd op is.","8 rondes · ±4 min"],
   quiz:["Weetjes-quiz","Vier antwoorden, één goed. Snel antwoorden loont.","8 rondes · ±4 min"],
   reflex:["Wachten op groen","Reactiespel: wacht op groen en klik meteen. Te vroeg = uit!","5 rondes · ±2 min"],
   bluf:["Blufquiz","Verzin een nep-antwoord en stem op het echte. Wie trapt er in jouw bluf?","5 rondes · ±8 min"],
   waarschijnlijk:["Meest waarschijnlijke…","Wie aan tafel past het beste bij de vraag? Stemmen maar!","6 rondes · ±5 min"],
   golf:["Golflengte","Eén hint, één slider: waar zit het geheime doel op de schaal?","6 rondes · ±6 min"],
   zeg:["Zeg hetzelfde","Schrijf één woord bij de categorie. Match met iemand = punten!","6 rondes · ±5 min"],
   emoji:["Emoji-raadsel","Raad de zin of film die deze emoji's uitbeelden.","8 rondes · ±4 min"],
   wie:["Wie ben ik?","Iedereen ziet wie jij bent, behalve jijzelf. Stel ja/nee-vragen!","4 rondes · ±8 min"]
  };
  qsa("#panel-games .game-tile").forEach(t=>{
   const knop=t.querySelector?.("button[id]");
   let id=t.dataset?.game||"";
   if(!id&&knop)id=({startHigher:"higher",startGeo:"geo",startDraw:"draw",
    startEstimate:"estimate",startPano:"pano"})[knop.id]
    ||knop.id.replace(/^start_?/,"").toLowerCase();
   const info=INFO[id];
   if(!info||t.dataset.lqKaart)return;
   t.dataset.lqKaart="1";t.classList.add("lq-spelkaart");
   const beeld=el("span","lq-spelbeeld");
   beeld.innerHTML=`<svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${info[0]}">${BEELD[id]||""}</svg>`;
   const tekst=el("div","lq-speltekst");
   tekst.innerHTML=`<h3>${info[0]}</h3><p>${info[1]}</p><span class="lq-spelmeta">👥 2–12 spelers · ${info[2]}</span>`;
   t.innerHTML="";t.append(beeld,tekst);
   if(knop)t.appendChild(knop);
  });
  // Admin-opties ook herkenbaar
  const admin=$("adminGame");
  if(admin)qsa("option",admin).forEach(o=>{if(INFO[o.value])o.textContent=INFO[o.value][0]});
 }catch(e){}

 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{tekenTafel(d);pasThemaToe()}catch(e){}
 };
 try{if(typeof state!=="undefined"&&state)tekenTafel(state)}catch(e){}
}
const LIQUID_JS="("+liquidClient.toString()+")();";
