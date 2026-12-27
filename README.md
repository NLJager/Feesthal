# Feesthal

Mobiele multiplayer partygame voor 2–6 spelers. Gehost op Cloudflare Workers met Durable Objects en WebSockets; spelers hebben geen lokale server of account nodig.

## Nu aanwezig
- Realtime kamers met vierlettercode, spelerslijst, groepschat en reconnect.
- Nieuwe startpagina met karakterkeuze en automatisch bijpassende kleur.
- Twintig geïllustreerde karakters in één consistente vectorstijl, met extra details per karakter.
- Spelhal, spellenbibliotheek, klassement en apart partyleader-centrum.
- Algemene wedstrijdinstellingen (individueel einddoel, eindmoment en puntnaam: punten, munten, XP, sterren of tickets).\n- Vier gedeelde visuele thema’s en een schakelaar voor animaties.
- Instellingen per spel (speeltijd, individueel of teams).
- Teamindeling uitsluitend door de partyleader; teams zijn per spelronde opnieuw in te delen.
- Geen teamscore: bij teamspel worden punten individueel aan teamleden toegekend volgens de spelprestatie.
- Individuele score-reset.
- Hoger of Lager: gelijktijdige antwoorden, servergestuurde timer, automatische onthulling en individuele punten.
- Geo-raadsel: wereldkaart op basis van OpenStreetMap, locatiehints, persoonlijke kaartpins, afstandsberekening op de server, maximaal 5.000 punten per ronde en acht rondes. De juiste locatie blijft verborgen tot de onthulling.
- Teken & Raad: gedeeld live tekenbord, tekenbeurt rouleert per ronde, geheime woorden zijn alleen zichtbaar voor de tekenaar, realtime streken, automatische woordcontrole, individuele raadpunten en tekenaarbonus.

## In ontwikkeling
- Geo-raadsel uitbreiden met panorama-/straatbeeldlocaties en meer locaties.
- Teamvarianten voor Geo-raadsel en Teken & Raad.
- Taalkeuze met volledige vertalingen, meer spellen, toernooien, audio en uitgebreidere finale-presentatie.

## Techniek
- Cloudflare Worker serveert website en API.
- Durable Objects + WebSockets beheren realtime kamers en wedstrijdstatus.
- Kamers verlopen na zes uur.
- Configuratie staat in `wrangler.toml`; deployment via `npx wrangler deploy`.

## Ontwerpregels
- Partyleader beheert de wedstrijd en deelt bij teammodus de spelers in.
- De teamindeling en spelinstellingen zijn per spel afzonderlijk.
- Iedere speler houdt één persoonlijke totaalscore.
- De partyleader kan de punten van alle spelers tegelijk resetten.

## Tests

Run automated multiplayer game-flow tests with `npm test` (Node.js 22+). New games must follow [the game-engine contract](docs/GAME_ENGINE.md).
