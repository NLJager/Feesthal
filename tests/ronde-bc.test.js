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
  assert.match(pagina, /\/app\.js\?v=20261230dc/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bc.js?v=20261230dc"), {})).text();
  assert.match(js, /Tafeltraining/);
  assert.match(js, /9 korte vragen/);
  assert.match(js, /Er zijn meerdere mogelijke landen; taal is een startpunt/);
  assert.match(js, /Tel onafhankelijke aanwijzingen, geen herhalingen/);
  assert.doesNotMatch(js, /Je ziet: links rijden, Engelse borden en een rode dubbeldekker/);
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
    new Request("https://x/ronde-bc.js?v=20261230dc"), {})).text();
  assert.match(js, /!state\.game/);
  assert.match(js, /g\.meekijken/);
  assert.match(js, /fhOefenWeg/);
  assert.match(js, /fhSchaduwStreak/);
});

test("Pano-training beloont combinatie van onafhankelijke aanwijzingen", async () => {
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bc.js?v=20261230dc"), {})).text();
  assert.match(js, /data-bc-oefen-kop/);
  assert.match(js, /aria-valuenow/);
  assert.match(js, /Een andere categorie geeft meer extra informatie/);
  assert.match(js, /Je shortlist opnieuw wegen en je gok aanpassen/);
  assert.match(js, /fhOefenWeg/);
  assert.doesNotMatch(js, /.send\(/);
});
