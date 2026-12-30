// Ronde BE: geo-cooldown over kamers heen (host-localStorage
// + geoVermijd naar server), onthulling synchroon op
// servertijd (ca). Alleen 3 spellen, geen TV.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

test("ronde-be geserveerd met versie ca, geen tv", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-be.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/ronde-be\.js\?v=20261230cn/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-be.js?v=20261230cn"), {})).text();
  assert.match(js, /fhGeoGezienV1/);
  assert.match(js, /geoVermijd/);
  assert.match(js, /Onthulling/);
  assert.match(js, /__fhServerNu/);
  assert.match(js, /prefers-reduced-motion/);
  assert.match(js, /__name/);
  assert.doesNotMatch(js, /tv=1/);
  // Alleen Franks 3 spellen in de onthullings-badge.
  assert.match(js, /"pano","draw","mrwhite"/);
});

test("server mijdt host-cooldown, begrensd en veilig", () => {
  const pano = readFileSync(
    new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");
  assert.match(pano, /p\.geoVermijd/);
  assert.match(pano, /typeof x==="string"&&x\.length<=300/);
  assert.match(pano, /slice\(0,30\)/);
  assert.match(pano, /fetchPanoDeck\(this\.roundsFor\("pano"\),modus,rcKeuze\.panoNiveau,vermijd\)/);
  assert.match(pano, /slice\(-60\)/);
});
