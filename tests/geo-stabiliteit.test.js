// Geo-stabiliteit (Waar ben ik?) — parallelle bugjacht 28-12.
// P0: meldGeladen riep zichzelf aan en stuurde nooit panoGeladen,
// waardoor elke ronde de volle 15s laadbuffer wachtte voor de klok
// startte. Plus: klok onzichtbaar (p.eyebrow wordt in-game
// verborgen), kaart/pannellum-creatie zonder vangnet, stale
// platte-fallback die een nieuwe ronde kon overschrijven, en
// reveal die de speler telkens terug naar de kaart dwong.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const pano = readFileSync(
  new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");

test("geo-klok: meldGeladen stuurt panoGeladen, één keer per ronde", () => {
  const m = pano.match(/function meldGeladen\(\)\{[\s\S]*?\n \}/);
  assert.ok(m, "meldGeladen bestaat");
  assert.match(m[0], /send\("panoGeladen"\)/, "stuurt echt naar de server");
  assert.doesNotMatch(m[0], /meldGeladen\(\)\s*\n/, "geen recursie meer");
  // Gedrag: simuleer de functie met stubs.
  const gestuurd = [];
  let P = { key: "ronde1" };
  const meldingen = new Set();
  const send = t => gestuurd.push(t);
  const meldGeladen = eval(`(function(){ ${m[0]}; return meldGeladen; })()`);
  meldGeladen(); meldGeladen(); meldGeladen();
  assert.deepEqual(gestuurd, ["panoGeladen"], "één melding per ronde");
  P = { key: "ronde2" };
  meldGeladen();
  assert.equal(gestuurd.length, 2, "nieuwe ronde meldt opnieuw");
});

test("geo-klok: offline melding mag opnieuw geprobeerd worden", () => {
  assert.match(pano, /catch\(e\)\{meldingen\.delete\(sleutel\)\}/,
    "bij send-fout wordt de sleutel vrijgegeven");
});

test("geo-klok zichtbaar en reveal-tekst blijft staan", () => {
  assert.match(pano, /id="panoClock" class="pano-klok"/,
    "geen eyebrow-klasse (die wordt in-game verborgen)");
  assert.match(pano, /#panoClock\{position:absolute/,
    "klok expliciet zichtbaar");
  assert.match(pano, /if\(!el\|\|!P\|\|P\.g\.revealed\)return/,
    "interval wist de reveal-puntenregel niet");
  assert.match(pano, /klokTik\(\);P\.clock=setInterval\(klokTik,500\)/,
    "klok direct tonen, niet pas na een seconde");
});

test("geo laden: geen zwart scherm bij CDN/WebGL-fouten", () => {
  assert.match(pano, /typeof L==="undefined"\|\|!L\.map/,
    "Leaflet-ontbreken geeft retry, geen crash");
  assert.match(pano, /try\{P\.map=L\.map\(/,
    "kaart-creatie in try/catch");
  assert.match(pano, /catch\(e\)\{platteViewer\(img,k\);return\}/,
    "pannellum-creatie-fout valt terug op platte foto");
  assert.match(pano, /function platteViewer\(img,k\)\{\s*\n\s*if\(!P\|\|\(k&&P\.key!==k\)\)return;/,
    "stale fallback overschrijft nieuwe ronde niet");
  assert.match(pano, /let beslist=false;/,
    "foto-timeout en onerror schuiven niet dubbel door");
});

test("geo swap/pin/reveal stabiel op Opera-maten", () => {
  assert.match(pano, /\[60,200,420\]\.forEach/,
    "invalidateSize tijdens en na de swap-transitie");
  assert.match(pano, /kaartTikOnderdruk<900/,
    "eerste tik op thumbnail zet ook bij trage tik geen pin");
  assert.match(pano, /if\(!P\|\|!P\.map\|\|typeof L==="undefined"\)return;/,
    "setPin zonder kaart crasht niet");
  assert.match(pano, /if\(!a\|\|!P\|\|!P\.map\|\|P\.revealDrawn\)return;/,
    "reveal pas markeren als hij echt getekend kan worden");
  assert.match(pano, /try\{P\.map\.fitBounds/,
    "fitBounds veilig bij één punt");
  assert.match(pano, /if\(!P\.revealModusGezet\)\{P\.revealModusGezet=true;zetModus\("kaart"\)\}/,
    "reveal maakt kaart één keer groot, foto blijft bereikbaar");
});
