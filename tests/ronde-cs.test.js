// Ronde CS — FOUC: geen flitsen van oude opmaak bij eerste laad.
// Pagina serveert één gebundeld /app.js (alle lagen, AL laatste)
// en toont tot dan alleen het laadscherm; daarna fh-klaar.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

test("cs: pagina heeft laadscherm en precies één script (de bundel)", async () => {
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /id="fhSplash"/);
  assert.match(pagina, /html:not\(\.fh-klaar\) main\{visibility:hidden\}/);
  const scripts = [...pagina.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(scripts, ["/app.js?v=20261230dc&r=20261230df"]);
});

test("cs: bundel bevat alle lagen in volgorde, AL laatste, onthult daarna", async () => {
  const eindblok = lees("feesthal-eindblok.js");
  const lagen = eindblok.match(/const APP_LAGEN=\[([^\]]+)\]/)[1].split(",");
  assert.ok(lagen.length >= 70, "alle lagen in bundel: " + lagen.length);
  assert.equal(lagen.at(-1), "RONDE_AL_JS", "AL echt laatste laag");
  assert.equal(lagen.at(-2), "GAMEFLOW_JS", "gameflow onder de renderfoutgrens");
  assert.equal(lagen.at(-3), "RONDE_DC_JS", "DC vóór gameflow");
  assert.equal(lagen.at(-4), "RONDE_DB_JS", "DB vóór DC");
  assert.equal(lagen.at(-5), "RONDE_DA_JS", "DA vóór DB");
  assert.equal(lagen.at(-6), "RONDE_CZ_JS", "CZ vóór DA");
  const res = await worker.fetch(new Request("https://x/app.js?v=20261230dc"), {});
  assert.equal(res.status, 200);
  assert.match(res.headers.get("cache-control"), /immutable/);
  const js = await res.text();
  assert.match(js, /crCss/, "CR-laag in bundel");
  assert.match(js, /alHerstelScherm/, "AL-laag in bundel");
  assert.ok(js.indexOf("crCss") < js.indexOf("alHerstelScherm"), "CR vóór AL in bundel");
  assert.match(js, /fh-klaar/, "onthulling na alle lagen");
  assert.ok(js.lastIndexOf("fh-klaar") > js.indexOf("alHerstelScherm"));
});
