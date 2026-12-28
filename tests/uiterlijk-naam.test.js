// Frank: "Instellingen menu heet uiterlijk."
// Het menu heeft één naam voor spelers: Uiterlijk (tab + kop).
// Leader heet Leader. Geen dubbele namen als
// "Uiterlijk & voorkeuren" of "Partyleader-instellingen".
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

async function haal(pad) {
  const res = await worker.fetch(new Request("https://x" + pad), {});
  assert.equal(res.status, 200, pad);
  return res.text();
}

test("menu heet Uiterlijk: tab en kop, geen dubbele naam", async () => {
  const ux = await haal("/ux.js?v=20261228bh");
  assert.match(ux, /lookTab\.textContent="🎨 Uiterlijk"/);
  assert.match(ux, /<h2>🎨 Uiterlijk<\/h2>/);
  assert.doesNotMatch(ux, /Uiterlijk (&amp;|&) voorkeuren/);
  assert.doesNotMatch(ux, /Partyleader-instellingen/);
  assert.match(ux, /kop\.textContent="👑 Leader"/);
});

test("geen zichtbare Instellingen-menuverwijzingen meer", async () => {
  const pagina = await haal("/");
  assert.match(pagina, /\/ux\.js\?v=20261228bh/);
  assert.doesNotMatch(pagina, /Algemene spelinstellingen|Instellingen per spel|Sfeerinstellingen/);
  const liquid = await haal("/liquid.js?v=20261228bh");
  assert.doesNotMatch(liquid, /kan hier instellingen wijzigen/);
  const rondeB = await haal("/ronde-b.js?v=20261228bh");
  assert.doesNotMatch(rondeB, /aria-label","Instellingen als presets"/);
  assert.match(rondeB, /aria-label","Avond-preset"/);
});
