import { fileURLToPath } from "node:url";
// Ronde P (scriptversie al): meer tekenwoorden en Mr White-paren,
// beginnershulp bij pin zetten, raad-feed en hintregel.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde P content; hulpbalken weg (CL)", () => {
  const p = lees("src/onderdelen/feesthal-ronde-p.js");
  assert.ok(p.includes("RP_TEKEN_EXTRA"), "extra tekenwoorden");
  assert.ok(p.includes("chocoladeletter"), "Nederlands tafelwoord");
  assert.ok(p.includes("RP_MR_EXTRA"), "extra Mr White-paren");
  assert.ok(!p.includes("rpPinHulp"), "pin-hulpbalk weg (CL)");
  assert.ok(!p.includes("rpRaadHulp"), "raad-hulpbalk weg (CL)");
  assert.ok(!p.includes("rpHintHulp"), "hint-hulpbalk weg (CL)");
});

test("ronde P bedraad: bouw, route en scriptversie al", async () => {
  const bouw = lees("bouw.mjs");
  const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
  const index = lees("src/index.js");
  assert.ok(bouw.includes('"feesthal-ronde-p.js"'), "in bouwvolgorde");
  assert.ok(eindblok.includes('"/ronde-p.js"'), "route bestaat");
  assert.ok(eindblok.includes("20261230dc"), "scriptversie al");
  assert.ok(!eindblok.includes("20261228ak"), "oude versie weg");
  assert.ok(index.includes("RONDE_P_JS"), "in gebouwde index");
  const pagina = await (await worker.fetch(
    new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"), "in pagina");
  const js = await (await worker.fetch(
    new Request("https://x/ronde-p.js?v=20261230dc"), {})).text();
  assert.ok(!js.includes("rpPinHulp"), "ronde-p.js zonder hulpbalken (CL)");
});
