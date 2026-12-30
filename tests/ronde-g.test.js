import { fileURLToPath } from "node:url";
// Ronde G (scriptversie ab): dubbele preset-chips weg (geluid/thema
// alleen nog in Uiterlijk), Leader-controls echt disabled voor
// niet-hosts, flaky blufquiz-test onderzocht (stabiel).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");
const rondeB = lees("src/onderdelen/feesthal-ronde-b.js");
const liquid = lees("src/onderdelen/feesthal-liquid.js");
const ux = lees("src/onderdelen/feesthal-ux.js");
const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
const index = lees("src/index.js");

test("presetblok: geen dubbele geluid/thema-chips meer", () => {
  assert.ok(!rondeB.includes("data-rb-thema"), "thema-chips weg uit presets");
  assert.ok(!rondeB.includes("rbGeluidChip"), "geluid-chip weg uit presets");
  assert.ok(!rondeB.includes("Alleen op jouw telefoon"),
    "dubbele sectiekop weg");
  assert.ok(rondeB.includes("data-rb-preset") && rondeB.includes("data-rb-tempo")
    && rondeB.includes("data-rb-pittig"), "echte presets blijven");
  assert.ok(rondeB.includes("Je eigen geluid en uiterlijk regel je bij ⚙️ Instellingen"),
    "verwijzing naar de ene logische plek");
  assert.ok(ux.includes('id="uxGeluid"'), "geluid blijft in Uiterlijk");
  assert.ok(liquid.includes("data-lq-thema"), "thema's blijven in Uiterlijk");
});

test("Leader-controls disabled voor niet-hosts, navigatie blijft", () => {
  assert.ok(liquid.includes('kaart.querySelectorAll("button,input,select,textarea")'),
    "alle controls in Leader-kaart geraakt");
  assert.ok(liquid.includes("c.disabled=!me?.host"),
    "uit voor niet-host, aan voor host");
  assert.ok(liquid.includes("Alleen de partyleader kan dit wijzigen"),
    "uitleg bij uitgeschakelde controls");
  assert.ok(liquid.includes('classList?.contains("ux-terug")'),
    "terugknop blijft werken");
  assert.ok(liquid.includes("lqLeaderMelding"), "melding blijft zichtbaar");
});

test("scriptversie ac overal (ronde H) in gebouwde index", () => {
  assert.ok(eindblok.includes("20261230dc"));
  assert.ok(!eindblok.includes("20261228ab"));
  assert.ok(index.includes("20261230dc"));
  assert.ok(!index.includes("data-rb-thema"), "gebouwde index zonder dubbele chips");
});
