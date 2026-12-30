// Voert de echte browserscripts uit (basis-inline + alle zes client-scripts
// zoals de worker ze serveert) tegen een minimale DOM-stub en rendert elk
// spel. Vangt client-crashes zoals ongedefinieerde variabelen in een
// renderer, die de server-tests niet zien.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import worker from "../src/index.js";

class El {
  constructor(tag = "div") {
    this.tagName = tag.toUpperCase(); this.children = []; this.style = { setProperty() {} };
    this.dataset = {}; this.textContent = ""; this.value = ""; this.className = "";
    this.parentElement = null; this.scrollTop = 0; this.scrollHeight = 0;
    this.width = 300; this.height = 150;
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
  hasAttribute(k) { return k in (this._attrs || {}); }
  compareDocumentPosition() { return 4; }
  add() {} // select.add(option)
  addEventListener() {}
  setAttribute(k, v) { (this._attrs ??= {})[k] = String(v); }
  getAttribute(k) { return this._attrs?.[k] ?? null; }
  removeAttribute(k) { if (this._attrs) delete this._attrs[k]; }
  toggleAttribute() {}
  insertBefore(e) { return this.appendChild(e); }
  replaceChildren(...els) { this.children = []; els.forEach(e => this.appendChild(e)); }
  click() { this.onclick?.(); }
  focus() {}
  scrollIntoView() {}
  querySelector() { return new El(); }
  querySelectorAll() { return []; }
  getContext() {
    return new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => {}), set: () => true });
  }
  getBoundingClientRect() { return { left: 0, top: 0, width: 300, height: 150 }; }
  setPointerCapture() {}
  closest() { return null; }
}

async function laadClient(search = "", wsBox = null) {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response('{"top":[]}') }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  const inline = [...pagina.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).sort((a,b)=>b.length-a.length)[0];
  const scripts = [inline];
  // ALLE scripts zoals de pagina ze serveert (niet een deelverzameling:
  // zo glipte een crash in latere rondes langs de tests).
  for (const m of pagina.matchAll(/<script src="([^"]+)"><\/script>/g)) {
    scripts.push(await (await worker.fetch(new Request("https://x" + m[1]), env)).text());
  }
  const registry = new Map();
  const el = id => { if (!registry.has(id)) registry.set(id, new El()); return registry.get(id); };
  // Elementen die de scripts met parentElement/after/before gebruiken
  el("setup").appendChild(new El());
  el("gameNotice").parentElement = new El();
  el("gameView").parentElement = new El();
  const document = {
    getElementById: el,
    createElement: tag => new El(tag),
    querySelector: sel => sel === ".brand h1" ? Object.assign(new El("h1"), { parentElement: new El() }) : new El(),
    querySelectorAll: () => [],
    head: new El("head"), body: new El("body"), activeElement: null,
    addEventListener() {},
  };
  document.body.dataset = {};
  document.body.toggleAttribute = () => {};
  const store = new Map([["feesthal-player-id", "p1"]]);
  const sandbox = {
    document, console, URL, URLSearchParams, Option: class { constructor(t, v) { this.text = t; this.value = v; } },
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    location: { href: "https://x/" + search, search, host: "x", origin: "https://x", pathname: "/", protocol: "https:" },
    navigator: { vibrate() {}, clipboard: { writeText: async () => {} }, userAgent: "test" },
    crypto: { randomUUID: () => "p1", getRandomValues: a => a },
    fetch: async () => ({ ok: true, json: async () => ({ top: [] }) }),
    WebSocket: class { constructor(url) { this.url = url; if (wsBox) wsBox.socket = this; } send() {} close() {} },
    setInterval: () => 1, clearInterval: () => {},
    setTimeout: (fn) => { const t = setTimeout(fn, 0); t.unref?.(); return t; },
    clearTimeout: () => {},
    requestAnimationFrame: fn => fn(),
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    MutationObserver: class { observe() {} disconnect() {} },
    ResizeObserver: class { observe() {} disconnect() {} },
    IntersectionObserver: class { observe() {} disconnect() {} },
    Image: class { constructor() { setTimeout(() => this.onload?.(), 0); } },
    getComputedStyle: () => ({ getPropertyValue: () => "" }),
    speechSynthesis: { speak() {}, cancel() {}, getVoices: () => [] },
    SpeechSynthesisUtterance: class { constructor(t) { this.text = t; } },
    history: { replaceState() {}, pushState() {} },
    visualViewport: { width: 390, height: 700, offsetTop: 0, offsetLeft: 0, addEventListener() {} },
    addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
    Event: class { constructor(t) { this.type = t; } },
    Node: { DOCUMENT_POSITION_FOLLOWING: 4 },
    devicePixelRatio: 1,
    innerWidth: 400, innerHeight: 800,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const src of scripts) vm.runInContext(src, sandbox);
  return sandbox;
}

const spelers = [
  { id: "p1", name: "Frank", avatar: "captain", color: "#111111", connected: true, host: true, score: 1200, wins: 2, maxCombo: 4 },
  { id: "p2", name: "Gast", avatar: "pirate", color: "#222222", connected: true, host: false, score: 300 },
];
const nu = Date.now();
const spellen = {
  higherBriefing: { id: "higher", phase: "briefing", round: 0, ready: {}, participants: ["p1", "p2"], answers: {}, revealed: false,
    question: { a: { label: "A", value: 10 }, b: { label: "B", value: 5 } } },
  higher: { id: "higher", phase: "playing", round: 0, participants: ["p1", "p2"], answers: {}, revealed: false,
    startedAt: nu, endsAt: nu + 40000, question: { a: { label: "A", value: 10 }, b: { label: "B", value: 5 } } },
  higherOnthuld: { id: "higher", phase: "playing", round: 0, participants: ["p1", "p2"], answers: { p1: "A" }, revealed: true,
    startedAt: nu, endsAt: nu, question: { a: { label: "A", value: 10 }, b: { label: "B", value: 5 }, correct: "A", explain: "A is hoger" } },
  geo: { id: "geo", phase: "playing", round: 0, participants: ["p1", "p2"], guesses: {}, revealed: false, clueStage: 0,
    startedAt: nu, endsAt: nu + 40000, question: { clues: ["hint"], options: ["Eiffeltoren", "Big Ben", "Colosseum", "Sagrada"] } },
  draw: { id: "draw", phase: "playing", round: 0, drawerId: "p1", guessers: ["p2"], participants: ["p1", "p2"],
    secretWord: "fiets", category: "Vervoer", guesses: {}, results: {}, strokes: [], revealed: false, startedAt: nu, endsAt: nu + 90000 },
  estimate: { id: "estimate", phase: "playing", round: 0, participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false,
    startedAt: nu, endsAt: nu + 40000, question: { prompt: "Hoeveel?", unit: "stuks" } },
  pano: { id: "pano", phase: "playing", round: 0, total: 5, current: { img: "https://example.com/p.jpg" },
    guesses: {}, results: {}, revealed: false, participants: ["p1", "p2"], startedAt: nu, endsAt: nu + 40000 },
  panoOnthuld: { id: "pano", phase: "playing", round: 4, total: 5, current: { img: "https://example.com/p.jpg" },
    guesses: { p1: true }, revealed: true, participants: ["p1", "p2"], startedAt: nu, endsAt: nu,
    answer: { lat: 52.37, lon: 4.89, name: "Amsterdam", credit: "Test", license: "CC BY", creditUrl: "https://example.com" },
    results: { p1: { km: 3, lat: 52.37, lon: 4.89, points: 998 }, p2: { km: null, lat: null, lon: null, points: 0 } } },
  rekenen: { id: "rekenen", phase: "playing", round: 0, total: 8, prompt: "12 + 30 = ?", options: null,
    participants: ["p1", "p2"], guesses: {}, early: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 15000 },
  stroop: { id: "stroop", phase: "playing", round: 0, total: 8, prompt: "Welke kleur?", word: "rood", ink: "blauw",
    options: ["rood", "blauw", "groen", "geel"], participants: ["p1", "p2"], guesses: {}, early: {}, results: {},
    revealed: false, startedAt: nu, endsAt: nu + 10000 },
  spreuk: { id: "spreuk", phase: "playing", round: 0, total: 8, prompt: "Hoge bomen vangen veel …",
    options: ["wind", "regen", "zon", "sneeuw"], participants: ["p1", "p2"], guesses: {}, early: {}, results: {},
    revealed: false, startedAt: nu, endsAt: nu + 20000 },
  quiz: { id: "quiz", phase: "playing", round: 0, total: 8, prompt: "Hoofdstad van Frankrijk?",
    options: ["Parijs", "Lyon", "Nice", "Lille"], participants: ["p1", "p2"], guesses: {}, early: {}, results: {},
    revealed: false, startedAt: nu, endsAt: nu + 20000 },
  quizOnthuld: { id: "quiz", phase: "playing", round: 7, total: 8, prompt: "Hoofdstad?", answer: "Parijs",
    options: ["Parijs", "Lyon"], participants: ["p1", "p2"], guesses: { p1: true, p2: true }, early: {},
    results: { p1: { value: "Parijs", correct: true, points: 900 }, p2: { value: "Lyon", correct: false, points: 0 } },
    revealed: true, startedAt: nu, endsAt: nu },
  reflexWacht: { id: "reflex", phase: "playing", round: 0, total: 5, prompt: "Klik zodra het groen wordt!", goAt: null,
    participants: ["p1", "p2"], guesses: {}, early: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 4000 },
  reflexGroen: { id: "reflex", phase: "playing", round: 0, total: 5, prompt: "Klik!", goAt: nu,
    participants: ["p1", "p2"], guesses: {}, early: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 6000 },

  blufSchrijf: { id: "bluf", phase: "playing", fase: "schrijf", round: 0, total: 5, prompt: "Een octopus heeft ___ harten.",
    participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 45000 },
  blufStem: { id: "bluf", phase: "playing", fase: "stem", round: 0, total: 5, prompt: "Een octopus heeft ___ harten.",
    options: ["drie", "zeven", "twaalf"], mijnOptie: 1,
    participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 30000 },
  blufOnthuld: { id: "bluf", phase: "playing", fase: "stem", round: 4, total: 5, prompt: "Een octopus heeft ___ harten.",
    options: ["drie", "zeven"], answer: "drie",
    optiesUitslag: [{ text: "drie", echt: true, auteur: null, stemmen: ["Frank"] }, { text: "zeven", echt: false, auteur: "Gast", stemmen: [] }],
    participants: ["p1", "p2"], guesses: { p1: true, p2: true }, revealed: true, startedAt: nu, endsAt: nu,
    results: { p1: { points: 1000, correct: true, gevangen: 0, bluf: "negen" }, p2: { points: 500, correct: false, gevangen: 1, bluf: "zeven" } } },
  waarschijnlijk: { id: "waarschijnlijk", phase: "playing", fase: "stem", round: 0, total: 6, prompt: "Wie valt als eerste in slaap?",
    participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 30000 },
  golfHintZender: { id: "golf", phase: "playing", fase: "hint", round: 0, total: 6, prompt: "hint", links: "Koud", rechts: "Heet",
    zenderId: "p1", doel: 73, participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 40000 },
  golfRaad: { id: "golf", phase: "playing", fase: "raad", round: 1, total: 6, prompt: "hint", links: "Koud", rechts: "Heet",
    zenderId: "p2", hint: "een sauna", participants: ["p1", "p2"], guesses: { p2: true }, results: {}, revealed: false, startedAt: nu, endsAt: nu + 40000 },
  golfOnthuld: { id: "golf", phase: "playing", fase: "raad", round: 5, total: 6, prompt: "hint", links: "Koud", rechts: "Heet",
    zenderId: "p2", hint: "een sauna", doel: 80, participants: ["p1", "p2"], guesses: { p1: true, p2: true }, revealed: true,
    startedAt: nu, endsAt: nu,
    results: { p1: { points: 900, correct: true, waarde: 75, afstand: 5 }, p2: { points: 450, correct: true, waarde: null, afstand: null, zender: true } } },
  zeg: { id: "zeg", phase: "playing", fase: "schrijf", round: 0, total: 6, prompt: "Een kleur",
    participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false, startedAt: nu, endsAt: nu + 30000 },
  emoji: { id: "emoji", phase: "playing", fase: "kies", round: 0, total: 8, prompt: "🐶🚀🌙",
    options: ["Hond in de ruimte", "Maanwandeling"], participants: ["p1", "p2"], guesses: {}, results: {},
    revealed: false, startedAt: nu, endsAt: nu + 20000 },
  ketenTeken: { id: "keten", phase: "playing", fase: "teken", round: 0, total: 2, stap: 0, stappenTotaal: 4,
    participants: ["p1", "p2", "p3", "p4"], guesses: {}, results: {}, revealed: false,
    mijnOpdracht: { type: "teken", tekst: "Een beagle rijdt op een bakfiets", stap: 1, stappen: 4 },
    startedAt: nu, endsAt: nu + 60000 },
  ketenZin: { id: "keten", phase: "playing", fase: "zin", round: 0, total: 2, stap: 1, stappenTotaal: 4,
    participants: ["p1", "p2", "p3", "p4"], guesses: {}, results: {}, revealed: false,
    mijnOpdracht: { type: "zin", tekening: [{ color: "#202331", width: 5, points: [[0.1, 0.1], [0.5, 0.5], [0.9, 0.2]] }], stap: 2, stappen: 4 },
    startedAt: nu, endsAt: nu + 60000 },
  ketenAlbum: { id: "keten", phase: "playing", fase: "stem", round: 0, total: 2, stap: 4, stappenTotaal: 4,
    participants: ["p1", "p2", "p3", "p4"], guesses: {}, results: {}, revealed: false, mijnStem: 1,
    album: [{ starter: "Frank", starterId: "p1", prompt: "Een beagle op een bakfiets", stemmen: null, geestStemmen: null,
      stappen: [{ type: "tekening", door: "Gast", strokes: [{ color: "#e63946", width: 6, points: [[0, 0], [1, 1]] }] },
                { type: "zin", door: "Frank", tekst: "Een hond steelt bitterballen" }] }],
    startedAt: nu, endsAt: nu + 45000 },
  ketenOnthuld: { id: "keten", phase: "playing", fase: "stem", round: 1, total: 2, stap: 4, stappenTotaal: 4,
    participants: ["p1", "p2", "p3", "p4"], guesses: { p1: true }, revealed: true, favoriet: [0],
    album: [{ starter: "Frank", starterId: "p1", prompt: "Een beagle op een bakfiets", stemmen: 2.5, geestStemmen: 1,
      stappen: [{ type: "zin", door: "Gast", tekst: "Een hond steelt bitterballen" }] }],
    results: { p1: { points: 900, correct: true, ingeleverd: 4, favorietStemmen: 2.5 } },
    startedAt: nu, endsAt: nu },
  golfSteal: { id: "golf", phase: "playing", fase: "steal", round: 1, total: 6, prompt: "hint", links: "Koud", rechts: "Heet",
    zenderId: "p2", hint: "een sauna", stealVoor: ["p1"], participants: ["p1", "p2"], guesses: { p2: true },
    results: {}, revealed: false, startedAt: nu, endsAt: nu + 20000 },
  duelSchrijf: { id: "duel", phase: "playing", fase: "schrijf", round: 0, total: 6,
    prompt: "De slechtste smoes om te laat te komen", duelisten: ["p1", "p2"],
    duel: { duelisten: [{ id: "p1", naam: "Frank" }, { id: "p2", naam: "Gast" }],
      mijnRol: "duelist", mijnAntwoord: null, antwoorden: null, mijnStem: null,
      stemmenAantal: 0, juryKlaar: 0, juryAantal: 1, duelistenKlaar: 0 },
    participants: ["p1", "p2", "p3"], guesses: {}, results: {}, revealed: false,
    startedAt: nu, endsAt: nu + 45000 },
  duelStem: { id: "duel", phase: "playing", fase: "stem", round: 0, total: 6,
    prompt: "De slechtste smoes om te laat te komen", duelisten: ["p1", "p2"],
    duel: { duelisten: [{ id: "p1", naam: "Frank" }, { id: "p2", naam: "Gast" }],
      mijnRol: "jury", mijnAntwoord: null,
      antwoorden: [{ tekst: "Mijn beagle at mijn wekker" }, { tekst: "De brug was open, drie uur" }],
      mijnStem: 0, stemmenAantal: 1, juryKlaar: 1, juryAantal: 1, duelistenKlaar: 2 },
    participants: ["p1", "p2", "p3"], guesses: { p3: true }, results: {}, revealed: false,
    startedAt: nu, endsAt: nu + 30000 },
  duelOnthuld: { id: "duel", phase: "playing", fase: "stem", round: 5, total: 6,
    prompt: "De slechtste smoes om te laat te komen", duelisten: ["p1", "p2"],
    duel: { duelisten: [{ id: "p1", naam: "Frank" }, { id: "p2", naam: "Gast" }],
      mijnRol: "duelist", mijnAntwoord: "Mijn beagle at mijn wekker", antwoorden: null,
      mijnStem: null, stemmenAantal: 1, juryKlaar: 1, juryAantal: 1, duelistenKlaar: 2 },
    uitslag: { winnaar: "p1", kanten: [
      { pid: "p1", naam: "Frank", antwoord: "Mijn beagle at mijn wekker", gewicht: 1, geest: 0, stemmers: ["Derde"] },
      { pid: "p2", naam: "Gast", antwoord: "De brug was open", gewicht: 0, geest: 0, stemmers: [] } ] },
    participants: ["p1", "p2", "p3"], guesses: { p3: true }, revealed: true,
    results: { p1: { points: 700, correct: true, rol: "duelist", keuze: "won het duel 🏆" },
               p2: { points: 200, correct: false, rol: "duelist", keuze: "verloor het duel" },
               p3: { points: 300, correct: true, rol: "jury", keuze: "stemde op Frank" } },
    startedAt: nu, endsAt: nu },
  podiumAvond: { id: "podium", votes: {}, ranking: spelers.map(({ id, name, avatar, color, score }) => ({ id, name, avatar, color, score })),
    avond: { index: 1, total: 5, finale: false, gespeeld: "Blufquiz", volgende: "Golflengte", klaar: ["Blufquiz", "Teken & Raad"] } },
  podiumFinale: { id: "podium", votes: {}, ranking: spelers.map(({ id, name, avatar, color, score }) => ({ id, name, avatar, color, score })),
    avond: { index: 4, total: 5, finale: true, gespeeld: "Emoji-raadsel", volgende: null, klaar: ["Blufquiz"] },
    titels: [{ naam: "Frank", titel: "👑 Kampioen van de avond" }, { naam: "Gast", titel: "🍺 Bierhaler van de avond" }] },
  podium: { id: "podium", votes: { quiz: 1 }, ranking: spelers.map(({ id, name, avatar, color, score }) => ({ id, name, avatar, color, score })) },
};

test("alle client-scripts laden en elk spel rendert zonder crash", async () => {
  const client = await laadClient();
  assert.equal(typeof client.renderState, "function");
  const basis = {
    type: "state", players: spelers, gameStarted: true, difficulty: "normaal", currency: "punten",
    settings: { global: { goal: 5000, finishRule: "round", pointUnit: "punten", visualTheme: "royal", celebrations: "on" }, games: {} },
  };
  // Lobby eerst
  assert.doesNotThrow(() => client.renderState({ ...basis, game: null, gameStarted: false }), "lobby rendert");
  for (const [naam, game] of Object.entries(spellen)) {
    assert.doesNotThrow(() => client.renderState({ ...basis, game }), `${naam} rendert`);
  }
  // Avondmodus in de lobby + pauze-overlay
  assert.doesNotThrow(() => client.renderState({ ...basis, game: null,
    avond: { index: 1, total: 5, huidige: "Golflengte", volgende: "Zeg hetzelfde", klaar: ["Blufquiz"] } }), "avond-lobby rendert");
  assert.doesNotThrow(() => client.renderState({ ...basis,
    game: { ...spellen.zeg, pausedAt: nu } }), "pauze rendert");
  // Ronde C: lobby-strip, podium met albumknop, album open, hints
  const rcBasis = { ...basis, rc: { panoModus: "nl", panoNiveau: "makkelijk",
    albumAantal: 2, albumOpen: false, albumIndex: 0 } };
  assert.doesNotThrow(() => client.renderState({ ...rcBasis, game: null, gameStarted: false }), "rc lobby rendert");
  assert.doesNotThrow(() => client.renderState({ ...rcBasis, game: spellen.podium }), "rc podium rendert");
  assert.doesNotThrow(() => client.renderState({ ...rcBasis, game: spellen.podium,
    rc: { ...rcBasis.rc, albumOpen: true, album: [
      { id: "a", icoon: "🤥", titel: "Beste leugen", wie: "Frank", tekst: "“nep”", detail: "2 trapten erin" },
      { id: "b", icoon: "🎨", titel: "Tekening", wie: "Gast", tekst: "fiets", detail: "geraden",
        tekening: [{ color: "#f00", width: 4, points: [[0, 0], [1, 1]] }] },
    ] } }), "album-slideshow rendert");
  assert.doesNotThrow(() => client.renderState({ ...rcBasis,
    game: { ...spellen.draw, drawerId: "p2", secretWord: undefined,
      hintMask: { mask: "f _ _ _ _", letters: 5, volgendeHint: null } } }), "draw-hint rendert");
  assert.doesNotThrow(() => client.renderState({ ...rcBasis,
    game: { ...spellen.geo, clueStage: 1, letterHint: "Begint met een E · 10 letters" } }), "geo-hint rendert");
  // Ronde D: publiek in de lobby + geest-stemscherm
  assert.doesNotThrow(() => client.renderState({ ...basis, game: null, gameStarted: false,
    players: [...spelers, { id: "p9", name: "Publiek", avatar: "captain", color: "#111111", connected: true, host: false, score: 0, publiek: true }],
    rd: { publiekIds: ["p9"], publiekNamen: ["Publiek"], mijnPubliek: false, spelersAantal: 2, publiekAantal: 1, kanMeedoen: false } }),
    "publiek-lobby rendert");
  assert.doesNotThrow(() => client.renderState({ ...basis,
    game: { ...spellen.waarschijnlijk, geest: { aantal: 2, mijn: "p1", magStemmen: true } } }),
    "geest-stem rendert");
  // Chat/reactie/aankondiging
  assert.doesNotThrow(() => client.addMessage({ id: "p2", name: "Gast", text: "🔥", at: Date.now() }));
  assert.doesNotThrow(() => client.addMessage({ id: "feesthal", name: "Feesthal", text: "🔥 Frank: combo x3 (+100)", at: Date.now() }));
});

test("tv-modus rendert lobby met QR, spel, podium en album", async () => {
  const wsBox = {};
  const client = await laadClient("?tv=1&kamer=TEST", wsBox);
  assert.ok(wsBox.socket, "tv verbindt zelf");
  assert.match(String(wsBox.socket.url), /tv=1/, "tv-parameter in ws-url");
  const basis = { type: "state", tv: true, players: spelers, gameStarted: false,
    settings: { global: {}, games: {} },
    rc: { panoModus: "nl", panoNiveau: "normaal", albumAantal: 1, albumOpen: false, albumIndex: 0 } };
  const stuur = d => wsBox.socket.onmessage({ data: JSON.stringify(d) });
  assert.doesNotThrow(() => stuur({ ...basis, game: null }), "tv-lobby rendert");
  assert.doesNotThrow(() => stuur({ ...basis, gameStarted: true,
    game: { id: "bluf", phase: "playing", fase: "stem", round: 0, total: 5,
      prompt: "Een octopus heeft ___ harten.", options: ["drie", "zeven"],
      participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false,
      startedAt: nu, endsAt: nu + 30000, doneCount: 1, doneTotal: 2 } }), "tv-spel rendert");
  assert.doesNotThrow(() => stuur({ ...basis, gameStarted: true,
    game: { id: "pano", phase: "playing", round: 0, total: 5, modus: "nl",
      current: { img: "https://example.com/a.jpg", imgHoog: "https://example.com/b.jpg" },
      participants: ["p1", "p2"], guesses: {}, results: {}, revealed: false,
      startedAt: nu, endsAt: nu + 40000 } }), "tv-pano rendert");
  assert.doesNotThrow(() => stuur({ ...basis, gameStarted: true, game: spellen.podium }), "tv-podium rendert");
  assert.doesNotThrow(() => stuur({ ...basis, gameStarted: true, game: spellen.podium,
    rc: { ...basis.rc, albumOpen: true, album: [
      { id: "a", icoon: "📍", titel: "Beste pin", wie: "Frank", tekst: "Scheveningen", detail: "3 km" }] } }),
    "tv-album rendert");
  assert.doesNotThrow(() => wsBox.socket.onmessage({ data: JSON.stringify(
    { type: "drawStroke", stroke: { color: "#f00", width: 4, points: [[0, 0], [1, 1]] } }) }),
    "tv-tekenslag rendert");
});
