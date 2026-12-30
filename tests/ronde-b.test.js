// Ronde B: lobby-voorprogramma (ready-check, warming-up poll, lege
// stoelen, join-pop, naamgenerator), onboarding-voorbeeldkaarten,
// onthullingschoreografie (wie koos wat, rangbeweging, top-5),
// podium-superlatieven uit echte stats, presets en toegankelijkheid.
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker, { FeesthalRoom } from "../src/index.js";

class FakeStorage {
  values = new Map(); alarm = null;
  async get(k) { return this.values.get(k) ?? null; }
  async put(k, v) { this.values.set(k, structuredClone(v)); }
  async delete(k) { this.values.delete(k); }
  async setAlarm(w) { this.alarm = w; }
  async deleteAlarm() { this.alarm = null; }
}
class FakeSocket {
  constructor() { this.sent = []; this.attachment = null; }
  serializeAttachment(a) { this.attachment = a; }
  deserializeAttachment() { return this.attachment; }
  send(raw) { this.sent.push(JSON.parse(raw)); }
}
globalThis.WebSocketPair = class {
  constructor() { this[0] = new FakeSocket(); this[1] = new FakeSocket(); }
};
const EchteResponse = globalThis.Response;
globalThis.Response = class extends EchteResponse {
  constructor(body, init = {}) {
    if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
    else super(body, init);
  }
  get status() { return this._status ?? super.status; }
};

async function maakKamer(aantal = 3) {
  const sockets = [];
  const ctx = {
    storage: new FakeStorage(), sockets,
    blockConcurrencyWhile: fn => fn(),
    acceptWebSocket(ws) { sockets.push(ws); },
    getWebSockets: () => sockets,
    waitUntil() {},
  };
  const room = new FeesthalRoom(ctx, {});
  await room.ready;
  const r = await room.fetch(new Request("https://room/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostId: "p1", code: "TEST" }),
  }));
  assert.equal(r.status, 201);
  const join = async (id, name) => {
    const res = await room.fetch(new Request(
      `https://room/ws?id=${id}&name=${encodeURIComponent(name)}&avatar=captain&color=%23111111`));
    assert.equal(res.status, 101, `join ${id}`);
    return sockets.at(-1);
  };
  const s = [];
  for (let i = 1; i <= aantal; i++) s.push(await join("p" + i, "Speler" + i));
  room.data.settings.global.goal = 100000;
  room.data.settings.global.finishRule = "game";
  await room.save();
  const send = (sock, obj) => room.webSocketMessage(sock, JSON.stringify(obj));
  return { room, s, send, join };
}
const env = { ROOMS: { idFromName: () => "GLOBAL",
  get: () => ({ fetch: async () => new Response("{}") }) } };
const haal = async pad => (await worker.fetch(new Request("https://x" + pad), env)).text();

test.skip("ready-check: per speler, host ziet wie klaar is, reset bij spelstart [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "rbReady", value: true });
  await k.send(k.s[1], { type: "rbReady", value: true });
  let m = k.room.stateMessage("p1");
  assert.deepEqual(m.rb.ready, { p1: true, p2: true });
  await k.send(k.s[1], { type: "rbReady", value: false });
  assert.equal(k.room.stateMessage("p1").rb.ready.p2, false, "weer uitzetten kan");
  await k.send(k.s[1], { type: "rbReady" }); // toggle
  assert.equal(k.room.stateMessage("p1").rb.ready.p2, true);
  // Spel start: ready-check reset voor de volgende lobby
  await k.send(k.s[0], { type: "startGame", gameId: "quiz" });
  assert.deepEqual(k.room.stateMessage("p1").rb.ready, {});
  // Tijdens het spel doet rbReady niets
  await k.send(k.s[0], { type: "rbReady", value: true });
  assert.deepEqual(k.room.stateMessage("p1").rb.ready, {});
});

test.skip("warming-up poll: stemmen, wijzigen, telling en publieksfavoriet-materiaal [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "rbPoll", targetId: "p2" });
  await k.send(k.s[1], { type: "rbPoll", targetId: "p2" });
  await k.send(k.s[2], { type: "rbPoll", targetId: "p3" });
  let m = k.room.stateMessage("p1");
  assert.deepEqual(m.rb.pollTelling, { p2: 2, p3: 1 });
  assert.equal(m.rb.mijnPollStem, "p2");
  // Stem wijzigen + ongeldig doel genegeerd
  await k.send(k.s[2], { type: "rbPoll", targetId: "p2" });
  await k.send(k.s[2], { type: "rbPoll", targetId: "bestaat-niet" });
  assert.deepEqual(k.room.stateMessage("p3").rb.pollTelling, { p2: 3 });
  // Bij spelstart wordt de uitslag bewaard, de poll zelf leeggemaakt
  await k.send(k.s[0], { type: "startGame", gameId: "quiz" });
  m = k.room.stateMessage("p1");
  assert.deepEqual(m.rb.pollTelling, {});
  assert.deepEqual(k.room.data.rb.pollUitslag, { p2: 3 });
});

test("presets: Kort/Klassiek/Marathon + tempo + pittigheid, alleen host", async () => {
  const k = await maakKamer(2);
  // Niet-host kan niets
  await k.send(k.s[1], { type: "rbPreset", preset: "marathon", tempo: "snel", pittigheid: "pittig" });
  assert.equal(k.room.data.rb?.preset ?? null, null);
  // Kort + snel + pittig
  await k.send(k.s[0], { type: "rbPreset", preset: "kort", tempo: "snel", pittigheid: "pittig" });
  let d = k.room.data;
  assert.equal(d.rb.preset, "kort");
  assert.equal(d.rb.avondAantal, 3);
  assert.equal(d.difficulty, "moeilijk");
  assert.equal(d.rustig, false);
  assert.equal(d.settings.games.quiz.rounds, 5, "kort: 8 × 0,6 = 5 rondes");
  assert.equal(d.settings.games.wie.rounds, 3, "kort: minimum 3 rondes");
  assert.equal(d.settings.games.quiz.timer, 15, "snel: 20 × 0,75");
  // Marathon + rustig + mild: rustig via bestaande begrensde timers
  await k.send(k.s[0], { type: "rbPreset", preset: "marathon", tempo: "rustig", pittigheid: "mild" });
  d = k.room.data;
  assert.equal(d.rb.avondAantal, 7);
  assert.equal(d.difficulty, "makkelijk");
  assert.equal(d.rustig, true);
  assert.equal(d.settings.games.quiz.rounds, 12, "marathon: 8 × 1,5");
  assert.equal(d.settings.games.quiz.timer, 20, "rustig stapelt niet op de basistimer");
  assert.equal(k.room.timer("quiz"), 35, "makkelijk+rustig blijft begrensd op 1,75×");
  // Klassiek herstelt de standaard
  await k.send(k.s[0], { type: "rbPreset", preset: "klassiek", tempo: "normaal", pittigheid: "normaal" });
  d = k.room.data;
  assert.equal(d.rb.avondAantal, 5);
  assert.equal(d.settings.games.quiz.rounds, 8);
  assert.equal(d.settings.games.quiz.timer, 20);
  assert.equal(d.difficulty, "normaal");
  assert.equal(d.rustig, false);
  const m = k.room.stateMessage("p2");
  assert.equal(m.rb.preset, "klassiek", "iedereen ziet de preset-stand");
});

test.skip("onthulling: wie koos wat, punten, rangbeweging en top-5 [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  k.room.data.players.p1.score = 0;
  k.room.data.players.p2.score = 500;
  k.room.data.players.p3.score = 100;
  await k.send(k.s[0], { type: "startGame", gameId: "quiz" });
  const goed = k.room.extra.answer;
  await k.send(k.s[0], { type: "xAnswer", value: goed });
  await k.send(k.s[1], { type: "xAnswer", value: "fout" });
  await k.send(k.s[2], { type: "xAnswer", value: "ook fout" });
  const g = k.room.data.game;
  assert.equal(g.revealed, true);
  const o = g.rbOnthulling;
  assert.ok(o, "onthullingsdata aanwezig");
  assert.equal(o.keuzes.length, 3);
  const mijn = o.keuzes.find(x => x.id === "p1");
  assert.equal(mijn.keuze, goed, "wie koos wat: echte keuze");
  assert.equal(mijn.correct, true);
  assert.ok(mijn.punten > 0);
  assert.equal(mijn.van, 3, "stond derde");
  assert.equal(mijn.naar, 1, "springt naar plek 1");
  assert.equal(mijn.beweging, 2, "▲ 2");
  const p2 = o.keuzes.find(x => x.id === "p2");
  assert.equal(p2.correct, false);
  assert.equal(p2.beweging, -1, "▼ 1");
  assert.equal(o.top5.length, 3);
  assert.equal(o.top5[0].id, "p1");
  // Stats voor superlatieven zijn echt bijgehouden
  const stats = k.room.data.rb.stats;
  assert.equal(stats.p1.rondes, 1);
  assert.equal(stats.p1.goed, 1);
  assert.equal(stats.p1.besteStreak, 1);
  assert.equal(stats.p1.stijging, 2);
  assert.equal(stats.p2.goed, 0);
  // Niet dubbel tellen bij een tweede reveal-aanroep
  await k.room.revealCurrent();
  assert.equal(k.room.data.rb.stats.p1.rondes, 1);
});

test.skip("podium-superlatieven komen uit echte stats en de poll [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "rbPoll", targetId: "p3" });
  await k.send(k.s[1], { type: "rbPoll", targetId: "p3" });
  await k.send(k.s[0], { type: "startGame", gameId: "quiz" });
  // Drie rondes: p1 altijd goed, de rest fout
  for (let ronde = 0; ronde < 3; ronde++) {
    await k.send(k.s[0], { type: "xAnswer", value: k.room.extra.answer });
    await k.send(k.s[1], { type: "xAnswer", value: "fout" });
    await k.send(k.s[2], { type: "xAnswer", value: "fout" });
    if (ronde < 2) await k.send(k.s[0], { type: "xNext" });
  }
  k.room.makePodium();
  const sup = k.room.data.game.rbSuperlatieven;
  assert.ok(sup.length >= 2, "superlatieven aanwezig: " + JSON.stringify(sup));
  const scherp = sup.find(x => x.titel === "Scherpste van de avond");
  assert.equal(scherp.naam, "Speler1");
  assert.match(scherp.detail, /3 van 3 rondes goed \(100%\)/);
  const favoriet = sup.find(x => x.titel === "Publieksfavoriet");
  assert.equal(favoriet.naam, "Speler3", "poll-winnaar wordt publieksfavoriet");
  assert.match(favoriet.detail, /2 stemmen/);
  assert.equal(k.room.data.game.rbTop5[0].name, "Speler1");
  // Niemand krijgt twee titels als er een ander beschikbaar is
  const namen = sup.map(x => x.naam);
  assert.equal(new Set(namen).size, namen.length, "titels verdeeld");
});

test("client: voorprogramma, onboarding, presets en toegankelijkheid in /ronde-b.js", async () => {
  const pagina = await haal("/");
  assert.ok(pagina.includes("/ronde-b.js?v=20261230cq"), "ronde-b met versie v in pagina");
  assert.ok(!pagina.includes("20261228u"), "oude versie u weg");
  const js = await haal("/ronde-b.js?v=20261230cq");
  assert.ok(js.startsWith("var __name="), "__name-helper");
  assert.doesNotThrow(() => new Script(js), "syntactisch geldig");
  // Voorprogramma
  for (const tekst of ["🎬 Voorprogramma", "nog plek voor", "tafel vol",
    "Wie wint vanavond?", "✓ Ik ben klaar!", "rb-join-pop", "schuift aan",
    "✓ klaar", "… wacht", "wacht op:"])
    assert.ok(js.includes(tekst), "voorprogramma: " + tekst);
  // Naamgenerator met grappige NL namen
  for (const tekst of ["rbNaamSpin", "Bitterbal Bert", "Klazienaveense Kees",
    "Bruno de Beagle", "Stroopwafel Saar"])
    assert.ok(js.includes(tekst), "naamgenerator: " + tekst);
  // Onboarding: voorbeeldkaart voor alle 16 spellen
  for (const id of ["higher", "geo", "draw", "estimate", "pano", "rekenen",
    "stroop", "spreuk", "quiz", "reflex", "bluf", "waarschijnlijk",
    "golf", "zeg", "emoji", "wie"])
    assert.ok(js.includes(id + ":["), "voorbeeldkaart: " + id);
  assert.ok(js.includes("Zo werkt het · 3 seconden"));
  assert.ok(js.includes("rbOnboard"), "voorbeeldstrip vóór de eerste ronde");
  assert.ok(js.includes("rb-info-knop"), "ⓘ op bibliotheektegel");
  // Onthullingschoreografie
  for (const tekst of ["🥁 …en de uitslag is…", "rbOnthul", "rb-top5",
    "▲", "▼", "– gelijk", "Superlatieven van de avond"])
    assert.ok(js.includes(tekst), "onthulling: " + tekst);
  // Presets één scherm + geavanceerd eronder
  for (const tekst of ["Avond-preset", "⚡ Kort", "🍺 Klassiek", "🌙 Marathon",
    "Tempo", "Pittigheid", "Geluid", "🔧 Geavanceerd", "rbPreset"])
    assert.ok(js.includes(tekst), "presets: " + tekst);
  // Toegankelijkheid: vorm+kleur+label, aria, contrast, reduced-motion
  for (const tekst of ["✓ Gekozen", "aria-pressed", "focus-visible",
    "prefers-reduced-motion", 'data-effects="off"', "aria-live"])
    assert.ok(js.includes(tekst), "toegankelijkheid: " + tekst);
});
