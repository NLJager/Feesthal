// Ronde BA: eigen woorden blind in het spel (bw).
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
  return { room, s1, s2, send, join };
}

test("ronde-ba geserveerd met versie bw, geen chat-lek meer", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.includes("feesthal-ronde-ba.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.match(pagina, /\/ronde-ba\.js\?v=20261229ci/);
  const js = await (await worker.fetch(
    new Request("https://x/ronde-ba.js?v=20261229ci"), {})).text();
  assert.match(js, /Blind inleveren/);
  assert.match(js, /__baDedupe/);
  assert.match(js, /serverNow:0/, "dedupe-signatuur zonder serverNow");
  const aa = readFileSync(new URL("../src/onderdelen/feesthal-ronde-aa.js", import.meta.url), "utf8");
  assert.match(aa, /buffer\.length>=24\|\|nu-laatsteFlush>=160/);
  assert.match(aa, /<120\)return/, "serverpoort segmenten 120ms");
  const pano = readFileSync(new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");
  assert.match(pano, /\["Berlijn","Duitsland"\]/);
  assert.match(pano, /\["Stockholm","Zweden"\]/);
  assert.match(js, /__name/);
  assert.doesNotMatch(js, /tv=1/);
});

test("blind inleveren: alleen tellingen in state, geen inhoud lekken", async () => {
  const { room, s1, s2, send } = await kamer("BA1");
  await send(s1, { type: "eigenWoord", soort: "teken", tekst: "turfschuur" });
  await send(s1, { type: "eigenWoord", soort: "white", tekst: "oliebol / appelbol" });
  const voorP2 = room.stateMessage("p2");
  assert.deepEqual(voorP2.eigenTelling, { teken: 1, white: 1 });
  assert.deepEqual(voorP2.eigenMijn, []);
  const ruw = JSON.stringify(voorP2);
  assert.ok(!ruw.includes("turfschuur"), "tekenwoord lekt niet");
  assert.ok(!ruw.includes("oliebol"), "white-paar lekt niet");
  assert.equal(room.stateMessage("p1").eigenMijn.length, 2);
  // Dubbel + ongeldig worden geweigerd, pool groeit niet.
  await send(s2, { type: "eigenWoord", soort: "teken", tekst: "Turfschuur" });
  await send(s2, { type: "eigenWoord", soort: "teken", tekst: "http://spam" });
  await send(s2, { type: "eigenWoord", soort: "white", tekst: "alleenwoord" });
  assert.equal(room.data.eigenWoorden.length, 2);
  const fouten = s2.sent.filter(m => m.type === "error");
  assert.ok(fouten.length >= 3, "nette weigeringen");
});

test("teken woordbaas: geforceerd woord, baas raadt/tekent niet, badge na onthulling", async () => {
  const { room, s1, send, join } = await kamer("BA2");
  await join("p3"); await join("p4");
  await send(s1, { type: "eigenWoorden", items: [
    { soort: "teken", tekst: "turfschuur", categorie: "Ons dorp" }] });
  const echtRandom = Math.random; Math.random = () => 0.1;
  try { await send(s1, { type: "startGame", gameId: "draw" }); }
  finally { Math.random = echtRandom; }
  const g = room.data.game;
  assert.equal(g.secretWord, "turfschuur");
  assert.equal(g.eigenBaasId, "p1");
  assert.notEqual(g.drawerId, "p1", "baas tekent niet");
  assert.ok(!g.guessers.includes("p1"), "baas raadt niet");
  assert.equal(g.category, "Ons dorp");
  assert.ok(g.puntenFactor <= 1.25);
  assert.equal(room.data.eigenWoorden[0].gebruikt, true);
  const voorRader = JSON.stringify(room.stateMessage(g.guessers[0]));
  assert.ok(!voorRader.includes("turfschuur"), "woord lekt niet");
  assert.ok(!voorRader.includes("eigenVan"), "badge pas na onthulling");
  g.revealed = true;
  assert.equal(room.stateMessage("p2").game.eigenVan, "p1");
});

test("teken eerlijk: <4 spelers of cooldown = bankwoord, pool blijft liggen", async () => {
  const { room, s1, send, join } = await kamer("BA3");
  await send(s1, { type: "eigenWoord", soort: "teken", tekst: "veenbrug" });
  const echtRandom = Math.random; Math.random = () => 0.1;
  try {
    room.startDraw(0, null); // 2 spelers: geen eigen-ronde
    assert.notEqual(room.data.game.secretWord, "veenbrug");
    await join("p3"); await join("p4");
    room.startDraw(0, null); // 4 spelers: eigen-ronde valt
    assert.equal(room.data.game.secretWord, "veenbrug");
    await send(s1, { type: "eigenWoord", soort: "teken", tekst: "turfsteker" });
    room.startDraw(1, null); // cooldown: bankwoord
    assert.notEqual(room.data.game.secretWord, "turfsteker");
    room.startDraw(2, null);
    assert.notEqual(room.data.game.secretWord, "turfsteker");
    room.startDraw(3, null); // cooldown voorbij
    assert.equal(room.data.game.secretWord, "turfsteker");
  } finally { Math.random = echtRandom; }
});

test("mr white woordbaas: niet partij 1, baas buiten partij, chatfilter", async () => {
  const { room, s1, s2, send, join } = await kamer("BA4");
  await join("p3"); await join("p4"); await join("p5");
  await send(s2, { type: "eigenWoord", soort: "white",
    tekst: "kanaal / sloot", categorie: "Ons dorp" });
  const echtRandom = Math.random; Math.random = () => 0.1;
  try {
    await send(s1, { type: "startGame", gameId: "mrwhite" });
    assert.equal(room.data.game.id, "mrwhite");
    assert.notEqual(room.mr.categorie, "Ons dorp",
      "partij 1 is bankwoord");
    assert.equal(room.data.eigenWoorden[0].gebruikt, false);
    room.mrWoord(1); // partij 2: eigen paar met woordbaas
  } finally { Math.random = echtRandom; }
  const g = room.data.game;
  assert.equal(room.mr.categorie, "Ons dorp");
  assert.ok(["kanaal", "sloot"].includes(room.mr.woord));
  assert.equal(g.eigenBaasId, "p2");
  assert.ok(!g.participants.includes("p2"), "baas buiten partij");
  assert.equal(g.participants.length, 4);
  assert.ok(!("p2" in room.mr.rollen), "baas heeft geen rol");
  assert.equal(room.data.eigenWoorden[0].gebruikt, true);
  // Chatfilter: baas (kent beide) en burger kunnen niet lekken.
  const chatVoor = (room.data.chat || []).length;
  await send(s2, { type: "chat", text: "het is kanaal hoor" });
  await send(s1, { type: "chat", text: "sloot!" });
  assert.equal((room.data.chat || []).length, chatVoor,
    "woord/partner geblokkeerd in chat");
  await send(s1, { type: "chat", text: "ik vertrouw p3 niet" });
  assert.equal((room.data.chat || []).length, chatVoor + 1);
});

test("eigen woord zelf verwijderen, andermans woord niet", async () => {
  const { room, s1, s2, send } = await kamer("BA6");
  await send(s1, { type: "eigenWoord", soort: "teken", tekst: "turfschuur" });
  const id = room.stateMessage("p1").eigenMijn[0].id;
  await send(s2, { type: "eigenWoordVerwijder", id });
  assert.equal(room.data.eigenWoorden.length, 1);
  await send(s1, { type: "eigenWoordVerwijder", id });
  assert.equal(room.data.eigenWoorden.length, 0);
});

test("pool wissen: alleen partyleader", async () => {
  const { room, s1, s2, send } = await kamer("BA5");
  await send(s1, { type: "eigenWoord", soort: "teken", tekst: "turfschuur" });
  await send(s2, { type: "eigenWoordenWis" });
  assert.equal(room.data.eigenWoorden.length, 1, "niet-host kan niet wissen");
  await send(s1, { type: "eigenWoordenWis" });
  assert.equal(room.data.eigenWoorden.length, 0);
});
