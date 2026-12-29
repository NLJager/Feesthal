# Iteratielog: de 3 aangegeven spellen (Frank, 28-12-2026)

Alleen deze spellen, door Frank aangegeven: 🌍 Waar ben ik? ·
✎ Teken & Raad · 🕵️ Mr White. Elke iteratie: verbetering + test +
oordeel of het zin heeft (houden/terugdraaien).

## 🌍 Waar ben ik? (GeoGuessr/WorldGuessr)
1. Zwart panorama opgelost: CDN-fallbackketen (cdnjs→unpkg→jsDelivr),
   kaart en foto laden onafhankelijk. Zin: ja, kernfix.
2. Laadscherm met spinner + "Opnieuw proberen" i.p.v. zwart vlak. Ja.
3. Platte 360-fallback als WebGL/Pannellum faalt: altijd beeld. Ja.
4. Kaarttegels: OpenStreetMap met CARTO-reserve bij tegel-fouten. Ja.
5. Foto en kaart om-en-om groot (Frank): bediende view groot,
   andere als thumbnail, tik om te wisselen. Ja.
6. Alleen buitenlocaties op wegen/pleinen, 73 visueel gecontroleerd,
   modi Nederland/Europa/Wereld. Ja.
7. Sleepbare pin, 5000-puntenformule op afstand, reveal met lijnen,
   naam, afstand en punten per speler. Ja (origineel-niveau).
8. Solo oefenen kan (GeoGuessr kan ook alleen). Ja, beginners leren zo.
9. Beginners: stappenbalk 1 Kijk rond → 2 Zet pin → 3 Bevestig →
   4 Uitslag, banner zegt altijd wat je moet doen, eerste-keer-uitleg
   met voorbeeld, ?-knop. Ja.
10. Tijd-waarschuwing laatste 10 seconden + pin-status ("je pin staat").
    Ja. Teruggedraaid: echte Google Street View (geblokkeerd zonder
    API-key) — eerlijk benoemd, foto-punten i.p.v. door straten lopen.

## ✎ Teken & Raad (skribbl/Gartic)
1. Woordkeuze: tekenaar kiest uit 3 woorden (wissel vóór eerste lijn). Ja.
2. Ieders raadpoging zichtbaar in live feed, goed/fout zonder lek. Ja.
3. Lettervakjes + aantal letters/woorden + categorie, hints na tijd. Ja.
4. Zoom: pinch/pan/reset, lijnen blijven gecoördineerd voor iedereen. Ja.
5. Tools: 11 kleuren, gum, vullen, dikte, ongedaan, leegmaken. Ja.
6. Typen behoudt focus terwijl tekenaar tekent (Frank-bug). Ja.
7. "🔥 Bijna!"-melding bij een poging op ≤2 letters van het woord. Ja.
8. Score: sneller goed = meer punten, tekenaar krijgt bonus. Ja.
9. Beginners: rolbanner ("Jij tekent: …" / "X tekent, typ wat het is"),
   stappenbalk, eerste-keer-uitleg met voorbeeld, ?-knop. Ja.
10. Geen letters tekenen-regel in banner + uitleg. Ja.
    Teruggedraaid: verplichte woordkeuze-wachttijd (vertraagde start);
    nu direct starten, wisselen mag nog.

## 🕵️ Mr White (Undercover/Mr White)
1. Geheim woord voor burgers, Mr White krijgt niets; server-geheim,
   lek-test op elke payload. Ja.
2. Druk-en-houd kaart, loslaten verbergt, schermwissel verbergt. Ja.
3. Hintrondes op beurt, één woord, geen woord zelf, geen herhaling,
   Mr White start nooit. Ja.
4. Discussiefase aan tafel met "klaar om te stemmen" (meerderheid). Ja.
5. Geheim stemmen, alleen teller zichtbaar, geen zelfstem. Ja.
6. Gelijkspel: herstemming onder gelijken, daarna niemand eruit. Ja.
7. Mr White eruit → één raadpoging, goed = alleen winnen (600). Ja.
8. Burgers winnen = 200 elk; overleven = 600; rollen/woord bij einde. Ja.
9. ~90 Nederlandse woordparen incl. Klazienaveen/Bruno/geheime zender. Ja.
10. Beginners: stappenbalk Kaart→Hints→Praten→Stemmen, fasebanner in
    simpele taal, voorbeeld van goede/foute hint, spook-uitleg voor
    uitgeschakelde spelers, ?-knop. Ja.
    Nog niet: Undercover-modus (verwant woord) — alleen als Frank het
    aangeeft; puur Mr White eerst perfect.

## Ronde K — iteraties 11+ (dooritereren, Frank: "Ga door")
11. Geo: zoom/kompas naar boven (zat onder kaart-thumbnail, onbereikbaar). Ja, P0-fix.
12. Geo: ronde 1 +10s laadbuffer, libs parallel laden, niet verscherpen op traag internet. Ja.
13. Geo: uitleg-knop op geo-tegel, stappenbalk stap 2 licht op, reveal-zoom per modus, NL-schaal 60km. Ja.
14. Geo: moeilijkheidssterren + roulerende beginners-tips. Ja.
15. Teken: +40 Nederlandse tafelwoorden (bitterbal, geheime zender, beagle). Ja.
16. Teken: raadpogingen-teller bij feed. Ja.
17. Mr White: +30 woordparen. Ja.
18. Mr White: categorie-chip alleen voor burgers (Mr White krijgt hem niet). Ja.
19. Lobby: voetnoot "18 spellen" → "3 spellen". Ja.
    Nog niet: meer NL-geo-plekken (vereist visuele controle), Undercover (alleen op Franks aanwijzing).

## Ronde L — audit-fixes
20. Mr White: instructietekst + eindwoord + klok zichtbaar op telefoon (waren verborgen/bevroren). Ja, P0.
21. Mr White: aantal Whites bekend bij 8+ spelers, waarschuwing dat er nog een zit. Ja.
22. Mr White: hintcheck beide richtingen, partnerwoord + meervoud als raadpoging telt, categorie voor alle deelnemers. Ja.
23. Mr White: typen behoudt focus in hint/raad-veld. Ja.
24. Teken: kleur/dikte/feedback overleven raadpogingen van anderen. Ja, P0.
25. Teken: woord wisselen geblokkeerd na eerste raadpoging; vullen telt mee voor lijnenlimiet. Ja.

## Ronde M — audit-open punten (Frank: "Ga door")
26. Teken: pinch-zoom zigzaglijn gefikst — alleen eerste vinger tekent,
    tweede vinger stopt de lijn i.p.v. punten door elkaar te gooien. Ja, P0.
27. Teken: zoom reset per ronde/tekenaar, pan begrensd (bord nooit uit
    beeld), zoomknoppen zoomen naar het midden i.p.v. de hoek. Ja.
28. Geo: +3 NL-plekken visueel gecontroleerd op contactvel
    (Buikslotermeerplein, Museumplein, Grachtenbrug Amsterdam; Poly Haven
    CC0). Afgekeurd: Blender Institute (binnen), Glass passage (overdekt),
    Pont Napoleon (dubbele fisheye, geen equirect). Nu 76 plekken, 13 NL. Ja.
29. Beginners: Mr White-tegel "3 woorden" → "hints + stemmen". Ja.
30. Test-stabiliteit: score-uitleg-test flikkerde op snelheidspunten
    (997≠1000 onder belasting); assert nu op bereik + dubbel=basis. Ja.
    Nog niet: Undercover (alleen op Franks aanwijzing); meer NL-plekken
    buiten Amsterdam vraagt nieuwe bron (Commons-zoekindex was bezet,
    NL-categorie vooral cilindrisch/interieur).

## Ronde N — feestdagen + audit-P0's (Frank: "Ga door" + feestdagen)
31. Feestdagen automatisch: Kerst/Advent/Sinterklaas/Driekoningen/
    Goede Vrijdag/Pasen/Hemelvaart/Pinksteren/Oud en Nieuw met
    computus, banner, decoratie, chat-vragen, eenheid-suggestie,
    schakelaar in Uiterlijk, ?feestdag=... om vooraf te zien. Ja.
32. Geo: +13 NL-plekken buiten Amsterdam (Utrecht, Eindhoven,
    Leiden, Amersfoort, Maastricht, Leeuwarden, Rotterdam,
    Bargerveen bij Klazienaveen) via Panoramax/Commons, visueel
    gecontroleerd. Nu 89 plekken, 26 NL. Ja.
33. Lobby: leeg Eigen-vragen-segment -> 🔐 Kamer, kamerslot terug. Ja.
34. Start-CTA hangt aan gemeten hoogte (Opera), join-pop/toast
    centrering blijft staan. Ja.
35. Mr White: partnerwoord wint niet meer, pauze geldt ook hier,
    host-overslaan corrumpeert de partij niet meer. Ja.

## Ronde O — feestdag-aanloop + audit-open punten (Frank)
36. Feestdagen leven mee met de aanloop, niet alleen de dag:
    Advent -> Kerst, intocht -> 5 dec, week voor Pasen, dagen
    voor Hemelvaart/Pinksteren/Driekoningen, en na Kerst direct
    aftellen naar Oud en Nieuw (27-30 dec, "Nog X dagen tot
    Oudjaar", oliebollen). Banner/decor/vragen/eenheid volgen
    de fase; ?feestdag=x-aanloop en ?datum=JJJJ-MM-DD om te zien. Ja.
37. Mr White-geheim + tekening overleven Durable Object-herstart
    (data.secret, nooit naar spelers; lek-test na herstart). Ja, P0.
38. Klaar-strip klopt per Mr White-fase (was altijd 0/N). Ja.
39. Foutmeldingen altijd zichtbaar als toast (afgekeurde hint
    was onzichtbaar). Ja.
40. Reactiebalk groter (62px, emoji 25px), dubbele instellingen
    opgeruimd (dode accentkeuze weg, geluid/trillen gesync). Ja.

## Ronde P — dooritereren (Frank: "Ga door")
41. Teken: +24 Nederlandse tafelwoorden (appelflap, chocoladeletter,
    paasei, kerstboom, stroopwafel). Ja.
42. Mr White: +20 woordparen dicht bij elkaar (appelflap/oliebol,
    stamppot/hutspot, paasei/chocoladeletter). Ja.
43. Beginners: geo legt uit waarom bevestigen uit staat tot er
    een pin staat; teken herinnert dat ieders poging zichtbaar is;
    Mr White herhaalt de één-hintwoord-regel tijdens hints. Ja.

## Ronde Q — layoutbugs screenshot + feestdag-aanloop kort (Frank)
44. Overlays (QR/chat/uitleg/sheets/album/pauze/start) begrensd op
    gemeten visualViewport-breedte/links/hoogte/top, gecentreerd,
    QR-inhoud altijd verplaatst, link breekt af, sluitknop bereikbaar. Ja, P0.
45. Lobby-codekaart compact (geen leeg vlak), code/Deel/Verlaten
    in één rij; lobby-padding boven vaste balken zodat de
    oud-en-nieuw-banner niet onder de reactiebalk valt. Ja, P0.
46. Feestdag-decoratie kleiner/zachter en alleen langs de randen,
    onder overlays en balken. Ja.
47. Feestdag-aanloop kort: oud en nieuw vanaf 27 dec, Sinterklaas
    max. 14 dagen, Pasen 4, Hemelvaart/Pinksteren/Driekoningen 2;
    Advent blijft de echte aanloop naar Kerst. Geen banner 20+
    dagen van tevoren. Ja.

## Ronde R — audit-P0's (dooritereren)
48. Mr White: hintvalidatie was een orakel om het woord af te
    tasten; nu telt elke één-woord-hint zoals aan tafel. Ja, P0.
49. Mr White: herstemming met iedereen kandidaat liep vast;
    nu niemand eruit + nieuwe hintronde. Stemtelling uit payload. Ja, P0.
50. Mr White/Teken: typen behoudt focus, geen autocorrect op
    raadwoorden, wachtekst na goed raden. Ja.
51. Teken: letterhints verschijnen vanzelf op 50/75% (alarm),
    korte woorden geven geen letters weg, lettervakjes schalen,
    woordkeuze-balk markeert actief woord en verdwijnt op tijd. Ja, P0.
52. Geo-score uitgelegd (5000 geo = 1000 avondpunten);
    feestdag-punt-eenheden bestaan echt (kerstkransjes,
    koningskronen, paaseitjes, pinksterbloemen). Ja.

## Ronde S — instellingen herontwerp (Frank: overload + creatief)
53. Instellingen als rustig menu, één onderwerp tegelijk:
    Jij (kleedkamer-spiegel), Thema (verfpalet + live mini-lobby),
    Geluid en trillen (mengpaneel verhuist hierheen), Feestdagen
    (kalender), Kamer (host apart). Leader zelfde menu. Ja.
54. Geen emoji-reactiebalk bij instellingen, geen emoji in
    koppen, niets onder tabbalk (alleen tab-ruimte). Ja.
55. Feestdag-aanloop korter: Sinterklaas 7 dagen, Advent pas
    vanaf 9 dagen voor Kerst, Pasen 2 dagen. Geen 20 dagen. Ja.
56. Beginners-uitleg één keer tonen, sluiten = gezien (heropende
    bij elke render en at speeltijd); info-knoppen bibliotheek
    weer zichtbaar. Ja.

## Ronde T — audit-P0's + codebalk (Frank: kruisje half buiten beeld)
57. Panorama/kaart vulden stage niet (~96px, CSS-specificiteit);
    reveal-foto was hidden/zwart. Nu echt groot en bereikbaar. Ja.
58. Geo-antwoord lekte via foto-bestandsnaam (ook volgende
    ronde): ondoorzichtige /pano-foto/<token> route. Ja.
59. Laadbuffer elke geo-ronde; woord wisselen na onthulling/
    tijd-om/tekenen geblokkeerd; raadspam begrensd; dubbel
    hintsysteem weg (TV houdt masker). Ja.
60. Codebalk/topbalk: alle knoppen (incl. kruisje/fullscreen)
    volledig binnen gemeten breedte, code krimpt met ellipsis,
    tab/reactiebalk eveneens begrensd op visualViewport. Ja.

## Ronde U — screenshots + lobby 2 schermen (Frank)
61. Code leesbaar: compacte icoonknoppen, code kapt nooit af. Ja.
62. Karaktertegels ruimer, geen schaal-glitch, labels heel. Ja.
63. Reactiebalk minder emoji, wel bier/duimpje/chat, binnen beeld. Ja.
64. Startpagina één fullscreen-knop, geen dubbel kruisje. Ja.
65. Lobby 2 schermen: boven join/spelkeuze, onder tafel vol
    scherm, scroll-snap, switch-knop/puntjes, tik op speler
    voor proost, acties proost/high-five/regen/kaart/rad/poll. Ja.
66. Audit: niet-host Leader-navigatie, reactiebalk terug in
    spel, oude preview weg, Kamer alleen host, content erbij. Ja.

## Ronde V — audit-P0's
67. Geo-foto stateless via PANO_PLEKKEN (isolate-bug: 404 in
    productie), breedte-fallback in proxy. Ja, P0.
68. Reveal-foto zichtbaar, wisselknop thumbnail weg, pin na
    tijd-om telt niet, deck minimumafstand. Ja.
69. Herstart-secret herstellen vóór handle/fetch/alarm/leave,
    everDrew blokkeert woord-wissel, raadmatching menselijker,
    stemgrid/palet passen op telefoon. Ja, P0.

## Ronde W — audit-P0's + startscherm rustig (Frank)
70. Mr White: setAlarm(null)/generieke reveal corrumpeerde
    eliminatie; guards + fase-herrekening bij disconnect. Ja, P0.
71. Geo: pin over datumgrens normaliseren, volgende foto lekt
    niet, TV-antwoord na onthulling, disconnect-respijt. Ja.
72. Matching met spaties (lidwoord/kern/meervoud oliebollen),
    lege Mr White-raad verbruikt geen kans, tekenbonus cap,
    feed volledig (60) terug te lezen. Ja.
73. Lobby/instellingen: geen reactiebalk op start/instellingen,
    presets ingeklapt, tafel past, tegels zonder knip/vink,
    bier-regen voor iedereen. Ja.
74. Waar ben ik-instellingen (modus/niveau/tv) van lobby-home
    naar spelkeuze; startscherm alleen naam/karakter/host-join. Ja.

## Ronde X — totale sanity check (script as)
75. **Render-crash oude tegels** — basis-renderState verwees naar verwijderde startknoppen; null-veilig gemaakt, idem eigen-vragen in features. Zinvol: ja, P0.
76. **Oude spellen stemgrid** — Doorfluistertekening/Duel uit podium-stemming en namen; meerStart-fallback quiz→pano, stemmen geschoond. Zinvol: ja.
77. **Avond-vastloper** — Mr White <4 / Teken <2 in avondreeks wordt vervangen door Waar ben ik? met melding. Zinvol: ja.
78. **Startscherm** — joinrij kolom, codeveld volle breedte, publiek eerlijk label. Zinvol: ja.
79. **Dubbel/dood** — ⓘ-uitleg weg, Verlaten in codekaart weg (🏠 enige uitgang), Kies een spel boven tafel, teams/Mr White-timer verborgen, rondes-autosave. Zinvol: ja.
80. **Gevaarlijk/labels** — Spel beëindigen met bevestiging (niet-host verborgen), Onthul nu bevestigen, rematch/discussie/lobby-labels eerlijk, offline-toast, album sluitbaar voor niet-host, solo-podium rank 1. Zinvol: ja.

## Ronde Y — open sanity-punten (script at)
81. Geo-klok start pas als de foto geladen is (eerste speler
    met beeld start de klok, max 15s laadbuffer per ronde);
    laadtijd eet geen speeltijd meer. Ja.
82. Kapotte foto: host kan overslaan, server vervangt de plek
    (alleen zolang er geen pin vaststaat). Ja.
83. Beginnersbanner per rol/fase: Mr White hoort niet meer
    "onthoud je woord", beurt/stem-status persoonlijk,
    geo-laden-fase benoemd. Ja.
84. Geo-punten uitgelegd bij onthulling (5000 geo = 1000
    avondpunten, beide getallen zichtbaar). Ja.
85. Thema dekt overlays, koppenstapeling compacter, tellers
    eenduidig "X van Y klaar", hostknoppen alleen in Leader. Ja.

## Ronde Z — Franks lobby-feedback + Mr FEESTHAL (script au)
86. Topbalk zonder code (stond dubbel/afgekapt "Code M");
    code één keer groot in lobbykaart. Ja.
87. Startscherm privé: geen onthouden/vooraf ingevulde
    join-code; alleen via join-link of handmatig. Ja.
88. Feestdag-vraag/Groet-knoppen weg; Mr FEESTHAL-bot geeft
    af en toe (cooldown, alleen lobby, feestdag-bewust,
    host kan uit) een gespreksstarter in chat. Ja.
89. Lobby warm en echt 2 schermhoogtes: scherm 1 welkom +
    code/Deel/QR + spelkeuze/avond + compacte banner;
    scherm 2 echte visuele ovalen tafel vol scherm met
    stoelen/portretten/interactie. Segment/panes/
    voorprogramma-overload en dubbele tafelcode weg. Ja.
90. Mr White-audit: volgend woord niet met <4 spelers,
    neutrale kaartbanner (rol niet in platte tekst),
    stemkeuze ✓/aria-pressed + wijzigbaar-label,
    publiektekst i.p.v. "je ligt eruit", niet-host
    krijgt melding op Mr White-tegel. Ja.
91. Geo/Teken-audit: geo-klok pas als iedereen beeld heeft
    (plus-tijd blijft), publiek blokkeert onthulling niet,
    solo Waar ben ik? ook opnieuw spelen, lege teken-
    raadpool (teams) onthult niet direct. Ja.

## Ronde AA — audit-P0's (script av)
92. Hostovername buitenste laag: elk bericht/alarm/leave
    triggert na 90s respijt, ook Mr White-acties. Ja, P0.
93. Timerloze fases: Mr White eliminatie/einde en laatste
    onthulling lopen automatisch door als host weg is. Ja.
94. Tekenaar-respijt 25s: banner/melding, terugkeer geeft
    verloren tijd terug, anders onthullen + auto-door. Ja.
95. Live lijnsegmenten tijdens tekenen (throttled, alleen
    broadcast, geen opslag); raders zien de lijn groeien. Ja.
96. Werelddeck gestratificeerd (wereld/europa/wereld/nl/
    europa), makkelijk heeft nu ook wereldplekken. Ja.
97. Uitleg-overlay waarschuwt dat klok doorloopt; gezien
    pas bij sluiten, niet vooraf. Ja.

## Ronde AB — Henk, bandbreedte, Street View-voorbereiding (script aw)
98. Bot hernoemd: Mr FEESTHAL -> Henk de Hausmeister, droge
    toon ("Even tussen het vegen door"), overal incl. Leader. Ja.
99. Teken-bandbreedte: volledige tekening alleen in state als
    strokes-versie nieuw is voor die socket; foute gok stuurt
    geen hele tekening meer. Live segmenten gebundeld tot
    polyline, afgerond, geen echo naar tekenaar. Ja, P0.
100. Opslag: save-keten 5 puts -> 1 put (secret-merges vóór
    basis-save, fix-laag mergt i.p.v. overschrijft). Ja, P0.
101. Lobby-polling zuiniger: alltime-klassement alleen zichtbaar
    in lobby, elke 60s, niet start/spel/achtergrond. Ja.
102. Echte Street View voorbereid zoals WorldGuessr bewegende
    rondes: Google Maps Embed API (gratis, onbeperkt) in iframe,
    actief zodra GOOGLE_MAPS_API_KEY in Worker-env staat;
    zonder sleutel eerlijke status in Leader + foto-fallback. Ja.

## Ronde AC — alarmen, lobbyfuncties, bandbreedte, Street View JS (script ax)
103. Alarmen centraal gepland: aaVerderAt, tekenaar-respijt,
     autoNext, hintmomenten, pano-laadbuffer, eindtijd en
     hostovername in één planning; volgende commit wist geen
     timerloos alarm meer. Timerloze fases lopen via onAlarm
     door als host weg is; pano-klok start via alarm als de
     laadbuffer om is. Ja, P0.
104. Verborgen lobbyfuncties terug via Leader "Kamer &
     spelers": spelers (kick/overdragen), stand, alltime,
     kamer op slot, Henk aan/uit, Street View-status.
     Ready compact als één rij in lobby scherm 1. Ja, P0.
105. Henk zichtbaar als lobby-toast (klik opent chat);
     startfouten als toast in plaats van onzichtbare melding.
     Lobby scherm 1/2 rustiger, dubbele uitgang weg (alleen
     huisje), kamercode tik-om-te-kopiëren. Ja.
106. Bandbreedte: panoGeladen commit/broadcast alleen bij
     klokstart (client dedupe per ronde), scripts immutable
     cache alleen met huidige versie-URL, DOM-intervals
     getemperd met hidden-guards. Ja, P0.
107. Street View Maps JavaScript API-route voorbereid:
     STREETVIEW_ROUTE=js + sleutel -> loader, dekkingscheck
     radius 50m outdoor, geen adres/weglabels, geen dekking
     -> 360-foto; zonder sleutel inert, foto's blijven.
     Sleutel nooit in config/state. Ja.

## Ronde AD — P0-herstel screenshots Frank (script ay)
108. Root cause vastlopen + lege lobbytafel: spellen-v4 en
     zaterdag raakten startknoppen aan van verwijderde spellen
     (null) bij elke state; throw stopte hele renderketen vóór
     tekenTafel. Null-veilig gemaakt. Foutgrens met auto-herstel
     als laatste redmiddel, geen vastloop-scherm meer.
109. Lobby: spelersstrip altijd zichtbaar, stoelen alsnog
     getekend als tafel leeg bleef, tab-state synct met paneel,
     één uitgang. Client-render test laadt nu ALLE scripts.
110. Teken & Raad: alleen canvas krimpt/groeit, koppen en
     hostknoppen flex:none zonder overlap, canvas max-height
     cap weg, zoomknoppen 36px, banner/stappen weg in spel.


## Ronde AM — gratis echte Street View (Mapillary-hoofdroute)
- Frank: "Neem de beste keuze" voor gratis echte Street View.
- Mapillary als hoofdroute: gratis client-token, geen betaalmethode;
  server zoekt per gecureerde buitenplek dichtstbijzijnde 360-beeld
  (<=200 m, alleen is_pano), spelers bewegen echt door de straat
  (direction + sequence), attributie zichtbaar, geen adreslabels,
  alleen beeld-id in state (geen antwoord-coördinaten).
- Fallback: geen token/dekking/API-fout/traag -> Panoramax/Wikimedia
  360-foto. Google JS API blijft klaar als sleutel + STREETVIEW_ROUTE=js
  ooit komt; Mapillary wint van Google Embed (labels verraden plek).
- Token alleen als Worker-secret MAPILLARY_CLIENT_TOKEN, nooit in
  GitHub/chat; config geeft alleen-lezen client-token alleen mee als
  Mapillary-route actief is. Zonder token speelt foto-route eerlijk door.
- Scriptversie bj.

## Ronde AU — professionele game feel / show-regie
- Onderzoek Jackbox/Kahoot/game-feel: host trekt mee, pauzes
  laten tafel reageren, geluid bouwt spanning, podium als
  ceremonie, juice in lagen (klein bij tik, groot alleen op
  beloningsmoment, stilte tijdens denken).
- Tik-pop/scale-punch, zwevende +punten met stijgende
  toonladder naar winstgrootte, hartslag-spanning laatste
  10s + Henk droogjes op 10s, onthulling-lichtflits.
- Podium: confetti-kanonnen van opzij, spotlight-sweep,
  bas-fanfare/whoosh, Henk benoemt kampioen + nummer 2.
- Henk presentator bij spelstart (3 spellen, droog) en
  Mr White-stemfase; avond-voortgangsstippen lobby/podium.
- Client-only, geen extra DO-verkeer (limiet op tot 01:00);
  respecteert mute/trillen/effecten-uit/reduced-motion.

## Ronde AS — functies alles, telefoon-only
- Frank: "Voeg functies alles toe", correctie geen TV-modus.
- TV-ingangen verwijderd/gestript, Extra-paneel op telefoon:
  statistieken, avondalbum/uitnodiging delen, eigen teken- en
  Mr White-woorden bewaren + voorstel naar chat, toegankelijkheid
  (grote tekst/contrast/minder beweging), Henk-zin + trillen.
- Client-side, geen extra DO-verbruik. Tests ronde-as 3/3 groen.

## Ronde AT — Teken & Raad professioneler (onderzoek skribbl/Gartic/Drawful)
- Woordkeuze makkelijk/normaal/pittig met puntenfactor
  1 / 1,25 / 1,5; startwoord makkelijk, wisselen is risico nemen.
- Score op snelheid + volgorde; tekenaar 120 per rader
  (×factor) + snelheidsbonus eerste rader, cap 1200.
- Tempo: helft geraden -> nog max 20s, op één na -> max 10s.
- Anti-lek: woord in chat geblokkeerd (tekenaar/al-goed),
  raders naar raadveld; dubbele gok geen feed-spam;
  privé bijna alleen bij 1 letter verschil.
- Duimpje voor tekening (+25 tekenaar, 1x per speler),
  overslaan stemmen bij vastgelopen tekenaar.
- Letterhints gespreid (eerste/laatste/midden), nooit alles open.
- Geen telefoonketen toegevoegd: dat is een ander spel dat
  Frank niet heeft aangegeven.

## Ronde AV — Mr White professioneler (script br)
- Onderzoek: Mr White/Undercover-regels, Spyfall, Among Us,
  Werewolf, Avalon; 3 parallelle audits (regels/balans,
  social-deduction UX, woordbank/flow).
- Woordbank opgeschoond: ongerichte dedup, categorie verklapt
  nooit het woord (Klazienaveen/Zwartemeer), brede categorieen,
  synoniemparen geschrapt, ~60 nieuwe tafelparen.
- Balans: max 2 stemmingen (3 bij 9-12), minstens 2 burger-
  hints voor White, geen White-herhaling, categorie-cooldown.
- Gelijkspel: verdedigingsspotlight -> herstemming.
- Bewijsbord stemhistorie, tribune-voorspelling uitgeschakeld.
- Punten: burgers 200, goed stemmen +100, overleven 400,
  raden 300 (+150 partner), tribune +100.
- Geen Undercover-rol toegevoegd.

## Ronde AW — audit-ronde (script bs)
- 3 parallelle audits (geo vs GeoGuessr/WorldGuessr, lobby/
  UI vs Jackbox/Kahoot, performance/DO). Alleen fixes +
  bewezen mechanieken, geen nieuwe spellen, geen TV.
- Geo: eerste pin kapt klok op 20s (pin-timer, duel-les),
  geplaatste pin wordt op T-2s auto-bevestigd (scoorde 0
  als je Bevestig vergat), oordeel op echte afstand i.p.v.
  hint-gehalveerde punten, default speeltijd 40->60s,
  Mapillary live kompas + 🏁 terug-naar-startpunt.
- Combo/streak geldt nu voor alle 3 spellen (was alleen
  Teken & Raad): geo goede regio, Mr White 150+ punten.
- Bugs: AU-spanning las verouderde endsAt (+30s/pauze),
  AS-uitnodiging deelde link zonder kamercode, AS-contrast
  body-filter brak vaste balken in scrollende lobby,
  AS-rustig liet oneindige animaties razendsnel lopen,
  AS-intervals zonder hidden-guard + Extra-knop bovenaan.
- Betrouwbaarheid/DO: connect() generatie-guard (oude
  socket sluit, vervangen socket plant geen retry meer),
  CONNECTING-deadline 5s bij wifi-wissel (iOS).

## Ronde AX — telefoon-polish (script bt)
- 3 parallelle onderzoeken: geo-beginners/herhaling
  (GeoGuessr/WorldGuessr), ready/countdown/deelkaarten
  (Jackbox/Kahoot/Gartic), performance (web.dev tap-targets,
  AudioContext iOS/Opera).
- Raakvlakken min. 44px op coarse pointers + focus-ring.
- Eén gedeelde AudioContext (singleton boven geluidsmix),
  synchroon unlock bij eerste tik, herarm na achtergrond
  (iOS 'interrupted').
- Avondalbum als deelbare PNG-afbeelding (1080x1350,
  navigator.share files, download-fallback).
- Henk geo-checklist: één kijktip per ronde tijdens
  Waar ben ik? (rijrichting/schrift/weglijnen/kentekens).
- Client-only, geen DO-verkeer. Restpunten: geo
  shuffle-bag + land-cooldown server-side, hintknop met
  puntenkosten, ready-check "toch starten (x/y)",
  synchrone countdown op absolute servertijd, scripts
  bundelen tot chunks.

## Ronde AY — geo-herhaling, ready-check, deelkaart (script bu)
- 3 parallelle onderzoeken: geo herhaling/beginners
  (GeoGuessr/WorldGuessr/OpenGuessr), lobby ready-check +
  synchrone countdown (Jackbox/Kahoot/Gartic/skribbl),
  eigen woorden/deelkaart/performance (Drawful/skribbl/
  Kahoot/Wordle).
- Geo shuffle-bag: herhalingsgeheugen per kamer
  (geoGezien, laatste 25 plekken ~5 potjes) — verse plekken
  eerst, herhaling alleen als pool op is; nooit 2x dezelfde
  stad in een potje; kapotte-foto-vervanger vermijdt recent.
- Ready-check als sociaal signaal, geen poort: host-start
  met deels klaar -> bevestiging noemt bij naam wie nog
  niet klaar is ("Toch starten? x/y"); niemand klaar =
  gewoon starten. Persoonlijke deelkaart (PNG, plek/
  punten/Henk-regel) naast groepsalbum.
- Restpunten: eigen woorden echt in spel met
  eerlijkheidsregel (indiener geen punten/eigen woord
  toewijzen), hint-ladder i.p.v. halvering, land-fase
  beginners, scripts bundelen+hash, tekst-deelkaart,
  countdown op absoluut servertijdstip + klokoffset.

## Ronde AZ — hint-ladder, klokoffset, tekst-deelkaart (script bv)
- 3 parallelle onderzoeken: geo hint-ladder/beginners
  (GeoGuess/WorldGuessr/OpenGuessr), eigen woorden echt in
  spel (Drawful/skribbl/Jackbox), performance/countdown/
  deelkaart (web.dev/Wordle).
- Geo hint-ladder i.p.v. meteen halveren: wereld halfrond
  90% -> werelddeel 80% -> land 50% -> cirkel 35%; europa
  richting 80% -> land 50% -> cirkel 35%; nl alleen cirkel
  50% (ongewijzigd). Cumulatief maximum, teksthints elke
  ronde, cirkel max 2 per spel, privé per aanvrager, alleen
  volgende stap zichtbaar met puntenkap op de knop.
- Klokoffset: serverNow piggyback op elk state-bericht
  (geen extra DO-verkeer), client-mediaan begrensd op
  5 min, klokken van alle 3 spellen rekenen op servertijd;
  server blijft leidend voor tijd-om.
- Tekst-deelkaart (Wordle-les): emoji-avondstand als platte
  tekst delen/kopiëren, geen spoilers, geen kamercode.
- Restpunten: eigen woorden echt in spel (blind inleveren,
  indiener nooit tekenaar/Mr White, ~1 op 3 rondes,
  moderate-filter), beginners landfase met 4 knoppen,
  scripts bundelen via buildstap (niet handmatig plakken),
  host-localStorage geo-cooldown over kamers heen.

## Ronde BA — eigen woorden blind in spel, woordbaas (script bw)
- 3 parallelle onderzoeken: eigen woorden eerlijkheid
  (Drawful/skribbl/Jackbox), geo beginners/cooldown
  (landfase-spec + panoLand-fix Berlijn/Stockholm),
  performance/DO-audit.
- Eigen woorden blind via serverpool per kamer (batch-
  actie eigenWoorden, 1 commit): state alleen tellingen +
  eigen lijst voor indiener, nooit andermans woorden.
  AS-chatlek gedicht. Categorie uit vaste lijst.
- Woordbaas-model: indiener kent het woord, speelt die
  ronde/partij niet mee voor punten, auteursbadge bij
  onthulling. Teken: geforceerd woord, >=4 spelers,
  cooldown 2 bankrondes, 40% kans, factor cap 1,25.
  Mr White: >=5 deelnemers, niet partij 1, max 1 eigen
  paar per spel, 50% kans, baas buiten partij, nieuw
  chatfilter op woord+partner.
- Validatie/dedup/bankcheck, max 5 per speler per spel,
  pool max 60, zelf verwijderen + host pool wissen.
- Performance: render-dedupe gerepareerd (serverNow uit
  signatuur), teken-segmenten 80->160ms/max 24 (helft
  DO-berichten), telling alleen als Extra-paneel open.
- Tests ronde-ba 7/7.
- Restpunten: scripts bundelen tot 1 app.js met hash,
  geo landfase 4 knoppen + host-localStorage cooldown,
  hint stap-token tegen dubbel kopen, chat save-debounce.

## Ronde BB — landfase + DO-zuinig (script bx)
- 3 parallelle onderzoeken: geo beginners (WorldGuessr
  Country Guesser als instap), game feel/lobby (Jackbox/
  skribbl), Cloudflare DO-limieten (rows written is de
  bottleneck, elke setAlarm/save telt).
- Landfase opt-in: 4 grote landknoppen, plausibele
  afleiders uit zelfde pool/werelddeel, privé, 1 poging,
  openen kapt punten op 85%, goed land +50 bonus bij
  onthulling, fout elimineert alleen. Land-streak lokaal.
- Kijkroutine-balk (rijrichting/taal/kenteken/landschap),
  wegklikbaar, onthouden op toestel.
- Hint-stap-token: stale/dubbele klik koopt geen 2e stap.
- DO-zuinig: syncAlarm slaat identieke setAlarm/
  deleteAlarm over, save slaat ongewijzigde state over.
- Tests ronde-bb 5/5, totaal 412/412 groen.
- Restpunten: scripts bundelen tot 1 app.js met hash,
  host-localStorage geo-cooldown over kamers heen,
  publiek/laatkomer micro-taak, onthullingsritme-sync.

## Ronde BC — oefenmoment + schaduwvoorspelling (script by)
- 3 parallelle onderzoeken: lobby-oefenen/onboarding
  (Jackbox/Kahoot/Gartic/skribbl/GeoGuessr), laatkomers/
  publiek + onthullingsritme (Jackbox/Kahoot/Gartic/
  Among Us), mobiele performance/toegankelijkheid
  (tap-feedback, reduced motion, vibratie als bonus).
- Lobby-oefenmoment: 3 mini-opdrachten (één per spel,
  Henk-uitleg in 3 stappen), volledig lokaal, geen score,
  geen serververkeer, wegklikbaar + onthouden, heropenen
  via kleine knop. Wachten wordt leren.
- Schaduwvoorspelling voor meekijkers/laatkomers: privé
  voorspellen wie de ronde wint, feedback bij onthulling,
  lokale streak, hype-knop alleen op eigen telefoon.
- Tap-gevoel: touch-action manipulation + directe
  :active-feedback, uit bij prefers-reduced-motion.
- Tests ronde-bc 2/2, totaal 414/414 groen.
- Restpunten: scripts bundelen tot 1 app.js met hash,
  host-localStorage geo-cooldown over kamers heen,
  onthullingsritme-sync op servertijd.

- Ronde BD (bz): Franks screenshot-feedback Waar ben ik? — foto-proxy User-Agent (Wikimedia 403-fix, was 79/89 kapot), foto parallel voorgeladen + retry, Mapillary-fallback 7s, countdown 950ms/stap, geo beeldvullend (Nu-doen weg, balken dun, hulptekst weg, klok/status overlay, korte knoppen, kaart-thumb groter), Henk groet direct bij 2e join, geen droog-tekst meer. 418 tests groen.

## Ronde BE — geo-cooldown over kamers + onthulling-sync (script ca)
- 3 parallelle onderzoeken: herhalingsgeheugen/cooldown
  (shuffle-bag, host-localStorage, verval), onthullings-
  ritme synchroon op servertijd (Jackbox/Kahoot), scripts
  bundelen (65 tags -> 1 app.<hash>.js aanbevolen, apart
  migreren in 2 stappen, niet vlak voor de stop).
- Geo-cooldown over kamers heen: host-telefoon bewaart
  lokaal gezien-foto-sleutels (max 30, verval 60 dagen,
  geen coördinaten), stuurt ze mee als geoVermijd bij
  start Waar ben ik?; server valideert/begrenst en mijdt
  ze zolang de verse pool het toelaat. Kamer-geheugen
  verruimd naar 60.
- Onthullings-badge pulseert in fase op servertijd
  (klokoffset AZ), alle telefoons dezelfde beat;
  reduced-motion zonder puls. Alleen pano/draw/mrwhite.
- Tests ronde-be 2/2, totaal 420/420 groen.
- Restpunten: scripts bundelen tot 1 app.js met hash
  (2-staps migratie), locatiegeheugen-wisknop in
  Instellingen, nabijheids-cooldown (zelfde straat/plein).

## Ronde BF — locatiegeheugen wissen (script cb)
- 2 parallelle onderzoeken: privacy/wis-mijn-gegevens
  (aparte sectie onderaan Instellingen, dubbele
  bevestiging, eerlijke uitleg, geen popup) en
  sanity-checklist vriendenavond (dode/dubbele knoppen,
  één label per actie, uitgeschakelde knop legt uit
  waarom, testroute 2 telefoons).
- Wisknop in Instellingen ("Op deze telefoon"): toont
  hoeveel geo-plekken onthouden zijn (ronde BE), wissen
  met twee tikken ("Zeker weten?"), daarna "Gewist ✓".
  Alleen lokaal, geen server/DO-verkeer. Knop uit als
  er niets onthouden is.
- Tests ronde-bf 1/1, totaal 421/421 groen.
- Restpunten: scripts bundelen tot 1 app.js met hash
  (2-staps migratie), nabijheids-cooldown, volledige
  "wis alles op dit toestel" (naam/thema/statistieken),
  sanity-testroute op 2 echte telefoons door Frank.
- Stopconditie bereikt na deze ronde: ochtendsamenvatting
  en schema uit (volgende run na 09:00).
