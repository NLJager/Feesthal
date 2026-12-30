import { fileURLToPath } from "node:url";
// Ronde S (scriptversie an): instellingen herontwerp.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde S: rustig menu, één onderwerp tegelijk", () => {
  const s = lees("src/onderdelen/feesthal-ronde-s.js");
  for (const titel of ["Jij", "Uiterlijk", "Geluid en trillen", "Feestdagen", "Kamer"])
    assert.ok(s.includes(`titel:"${titel}"`), titel);
  assert.ok(s.includes("rs-menu") && s.includes("← Terug"));
  // Oude chip-balk verborgen, menu vervangt hem
  assert.ok(s.includes('":scope > .es-segment"'));
});

test("ronde S: geen reactiebalk bij instellingen", () => {
  const s = lees("src/onderdelen/feesthal-ronde-s.js");
  assert.ok(s.includes("body.rs-instellingen #reactBar{display:none!important}"));
  assert.ok(s.includes('"panel-look"') && s.includes('"panel-admin"'));
  // Alleen tabbalk-ruimte onder instellingen
  assert.ok(s.includes("padding-bottom:calc(70px + 16px)"));
});

test("ronde S: kleedkamer-spiegel, verfpalet-preview, kalender", () => {
  const s = lees("src/onderdelen/feesthal-ronde-s.js");
  assert.ok(s.includes("rsSpiegel") && s.includes("Zo zien de anderen jou aan tafel"));
  assert.ok(s.includes("rsPreview") && s.includes("Zo ziet de lobby"));
  assert.ok(s.includes("rs-kalender") && s.includes("Sinterklaas")
    && s.includes("Pinksteren"));
  // Verdwaalde blokken naar hun onderwerp
  assert.ok(s.includes('$("rdMix")') && s.includes('$("rhWakker")')
    && s.includes('$("rnSchakel")'));
});

test("ronde S: feestdag-aanloop kort, geen 20 dagen", () => {
  const n = lees("src/onderdelen/feesthal-ronde-n.js");
  assert.ok(n.includes('inAanloop(new Date(j,11,5),7,"sinterklaas")'));
  assert.ok(n.includes("tot(new Date(j,11,25))<=9"));
  assert.ok(n.includes('inAanloop(p,2,"pasen")'));
  assert.ok(!n.includes(",14,\"sinterklaas\")"));
});

test("ronde S: beginners-uitleg één keer, sluiten is gezien", () => {
  const j = lees("src/onderdelen/feesthal-ronde-j.js");
  assert.ok(!j.includes("markeer(g.id);toonUitleg(g.id)")); // ronde AA: pas gezien bij sluiten
  assert.ok(j.includes("e.target===ov"));
});

test("ronde S: worker serveert ronde-s.js versie an", async () => {
  const pagina = await (await worker.fetch(
    new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(
    new Request("https://x/ronde-s.js"), {})).text();
  assert.ok(js.includes("rs-instellingen") && js.includes("__name"));
});
