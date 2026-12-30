import { fileURLToPath } from "node:url";
// Ronde R (scriptversie am): audit-P0's Mr White/Teken/geo.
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
if (!globalThis.__rrResponse) {
  globalThis.__rrResponse = true;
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
  return { room, socks, stuur, ctx };
}
async function naarStemmen(room, stuur) {
  const g = room.data.game;
  for (const id of g.participants) await stuur(id, { type: "mrKlaar" });
  let t = 0;
  while (room.data.game.mrFase === "hints" && t++ < 12) {
    const aan = room.data.game.volgorde[room.data.game.beurt];
    await stuur(aan, { type: "mrHint", tekst: "tip" + t });
  }
  await stuur("p1", { type: "mrVerder" });
  assert.equal(room.data.game.mrFase, "stemmen");
}

test("Mr White: hintvalidatie is geen orakel meer", async () => {
  const { room, socks, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  for (const id of g.participants) await stuur(id, { type: "mrKlaar" });
  // Eerste speler geeft het geheime woord als hint: geen
  // onderscheidende fout, hint telt en beurt gaat verder.
  const aan = room.data.game.volgorde[room.data.game.beurt];
  const beurtVoor = room.data.game.beurt;
  await stuur(aan, { type: "mrHint", tekst: room.mr.woord.split(" ")[0] });
  assert.equal(room.data.game.hints.length, 1, "hint telt mee");
  assert.ok(room.data.game.beurt > beurtVoor
    || room.data.game.mrFase !== "hints", "beurt gaat verder");
  const fouten = socks[aan].sent.filter(x => x.type === "error");
  assert.ok(!JSON.stringify(fouten).includes("geheime woord"),
    "geen bevestigende foutmelding");
});

test("Mr White: herstemming met iedereen kandidaat loopt niet vast", async () => {
  const { room, socks, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  await naarStemmen(room, stuur);
  const ids = room.data.game.participants;
  // Kringstemmen: ieder 1 stem, iedereen kandidaat.
  for (let i = 0; i < ids.length; i++)
    await stuur(ids[i], { type: "mrStem", doel: ids[(i + 1) % ids.length] });
  assert.notEqual(room.data.game.mrFase, "stemmen",
    "niet vast in herstemming");
  assert.equal(room.data.game.mrFase, "hints",
    "niemand eruit, nieuwe hintronde");
  const state = socks[ids[0]].states().at(-1);
  assert.ok(!("laatsteTelling" in state.game),
    "stemtelling niet in payload");
});

test("Teken: hintalarm op 50/75% en korte woorden veilig", () => {
  const r = lees("src/onderdelen/feesthal-ronde-r.js");
  assert.ok(r.includes("rrHintMoment"), "hintmomenten");
  assert.ok(r.includes("[0.5,0.75]"), "alarm op 50 en 75 procent");
  assert.ok(r.includes("n<=3"), "korte woorden geen letters weggeven");
  assert.ok(r.includes("clamp(14px,6vw,24px)"),
    "lettervakjes schalen op schermbreedte");
  assert.ok(r.includes('setAttribute("autocorrect","off")'),
    "geen autocorrect op raadwoorden");
  assert.ok(r.includes("rrGoed"), "wachtekst na goed raden");
  assert.ok(r.includes("rr-actief"), "actief woord gemarkeerd");
});

test("feestdag-eenheden bestaan echt in de keuzelijst", () => {
  const feest = lees("src/onderdelen/feesthal-feest.js");
  for (const sleutel of ["kerstkrans", "koningskroon", "paasei",
    "pinksterbloem"])
    assert.ok(feest.includes('"' + sleutel + '"')
      || feest.includes(sleutel + ":{"), sleutel + " bestaat");
  assert.ok(feest.includes("Kerstkransjes"), "kerstkransjes kiesbaar");
  assert.ok(feest.includes("Paaseitjes"), "paaseitjes kiesbaar");
});

test("ronde R bedraad: bouw, route en scriptversie am", async () => {
  const bouw = lees("bouw.mjs");
  const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
  const index = lees("src/index.js");
  assert.ok(bouw.includes('"feesthal-ronde-r.js"'), "in bouwvolgorde");
  assert.ok(eindblok.includes('"/ronde-r.js"'), "route bestaat");
  assert.ok(eindblok.includes("20261230dc"), "scriptversie am");
  assert.ok(!eindblok.includes("20261228al"), "oude versie weg");
  assert.ok(index.includes("RONDE_R_JS"), "in gebouwde index");
  const pagina = await (await worker.fetch(
    new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"), "in pagina");
  const js = await (await worker.fetch(
    new Request("https://x/ronde-r.js?v=20261230dc"), {})).text();
  assert.ok(js.includes("rrHintMoment") || js.includes("autocorrect"),
    "ronde-r.js serveert inhoud");
});
