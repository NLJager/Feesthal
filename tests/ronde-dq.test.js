// Ronde DQ: alleen de partyleader kiest het spel (Frank 02-01).
// Server: vote/voteStart bestaan niet meer, start/rematch/
// avond alleen host met eerlijke fout. Client: niet-host geen
// keuze/start, host direct geselecteerd/start-feedback,
// stemmen echt uit de DOM (rematch blijft), scrollknop
// wachtscherm gemeten centrisch (-3px), resultaten-balkje
// centrisch in de goot (-2px). Alleen deze laag in isolatie;
// bouw/eindblok-integratie doet de coordinator.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const dq = readFileSync(
  new URL("../src/onderdelen/feesthal-ronde-dq.js", import.meta.url),
  "utf8");

// ---------- Serverguard in isolatie ----------
function maakServer() {
  const calls = [];
  class FeesthalRoom {
    constructor() {
      this.ready = Promise.resolve();
      this.data = { players: {
        p1: { id: "p1", host: true },
        p2: { id: "p2", host: false },
        pub: { id: "pub", host: false, publiek: true },
      }, game: { id: "podium" } };
      this.votes = { p1: "draw", p2: "draw" };
    }
    async handle(ws, raw) { calls.push(JSON.parse(raw)); }
    async akStemAfronden() { calls.push({ type: "__akStem" }); return true; }
    async aaHostCheck(id) { calls.push({ type: "__aa", id }); }
  }
  const ctx = { FeesthalRoom, console };
  vm.createContext(ctx);
  vm.runInContext(dq, ctx);
  const room = new FeesthalRoom();
  const stuur = async (id, msg) => {
    const sent = [];
    const ws = { deserializeAttachment: () => ({ id }),
      send: raw => sent.push(JSON.parse(raw)) };
    await room.handle(ws, JSON.stringify(msg));
    return sent;
  };
  return { room, calls, stuur };
}

test("dq server: stemmen bestaat niet meer, ook niet voor host", async () => {
  const { calls, stuur } = maakServer();
  for (const id of ["p1", "p2", "pub"]) {
    for (const msg of [{ type: "vote", gameId: "draw" },
                       { type: "voteStart" }]) {
      const sent = await stuur(id, msg);
      assert.equal(sent.length, 1, id + " " + msg.type + ": fout terug");
      assert.equal(sent[0].type, "error");
      assert.match(sent[0].message, /partyleader kiest/);
    }
  }
  assert.deepEqual(calls, [], "niets bereikt de oude stem-route");
});

test("dq server: oude stemmen starten bij vertrek niets meer", async () => {
  const { room, calls } = maakServer();
  assert.equal(await room.akStemAfronden(), false);
  assert.deepEqual(calls, [], "akStemAfronden geneutraliseerd");
});

test("dq server: alleen host kiest/start, niet-host krijgt eerlijke fout", async () => {
  const { calls, stuur } = maakServer();
  const starts = [
    { type: "startGame", gameId: "pano" },
    { type: "startGame", gameId: "draw" },
    { type: "startGame", gameId: "mrwhite" },
    { type: "rematch" },
    { type: "avondStart", aantal: 5 },
    { type: "avondNext" },
  ];
  for (const msg of starts) {
    for (const id of ["p2", "pub", "onbekend"]) {
      const sent = await stuur(id, msg);
      assert.equal(sent[0]?.type, "error",
        id + " " + msg.type + " geblokkeerd met melding");
      assert.match(sent[0].message, /Alleen de partyleader/);
    }
  }
  assert.ok(!calls.some(c => starts.some(s => s.type === c.type)),
    "geen enkele niet-host start bereikt de keten");
  for (const msg of starts) {
    const sent = await stuur("p1", msg);
    assert.deepEqual(sent, [], "host " + msg.type + ": geen fout");
  }
  assert.deepEqual(
    calls.filter(c => c.type !== "__aa").map(c => c.type),
    starts.map(s => s.type), "host-starts gaan ongemoeid door");
  assert.ok(calls.some(c => c.type === "__aa" && c.id === "p1"),
    "hostovername-check draait vóór de guard (AK-les)");
});

test("dq server: overig verkeer ongemoeid", async () => {
  const { calls, stuur } = maakServer();
  await stuur("p2", { type: "chat", text: "hoi" });
  await stuur("p2", { type: "panoGuess", lat: 1, lng: 2 });
  assert.deepEqual(calls.map(c => c.type), ["chat", "panoGuess"]);
});

// ---------- Minimale fake DOM ----------
function deelMatch(el, deel) {
  if (!el || !el.tagName) return false;
  const id = deel.match(/#([\w-]+)/)?.[1];
  if (id && el.id !== id) return false;
  const klassen = [...deel.matchAll(/\.([\w-]+)/g)].map(m => m[1]);
  if (!klassen.every(k => el._cls.has(k))) return false;
  const tag = deel.match(/^[a-z]+/i)?.[0];
  if (tag && el.tagName !== tag.toUpperCase()) return false;
  return true;
}
function matchSel(el, sel) {
  const delen = sel.trim().split(/\s+/);
  if (!deelMatch(el, delen.at(-1))) return false;
  let nodig = delen.length - 2, p = el.parentElement;
  while (nodig >= 0 && p) {
    if (deelMatch(p, delen[nodig])) nodig--;
    p = p.parentElement;
  }
  return nodig < 0;
}
class El {
  constructor(tag = "div") {
    this.tagName = tag.toUpperCase(); this.id = "";
    this.children = []; this.parentElement = null;
    this.dataset = {}; this.attrs = {}; this._tekst = "";
    this.disabled = false; this.isConnected = true;
    this.offsetWidth = 100; this.rect = { left: 0, right: 0, width: 0, top: 0 };
    this._cls = new Set();
    this.style = { props: {},
      setProperty: (k, v, prio) => { this.style.props[k] = [v, prio]; } };
    const s = this._cls;
    this.classList = {
      add: (...c) => c.forEach(x => s.add(x)),
      remove: (...c) => c.forEach(x => s.delete(x)),
      contains: c => s.has(c),
      toggle: (c, v) => { (v === undefined ? !s.has(c) : v) ? s.add(c) : s.delete(c); },
    };
  }
  get className() { return [...this._cls].join(" "); }
  set className(v) { this._cls = new Set(String(v).split(/\s+/).filter(Boolean));
    const s = this._cls;
    this.classList = { add: (...c) => c.forEach(x => s.add(x)),
      remove: (...c) => c.forEach(x => s.delete(x)),
      contains: c => s.has(c),
      toggle: (c, v) => { (v === undefined ? !s.has(c) : v) ? s.add(c) : s.delete(c); } }; }
  get textContent() { return this._tekst + this.children.map(c => c.textContent).join(""); }
  set textContent(v) { this._tekst = String(v); this.children = []; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return this.attrs[k] ?? null; }
  removeAttribute(k) { delete this.attrs[k]; }
  hasAttribute(k) { return k in this.attrs; }
  appendChild(c) { c.remove(); c.parentElement = this; c.isConnected = true; this.children.push(c); return c; }
  prepend(c) { c.remove(); c.parentElement = this; c.isConnected = true; this.children.unshift(c); return c; }
  remove() {
    if (this.parentElement) {
      const i = this.parentElement.children.indexOf(this);
      if (i >= 0) this.parentElement.children.splice(i, 1);
      this.parentElement = null;
    }
    this.isConnected = false;
  }
  *loop() { yield this; for (const c of this.children) yield* c.loop(); }
  querySelectorAll(sel) {
    return sel.split(",").flatMap(s =>
      [...this.loop()].filter(e => e !== this && matchSel(e, s.trim())));
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) {
    let el = this;
    while (el) { if (matchSel(el, sel)) return el; el = el.parentElement; }
    return null;
  }
  getBoundingClientRect() { return this.rect; }
}
const maak = (tag, id, tekst, cls) => {
  const el = new El(tag); if (id) el.id = id;
  if (cls) el.className = cls; if (tekst) el.textContent = tekst;
  return el;
};

function maakWereld({ host = true, spel = null } = {}) {
  const head = maak("head"), body = maak("body");
  // Spelkeuze: panel + 2 tegels + flow-balk (zoals gameflow)
  const panel = maak("section", "panel-games");
  const kaart = maak("div", "", "", "card");
  const tegel = (naam, knopId) => {
    const t = maak("div", "", "", "game-tile lq-spelkaart");
    t.appendChild(maak("h3", "", naam));
    const b = maak("button", knopId, "Start", "hidden");
    t.appendChild(b);
    const hoe = maak("button", "", "❓ Zo werkt het", "rj-hoe secondary");
    t.appendChild(hoe);
    return t;
  };
  const t1 = tegel("🌍 Waar ben ik?", "startPano");
  const t2 = tegel("✎ Teken & Raad", "startDraw");
  const notice = maak("div", "gameNotice");
  kaart.appendChild(t1); kaart.appendChild(t2); kaart.appendChild(notice);
  const balk = maak("section", "", "", "fh-flow-bar");
  const titel = maak("strong", "fhFlowTitle", "Kies jullie eerste uitdaging");
  const status = maak("span", "fhFlowStatus", "Tik op een kaart.");
  const acties = maak("div", "", "", "fh-flow-actions");
  const random = maak("button", "fhFlowRandom", "🎲 Verrassingsspel", "secondary");
  const start = maak("button", "fhFlowStart", "▶ Start spel");
  start.disabled = true;
  acties.appendChild(random); acties.appendChild(start);
  balk.appendChild(titel); balk.appendChild(status); balk.appendChild(acties);
  kaart.appendChild(balk);
  panel.appendChild(kaart);
  body.appendChild(panel);
  // Lobby wachtscherm: kaart + tip/knop met 62px-goot + pijl
  const scherm1 = maak("div", "cmScherm1");
  scherm1.rect = { left: 11, right: 379, width: 368, top: 0 };
  const tip = maak("div", "cmTip", "💡 tip");
  tip.rect = { left: 25, right: 303, width: 278, top: 0 };
  scherm1.appendChild(tip);
  body.appendChild(scherm1);
  const sw = maak("div", "ruSwitch", "", "ru-switch");
  sw.rect = { left: 332, right: 376, width: 44, top: 0 };
  body.appendChild(sw);
  // Podium/resultaten
  const box = maak("div", "gameContent");
  body.appendChild(box);

  const timers = [];
  let timerId = 0;
  const listeners = { click: [], keydown: [] };
  const document = {
    head, body,
    createElement: t => new El(t),
    getElementById: id => [...body.loop(), ...head.loop()].find(e => e.id === id) || null,
    querySelector: sel => body.querySelector(sel),
    querySelectorAll: sel => body.querySelectorAll(sel),
    addEventListener: (type, fn, capture) =>
      listeners[type].push({ fn, capture: !!capture }),
  };
  const state = {
    players: [{ id: "ik", host }, { id: "ander", host: !host }],
    game: spel,
  };
  const ctx = {
    console, document, state, playerId: "ik",
    renderState: () => {}, renderGame: () => {},
    setTimeout: (fn, ms) => { const id = ++timerId; timers.push({ id, fn, ms }); return id; },
    clearTimeout: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    MutationObserver: class { constructor(cb) { this.cb = cb; } observe() {} },
  };
  ctx.window = { addEventListener: () => {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(dq + "\n;globalThis.__DQ=RONDE_DQ_JS;", ctx);
  vm.runInContext(ctx.__DQ, ctx);
  const flush = (maxMs = 1000) => {
    for (let ronde = 0; ronde < 20; ronde++) {
      const i = timers.findIndex(t => t.ms <= maxMs);
      if (i < 0) return;
      timers.splice(i, 1)[0].fn();
    }
  };
  const klik = target => {
    const e = { target, _gestopt: false, _voorkomen: false,
      preventDefault() { this._voorkomen = true; },
      stopPropagation() { this._gestopt = true; },
      stopImmediatePropagation() { this._gestopt = true; } };
    for (const l of listeners.click.filter(x => x.capture)) l.fn(e);
    if (!e._gestopt) for (const l of listeners.click.filter(x => !x.capture)) l.fn(e);
    return e;
  };
  return { body, head, panel, t1, t2, notice, titel, status, start, random,
    sw, box, state, ctx, timers, flush, klik,
    css: head.children[0]?.textContent || "" };
}

test("dq laagpatroon + css-vangnetten", () => {
  assert.match(dq, /const RONDE_DQ_JS="\("\+rondeDqClient\.toString\(\)\+"\)\(\);";/);
  assert.match(dq, /window\.__fhDq/, "dubbele registratie veilig");
  assert.doesNotMatch(dq, /send\(["'](vote|startGame|rematch)/,
    "client verstuurt zelf geen keuze/start");
  const w = maakWereld();
  assert.match(w.css, /#meerVote,html body #voteStart\{\s*display:none!important\}/);
  assert.match(w.css, /body\.dq-niet-host \.fh-flow-actions\{display:none!important\}/);
  assert.match(w.css, /\.dq-badge\{/);
});

test("dq scroll: lobby-pijl centrisch in de goot, 3px naar links", () => {
  const w = maakWereld();
  // Goot: knop/tip-rechts 303 -> kaartwand 379 (76px),
  // pijl 44 breed: midden = 303+(76-44)/2 = 319, -3 = 316.
  assert.equal(w.sw.style.props.left[0], "316px");
  assert.equal(w.sw.style.props.left[1], "important");
  assert.equal(w.sw.style.props.right[0], "auto");
  const centrum = 316 + 22, gootMidden = (303 + 379) / 2;
  assert.equal(gootMidden - centrum, 3, "klein stukje naar links");
});

test("dq scroll: resultaten-balkje centrisch in goot, 2px naar links", () => {
  const w = maakWereld();
  const breedte = Number(w.css.match(
    /dh-podium #gameContent::-webkit-scrollbar,html body\.dh-podium \.sel-rang-lijst::-webkit-scrollbar,\s*html body\.cy-pano #panoResults::-webkit-scrollbar\{\s*width:(\d+)px/)[1]);
  const links = Number(w.css.match(/border-left:(\d+)px solid transparent/)[1]);
  const rechts = Number(w.css.match(/border-right:(\d+)px solid transparent/)[1]);
  const balkje = breedte - links - rechts;
  assert.equal(balkje, 6, "balkje blijft 6px");
  assert.equal((rechts - links) / 2, 2, "hart 2px links van gootmidden");
  assert.match(w.css, /\.dh-scroll-hint\{\s*margin-right:22px!important\}/,
    "hint-pill dekt het balkje niet af");
});

test("dq niet-host: geen keuze, geen start, wel uitleg", () => {
  const w = maakWereld({ host: false });
  w.flush();
  assert.ok(w.body.classList.contains("dq-niet-host"));
  assert.equal(w.titel.textContent, "👑 De partyleader kiest het spel");
  assert.match(w.status.textContent, /Jij speelt mee/);
  // Gameflow selecteert de tegel; DQ draait dat direct terug.
  w.t1.classList.add("fh-game-selected");
  const e = w.klik(w.t1.children[0]); // tik op tegeltekst
  assert.ok(e._gestopt, "tegel-eigen handler bereikt niet");
  assert.ok(!w.t1.classList.contains("fh-game-selected"), "geen selectie");
  assert.equal(w.t1.attrs["aria-current"], "false");
  assert.match(w.notice.textContent, /Alleen de partyleader kiest/);
  assert.equal(w.t1.querySelector(".dq-badge"), null, "geen gekozen-badge");
  // Startknoppen geblokkeerd, ook synthetisch/verstopt.
  w.start.disabled = false;
  const e2 = w.klik(w.start);
  assert.ok(e2._gestopt && e2._voorkomen, "startklik tegengehouden");
  assert.equal(w.start.textContent, "▶ Start spel", "geen bezig-feedback");
  // Uitleg lezen mag wel (klik niet tegengehouden),
  // selectie die gameflow eraan hing gaat er weer af.
  w.t2.classList.add("fh-game-selected");
  const hoe = w.t2.children[2];
  const e3 = w.klik(hoe);
  assert.ok(!e3._gestopt, "uitlegknop ongemoeid");
  w.flush();
  assert.ok(!w.t2.classList.contains("fh-game-selected"));
});

test("dq host: gekozen-badge + startklik direct bezig, dubbel geblokkeerd", () => {
  const w = maakWereld({ host: true });
  w.t1.classList.add("fh-game-selected");
  w.start.disabled = false;
  w.start.textContent = "▶ Start 🌍 Waar ben ik?";
  w.ctx.renderState({ players: w.state.players, game: null });
  const badge = w.t1.querySelector(".dq-badge");
  assert.ok(badge, "badge op gekozen tegel");
  assert.equal(badge.textContent, "✓ Gekozen");
  // Startklik: bestaande handler is al geweest (bubble),
  // daarna direct bezig-feedback.
  w.klik(w.start);
  assert.equal(w.start.disabled, true);
  assert.equal(w.start.textContent, "⏳ Starten…");
  assert.equal(w.start.attrs["aria-busy"], "true");
  assert.match(w.status.textContent, /Spel wordt gestart/);
  assert.equal(badge.textContent, "⏳ Starten…");
  // Tweede klik + tegelwissel tijdens starten: geblokkeerd.
  const e = w.klik(w.start);
  assert.ok(e._gestopt, "dubbele startklik tegengehouden");
  const e2 = w.klik(w.t2.children[0]);
  assert.ok(e2._gestopt, "keuze wisselen tijdens starten geblokkeerd");
  assert.match(w.status.textContent, /wordt al gestart/);
  // Spel start echt: bezig netjes vrij.
  w.state.game = { id: "pano", startedAt: 1 };
  w.ctx.renderState({ players: w.state.players, game: w.state.game });
  assert.equal(w.start.disabled, false);
  assert.equal(w.start.textContent, "▶ Start 🌍 Waar ben ik?");
  assert.ok(!w.body.classList.contains("dq-bezig"));
});

test("dq host: serverfout of timeout geeft bezig eerlijk vrij", () => {
  const w = maakWereld({ host: true });
  w.t2.classList.add("fh-game-selected");
  w.start.disabled = false;
  w.klik(w.start);
  assert.equal(w.start.textContent, "⏳ Starten…");
  // Serverfout komt via gameNotice terug.
  w.notice.textContent = "Er moeten minimaal twee spelers verbonden zijn om te starten.";
  w.ctx.renderState({ players: w.state.players, game: null });
  assert.equal(w.start.disabled, false, "na fout weer klikbaar");
  // Opnieuw starten, nu blijft alles stil: 10s-vangnet.
  w.klik(w.start);
  assert.equal(w.start.disabled, true);
  assert.ok(w.timers.some(t => t.ms === 10000), "timeout gezet");
  w.flush(10000);
  assert.equal(w.start.disabled, false);
  assert.match(w.status.textContent, /Nog niet gestart/);
});

function podiumWereld({ host }) {
  const w = maakWereld({ host, spel: { id: "podium", ranking: [] } });
  const seg = maak("div", "esPodiumSegment", "", "es-segment");
  seg.appendChild(maak("button", "", "🏆 Ranglijst", "es-aan"));
  seg.appendChild(maak("button", "", "🗳️ Stemmen"));
  const rangPane = maak("div", "", "", "es-pod-pane");
  const rang = maak("div", "selRanglijst", "1. Frank");
  rangPane.appendChild(rang);
  const stemPane = maak("div", "", "", "es-pod-pane es-scroll es-aan");
  const meerVote = maak("div", "meerVote");
  meerVote.appendChild(maak("div", "", "Stem op het volgende spel", "eyebrow"));
  const rematch = maak("button", "rematch", "🔁 Nog één ronde (zelfde spel)");
  const voteStart = maak("button", "voteStart", "Start het winnende spel nu");
  meerVote.appendChild(rematch); meerVote.appendChild(voteStart);
  stemPane.appendChild(meerVote);
  const cta = maak("div", "esPodiumCta");
  const cont = maak("button", "continueGame", "Verder spelen");
  cta.appendChild(cont);
  w.box.appendChild(seg); w.box.appendChild(rangPane);
  w.box.appendChild(stemPane); w.box.appendChild(cta);
  w.ctx.renderGame(w.state.game);
  return { ...w, seg, rangPane, stemPane, cta, cont };
}

test("dq podium host: stemmen weg, rematch + ander spel kiezen blijven", () => {
  const w = podiumWereld({ host: true });
  assert.equal(w.box.querySelector("#meerVote"), null, "stemblok uit DOM");
  assert.equal(w.box.querySelector("#voteStart"), null);
  assert.equal(w.box.querySelector("#esPodiumSegment"), null,
    "Stemmen-segment weg, alleen ranglijst blijft");
  assert.ok(!w.stemPane.parentElement, "lege stem-pane weg");
  assert.ok(w.rangPane.classList.contains("es-aan"), "ranglijst zichtbaar");
  const rematch = w.cta.querySelector("#rematch");
  assert.ok(rematch, "rematch gered naar CTA-rij");
  assert.equal(w.cta.children[0], rematch);
  assert.equal(w.cont.textContent, "🎮 Ander spel kiezen");
  assert.equal(w.box.querySelector("#dqWacht"), null, "host geen wachttekst");
  // Rematch-klik: direct bezig-feedback.
  w.klik(rematch);
  assert.equal(rematch.disabled, true);
  assert.equal(rematch.textContent, "⏳ Starten…");
});

test("dq podium niet-host: geen stemmen/start, wel wachttekst", () => {
  const w = podiumWereld({ host: false });
  assert.equal(w.box.querySelector("#meerVote"), null);
  assert.equal(w.box.querySelector("#rematch"), null, "geen rematch voor niet-host");
  assert.equal(w.box.querySelector("#voteStart"), null);
  const wacht = w.box.querySelector("#dqWacht");
  assert.ok(wacht, "wachttekst zichtbaar");
  assert.match(wacht.textContent, /partyleader kiest het volgende spel/);
  assert.ok(w.rangPane.classList.contains("es-aan"));
});
