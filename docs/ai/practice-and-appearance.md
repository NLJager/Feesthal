# Oefenen en uiterlijk

- De lobbytraining staat in `src/onderdelen/feesthal-ronde-bc.js`. Ze is client-only: negen korte vragen, directe uitleg, lokale sessiescore en verbergen via `fhOefenWeg`; er is geen Durable Object- of netwerkverkeer.
- De Pano-vragen leren meerdere onafhankelijke aanwijzingen combineren. Engelse tekst, links rijden of herhaalde borden mogen op zichzelf geen land bewijzen.
- Pano-decks gebruiken alleen locaties uit de expliciete `PANO_STRAAT_NAMEN`-whitelist. Houd nieuwe rondes op openbare straten, wegen, bruggen en stedelijke doorgangen; voeg parken, stranden, tuinen of binnenplaatsen niet toe aan die whitelist.
- De training moet zichtbaar en scrollbaar blijven in `ronde-cu.js`; de kaart gebruikt `#bcOefen`. Houd rekening met de ruimte voor de lobbybediening en pas de kaart niet aan met extra vaste hoogte.
- Uiterlijkthema's en hun vlagillustraties staan in `src/onderdelen/feesthal-liquid.js`. Houd kaartkleuren, `data-liquid-thema`-CSS en de `CV_THEMAS`/`KLEUR`-tabellen in `feesthal-ronde-cv.js` gelijk.
- Feestdaglooks (`kerst`, `sinterklaas`, `pasen`, `koningsdag`, `oudennieuw`) zijn handmatig te kiezen vanuit Uiterlijk. Dit staat los van de automatische feestdagbanner.
- Kleurmodi (`vast`, `wissel`, `party`, `disco`) zijn lokale voorkeuren (`feesthal-uiterlijkmodus`), wijzigen geen kamerstaat en doen geen netwerkverzoeken. Behoud ondersteuning voor `prefers-reduced-motion` en de knop Animaties uit.
- Themafilters zijn alleen UI; bestaande thema-ID's en opslag in `feesthal-voorkeuren` blijven behouden.
- Bewerk onderdelen in `src/onderdelen/`, niet alleen de gegenereerde `src/index.js`. Run `node bouw.mjs` en voer daarna de relevante bestaande tests uit.
- Verhoog `APP_REV` in `src/onderdelen/feesthal-eindblok.js` bij browsercodewijzigingen zodat clients de nieuwe bundel ophalen.
