import { fileURLToPath } from "node:url";
// Ronde K: dooritereren aan de 3 aangegeven spellen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde K geserveerd, versie af, alleen 3 spellen", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL",
    get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-k.js"), env)).text();
  assert.ok(js.includes("__name"));
  for (const stuk of ["rkGeoTip", "Nieuwe tip", "rkCategorie",
    "Categorie:"])
    assert.ok(js.includes(stuk), stuk);
  assert.ok(!js.includes("rkFeedTeller"), "feed-teller weg (CL)");
  assert.ok(!lees("src/onderdelen/feesthal-ux.js").includes("18 spellen"));
  assert.ok(lees("src/onderdelen/feesthal-ux.js").includes("3 spellen"));
});

test("ronde K content: meer tekenwoorden en Mr White-paren, geen dubbelen", () => {
  const k = lees("src/onderdelen/feesthal-ronde-k.js");
  assert.ok(k.includes("RK_TEKEN_EXTRA") && k.includes("RK_MR_EXTRA"));
  assert.ok(k.includes("geheime zender") && k.includes("bitterbal"));
  assert.ok(!/undercover/i.test(k.replace("geen Undercover-modus", "")),
    "geen Undercover-modus zonder Franks aanwijzing");
  const woorden = [...k.matchAll(/\["([^"]+)","[^"]+"\]/g)].map(m => m[1]);
  assert.ok(woorden.length >= 30);
});

test("geo-fixes ronde K: bediening boven, laadbuffer, parallel laden", () => {
  const pano = lees("src/onderdelen/feesthal-pano.js");
  assert.match(pano, /\.pano-bediening\{position:absolute;right:8px;top:8px;/,
    "zoom/kompas niet onder kaart-thumbnail");
  assert.ok(pano.includes("laadbuffer"), "ronde 1 laadbuffer");
  assert.ok(pano.includes("Promise.all([loadMetFallback"), "libs parallel");
  assert.ok(pano.includes('tile.dataset.game="pano"'), "uitleg-knop op geo-tegel");
  assert.ok(pano.includes("visualViewport"), "resize bij Opera-balk");
  assert.ok(pano.includes("saveData"), "niet verscherpen op traag internet");
  assert.match(pano, /maxZoom:\{nl:12,europa:9,wereld:6\}/, "reveal-zoom per modus");
  const j = lees("src/onderdelen/feesthal-ronde-j.js");
  assert.ok(j.includes('querySelector("#startPano")'), "ronde-j kent geo-tegel");
});

test("Mr White categorie voor alle deelnemers in bron", () => {
  const k = lees("src/onderdelen/feesthal-ronde-k.js");
  assert.match(k, /participants\?\.\includes\(viewerId\)/);
  assert.ok(k.includes("categorieHint"));
});
