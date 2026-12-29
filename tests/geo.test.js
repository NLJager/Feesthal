// Geo-ronde 28-12: om-en-om groot, één bedieningsset, fullscreen
// vragen, en alleen buitenlocaties op wegen/pleinen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pano = readFileSync(new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");
const eenscherm = readFileSync(new URL("../src/onderdelen/feesthal-eenscherm.js", import.meta.url), "utf8");
const eindblok = readFileSync(new URL("../src/onderdelen/feesthal-eindblok.js", import.meta.url), "utf8");

test("geo-locaties: gecureerd, alleen buiten, geen interieurs", () => {
  const m = pano.match(/const PANO_PLEKKEN=(\[[\s\S]*?\n\]);/);
  assert.ok(m, "PANO_PLEKKEN bestaat");
  const plekken = JSON.parse(m[1]);
  assert.ok(plekken.length >= 39, `minstens 39 plekken, kreeg ${plekken.length}`);
  const binnen = /interior|indoor|inside|museum|church|cathedral|kapelle|kirche|basilika|zimmer|hauptraum|biblioteca|aerial|drone|dji/i;
  // Visueel gecontroleerd buiten, ondanks het woord in de bestandsnaam
  // (haven, museumingang buiten, kerkplein met begraafplaats).
  const buitenOndanksNaam = /Museumshafen_Leer|Entrance_of_Page_Museum|Flemendorf|Museumplein/;
  const gezien = new Set();
  for (const p of plekken) {
    assert.ok(!binnen.test(p.name + " " + p.img) || buitenOndanksNaam.test(p.img), `geen binnenplek: ${p.name}`);
    assert.match(p.img, /^https:\/\/(thumb\.wikimedia\.org|panoramax\.)/, "wikimedia/panoramax-thumb");
    assert.ok(Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180, "coördinaten geldig");
    assert.ok(p.name && p.credit && p.creditUrl, "naam + credit aanwezig");
    const sleutel = p.lat.toFixed(3) + "," + p.lon.toFixed(3);
    assert.ok(!gezien.has(sleutel), `geen dubbele plek ${sleutel}`);
    gezien.add(sleutel);
  }
  // Geen willekeurige zoekopdracht meer die interieurs kan opleveren
  assert.ok(!/generator:"search"/.test(pano), "geen Commons-zoekopdracht in deck");
  // Ronde C: elke plek heeft regio + niveau, NL-plekken bestaan
  for (const p of plekken) {
    assert.ok(["nl", "europa", "wereld"].includes(p.regio), `regio geldig: ${p.name}`);
    assert.ok([1, 2, 3].includes(p.niveau), `niveau geldig: ${p.name}`);
    if (p.regio === "nl") assert.ok(p.lat > 50.7 && p.lat < 53.6 && p.lon > 3.3 && p.lon < 7.3, `NL-coördinaten: ${p.name}`);
  }
  assert.ok(plekken.filter(p => p.regio === "nl").length >= 2, "minstens 2 NL-plekken");
  assert.ok(plekken.filter(p => p.regio !== "wereld").length >= 30, "Europa-pool ruim genoeg");
  assert.match(pano, /function panoPool\(modus,niveau\)/, "deck per modus/niveau");
  assert.match(pano, /schaalKm:60/, "NL-puntenschaal");
  assert.match(pano, /schaalKm:700/, "Europa-puntenschaal");
  assert.match(pano, /volgendeImg/, "volgende locatie preloaden");
  assert.match(pano, /1280px-/, "klein starten, dan verscherpen");
  assert.match(pano, /loadScene\("hoog"/, "verscherpen met behoud van kijkrichting");
});

test("geo: panorama en kaart om-en-om groot", () => {
  assert.match(pano, /id="panoStage" data-modus="pano"/, "stage met modus");
  assert.match(pano, /function zetModus\(m\)/, "wissel-functie");
  assert.match(pano, /#panoStage\[data-modus="pano"\] #panoMapWrap/, "kaart klein als foto groot is");
  assert.match(pano, /#panoStage\[data-modus="kaart"\] #panoViewWrap/, "foto klein als kaart groot is");
  assert.match(pano, /transition:top \.38s/, "vloeiende animatie");
  assert.match(pano, /panoNaarKaart/, "handmatige wisselknop naar kaart");
  assert.match(pano, /panoNaarFoto/, "handmatige wisselknop naar foto");
  assert.match(pano, /kaartTikOnderdruk/, "eerste tik op kleine kaart zet geen pin");
  assert.match(pano, /zetModus\("kaart"\)/, "onthulling maakt kaart groot");
  assert.ok(!/Kaart groot/.test(pano), "oude Kaart-groot-knop weg");
});

test("geo: één bedieningsset, compact kompas", () => {
  assert.match(pano, /showZoomCtrl:false/, "pannellum-zoom uit (geen dubbele +/−)");
  assert.match(pano, /compass:false/, "pannellum-kompas uit");
  assert.match(pano, /id="panoNoord"/, "eigen compact kompas");
  assert.equal((pano.match(/id="panoZoomIn"/g) || []).length, 1, "één zoom-in knop");
  assert.ok(!/Sleep om rond te kijken, knijp of gebruik/.test(pano), "lange instructie weg");
  assert.doesNotMatch(pano, /Tik op de kaart voor je pin/, "hulptekst weg (Frank 29-12)");
});

test("fullscreen: vragen op start, knop in kamer/spel, keuze onthouden", () => {
  assert.match(eenscherm, /requestFullscreen/, "Fullscreen API");
  assert.match(eenscherm, /esFsVraag/, "vraag-banner op startscherm");
  assert.match(eenscherm, /Volledig scherm\?/, "vraagtekst");
  assert.match(eenscherm, /fh-volledig-scherm/, "keuze onthouden in localStorage");
  assert.match(eenscherm, /maakKnop\(document\.querySelector\("\.brand"\)\)/, "knop op startscherm");
  assert.match(eenscherm, /maakKnop\(document\.getElementById\("codeBar"\)\)/, "knop in kamer/spelscherm");
  assert.match(eenscherm, /fullscreenchange/, "label bijwerken bij wissel");
  assert.match(eenscherm, /lukt niet in deze browser/, "fallback-uitleg");
});

test("scriptversie gebumpt", () => {
  assert.match(eindblok, /20261229cb/);
  assert.ok(!/20261228v/.test(eindblok));
  assert.match(eindblok, /\/ronde-c\.js\?v=20261229cb/);
});
