# Feesthal 🇳🇱

Mobiele multiplayer partygame voor **2–12 spelers** aan tafel, plus publiek dat als geest meestemt. Gehost op Cloudflare
Workers met Durable Objects en WebSockets; spelers hebben alleen een telefoon en
een kamercode nodig — geen account, geen app.

Live: https://feesthal.franklankhorst123.workers.dev/


**Oudjaar:** op 31 december vanaf 12:00 verschijnt vanzelf de
oudjaar-modus in de lobby: aftellen tot middernacht, proost-knop,
oudjaar-vragen voor in de chat en om twaalf uur vuurwerk op elk
scherm. Vooraf testen kan met `?oudjaar=1` achter de link. Het
telefoonscherm blijft tijdens de avond wakker (Wake Lock);
uitzetten kan bij ⚙️ Instellingen.

## Een zaterdagavond draaien (voor Frank)

1. Open de link op je telefoon, kies je naam en karakter, tik op
   **✦ Start een nieuwe spelavond**. Je krijgt een code van vier letters.
2. Vrienden scannen de **QR-code** in de lobby, openen de gedeelde
   **join-link** (`?kamer=CODE`, delen kan via de deelknop of WhatsApp) of
   vullen de code in. Naam al bekend? Dan zitten ze meteen in de lobby.
   Halverwege aansluiten kan altijd: je kijkt de lopende ronde mee
   (👀-banner, invoer uit) en doet vanaf de volgende ronde mee.
3. In de lobby staat bovenaan de **🌙 Zaterdagavond-kaart**. Kies als
   partyleader *Kort* (3 spellen), *Klassiek* (5) of *Marathon* (7). De
   Feesthal zet een gevarieerde reeks klaar, houdt tussenstanden bij en eindigt
   met een finale-podium met titels (kampioen, combo-koning, bierhaler…).
   Liever zelf kiezen? Tik op **🎮 Kies een spel** en start losse spellen;
   op het podium stemt iedereen dan op het volgende spel.
4. Even een biertje halen? De partyleader tikt tijdens een spel op
   **⏸️ Pauze** — de klok staat stil en niemand verliest punten.
5. In de lobby zie je iedereen **samen aan één tafel** zitten (👑 =
   partyleader, lege stoelen zijn uitnodigingen). De lobby mag scrollen;
   reactie- en tabbalk blijven altijd onderaan in beeld. Spelschermen
   passen op één scherm zonder scrollen.
6. Iedereen kan bij **⚙️ Instellingen** (onderin) eigen karakter, kleur, thema,
   geluid en animaties instellen, inclusief geluidsmix (muziek/effecten/stem apart, lobby-muziek als loop, presentator-stem optioneel). De thema's (oranje, paars, ijs, groen,
   roze, goud) kleuren de hele app om in liquid-glass stijl. Dat geldt
   alleen voor de eigen telefoon.
7. Tijdens een spel ziet iedereen hoeveel spelers klaar zijn en op wie er
   nog gewacht wordt, met een timerbalk. Na de onthulling gaat het spel na
   15 seconden vanzelf door (de partyleader kan versnellen of blijven
   hangen). De partyleader kan ook **+30s** geven, een **ronde overslaan**,
   iemand **uit de kamer zetten** (🚪) of het partyleaderschap
   **overdragen** (👑) via de spelerslijst, en **rustige timers** (extra
   tijd, samen met de moeilijkheid logisch begrensd tot maximaal 1,75×
   de basistijd) aanzetten bij Leader.
8. **Tv aan tafel?** Open de tv-link uit de lobby (📺-kaart) op een groot
   scherm: `?tv=1&kamer=CODE`. De tv toont de lobby met QR-code, het spel
   groot in beeld, de uitslagen, het podium en het avondalbum — speelt
   zelf niet mee, neemt geen spelersplek in en ziet geen geheimen.
   Op het podium opent de partyleader het **📸 avondalbum**: de mooiste
   momenten van de avond (beste leugen, tekening, citaat, foto-finish,
   beste pin) één voor één op ieders scherm, met deelknop. Het album
   leeft alleen in deze kamer en wordt bij een nieuwe avond gewist.
9. **Tafel vol of alleen meekijken?** Wie als 13e binnenkomt (of op het
   startscherm 👻 publiek kiest) kijkt mee als publiek: chatten mag, en je
   stemt als geest mee met halve stem (publiek samen maximaal gewicht 2)
   bij de podium-stemming, het doorfluister-album en Meest waarschijnlijke….
   Bij de Blufquiz zijn geest-stemmen alleen zichtbaar. Zodra er een stoel
   vrij is, schuif je met één tik aan als speler.
10. Als partyleader regel je bij **👑 Partyleader** de wedstrijd (einddoel),
   per spel de speeltijd/teams en het klassement. Puntnaam, valuta en
   moeilijkheid staan bij ⚙️ Instellingen onder "Voor iedereen aan tafel".
   Alles slaat automatisch op.

## De 3 spellen van Frank

Waar ben ik? · Teken & Raad · Mr White. Andere spellen zijn verwijderd; alleen spellen die Frank aangeeft komen erbij.

## Historie: eerdere spellen

| Spel | Hoe het werkt |
|---|---|
| 🤥 **Blufquiz** | Verzin een nep-antwoord bij een zin, stem daarna op het echte antwoord. Wie in jouw bluf trapt, levert jou 500 punten op. Onthulling in fases: eerst de blufs, dan pas het echte antwoord. Eigen persoonlijke blufzinnen kan ook (antwoord alleen voor de auteur zichtbaar; auteur stemt niet mee). |
| 👉 **Meest waarschijnlijke…** | Wie aan tafel past het beste bij de vraag? De meeste stemmen winnen. |
| 🎚️ **Golflengte** | De zender ziet een geheime plek op een schaal (bijv. Koud ⟷ Heet) en geeft één hint; de rest zet een slider. Ruim gemist? Dan volgt een steal-kans: links of rechts van je slider voor +200. |
| 🗣️ **Zeg hetzelfde** | Iedereen schrijft één woord bij een categorie. Match met iemand = punten. |
| 😀 **Emoji-raadsel** | Welke zin zeggen deze emoji's? Snel goed is meer punten. |
| 🔗 **Doorfluistertekening** | Iedereen start een keten met een absurde zin (min. 4 spelers): teken de zin van een ander, de volgende schrijft wat hij ziet, maximaal 6 stappen. Daarna gaat het album open en stemt iedereen (publiek als geest) op de favoriete keten. |
| ⚔️ **Duel aan tafel** | Twee duelisten schrijven tegelijk het grappigste antwoord op een absurde opdracht (min. 3 spelers); de rest is jury en stemt anoniem op A of B. Winnaar scoort per jury-stem, jury met smaak scoort mee, publiek stemt als geest half mee. Iedereen duelleert om beurt. |
| 🎭 **Wie ben ik?** | Iedereen ziet jouw geheime identiteit, behalve jijzelf. Stel ja/nee-vragen aan tafel en raad wie je bent. |
| ↕ Hoger of Lager | Welke van de twee heeft het hoogste getal? |
| 🌍 Wereldraadsel | Drie aanwijzingen, vier antwoorden, één beroemde plek. |
| ✎ Teken & Raad | Eén tekent live, de rest raadt. |
| 🎯 Schat het! | Hoe dichter bij het echte getal, hoe meer punten. |
| 🌐 Waar ligt dit? | 360°-foto bekijken en een pin op de kaart zetten. Modus kiezen in de lobby: 🇳🇱 Nederland, 🇪🇺 Europa of 🌍 Wereld (eigen puntenschaal en kaartstart) plus niveau makkelijk/normaal/moeilijk. Alleen buitenplekken op wegen/pleinen/parken. Foto start klein en verscherpt; de volgende plek laadt alvast tijdens de onthulling. |
| ➗ Snelrekenen | Snel goed rekenen scoort het meest. |
| 🎨 Kleurenkwis | Welke kleur heeft de tekst (niet het woord)? |
| 📜 Spreekwoorden | Maak het Nederlandse spreekwoord af. |
| 🧠 Weetjes-quiz | Vier antwoorden, één goed, snelheid telt. |
| 🚦 Wachten op groen | Klik zodra het groen wordt; te vroeg is uit. |

Overal: realtime, punten per persoon (ook in teammodus), dubbele punten in de
laatste ronde, combo-bonussen, badges, emoji-reacties, groepschat en stemmen
op het volgende spel vanaf het podium. De score-strip legt elke ronde uit
(basis + ⭐ dubbel + 🔥 combo + 🚀 comeback = totaal), offline spelers staan
grijs met 💤-label in alle ranglijsten, niemand blijft hangen op een speler
die weg is, en tijdens het laatste avondspel blijft de stand verborgen
(geblurd) tot het finale-podium.

## Keuzes in deze ronde (fase 2+3)

- **Geen technische labels meer.** "Verbonden · spelmotor v2" en de
  "Nieuwe versie"-badge zijn weg; de status zegt gewoon
  "Verbonden ✓ klaar om te spelen". Versie-info staat netjes onderaan
  ⚙️ Instellingen.
- **Eén plek voor uiterlijk.** Thema, accentkleur, karakter, kleur, geluid,
  animaties en grote tekst staan samen bij ⚙️ Instellingen, met live voorbeeld,
  bewaard op het toestel (localStorage) en direct toegepast. Puntnaam,
  valuta en moeilijkheid gelden voor iedereen en staan daarom in een apart
  partyleader-blok op datzelfde scherm.
- **Leader navigeerbaar.** Leader-scherm is gegroepeerd
  (Wedstrijd / Per spel / Klassement) met snelknoppen, terugknop, grote
  tikdoelen en automatisch opslaan. De dode "teamindeling"-keuze is weg.
- **Alles past op één telefoonscherm.** Vaste app-shell van 100dvh:
  compacte kopbalk, flexibel contentgebied, reactiebalk en tabbalk
  onderaan. De pagina scrollt nooit; alleen interne lijsten mogen
  scrollen (chatgeschiedenis, spelers-/uitslaglijsten bij 12 spelers,
  podium-ranglijst). Lange schermen zijn heringedeeld: lobby met
  segmenten (Spelers / Stand / Eigen vragen) en chat als overlay,
  spellenbibliotheek als raster met categoriechips, partyleader- en
  Instellingen als accordeons, podium met Ranglijst/Stemmen.
  Geverifieerd op 360×740 en 390×844.
- **Showlaag.** Een presentator geeft grappige Nederlandse commentaren,
  confetti en geluid markeren goede antwoorden en het podium, de finale
  krijgt spotlight/tromgeroffel/fanfare/applaus, en via de chat kun je
  complimenten of plagerijen sturen. Rustige weergave en mute worden
  gerespecteerd.
- **🎲 Tafelkaarten.** Tussen de spellen door trek je via de chat (🎲) een
  kaart — 😂 Lach, 🍺 Proost, 🤥 Bluf, 💪 Durf of 🌷 Klazienaveen (60 kaarten).
  De Feesthal wijst automatisch iemand aan tafel aan; met één tik staat de
  kaart in de groepschat, zodat de hele tafel meedoet. Geen spel starten,
  geen punten, gewoon lach.
- **🎡 Rad van de tafel.** Kan de tafel niet kiezen? Draai via de chat (🎡)
  voor wie begint, welk van de 18 spellen er komt, of een taak voor iemand
  aan tafel (drankjes halen, bitterballen, proost op Klazienaveen). Met
  tromgeroffel en confetti; de uitkomst gaat met één tik naar de groepschat,
  zodat niemand eronderuit kan.
- **🏅 Eretitels van de avond.** Kleine ceremonie tussen de spellen door:
  kies iemand aan tafel en een smaak (🏆 Held, 😂 Lach, 🍺 Tafelheld of
  🎲 Verrassing), onthul met fanfare een eretitel — van "Legende van
  Klazienaveen" tot "Officieel snackbewaker tegen Bruno" (30 titels, nooit
  twee keer dezelfde) — en stuur hem naar de groepschat. De plezier-knoppen
  (💌 Compliment, 🎲 Tafelkaart, 🎡 Rad, 🏅 Eretitel) staan gelabeld in een
  balk onder de chatkop.
- **Flow als mobiele speler.** Startscherm: eerst naam/karakter, dan pas
  nieuwe avond of code (codeveld altijd zichtbaar, naam/karakter onthouden).
  Lobby: avondkaart + één grote spelknop. Spellen in vier categorieën, hele
  kaart tikbaar. Tabbalk onderin voor je duim. Dubbele kamercode-kaart weg.
- **Avondmodus boven losse potjes.** Reeks met tussenstanden en finale-titels;
  tijdens de avond ligt de reeks vast (geen stemronde tussendoor) en beslist
  de reeks het einde, niet het puntendoel. *Waar ligt dit?* zit bewust niet
  in de avondreeks (foto's ophalen kan traag zijn); los starten kan altijd.
- **Niemand wordt gestraft voor even weg zijn.** Alleen verbonden spelers
  tellen mee voor "iedereen klaar", pauze zet de klok stil, en wie
  halverwege aansluit doet de volgende ronde automatisch mee.
- **Kamer tot 12 spelers** (was 6), passend bij een volle tafel.
- Oranje identiteit + 🇳🇱 blijft de standaard; persoonlijke thema's
  (neon/tropisch/middernacht/goud) wijken alleen op je eigen telefoon af.

## Techniek

- Cloudflare Worker serveert pagina en API; Durable Objects + WebSockets
  beheren realtime kamers (verlopen na zes uur). Configuratie in `wrangler.toml`.
- `src/index.js` wordt gebouwd uit `src/onderdelen/*.js` via `node bouw.mjs`
  (reproduceerbaar). Wijzigingen altijd in de onderdelen én de gebouwde
  `src/index.js`; scriptversie in `feesthal-eindblok.js` bumpen bij
  clientwijzigingen. Client-scripts worden via `functie.toString()` geserveerd;
  de `__name`-helper in `jsResponse` moet blijven staan.
- Onderdelen: backend, pano (Waar ligt dit?), spellen-v4 (5 extra spellen),
  telefoon-layout, meer (stemmen/combo's), alles (moeilijkheid/badges/geluid),
  fix (persistentie van geheimen, host-overdracht), feest (vragenbank/valuta/
  oranje thema), **zaterdag** (6 nieuwe spellen + avondmodus + pauze),
  **ux** (flow, Instellingen, visuele afwerking), **verbeter**
  (join-link/QR, host-controls, onthullingsritme), **selectie**
  (keuze-zichtbaarheid), **features** (reactieregen, kamer op slot,
  eigen vragen), **eenscherm** (één-telefoonscherm-shell), **plezier** (presentator,
  confetti, complimenten/plagen, tafelkaarten, rad van de tafel, eretitels,
  finale-drama), **ronde-a** (timer-begrenzing, score-uitleg, offline-ranglijst,
  verborgen finale-stand, gefaseerde bluf-onthulling, extra content),
  **liquid** (liquid-glass thema's), **ronde-b** (lobby-voorprogramma,
  onboarding, onthullingschoreografie, presets, toegankelijkheid),
  **ronde-c** (geo-modi Nederland/Europa/Wereld + niveau, avondalbum met
  host-slideshow, tv-modus `?tv=1` alleen-lezen en server-side
  geredigeerd, progressieve hints bij Teken & Raad/Wereldraadsel),
  **ronde-d** (Doorfluistertekening, publiek/geest-stemmen met begrensd
  gewicht, geluidsmix met lobby-muziek en presentator-stem),
  **ronde-e** (Duel aan tafel: 2 duelisten + anonieme jury, extra
  content; bugfixes: golf-steal-scherm, dubbele punten alleen in de
  echte laatste ronde, Wereldraadsel-hint meteen door, briefing
  overslaan door de host), eindblok (routes).
- Geheimen (echte antwoorden, bluf-auteurs, golflengte-doel) staan alleen
  server-side in `data.secret` en gaan nooit mee in de status naar spelers.
- Vragenbank in `src/vragen.json` (gevuld; niet overschrijven).

## Tests

`npm test` (Node 22+) — 272 tests: Franks 3 spellen en lobby/UI end-to-end met gesimuleerde
spelers, avondmodus, pauze, profiel, capaciteit, client-render van elk spel
tegen een DOM-stub, UX-controles (labels, categorieën, geen badge) en
layout-contracten voor de één-scherm-UI (geen paginascroll, alleen
interne lijsten scrollen, tikdoelen ≥44px).
Nieuwe spellen volgen [het game-engine-contract](docs/GAME_ENGINE.md).

## Echte Street View (Waar ben ik?)

Beste gratis keuze: **Mapillary** als hoofdroute. Geen
betaalmethode nodig, alleen een gratis client-token. De server
zoekt per gecureerde buitenplek (wegen/pleinen) het
dichtstbijzijnde Mapillary-360°-beeld (max. 200 m); spelers
kunnen daarna echt door de straat bewegen met pijlen en
sequence-navigatie. Geen dekking, API-fout of geen token:
automatische terugval op de gecureerde Panoramax/Wikimedia
360°-foto's. Modi Nederland/Europa/Wereld, pin, score en
onthulling blijven hetzelfde; panorama en kaart wisselen
om-en-om groot.

Zo zet Frank Mapillary aan:
1. Maak een gratis Mapillary-account en registreer een
   applicatie in het developer-dashboard
   (mapillary.com/dashboard/developers).
2. Kopieer het **client-token** (begint met `MLY|`). Niet het
   client-secret gebruiken.
3. Zet in Cloudflare Workers bij de Feesthal-worker een secret
   `MAPILLARY_CLIENT_TOKEN` met dat token en deploy opnieuw.
   Nooit in GitHub of chat zetten.
4. In het spel onder Leader staat dan "Echte Street View:
   Actief via Mapillary (gratis)".

Let op: MapillaryJS heeft het alleen-lezen client-token in de
browser nodig; de config-route geeft het alleen mee als de
Mapillary-route actief is. Er staan geen adreslabels in beeld
en spelers krijgen alleen een beeld-id, geen coördinaten van
het antwoord. Mapillary-beelden zijn CC BY-SA 4.0; attributie
blijft zichtbaar en de maker staat bij de onthulling.

Google blijft als optie klaar: met `GOOGLE_MAPS_API_KEY` +
`STREETVIEW_ROUTE=js` gebruikt het spel de Maps JavaScript API
(adres/weglabels uit, dekking per plek gecontroleerd, foto als
fallback). Dat vraagt een Google Cloud-project met
betaalmethode. Zonder `STREETVIEW_ROUTE=js` wint Mapillary van
de Google Embed-route, omdat Embed adres/labels toont die de
plek verraden.
