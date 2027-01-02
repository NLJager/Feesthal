// Ronde AZ: geo hint-ladder (90/80/50/35 cumulatief, privé),
// klokoffset via serverNow-piggyback, tekst-deelkaart (bv).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { FeesthalRoom } from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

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

async function kamer(code) {
  const sockets = [];
  const ctx = {
    storage: new FakeStorage(), sockets,
    blockConcurrencyWhile: fn => fn(),
    acceptWebSocket(ws) { sockets.push(ws); },
    getWebSockets: () => sockets,
    waitUntil(p) { this._wacht = p; },
  };
  const room = new FeesthalRoom(ctx, {});
  await room.ready;
  await room.fetch(new Request("https://room/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostId: "p1", code }),
  }));
  const join = async id => {
    await room.fetch(new Request(
      `https://room/ws?id=${id}&name=${id}&avatar=captain&color=%23111111`));
    return sockets.at(-1);
  };
  const s1 = await join("p1"), s2 = await join("p2");
  room.data.settings.global.goal = 100000;
  await room.save();
  const send = (sock, obj) => room.webSocketMessage(sock, JSON.stringify(obj));
  return { room, s1, s2, send };
}

test("ronde-az geserveerd met versie bv", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-az.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/app\.js\?v=20261230dc/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-az.js?v=20261230dc"), {})).text();
  assert.match(js, /__fhServerNu/);
  assert.match(js, /Deel als tekst/);
  assert.match(js, /__name/);
});

test("hint-ladder wereld: 90 -> 80 cumulatief, privé, geen lek", {skip:"DD 2027-01-02: hint-ladder server-side geweigerd"}, async () => {
  const { room, s1, s2, send } = await kamer("AZW1");
  await send(s1, { type: "rcPanoKeuze", modus: "wereld", beweging: "vast" });
  await send(s1, { type: "startGame", gameId: "pano" });
  assert.equal(room.data.game.id, "pano");
  let eigen = room.stateMessage("p1").game;
  assert.equal(eigen.hintVolgende.maxPct, 90, "eerste stap halfrond 90%");
  assert.equal(eigen.mijnHintTeksten.length, 0);
  await send(s1, { type: "panoHint" });
  eigen = room.stateMessage("p1").game;
  assert.equal(eigen.hintMaxPct, 90);
  assert.equal(eigen.mijnHintTeksten.length, 1);
  assert.match(eigen.mijnHintTeksten[0], /halfrond|evenaar/);
  assert.equal(eigen.hintVolgende.maxPct, 80, "tweede stap werelddeel 80%");
  const ander = room.stateMessage("p2").game;
  assert.equal(ander.mijnHintTeksten.length, 0, "hinttekst privé");
  assert.equal(ander.hintMaxPct, 100, "ander houdt volle punten");
  await send(s1, { type: "panoHint" });
  eigen = room.stateMessage("p1").game;
  assert.equal(eigen.hintMaxPct, 80, "cumulatief 80, niet 90%x80%");
  assert.match(eigen.mijnHintTeksten[1], /werelddeel/);
  const a = room.pano.answer;
  await send(s1, { type: "panoGuess", lat: a.lat, lng: a.lon });
  await send(s2, { type: "panoGuess", lat: a.lat, lng: a.lon });
  const r = room.data.game.results;
  assert.equal(r.p1.geoPoints, 4000, "exact met 80%-kap = 4000");
  assert.equal(r.p1.hintMaxPct, 80);
  assert.equal(r.p2.geoPoints, 5000, "zonder hint vol");
});

test("hint-ladder nl: alleen cirkel 50%, budget 2 per spel", {skip:"DD 2027-01-02: hint-ladder server-side geweigerd"}, async () => {
  const { room, s1, send } = await kamer("AZN1");
  await send(s1, { type: "rcPanoKeuze", modus: "nl", beweging: "vast" });
  await send(s1, { type: "startGame", gameId: "pano" });
  const eigen = room.stateMessage("p1").game;
  assert.equal(eigen.hintVolgende.cirkel, true);
  assert.equal(eigen.hintVolgende.maxPct, 50);
  await send(s1, { type: "panoHint" });
  const na = room.stateMessage("p1").game;
  assert.equal(na.hintMaxPct, 50);
  assert.equal(na.hintsOver, 1);
  assert.equal(na.hintVolgende, null, "geen tweede stap in dezelfde ronde");
  assert.ok(na.mijnHint?.radiusKm === 25);
});

test("klokoffset: serverNow op state, client mediaan + begrenzing", async () => {
  const { room } = await kamer("AZK1");
  const m = room.stateMessage("p1");
  assert.ok(Number.isFinite(m.serverNow), "serverNow meegestuurd");
  assert.ok(Math.abs(m.serverNow - Date.now()) < 5000);
  const az = lees("feesthal-ronde-az.js");
  assert.match(az, /__fhServerNu/);
  assert.match(az, /5\*60\*1000/, "offset begrensd op 5 minuten");
  assert.match(az, /gesorteerd\[Math\.floor/, "mediaan van samples");
  const pano = lees("feesthal-pano.js");
  assert.match(pano, /__fhServerNu\?window\.__fhServerNu\(\)/);
});

test("tekst-deelkaart: emoji, geen kamercode, geen spoilers", () => {
  const az = lees("feesthal-ronde-az.js");
  assert.match(az, /azTekstKaart/);
  assert.match(az, /avondstand/);
  assert.doesNotMatch(az, /kamer=/, "geen kamercode in deeltekst");
  assert.doesNotMatch(az, /tv=1/);
});
