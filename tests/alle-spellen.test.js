// End-to-end tests voor alle tien spellen met twee gesimuleerde spelers,
// via dezelfde berichten die de browser stuurt (webSocketMessage).
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker, { FeesthalRoom } from "../src/index.js";

// --- Wikimedia-mock voor Waar ligt dit? (pano) ---
let panoLeeg = false;
const echteFetch = globalThis.fetch;
globalThis.fetch = async (url, opts) => {
  const u = String(url);
  if (!u.includes("commons.wikimedia.org")) return echteFetch(url, opts);
  if (panoLeeg) return { json: async () => ({}) };
  const pages = {};
  for (let i = 0; i < 10; i++) {
    pages[i] = {
      title: `File:Pano test ${i}.jpg`,
      coordinates: [{ lat: 52 + i, lon: 4 + i }],
      imageinfo: [{
        thumburl: "https://example.com/pano.jpg", width: 4096, height: 2048,
        descriptionurl: "https://example.com",
        extmetadata: { Artist: { value: "Test" }, LicenseShortName: { value: "CC BY" } },
      }],
    };
  }
  return { json: async () => ({ query: { pages } }) };
};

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
  chats() { return this.sent.filter(x => x.type === "chat").map(x => x.message); }
}
// Cloudflare-API's die Node niet heeft
globalThis.WebSocketPair = class {
  constructor() { this[0] = new FakeSocket(); this[1] = new FakeSocket(); }
};
// Node weigert status 101 (websocket-upgrade), Cloudflare accepteert die.
const EchteResponse = globalThis.Response;
globalThis.Response = class extends EchteResponse {
  constructor(body, init = {}) {
    if (init.status === 101) { super(body, { ...init, status: 200 }); this._status = 101; }
    else super(body, init);
  }
  get status() { return this._status ?? super.status; }
};

function maakCtx() {
  const sockets = [];
  return {
    storage: new FakeStorage(),
    sockets,
    blockConcurrencyWhile: fn => fn(),
    acceptWebSocket(ws) { sockets.push(ws); },
    getWebSockets: () => sockets,
    waitUntil(p) { this._wacht = p; },
  };
}

async function maakKamer({ env = {}, doel = 100000 } = {}) {
  const ctx = maakCtx();
  const room = new FeesthalRoom(ctx, env);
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
    return ctx.sockets.at(-1);
  };
  const s1 = await join("p1", "Frank");
  const s2 = await join("p2", "Gast");
  room.data.settings.global.goal = doel;
  room.data.settings.global.finishRule = "game";
  await room.save();
  const send = (sock, obj) => room.webSocketMessage(sock, JSON.stringify(obj));
  return { room, ctx, s1, s2, send, join };
}
const scores = room => [room.data.players.p1.score, room.data.players.p2.score];

// Speelt één spel helemaal uit: p1 speelt goed, p2 fout (waar van toepassing).
async function speelUit(id, { room, s1, s2, send }) {
  await send(s1, { type: "startGame", gameId: id });
  assert.equal(room.data.game?.id, id, `${id} start`);
  let rondes = 0;
  while (room.data.game?.id === id && rondes < 30) {
    const g = room.data.game;
    if (id === "higher") {
      if (g.phase === "briefing") { await send(s1, { type: "ready" }); await send(s2, { type: "ready" }); continue; }
      await send(s1, { type: "answer", choice: g.question.correct });
      await send(s2, { type: "answer", choice: g.question.correct === "A" ? "B" : "A" });
      assert.equal(room.data.game.revealed, true, "higher onthuld");
      rondes++; await send(s1, { type: "nextQuestion" });
    } else if (id === "geo") {
      const fout = g.question.options.find(o => o !== g.location.name);
      await send(s2, { type: "geoAnswer", answer: fout });
      await send(s1, { type: "geoAnswer", answer: g.location.name });
      if (!room.data.game.revealed) await send(s1, { type: "geoReveal" });
      assert.equal(room.data.game.revealed, true, "geo onthuld");
      rondes++; await send(s1, { type: "nextGeo" });
    } else if (id === "draw") {
      const tekenaar = g.drawerId === "p1" ? s1 : s2;
      const rader = g.drawerId === "p1" ? s2 : s1;
      await send(tekenaar, { type: "drawStroke", stroke: { color: "#202331", width: 4, points: [[0.1, 0.1], [0.5, 0.5]] } });
      await send(rader, { type: "drawGuess", word: "onzinwoord" });
      await send(rader, { type: "drawGuess", word: g.secretWord });
      assert.equal(room.data.game.revealed, true, "draw onthuld");
      rondes++; await send(s1, { type: "nextDraw" });
    } else if (id === "estimate") {
      await send(s1, { type: "estimateAnswer", value: String(g.answer) });
      await send(s2, { type: "estimateAnswer", value: String(g.answer * 2 + 10) });
      assert.equal(room.data.game.revealed, true, "estimate onthuld");
      rondes++; await send(s1, { type: "nextEstimate" });
    } else if (id === "pano") {
      const a = room.pano.answer;
      await send(s1, { type: "panoGuess", lat: a.lat, lng: a.lon });
      await send(s2, { type: "panoGuess", lat: 0, lng: 0 });
      assert.equal(room.data.game.revealed, true, "pano onthuld na beide pins");
      assert.ok(room.data.game.results.p1.points >= 990, "pano exacte pin ~1000");
      rondes++; await send(s1, { type: "nextPano" });
    } else if (id === "reflex") {
      await send(s2, { type: "xClick" }); // te vroeg
      assert.equal(room.data.game.early.p2, true, "reflex te vroeg geregistreerd");
      await room.alarm(); // groen
      assert.ok(room.data.game.goAt, "reflex groen na alarm");
      await send(s1, { type: "xClick" });
      assert.equal(room.data.game.revealed, true, "reflex onthuld");
      assert.equal(room.data.game.results.p1.points, 1000);
      assert.equal(room.data.game.results.p2.points, 0);
      rondes++; await send(s1, { type: "xNext" });
    } else { // rekenen, stroop, spreuk, quiz
      const goed = String(room.extra.answer);
      const fout = g.options ? g.options.find(o => o !== goed) : "999999";
      await send(s1, { type: "xAnswer", value: goed });
      assert.equal(room.data.game.revealed, false, `${id} wacht op tweede speler`);
      await send(s2, { type: "xAnswer", value: String(fout) });
      assert.equal(room.data.game.revealed, true, `${id} onthuld na beide antwoorden`);
      assert.ok(room.data.game.results.p1.points > 0, `${id} punten voor goed antwoord`);
      assert.equal(room.data.game.results.p2.points, 0);
      rondes++; await send(s1, { type: "xNext" });
    }
  }
  assert.equal(room.data.game?.id, "podium", `${id} eindigt op podium`);
  const ranking = room.data.game.ranking;
  assert.equal(ranking.length, 2);
  assert.ok(ranking[0].score >= ranking[1].score, "podium gesorteerd");
  assert.equal(ranking.find(p => p.id === "p1").score, room.data.players.p1.score,
    "podiumscore = spelerscore (incl. bonussen)");
  return rondes;
}

const VERWACHT = { higher: 8, geo: 8, draw: 5, estimate: 8, pano: 5,
  rekenen: 8, stroop: 8, spreuk: 8, quiz: 8, reflex: 5 };

for (const id of Object.keys(VERWACHT)) {
  // Alleen Franks 3 spellen starten nog (allowlist CL);
  // slapende spellen expliciet geskipt, niet stilletjes weg.
  (["pano","draw","mrwhite"].includes(id)?test:test.skip)(`${id}: volledig spel met 2 spelers tot podium, terug naar lobby en opnieuw`, async () => {
    const k = await maakKamer();
    const rondes = await speelUit(id, k);
    assert.equal(rondes, VERWACHT[id], `${id} aantal rondes`);
    assert.ok(scores(k.room)[0] > 0, `${id} p1 scoort`);
    // Terug naar lobby
    await k.send(k.s1, { type: "continue" });
    assert.equal(k.room.data.game, null, "terug in lobby");
    // Opnieuw spelen en vroeg beëindigen
    await k.send(k.s1, { type: "startGame", gameId: id });
    assert.equal(k.room.data.game?.id, id, `${id} opnieuw gestart`);
    await k.send(k.s1, { type: "endGame" });
    assert.equal(k.room.data.game, null, `${id} beëindigd naar lobby`);
  });
}

test.skip("timer onthult elk spel als een speler niet antwoordt [slapend spel: allowlist CL]", async () => {
  for (const id of ["higher", "estimate", "pano", "rekenen", "stroop", "spreuk", "quiz"]) {
    const k = await maakKamer();
    await k.send(k.s1, { type: "startGame", gameId: id });
    if (id === "higher") { await k.send(k.s1, { type: "ready" }); await k.send(k.s2, { type: "ready" }); }
    await k.room.alarm();
    assert.equal(k.room.data.game.revealed, true, `${id} timer-onthulling`);
    assert.equal(k.ctx.storage.alarm, k.room.data.game.autoNextAt, `${id} auto-doorgaan-alarm na onthulling`);
  }
  // geo: alarm geeft eerst hints, na eindtijd onthulling
  const k = await maakKamer();
  await k.send(k.s1, { type: "startGame", gameId: "geo" });
  await k.room.alarm();
  assert.equal(k.room.data.game.clueStage, 1);
  assert.equal(k.room.stateMessage("p1").game.question.clues.length, 2);
  k.room.data.game.endsAt = Date.now() - 1;
  await k.room.alarm();
  assert.equal(k.room.data.game.revealed, true, "geo timer-onthulling");
  // reflex: alarm = groen, tweede alarm = onthulling
  const r = await maakKamer();
  await r.send(r.s1, { type: "startGame", gameId: "reflex" });
  await r.room.alarm();
  assert.ok(r.room.data.game.goAt && !r.room.data.game.revealed);
  await r.room.alarm();
  assert.equal(r.room.data.game.revealed, true, "reflex timer-onthulling");
});

test.skip("dubbele en ongeldige antwoorden tellen één keer (extra + pano) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s1, { type: "startGame", gameId: "quiz" });
  const goed = String(k.room.extra.answer);
  await k.send(k.s1, { type: "xAnswer", value: goed });
  const fout = k.room.data.game.options.find(o => o !== goed);
  await k.send(k.s1, { type: "xAnswer", value: fout });
  await k.send(k.s2, { type: "xAnswer", value: fout });
  assert.equal(k.room.data.game.results.p1.correct, true, "eerste antwoord blijft staan");

  const p = await maakKamer();
  await p.send(p.s1, { type: "startGame", gameId: "pano" });
  const a = p.room.pano.answer;
  await p.send(p.s1, { type: "panoGuess", lat: 999, lng: 0 }); // ongeldig
  assert.equal(p.room.data.game.guesses.p1, undefined);
  await p.send(p.s1, { type: "panoGuess", lat: a.lat, lng: a.lon });
  await p.send(p.s1, { type: "panoGuess", lat: 0, lng: 0 }); // dubbel
  await p.send(p.s2, { type: "panoGuess", lat: 0, lng: 0 });
  assert.ok(p.room.data.game.results.p1.points >= 990, "eerste pin blijft staan");
});

test.skip("alleen host start/onthult/gaat door bij pano en extra-spellen [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s2, { type: "startGame", gameId: "quiz" });
  assert.equal(k.room.data.game, null, "niet-host kan quiz niet starten");
  await k.send(k.s2, { type: "startGame", gameId: "pano" });
  assert.equal(k.room.data.game, null, "niet-host kan pano niet starten");
  await k.send(k.s1, { type: "startGame", gameId: "quiz" });
  await k.send(k.s2, { type: "xReveal" });
  assert.equal(k.room.data.game.revealed, false);
  await k.send(k.s1, { type: "xReveal" });
  assert.equal(k.room.data.game.revealed, true);
  await k.send(k.s2, { type: "xNext" });
  assert.equal(k.room.data.game.round, 0);
  await k.send(k.s1, { type: "xNext" });
  assert.equal(k.room.data.game.round, 1);
});

test("pano start altijd: gecureerde buitenplekken, geen netwerk nodig", async () => {
  panoLeeg = true; // Commons onbereikbaar mag niets uitmaken
  try {
    const k = await maakKamer();
    await k.send(k.s1, { type: "startGame", gameId: "pano" });
    assert.equal(k.room.data.game?.id, "pano", "pano start uit gecureerde lijst");
    assert.ok(k.room.pano.deck.length >= 5, "deck gevuld");
    const namen = k.room.pano.deck.map(d => d.name);
    assert.equal(new Set(namen).size, namen.length, "geen dubbele plekken in deck");
  } finally { panoLeeg = false; }
});

test("kamer maken/joinen via worker-routes, foute code wordt geweigerd", async () => {
  const kamers = new Map();
  const env = { ROOMS: {
    idFromName: code => code,
    get: code => {
      if (!kamers.has(code)) kamers.set(code, new FeesthalRoom(maakCtx(), env));
      const room = kamers.get(code);
      return { fetch: (req, opts) => room.fetch(typeof req === "string" ? new Request(req, opts) : req) };
    },
  } };
  const maak = await worker.fetch(new Request("https://x/api/rooms", {
    method: "POST", body: JSON.stringify({ hostId: "p1" }),
  }), env);
  assert.equal(maak.status, 201);
  const { code } = await maak.json();
  assert.match(code, /^[A-HJ-NP-Z]{4}$/);
  const join = await worker.fetch(new Request("https://x/api/join", {
    method: "POST", body: JSON.stringify({ code, id: "p2" }),
  }), env);
  assert.equal(join.status, 200);
  const fout = await worker.fetch(new Request("https://x/api/join", {
    method: "POST", body: JSON.stringify({ code: "ZZZZ", id: "p2" }),
  }), env);
  assert.equal(fout.status, 404);
  const ongeldig = await worker.fetch(new Request("https://x/api/join", {
    method: "POST", body: JSON.stringify({ code: "IO01", id: "p2" }),
  }), env);
  assert.equal(ongeldig.status, 400);
});

test.skip("reconnect behoudt score en spel; host-overdracht bij vertrek [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s1, { type: "startGame", gameId: "quiz" });
  await k.send(k.s1, { type: "xAnswer", value: String(k.room.extra.answer) });
  // p2 valt weg -> alleen p1 verbonden en die heeft geantwoord -> onthulling
  await k.room.webSocketClose(k.s2);
  assert.equal(k.room.data.players.p2.connected, false);
  assert.equal(k.room.data.game.revealed, true, "onthulling na vertrek van laatste speler");
  const scoreP1 = k.room.data.players.p1.score;
  assert.ok(scoreP1 > 0);
  // p2 komt terug met dezelfde id
  const s2b = await k.join("p2", "Gast");
  assert.equal(k.room.data.players.p2.connected, true);
  assert.ok(s2b.states().at(-1).game.revealed, "reconnect krijgt actuele spelstand");
  // host vertrekt: respijt, leiderschap gaat NIET direct over
  await k.room.webSocketClose(k.s1);
  assert.equal(k.room.data.players.p1.host, true, "respijt: host blijft leider bij korte uitval");
  // pas na 90s afwezigheid + volgend bericht draagt het over
  k.room.data.hostGoneAt = Date.now() - 91000;
  await k.send(s2b, { type: "chat", text: "waar blijft de host?" });
  assert.equal(k.room.data.players.p2.host, true, "host overgedragen na respijt");
  assert.ok(s2b.chats().some(m => m.text.includes("partyleider")));
  await k.send(s2b, { type: "xNext" });
  assert.equal(k.room.data.game.round, 1, "nieuwe host kan volgende ronde starten");
  // oorspronkelijke host terug: leiderschap herstelt, score behouden
  const s1b = await k.join("p1", "Frank");
  await k.send(s1b, { type: "chat", text: "ik ben er weer" });
  assert.equal(k.room.data.players.p1.host, true, "oorspronkelijke host hersteld");
  assert.equal(k.room.data.players.p1.score, scoreP1);
  assert.ok(s1b.states().length > 0);
});

test("chat en emoji-reacties komen bij iedereen aan, spam wordt afgeremd", async () => {
  const k = await maakKamer();
  await k.send(k.s1, { type: "chat", text: "Hoi allemaal" });
  assert.ok(k.s1.chats().some(m => m.text === "Hoi allemaal"));
  assert.ok(k.s2.chats().some(m => m.text === "Hoi allemaal"));
  await k.send(k.s1, { type: "chat", text: "🔥" }); // direct erachteraan: afgeremd
  assert.ok(!k.s2.chats().some(m => m.text === "🔥"), "tweede bericht binnen 350ms geweigerd");
  k.room.fixLast = {}; // simuleer verstreken tijd
  await k.send(k.s1, { type: "chat", text: "🔥" });
  assert.ok(k.s2.chats().some(m => m.text === "🔥"), "reactie komt aan");
});

test.skip("stemmen op volgend spel vanaf podium start het winnende spel [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await speelUit("quiz", k);
  await k.send(k.s1, { type: "vote", gameId: "draw" });
  assert.equal(k.room.data.game.id, "podium", "wacht op tweede stem");
  assert.equal(k.room.data.game.votes.draw, 1);
  await k.send(k.s2, { type: "vote", gameId: "draw" });
  assert.equal(k.room.data.game?.id, "draw", "gestemd spel gestart");
  // voteStart door host met één stem
  await k.send(k.s1, { type: "endGame" });
  k.room.makePodium(); await k.room.commit();
  await k.send(k.s2, { type: "vote", gameId: "pano" });
  await k.send(k.s2, { type: "voteStart" });
  assert.equal(k.room.data.game.id, "podium", "niet-host kan stemmen niet forceren");
  await k.send(k.s1, { type: "voteStart" });
  assert.equal(k.room.data.game?.id, "pano");
});

test.skip("combo, dubbele punten laatste ronde en badges [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await speelUit("quiz", k);
  const [p1, p2] = scores(k.room);
  assert.equal(p2, 0);
  // 8x ~1000 + combo-bonussen (100+200+300+400+500+500) + dubbel laatste ronde
  assert.ok(p1 > 10000, `combo+dubbel tellen mee (score ${p1})`);
  assert.ok(k.s1.chats().some(m => m.text.includes("combo")), "combo aangekondigd");
  assert.ok(k.s1.chats().some(m => m.text.includes("Dubbele punten")), "dubbele punten aangekondigd");
  assert.equal(k.room.data.players.p1.maxCombo, 8, "badge langste combo");
  assert.ok(k.room.data.players.p1.wins >= 8, "badge rondewinnaar");
});

test.skip("doel bereikt: eerst onthulling zien, dan podium; nieuw spel reset scores [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer({ doel: 500 });
  k.room.data.settings.global.finishRule = "round";
  await k.send(k.s1, { type: "startGame", gameId: "quiz" });
  await k.send(k.s1, { type: "xAnswer", value: String(k.room.extra.answer) });
  const fout = k.room.data.game.options.find(o => o !== String(k.room.extra.answer));
  await k.send(k.s2, { type: "xAnswer", value: fout });
  assert.equal(k.room.data.game.id, "quiz", "onthulling wordt niet overgeslagen");
  assert.equal(k.room.data.game.revealed, true);
  await k.send(k.s1, { type: "xNext" });
  assert.equal(k.room.data.game.id, "podium", "podium na volgende-knop");
  assert.equal(k.room.data.game.ranking[0].score, k.room.data.players.p1.score);
  // Stemmen op opnieuw: scores reset, spel speelt normaal door
  await k.send(k.s1, { type: "vote", gameId: "draw" });
  await k.send(k.s2, { type: "vote", gameId: "draw" });
  assert.equal(k.room.data.game?.id, "draw");
  assert.deepEqual(scores(k.room), [0, 0], "scores gereset voor nieuw spel");
});

test.skip("moeilijkheid verandert speeltijd één keer; alleen host stelt in [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s2, { type: "difficulty", value: "moeilijk" });
  assert.notEqual(k.room.data.difficulty, "moeilijk", "niet-host kan moeilijkheid niet zetten");
  await k.send(k.s1, { type: "difficulty", value: "moeilijk" });
  assert.equal(k.room.data.difficulty, "moeilijk");
  assert.equal(k.s1.states().at(-1).difficulty, "moeilijk", "moeilijkheid in status");
  await k.send(k.s1, { type: "startGame", gameId: "rekenen" });
  const duur = k.room.data.game.endsAt - k.room.data.game.startedAt;
  assert.equal(duur, 11000, "rekenen moeilijk: 15s x 0,7 = 10,5 -> 11s (niet dubbel geschaald)");
  await k.send(k.s1, { type: "endGame" });
  await k.send(k.s1, { type: "difficulty", value: "makkelijk" });
  await k.send(k.s1, { type: "startGame", gameId: "stroop" });
  assert.equal(k.room.data.game.endsAt - k.room.data.game.startedAt, 14000, "stroop makkelijk: 10s x 1,4");
});

test("valuta instellen door host, in status, ongeldige waarde geweigerd", async () => {
  const k = await maakKamer();
  await k.send(k.s2, { type: "currency", value: "EUR" });
  assert.notEqual(k.room.data.currency, "EUR");
  await k.send(k.s1, { type: "currency", value: "EUR" });
  assert.equal(k.room.data.currency, "EUR");
  assert.equal(k.s1.states().at(-1).currency, "EUR");
  await k.send(k.s1, { type: "currency", value: "BTC" });
  assert.equal(k.room.data.currency, "EUR", "ongeldige valuta genegeerd");
  const voor = scores(k.room);
  await k.send(k.s1, { type: "currency", value: "bitter" });
  assert.deepEqual(scores(k.room), voor, "valuta verandert punten niet");
});

test.skip("instellingen per spel werken ook voor extra-spellen en pano (timer + teams) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s1, { type: "gameSettings", gameId: "rekenen",
    config: { timer: 30, mode: "teams", teams: { p1: "A", p2: "A" } } });
  assert.equal(k.room.data.settings.games.rekenen.timer, 30);
  await k.send(k.s1, { type: "startGame", gameId: "rekenen" });
  assert.equal(k.room.data.game.endsAt - k.room.data.game.startedAt, 30000, "ingestelde timer gebruikt");
  await k.send(k.s1, { type: "xAnswer", value: String(k.room.extra.answer) });
  await k.send(k.s2, { type: "xAnswer", value: "999999" });
  const [p1, p2] = scores(k.room);
  assert.ok(p1 > 0 && p1 === p2, "teamgemiddelde individueel toegekend");
  await k.send(k.s1, { type: "gameSettings", gameId: "pano",
    config: { timer: 25, mode: "individual", teams: {} } });
  assert.equal(k.room.data.settings.games.pano.timer, 25);
});

test.skip("alltime-klassement telt podiumpunten één keer [slapend spel: allowlist CL]", async () => {
  const globalCtx = maakCtx();
  let globalRoom;
  const env = { ROOMS: {
    idFromName: () => "GLOBAL",
    get: () => {
      globalRoom = globalRoom || new FeesthalRoom(globalCtx, env);
      return { fetch: (req, opts) => globalRoom.fetch(typeof req === "string" ? new Request(req, opts) : req) };
    },
  } };
  const k = await maakKamer({ env });
  await speelUit("reflex", k);
  await k.ctx._wacht; // waitUntil van alltime-update
  let lb = await (await worker.fetch(new Request("https://x/api/lb"), env)).json();
  const frank = lb.top.find(x => x.name === "Frank");
  assert.ok(frank && frank.pts === k.room.data.players.p1.score, "alltime = podiumscore");
  // Nog een podium zonder nieuwe punten: geen dubbeltelling
  k.room.makePodium(); await k.ctx._wacht;
  lb = await (await worker.fetch(new Request("https://x/api/lb"), env)).json();
  assert.equal(lb.top.find(x => x.name === "Frank").pts, frank.pts);
});

test.skip("geo: beide fout bij derde hint onthult direct [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s1, { type: "startGame", gameId: "geo" });
  const g = k.room.data.game;
  const fout = g.question.options.find(o => o !== g.location.name);
  await k.room.alarm(); await k.room.alarm();
  assert.equal(g.clueStage, 2);
  await k.send(k.s1, { type: "geoAnswer", answer: fout });
  assert.equal(g.revealed, false);
  await k.send(k.s2, { type: "geoAnswer", answer: fout });
  assert.equal(g.revealed, true, "geen wachten op timer als iedereen klaar is");
});

test.skip("reflex: iedereen te vroeg onthult direct [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer();
  await k.send(k.s1, { type: "startGame", gameId: "reflex" });
  await k.send(k.s1, { type: "xClick" });
  await k.send(k.s2, { type: "xClick" });
  assert.equal(k.room.data.game.revealed, true);
  assert.deepEqual(scores(k.room), [0, 0]);
});

test("worker serveert pagina en alle client-scripts met __name-helper en nieuwe versie", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  for (const naam of ["pano", "extras", "telefoon", "meer", "alles", "feest", "zaterdag", "ux", "verbeter", "selectie", "features", "eenscherm"]) {
    assert.ok(pagina.includes(`/${naam}.js?v=20261230cq`), `${naam}.js met nieuwe versie n in pagina`);
    const res = await worker.fetch(new Request(`https://x/${naam}.js?v=20261230cq`), env);
    assert.equal(res.status, 200);
    const js = await res.text();
    assert.ok(js.startsWith("var __name="), `${naam}.js heeft __name-helper`);
    assert.doesNotThrow(() => new Script(js), `${naam}.js syntactisch geldig`);
  }
  const pano = await (await worker.fetch(new Request("https://x/pano.js"), env)).text();
  assert.ok(!pano.includes("ROUNDS.pano"), "pano-client gebruikt geen ongedefinieerde ROUNDS");
});
