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
