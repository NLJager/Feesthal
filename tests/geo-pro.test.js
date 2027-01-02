// Geo-pro (onderzoek GeoGuessr/WorldGuessr/MapillaryJS):
// hintcirkel 2x per spel + halve punten + privé, voltreffer-
// radius 25 m, bewegen/niet-bewegen, Mapillary-config.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FeesthalRoom } from "../src/index.js";

const pano = readFileSync(new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");
const rondeC = readFileSync(new URL("../src/onderdelen/feesthal-ronde-c.js", import.meta.url), "utf8");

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

async function kamer() {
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
    body: JSON.stringify({ hostId: "p1", code: "GEOP" }),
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

test("geo-pro: hint privé, halve punten, voltreffer-oordeel", {skip:"DD 2027-01-02: geen hint in Waar ben ik (Frank), server weigert panoHint"}, async () => {
  const { room, s1, s2, send } = await kamer();
  await send(s1, { type: "rcPanoKeuze", modus: "nl", beweging: "vast" });
  await send(s1, { type: "startGame", gameId: "pano" });
  assert.equal(room.data.game.id, "pano");
  assert.equal(room.data.game.beweging, "vast", "niet-bewegen gekozen");
  await send(s1, { type: "panoHint" });
  const eigen = room.stateMessage("p1").game;
  const ander = room.stateMessage("p2").game;
  const tv = room.stateMessage("__tv__x").game;
  assert.ok(eigen.mijnHint?.radiusKm === 25, "NL-hintcirkel 25 km");
  assert.equal(eigen.hintsOver, 1, "1 hint over na gebruik");
  assert.equal(ander.mijnHint, null, "hint niet zichtbaar voor ander");
  assert.equal(tv.mijnHint, null, "hint niet op tv");
  const a = room.pano.answer;
  await send(s1, { type: "panoGuess", lat: a.lat, lng: a.lon });
  await send(s2, { type: "panoGuess", lat: a.lat, lng: a.lon });
  const r = room.data.game.results;
  assert.equal(r.p2.geoPoints, 5000, "exact = voltreffer 5000");
  assert.match(r.p2.oordeel, /Voltreffer/);
  assert.equal(r.p1.geoPoints, 2500, "hint = halve punten");
  assert.equal(r.p1.hint, true);
});

test("geo-pro: Mapillary-config professioneel", () => {
  assert.match(pano, /combinedPanning:false/);
  assert.match(pano, /imageTiling:true/);
  assert.match(pano, /distinguishSequence:true,minWidth:60,maxWidth:170/);
  assert.match(pano, /sequence:\{visible:false,playing:false\}/);
  assert.match(pano, /fallback:\{image:true/);
  assert.match(pano, /keySpatialNavigation:g\.beweging!=="vast"/);
  assert.match(pano, /km<=0\.025\?5000/, "voltreffer-radius 25 m");
  assert.match(pano, /panoHint/, "hintknop");
  assert.match(rondeC, /data-rc-beweging="vast"/, "beweging-keuze in lobby");
});
