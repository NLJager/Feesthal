// Ronde BD: Franks screenshot-feedback Waar ben ik? (bz).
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
if (!globalThis.__bdResponse) {
  globalThis.__bdResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}

test("ronde-bd geserveerd met versie bz, geo beeldvullend", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-bd.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/app\.js\?v=20261230dc/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bd.js?v=20261230dc"), {})).text();
  assert.match(js, /#apNu\{display:none/);
  assert.match(js, /#panoStage\{\s*flex:1 1 0/);
  assert.match(js, /vb-strip/);
  assert.doesNotMatch(js, /tv=1/);
});

test("foto-proxy stuurt beschrijvende User-Agent (Wikimedia 403-fix)", () => {
  const eindblok = lees("feesthal-eindblok.js");
  assert.match(eindblok, /"user-agent":"Feesthal\/1\.0/);
  const pano = lees("feesthal-pano.js");
  // Foto-fallback parallel voorgeladen + retry met cache-bust.
  assert.match(pano, /fotoVooruit/);
  assert.match(pano, /r=2/);
  // Geen hulptekst onderin, korte knoppen, klok als overlay-chip.
  assert.doesNotMatch(pano, /Kijk eerst rond: taal op borden/);
  assert.match(pano, />Bevestig<\/button>/);
  assert.match(pano, /#panoClock\{position:absolute/);
  // Mapillary-fallback sneller dan 12s.
  assert.match(pano, /Math\.max\(1000,deadline-Date\.now\(\)\)/);
});

test("countdown 3-2-1 rustig, Henk zonder droog", () => {
  const verbeter = lees("feesthal-verbeter.js");
  assert.match(verbeter, /i\*950/);
  assert.doesNotMatch(verbeter, /i\*450/);
  const z = lees("feesthal-ronde-z.js");
  assert.doesNotMatch(z, /droog/);
});

test("Henk zegt direct iets zodra de 2e speler joint, één keer", async () => {
  const storage = new FakeStorage(), sockets = [];
  const ctx = {
    storage, sockets,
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
  await room.fetch(new Request(
    "https://room/ws?id=p1&name=Frank&avatar=captain&color=%23111111"));
  assert.equal((room.data.chat || []).filter(m => m.name === "Henk de Hausmeister").length, 0);
  await room.fetch(new Request(
    "https://room/ws?id=p2&name=Michelle&avatar=captain&color=%23222222"));
  const henk = (room.data.chat || []).filter(m => m.name === "Henk de Hausmeister");
  assert.equal(henk.length, 1);
  assert.match(henk[0].text, /Michelle/);
  assert.doesNotMatch(henk[0].text, /droog/);
  // Derde speler / reconnect: geen tweede begroeting.
  await room.fetch(new Request(
    "https://room/ws?id=p3&name=Piet&avatar=captain&color=%23333333"));
  await room.fetch(new Request(
    "https://room/ws?id=p2&name=Michelle&avatar=captain&color=%23222222"));
  assert.equal((room.data.chat || []).filter(m => m.name === "Henk de Hausmeister").length, 1);
});
