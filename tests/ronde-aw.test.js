// Ronde AW: audit-ronde (geo/lobby/performance parallel).
// Geo pin-timer + auto-bevestigen, combo's alle 3 spellen,
// reconnect-guard, AU/AS-bugfixes, Mapillary kompas/start.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FeesthalRoom } from "../src/index.js";

const lees = f => readFileSync(
  new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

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
if (!globalThis.__awResponse) {
  globalThis.__awResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}

test("geo: eerste pin kapt klok op 20s (pin-timer)", async () => {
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
    body: JSON.stringify({ hostId: "p1", code: "AWXX" }),
  }));
  const join = async id => {
    await room.fetch(new Request(
      `https://room/ws?id=${id}&name=${id}&avatar=captain&color=%23111111`));
    return sockets.at(-1);
  };
  const s1 = await join("p1"); await join("p2");
  const send = async (s, m) => {
    await room.webSocketMessage(s, JSON.stringify(m));
    await room.queue;
  };
  await send(s1, { type: "startGame", gameId: "pano" });
  const g = room.data.game;
  assert.equal(g.id, "pano");
  g.klokGestart = true;
  g.endsAt = Date.now() + 90000;
  const a = room.pano.answer;
  await send(s1, { type: "panoGuess", lat: a.lat, lng: a.lon });
  assert.equal(room.data.game.pinTimer, true);
  const rest = room.data.game.endsAt - Date.now();
  assert.ok(rest <= 20000 && rest > 15000,
    `pin-timer kapt op ~20s, kreeg ${rest}ms`);
  assert.ok(room.data.chat.some(m => /Eerste pin/.test(m.text)),
    "tafel krijgt pin-timer-melding");
});

test("aw: client-fixes en combo's alle 3 spellen", () => {
  const pano = lees("feesthal-pano.js");
  assert.match(pano, /autoPin/);              // pin auto-bevestigen
  assert.match(pano, /bearing:false/);        // kompas onder thumbnail weg (DC)
  assert.match(pano, /panoStart/);            // terug naar start
  assert.match(pano, /moveTo\(String\(g\.current\.mapillaryId\)\)/);
  assert.match(pano, /oordeelGeo/);           // oordeel op afstand
  const meer = lees("feesthal-meer.js");
  assert.match(meer, /g\.id==="pano"[\s\S]*geoPoints/);
  assert.match(meer, /g\.id==="mrwhite"/);
  const av = lees("feesthal-ronde-av.js");
  assert.match(av, /combo x\$\{n\}/);         // Mr White-streak
  const au = lees("feesthal-ronde-au.js");
  assert.match(au, /laatsteEndsAt/);          // geen stale eindtijd
  const as = lees("feesthal-ronde-as.js");
  assert.doesNotMatch(as, /body\.as-contrast\{filter/);
  assert.match(as, /\?kamer=/);               // uitnodiging met code
  assert.match(as, /animation:none!important/);
  const kop = lees("00-kop.js");
  assert.match(kop, /mijnSocket/);            // generatie-guard
  assert.match(kop, /__fhConnectAt/);
  const ar = lees("feesthal-ronde-ar.js");
  assert.match(ar, /readyState===0/);         // CONNECTING-deadline
  const backend = lees("feesthal-backend-v2.js");
  assert.match(backend, /pano:60/);           // geo-default 60s
});
