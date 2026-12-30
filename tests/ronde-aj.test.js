import { fileURLToPath } from "node:url";
// Ronde AJ: Mr White stabiliteit — sanity-vangnet, fase-
// voortgang bij weg-speler/host, laatste redactie-laag.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { FeesthalRoom } from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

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
}
globalThis.WebSocketPair = class {
  constructor() { this[0] = new FakeSocket(); this[1] = new FakeSocket(); }
};
const EchteResponse = globalThis.Response;
if (!globalThis.__ajResponse) {
  globalThis.__ajResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
async function maakKamer(aantal = 5) {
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
const whiteVan = room => Object.entries(room.mr.rollen)
  .find(([, r]) => r === "mrwhite")[0];

test("ronde AJ bedraad in bouw en eindblok", () => {
  assert.ok(lees("bouw.mjs").includes("feesthal-ronde-aj.js"));
  assert.ok(lees("src/onderdelen/feesthal-eindblok.js").includes("/ronde-aj.js"));
});

test("Mr White: geheim kwijt + corrupte velden crasht niet, partij stopt netjes", async () => {
  const { room, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  assert.equal(room.data.game.id, "mrwhite");
  // Herstart zonder secret + partiële state.
  room.mr = null; room.data.secret = {};
  delete room.data.game.hints; delete room.data.game.levend;
  room.data.game.mrFase = "onbekend";
  await stuur("p2", { type: "chat", text: "hallo" });
  assert.equal(room.data.game, null, "partij netjes gestopt, geen crash");
});

test("Mr White: laatste redactie-laag lekt woord/rollen/stemmen niet", async () => {
  const { room, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game, woord = room.mr.woord, white = whiteVan(room);
  // Simuleer een lek in een eerdere laag.
  g.woord = woord; g.rollen = { ...room.mr.rollen };
  g.laatsteTelling = { [white]: 4 };
  g.stemmen = { p2: white, p3: white };
  const ws = room.stateMessage(white).game;
  assert.ok(!JSON.stringify(ws).includes(woord), "woord niet naar Mr White");
  assert.ok(!("rollen" in ws) && !("laatsteTelling" in ws));
  assert.ok(Object.keys(ws.stemmen).every(k=>k===white), "alleen eigen stem zichtbaar");
  assert.equal(ws.mijnWoord, null);
  const publiek = room.stateMessage("__tv__").game;
  assert.ok(!JSON.stringify(publiek).includes(woord), "woord niet naar publiek/TV");
  assert.equal(publiek.doetMee, false);
  assert.ok(!("categorieHint" in publiek));
});

test("Mr White: weggevallen hintbeurt wordt overgeslagen", async () => {
  const { room, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  for (const id of room.data.game.participants)
    await stuur(id, { type: "mrKlaar" });
  const g = room.data.game;
  assert.equal(g.mrFase, "hints");
  const aanBeurt = g.volgorde[g.beurt];
  room.data.players[aanBeurt].connected = false;
  const ander = g.participants.find(id => id !== aanBeurt);
  await stuur(ander, { type: "chat", text: "waar is hij" });
  assert.notEqual(g.volgorde[g.beurt], aanBeurt, "beurt doorgeschoven");
  assert.ok(g.hints.some(h => h.id === aanBeurt && h.tekst === "—"),
    "overslaan zichtbaar in hints");
});

test("Mr White: raden-respijt kort als Mr White wegvalt, eliminatie plant door zonder host", async () => {
  const { room, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game, white = whiteVan(room);
  g.mrFase = "raden"; g.laatsteUit = { id: white, rol: "mrwhite" };
  g.levend[white] = false; g.endsAt = Date.now() + 30000;
  room.data.players[white].connected = false;
  await stuur("p1", { type: "chat", text: "hij is weg" });
  assert.ok(g.endsAt <= Date.now() + 10000, "respijt verkort naar 10s");
  // Eliminatie met host weg: auto-doorgaan gepland.
  g.mrFase = "eliminatie"; g.endsAt = null; delete g.aaVerderAt;
  room.data.players[room.data.hostId].connected = false;
  const ander = g.participants.find(id =>
    id !== room.data.hostId && room.data.players[id].connected);
  await stuur(ander, { type: "chat", text: "host weg" });
  assert.ok(g.aaVerderAt > Date.now(), "auto-doorgaan gepland");
});
