// Ronde AK: podium / avondmodus / terug-naar-lobby vastlopers.
import test from "node:test";
import assert from "node:assert/strict";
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
if (!globalThis.__akResponse) {
  globalThis.__akResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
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
  await room.fetch(new Request("https://room/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostId: "p1", code: "TEST" }),
  }));
  const socks = {};
  for (let i = 1; i <= aantal; i++) {
    await room.fetch(new Request(
      `https://room/ws?id=p${i}&name=Speler${i}&avatar=captain&color=%23111111`));
    socks["p" + i] = sockets.at(-1);
  }
  const stuur = async (id, msg) => {
    await room.webSocketMessage(socks[id], JSON.stringify(msg));
    await room.queue;
  };
  return { room, socks, stuur };
}

test("avond-podium + home (endGame): avond netjes gestopt, lobby, doel hersteld", async () => {
  const { room, stuur } = await maakKamer(3);
  const doelVoor = room.data.settings.global.goal;
  await stuur("p1", { type: "avondStart", aantal: 3 });
  assert.ok(room.data.avond.queue.every(id => ["pano", "draw", "mrwhite"].includes(id)),
    "avondpool alleen Franks 3 spellen");
  await stuur("p1", { type: "endGame" });
  assert.equal(room.data.game.id, "podium");
  assert.equal(room.data.game.avond.finale, false);
  // Home-knop op het tussenstand-podium.
  await stuur("p1", { type: "endGame" });
  assert.equal(room.data.game, null, "terug in de lobby");
  assert.equal(room.data.avond, null, "avond niet langer actief zonder spel");
  assert.equal(room.data.settings.global.goal, doelVoor, "puntendoel hersteld");
  // En daarna kan er gewoon weer een spel starten.
  await stuur("p1", { type: "startGame", gameId: "draw" });
  assert.equal(room.data.game.id, "draw");
});

test("avond-finale + home: terug naar lobby, geen corrupte avond", async () => {
  const { room, stuur } = await maakKamer(2);
  await stuur("p1", { type: "avondStart", aantal: 3 });
  room.data.avond.index = 2;
  await stuur("p1", { type: "endGame" });
  assert.equal(room.data.game.avond.finale, true);
  await stuur("p1", { type: "endGame" });
  assert.equal(room.data.game, null);
  assert.equal(room.data.avond, null);
});

test("rematch/stemmen/start tijdens avond-podium starten geen los spel", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "avondStart", aantal: 3 });
  await stuur("p1", { type: "endGame" });
  assert.equal(room.data.game.id, "podium");
  for (const msg of [
    { type: "rematch" },
    { type: "vote", gameId: "pano" },
    { type: "voteStart" },
    { type: "startGame", gameId: "pano" },
    { type: "avondStart", aantal: 3 },
  ]) {
    await stuur("p1", msg);
    assert.equal(room.data.game.id, "podium", `${msg.type} breekt de avond niet`);
    assert.equal(room.data.avond.index, 0);
  }
  // De echte knop werkt nog: volgend spel uit de reeks.
  const volgende = room.data.avond.queue[1];
  await stuur("p1", { type: "avondNext" });
  assert.equal(room.data.game.id, volgende);
  assert.equal(room.data.avond.index, 1);
});

test("corrupte oude stand (avond actief, geen spel) herstelt via avondNext", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "avondStart", aantal: 3 });
  room.data.game = null; // oude bug-stand uit opgeslagen data
  await stuur("p1", { type: "startGame", gameId: "draw" });
  assert.equal(room.data.game, null, "geen los spel door de avond heen");
  await stuur("p1", { type: "avondNext" });
  assert.equal(room.data.game.id, room.data.avond.queue[0], "reeks hervat");
});

test.skip("podium-stemmen: vertrek van laatste niet-stemmer start het spel"+" [DQ host kiest]", async () => {
  const { room, socks, stuur } = await maakKamer(3);
  room.data.players.p1.score = 300;
  room.data.players.p2.score = 200;
  room.data.players.p3.score = 100;
  room.makePodium();
  await room.commit();
  assert.deepEqual(room.data.game.ranking.map(x => x.score), [300, 200, 100],
    "ranking gesorteerd, winnaar bovenaan");
  await stuur("p1", { type: "vote", gameId: "draw" });
  await stuur("p2", { type: "vote", gameId: "draw" });
  assert.equal(room.data.game.id, "podium", "wacht op derde stem");
  await room.webSocketClose(socks.p3, 1000, "weg", true);
  await room.queue;
  assert.equal(room.data.game.id, "draw", "iedereen die er nog is heeft gestemd");
});

test("podium zonder avond + home: terug naar lobby, ook als doel bereikt was", async () => {
  const { room, stuur } = await maakKamer(2);
  room.data.players.p1.score = 99999;
  room.makePodium();
  await room.commit();
  await stuur("p2", { type: "endGame" });
  assert.equal(room.data.game.id, "podium", "niet-host sluit het podium niet");
  await stuur("p1", { type: "endGame" });
  assert.equal(room.data.game, null, "host terug naar lobby");
});

test("finale-gelijkspel: gedeelde kampioenen, geen 'net niet' voor nummer 2", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "avondStart", aantal: 3 });
  room.data.players.p1.score = 500;
  room.data.players.p2.score = 500;
  room.data.players.p3.score = 100;
  room.data.avond.index = 2;
  await stuur("p1", { type: "endGame" });
  const g = room.data.game;
  assert.deepEqual(g.gelijkspel, ["Speler1", "Speler2"]);
  assert.ok(g.titels.some(t => t.titel.includes("Gedeelde Kampioenen")
    && t.naam.includes("Speler1") && t.naam.includes("Speler2")));
  assert.ok(!g.titels.some(t => t.titel.includes("Net niet")),
    "gelijke nummer 2 is geen verliezer");
});

test("ronde-ak script wordt geserveerd en staat in de pagina", async () => {
  const pagina = await (await worker.fetch(
    new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, /\/app\.js\?v=20261230dc/);
  const js = await (await worker.fetch(
    new Request("https://feesthal.test/ronde-ak.js?v=20261230dc"), {}, {})).text();
  assert.match(js, /avondPodium/);
});
