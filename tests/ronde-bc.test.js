// Ronde BC: lobby-oefenmoment, schaduwvoorspelling voor
// meekijkers, tap-gevoel (by). Client-only, geen DO-verkeer.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

test("ronde-bc geserveerd met versie by, geen tv", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-bc.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/ronde-bc\.js\?v=20261229cc/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bc.js?v=20261229cc"), {})).text();
  assert.match(js, /Even oefenen/);
  assert.match(js, /Waar ben ik\?/);
  assert.match(js, /Teken & Raad/);
  assert.match(js, /Mr White/);
  assert.match(js, /Schaduwvoorspelling/);
  assert.match(js, /touch-action:manipulation/);
  assert.match(js, /prefers-reduced-motion/);
  assert.match(js, /__name/);
  assert.doesNotMatch(js, /tv=1/);
  // Client-only: geen serveracties vanuit deze laag.
  assert.doesNotMatch(js, /send\(/);
});

test("oefenmoment alleen in lobby, schaduw alleen meekijkers", async () => {
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bc.js?v=20261229cc"), {})).text();
  assert.match(js, /!state\.game/);
  assert.match(js, /g\.meekijken/);
  assert.match(js, /fhOefenWeg/);
  assert.match(js, /fhSchaduwStreak/);
});
