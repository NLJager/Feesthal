// Ronde AL: finale foutgrens. Regressie voor "De spelweergave
// liep vast" (Franks screenshots 28-12): één throw in één van
// de 40+ render-lagen verving het hele spelscherm en sloeg
// latere lagen (lobbytafel) over. Nu: laatste laag vangt op,
// laatst goede scherm blijft staan, spelers altijd zichtbaar.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import worker from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

test("ronde-al is de laatste clientlaag en geserveerd", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.indexOf("feesthal-ronde-al.js") > bouw.indexOf("feesthal-ronde-ak.js"),
    "al na ak in bouwvolgorde");
  assert.ok(bouw.indexOf("feesthal-ronde-al.js") < bouw.indexOf("feesthal-eindblok.js"),
    "al vóór eindblok");
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  const scripts = [...pagina.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.match(scripts.at(-1),/\/app\.js\?v=20261230dc/,"bundel is enige script, lagenvolgorde in ronde-cs");
  assert.match(scripts.at(-1),/\/app\.js\?v=20261230dc/,"bundel is enige script, lagenvolgorde in ronde-cs");
  const js = await (await worker.fetch(
    new Request("https://x" + scripts.at(-1)), {})).text();
  assert.match(js, /alHerstelScherm/);
  assert.match(js, /__fhRenderFouten/);
});

test("kop-handler wist het spelscherm nooit meer bij een fout", () => {
  const kop = lees("00-kop.js");
  assert.doesNotMatch(kop, /spelweergave liep vast/);
  assert.match(kop, /Feesthal-schermfout/);
  assert.match(kop, /__fhLaatsteRenderfout/);
});

// Minimale DOM om alleen de AL-laag te draaien bovenop een
// gooiende binnenlaag (zoals een kapotte eerdere ronde).
function laadAl() {
  const registry = new Map();
  class El {
    constructor() { this.children = []; this.style = {}; this._html = ""; }
    set id(v) { this._id = v; registry.set(v, this); }
    get id() { return this._id || ""; }
    set innerHTML(v) { this._html = String(v); }
    get innerHTML() { return this._html; }
    prepend(e) { this.children.unshift(e); }
    appendChild(e) { this.children.push(e); return e; }
    querySelector() { return null; }
    addEventListener() {}
  }
  const document = {
    getElementById: id => registry.get(id) || null,
    createElement: () => new El(),
    head: new El(), body: new El(),
  };
  const gc = new El(); gc.id = "gameContent";
  gc.innerHTML = "<div>Goed spelscherm</div>";
  const home = new El(); home.id = "panel-home";
  const sandbox = {
    document, console: { error() {} }, escapeHtml: s => String(s),
    location: { reload() {} }, setTimeout, clearTimeout,
    renderState() { throw new Error("kapotte laag"); },
    renderGame() { throw new Error("kapotte laag"); },
    addMessage() { throw new Error("kapotte laag"); },
    paintDrawStroke() { throw new Error("kapotte laag"); },
    clearDrawCanvas() { throw new Error("kapotte laag"); },
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const src = lees("feesthal-ronde-al.js");
  const fn = src.match(/function rondeAlClient\(\)\{[\s\S]*\r?\n\}\r?\nconst RONDE_AL_JS/)[0]
    .replace(/\r?\nconst RONDE_AL_JS$/, "");
  vm.runInContext(fn + "\nrondeAlClient();", sandbox);
  return { sandbox, gc, home, registry };
}

test("gooiende laag: geen throw naar buiten, goed scherm blijft staan", () => {
  const { sandbox, gc } = laadAl();
  const state = { players: [{ name: "Frank", host: true, connected: true }],
    game: { id: "pano" } };
  assert.doesNotThrow(() => sandbox.renderState(state));
  assert.doesNotThrow(() => sandbox.renderGame({ id: "draw" }));
  assert.doesNotThrow(() => sandbox.addMessage({ name: "Henk", text: "hoi" }));
  assert.doesNotThrow(() => sandbox.paintDrawStroke({ points: [[0, 0]] }));
  assert.equal(gc.innerHTML, "<div>Goed spelscherm</div>",
    "laatst goede scherm niet vervangen door vastloop-scherm");
  assert.equal(sandbox.__fhRenderFouten(), 4);
  assert.match(sandbox.__fhLaatsteRenderfout, /kapotte laag/);
});

test("lobby: spelers zichtbaar ook als een laag gooit", () => {
  const { sandbox, home } = laadAl();
  const state = { game: null, players: [
    { name: "Kroegbaas Koos", host: true, connected: true },
    { name: "Michelle", host: false, connected: true }] };
  assert.doesNotThrow(() => sandbox.renderState(state));
  const nood = home.children[0];
  assert.ok(nood, "nood-spelersstrip geplaatst");
  assert.match(nood.innerHTML, /Kroegbaas Koos/);
  assert.match(nood.innerHTML, /Michelle/);
});
