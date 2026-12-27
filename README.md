# Feesthal

Mobiele multiplayer partygame voor 2–6 spelers. Gehost op Cloudflare Workers met Durable Objects en WebSockets; spelers hebben geen lokale server of account nodig.

## Nu aanwezig
- Realtime kamers met vierlettercode, spelerslijst, groepschat en reconnect.
- Nieuwe startpagina met karakterkeuze en automatisch bijpassende kleur.
- Twintig geïllustreerde karakters in één consistente vectorstijl, met extra details per karakter.
- Spelhal, spellenbibliotheek, klassement en apart partyleader-centrum.
- Algemene wedstrijdinstellingen (individueel einddoel, eindmoment en puntnaam: punten, munten, XP, sterren of tickets).
- Vier gedeelde visuele thema’s en een schakelaar voor animaties.
- Instellingen per spel (speeltijd, individueel of teams).
- Teamindeling uitsluitend door de partyleader; teams zijn per spelronde opnieuw in te delen.
- Geen teamscore: bij teamspel worden punten individueel aan teamleden toegekend volgens de spelprestatie.
- Individuele score-reset.
- Hoger of Lager: gelijktijdige antwoorden, servergestuurde timer, automatische onthulling en individuele punten.
- Wereldraadsel: een eigen quiz-/mysteriespel, nadrukkelijk geen kaartpin- of Street View-kloon. Iedere locatie heeft drie trapsgewijs vrijgegeven aanwijzingen en vier antwoordopties. Een vroeg goed antwoord levert 1.000 punten op; bij hint twee 700 en bij hint drie 400. De oplossing en kaartlink verschijnen pas na afloop. Acht rondes, individueel of teams.
- Teken & Raad: gedeeld live tekenbord, 89 tekenwoorden zonder herhaling binnen een wedstrijd, tekenbeurt rouleert per ronde, geheime woorden zijn alleen zichtbaar voor de tekenaar, realtime streken, automatische woordcontrole, individuele raadpunten en tekenaarbonus.
- Schat het!: gelijktijdige numerieke schattingen, dertig zorgvuldig geformuleerde vragen, nauwkeurigheidsscore, timer, individuele of teammodus en acht rondes.

## In ontwikkeling
- Wereldraadsel uitbreiden met themarondes en moeilijkheidsgraden.
- Schat het! uitbreiden met categorieën en moeilijkheidsniveaus.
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
