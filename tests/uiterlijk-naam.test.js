// Frank, correctie: het instellingenmenu moet NIET Uiterlijk
// heten. Het bevat ook Jij, geluid, feestdagen en kamer, dus
// de naam is Instellingen. Uiterlijk is alleen het
// subonderdeel voor thema/kleuren. Leader heet Leader.
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

async function haal(pad) {
  const res = await worker.fetch(new Request("https://x" + pad), {});
  assert.equal(res.status, 200, pad);
  return res.text();
}

test("menu heet Instellingen: tab en kop, Uiterlijk is subonderdeel", async () => {
  const ux = await haal("/ux.js?v=20261230ct");
  assert.match(ux, /lookTab\.textContent="⚙️ Instellingen"/);
  assert.match(ux, /<h2>⚙️ Instellingen<\/h2>/);
  assert.doesNotMatch(ux, /lookTab\.textContent="🎨 Uiterlijk"/);
  assert.doesNotMatch(ux, /Uiterlijk (&amp;|&) voorkeuren/);
  assert.doesNotMatch(ux, /Partyleader-instellingen/);
  assert.match(ux, /kop\.textContent="👑 Leader"/);
  assert.match(ux, /<h3>🌈 Uiterlijk<\/h3>/, "thema-sectie heet Uiterlijk");
  const rondeS = await haal("/ronde-s.js?v=20261230ct");
  assert.match(rondeS, /titel:"Uiterlijk",sub:"Thema, kleuren en landen/);
});

test("verwijzingen naar het menu zeggen Instellingen", async () => {
  const pagina = await haal("/");
  assert.match(pagina, /\/app\.js\?v=20261230ct/);
  const rondeB = await haal("/ronde-b.js?v=20261230ct");
  assert.match(rondeB, /regel je bij ⚙️ Instellingen/);
  assert.doesNotMatch(rondeB, /regel je bij 🎨 Uiterlijk/);
  const rondeN = await haal("/ronde-n.js?v=20261230ct");
  assert.match(rondeN, /\(in Instellingen\)/);
  assert.doesNotMatch(rondeN, /\(in Uiterlijk\)/);
});
