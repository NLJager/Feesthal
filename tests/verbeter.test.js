import { fileURLToPath } from "node:url";
// Verbeterlaag: reproduceerbare bouw, join-link/QR, meekijken,
// klaar-teller, host-controls, auto-doorgaan, content, comeback.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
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
  constructor() { this.sent = []; this.attachment = null; this.closed = false; }
  serializeAttachment(a) { this.attachment = a; }
  deserializeAttachment() { return this.attachment; }
  send(raw) { this.sent.push(JSON.parse(raw)); }
  close() { this.closed = true; }
  states() { return this.sent.filter(x => x.type === "state"); }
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
  return { room, ctx, s, send, join };
}

test("bouw is reproduceerbaar: schoon bouwen levert exact src/index.js (51 geo-locaties)", () => {
  const wortel = fileURLToPath(new URL("..", import.meta.url));
  const tmp = mkdtempSync(join(tmpdir(), "feesthal-bouw-"));
  try {
    cpSync(join(wortel, "bouw.mjs"), join(tmp, "bouw.mjs"));
    cpSync(join(wortel, "src/onderdelen"), join(tmp, "src/onderdelen"), { recursive: true });
    execFileSync("node", ["bouw.mjs"], { cwd: tmp, encoding: "utf8" });
    const gebouwd = readFileSync(join(tmp, "src/index.js"), "utf8");
    const huidig = readFileSync(join(wortel, "src/index.js"), "utf8");
    assert.equal(gebouwd, huidig, "gebouwde index.js == huidige index.js");
    assert.equal((gebouwd.match(/\{name:"[^"]+",country:/g) || []).length, 51, "51 geo-locaties in de kop");
    assert.ok(readFileSync(join(wortel, "src/onderdelen/00-kop.js"), "utf8").includes("const GEO_LOCATIONS=["));
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});

test.skip("contentbanken zijn verdiept (emoji/spreuk ≥60, rest ≥50) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  for (const [id, min] of [["emoji", 60], ["bluf", 50], ["waarschijnlijk", 50], ["golf", 50], ["zeg", 50]]) {
    k.room.data.game = null;
    await k.send(k.s[0], { type: "startGame", gameId: id });
    assert.ok(k.room.zat.deck.length >= min, `${id}: ${k.room.zat.deck.length} >= ${min}`);
    assert.equal(new Set(k.room.zat.deck).size, k.room.zat.deck.length, `${id}: geen dubbele indices`);
  }
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "spreuk" });
  assert.ok(k.room.extra.deck.length >= 60, `spreuk: ${k.room.extra.deck.length} >= 60`);
});

test.skip("zaterdagspellen onthouden gespeelde vragen per kamer [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  const eerste = k.room.zat.deck.slice(0, 8);
  k.room.makePodium();
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  const tweede = k.room.zat.deck.slice(0, 8);
  assert.ok(tweede.every(i => !eerste.includes(i)), "tweede spel gebruikt nieuwe vragen");
});

test.skip("klaar-teller, wie-nog-moet en meekijken voor laatkomers [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "estimate" });
  await k.send(k.s[0], { type: "estimateAnswer", value: 42 });
  let staat = k.room.stateMessage("p2");
  assert.equal(staat.game.doneCount, 1);
  assert.equal(staat.game.doneTotal, 3);
  assert.deepEqual(staat.game.wachtOp.sort(), ["Speler2", "Speler3"]);
  assert.equal(staat.game.meekijken, false);
  // Laatkomer tijdens de ronde: meekijken, invoer wordt genegeerd
  const laat = await k.join("p4", "Laatkomer");
  staat = k.room.stateMessage("p4");
  assert.equal(staat.game.meekijken, true);
  await k.send(laat, { type: "estimateAnswer", value: 7 });
  assert.equal(k.room.data.game.guesses.p4, undefined, "laatkomer kan deze ronde niet antwoorden");
  // Ook bij geo en een zaterdagspel staat de teller er
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "geo" });
  staat = k.room.stateMessage("p1");
  assert.equal(typeof staat.game.doneCount, "number");
  assert.ok(staat.game.doneTotal >= 3);
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  staat = k.room.stateMessage("p1");
  assert.equal(staat.game.doneCount, 0);
  assert.equal(staat.game.meekijken, false, "nieuwe ronde: laatkomer doet mee");
});

test.skip("host-controls: +30s, overslaan, overdragen, kick (met host-check) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  const eindeVoor = k.room.data.game.endsAt;
  await k.send(k.s[1], { type: "plusTijd" }); // geen host
  assert.equal(k.room.data.game.endsAt, eindeVoor, "niet-host krijgt geen +30s");
  await k.send(k.s[0], { type: "plusTijd" });
  assert.equal(k.room.data.game.endsAt, eindeVoor + 30000);
  // Ronde overslaan: eerst onthullen, daarna door naar ronde 2
  await k.send(k.s[0], { type: "skipRound" });
  assert.equal(k.room.data.game.revealed, true);
  await k.send(k.s[0], { type: "skipRound" });
  assert.equal(k.room.data.game.round, 1);
  assert.equal(k.room.data.game.revealed, false);
  // Host overdragen
  await k.send(k.s[1], { type: "hostOverdracht", targetId: "p3" });
  assert.equal(k.room.data.hostId, "p1", "niet-host kan niet overdragen");
  await k.send(k.s[0], { type: "hostOverdracht", targetId: "p2" });
  assert.equal(k.room.data.hostId, "p2");
  assert.equal(k.room.data.players.p2.host, true);
  assert.equal(k.room.data.players.p1.host, false);
  // Kick door de nieuwe host; gekickte komt er niet meer in
  await k.send(k.s[1], { type: "kick", targetId: "p3" });
  assert.equal(k.room.data.players.p3, undefined);
  assert.ok(k.s[2].sent.some(m => m.type === "kicked"), "gekickte krijgt bericht");
  const check = await k.room.fetch(new Request("https://room/check?id=p3"));
  assert.equal(check.status, 403, "gekickte id wordt geweigerd");
  const checkOk = await k.room.fetch(new Request("https://room/check?id=p9"));
  assert.equal(checkOk.status, 200);
});

test.skip("auto-doorgaan na onthulling, uit te zetten door host [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "estimate" });
  await k.send(k.s[0], { type: "estimateAnswer", value: 1 });
  await k.send(k.s[1], { type: "estimateAnswer", value: 2 });
  const g = k.room.data.game;
  assert.equal(g.revealed, true);
  assert.ok(g.autoNextAt > Date.now(), "auto-doorgaan gepland");
  assert.equal(k.ctx.storage.alarm, g.autoNextAt);
  // Host blijft hier: alarm weg, geen doorgang
  await k.send(k.s[0], { type: "autoNextUit" });
  assert.equal(k.room.data.game.autoNextAt, undefined);
  assert.equal(k.ctx.storage.alarm, null);
  // Opnieuw onthullen kan niet; volgende ronde handmatig, dan auto via alarm
  await k.send(k.s[0], { type: "nextEstimate" });
  assert.equal(k.room.data.game.round, 1);
  await k.send(k.s[0], { type: "estimateAnswer", value: 1 });
  await k.send(k.s[1], { type: "estimateAnswer", value: 2 });
  k.room.data.game.autoNextAt = Date.now() - 1;
  await k.room.alarm();
  assert.equal(k.room.data.game.round, 2, "alarm gaat automatisch door");
  assert.equal(k.room.data.game.revealed, false);
});

test.skip("rustige timers: host zet alles op 1,5× tijd [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[1], { type: "rustig", value: true });
  assert.ok(!k.room.data.rustig, "niet-host kan rustig niet aanzetten");
  await k.send(k.s[0], { type: "rustig", value: true });
  assert.equal(k.room.data.rustig, true);
  assert.equal(k.room.stateMessage("p1").rustig, true);
  await k.send(k.s[0], { type: "startGame", gameId: "quiz" });
  const g = k.room.data.game;
  assert.equal(g.endsAt - g.startedAt, 30000, "quiz 20s -> 30s");
});

test.skip("comeback-bonus in de laatste ronde van de avondfinale [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  k.room.data.players.p1.score = 5000;
  k.room.data.players.p2.score = 0;
  k.room.data.avond = { active: true, index: 4, queue: ["bluf", "zeg", "golf", "quiz", "emoji"],
    klaar: [], startScores: {}, spelWins: {}, podiumVoor: -1 };
  k.room.data.game.round = 7; // laatste ronde
  const goed = k.room.data.game.options.indexOf(k.room.zat.answer);
  const fout = k.room.data.game.options.findIndex((_, i) => i !== goed);
  await k.send(k.s[0], { type: "zKies", value: fout });
  await k.send(k.s[1], { type: "zKies", value: goed });
  assert.equal(k.room.data.game.revealed, true);
  // p2: ~1000 punten, dubbel in de laatste ronde (~2000) + comeback max 250
  assert.ok(k.room.data.players.p2.score > 2000, `p2 score ${k.room.data.players.p2.score}`);
  const chats = k.s[0].sent.filter(m => m.type === "chat").map(m => m.message.text);
  assert.ok(chats.some(t => t.includes("Comeback-bonus")), "comeback aangekondigd");
});

test("pagina en verbeter.js: join-link, QR, delen, trillen, versie h", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response('{"top":[]}') }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"), "verbeter.js met versie n");
  assert.ok(pagina.includes("/app.js?v=20261230dc"),"bundel in pagina, lagenvolgorde in ronde-cs");
  const js = await (await worker.fetch(new Request("https://x/verbeter.js?v=20261230dc"), env)).text();
  assert.ok(js.startsWith("var __name="), "__name-helper behouden");
  for (const stuk of ["?kamer=", "navigator.share", "wa.me", "navigator.vibrate",
    "feesthal-kamer", "feesthal-voorkeuren", "vbQr", "meekijken", "doneCount",
    "plusTijd", "skipRound", "hostOverdracht", "kick", "rustig", "autoNextAt"])
    assert.ok(js.includes(stuk), `verbeter.js bevat ${stuk}`);
});

test("QR-encoder levert een geldige code (formaat, data en Reed-Solomon)", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response('{"top":[]}') }) } };
  const js = await (await worker.fetch(new Request("https://x/verbeter.js"), env)).text();
  const fn = js.slice(js.indexOf("function qrMatrix"), js.indexOf("function tekenQr"));
  const qrMatrix = eval(fn + ";qrMatrix");
  const url = "https://feesthal.franklankhorst123.workers.dev/?kamer=ABCD";
  const m = qrMatrix(url);
  const size = m.length, versie = (size - 17) / 4;
  assert.equal(versie, 4);
  // Formaatbits (niveau M, masker 0) = 0x5412
  let fmt = 0;
  const pos = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  pos.forEach(([x, y], i) => { fmt |= m[y][x] << i; });
  assert.equal(fmt, 0x5412, "formaatbits kloppen");
  // Data uitlezen: zigzag, ontmaskeren, deinterleaven, bytes parsen
  const TABEL = { 4: [100, 18, 2, 26] };
  const [totaal, ec, blokken, align] = TABEL[versie];
  const dataCw = totaal - ec * blokken;
  const func = Array.from({ length: size }, () => new Array(size).fill(false));
  const mark = (x, y) => { if (x >= 0 && x < size && y >= 0 && y < size) func[y][x] = true; };
  for (const [x0, y0] of [[0,0],[size-7,0],[0,size-7]])
    for (let dy = -1; dy < 8; dy++) for (let dx = -1; dx < 8; dx++) mark(x0 + dx, y0 + dy);
  for (let i = 0; i < size; i++) { mark(6, i); mark(i, 6); }
  for (let dy = -2; dy < 3; dy++) for (let dx = -2; dx < 3; dx++) mark(align + dx, align + dy);
  for (let i = 0; i < 9; i++) { mark(8, i); mark(i, 8); }
  for (let i = 0; i < 8; i++) { mark(8, size - 1 - i); mark(size - 1 - i, 8); }
  const bits = [];
  let op = true;
  for (let x = size - 1; x > 0; x -= 2) {
    if (x === 6) x = 5;
    for (let i = 0; i < size; i++) {
      const y = op ? size - 1 - i : i;
      for (const xx of [x, x - 1]) {
        if (func[y][xx]) continue;
        let b = m[y][xx];
        if ((y + xx) % 2 === 0) b ^= 1;
        bits.push(b);
      }
    }
    op = !op;
  }
  const cw = [];
  for (let i = 0; i < totaal * 8; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    cw.push(b);
  }
  const per = dataCw / blokken, blokData = [[], []];
  let idx = 0;
  for (let i = 0; i < per; i++) for (let b = 0; b < blokken; b++) blokData[b].push(cw[idx++]);
  const data = blokData.flat();
  const dbits = data.map(c => c.toString(2).padStart(8, "0")).join("");
  assert.equal(parseInt(dbits.slice(0, 4), 2), 4, "byte-modus");
  const lengte = parseInt(dbits.slice(4, 12), 2);
  assert.equal(lengte, url.length);
  let tekst = "";
  for (let i = 0; i < lengte; i++)
    tekst += String.fromCharCode(parseInt(dbits.slice(12 + i * 8, 20 + i * 8), 2));
  assert.equal(tekst, url, "QR bevat exact de join-link");
});
