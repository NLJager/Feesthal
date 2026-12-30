import { fileURLToPath } from "node:url";
// Ronde H (scriptversie ac): oudjaar-modus (aftelbanner,
// proost, oudjaar-vragen, middernacht-viering) en scherm
// wakker houden via Wake Lock met schakelaar in Uiterlijk.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");
const rondeH = lees("src/onderdelen/feesthal-ronde-h.js");
const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
const bouw = lees("bouw.mjs");
const index = lees("src/index.js");

test("oudjaar-modus: alleen op oudjaar/nieuwjaar of testmodus", () => {
  assert.ok(rondeH.includes('params.get("oudjaar")==="1"'),
    "testmodus via ?oudjaar=1");
  assert.ok(rondeH.includes("nu.getMonth()===11&&nu.getDate()===31"),
    "31 december");
  assert.ok(rondeH.includes("nu.getMonth()===0&&nu.getDate()===1"),
    "1 januari");
  assert.ok(rondeH.includes("rhOudjaar") && rondeH.includes("rhKlok"),
    "aftelbanner met klok");
  assert.ok(rondeH.includes("setInterval(tik,500)"), "live aftellen");
  assert.ok(rondeH.includes("s<=10"), "laatste 10 seconden groot aftellen");
  assert.ok(rondeH.includes("Gelukkig nieuwjaar"), "middernacht-viering");
  assert.ok(rondeH.includes("rhProost") && rondeH.includes("rhVraag"),
    "proost- en vraagknop");
  assert.ok(rondeH.includes("laatsteProost<5000"),
    "proost-spam begrensd");
  assert.ok((rondeH.match(/Oudjaar-vraag/g) || []).length >= 8,
    "minstens 8 oudjaar-vragen");
});

test("scherm wakker houden: Wake Lock met schakelaar", () => {
  assert.ok(rondeH.includes('navigator.wakeLock.request("screen")'),
    "Wake Lock aanvragen");
  assert.ok(rondeH.includes("feesthal-wakker"),
    "keuze onthouden per apparaat");
  assert.ok(rondeH.includes("visibilitychange"),
    "lock vernieuwen bij terugkeer naar tabblad");
  assert.ok(rondeH.includes("rhWakkerKnop"), "schakelaar in Uiterlijk");
  assert.ok(rondeH.includes("aria-pressed"), "stand leesbaar voor schermlezers");
});

test("ronde H bedraad: bouw, route en scriptversie ac", () => {
  assert.ok(bouw.includes('"feesthal-ronde-h.js"'), "in bouwvolgorde");
  assert.ok(eindblok.includes('"/ronde-h.js"'), "route bestaat");
  assert.ok(eindblok.includes("RONDE_H_JS"), "client-script geserveerd");
  assert.ok(eindblok.includes("20261230dc"), "scriptversie ac");
  assert.ok(!eindblok.includes("20261228ab"), "oude versie weg");
  assert.ok(index.includes("RONDE_H_JS"), "in gebouwde index");
  assert.ok(index.includes("20261230dc"), "versie ac in index");
});
