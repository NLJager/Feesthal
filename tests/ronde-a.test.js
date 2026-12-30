// Ronde A: timer-begrenzing, score-uitleg, offline-ranglijst,
// Golflengte-steal, persoonlijke blufvragen, verborgen finale-stand,
// en niemand hangt op een offline speler.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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
  states() { return this.sent.filter(x => x.type === "state"); }
  errors() { return this.sent.filter(x => x.type === "error").map(x => x.message); }
  chats() { return this.sent.filter(x => x.type === "chat").map(x => x.message.text); }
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

async function maakKamer(aantal = 2) {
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
  const score = id => room.data.players[id].score || 0;
  return { room, ctx, s, send, join, score };
}

test("timer-stapeling moeilijkheid × rustig is logisch begrensd", async () => {
  const k = await maakKamer(2);
  const tabel = {
    // [quiz(20s), draw(90s), stroop(10s)]
    "makkelijk|false": [28, 126, 14],
    "makkelijk|true": [35, 158, 18],   // plafond 1,75×, geen 2,1× (189s)
    "normaal|false": [20, 90, 10],
    "normaal|true": [30, 135, 15],
    "moeilijk|false": [14, 63, 7],
    "moeilijk|true": [20, 90, 10],     // rustig haalt tijdsdruk weg tot normaal
  };
  for (const [sleutel, verwacht] of Object.entries(tabel)) {
    const [diff, rustig] = sleutel.split("|");
    k.room.data.difficulty = diff;
    k.room.data.rustig = rustig === "true";
    assert.deepEqual(
      [k.room.timer("quiz"), k.room.timer("draw"), k.room.timer("stroop")],
      verwacht, sleutel);
  }
  // Eigen host-timer blijft de basis waar de factor op werkt.
  k.room.data.settings.games.quiz.timer = 60;
  k.room.data.difficulty = "makkelijk"; k.room.data.rustig = true;
  assert.equal(k.room.timer("quiz"), 105, "60 × 1,75");
});

test("offline spelers staan grijs met weg-label in ranglijsten", async () => {
  const k = await maakKamer(2);
  k.room.data.players.p2.score = 500;
  k.room.data.players.p2.connected = false;
  k.room.makePodium();
  const ranking = k.room.data.game.ranking;
  assert.equal(ranking[0].id, "p2");
  assert.equal(ranking[0].connected, false, "podium-ranglijst kent offline-status");
  assert.equal(ranking[1].connected, true);
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("player-offline"), "klassement/podium markeert offline");
  assert.ok(pagina.includes("even weg"), "weg-label in de pagina");
  const selectie = await (await worker.fetch(new Request("https://x/selectie.js"), env)).text();
  assert.ok(selectie.includes("player-offline") && selectie.includes("even weg"),
    "volledige ranglijst markeert offline");
  const rondeA = await (await worker.fetch(new Request("https://x/ronde-a.js"), env)).text();
  assert.ok(rondeA.includes(".player-offline"), "grijze offline-stijl");
});

test.skip("score-uitleg: basis + dubbel + combo = totaal in de strip [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "quiz" });
  let voorLaatste = 0;
  for (let ronde = 0; ronde < 8; ronde++) {
    if (ronde === 7) voorLaatste = k.score("p1");
    await k.send(k.s[0], { type: "xAnswer", value: k.room.extra.answer });
    await k.send(k.s[1], { type: "xAnswer", value: "fout" });
    assert.equal(k.room.data.game.revealed, true);
    if (ronde < 7) await k.send(k.s[0], { type: "xNext" });
  }
  const u = k.room.data.game.scoreUitleg.p1;
  // Basis bevat snelheidspunten (max 1000, zakt met de tijd):
  // exact 1000 assert-en flikkerde onder belasting (997 gezien).
  assert.ok(u.basis > 900 && u.basis <= 1000, `basis ~1000, kreeg ${u.basis}`);
  assert.equal(u.dubbel, u.basis, "laatste ronde dubbel = basis erbij");
  assert.equal(u.combo, 500, "combo ×8 = max 500");
  assert.equal(u.comboN, 8);
  assert.equal(u.totaal, u.basis + u.dubbel + u.combo);
  assert.equal(k.score("p1") - voorLaatste, u.totaal, "strip-totaal = echte scorewinst");
  assert.equal(k.room.data.game.results.p1.points, u.basis, "results blijft de basis (incl. snelheid)");
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const verbeter = await (await worker.fetch(new Request("https://x/verbeter.js"), env)).text();
  assert.ok(verbeter.includes("scoreUitleg"), "strip gebruikt de uitleg");
  assert.ok(verbeter.includes("⭐ dubbel") && verbeter.includes("🔥 combo") && verbeter.includes("🚀 comeback"),
    "strip legt bonussen uit");
});

test.skip("score-uitleg kent ook de comeback-bonus [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  k.room.data.players.p1.score = 5000;
  k.room.data.players.p2.score = 0;
  k.room.data.avond = { active: true, index: 4, queue: ["bluf", "zeg", "golf", "quiz", "emoji"],
    klaar: [], startScores: {}, spelWins: {}, podiumVoor: -1 };
  k.room.data.game.round = 7;
  const goed = k.room.data.game.options.indexOf(k.room.zat.answer);
  const fout = k.room.data.game.options.findIndex((_, i) => i !== goed);
  await k.send(k.s[0], { type: "zKies", value: fout });
  await k.send(k.s[1], { type: "zKies", value: goed });
  const u = k.room.data.game.scoreUitleg.p2;
  assert.ok(u.comeback > 0, "comeback in uitleg");
  assert.equal(u.totaal, k.score("p2"), "totaal = scorewinst van de onderste");
  assert.equal(u.basis + u.dubbel + u.combo + u.comeback, u.totaal);
});

test.skip("Golflengte-steal: ruim gemist mag links/rechts gokken voor +200 [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "golf" });
  const zender = k.room.data.game.zenderId;
  const doel = k.room.zat.target;
  const idx = id => ["p1", "p2", "p3"].indexOf(id);
  const raders = ["p1", "p2", "p3"].filter(id => id !== zender);
  await k.send(k.s[idx(zender)], { type: "zHint", value: "een hint" });
  await k.send(k.s[idx(raders[0])], { type: "zSlider", value: doel }); // exact
  const mis = doel >= 50 ? doel - 50 : doel + 50;
  await k.send(k.s[idx(raders[1])], { type: "zSlider", value: mis }); // 50 ernaast
  let g = k.room.data.game;
  assert.equal(g.fase, "steal", "steal-fase na ruim missen");
  assert.deepEqual(g.stealVoor, [raders[1]], "alleen de misser mag stelen");
  assert.equal(g.revealed, false);
  // Dichtbij-speler en zender kunnen niet stelen
  await k.send(k.s[idx(raders[0])], { type: "zSteal", value: "links" });
  assert.equal(k.room.data.game.fase, "steal");
  // Goede richting: doel ligt rechts van mis als doel>=50, anders links
  await k.send(k.s[idx(raders[1])], { type: "zSteal", value: doel >= 50 ? "rechts" : "links" });
  g = k.room.data.game;
  assert.equal(g.revealed, true);
  assert.equal(k.score(raders[0]), 1000);
  assert.equal(k.score(raders[1]), 200, "basis 0 + steal 200");
  assert.equal(g.results[raders[1]].steal.goed, true);
  assert.equal(k.score(zender), 250, "zenderbonus over basis (1000+0)/2/2, steal telt niet mee");
});

test.skip("persoonlijke blufvraag: antwoord geheim, auteur stemt niet en scoort niet op eigen antwoord [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  // Validatie
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "bluf", tekst: "Geen streepjes hier", antwoord: "x" });
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "bluf", tekst: "Bruno heet ___ .", antwoord: "Bruno" });
  assert.equal(k.room.stateMessage("p1").eigenVragen.bluf.length, 0, "ongeldige zinnen geweigerd");
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "bluf",
    tekst: "De hond van Frank heet ___ .", antwoord: "Bruno" });
  const voorAuteur = k.room.stateMessage("p1").eigenVragen.bluf;
  const voorAnder = k.room.stateMessage("p2").eigenVragen.bluf;
  assert.equal(voorAuteur.length, 1);
  assert.equal(voorAuteur[0].antwoord, "Bruno", "auteur ziet eigen antwoord");
  assert.equal(voorAnder[0].antwoord, null, "antwoord verborgen voor anderen");

  await k.send(k.s[0], { type: "startGame", gameId: "bluf" });
  let gezien = false;
  for (let ronde = 0; ronde < 5 && !gezien; ronde++) {
    const g = k.room.data.game;
    const eigen = g.prompt === "De hond van Frank heet ___ .";
    if (eigen) {
      gezien = true;
      assert.equal(g.eigenVan, "Speler1", "auteursbadge");
      // Auteur schrijft het echte antwoord: geen 1000 punten.
      await k.send(k.s[0], { type: "zTekst", value: "Bruno" });
      await k.send(k.s[1], { type: "zTekst", value: "Fikkie" });
      assert.equal(k.room.data.game.fase, "stem");
      assert.equal(k.room.data.game.guesses.p1, true, "auteur stemt niet mee");
      const echt = k.room.zat.options.findIndex(o => o.author === null && !o.afleider);
      await k.send(k.s[0], { type: "zStem", value: echt }); // genegeerd
      assert.equal(k.room.zat.votes.p1, undefined);
      const scoreVoor = k.score("p1");
      await k.send(k.s[1], { type: "zStem", value: echt });
      assert.equal(k.room.data.game.revealed, true);
      assert.equal(k.score("p1"), scoreVoor, "auteur scoort niet op eigen antwoord");
      assert.equal(k.room.data.game.results.p2.correct, true);
    } else {
      await k.send(k.s[0], { type: "zTekst", value: "bluf een" });
      await k.send(k.s[1], { type: "zTekst", value: "bluf twee" });
      const echt = k.room.zat.options.findIndex(o => o.author === null && !o.afleider);
      await k.send(k.s[0], { type: "zStem", value: echt });
      await k.send(k.s[1], { type: "zStem", value: echt });
      if (ronde < 4) await k.send(k.s[0], { type: "zNext" });
    }
  }
  assert.ok(gezien, "persoonlijke blufvraag kwam met voorrang aan bod");
});

test("verborgen stand tijdens het laatste avondspel, zichtbaar op het podium", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "avondStart", aantal: 3 });
  assert.equal(k.room.stateMessage("p1").standVerborgen, false, "eerste spel: stand zichtbaar");
  k.room.data.avond.index = k.room.data.avond.queue.length - 1;
  const staat = k.room.stateMessage("p1");
  assert.equal(staat.standVerborgen, true, "finale-spel: stand verborgen");
  assert.equal(staat.game.standVerborgen, true);
  k.room.makePodium();
  assert.equal(k.room.stateMessage("p1").standVerborgen, false, "podium onthult de stand");
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const js = await (await worker.fetch(new Request("https://x/ronde-a.js"), env)).text();
  assert.ok(js.includes("data-stand-verborgen") && js.includes("blur(7px)"), "scores geblurd");
  assert.ok(js.includes("stand blijft verborgen"), "finale-banner");
});

test.skip("verborgen stand: geen leiding-melding in de chat tijdens de finale [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  k.room.data.players.p1.score = 0;
  k.room.data.players.p2.score = 100;
  k.room.data.avond = { active: true, index: 2, queue: ["zeg", "golf", "emoji"],
    klaar: [], startScores: {}, spelWins: {}, podiumVoor: -1 };
  const goed = k.room.data.game.options.indexOf(k.room.zat.answer);
  const fout = k.room.data.game.options.findIndex((_, i) => i !== goed);
  await k.send(k.s[0], { type: "zKies", value: goed }); // p1 neemt de leiding over
  await k.send(k.s[1], { type: "zKies", value: fout });
  assert.ok(k.score("p1") > k.score("p2"), "leiding echt overgenomen");
  assert.ok(!k.s[0].chats().some(t => /leiding/i.test(t)), "maar niet verklapt in de chat");
});

test.skip("niemand hangt op een offline speler: tekenaar alleen, zender weg, iedereen echt [slapend spel: allowlist CL]", async () => {
  // Teken & Raad: enige rader gaat offline -> meteen onthuld
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "draw" });
  assert.equal(k.room.data.game.drawerId, "p1");
  await k.room.webSocketClose(k.s[1]);
  assert.equal(k.room.data.players.p2.connected, false);
  assert.equal(k.room.data.game.revealed, true, "geen 90s wachten op een offline rader");

  // Golflengte: zender verdwijnt tijdens de hint -> door naar raden
  const k2 = await maakKamer(2);
  await k2.send(k2.s[0], { type: "startGame", gameId: "golf" });
  assert.equal(k2.room.data.game.zenderId, "p1");
  await k2.room.webSocketClose(k2.s[0]);
  assert.equal(k2.room.data.game.fase, "raad", "hint-fase slaat door zonder zender");
  assert.match(k2.room.data.game.hint, /geen hint/);

  // Blufquiz: iedereen schreef het echte antwoord -> niemand kan
  // stemmen, dus meteen onthullen in plaats van stemtimer uitzitten
  const k3 = await maakKamer(2);
  await k3.send(k3.s[0], { type: "startGame", gameId: "bluf" });
  const antwoord = k3.room.zat.answer;
  await k3.send(k3.s[0], { type: "zTekst", value: antwoord });
  await k3.send(k3.s[1], { type: "zTekst", value: antwoord });
  assert.equal(k3.room.data.game.revealed, true);
  assert.equal(k3.score("p1"), 1000);
  assert.equal(k3.score("p2"), 1000);

  // Reflex: enige online speler klikt te vroeg, ander offline
  const k4 = await maakKamer(2);
  await k4.send(k4.s[0], { type: "startGame", gameId: "reflex" });
  await k4.room.webSocketClose(k4.s[1]);
  await k4.send(k4.s[0], { type: "xClick" });
  assert.equal(k4.room.data.game.revealed, true, "geen leeg groen signaal");
});

test.skip("pauze + offline + hervatten onthult alsnog [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  await k.send(k.s[0], { type: "pauze" });
  assert.ok(k.room.data.game.pausedAt);
  await k.room.webSocketClose(k.s[1]); // p2 weg tijdens pauze
  await k.send(k.s[0], { type: "zTekst", value: "woord" }); // geblokkeerd door pauze
  assert.equal(k.room.data.game.revealed, false, "tijdens pauze onthult er niets");
  await k.send(k.s[0], { type: "hervat" });
  await k.send(k.s[0], { type: "zTekst", value: "woord" });
  assert.equal(k.room.data.game.revealed, true, "na hervatten telt alleen wie er is");
});

test("versie u, ronde-a-route en gefaseerde bluf-onthulling in de client", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/ronde-a.js?v=20261230co"), "ronde-a met versie u in pagina");
  assert.ok(!pagina.includes("20261228t"), "geen oude versie meer");
  const res = await worker.fetch(new Request("https://x/ronde-a.js?v=20261230co"), env);
  assert.equal(res.status, 200);
  const js = await res.text();
  assert.ok(js.startsWith("var __name="), "__name-helper");
  assert.doesNotThrow(() => new Script(js), "syntactisch geldig");
  assert.ok(js.includes("ra-fase-verborgen"), "gefaseerde onthulling aanwezig");
  const bron = await readFile(new URL("../src/onderdelen/feesthal-ronde-a.js", import.meta.url), "utf8");
  assert.ok(bron.includes("Bruno") && bron.includes("Klazienaveen"), "content met subtiele Klazienaveen-humor");
});
