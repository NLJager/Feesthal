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

test("onthulling: fitBounds op eindmaat, niet op thumbnail", () => {
  // Bundel di (Frank, Android+iPhone): grijze vlakken
  // boven/onder de onthullingskaart, kaart niet
  // beeldvullend. Oorzaak: drawReveal deed direct
  // fitBounds(padding 30) terwijl de kaart nog als
  // thumbnail (23%x62) in de .38s modus-transitie zat;
  // Leaflet rekende met die gecachete maat, zoom zakte
  // naar het minimum en de wereldkaart werd lager dan
  // het scherm. invalidateSize daarna herstelde niets.
  assert.doesNotMatch(pano, /fitBounds\(L\.latLngBounds\(pts\),\{padding:\[30,30\]/,
    "geen directe fitBounds met vaste padding in drawReveal");
  // fitReveal: eerst invalidate op eindmaat, dan fitten
  // met overlay-padding (pill boven, sheet onder).
  const fit = pano.match(/function fitReveal\(\)\{[\s\S]*?\n \}/);
  assert.ok(fit, "fitReveal bestaat");
  assert.match(fit[0], /invalidateSize\(\{animate:false\}\)/,
    "eerst hermeten op de echte stage-maat");
  assert.match(fit[0], /paddingTopLeft:\[18,padBoven\]/);
  assert.match(fit[0], /paddingBottomRight:\[18,padOnder\]/);
  assert.match(fit[0], /\$\("panoResults"\)/,
    "onder-padding meet de resultaten-sheet");
  assert.match(fit[0], /sr\.height-140/,
    "padding begrensd: nooit de hele stage opeten");
  assert.match(fit[0], /maxZoom:\{nl:12,europa:9,wereld:6\}/,
    "zoom-caps per modus blijven");
  // drawReveal bewaart punten en fit pas na de transitie
  // (430ms > .38s), direct alleen als kaart al vol is.
  assert.match(pano, /P\.revealPts=pts;/);
  assert.match(pano, /wr\.height>=sr\.height\*0\.9\)fitReveal\(\)/,
    "direct fitten alleen als kaart al beeldvullend is");
  assert.match(pano, /!P\.revealUserMoved\)\s*\n?\s*fitReveal\(\);\s*\n?\s*\},430\)/,
    "fit na de modus-transitie, tenzij speler zelf bewoog");
  // Sheet eerst renderen, dan pas fitten (padding-meting).
  assert.match(pano, /renderReveal\(g\);\s*\n\s*if\(P\.map&&!P\.revealDrawn\)drawReveal\(g\);/);
  // Resize tijdens onthulling (balk/draaien) fit opnieuw,
  // maar eigen beweging van de speler wint altijd.
  assert.match(pano, /P\.g\?\.revealed&&P\.revealDrawn&&!P\.revealUserMoved/,
    "panoResize fit opnieuw bij maatwijziging");
  assert.match(pano, /addEventListener\("pointerdown",markeer\)/);
  assert.match(pano, /addEventListener\("wheel",markeer/);
  // Rekensom oud vs nieuw (iPhone 390x660, sheet ~180px):
  // oud effectief 62-60=2px hoog -> zoom minimum -> grijs.
  // nieuw effectief >= 660-64-(180+82+10)=324px -> echte fit.
  assert.ok(62 - 30 - 30 <= 2, "oud: thumbnail-fit was onmogelijk");
  assert.ok(660 - 64 - 272 >= 300, "nieuw: ruime effectieve hoogte");
});
