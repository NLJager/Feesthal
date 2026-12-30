import { fileURLToPath } from "node:url";
// Ronde AV: Mr White professioneler — bank, verdediging,
// stemmingenplafond, stemhistorie, tribune, punten.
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
if (!globalThis.__avResponse) {
  globalThis.__avResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
async function maakKamer(aantal = 6) {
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
const whitesVan = room => Object.entries(room.mr.rollen)
  .filter(([, r]) => r === "mrwhite").map(([id]) => id);
async function naarStemmen(room, stuur) {
  for (const id of room.data.game.participants)
    await stuur(id, { type: "mrKlaar" });
  let t = 0;
  while (room.data.game.mrFase === "hints" && t++ < 20) {
    const aan = room.data.game.volgorde[room.data.game.beurt];
    await stuur(aan, { type: "mrHint", tekst: "hint" + t + "x" });
  }
  await stuur("p1", { type: "mrVerder" });
  assert.equal(room.data.game.mrFase, "stemmen");
}

test("ronde AV bedraad, versie br, geen Undercover-rol", async () => {
  assert.ok(lees("bouw.mjs").includes("feesthal-ronde-av.js"));
  const eind = lees("src/onderdelen/feesthal-eindblok.js");
  assert.ok(eind.includes("RONDE_AV_JS"),"av-laag in bundel");
  const pagina = await (await worker.fetch(
    new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(
    new Request("https://x/ronde-av.js?v=20261230dc"), {})).text();
  assert.ok(js.includes("Bewijsbord"));
  assert.ok(!lees("src/onderdelen/feesthal-ronde-av.js")
    .includes('"undercover"'), "geen undercover-rol");
});

test("woordbank: geen dubbelen, categorie verklapt nooit", async () => {
  const { room, stuur } = await maakKamer(6);
  // Bank zit niet in exports; valideer via veel starts dat
  // categorie nooit het woord is en eerste twee burgers zijn.
  for (let i = 0; i < 25; i++) {
    room.data.game = null;
    await stuur("p1", { type: "startGame", gameId: "mrwhite" });
    const g = room.data.game;
    assert.equal(g.id, "mrwhite");
    assert.notEqual(room.mr.categorie.toLowerCase(),
      room.mr.woord.toLowerCase(), "categorie verklapt woord niet");
    assert.ok(g.volgorde.slice(0, 2)
      .every(id => room.mr.rollen[id] === "burger"),
      "minstens 2 burgerhints voor White");
    assert.equal(g.maxStemmingen, 2);
    assert.equal(whitesVan(room).length, 1);
  }
  const bron = lees("src/onderdelen/feesthal-ronde-av.js");
  assert.ok(bron.includes("avPaarSleutel"), "ongerichte dedup");
  assert.ok(bron.includes("koekenpan"), "nieuwe tafelparen");
});

test("gelijkspel: verdediging, herstemming, stemhistorie", async () => {
  const { room, stuur } = await maakKamer(6);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  await naarStemmen(room, stuur);
  const g = room.data.game;
  const [a, b] = g.participants;
  // 3-3 gelijkspel tussen a en b (niemand stemt op zichzelf).
  const stemmen = {};
  const anderen = g.participants.filter(id => id !== a && id !== b);
  stemmen[a] = b; stemmen[b] = a;
  stemmen[anderen[0]] = a; stemmen[anderen[1]] = a;
  stemmen[anderen[2]] = b; stemmen[anderen[3]] = b;
  for (const [id, doel] of Object.entries(stemmen))
    await stuur(id, { type: "mrStem", doel });
  assert.equal(g.mrFase, "discussie", "eerst verdediging");
  assert.deepEqual([...g.verdediging].sort(), [a, b].sort());
  assert.equal(g.stemHistorie.length, 1, "stemhistorie publiek");
  await stuur("p1", { type: "mrVerder" });
  assert.equal(g.mrFase, "stemmen");
  assert.equal(g.herstemming, true, "herstemming na verdediging");
  assert.deepEqual([...g.gelijkspel].sort(), [a, b].sort());
});

test("stemmingenplafond: White overleeft na 2 stemmingen", async () => {
  const { room, stuur } = await maakKamer(6);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const white = whitesVan(room)[0];
  await naarStemmen(room, stuur);
  const g = room.data.game;
  const burgers = g.participants.filter(id => id !== white);
  // Stemming 1: burger eruit.
  for (const id of g.participants)
    await stuur(id, { type: "mrStem",
      doel: id === burgers[0] ? burgers[1] : burgers[0] });
  assert.equal(g.mrFase, "eliminatie");
  assert.equal(g.stemmingen, 1);
  // Tribune-voorspelling door uitgeschakelde burger.
  await stuur(burgers[0], { type: "mrVoorspel", doel: white });
  assert.equal(room.stateMessage(burgers[0]).game.mijnVoorspelling, white);
  assert.ok(!("voorspellingen" in room.stateMessage(burgers[1]).game),
    "voorspelling prive");
  await stuur("p1", { type: "mrVerder" });
  assert.equal(g.mrFase, "hints");
  let t = 0;
  while (g.mrFase === "hints" && t++ < 20) {
    const aan = g.volgorde[g.beurt];
    await stuur(aan, { type: "mrHint", tekst: "tweede" + t });
  }
  await stuur("p1", { type: "mrVerder" });
  assert.equal(g.mrFase, "stemmen");
  const levendBurgers = burgers.slice(1);
  for (const id of g.participants.filter(x => g.levend[x]))
    await stuur(id, { type: "mrStem",
      doel: id === levendBurgers[0] ? levendBurgers[1] : levendBurgers[0] });
  assert.equal(g.mrFase, "eliminatie");
  await stuur("p1", { type: "mrVerder" });
  assert.equal(g.mrFase, "einde", "plafond bereikt");
  assert.equal(g.winnaar, "mrwhite-overleefd");
  assert.equal(g.results[white].points, 400, "overleven 400");
  assert.equal(g.results[burgers[0]].points, 100,
    "tribune-voorspelling +100");
});

test("punten: burgers 200 + goed stemmen 100", async () => {
  const { room, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const white = whitesVan(room)[0];
  await naarStemmen(room, stuur);
  const g = room.data.game;
  const burger = g.participants.find(id => id !== white);
  for (const id of g.participants)
    await stuur(id, { type: "mrStem", doel: id === white ? burger : white });
  assert.equal(g.mrFase, "raden");
  await stuur(white, { type: "mrRaad", tekst: "volledigverkeerd" });
  assert.equal(g.mrFase, "einde");
  assert.equal(g.winnaar, "burgers");
  assert.equal(g.results[burger].points, 300, "200 + 100 goed stemmen");
  assert.equal(g.results[white].points, 0);
});
