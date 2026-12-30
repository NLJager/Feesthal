import { fileURLToPath } from "node:url";
// Ronde J: beginnerslaag + discussiefase Mr White + bijna-hint +
// solo geo. Zie ITERATIES-3-SPELLEN.md (10 iteraties per spel).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("beginnerslaag: uitleg, stappen, banner, ?-knop per spel", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL",
    get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-j.js"), env)).text();
  assert.ok(js.includes("__name"), "helper aanwezig");
  for (const stuk of ["Zo werkt het", "Begrepen, spelen", "1 Kijk rond",
    "2 Zet pin", "Jij tekent", "lettervakjes", "Houd je kaart ingedrukt",
    "Praat aan tafel", "Stem geheim", "rjHelp", "feesthal-uitleg"])
    assert.ok(js.includes(stuk), stuk);
});

test("iteratielog: minstens 10 iteraties per spel", () => {
  const log = lees("ITERATIES-3-SPELLEN.md");
  for (const spel of ["Waar ben ik?", "Teken & Raad", "Mr White"])
    assert.ok(log.includes(spel), spel);
  assert.ok((log.match(/^10\./gm) || []).length >= 3, "10e iteratie per spel");
});

test("Mr White discussiefase en draw bijna-hint in bron", () => {
  const i = lees("src/onderdelen/feesthal-ronde-i.js");
  assert.ok(i.includes("mrNaarDiscussie"));
  assert.ok(i.includes("Praat erover aan tafel"));
  assert.ok(i.includes("klaar om te stemmen"));
  assert.ok(i.includes("Bijna!"));
  const pano = lees("src/onderdelen/feesthal-pano.js");
  assert.ok(pano.includes("Alleen oefenen mag ook"));
});
