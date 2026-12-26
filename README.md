# Feesthal

Een mobiele multiplayer partygame voor 2–6 spelers. De eerste versie bevat de realtime lobby, kamercodes, spelerslijst en groepschat.

## Techniek

- Cloudflare Worker voor de website en API.
- Durable Objects + WebSockets voor realtime kamers.
- Geen lokale server op de telefoon en geen accounts voor spelers.
- Kamers verlopen na zes uur.

## Deployen via Cloudflare

1. Open Cloudflare Dashboard: https://dash.cloudflare.com/
2. Ga naar **Workers & Pages** → **Create application**.
3. Kies **GitHub** en autoriseer Cloudflare als daarom wordt gevraagd.
4. Selecteer repository **NLJager/Feesthal** en branch **main**.
5. Controleer dat de root directory leeg is (repository-root) en dat de deploy command `npx wrangler deploy` is.
6. Kies **Save and Deploy**.

De Worker heet `feesthal`, zoals ingesteld in `wrangler.toml`. Na deployment geeft Cloudflare een `workers.dev`-adres.

## Status

Dit is de eerste multiplayerbasis, nog geen volledige spelbundel. Test eerst kamer aanmaken, meedoen vanaf een tweede telefoon op een ander netwerk, reconnect en groepschat. Daarna bouwen we de spellen, scores, toernooien en QR-uitnodiging verder uit.
