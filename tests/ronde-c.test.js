// Ronde C: geo-modi (Nederland/Europa/Wereld + niveau, eigen
// puntenschaal, preload + progressieve kwaliteit), avondalbum
// (momenten loggen, host-slideshow, delen, wissen), tv-modus
// (?tv=1 alleen-lezen, server-side geredigeerd, geen spelersplek)
// en progressieve hints (Teken & Raad letters, Wereldraadsel
// beginletter).
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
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
  const joinTv = async () => {
    const res = await room.fetch(new Request("https://room/ws?tv=1"));
    assert.equal(res.status, 101, "tv join");
    return sockets.at(-1);
  };
  return { room, s, send, join, joinTv };
}
const env = { ROOMS: { idFromName: () => "GLOBAL",
  get: () => ({ fetch: async () => new Response("{}") }) } };
const haal = async pad => (await worker.fetch(new Request("https://x" + pad), env)).text();

// ---------- Geo-modi ----------
test("geo NL-modus: NL-plekken vooraan, NL-schaal, kaartstart en preload", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[1], { type: "rcPanoKeuze", modus: "nl" }); // geen host
  assert.equal(k.room.stateMessage("p1").rc.panoModus, "wereld", "alleen host kiest");
  await k.send(k.s[0], { type: "rcPanoKeuze", modus: "nl", niveau: "normaal" });
  assert.equal(k.room.stateMessage("p2").rc.panoModus, "nl");
  await k.send(k.s[0], { type: "startGame", gameId: "pano" });
  const g = k.room.data.game;
  assert.equal(g.id, "pano");
  assert.equal(g.modus, "nl");
  assert.equal(k.room.pano.deck[0].regio, "nl", "eerste plek is Nederlands");
  assert.equal(k.room.pano.deck[1].regio, "nl", "tweede plek ook");
  assert.match(g.current.img, /(1280px-|sd\.jpg)/, "start klein voor snelheid");
  assert.match(g.current.imgHoog, /(1920px-|sd\.jpg)/, "hoog klaar om te verscherpen");
  const doel = k.room.pano.deck[0];
  // p1 pint ~89 km noordelijk, p2 exact, p3 ver weg
  await k.send(k.s[0], { type: "panoGuess", lat: doel.lat + 0.8, lng: doel.lon });
  await k.send(k.s[1], { type: "panoGuess", lat: doel.lat, lng: doel.lon });
  await k.send(k.s[2], { type: "panoGuess", lat: 0, lng: 0 });
  const na = k.room.data.game;
  assert.equal(na.revealed, true);
  assert.equal(na.results.p2.geoPoints, 5000, "exact = 5000");
  assert.ok(na.results.p1.km > 80 && na.results.p1.km < 100, "km met decimaal: " + na.results.p1.km);
  // NL-schaal 60 km: 89 km ernaast ≈ 1135 punten (wereldschaal zou ~4820 zijn)
  assert.ok(na.results.p1.geoPoints > 900 && na.results.p1.geoPoints < 1400,
    "NL-schaal toegepast: " + na.results.p1.geoPoints);
  assert.match(na.volgendeImg, /(1280px-|sd\.jpg)/, "volgende locatie preloadt tijdens onthulling");
  // Album: beste pin gelogd
  const album = k.room.data.rc.album;
  assert.equal(album.length, 1);
  assert.equal(album[0].titel, "Beste pin van de avond");
  assert.equal(album[0].wie, "Speler2");
});

test("geo Europa-modus sluit wereld uit; makkelijk sluit niveau 3 uit", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "rcPanoKeuze", modus: "europa", niveau: "makkelijk" });
  await k.send(k.s[0], { type: "startGame", gameId: "pano" });
  assert.ok(k.room.pano.deck.every(p => p.regio !== "wereld"), "geen Mexico in Europa-modus");
  assert.ok(k.room.pano.deck.every(p => p.niveau <= 2), "geen obscure plekken op makkelijk");
  assert.equal(k.room.data.game.modus, "europa");
});

// ---------- Avondalbum ----------
test("album: beste leugen, slideshow host-gestuurd, delen en wissen", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "bluf" });
  await k.send(k.s[0], { type: "zTekst", value: "een geheime zender" });
  await k.send(k.s[1], { type: "zTekst", value: "bitterballen" });
  await k.send(k.s[2], { type: "zTekst", value: "Bruno de beagle" });
  assert.equal(k.room.data.game.fase, "stem");
  const opties = k.room.zat.options;
  const idxVan = auteur => opties.findIndex(o => o.author === auteur);
  const echtIdx = opties.findIndex(o => o.author === null && !o.afleider);
  await k.send(k.s[1], { type: "zStem", value: idxVan("p1") });
  await k.send(k.s[2], { type: "zStem", value: idxVan("p1") });
  await k.send(k.s[0], { type: "zStem", value: echtIdx });
  assert.equal(k.room.data.game.revealed, true);
  const album = k.room.data.rc.album;
  assert.equal(album.length, 1, "één moment gelogd");
  assert.equal(album[0].titel, "Beste leugen van de avond");
  assert.equal(album[0].wie, "Speler1");
  assert.match(album[0].tekst, /geheime zender/);
  assert.match(album[0].detail, /2 spelers trapten erin/);
  // Album wordt niet meegestuurd zolang het dicht is
  let m = k.room.stateMessage("p2");
  assert.equal(m.rc.albumAantal, 1);
  assert.equal(m.rc.album, undefined, "dicht album = geen zware payload");
  // Alleen host opent/bladert
  await k.send(k.s[1], { type: "rcAlbum", actie: "open" });
  assert.equal(k.room.stateMessage("p2").rc.albumOpen, false, "niet-host opent niet");
  await k.send(k.s[0], { type: "rcAlbum", actie: "open" });
  m = k.room.stateMessage("p2");
  assert.equal(m.rc.albumOpen, true);
  assert.equal(m.rc.album[0].wie, "Speler1", "iedereen ziet hetzelfde moment");
  await k.send(k.s[0], { type: "rcAlbum", actie: "volgende" });
  assert.equal(k.room.stateMessage("p2").rc.albumIndex, 0, "index begrensd op laatste moment");
  await k.send(k.s[0], { type: "rcAlbum", actie: "sluit" });
  assert.equal(k.room.stateMessage("p2").rc.albumOpen, false);
  await k.send(k.s[0], { type: "rcAlbum", actie: "wis" });
  assert.equal(k.room.data.rc.album.length, 0, "wissen werkt: niets bewaard");
});

test("album: tekening met momentopname; nieuwe avond wist het album", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "draw" });
  const g = k.room.data.game;
  assert.equal(g.drawerId, "p1");
  await k.send(k.s[0], { type: "drawStroke", stroke: {
    color: "#ff0000", width: 6, points: [[0.1, 0.1], [0.5, 0.5], [0.9, 0.2]] } });
  await k.send(k.s[1], { type: "drawGuess", word: g.secretWord });
  await k.send(k.s[0], { type: "drawReveal" });
  const album = k.room.data.rc.album;
  assert.equal(album.length, 1);
  assert.equal(album[0].titel, "Tekening van de avond");
  assert.equal(album[0].wie, "Speler1");
  assert.ok(album[0].tekening.length >= 1, "tekening bewaard in album");
  assert.match(album[0].tekst, new RegExp(g.secretWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  // Nieuwe avond = schoon album
  k.room.data.game = null;
  await k.send(k.s[0], { type: "avondStart", aantal: 3 });
  assert.equal(k.room.data.rc.album.length, 0, "avondStart wist album");
});

// ---------- TV-modus ----------
test("tv: geen spelersplek, alleen-lezen, ook bij vol/op slot", async () => {
  const k = await maakKamer(12);
  const tv = await k.joinTv(); // kamer vol (12) maar tv mag erbij
  assert.equal(Object.keys(k.room.data.players).length, 12, "tv neemt geen plek in");
  const eerste = tv.sent.at(-1);
  assert.equal(eerste.type, "state");
  assert.equal(eerste.tv, true);
  // Tv-berichten worden genegeerd
  await k.send(tv, { type: "startGame", gameId: "bluf" });
  assert.equal(k.room.data.game, null, "tv kan geen spel starten");
  await k.send(tv, { type: "chat", text: "hoi" });
  assert.equal((k.room.data.chat || []).length, 0, "tv kan niet chatten");
  // Kamer op slot: nieuwe speler geweigerd, tv niet
  k.room.data.kamerOpSlot = true;
  const res = await k.room.fetch(new Request(
    "https://room/ws?id=nieuw&name=Nieuw&avatar=captain&color=%23111111"));
  assert.equal(res.status, 403, "speler geweigerd bij slot");
  await k.joinTv();
});

test("tv: geheimen server-side geredigeerd (wie, golf, draw, geo)", async () => {
  const k = await maakKamer(3);
  const tv = await k.joinTv();
  const tvId = tv.attachment.id;
  await k.send(k.s[0], { type: "startGame", gameId: "wie" });
  let m = k.room.stateMessage(tvId);
  assert.deepEqual(m.game.anderen, [], "tv ziet geen identiteiten");
  assert.deepEqual(m.game.opties, []);
  assert.ok(k.room.stateMessage("p1").game.anderen.length > 0, "speler ziet anderen wel");
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "golf" });
  m = k.room.stateMessage(tvId);
  assert.equal(m.game.doel, undefined, "tv ziet het golf-doel niet");
  assert.equal(typeof k.room.stateMessage(k.room.data.game.zenderId).game.doel, "number",
    "zender ziet doel wel");
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "draw" });
  m = k.room.stateMessage(tvId);
  assert.equal(m.game.secretWord, undefined, "tv ziet het tekenwoord niet");
  assert.ok(m.game.hintMask, "tv krijgt wel de letterhint");
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "geo" });
  m = k.room.stateMessage(tvId);
  assert.equal(m.game.location, undefined, "tv ziet de geo-plek niet");
  assert.equal(m.game.question.clues.length, 1, "alleen huidige hint op tv");
});

// ---------- Progressieve hints ----------
test("hints: Teken & Raad onthult letters met de tijd; Wereldraadsel beginletter", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "draw" });
  const g = k.room.data.game;
  const duur = g.endsAt - g.startedAt;
  // Begin: geen letters
  let m = k.room.stateMessage("p2");
  assert.ok(!/[a-zA-Z]/.test(m.game.hintMask.mask.replace(/_/g, "")), "start zonder letters");
  assert.equal(m.game.secretWord, undefined);
  // Halverwege: eerste letter
  g.startedAt = Date.now() - duur * 0.5; g.endsAt = g.startedAt + duur;
  m = k.room.stateMessage("p2");
  assert.ok(m.game.hintMask.mask.startsWith(g.secretWord[0] + " ") ||
    m.game.hintMask.mask[0] === g.secretWord[0], "eerste letter zichtbaar: " + m.game.hintMask.mask);
  // Laat: helft van de letters
  g.startedAt = Date.now() - duur * 0.9; g.endsAt = g.startedAt + duur;
  m = k.room.stateMessage("p2");
  const zichtbaar = m.game.hintMask.mask.replace(/[ _]/g, "").length;
  assert.ok(zichtbaar >= 2, "meer letters later: " + m.game.hintMask.mask);
  // Tekenaar krijgt geen masker maar het woord
  const tekenaar = k.room.stateMessage("p1");
  assert.equal(tekenaar.game.hintMask, undefined);
  assert.equal(tekenaar.game.secretWord, g.secretWord);
  // Wereldraadsel: beginletter vanaf hint 2
  k.room.data.game = null;
  await k.send(k.s[0], { type: "startGame", gameId: "geo" });
  assert.equal(k.room.stateMessage("p2").game.letterHint, undefined, "nog geen letterhint bij hint 1");
  k.room.data.game.clueStage = 1;
  const hint = k.room.stateMessage("p2").game.letterHint;
  assert.match(hint, /^Begint met een [A-Z]/);
  assert.ok(!hint.includes(k.room.data.game.location.name), "hint verraadt de naam niet");
});

// ---------- Client ----------
test("ronde-c client geserveerd, geldige syntax, versie w", async () => {
  const js = await haal("/ronde-c.js");
  assert.match(js, /__name/, "helper aanwezig");
  new Script(js.replace(/^var __name.*$/m, "")); // parseert zonder fout
  assert.match(js, /rcTv/, "tv-modus in client");
  assert.match(js, /Avondalbum/, "album in client");
  assert.match(js, /rcPanoKeuze/, "modus-keuze in client");
  const pagina = await haal("/");
  assert.match(pagina, /\/ronde-c\.js\?v=20261228aj/);
  assert.ok(!/20261228v/.test(pagina), "geen oude versie meer");
});
