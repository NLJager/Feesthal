// Liquid UI-ronde (scriptversie p, Frank 28-12): geen vink bij
// gekozen karakter + grotere karakters op startscherm, lobby als
// echte tafel waar scrollen mag met vaste balken, volledige
// kleurthema's die het hele UI omkleuren, liquid-glass stijl.
// Spelschermen blijven één scherm zonder scrollen.
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const wortel = new URL("..", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "feesthal-liquid-"));
cpSync(join(wortel, "bouw.mjs"), join(tmp, "bouw.mjs"));
cpSync(join(wortel, "src/onderdelen"), join(tmp, "src/onderdelen"), { recursive: true });
cpSync(join(wortel, "src/vragen.json"), join(tmp, "src/vragen.json"));
execFileSync(process.execPath, ["bouw.mjs"], { cwd: tmp, stdio: "pipe" });
const worker = (await import(pathToFileURL(join(tmp, "src/index.js")))).default;
const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
async function haal(pad) {
  const res = await worker.fetch(new Request("https://x" + pad), env);
  assert.equal(res.status, 200, pad);
  return res.text();
}
const js = await haal("/liquid.js?v=20261228p");

test("bouwvolgorde: liquid als allerlaatste client-laag; versie p; route", async () => {
  const bouw = readFileSync(join(wortel, "bouw.mjs"), "utf8");
  assert.ok(bouw.indexOf("feesthal-liquid.js") > bouw.indexOf("feesthal-plezier.js"));
  assert.ok(bouw.indexOf("feesthal-liquid.js") < bouw.indexOf("feesthal-eindblok.js"));
  const pagina = await haal("/");
  assert.ok(pagina.includes("/liquid.js?v=20261228p"));
  assert.ok(!pagina.includes("20261228o"), "geen oude scriptversie o meer");
  assert.ok(pagina.indexOf("/liquid.js") > pagina.indexOf("/plezier.js"),
    "liquid als laatste script");
  assert.ok(js.startsWith("var __name="), "__name-helper aanwezig");
  assert.doesNotThrow(() => new Script(js), "syntactisch geldig");
});

test("startscherm: geen vink bij gekozen karakter, karakters groter", () => {
  assert.match(js, /#setup button\.avatar-choice\.selected::after\{content:none!important/,
    "vink-badge weg op startscherm");
  assert.match(js, /#setup \.avatar-choice \.portrait\{width:clamp\(42px/,
    "karakterportretten groter");
  assert.match(js, /#setup button\.avatar-choice\{min-height:78px/,
    "karaktertegels groter");
  assert.match(js, /#setup button\.avatar-choice\.selected\{[^}]*0 0 0 3px #fff/,
    "selectie blijft onmiskenbaar via ring");
});

test("lobby scrollt, spelscherm niet, balken blijven bereikbaar", () => {
  assert.match(js, /\[data-inroom\]:not\(\[data-ingame\]\) #lobby\{[^}]*overflow-y:auto!important/,
    "lobby mag scrollen (Frank expliciet)");
  assert.ok(!/\[data-ingame\] #lobby\{[^}]*overflow-y:auto/.test(js),
    "in-game geen lobby-scroll; spelscherm blijft één scherm");
  assert.match(js, /#lbList,[\s\S]{0,300}overflow:visible!important/,
    "klassement volledig zichtbaar in scrollgebied, niet afgesneden");
  assert.match(js, /\.player-name\{[^}]*white-space:normal!important/,
    "namen niet afkappen");
  assert.match(js, /#reactBar,\s*html body\[data-inroom\]:not\(\[data-ingame\]\) \.tabs\{flex:none\}/,
    "reactie- en tabbalk vast onderaan in de shell");
});

test("echte lobby: tafel met stoelen, kroon, vrije stoelen, deel/QR", () => {
  for (const stuk of ["lqTafelKaart", "lqTafelBlad", "lq-stoel", "lq-kroon",
    "Vrije stoel", "Aan tafel", "lqTafelDeel", "tekenTafel", "stoelPositie"]) {
    assert.ok(js.includes(stuk), stuk + " aanwezig");
  }
  assert.match(js, /Math\.min\(12,Math\.max\(6,spelers\.length\+2\)\)/,
    "stoelen tot 12, lege stoelen als uitnodiging");
  assert.match(js, /p\.host\?"Partyleader/, "host herkenbaar aan tafel");
  assert.match(js, /p\.connected\?"Aan tafel":"Even weg"/, "klaar/online-status zichtbaar");
});

test("volledige thema's kleuren hele UI om, oude accentkeuze weg", () => {
  for (const id of ["oranje", "paars", "ijs", "groen", "roze", "goud"]) {
    assert.ok(js.includes(`id:"${id}"`), "thema " + id);
    if (id !== "oranje") {
      assert.ok(js.includes(`[data-liquid-thema="${id}"]`), "CSS-vars voor " + id);
    }
  }
  assert.match(js, /--lq-a:#ff8c1a/, "oranje is standaard");
  assert.match(js, /background:[\s\S]{0,200}var\(--lq-a\)/, "achtergrond volgt thema");
  assert.match(js, /button:not\(\.avatar-choice\)[\s\S]{0,300}var\(--lq-b\)/,
    "knoppen volgen thema");
  assert.match(js, /data-lq-thema/, "thema-keuze met preview in Uiterlijk");
  assert.match(js, /lq-mini/, "preview-mock in themakaart");
  assert.match(js, /accenten\.style\.display="none"/,
    "oude alleen-knopkleur-keuze vervangen");
  assert.match(js, /localStorage\.setItem\("feesthal-voorkeuren"/,
    "thema onthouden per toestel");
  assert.match(js, /neon:"paars"/, "oude thema-ids gemigreerd");
});

test("liquid glass: blur, transparantie, glans, reduced-motion", () => {
  assert.match(js, /backdrop-filter:blur\(14px\) saturate\(160%\)/, "glas-blur op kaarten/balken");
  assert.match(js, /inset 0 1px 0 rgba\(255,255,255,\.45\)/, "glans-highlight");
  assert.match(js, /prefers-reduced-motion:reduce\)\{[^}]*backdrop-filter:none/,
    "reduced-motion zet blur uit");
});
