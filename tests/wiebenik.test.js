// Wie ben ik? (16e spel): identiteiten raden met ja/nee-vragen aan tafel.
import test from "node:test";
import assert from "node:assert/strict";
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
  states() { return this.sent.filter(x => x.type === "state"); }
  errors() { return this.sent.filter(x => x.type === "error").map(x => x.message); }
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

async function maakKamer(aantal = 3) {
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
  const r = await room.fetch(new Request("https://room/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostId: "p1", code: "TEST" }),
  }));
  assert.equal(r.status, 201);
  const join = async (id, name) => {
    const res = await room.fetch(new Request(
      `https://room/ws?id=${id}&name=${encodeURIComponent(name)}&avatar=captain&color=%23111111`));
    assert.equal(res.status, 101, `join ${id}`);
    return sockets.at(-1);
  };
  const s = [];
  for (let i = 1; i <= aantal; i++) s.push(await join("p" + i, "Speler" + i));
  room.data.settings.global.goal = 100000;
  room.data.settings.global.finishRule = "game";
  await room.save();
  const send = (sock, obj) => room.webSocketMessage(sock, JSON.stringify(obj));
  const score = id => room.data.players[id].score || 0;
  return { room, ctx, s, send, join, score };
}

test.skip("Wie ben ik?: eigen identiteit geheim, anderen zichtbaar, raden scoort [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(4);
  await k.send(k.s[0], { type: "startGame", gameId: "wie" });
  const g = k.room.data.game;
  assert.equal(g.id, "wie");
  assert.equal(g.total, 4);
  // Iedereen een unieke identiteit
  const ident = Object.values(k.room.zat.identiteiten).map(w => w[1]);
  assert.equal(new Set(ident).size, 4, "unieke identiteiten");
  // Status voor p1: anderen zichtbaar, eigen identiteit alleen als optie
  const staat = k.s[0].states().at(-1).game;
  assert.equal(staat.anderen.length, 3);
  assert.ok(staat.anderen.every(a => a.identiteit && a.id !== "p1"));
  assert.equal(staat.opties.length, 4);
  const eigen = k.room.zat.identiteiten.p1;
  assert.ok(staat.opties.includes(eigen[0] + " " + eigen[1]), "eigen identiteit zit in de opties");
  assert.equal(staat.categorie, eigen[2]);
  assert.ok(!("identiteiten" in staat), "identiteiten-map lekt niet");
  // p1 raadt goed, p2 fout, rest goed -> onthulling met punten
  const goedIdx = id => k.room.zat.optiesPerSpeler[id].indexOf(
    k.room.zat.identiteiten[id][0] + " " + k.room.zat.identiteiten[id][1]);
  const foutIdx = id => (goedIdx(id) + 1) % 4;
  await k.send(k.s[0], { type: "zKies", value: goedIdx("p1") });
  await k.send(k.s[0], { type: "zKies", value: foutIdx("p1") }); // dubbel telt niet
  await k.send(k.s[1], { type: "zKies", value: foutIdx("p2") });
  await k.send(k.s[2], { type: "zKies", value: goedIdx("p3") });
  assert.equal(k.room.data.game.revealed, false, "wacht op vierde speler");
  await k.send(k.s[3], { type: "zKies", value: goedIdx("p4") });
  const r = k.room.data.game;
  assert.equal(r.revealed, true);
  assert.equal(r.results.p1.correct, true);
  assert.ok(r.results.p1.points >= 800, "goed raden scoort minstens 800");
  assert.equal(r.results.p2.correct, false);
  assert.equal(r.results.p2.points, 0);
  assert.ok(r.results.p2.identiteit, "onthulling toont wie iedereen was");
  // Volgende ronde via host
  await k.send(k.s[0], { type: "zNext" });
  assert.equal(k.room.data.game.round, 1);
  assert.equal(k.room.data.game.revealed, false);
});

test("Wie ben ik? is verwijderd uit stemming (alleen aangegeven spellen)", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/zaterdag.js?v=20261230cm"));
  const zat = await (await worker.fetch(new Request("https://x/zaterdag.js"), env)).text();
  assert.ok(zat.includes("Wie ben ik?"), "tegel in spellenbibliotheek");
  assert.ok(zat.includes("ja/nee-vragen"), "uitleg in het spel");
  const meer = await (await worker.fetch(new Request("https://x/meer.js"), env)).text();
  assert.ok(!meer.includes('{id:"wie"'), "Wie ben ik? niet meer in stemming");
  assert.ok(meer.includes('{id:"mrwhite"'), "Mr White in stemming");
  const k = await maakKamer(2);
  assert.ok(k.room.data.settings.games.wie, "instellingen voor wie bestaan");
  assert.equal(k.room.data.settings.games.wie.timer, 90);
});

test("Wie ben ik?: ruime identiteitenbank incl. Bruno, geen dubbelen", async () => {
  const { readFileSync } = await import("node:fs");
  const bron = readFileSync(new URL("../src/onderdelen/feesthal-zaterdag.js", import.meta.url), "utf8");
  const blok = bron.match(/const WIE=\[([\s\S]*?)\n\];/)[1];
  const namen = [...blok.matchAll(/\["[^"]+","([^"]+)","[^"]+"\]/g)].map(m => m[1]);
  assert.ok(namen.length >= 90, `minstens 90 identiteiten, nu ${namen.length}`);
  assert.equal(new Set(namen).size, namen.length, "geen dubbele identiteiten");
  assert.ok(namen.includes("Bruno de beagle"), "Bruno doet mee");
});
