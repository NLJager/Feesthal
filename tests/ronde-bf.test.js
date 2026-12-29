// Ronde BF: locatiegeheugen wissen in Instellingen (cb).
// Alleen lokaal, dubbele bevestiging, geen TV, geen server.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

test("ronde-bf geserveerd met versie cb, geen tv", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-bf.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/ronde-bf\.js\?v=20261229cf/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bf.js?v=20261229cf"), {})).text();
  assert.match(js, /fhGeoGezienV1/);
  assert.match(js, /panel-look/);
  assert.match(js, /Locatiegeheugen wissen/);
  assert.match(js, /Zeker weten\? Tik nog eens/);
  assert.match(js, /removeItem/);
  assert.match(js, /__name/);
  assert.doesNotMatch(js, /tv=1/);
  // Puur lokaal: geen serververkeer vanuit deze ronde.
  assert.doesNotMatch(js, /fetch\(|WebSocket|send\(/);
});
