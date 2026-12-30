# Spelavond-flow

- `src/onderdelen/feesthal-gameflow.js` staat in `bouw.mjs` direct vóór
  `feesthal-ronde-al.js`, de laatste browserlaag en renderfoutgrens.
- Kaarten selecteren eerst; de vaste glassbalk toont de keuze en startknop.
- De partyleader blijft de enige starter. De bestaande spelknoppen en
  serverchecks blijven leidend; Mr White wordt direct verzonden om zijn oude
  tegelhandler niet dubbel te activeren.
- “Verrassingsspel” kiest een geschikt spel op basis van verbonden spelers en
  vermijdt waar mogelijk het laatst gespeelde spel.
- Het startscherm toont standaard tien karakters; de rest blijft bereikbaar
  met de uitklapknop. Een eerder gekozen karakter buiten die eerste tien opent
  de lijst automatisch.
- De globale visuele afwerking staat in `feesthal-liquid.js` en wordt via een
  microtask na alle schermlagen toegepast. Houd dit presentatie-only: geen
  state, opslag of netwerk; behoud `prefers-reduced-motion` en Animaties uit.
- Dit is client-only en voegt geen polling, opslag, externe requests of
  periodiek Durable Object-verkeer toe. Verhoog `APP_REV` in
  `feesthal-eindblok.js` wanneer de gebundelde browsercode wijzigt.
