import { fileURLToPath } from "node:url";
// Ronde U (scriptversie ap): Franks screenshots + lobby 2 schermen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");
const u = () => lees("src/onderdelen/feesthal-ronde-u.js");

test("ronde U: code leesbaar, compacte knoppen, geen afkapping", () => {
  const t = u();
  assert.ok(t.includes("width:40px!important"));
  assert.ok(t.includes("overflow:visible!important;text-overflow:clip!important"));
  assert.ok(t.includes("#cbNum{letter-spacing:3px!important}"));
});

test("ronde U: karaktertegels zonder glitch, labels heel", () => {
  const t = u();
  assert.ok(t.includes("button.avatar-choice.selected{transform:none!important}"));
  assert.ok(t.includes(".avatar-grid{gap:8px!important"));
  assert.ok(t.includes("white-space:normal!important"));
});

test("ronde U: reactiebalk minder emoji, wel bier en duimpje", () => {
  const t = u();
  assert.ok(t.includes('const EMO=["👏","🔥","😂","🎉","🍺","👍"]'));
  assert.ok(t.includes('FT_REACTIES.push("🍺")'));
  assert.ok(t.includes("flex:1 1 0!important;min-width:0!important"));
});

test("ronde U: één fullscreen-knop, geen dubbel kruisje", () => {
  const t = u();
  assert.ok(t.includes("body[data-inroom] .brand .es-fs-knop{display:none!important}"));
  assert.ok(t.includes("body:not([data-inroom]) #codeBar{display:none!important}"));
});

test("ronde U: lobby 2 schermen, snap, switch, tafel-interactie", () => {
  const t = u();
  assert.ok(t.includes("scroll-snap-type:y proximity"));
  assert.ok(t.includes("ruSwitchKnop") && t.includes("ru-puntjes"));
  assert.ok(t.includes("Proost, ") && t.includes("High-five"));
  assert.ok(t.includes("plTafelkaartKnop") && t.includes("plRadKnop"));
  assert.ok(t.includes("rbPollKnop"));
  assert.ok(t.includes("lq-vrij"));
});

test("ronde U: auditfixes niet-host, reactiebalk, preview, Kamer", () => {
  const t = u();
  assert.ok(t.includes("#panel-admin .rs-menu button"));
  assert.ok(t.includes("body[data-ingame].rs-instellingen #reactBar"));
  assert.ok(t.includes("#uxPreview{display:none!important}"));
  assert.ok(t.includes('includes("Kamer")'));
});

test("ronde U: worker serveert ronde-u.js versie ap", async () => {
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-u.js"), {})).text();
  assert.ok(js.includes("ruSwitch") && js.includes("__name"));
});
