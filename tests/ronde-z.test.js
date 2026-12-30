import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker, { FeesthalRoom } from "../src/index.js";

const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");
const rondeZ = lees("feesthal-ronde-z.js");
const rondeN = lees("feesthal-ronde-n.js");
const verbeter = lees("feesthal-verbeter.js");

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
if (!globalThis.__rzResponse) {
  globalThis.__rzResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
async function maakKamer() {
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
  const socks = {};
  for (let i = 1; i <= 3; i++) {
    await room.fetch(new Request(
      `https://room/ws?id=p${i}&name=Speler${i}&avatar=captain&color=%23111111`));
    socks["p" + i] = sockets.at(-1);
  }
  const stuur = async (id, msg) => {
    await room.webSocketMessage(socks[id], JSON.stringify(msg));
    await room.queue;
  };
  return { room, stuur };
}

test("ronde-z geserveerd, versie au, topbalk zonder code", async () => {
  const res = await worker.fetch(new Request("https://feesthal.test/ronde-z.js"), {}, {});
  const js = await res.text();
  new Script(js.replace(/^var __name.*$/m, ""));
  assert.match(js, /#codeBar #cbCode\{display:none/);
  const pagina = await (await worker.fetch(new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, /\/ronde-z\.js\?v=20261230co/);
});

test("startscherm privé: geen onthouden of vooraf ingevulde code", () => {
  assert.doesNotMatch(verbeter, /setItem\("feesthal-kamer"/);
  assert.doesNotMatch(verbeter, /getItem\("feesthal-kamer"\)\|\|/);
  assert.match(rondeZ, /removeItem\("feesthal-kamer"\)/);
  assert.match(rondeZ, /rz-join-open/);
  assert.match(rondeZ, /Kamercode invoeren/);
});

test("feestdagbanner zonder vraag/groet-knoppen", () => {
  assert.doesNotMatch(rondeN, /Feestdag-vraag/);
  assert.doesNotMatch(rondeN, /Groet aan tafel/);
  assert.match(rondeN, /Henk de Hausmeister gooit af en toe/);
});

test("Henk de Hausmeister: starter, cooldown, schakelaar, alleen lobby", async () => {
  const { room, stuur } = await maakKamer();
  room.data.createdAt = Date.now() - 60_000;
  room.data.chat = []; room.data.mrFeesthalLaatste = 0;
  assert.equal(await room.mrFeesthalCheck(), true);
  const bot = room.data.chat.at(-1);
  assert.equal(bot.name, "Henk de Hausmeister");
  assert.match(bot.text, /Henk de Hausmeister(:| hier)/);
  // Direct opnieuw: cooldown, geen spam.
  assert.equal(await room.mrFeesthalCheck(), false);
  // Uit zetten kan alleen de host; daarna geen starters meer.
  await stuur("p2", { type: "mrFeesthalToggle", value: false });
  assert.notEqual(room.data.mrFeesthal, false);
  await stuur("p1", { type: "mrFeesthalToggle", value: false });
  assert.equal(room.data.mrFeesthal, false);
  assert.equal(room.stateMessage("p1").mrFeesthal, false);
  room.data.mrFeesthalLaatste = 0;
  assert.equal(await room.mrFeesthalCheck(), false);
  // Tijdens een spel zwijgt hij ook als hij aan staat.
  room.data.mrFeesthal = true;
  room.data.game = { id: "pano", phase: "playing" };
  assert.equal(await room.mrFeesthalCheck(), false);
});

test("echte visuele tafel prominent in lobby-onder-scherm", () => {
  assert.match(rondeZ, /#lqTafelKaart\{display:flex/);
  assert.match(rondeZ, /#lqTafel\{flex:1 1 auto/);
  assert.match(rondeZ, /min-height:430px/);
  assert.match(rondeZ, /#lqTafelBlad\{left:20%/);
  assert.match(rondeZ, /lq-veel/);
});

test("lobby warm, 2 schermen, geen overbodige info", () => {
  assert.match(rondeZ, /Welkom aan tafel/);
  assert.match(rondeZ, /#panel-home>\.es-segment/);
  assert.match(rondeZ, /#panel-home>#rbVoor\{display:none/);
  assert.match(rondeZ, /lq-tafelcode/);
});
test("Mr White auditfixes: min spelers, neutrale banner, stem ✓, publiek", () => {
  const i = lees("feesthal-ronde-i.js"), j = lees("feesthal-ronde-j.js");
  assert.match(i, /connectedIds\(\)\.length<4/);
  assert.match(i, /aria-pressed="\$\{g\.stemmen/);
  assert.match(i, /Volgend woord doe je mee/);
  assert.match(i, /De partyleader start het spel\. Vraag hem of haar om Mr White/);
  assert.doesNotMatch(j, /onthullen:g\.benWhite/);
  assert.match(j, /tik een ander om te wijzigen/);
});
