import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/index.js";

test("ronde-ag geserveerd versie be: start/join privé, geen auto-join bij typen", async () => {
  const js = await (await worker.fetch(
    new Request("https://feesthal.test/ronde-ag.js?v=20261228bj"), {}, {})).text();
  new Script(js.replace(/^var __name.*$/m, ""));
  // Code privé na verlaten: veld leeg, ?kamer= uit URL, vak dicht.
  assert.match(js, /searchParams\.delete\("kamer"\)/);
  assert.match(js, /history\.replaceState/);
  assert.match(js, /classList\.remove\("rz-join-open"\)/);
  // Handmatig typen sanitizet maar joint niet vanzelf.
  assert.match(js, /stopPropagation\(\)/);
  assert.match(js, /replace\(\/\[\^A-HJ-NP-Z\]\/g,""\)\.slice\(0,4\)/);
  assert.doesNotMatch(js, /joinRoom\(\)/);
  // Naam leeg: focus + fout, geen dode knop.
  assert.match(js, /Vul eerst je spelersnaam in/);
  // Karakterkeuze onmiskenbaar + labels wrappen.
  assert.match(js, /aria-pressed/);
  assert.match(js, /avatar-choice\.selected\{[^}]*outline:3px/);
  assert.match(js, /white-space:normal!important/);
  const pagina = await (await worker.fetch(
    new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, /\/ronde-ag\.js\?v=20261228bj/);
  assert.doesNotMatch(pagina, /20261228be/);
  // Startscherm: één host- en één join-pad, geen code vooraf.
  assert.equal((pagina.match(/id="create"/g) || []).length, 1);
  assert.equal((pagina.match(/id="showJoin"/g) || []).length, 1);
  assert.equal((pagina.match(/id="join"/g) || []).length, 1);
  assert.doesNotMatch(pagina, /id="roomcode"[^>]*value=/);
});
