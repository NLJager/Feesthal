# Feesthal: korte overdracht voor AI-onderhoud

## Huidig product

De actieve spelkeuze bestaat uit **Waar ben ik?** (`pano`), **Teken & Raad**
(`draw`) en **Mr White** (`mrwhite`). Oude game-ID's en spelcode zijn nog
aanwezig voor gedeelde functies en historische tests. Een handler of renderer
in de repo betekent dus niet automatisch dat een spel nog aangeboden wordt.

## Waar wijzigingen horen

- `src/index.js` is gegenereerd. Bewerk dit bestand niet als bron.
- Bewerk de onderdelen in `src/onderdelen/` en voer daarna `npm run build` uit.
- `bouw.mjs` bevat de expliciete samenvoegvolgorde. Die volgorde is belangrijk:
  latere onderdelen wrappen of vervangen eerdere methodes.
- De oude JSON-vraagbank is verwijderd. De statische inhoud voor slapende
  legacy-handlers staat nog in bestaande onderdelen; voeg geen databankimport
  terug toe zonder een actief spel en bijbehorende tests.
- De nieuwe spelkeuze- en startflow staat in
  [`game-night-ui.md`](game-night-ui.md); de browserlaag staat in
  `src/onderdelen/feesthal-gameflow.js` en staat vóór de renderfoutgrens.

## Invarianten die gameplay beschermen

- De Durable Object is eigenaar van rondes, deelnemers, timers, antwoorden en
  scores. De browser stuurt alleen acties en rendert serverstatus.
- Behoud de geserialiseerde WebSocket-commandqueue, idempotentie en
  reconnect-herstel.
- Geheimen blijven server-side en worden alleen per speler in diens
  gepersonaliseerde status opgenomen. Controleer iedere broadcastwijziging op
  lekken van woorden, rollen, locatiecoördinaten en antwoorden.
- Timertransities en scoring blijven server-authoritative; alle wegen naar
  onthulling moeten dezelfde scorelogica gebruiken.
- `functie.toString()`-clientroutes hebben de `__name`-helper nodig. Behoud
  die bij route- of bundelwijzigingen.

## Build, tests en Cloudflare-budget

- Draai `npm run build` en daarna `npm test` met Node 22 of nieuwer.
- Testbestanden lezen paden via `fileURLToPath`; behoud die vorm voor Windows.
- `bouw.mjs` begrenst de gegenereerde bron op 8 MiB. Dit is een ruime
  projectgrens, geen vervanging voor Wrangler's bundelmeting.
- Cloudflare documenteert een Worker-uploadlimiet van 64 MiB on-gecomprimeerd,
  een opstartlimiet van 1 seconde, 128 MiB geheugen, en op Workers Free
  100.000 requests per dag met 10 ms CPU per HTTP-request. Het plan van de
  eigenaar is hier niet bekend. Meet voor deploy met `wrangler deploy --dry-run`
  en controleer Cloudflare Usage/Analytics; codegrootte alleen zegt niets over
  request- of CPU-verbruik.
- Kamers gebruiken SQLite-backed Durable Objects. Houd statuspayloads,
  WebSocket-berichten en externe geo-opvragingen klein; verander opslag of
  messagefrequentie niet zonder de bijbehorende flowtests en limietcheck.

## Verwijderen en herstructureren

Voor het schrappen van een module: controleer eerst `bouw.mjs`, bronimports,
route-registratie, tests en historische spelreferenties. Veel onderdelen
wrappen bestaande `FeesthalRoom`-methodes; een tekstzoekactie op één functienaam
is geen bewijs dat een heel bestand dood is. Verwijder pas als de actieve
spellen, gegenereerde bundle en volledige testsuite dezelfde uitkomst houden.
