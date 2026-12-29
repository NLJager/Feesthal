// Ronde AP: professionele party-UX (Jackbox/Kahoot/skribbl/
// GeoGuessr-lessen): stappenbalk, "Nu doen:"-balk per spel,
// score-delta, focus/touch/reduced-motion.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

test("ronde-ap bedraad vóór al en geserveerd", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.indexOf("feesthal-ronde-ap.js") > bouw.indexOf("feesthal-ronde-ak.js"));
  assert.ok(bouw.indexOf("feesthal-ronde-ap.js") < bouw.indexOf("feesthal-ronde-al.js"),
    "ap vóór al zodat de foutgrens laatste blijft");
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/ronde-ap\.js\?v=20261229ch/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-ap.js?v=20261229ch"), {})).text();
  assert.match(js, /Nu doen:/);
  assert.match(js, /apStappen/);
});

test("ap dekt alle 3 spellen en lobby in Nu doen", () => {
  const src = lees("feesthal-ronde-ap.js");
  for (const id of ["pano", "draw", "mrwhite", "podium"])
    assert.match(src, new RegExp(`g\\.id==="${id}"`), id);
  assert.match(src, /Deel de code of QR/);
  assert.match(src, /aria-live/);
  assert.match(src, /prefers-reduced-motion/);
  assert.match(src, /focus-visible/);
  assert.match(src, /ap-delta/);
  assert.doesNotMatch(src, /startHigher|startBluf|quiz/i,
    "geen oude spellen in ap");
});
