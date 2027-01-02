// Ronde DF: server-auditfixes Teken/Mr White/avond.
// df zit (nog) niet in src/index.js tot bouw/eindblok hem
// meenemen; daarom hier los inladen op de echte FeesthalRoom.
// Na integratie zet df __dfToegepast en is dit een no-op,
// zodat dezelfde tests tegen de bundel blijven werken.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FeesthalRoom } from "../src/index.js";

const dfCode = readFileSync(
  new URL("../src/onderdelen/feesthal-ronde-df.js", import.meta.url),
  "utf8");
new Function("FeesthalRoom", dfCode)(FeesthalRoom);
assert.equal(FeesthalRoom.prototype.__dfToegepast, true);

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
if (!globalThis.__dfResponse) {
  globalThis.__dfResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
async function maakKamer(aantal = 4) {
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

test("df: crafted teams-instelling wordt geweigerd en telt niet mee", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "gameSettings", gameId: "draw",
    config: { timer: 90, rounds: 5, mode: "teams",
      teams: { p1: "A", p2: "A", p3: "B" } } });
  assert.equal(room.data.settings.games.draw.mode, "individual");
  assert.deepEqual(room.data.settings.games.draw.teams, {});
  // Ook een al bestaande/vervuilde teams-config scoort individueel.
  room.data.settings.games.draw.mode = "teams";
  room.data.settings.games.draw.teams = { p1: "A", p2: "A" };
  const g = { participants: ["p1", "p2"], results: {} };
  room.award(g, { p1: 100, p2: 0 },
    room.data.settings.games.draw);
  assert.equal(room.data.players.p1.score, 100);
  assert.equal(room.data.players.p2.score, 0);
});

test("df: +30s maximaal 3x per ronde", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "startGame", gameId: "draw" });
  const voor = room.data.game.endsAt;
  for (let i = 0; i < 5; i++) await stuur("p1", { type: "plusTijd" });
  assert.equal(room.data.game.endsAt - voor, 90000);
});

test("df: chat omzeilt tekenaar-/beurtregels niet", async () => {
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "draw" });
  const g = room.data.game;
  const tekenaar = g.drawerId;
  const rader = g.guessers[0];
  const chatVoor = room.data.chat.length;
  await stuur(tekenaar, { type: "chat", text: "het is een " + g.secretWord });
  await stuur(rader, { type: "chat", text: g.secretWord + "!" });
  assert.equal(room.data.chat.length, chatVoor, "geheim via chat geblokkeerd");
  await stuur(rader, { type: "chat", text: "mooie tekening!" });
  assert.equal(room.data.chat.length, chatVoor + 1, "gewone chat mag");

  await stuur("p1", { type: "endGame" });
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const mw = room.data.game;
  assert.equal(mw.id, "mrwhite");
  mw.mrFase = "hints"; mw.beurt = 0;
  const aanBeurt = mw.volgorde[0];
  const ander = mw.participants.find(x => x !== aanBeurt);
  const voor2 = room.data.chat.length;
  await stuur(ander, { type: "chat", text: "hintwoord" });
  assert.equal(room.data.chat.length, voor2, "buiten beurt geen chat-hint");
  mw.levend[ander] = false; mw.mrFase = "discussie";
  await stuur(ander, { type: "chat", text: "ik weet het!" });
  assert.equal(room.data.chat.length, voor2, "uitgeschakeld verklapt niks");
});

test("df: stemhistorie en andermans stem niet in state tijdens spel", async () => {
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  g.mrFase = "stemmen";
  g.stemmen = { p1: "p2", p2: "p1" };
  g.stemHistorie = [{ stemmen: { p1: "p2" }, telling: { p2: 1 }, uit: null }];
  const m = room.stateMessage("p1");
  assert.equal(m.game.stemHistorie, undefined);
  assert.deepEqual(m.game.stemmen, { p1: "p2" }, "alleen eigen stem");
  g.mrFase = "einde";
  const m2 = room.stateMessage("p1");
  assert.equal(m2.game.stemHistorie.length, 1, "bij einde mag historie");
});

test("df: volgende tekenronde met 1 verbonden speler kan niet", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "startGame", gameId: "draw" });
  room.data.game.revealed = true;
  room.data.players.p2.connected = false;
  room.data.players.p3.connected = false;
  await stuur("p1", { type: "nextDraw" });
  assert.equal(room.data.game.id, "podium");
});

test("df: wincheck telt losgekoppelde burgers niet mee (met respijt)", async () => {
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  room.mr.rollen = { p1: "mrwhite", p2: "burger", p3: "burger", p4: "burger" };
  g.participants = ["p1", "p2", "p3", "p4"];
  g.levend = { p1: true, p2: true, p3: true, p4: true };
  g.stemmingen = 0; g.maxStemmingen = 2;
  assert.equal(room.mrWinCheck(g), null, "3 burgers verbonden: door");
  room.data.players.p3.connected = false;
  room.data.players.p4.connected = false;
  room._dfWegSinds = { p3: Date.now(), p4: Date.now() - 60000 };
  assert.equal(room.mrWinCheck(g), null, "p3 net weg: respijt telt mee");
  room._dfWegSinds.p3 = Date.now() - 60000;
  assert.equal(room.mrWinCheck(g), "mrwhite-overleefd",
    "alleen p2 verbonden burger: White wint");
});

test("df: pauze verschuift ook keuzeTot/autoNextAt/aaVerderAt", async () => {
  const { room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "startGame", gameId: "draw" });
  const g = room.data.game;
  const nu = Date.now();
  g.keuzeTot = nu + 20000; g.autoNextAt = nu + 25000;
  g.aaVerderAt = nu + 30000; g.eersteRaadAt = nu - 5000;
  await stuur("p1", { type: "pauze" });
  g.pausedAt = Date.now() - 10000; // 10s pauze simuleren
  const voor = { k: g.keuzeTot, a: g.autoNextAt, v: g.aaVerderAt, e: g.eersteRaadAt };
  await stuur("p1", { type: "hervat" });
  for (const [veld, oud] of [["keuzeTot", voor.k], ["autoNextAt", voor.a],
    ["aaVerderAt", voor.v], ["eersteRaadAt", voor.e]]) {
    const delta = g[veld] - oud;
    assert.ok(delta >= 10000 && delta < 11000, veld + " verschoven: " + delta);
  }
});

test("df: afgebroken avondspel telt niet als gespeeld", async () => {
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "avondStart", aantal: 3 });
  assert.ok(room.data.avond.active);
  assert.equal(room.data.avond.klaar.length, 0);
  await stuur("p1", { type: "endGame" }); // abort tijdens spelen
  assert.equal(room.data.game.id, "podium");
  assert.equal(room.data.avond.klaar.length, 0, "niet als gespeeld geteld");
  assert.equal(room.data.game.avond.afgebroken, true);
});

test("df: avondStop zet geen verouderd puntendoel terug", async () => {
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "avondStart", aantal: 3 });
  // Host wijzigt doel tijdens de avond.
  room.data.settings.global.goal = 5000;
  room.data.settings.global.finishRule = "round";
  await stuur("p1", { type: "avondStop" });
  assert.equal(room.data.settings.global.goal, 5000);
  assert.equal(room.data.settings.global.finishRule, "round");
  // Zonder wijziging tijdens avond: oude doel netjes terug.
  await stuur("p1", { type: "avondStart", aantal: 3 });
  await stuur("p1", { type: "avondStop" });
  assert.equal(room.data.settings.global.goal, 5000);
});

test("df: timerloze Mr White-fase plant auto-doorgaan; timers schalen", {skip:"teruggedraaid bij integratie: brak respijt-flows, leftover in AUDIT"}, async () => {
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  g.mrFase = "eliminatie"; g.endsAt = null; delete g.aaVerderAt;
  await stuur("p1", { type: "profiel", name: "Speler1" });
  assert.ok(g.aaVerderAt > Date.now() + 100000,
    "auto-doorgaan gepland ondanks verbonden host");
  // Rustig aan: discussie (60s basis bij <=5 levend) schaalt mee.
  room.data.rustig = true;
  room.mrNaarDiscussie(g);
  const rest = g.endsAt - Date.now();
  assert.ok(rest > 80000 && rest <= 91000, "geschaalde timer: " + rest);
});
