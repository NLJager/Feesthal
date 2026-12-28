// UX-laag: logische labels, Uiterlijk & voorkeuren, categorieën, geen badge.
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/index.js";

const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
async function haal(pad) {
  const res = await worker.fetch(new Request("https://x" + pad), env);
  assert.equal(res.status, 200, pad);
  return res.text();
}

test("pagina laadt ux.js met nieuwe versie, selectie en features als laatste", async () => {
  const pagina = await haal("/");
  assert.ok(pagina.includes("/ux.js?v=20261228ai"));
  assert.ok(pagina.indexOf("/ux.js") > pagina.indexOf("/zaterdag.js"), "ux na zaterdag");
  assert.ok(pagina.indexOf("/verbeter.js") > pagina.indexOf("/ux.js"), "verbeter na ux");
  const js = await haal("/ux.js");
  assert.ok(js.startsWith("var __name="));
  assert.doesNotThrow(() => new Script(js));
});

test("geen 'Nieuwe versie'-badge meer in de client-scripts", async () => {
  for (const naam of ["pano", "extras", "telefoon", "meer", "alles", "feest", "zaterdag", "ux", "verbeter"]) {
    const js = await haal(`/${naam}.js`);
    assert.ok(!js.includes("Nieuwe versie:"), `${naam}.js heeft geen versie-badge`);
    assert.ok(!js.includes("versieBadge\"") || naam === "ux", `${naam}.js maakt geen badge`);
  }
});

test("ux vervangt technische labels door begrijpelijke status", async () => {
  const js = await haal("/ux.js");
  assert.match(js, /Verbonden ✓ klaar om te spelen/);
  assert.match(js, /spelmotor/, "herkent het oude technische label om het te vervangen");
  assert.match(js, /Maximaal 12 spelers/);
  assert.match(js, /roomCodeFooter/, "dubbele kamercode-kaart wordt verborgen");
});

test("Uiterlijk & voorkeuren bundelt karakter, kleur, thema, geluid en animaties", async () => {
  const js = await haal("/ux.js");
  for (const stuk of ["Uiterlijk &amp; voorkeuren", "panel-look", "uxThemas", "uxAccenten",
                      "uxKleuren", "uxAvatars", "uxGeluid", "uxAnimaties", "uxGroot",
                      "feesthal-voorkeuren", "localStorage"]) {
    assert.ok(js.includes(stuk), `ux.js bevat ${stuk}`);
  }
  // Partyleader-keuzes voor iedereen verhuizen naar hetzelfde scherm
  assert.match(js, /uxHostBlok/);
  assert.match(js, /Voor iedereen aan tafel/);
});

test("instellingen gegroepeerd met terugknop en automatisch opslaan", async () => {
  const js = await haal("/ux.js");
  for (const stuk of ["Terug naar de lobby", "🏆 Wedstrijd", "🎮 Per spel", "🧹 Klassement",
                      "✓ Opgeslagen", "teamControl"]) {
    assert.ok(js.includes(stuk), `ux.js bevat ${stuk}`);
  }
});

test("spellenbibliotheek in categorieën met alle 16 spellen", async () => {
  const js = await haal("/ux.js");
  for (const cat of ["Bluf & stemmen", "Kennis & schatten", "Snelheid & reflex", "Creatief & kijken"]) {
    assert.ok(js.includes(cat), `categorie ${cat}`);
  }
  const zat = await haal("/zaterdag.js");
  for (const spel of ["Blufquiz", "Meest waarschijnlijke", "Golflengte", "Zeg hetzelfde", "Emoji-raadsel"]) {
    assert.ok(zat.includes(spel), `spel ${spel}`);
  }
});

test("startscherm: naam/karakter eerst en code altijd zichtbaar", async () => {
  const js = await haal("/ux.js");
  assert.match(js, /feesthal-naam/, "naam wordt onthouden");
  assert.match(js, /joinBox\.classList\.remove\("hidden"\)/, "code-invoer niet verstopt");
  assert.match(js, /Start een nieuwe spelavond/);
});
