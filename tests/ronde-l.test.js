import { fileURLToPath } from "node:url";
// Ronde L: audit-fixes Mr White + Teken & Raad.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde L geserveerd, versie ag", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL",
    get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-l.js"), env)).text();
  assert.ok(js.includes("__name"));
  for (const stuk of ["riKlok", "aantalWhites", "Mr Whites",
    "drawColor", "bewaard", "has(#riKaart)"])
    assert.ok(js.includes(stuk), stuk);
});

test("Mr White audit-fixes in bron", () => {
  const i = lees("src/onderdelen/feesthal-ronde-i.js");
  assert.ok(i.includes("aantalWhites:aantalWhite"));
  assert.ok(i.includes("norm.includes(woordNorm)"), "hintcheck beide richtingen");
  assert.ok(i.includes("this.mr.paar"), "partnerwoord bekend");
  assert.ok(!i.includes("norm===partner"), "partnerwoord wint niet (ronde N)");
  assert.ok(i.includes("!(g.guessFeed||[]).length"), "woord wisselen niet na pogingen");
  assert.ok(i.includes("this.strokes.length<150"), "vullen telt mee voor limiet");
  const liquid = lees("src/onderdelen/feesthal-liquid.js");
  assert.ok(liquid.includes("riHintInput") && liquid.includes("riRaadInput"),
    "Mr White-typen behoudt focus");
});
