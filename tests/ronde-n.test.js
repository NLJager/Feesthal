import { fileURLToPath } from "node:url";
// Ronde N+O (scriptversie ak): automatische feestdag-aanpassingen
// (christelijke feestdagen in Nederland + Sinterklaas), met
// aanloopfases: na Kerst direct aftellen naar Oud en Nieuw.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");
const rondeN = lees("src/onderdelen/feesthal-ronde-n.js");
const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
const bouw = lees("bouw.mjs");
const index = lees("src/index.js");

// Computus onafhankelijk narekenen
function pasen(j) {
  const a=j%19,b=Math.floor(j/100),c=j%100,d=Math.floor(b/4),e=b%4,
    f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
    h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
    l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
    maand=Math.floor((h+l-7*m+114)/31), dag=((h+l-7*m+114)%31)+1;
  return `${j}-${String(maand).padStart(2,"0")}-${String(dag).padStart(2,"0")}`;
}

test("computus klopt voor bekende Paasdata", () => {
  assert.equal(pasen(2026), "2026-04-05");
  assert.equal(pasen(2027), "2027-03-28");
  assert.equal(pasen(2025), "2025-04-20");
  assert.ok(rondeN.includes("const pasen=j=>"), "computus in client");
  assert.ok(rondeN.includes("plus(p,-2)"), "Goede Vrijdag = Pasen-2");
  assert.ok(rondeN.includes("plus(p,39)"), "Hemelvaart = Pasen+39");
  assert.ok(rondeN.includes("plus(p,49)") && rondeN.includes("plus(p,50)"),
    "Pinksteren = Pasen+49/+50");
});

test("alle feestdagen aanwezig met banner en decor, zonder knoppen", () => {
  for (const f of ["kerst","advent","sinterklaas","driekoningen",
    "goedvrijdag","pasen","hemelvaart","pinksteren","oudennieuw"]) {
    assert.ok(rondeN.includes(f+":{") || rondeN.includes(f+": {"),
      f+" gedefinieerd");
  }
  assert.ok(rondeN.includes("md(12,24)") && rondeN.includes("md(12,25)")
    && rondeN.includes("md(12,26)"), "Kerst 24-26 dec");
  assert.ok(rondeN.includes("md(1,6)"), "Driekoningen 6 jan");
  assert.ok(rondeN.includes("adventStart"), "Advent-berekening");
  assert.ok(rondeN.includes("rnFeest") && !rondeN.includes("rnVraag")
    && !rondeN.includes("rnGroet"), "banner zonder vraag/groet-knoppen (Henk de Hausmeister doet starters)");
  assert.ok(rondeN.includes("rnDecor"), "decoratie");
  assert.ok(rondeN.includes("prefers-reduced-motion"),
    "decoratie respecteert reduced-motion");
  assert.ok(rondeN.includes('body[data-effects="off"]'),
    "decoratie uit bij effecten uit");
});

test("punt-eenheid-suggestie per feestdag, niet opdringen", () => {
  assert.ok(rondeN.includes("oliebollen"), "oliebollen met oudjaar");
  assert.ok(rondeN.includes("pepernoten"), "pepernoten met Sinterklaas");
  assert.ok(rondeN.includes("paaseitjes"), "paaseitjes met Pasen");
  assert.ok(rondeN.includes("Tip voor de partyleader"),
    "alleen suggestie, geen dwang");
});

test("aan/uit-schakelaar en datum-simulatie", () => {
  assert.ok(rondeN.includes("feesthal-feestdagen"), "keuze onthouden");
  assert.ok(rondeN.includes("rnSchakel") && rondeN.includes("aria-pressed"),
    "schakelaar in Uiterlijk");
  assert.ok(rondeN.includes('params.get("feestdag")'),
    "?feestdag=... simulatie voor Frank");
});

test("ronde N bedraad: bouw, route en scriptversie ak", () => {
  assert.ok(bouw.includes('"feesthal-ronde-n.js"'), "in bouwvolgorde");
  assert.ok(eindblok.includes('"/ronde-n.js"'), "route bestaat");
  assert.ok(eindblok.includes("RONDE_N_JS"), "client-script geserveerd");
  assert.ok(eindblok.includes("20261230dc"), "scriptversie ak");
  assert.ok(!eindblok.includes("20261228ai"), "oude versie weg");
  assert.ok(index.includes("RONDE_N_JS"), "in gebouwde index");
});

test("aanloopfases: dagen ernaartoe leven mee", () => {
  assert.ok(rondeN.includes('inAanloop(new Date(j,11,31),4,"oudennieuw")'),
    "27-30 dec: aanloop oud en nieuw");
  assert.ok(rondeN.includes("Aftellen naar Oud en Nieuw!"));
  assert.ok(rondeN.includes("aanloopKop") && rondeN.includes("aanloopSub"),
    "eigen aanloopteksten");
  assert.ok(rondeN.includes("dagenTot"), "aftellen in dagen");
  assert.ok(rondeN.includes('params.get("datum")'), "datum-simulatie");
});
