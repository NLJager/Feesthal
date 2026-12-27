# Feesthal

Een mobiele multiplayer partygame voor 2–6 spelers.

## Techniek
- Cloudflare Worker voor website en API.
- Durable Objects + WebSockets voor realtime kamers.
- Geen lokale server op een telefoon.
- Kamers verlopen na zes uur.

## Huidige basis
- Kamers aanmaken en deelnemen met vierlettercode.
- Realtime spelerslijst en groepschat.
- Opnieuw verbinden met dezelfde browseridentiteit.
- Individueel klassement en persoonlijke totaalscores.
- Partyleader-instellingen voor einddoel, rondetimer, spelmodus, teamindeling en spelkeuze.
- Scores in één handeling resetten.
- Teammodus is per spelronde optioneel; teamscores bestaan niet. De score blijft individueel.

## Ontwerpafspraken
- Spelers kiezen per teamronde zelf hun teamgenoten of de partyleader deelt de teams in.
- Teams worden na iedere ronde opnieuw samengesteld.
- De timer is per spel instelbaar (standaard 40 seconden waar passend).
- Bij het bereiken van het einddoel wordt de huidige ronde afgemaakt; daarna volgt een spectaculaire top-3-finale.
- De eerste spellen worden Geo-raadsel en Teken & Raad.
- De overige spellen en de volledige finale-/toernooilogica worden in vervolgstappen gebouwd.

## Deployen
Cloudflare Workers & Pages is gekoppeld aan de GitHub-repository. De deploy command is `npx wrangler deploy`. Na een commit start Cloudflare automatisch een nieuwe deployment.
