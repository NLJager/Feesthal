// Ronde DI: vuurstreak Waar ben ik? (<=100 km op rij,
// 🔥xN vanaf 2 bij onthulling en podium, geen extra punten).
// di zit (nog) niet in src/index.js tot bouw/eindblok hem
// meenemen; daarom hier los inladen op de echte FeesthalRoom,
// zoals ronde-df. Na integratie zet di __diToegepast en is
// dit een no-op, zodat dezelfde tests tegen de bundel werken.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FeesthalRoom } from "../src/index.js";

const diCode = readFileSync(
  new URL("../src/onderdelen/feesthal-ronde-di.js", import.meta.url),
  "utf8");
const RONDE_DI_JS = new Function("FeesthalRoom",
  diCode + ";return RONDE_DI_JS;")(FeesthalRoom);
assert.equal(FeesthalRoom.prototype.__diToegepast, true);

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
if (!globalThis.__diResponse) {
  globalThis.__diResponse = true;
  globalThis.Response = class extends EchteResponse {
    constructor(body, init = {}) {
      if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
      else super(body, init);
    }
    get status() { return this._status ?? super.status; }
  };
}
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
  room.data.settings.global.goal = 100000;
  const stuur = async (id, msg) => {
    await room.webSocketMessage(socks[id], JSON.stringify(msg));
    await room.queue;
  };
  // Pin op dLat graden noord van het antwoord (~111,2 km/graad);
  // null = geen pin. Onthullen via revealCurrent: panoReveal is
  // sinds DD verboden (niemand slaat een ronde over), de timer/
  // iedereen-gepind-route roept revealCurrent aan.
  const ronde = async pins => {
    const a = room.pano.answer;
    for (const [pid, dLat] of Object.entries(pins)) {
      if (dLat === null) continue;
      await stuur(pid, { type: "panoGuess", lat: a.lat + dLat, lng: a.lon });
    }
    if (!room.data.game.revealed) await room.revealCurrent();
    assert.equal(room.data.game.revealed, true, "ronde onthuld");
    return room.data.game.results;
  };
  return { room, socks, stuur, ronde };
}
const streaks = room => Object.fromEntries(
  Object.values(room.data.players).map(p => [p.id, p.vuurStreak || 0]));

test("di: streak telt <=100km, reset bij >100/geen pin, podium toont hem", async () => {
  const { room, stuur, ronde } = await maakKamer(3);
  await stuur("p1", { type: "startGame", gameId: "pano" });
  assert.equal(room.data.game.id, "pano");

  // Ronde 0: p1 ~56 km raak, p2 ~222 km mis, p3 exact raak.
  let r = await ronde({ p1: 0.5, p2: 2, p3: 0 });
  assert.deepEqual(streaks(room), { p1: 1, p2: 0, p3: 1 });
  assert.equal(r.p1.vuurStreak, 1, "resultaat draagt streak (client toont pas vanaf 2)");

  // Ronde 1: p1 raak (2), p2 op de grens 100,0 km raak (1),
  // p3 geen pin -> reset.
  await stuur("p1", { type: "nextPano" });
  const scoreVoor = room.data.players.p1.score;
  const chatVoor = room.data.chat.length;
  r = await ronde({ p1: 0.5, p2: 0.899, p3: null });
  assert.equal(r.p2.km, 100, "grensgeval: getoonde 100,0 km");
  assert.deepEqual(streaks(room), { p1: 2, p2: 1, p3: 0 });
  assert.equal(r.p1.vuurStreak, 2);
  // Geen extra punten voor de vuurstreak: winst = alleen de
  // bestaande rondepunten (combo bestaat pas vanaf 3 raak
  // in meerStreak, dubbele punten alleen in de laatste ronde).
  assert.equal(room.data.players.p1.score - scoreVoor, r.p1.points,
    "geen di-bonuspunten");
  // Geen Henk/chat/tip tijdens het spel vanuit deze laag.
  assert.ok(!room.data.chat.slice(chatVoor)
    .some(m => /🔥x|vuurstreak/i.test(m.text || "")),
    "geen vuur-chatbericht");
  // State draagt het veld naar spelers (onthulling).
  const m = room.stateMessage("p2");
  assert.equal(m.game.results.p1.vuurStreak, 2);
  assert.equal(m.players.find(p => p.id === "p1").vuurStreak, 2);

  // Dubbele revealPano telt niet opnieuw.
  room.revealPano();
  assert.equal(room.data.players.p1.vuurStreak, 2, "geen dubbeltelling");
  assert.equal(room.data.game.results.p1.vuurStreak, 2, "badge-veld blijft");

  // Ronde 2: p1 raak (3), p2 geen pin (0), p3 raak (1).
  await stuur("p1", { type: "nextPano" });
  r = await ronde({ p1: 0.5, p2: null, p3: 0.5 });
  assert.deepEqual(streaks(room), { p1: 3, p2: 0, p3: 1 });
  assert.equal(room.data.players.p1.vuurBeste, 3);

  // Ronde 3: p3 doet niet mee (weg bij rondestart) en houdt
  // zijn streak; p1 ver weg -> reset, p2 raak (1).
  room.data.players.p3.connected = false;
  await stuur("p1", { type: "nextPano" });
  assert.deepEqual(room.data.game.participants, ["p1", "p2"]);
  r = await ronde({ p1: 2, p2: 0.5 });
  assert.deepEqual(streaks(room), { p1: 0, p2: 1, p3: 1 },
    "niet-deelnemer ongemoeid");
  assert.equal(r.p3, undefined);

  // Ronde 4 (laatste): iedereen raak.
  room.data.players.p3.connected = true;
  await stuur("p1", { type: "nextPano" });
  r = await ronde({ p1: 0.5, p2: 0.5, p3: 0.5 });
  assert.deepEqual(streaks(room), { p1: 1, p2: 2, p3: 2 });

  // Podium: ranking draagt vuurStreak per speler.
  await stuur("p1", { type: "nextPano" });
  assert.equal(room.data.game.id, "podium");
  const vuur = Object.fromEntries(
    room.data.game.ranking.map(x => [x.id, x.vuurStreak]));
  assert.deepEqual(vuur, { p1: 1, p2: 2, p3: 2 });

  // Podium opnieuw bouwen vanaf podium behoudt het vuur;
  // podium na een ander spel toont geen verouderde streak.
  room.makePodium();
  assert.equal(room.data.game.ranking.find(x => x.id === "p2").vuurStreak, 2);
  room.data.game = { id: "draw" };
  room.makePodium();
  assert.ok(room.data.game.ranking.every(x => x.vuurStreak === undefined),
    "geen vuur op Teken-podium");

  // Nieuw pano-potje reset bij ronde 0 (p2 had 2, wordt 1).
  await stuur("p1", { type: "startGame", gameId: "pano" });
  r = await ronde({ p1: 2, p2: 0.5, p3: 2 });
  assert.deepEqual(streaks(room), { p1: 0, p2: 1, p3: 0 },
    "nieuw potje begint op nul");
});

test("di: client toont 🔥xN alleen vanaf 2, onthulling + podium/ranglijst", () => {
  assert.match(RONDE_DI_JS, /🔥x/);
  assert.doesNotMatch(diCode, /meerSay\(|type:"chat"/,
    "geen chat/Henk-aanroep in deze laag");

  // Minimale DOM-stub: rijen met .player-name erin.
  const maakRij = naamKlasse => {
    const naam = { children: [], appendChild(e) { this.children.push(e); } };
    return {
      naam,
      querySelector(sel) {
        if (sel === ".di-vuur") return naam.children[0] || null;
        if (sel.includes(naamKlasse)) return naam;
        return null;
      },
    };
  };
  const revealRijen = [maakRij(".player-name"), maakRij(".player-name"),
    maakRij(".player-name")];
  const podiumKolommen = [maakRij(".podium-name"), maakRij(".podium-name"),
    maakRij(".podium-name")];
  const rangRijen = [maakRij(".player-name"), maakRij(".player-name"),
    maakRij(".player-name")];
  const document = {
    head: { appendChild() {} }, body: null,
    createElement: () => ({ className: "", textContent: "", title: "" }),
    getElementById: id => id === "panoResults"
      ? { querySelectorAll: () => revealRijen }
      : id === "selRanglijst"
        ? { querySelectorAll: () => rangRijen } : null,
    querySelectorAll: sel => sel === ".podium-col" ? podiumKolommen : [],
  };
  const window = {};
  let state = { game: { id: "pano", revealed: true, results: {
    p1: { points: 900, vuurStreak: 3 },
    p2: { points: 950, vuurStreak: 1 },
    p3: { points: 100, vuurStreak: 2 },
  } } };
  const basis = () => {};
  const renderState = new Function(
    "document", "window", "state", "renderState", "MutationObserver",
    RONDE_DI_JS + ";return renderState;")(
    document, window, state, basis, undefined);
  renderState(state);
  // Sortering op punten: p2 (1, geen badge), p1 (🔥x3), p3 (🔥x2).
  assert.equal(revealRijen[0].naam.children.length, 0, "streak 1: geen badge");
  assert.equal(revealRijen[1].naam.children[0].textContent, "🔥x3");
  assert.equal(revealRijen[2].naam.children[0].textContent, "🔥x2");
  renderState(state);
  assert.equal(revealRijen[1].naam.children.length, 1, "geen dubbele badge");

  // Podium: kolommen in volgorde [2e, 1e, 3e], ranglijst op ranking.
  state = { game: { id: "podium", ranking: [
    { id: "p1", vuurStreak: 2 }, { id: "p2", vuurStreak: 0 },
    { id: "p3", vuurStreak: 4 },
  ] } };
  // De client leest de globale state; opnieuw laden met nieuwe state.
  const renderState2 = new Function(
    "document", "window", "state", "renderState", "MutationObserver",
    RONDE_DI_JS + ";return renderState;")(
    document, {}, state, basis, undefined);
  renderState2(state);
  assert.equal(podiumKolommen[0].naam.children.length, 0, "2e plek streak 0");
  assert.equal(podiumKolommen[1].naam.children[0].textContent, "🔥x2");
  assert.equal(podiumKolommen[2].naam.children[0].textContent, "🔥x4");
  assert.equal(rangRijen[0].naam.children[0].textContent, "🔥x2");
  assert.equal(rangRijen[1].naam.children.length, 0);
  assert.equal(rangRijen[2].naam.children[0].textContent, "🔥x4");
});
