import { fileURLToPath } from "node:url";
// Ronde O (scriptversie ak): feestdag-aanloopfases (na Kerst
// direct oud en nieuw), Mr White-geheim + tekening overleven
// herstart, klaar-strip Mr White, foutmeldingen zichtbaar,
// reactiebalk groter, dubbele instellingen opgeruimd.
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
if (!globalThis.__roResponse) {
  globalThis.__roResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
function maakCtx(storage = new FakeStorage()) {
  const sockets = [];
  return {
    storage, sockets,
    blockConcurrencyWhile: fn => fn(),
    acceptWebSocket(ws) { sockets.push(ws); },
    getWebSockets: () => sockets,
    waitUntil() {},
  };
}
async function maakKamer(aantal = 5) {
  const ctx = maakCtx();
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
    socks["p" + i] = ctx.sockets.at(-1);
  }
  const stuur = async (id, msg) => {
    await room.webSocketMessage(socks[id], JSON.stringify(msg));
    await room.queue;
  };
  return { ctx, room, socks, stuur };
}
// Simuleer een Durable Object-herstart: nieuwe room, zelfde opslag.
async function herstart(ctx) {
  const room2 = new FeesthalRoom(maakCtx(ctx.storage), {});
  await room2.ready;
  await room2.fetch(new Request("https://room/check?id=p1"));
  return room2;
}

test("feestdagen: aanloop en dag zelf, na Kerst oud en nieuw", () => {
  const n = lees("src/onderdelen/feesthal-ronde-n.js");
  assert.ok(n.includes('fase:"aanloop"') && n.includes('fase:"dag"'),
    "fase aanloop/dag");
  assert.ok(n.includes('inAanloop(new Date(j,11,31),4,"oudennieuw")'),
    "27-30 dec aanloop oud en nieuw");
  assert.ok(n.includes("Aftellen naar Oud en Nieuw!"), "aanloopkop oudjaar");
  assert.ok(n.includes("Kerst is geweest"), "na Kerst geen kerst meer");
  assert.ok(n.includes('inAanloop(new Date(j,11,5),7,"sinterklaas")'),
    "Sinterklaas max een week");
  assert.ok(n.includes('inAanloop(p,2,"pasen")'), "laatste dagen voor Pasen");
  assert.ok(n.includes('inAanloop(plus(p,39),2,"hemelvaart")'));
  assert.ok(n.includes('inAanloop(plus(p,49),2,"pinksteren")'));
  assert.ok(n.includes("adventStart"), "Advent als kerst-aanloop");
  assert.ok(n.includes("Nog \"+stand.dagenTot"), "aftellen in dagen");
  assert.ok(n.includes('params.get("datum")'), "?datum= simulatie");
  assert.ok(n.includes('"-aanloop"'), "?feestdag=x-aanloop simulatie");
  assert.ok(n.includes('sleutel!=="oudennieuw"||aanloop||sim'),
    "aanloop-banner oudjaar zichtbaar, dag zelf aftelbanner leidend");
  assert.ok(n.includes("dataset.feestfase"), "fase op body");
});

test("Mr White-geheim overleeft herstart, lekt niet, klaar-strip klopt", async () => {
  const { ctx, room, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  assert.equal(room.data.game.mrFase, "onthullen");
  const woord = room.mr.woord;
  const white = Object.entries(room.mr.rollen)
    .find(([, r]) => r === "mrwhite")[0];
  // Klaar-strip in onthullen: 0/5, wacht op iedereen.
  let st = room.stateMessage("p1").game;
  assert.equal(st.doneCount, 0);
  assert.equal(st.doneTotal, 5);
  assert.equal(st.wachtOp.length, 5);
  await stuur("p1", { type: "mrKlaar" });
  st = room.stateMessage("p1").game;
  assert.equal(st.doneCount, 1, "klaar-strip telt mee");
  assert.ok(!st.wachtOp.includes("Speler1"));
  // Herstart: woord en rollen terug, geen lek naar Mr White.
  const room2 = await herstart(ctx);
  assert.equal(room2.mr?.woord, woord, "woord hersteld na herstart");
  assert.equal(room2.mr?.rollen?.[white], "mrwhite", "rollen hersteld");
  const whiteState = room2.stateMessage(white);
  assert.ok(!JSON.stringify(whiteState).includes(woord),
    "woord lekt ook na herstart niet naar Mr White");
  assert.ok(!("secret" in whiteState), "secret nooit naar spelers");
  const burger = room2.data.game.participants
    .find(id => room2.mr.rollen[id] === "burger");
  assert.equal(room2.stateMessage(burger).game.mijnWoord, woord);
});

test("tekening overleeft herstart", async () => {
  const { ctx, room, stuur } = await maakKamer(3);
  await stuur("p1", { type: "startGame", gameId: "draw" });
  const tekenaar = room.data.game.drawerId;
  await stuur(tekenaar, { type: "drawStroke", stroke: {
    color: "#ff0000", width: 4, points: [[0.1, 0.1], [0.5, 0.5], [0.9, 0.2]],
  } });
  assert.equal(room.strokes.length, 1);
  const room2 = await herstart(ctx);
  assert.equal(room2.strokes.length, 1, "lijn hersteld na herstart");
  assert.equal(room2.strokes[0].color, "#ff0000");
  const st = room2.stateMessage("p1").game;
  assert.equal(st.strokes.length, 1, "tekening in status na herstart");
});

test("foutmeldingen zichtbaar, reactiebalk groter, instellingen dedupe", () => {
  const o = lees("src/onderdelen/feesthal-ronde-o.js");
  assert.ok(o.includes('fout.id="roFout"'), "fout-toast bestaat");
  assert.ok(o.includes('setAttribute("role","alert")'), "alert-rol");
  assert.ok(o.includes('d.type==="error"'), "server-fouten getoond");
  assert.ok(o.includes('d.status==="rejected"'), "afgekeurde acties getoond");
  assert.ok(o.includes("height:62px"), "reactiebalk hoger");
  assert.ok(o.includes("font-size:25px"), "reactie-emoji groter");
  assert.ok(o.includes("--lq-balken-hoogte:132px"), "balken-hoogte mee");
  assert.ok(o.includes("accenten.remove()"), "dode accentkeuze weg");
  assert.ok(o.includes('b.id="roTril"'), "trillen in Uiterlijk");
  assert.ok(o.includes("syncGeluid"), "geluid gesynchroniseerd");
});

test("ronde O bedraad: bouw, route en scriptversie ak", async () => {
  const bouw = lees("bouw.mjs");
  const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
  const index = lees("src/index.js");
  assert.ok(bouw.includes('"feesthal-ronde-o.js"'), "in bouwvolgorde");
  assert.ok(eindblok.includes('"/ronde-o.js"'), "route bestaat");
  assert.ok(eindblok.includes("RONDE_O_JS"), "client-script geserveerd");
  assert.ok(eindblok.includes("20261230dc"), "scriptversie ak");
  assert.ok(!eindblok.includes("20261228ai"), "oude versie weg");
  assert.ok(index.includes("RONDE_O_JS"), "in gebouwde index");
  const pagina = await (await worker.fetch(
    new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"), "in pagina");
  const js = await (await worker.fetch(
    new Request("https://x/ronde-o.js?v=20261230dc"), {})).text();
  assert.ok(js.includes("roFout"), "ronde-o.js serveert nieuwe inhoud");
});
