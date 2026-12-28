// Ronde M (28-12, Frank: "Ga door"): pinch-zoom zigzag, zoom-reset
// per ronde, meer NL-geo-plekken, beginners-polish.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");
const kop = lees("00-kop.js");
const rondeI = lees("feesthal-ronde-i.js");
const pano = lees("feesthal-pano.js");
const eindblok = lees("feesthal-eindblok.js");

test("teken: pinch tekent geen zigzaglijn (alleen eerste vinger tekent)", () => {
  assert.match(kop, /vingers\.size>1\)\{stopLijn\(\);return\}/,
    "tweede vinger stopt de lijn i.p.v. mee te tekenen");
  assert.match(kop, /e\.pointerId!==actief\)return/,
    "alleen de actieve vinger voegt punten toe");
  assert.match(kop, /vingers\.delete\(e\.pointerId\)/,
    "vingers worden bij loslaten opgeruimd");
});

test("teken: zoom reset per ronde, pan begrensd, zoom naar midden", () => {
  assert.match(rondeI, /zoomRonde!==rondeSleutel/,
    "nieuwe ronde/tekenaar reset de zoom");
  assert.match(rondeI, /zoom=\{s:1,x:0,y:0\}/, "zoom terug naar normaal");
  assert.match(rondeI, /Math\.max\(w-w\*zoom\.s,zoom\.x\)/,
    "pan kan het bord niet uit beeld schuiven");
  assert.match(rondeI, /w\/2-\(w\/2-zoom\.x\)/,
    "zoomknoppen zoomen naar het midden, niet de hoek");
});

test("geo: meer NL-plekken, visueel gecontroleerd buiten", () => {
  const m = pano.match(/const PANO_PLEKKEN=(\[[\s\S]*?\n\]);/);
  const plekken = JSON.parse(m[1]);
  assert.ok(plekken.length >= 76, `minstens 76 plekken, kreeg ${plekken.length}`);
  const nl = plekken.filter(p => p.regio === "nl");
  assert.ok(nl.length >= 13, `minstens 13 NL-plekken, kreeg ${nl.length}`);
  for (const naam of ["Buikslotermeerplein, Amsterdam-Noord",
                      "Museumplein, Amsterdam",
                      "Grachtenbrug, Amsterdam"])
    assert.ok(nl.some(p => p.name === naam), `NL-plek aanwezig: ${naam}`);
});

test("beginners: Mr White-tegel zonder jargon", () => {
  assert.match(rondeI, /4–12 spelers · hints \+ stemmen · ±15 min/);
  assert.ok(!/3 woorden · ±15 min/.test(rondeI), "verwarrende tegeltekst weg");
});

test("scriptversie ah", () => {
  assert.match(eindblok, /20261228bj/);
  assert.ok(!/20261228ag/.test(eindblok));
});
