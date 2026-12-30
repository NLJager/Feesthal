import { fileURLToPath } from "node:url";
// Ronde I (scriptversie ad): alleen door Frank aangegeven spellen
// (Waar ben ik?, Teken & Raad, Mr White), Mr White volledig,
// Teken & Raad zoom/tools/feed/letters/keuze, geo-laadfix.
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
if (!globalThis.__riResponse) {
  globalThis.__riResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
async function maakKamer(aantal = 5) {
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

test("alleen aangegeven spellen in avondpool, stemming en rad", () => {
  const zat = lees("src/onderdelen/feesthal-zaterdag.js");
  assert.ok(zat.includes('AVOND_POOL=["pano","draw","mrwhite"]'));
  const meer = lees("src/onderdelen/feesthal-meer.js");
  assert.ok(meer.includes('mrwhite:"🕵️ Mr White"'));
  assert.ok(!meer.includes('bluf:"Blufquiz"'), "bluf uit stemming");
  const plezier = lees("src/onderdelen/feesthal-plezier.js");
  assert.ok(plezier.includes('RAD_SPELLEN=["🌍 Waar ben ik? (Geo-raadspel)","Teken & Raad","🕵️ Mr White"]'));
  const ri = lees("src/onderdelen/feesthal-ronde-i.js");
  assert.ok(ri.includes('TOEGESTAAN=["pano","draw","mrwhite"]'));
});

test("geo: CDN-fallbacks en onafhankelijk laden, geen zwart vlak", () => {
  const pano = lees("src/onderdelen/feesthal-pano.js");
  assert.ok(pano.includes("cdnjs.cloudflare.com/ajax/libs/pannellum"));
  assert.ok(pano.includes("unpkg.com/pannellum"));
  assert.ok(pano.includes("loadMetFallback"));
  assert.ok(pano.includes("initKaart(k)"));
  assert.ok(pano.includes("initViewer(k)"));
  assert.ok(pano.includes("platteViewer"), "platte fallback zonder WebGL");
  assert.ok(pano.includes("panoRetry"), "herstelknop");
  assert.ok(pano.includes("tile.openstreetmap.de"), "tegel-fallback");
  assert.ok(!pano.includes("cartocdn"), "geen CARTO API-key-tegels");
  assert.ok(!pano.includes("loadAll().then"), "geen alles-of-niets laden meer");
});

test("lobby-tafel: stoelen binnen de kaart", () => {
  const liquid = lees("src/onderdelen/feesthal-liquid.js");
  assert.ok(liquid.includes("50+36.5*Math.cos(hoek),50+34*Math.sin(hoek)"));
  assert.ok(liquid.includes("width:min(88px,25%)"));
  assert.ok(liquid.includes("overflow:hidden"));
});

test("Mr White: volledig spel, geheimen lekken niet", async () => {
  const { room, socks, stuur } = await maakKamer(5);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  assert.equal(g.id, "mrwhite");
  assert.equal(g.mrFase, "onthullen");
  const woord = room.mr.woord;
  const whites = Object.entries(room.mr.rollen)
    .filter(([, r]) => r === "mrwhite").map(([id]) => id);
  assert.equal(whites.length, 1);
  // Leaktest: Mr White-payload bevat het woord nergens.
  const whiteState = socks[whites[0]].states().at(-1);
  assert.ok(!JSON.stringify(whiteState.game).includes(woord),
    "woord lekt niet naar Mr White");
  assert.equal(whiteState.game.benWhite, true);
  assert.equal(whiteState.game.mijnWoord, null);
  const burger = g.participants.find(id => room.mr.rollen[id] === "burger");
  const burgerState = socks[burger].states().at(-1);
  assert.equal(burgerState.game.mijnWoord, woord);
  assert.ok(!("rollen" in burgerState.game), "rollen geheim");
  // Onthullen -> hints
  for (const id of g.participants) await stuur(id, { type: "mrKlaar" });
  assert.equal(room.data.game.mrFase, "hints");
  assert.notEqual(room.mr.rollen[room.data.game.volgorde[0]], "mrwhite",
    "Mr White begint nooit");
  // Iedereen geeft een hint
  let teller = 0;
  while (room.data.game.mrFase === "hints" && teller++ < 10) {
    const aan = room.data.game.volgorde[room.data.game.beurt];
    await stuur(aan, { type: "mrHint", tekst: "hint" + teller });
  }
  assert.equal(room.data.game.mrFase, "discussie");
  await stuur("p1", { type: "mrVerder" });
  assert.equal(room.data.game.mrFase, "stemmen");
  // Iedereen stemt op Mr White
  for (const id of room.data.game.participants) {
    if (id !== whites[0]) await stuur(id, { type: "mrStem", doel: whites[0] });
  }
  await stuur(whites[0], { type: "mrStem", doel: burger });
  assert.equal(room.data.game.mrFase, "raden");
  // Mr White raadt fout -> burgers winnen (enige white eruit)
  await stuur(whites[0], { type: "mrRaad", tekst: "volledigverkeerd" });
  assert.equal(room.data.game.mrFase, "einde");
  assert.equal(room.data.game.winnaar, "burgers");
  assert.equal(room.data.game.woord, woord);
  assert.ok(room.data.players[burger].score > 0, "burgers scoren");
});

test("Mr White: goed raden wint alleen, minimum 4 spelers", async () => {
  const klein = await maakKamer(3);
  await klein.stuur("p1", { type: "startGame", gameId: "mrwhite" });
  assert.notEqual(klein.room.data.game?.id, "mrwhite");
  const { room, stuur } = await maakKamer(4);
  await stuur("p1", { type: "startGame", gameId: "mrwhite" });
  const g = room.data.game;
  const white = Object.entries(room.mr.rollen)
    .find(([, r]) => r === "mrwhite")[0];
  for (const id of g.participants) await stuur(id, { type: "mrKlaar" });
  let t = 0;
  while (room.data.game.mrFase === "hints" && t++ < 10) {
    const aan = room.data.game.volgorde[room.data.game.beurt];
    await stuur(aan, { type: "mrHint", tekst: "tip" + t });
  }
  assert.equal(room.data.game.mrFase, "discussie");
  await stuur("p1", { type: "mrVerder" });
  for (const id of g.participants)
    if (id !== white) await stuur(id, { type: "mrStem", doel: white });
  await stuur(white, { type: "mrStem", doel: g.participants.find(x => x !== white) });
  assert.equal(room.data.game.mrFase, "raden");
  await stuur(white, { type: "mrRaad", tekst: "De " + room.mr.woord + "!" });
  assert.equal(room.data.game.winnaar, "mrwhite-geraden");
});

test("Teken & Raad: woordkeuze, letters, feed, vullen", async () => {
  const { room, socks, stuur } = await maakKamer(3);
  await stuur("p1", { type: "startGame", gameId: "draw" });
  let g = room.data.game;
  assert.equal(g.id, "draw");
  assert.equal(g.gekozen, true);
  assert.equal(g.keuze.length, 3);
  const tekenaar = g.drawerId;
  const rader = g.guessers[0];
  // Rader ziet geen keuze/woord
  const raderState = socks[rader].states().at(-1);
  assert.ok(!("keuze" in raderState.game), "keuze geheim voor raders");
  const gekozen = g.keuze.find(k => k.word !== g.secretWord) || g.keuze[0];
  await stuur(tekenaar, { type: "drawPick", word: gekozen.word });
  g = room.data.game;
  assert.equal(g.gekozen, true);
  assert.equal(g.secretWord, gekozen.word);
  // Letterhint zichtbaar voor rader, woord zelf niet
  const st = socks[rader].states().at(-1);
  assert.ok(st.game.letterHint.includes("_"), "lettervakjes");
  assert.equal(st.game.aantalLetters,
    gekozen.word.replace(/ /g, "").length);
  assert.ok(!JSON.stringify(st.game).includes(gekozen.word),
    "woord lekt niet naar rader");
  // Foute poging zichtbaar voor iedereen
  await stuur(rader, { type: "drawGuess", word: "helemaal fout" });
  const feedState = socks[tekenaar].states().at(-1);
  assert.equal(feedState.game.guessFeed.at(-1).tekst, "helemaal fout");
  assert.equal(feedState.game.guessFeed.at(-1).correct, false);
  // Goede poging: woord verborgen voor andere rader
  const rader2 = g.guessers[1];
  await stuur(rader, { type: "drawGuess", word: gekozen.word });
  const st2 = socks[rader2].states().at(-1);
  const goed = st2.game.guessFeed.find(f => f.correct);
  assert.ok(goed, "goede poging in feed");
  assert.equal(goed.tekst, null, "juiste woord verborgen voor wie nog raadt");
  // Vullen door tekenaar
  await stuur(tekenaar, { type: "drawFill", color: "#ff0000" });
  assert.ok(room.strokes.some(s => s.fill === "#ff0000"));
});

test("ronde I bedraad: bouw, route, scriptversie ad", async () => {
  const bouw = lees("bouw.mjs");
  const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
  assert.ok(bouw.includes('"feesthal-ronde-i.js"'));
  assert.ok(eindblok.includes('"/ronde-i.js"'));
  assert.ok(eindblok.includes("20261230dc"));
  const env = { ROOMS: { idFromName: () => ({}), get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(
    new Request("https://x/ronde-i.js?v=20261230dc"), env)).text();
  assert.ok(js.includes("__name"), "helper meegegeven");
  assert.ok(js.includes("Mr White"));
});
