# Oefenen en uiterlijk

- De lobbytraining staat in `src/onderdelen/feesthal-ronde-bc.js`. Ze is client-only: negen korte vragen, directe uitleg, lokale sessiescore en verbergen via `fhOefenWeg`; er is geen Durable Object- of netwerkverkeer.
- De Pano-vragen leren meerdere onafhankelijke aanwijzingen combineren. Engelse tekst, links rijden of herhaalde borden mogen op zichzelf geen land bewijzen.
- De training moet zichtbaar en scrollbaar blijven in `ronde-cu.js`; de kaart gebruikt `#bcOefen`. Houd rekening met de ruimte voor de lobbybediening en pas de kaart niet aan met extra vaste hoogte.
- Uiterlijkthema's worden in `src/onderdelen/feesthal-liquid.js` opgebouwd. Themafilters zijn alleen UI; de bestaande thema-ID's en opslag in `feesthal-voorkeuren` blijven behouden.
- Bewerk onderdelen in `src/onderdelen/`, niet alleen de gegenereerde `src/index.js`. Run `node bouw.mjs` en voer daarna de relevante bestaande tests uit.
- Verhoog `APP_REV` in `src/onderdelen/feesthal-eindblok.js` bij browsercodewijzigingen zodat clients de nieuwe bundel ophalen.
