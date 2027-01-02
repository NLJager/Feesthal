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
  assert.deepEqual(scripts, ["/app.js?v=20261230dc&r=20270102dq"]);
});

test("cs: bundel bevat alle lagen in volgorde, AL laatste, onthult daarna", async () => {
  const eindblok = lees("feesthal-eindblok.js");
  const lagen = eindblok.match(/const APP_LAGEN=\[([^\]]+)\]/)[1].split(",");
  assert.ok(lagen.length >= 70, "alle lagen in bundel: " + lagen.length);
  assert.equal(lagen.at(-1), "RONDE_AL_JS", "AL echt laatste laag");
  assert.equal(lagen.at(-2), "RONDE_DQ_JS", "DQ na gameflow, onder renderfoutgrens");
  assert.equal(lagen.at(-3), "GAMEFLOW_JS", "gameflow vóór DQ");
  assert.equal(lagen.at(-4), "RONDE_DP_JS", "DP vóór gameflow");
  assert.equal(lagen.at(-5), "RONDE_DO_JS", "DO vóór DP");
  assert.equal(lagen.at(-6), "RONDE_DL_JS", "DL vóór DO");
  assert.equal(lagen.at(-7), "RONDE_DJ_JS", "DJ vóór DL");
  assert.equal(lagen.at(-8), "RONDE_DI_JS", "DI vóór DJ");
  assert.equal(lagen.at(-9), "RONDE_DH_JS", "DH vóór DI");
  assert.equal(lagen.at(-10), "RONDE_DG_JS", "DG vóór DH");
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
