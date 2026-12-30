import { fileURLToPath } from "node:url";
// Ronde W (scriptversie ar): audit-P0's Mr White/geo/lobby.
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
  async setAlarm(w) {
    if (!Number.isFinite(w)) throw new Error("alarm geen getal: " + w);
    this.alarm = w;
  }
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
if (!globalThis.__rwResponse) {
  globalThis.__rwResponse = true;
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
  return { room, socks, stuur, ctx };
}

test("ronde W: Mr White alarm in eliminatie corrumpeert niet", async () => {
  const { room, stuur, ctx } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  assert.equal(g.id, "mrwhite");
  // Te vroeg alarm tijdens onthullen: geen reveal.
  await room.onAlarm();
  assert.equal(room.data.game.revealed, false);
  assert.equal(room.data.game.mrFase, "onthullen");
  // Eliminatie: endsAt null, syncAlarm mag niet gooien.
  g.mrFase = "eliminatie"; g.endsAt = null;
  await room.syncAlarm();
  assert.equal(ctx.storage.alarm, null);
  await room.onAlarm();
  assert.equal(room.data.game.revealed, false);
  assert.equal(room.data.game.mrFase, "eliminatie");
  // Generieke reveal/autoReveal raken Mr White niet.
  await room.revealCurrent();
  await room.autoReveal();
  assert.equal(room.data.game.revealed, false);
});

test("ronde W: Mr White disconnect herrekent stemmen", async () => {
  const { room, socks, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  room.mrNaarStemmen(g);
  // 4 van 5 stemmen op p2, p5 vertrekt -> tally moet vuren.
  for (const id of ["p1", "p2", "p3", "p4"])
    await stuur(id, { type: "mrStem", doel: id === "p2" ? "p3" : "p2" });
  assert.equal(room.data.game.mrFase, "stemmen");
  room.data.players.p5.connected = true;
  await room.leave(socks.p5);
  assert.notEqual(room.data.game.mrFase, "stemmen",
    "tally na vertrek van laatste niet-stemmer");
});

test("ronde W: lege Mr White-raad verbruikt geen kans, meervoud telt", async () => {
  const { room, socks, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  const white = Object.keys(room.mr.rollen)
    .find(id => room.mr.rollen[id] === "mrwhite");
  room.mr.woord = "oliebollen";
  g.mrFase = "raden"; g.laatsteUit = { id: white, rol: "mrwhite" };
  g.levend[white] = false; g.endsAt = Date.now() + 30000;
  await stuur(white, { type: "mrRaad", tekst: "  " });
  assert.equal(room.data.game.mrFase, "raden", "leeg verbruikt niets");
  await stuur(white, { type: "mrRaad", tekst: "oliebol" });
  assert.equal(room.data.game.mrFase, "einde");
  assert.equal(room.data.game.winnaar, "mrwhite-geraden");
});

test("ronde W: geo pin over datumgrens, volgende foto lekt niet", async () => {
  const { room, stuur } = await maakKamer(2);
  await stuur("p1", { type: "startGame", gameId: "pano" });
  const g = room.data.game;
  assert.equal(g.id, "pano");
  await stuur("p1", { type: "panoGuess", lat: 52, lng: 190 });
  assert.equal(room.pano.guesses.p1.lon, -170);
  g.volgendeImg = "https://voorbeeld/volgende.jpg";
  const staat = room.stateMessage("p2");
  assert.equal(staat.game.volgendeImg, undefined);
});

test("ronde W: lobby/instellingen CSS en bier-regen", () => {
  const w = lees("src/onderdelen/feesthal-ronde-w.js");
  assert.ok(w.includes("body:not([data-inroom]) #reactBar"));
  assert.ok(w.includes("body.rs-instellingen #reactBar"));
  assert.ok(w.includes("rwPresetsDetails"));
  assert.ok(w.includes("verplaatsStrip"));
  assert.ok(w.includes('getElementById("panel-games")'));
  const f = lees("src/onderdelen/feesthal-features.js");
  assert.ok(f.includes('"🍺"') && f.includes('"🙌"'));
  const i = lees("src/onderdelen/feesthal-ronde-i.js");
  assert.ok(i.includes("slice(-60)"));
  assert.ok(i.includes("Math.min(1000,(g.drawerBonus||0)+200)"));
});

test("ronde W: worker serveert ronde-w.js versie ar", async () => {
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-w.js"), {})).text();
  assert.ok(js.includes("rwStijl") && js.includes("__name"));
});
