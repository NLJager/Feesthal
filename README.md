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
- Eerste speelbare spel: Hoger of Lager, met gelijktijdige antwoorden, automatische timer, automatische onthulling, punten en einddoelpodium.

## In ontwikkeling
- Geo-raadsel met kaart/panorama's en afstandsscore.
- Teken & Raad met gedeeld tekenvlak en beurtrotatie.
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
