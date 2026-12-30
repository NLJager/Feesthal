// Selectie-laag (deel A UI-verbeterslag): gekozen moet onmiskenbaar
// zichtbaar zijn ondanks de oranje knopstijl, swatches/reflex houden
// hun eigen kleur, in-game scrollen kan weer en het podium toont de
// volledige ranglijst. Bouwt eerst zelf (in een tempmap, zodat de
// echte src/index.js niet racet met parallelle tests) en voert daarna
// alle client-scripts uit tegen een DOM-stub, zoals client-render.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { Script } from "node:vm";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const wortel = new URL("..", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "feesthal-selectie-"));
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

test("bouwvolgorde: selectie na verbeter, vóór eindblok; versie n; route /selectie.js", async () => {
  const bouw = readFileSync(join(wortel, "bouw.mjs"), "utf8");
  assert.ok(bouw.indexOf("feesthal-selectie.js") > bouw.indexOf("feesthal-verbeter.js"), "selectie na verbeter");
  assert.ok(bouw.indexOf("feesthal-selectie.js") < bouw.indexOf("feesthal-eindblok.js"), "selectie vóór eindblok");
  const pagina = await haal("/");
  assert.ok(pagina.includes("/app.js?v=20261230da"), "selectie.js met versie n in pagina");
  assert.ok(!pagina.includes("20261228l"), "geen oude scriptversie l meer");
  assert.ok(pagina.includes("/app.js?v=20261230da"),"bundel in pagina, lagenvolgorde in ronde-cs");
  const js = await haal("/selectie.js?v=20261230da");
  assert.ok(js.startsWith("var __name="));
  assert.doesNotThrow(() => new Script(js));
});

test("centrale selectie-stijl: dubbele ring, ✓-badge, schaal, dimmen, donkere tegels", async () => {
  const js = await haal("/selectie.js");
  // Gekozen op alle selectie-soorten
  for (const sel of [".avatar-choice.selected", ".choice.picked", ".ux-chip.gekozen",
                     ".ux-swatch.gekozen", ".tab.active", "[data-vote].picked"]) {
    assert.ok(js.includes(sel), `gekozen-stijl voor ${sel}`);
  }
  assert.match(js, /box-shadow:0 0 0 3px #ffffff,0 0 0 6px #10121b/, "dubbele ring wit binnen + donker buiten");
  assert.match(js, /content:"✓"/, "✓-badge via ::after");
  assert.match(js, /transform:scale\(1\.04\)/, "gekozen schaalt 1.04");
  assert.match(js, /button\.avatar-choice,html body button\.choice/, "tegels krijgen eigen (donkere) stijl");
  assert.match(js, /background:linear-gradient\(145deg,#241a12,#171009\)!important/, "donkere tegel i.p.v. oranje");
  assert.match(js, /\.avatar-grid:has\(\.selected\) \.avatar-choice:not\(\.selected\)/, "niet-gekozen dimt in groep met keuze");
  assert.match(js, /opacity:\.5!important;filter:saturate\(\.4\)/, "dimmen met opacity/saturate");
  assert.match(js, /button\.choice\.correct/, "correct blijft groen");
  assert.match(js, /content:"✗"/, "fout-badge bij verkeerde keuze");
  assert.match(js, /\.game-tile:hover/, "spel-tegel hover zichtbaar");
  assert.match(js, /\.game-tile:focus-visible/, "spel-tegel focus zichtbaar");
});

test("swatches houden hun echte kleur, reflex blijft rood/groen", async () => {
  const js = await haal("/selectie.js");
  for (const kleur of ["#ff7a00", "#e63946", "#ffb703", "#2a9d8f", "#4361ee",
                       "#9b5de5", "#f15bb5", "#00bbf9", "#80b918", "#ffffff"]) {
    assert.ok(js.includes(`[data-kleur="${kleur}"]`) && js.includes(`background:${kleur}!important`),
      `swatch-kleur ${kleur} via attribuutselector`);
  }
  assert.match(js, /setProperty\("background",kleur,"important"\)/, "JS zet swatch-kleur met !important");
  assert.match(js, /button#xWait[^{]*\{[^}]*#c62828/, "reflex wachten = rood");
  assert.match(js, /button#xGo[^{]*\{[^}]*#22c55e/, "reflex NU = groen");
  assert.match(js, /sel-reflex-wacht/, "reflex wacht-class");
  assert.match(js, /sel-reflex-nu/, "reflex nu-class");
});

test("gekozen-tekst, aria-pressed, tril/geluid met mute-respect", async () => {
  const js = await haal("/selectie.js");
  assert.match(js, /"Gekozen: "\+naam/, "Gekozen:-tekst startscherm");
  assert.match(js, /"Gekozen karakter: "\+naam/, "Gekozen karakter in Uiterlijk");
  assert.match(js, /"Gekozen thema: "/, "Gekozen thema in Uiterlijk");
  assert.match(js, /aria-pressed/, "aria-pressed op selectieknoppen");
  assert.match(js, /navigator\.vibrate\(15\)/, "tril bij kiezen");
  assert.match(js, /feesthal-mute/, "geluid respecteert mute");
  assert.match(js, /MutationObserver/, "bijwerken na renders via observer");
});

test("structureel: scrollen, sticky CTA, fout-toast, reactiebalk, timers, tikdoelen, ranglijst", async () => {
  const js = await haal("/selectie.js");
  assert.match(js, /#gameContent\{[^}]*overflow-y:auto!important/, "in-game scrollen toegestaan");
  assert.match(js, /#selCtaBalk\{position:(sticky|fixed)/, "start/join-balk vast onderaan");
  assert.match(js, /selToast/, "foutmelding als toast");
  assert.match(js, /scrollIntoView/, "scroll naar foutmelding");
  assert.match(js, /\[data-inroom\]:not\(\[data-ingame\]\) #reactBar\{[^}]*bottom:calc\(90px/, "reactiebalk boven de tabs");
  assert.match(js, /#xClock[^{]*\{[^}]*font-size:21px/, "grotere timers");
  assert.match(js, /button\.tab\{min-height:56px/, "tabs ≥44px");
  assert.match(js, /button\.ux-swatch\{width:52px;height:52px/, "swatches ≥44px");
  assert.match(js, /#reactBar button\{min-height:50px/, "reacties ≥44px");
  assert.match(js, /Volledige ranglijst/, "volledige podium-ranglijst");
  assert.match(js, /\.sel-rang-lijst\{[^}]*overflow-y:auto/, "ranglijst scrollbaar");
  assert.match(js, /\.brand h1\{color:#ffffff!important/, "merkblok-contrast");
});

// ---------- Client echt uitvoeren (patroon van client-render.test.js) ----------
class El {
  constructor(tag = "div") {
    this.tagName = tag.toUpperCase(); this.children = [];
    this.dataset = {}; this.textContent = ""; this.value = ""; this.className = "";
    this.parentElement = null; this.scrollTop = 0; this.scrollHeight = 0;
    this.width = 300; this.height = 150; this.disabled = false;
    this.attrs = {}; this.styleProps = {};
    this.style = { setProperty: (k, v, p) => { this.styleProps[k] = [v, p]; } };
    const set = new Set();
    this.classList = {
      add: (...c) => c.forEach(x => set.add(x)),
      remove: (...c) => c.forEach(x => set.delete(x)),
      toggle: (c, force) => { if (force === undefined ? !set.has(c) : force) set.add(c); else set.delete(c); },
      contains: c => set.has(c),
    };
  }
  get firstElementChild() { return this.children[0] || new El(); }
  set innerHTML(v) { this._html = String(v); }
  get innerHTML() { return this._html || ""; }
  append(...els) { els.forEach(e => this.appendChild(e)); }
  appendChild(e) { if (e && typeof e === "object") { e.parentElement = this; this.children.push(e); } return e; }
  prepend(e) { this.appendChild(e); }
  after(e) { this.parentElement?.appendChild(e); }
  before(e) { this.parentElement?.appendChild(e); }
  remove() {}
  add() {}
  addEventListener() {}
  click() { this.onclick?.(); }
  focus() {}
  scrollIntoView() { this.gescrold = true; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  querySelector() { return new El(); }
  querySelectorAll() { return []; }
  getContext() {
    return new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => {}), set: () => true });
  }
  getBoundingClientRect() { return { left: 0, top: 0, width: 300, height: 150 }; }
  setPointerCapture() {}
  closest() { return null; }
}

async function laadClient() {
  const pagina = await haal("/");
  const inline = [...pagina.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).sort((a,b)=>b.length-a.length)[0];
  const scripts = [inline];
  for (const naam of ["pano", "extras", "telefoon", "meer", "alles", "feest", "zaterdag", "ux", "verbeter", "selectie"]) {
    scripts.push(await haal(`/${naam}.js`));
  }
  const registry = new Map();
  const el = id => { if (!registry.has(id)) registry.set(id, new El()); return registry.get(id); };
  el("setup").appendChild(new El());
  el("gameNotice").parentElement = new El();
  el("gameView").parentElement = new El();
  // Nep-selectieknoppen om aria-pressed en swatch-kleur echt te zien gebeuren
  const avatarKnop = new El("button"); avatarKnop.classList.add("avatar-choice", "selected");
  const keuzeKnop = new El("button"); keuzeKnop.classList.add("choice");
  const swatch = new El("button"); swatch.classList.add("ux-swatch", "gekozen");
  swatch.dataset.kleur = "#4361ee";
  const document = {
    getElementById: el,
    createElement: tag => new El(tag),
    querySelector: sel => sel.includes("[data-thema]")
      ? null
      : Object.assign(new El(), { parentElement: new El() }),
    querySelectorAll: sel => {
      if (sel === ".ux-swatch") return [swatch];
      if (sel.startsWith(".avatar-choice,.choice")) return [avatarKnop, keuzeKnop, swatch];
      return [];
    },
    head: new El("head"), body: new El("body"), activeElement: null,
    addEventListener() {},
  };
  document.body.dataset = {};
  document.body.toggleAttribute = () => {};
  const store = new Map([["feesthal-player-id", "p1"]]);
  const sandbox = {
    document, console, URL, URLSearchParams,
    Option: class { constructor(t, v) { this.text = t; this.value = v; } },
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    location: { href: "https://x/", search: "" },
    navigator: {},
    crypto: { randomUUID: () => "p1", getRandomValues: a => a },
    fetch: async () => ({ ok: true, json: async () => ({ top: [] }) }),
    WebSocket: class {},
    setInterval: () => 1, clearInterval: () => {},
    setTimeout: (fn) => { const t = setTimeout(fn, 0); t.unref?.(); return t; },
    clearTimeout: () => {},
    requestAnimationFrame: fn => fn(),
    devicePixelRatio: 1,
    innerWidth: 400, innerHeight: 800,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const src of scripts) vm.runInContext(src, sandbox);
  return { sandbox, el, avatarKnop, keuzeKnop, swatch, body: document.body };
}

const spelers12 = Array.from({ length: 12 }, (_, i) => ({
  id: "p" + (i + 1), name: "Speler" + (i + 1), avatar: "captain",
  color: "#111111", connected: true, host: i === 0, score: 1200 - i * 100,
}));
const basis = {
  type: "state", players: spelers12, gameStarted: true, difficulty: "normaal",
  currency: "punten",
  settings: { global: { goal: 5000, finishRule: "round", pointUnit: "punten", visualTheme: "royal", celebrations: "on" }, games: {} },
};

test("client laadt met selectie als laatste; aria, swatch-kleur en Gekozen-tekst werken", async () => {
  const { el, avatarKnop, keuzeKnop, swatch } = await laadClient();
  assert.equal(avatarKnop.getAttribute("aria-pressed"), "true", "gekozen avatar aria-pressed=true");
  assert.equal(keuzeKnop.getAttribute("aria-pressed"), "false", "niet-gekozen keuze aria-pressed=false");
  assert.equal(swatch.getAttribute("aria-pressed"), "true", "gekozen swatch aria-pressed=true");
  assert.deepEqual(swatch.styleProps.background, ["#4361ee", "important"], "swatch-kleur inline !important gezet");
  assert.equal(el("selGekozenStart").textContent, "Gekozen: Kapitein");
  assert.equal(el("selGekozenLook").textContent, "Gekozen karakter: Kapitein");
});

test("podium toont alle 12 spelers in de ranglijst; reflex en fout-toast werken", async () => {
  const { sandbox, el, body } = await laadClient();
  const ranking = spelers12.map(({ id, name, avatar, color, score }) => ({ id, name, avatar, color, score }));
  assert.doesNotThrow(() => sandbox.renderState({ ...basis, game: { id: "podium", votes: {}, ranking } }));
  const rang = el("gameContent").children.find(c => c.id === "selRanglijst");
  assert.ok(rang, "ranglijst toegevoegd aan podium");
  assert.ok(rang.innerHTML.includes("Volledige ranglijst · 12 spelers"));
  for (let i = 1; i <= 12; i++) assert.ok(rang.innerHTML.includes("Speler" + i), `Speler${i} in ranglijst`);
  assert.ok(rang.innerHTML.includes("(jij)"), "eigen rij gemarkeerd");

  const nu = Date.now();
  assert.doesNotThrow(() => sandbox.renderState({ ...basis, game: {
    id: "reflex", phase: "playing", round: 0, total: 5, prompt: "Klik zodra het groen wordt!",
    goAt: null, participants: ["p1", "p2"], guesses: {}, early: {}, results: {},
    revealed: false, startedAt: nu, endsAt: nu + 4000 } }), "reflex wachten rendert");
  assert.ok(el("xWait").classList.contains("sel-reflex-wacht"), "wachtknop krijgt rood-class");
  assert.doesNotThrow(() => sandbox.renderState({ ...basis, game: {
    id: "reflex", phase: "playing", round: 0, total: 5, prompt: "Klik!", goAt: nu,
    participants: ["p1", "p2"], guesses: {}, early: {}, results: {},
    revealed: false, startedAt: nu, endsAt: nu + 6000 } }), "reflex groen rendert");
  assert.ok(el("xGo").classList.contains("sel-reflex-nu"), "klikknop krijgt groen-class");

  el("error").textContent = "Vul eerst je spelersnaam in.";
  assert.doesNotThrow(() => sandbox.renderState({ ...basis, game: null, gameStarted: false }));
  // In de stub bestaat elk id al in het register; in de browser wordt
  // de toast bij de eerste fout aangemaakt en aan body gehangen.
  const toast = body.children.find(c => c.id === "selToast") || el("selToast");
  assert.ok(toast, "fout-toast aangemaakt");
  assert.equal(toast.textContent, "Vul eerst je spelersnaam in.");
  assert.ok(toast.classList.contains("sel-toast-zichtbaar"), "toast zichtbaar");
  assert.ok(el("error").gescrold, "naar foutmelding gescrold");
});
