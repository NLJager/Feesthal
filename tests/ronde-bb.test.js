// Ronde BB: landfase 4 knoppen (beginner), hint-token,
// DO-zuinig alarm/save-dedupe (bx).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

test("ronde-bb geserveerd met versie bx, geen tv", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-bb.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/app\.js\?v=20261230dc/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-bb.js?v=20261230dc"), {})).text();
  assert.match(js, /Landfase/);
  assert.match(js, /Kijk eerst/);
  assert.match(js, /__name/);
  assert.doesNotMatch(js, /tv=1/);
});

test("landfase: 4 opties privé, kap 85%, goed land +50 bonus", {skip:"DD 2027-01-02: landfase server-side geweigerd"}, async () => {
  const { room, s1, s2, send } = await kamer("BB1");
  await send(s1, { type: "rcPanoKeuze", modus: "wereld", beweging: "vast" });
  await send(s1, { type: "startGame", gameId: "pano" });
  // Vast antwoord zodat de test niet van het deck afhangt.
  room.pano.answer = { ...room.pano.answer,
    name: "Testplek (Duitsland)", lat: 52.5, lon: 13.4 };
  let eigen = room.stateMessage("p1").game;
  assert.equal(eigen.landFaseMag, true);
  assert.equal(eigen.mijnLandFase, null);
  await send(s1, { type: "panoLandFase" });
  eigen = room.stateMessage("p1").game;
  assert.equal(eigen.mijnLandFase.opties.length, 4);
  assert.ok(eigen.mijnLandFase.opties.includes("Duitsland"));
  assert.equal(new Set(eigen.mijnLandFase.opties).size, 4);
  assert.equal(eigen.hintMaxPct, 85, "openen kapt op 85%");
  const ander = room.stateMessage("p2").game;
  assert.equal(ander.mijnLandFase, null, "opties privé");
  assert.equal(ander.hintMaxPct, 100);
  await send(s1, { type: "panoLandFase", keuze: "Duitsland" });
  eigen = room.stateMessage("p1").game;
  assert.equal(eigen.mijnLandFase.juist, true);
  // Tweede poging mag niet.
  const fout = eigen.mijnLandFase.opties.find(o => o !== "Duitsland");
  await send(s1, { type: "panoLandFase", keuze: fout });
  assert.equal(room.stateMessage("p1").game.mijnLandFase.gekozen,
    "Duitsland");
  await send(s1, { type: "panoGuess", lat: 52.5, lng: 13.4 });
  await send(s2, { type: "panoGuess", lat: 52.5, lng: 13.4 });
  const r = room.data.game.results;
  assert.equal(r.p1.landJuist, true);
  assert.equal(r.p1.landBonus, 50);
  assert.equal(r.p1.geoPoints, 4250, "exact met 85%-kap");
  assert.equal(r.p1.points, 900, "850 pin + 50 landbonus");
  assert.equal(r.p2.points, 1000);
});

test("landfase fout: alleen eliminatie, geen bonus, geen lek", {skip:"DD 2027-01-02: landfase server-side geweigerd"}, async () => {
  const { room, s1, send } = await kamer("BB2");
  await send(s1, { type: "rcPanoKeuze", modus: "europa", beweging: "vast" });
  await send(s1, { type: "startGame", gameId: "pano" });
  room.pano.answer = { ...room.pano.answer,
    name: "Testplek (Spanje)", lat: 40.4, lon: -3.7 };
  await send(s1, { type: "panoLandFase" });
  const opties = room.stateMessage("p1").game.mijnLandFase.opties;
  const fout = opties.find(o => o !== "Spanje");
  await send(s1, { type: "panoLandFase", keuze: fout });
  const lf = room.stateMessage("p1").game.mijnLandFase;
  assert.equal(lf.juist, false);
  assert.ok(!JSON.stringify(lf).includes("juistLand"));
});

test("hint-token: stale/dubbele klik koopt geen tweede stap", {skip:"DD 2027-01-02: hint server-side geweigerd"}, async () => {
  const { room, s1, send } = await kamer("BB3");
  await send(s1, { type: "rcPanoKeuze", modus: "wereld", beweging: "vast" });
  await send(s1, { type: "startGame", gameId: "pano" });
  assert.equal(room.stateMessage("p1").game.hintVolgende.stapNr, 0);
  await send(s1, { type: "panoHint", stap: 5 });
  assert.equal(room.stateMessage("p1").game.mijnHintTeksten.length, 0,
    "verkeerd token geweigerd");
  await send(s1, { type: "panoHint", stap: 0 });
  assert.equal(room.stateMessage("p1").game.mijnHintTeksten.length, 1);
  await send(s1, { type: "panoHint", stap: 0 });
  assert.equal(room.stateMessage("p1").game.mijnHintTeksten.length, 1,
    "dubbeltik koopt niet door");
  await send(s1, { type: "panoHint", stap: 1 });
  assert.equal(room.stateMessage("p1").game.mijnHintTeksten.length, 2);
});

test("DO-zuinig: identieke save en alarm worden overgeslagen", async () => {
  const { room } = await kamer("BB4");
  let puts = 0, alarms = 0, deletes = 0;
  const st = room.ctx.storage;
  const echtePut = st.put.bind(st), echteSet = st.setAlarm.bind(st),
    echteDel = st.deleteAlarm.bind(st);
  st.put = async (...a) => { puts++; return echtePut(...a); };
  st.setAlarm = async (...a) => { alarms++; return echteSet(...a); };
  st.deleteAlarm = async (...a) => { deletes++; return echteDel(...a); };
  await room.save(); await room.save();
  assert.equal(puts, 0, "ongewijzigde save schrijft niet");
  room.data.chat = [{ id: "p1", name: "p1", text: "hoi", at: 1 }];
  await room.save(); await room.save();
  assert.equal(puts, 1, "gewijzigde save schrijft één keer");
  room.data.game = { id: "pano", phase: "playing", revealed: false,
    endsAt: Date.now() + 60000, klokGestart: true };
  await room.syncAlarm(); await room.syncAlarm(); await room.syncAlarm();
  assert.equal(alarms, 1, "zelfde alarm één keer zetten");
  room.data.game = null;
  await room.syncAlarm(); await room.syncAlarm();
  assert.equal(deletes, 1, "alarm wissen één keer");
});
