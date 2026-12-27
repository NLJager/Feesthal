import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";
import { FeesthalRoom } from "../src/index.js";

class FakeStorage {
  values = new Map();
  alarm = null;
  async get(key) { return this.values.get(key) ?? null; }
  async put(key, value) { this.values.set(key, structuredClone(value)); }
  async delete(key) { this.values.delete(key); }
  async setAlarm(when) { this.alarm = when; }
  async deleteAlarm() { this.alarm = null; }
}
class FakeSocket {
  constructor(id) { this.id = id; this.sent = []; }
  deserializeAttachment() { return { id: this.id }; }
  send(raw) { this.sent.push(JSON.parse(raw)); }
}
async function fixture({ mode = "individual", participants = ["p1", "p2"] } = {}) {
  const storage = new FakeStorage();
  const sockets = participants.map(id => new FakeSocket(id));
  const ctx = {
    storage,
    blockConcurrencyWhile(fn) { return fn(); },
    getWebSockets() { return sockets; },
  };
  const room = new FeesthalRoom(ctx, {});
  await room.ready;
  room.data = {
    code: "TEST",
    hostId: "p1",
    players: Object.fromEntries(participants.map((id, index) => [id, {
      id, name: id, connected: true, host: index === 0, score: 0,
    }])),
    settings: {
      global: { goal: 5000, finishRule: "game" },
      games: { higher: { timer: 40, mode, teams: { p1: "A", p2: "B" } } },
    },
    game: {
      id: "higher", phase: "playing", round: 0,
      question: {
        a: { label: "A", value: 10 },
        b: { label: "B", value: 5 },
        correct: "A", explain: "A is hoger",
      },
      participants, answers: {}, revealed: false,
      startedAt: Date.now(), endsAt: Date.now() + 40000,
    },
  };
  await room.save();
  await storage.setAlarm(room.data.game.endsAt);
  return { room, storage, sockets };
}
test("eerste antwoord wordt opgeslagen zonder timer te stoppen", async () => {
  const { room, storage, sockets } = await fixture();
  await room.webSocketMessage(sockets[0], JSON.stringify({ type: "answer", choice: "A" }));
  assert.equal(room.data.game.answers.p1, "A");
  assert.equal(room.data.game.revealed, false);
  assert.notEqual(storage.alarm, null);
  assert.equal(sockets[0].sent.at(-1).type, "ack");
});
test("laatste antwoord onthult de vraag en kent punten toe", async () => {
  const { room, storage, sockets } = await fixture();
  await Promise.all([
    room.webSocketMessage(sockets[0], JSON.stringify({ type: "answer", choice: "A" })),
    room.webSocketMessage(sockets[1], JSON.stringify({ type: "answer", choice: "B" })),
  ]);
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, 100);
  assert.equal(room.data.players.p2.score, 0);
  assert.equal(storage.alarm, null);
  for (const socket of sockets) {
    const latest = socket.sent.filter(x => x.type === "state").at(-1);
    assert.equal(latest.game.revealed, true);
  }
});
test("dezelfde speler kan niet twee keer antwoorden", async () => {
  const { room, sockets } = await fixture();
  await room.webSocketMessage(sockets[0], JSON.stringify({ type: "answer", choice: "A" }));
  await room.webSocketMessage(sockets[0], JSON.stringify({ type: "answer", choice: "B" }));
  assert.equal(room.data.game.answers.p1, "A");
  assert.equal(room.data.game.revealed, false);
});
test("timer onthult de vraag als een speler niet antwoordt", async () => {
  const { room, sockets } = await fixture();
  await room.webSocketMessage(sockets[0], JSON.stringify({ type: "answer", choice: "A" }));
  await room.alarm();
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, 100);
});
test("teammodus kent individuele punten toe aan leden van het winnende team", async () => {
  const { room, sockets } = await fixture({ mode: "teams", participants: ["p1", "p2"] });
  room.data.settings.games.higher.teams = { p1: "A", p2: "B" };
  await room.webSocketMessage(sockets[0], JSON.stringify({ type: "answer", choice: "A" }));
  await room.webSocketMessage(sockets[1], JSON.stringify({ type: "answer", choice: "B" }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, 100);
  assert.equal(room.data.players.p2.score, 0);
});


test("partyleader kan sfeer- en puntinstellingen voor de hele kamer opslaan", async () => {
  const { room, sockets } = await fixture();
  assert.equal(room.data.players.p1.host, true);
  await room.handleMessage(sockets[0], JSON.stringify({
    type: "globalSettings",
    settings: { goal: 2500, finishRule: "game", pointUnit: "munten", visualTheme: "neon", celebrations: "off" },
  }));
  assert.equal(room.data.settings.global.goal, 2500);
  assert.equal(room.data.settings.global.finishRule, "game");
  assert.equal(room.data.settings.global.pointUnit, "munten");
  assert.equal(room.data.settings.global.visualTheme, "neon");
  assert.equal(room.data.settings.global.celebrations, "off");
});


async function startGeoFixture() {
  const fixtureData = await fixture({ participants: ["p1", "p2"] });
  await fixtureData.room.handleMessage(fixtureData.sockets[0], JSON.stringify({ type: "startGame", gameId: "geo" }));
  return fixtureData;
}

test("Geo-raadsel start met dezelfde verborgen locatiehint en een serveralarm", async () => {
  const { room, storage } = await startGeoFixture();
  assert.equal(room.data.game.id, "geo");
  assert.equal(room.data.game.phase, "playing");
  assert.equal(room.data.game.participants.length, 2);
  assert.ok(storage.alarm > Date.now());
  const publicGame = room.stateMessage().game;
  assert.ok(publicGame.question.clue);
  assert.equal(publicGame.location, undefined);
  assert.equal(publicGame.locationIndex, undefined);
});

test("Geo-raadsel onthult pas na alle gokken en kent afstandspunten individueel toe", async () => {
  const { room, sockets, storage } = await startGeoFixture();
  const target = room.data.game.location;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoGuess", lat: target.lat, lon: target.lon }));
  assert.equal(room.data.game.revealed, false);
  assert.equal(room.data.players.p1.score, 0);
  assert.deepEqual(room.stateMessage().game.guesses, {});
  assert.deepEqual(room.stateMessage("p1").game.guesses.p1, { lat: target.lat, lon: target.lon });
  assert.equal(room.stateMessage("p2").game.guesses.p1, undefined);
  await room.handleMessage(sockets[1], JSON.stringify({ type: "geoGuess", lat: target.lat + 1, lon: target.lon }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, 5000);
  assert.ok(room.data.players.p2.score > 0 && room.data.players.p2.score < 5000);
  assert.equal(room.data.game.results.p1.distanceKm, 0);
  assert.equal(room.data.game.results.p1.points, 5000);
  assert.equal(storage.alarm, null);
  assert.equal(room.stateMessage().game.location.name, target.name);
});

test("Geo-raadsel weigert ongeldige en dubbele locatiegokken", async () => {
  const { room, sockets } = await startGeoFixture();
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoGuess", lat: 100, lon: 0 }));
  assert.equal(room.data.game.guesses.p1, undefined);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoGuess", lat: 0, lon: 0 }));
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoGuess", lat: 1, lon: 1 }));
  assert.deepEqual(room.data.game.guesses.p1, { lat: 0, lon: 0 });
  assert.equal(room.data.game.revealed, false);
});

test("Geo-raadsel timer onthult de locatie als niet iedereen gokt", async () => {
  const { room, sockets, storage } = await startGeoFixture();
  const target = room.data.game.location;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoGuess", lat: target.lat, lon: target.lon }));
  await room.alarm();
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, 5000);
  assert.equal(room.data.players.p2.score, 0);
  assert.equal(storage.alarm, null);
});

test("alleen de partyleader kan Geo-raadsel voortijdig beëindigen of de volgende ronde starten", async () => {
  const { room, sockets } = await startGeoFixture();
  await room.handleMessage(sockets[1], JSON.stringify({ type: "geoReveal" }));
  assert.equal(room.data.game.revealed, false);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoReveal" }));
  assert.equal(room.data.game.revealed, true);
  const oldRound = room.data.game.round;
  await room.handleMessage(sockets[1], JSON.stringify({ type: "nextGeo" }));
  assert.equal(room.data.game.round, oldRound);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "nextGeo" }));
  assert.equal(room.data.game.round, oldRound + 1);
  assert.equal(room.data.game.revealed, false);
});


async function startDrawFixture({ mode = "individual", teams = { p1: "A", p2: "B" } } = {}) {
  const fixtureData = await fixture({ participants: ["p1", "p2"] });
  fixtureData.room.data.settings.games.draw = { timer: 90, mode, teams };
  await fixtureData.room.handleMessage(fixtureData.sockets[0], JSON.stringify({ type: "startGame", gameId: "draw" }));
  return fixtureData;
}

test("Teken & Raad geeft het geheime woord alleen aan de tekenaar", async () => {
  const { room } = await startDrawFixture();
  const g = room.data.game;
  assert.equal(g.id, "draw");
  assert.equal(g.phase, "playing");
  assert.equal(g.participants.length, 2);
  assert.ok(g.secretWord);
  assert.equal(room.stateMessage(g.drawerId).game.secretWord, g.secretWord);
  const guesser = g.participants.find(id => id !== g.drawerId);
  assert.equal(room.stateMessage(guesser).game.secretWord, undefined);
  assert.equal(room.stateMessage(guesser).game.strokes.length, 0);
});

test("alleen de tekenaar kan geldige tekenstreken opslaan", async () => {
  const { room, sockets } = await startDrawFixture();
  const drawer = room.data.game.drawerId;
  const drawerIndex = drawer === "p1" ? 0 : 1;
  const guesserIndex = drawerIndex === 0 ? 1 : 0;
  const stroke = { points: [[0.1, 0.2], [0.5, 0.6]], color: "#ff0000", width: 6 };
  await room.handleMessage(sockets[guesserIndex], JSON.stringify({ type: "drawStroke", stroke }));
  assert.equal(room.data.game.strokes.length, 0);
  await room.handleMessage(sockets[drawerIndex], JSON.stringify({ type: "drawStroke", stroke }));
  assert.equal(room.data.game.strokes.length, 1);
  assert.equal(room.data.game.strokes[0].playerId, drawer);
  await room.handleMessage(sockets[drawerIndex], JSON.stringify({ type: "drawStroke", stroke: { points: [[-1, 0], [1, 1]] } }));
  assert.equal(room.data.game.strokes.length, 1);
});

test("goed raden geeft individuele punten en een bonus aan de tekenaar", async () => {
  const { room, sockets, storage } = await startDrawFixture();
  const g = room.data.game;
  const guesser = g.participants.find(id => id !== g.drawerId);
  const guesserSocket = sockets[guesser === "p1" ? 0 : 1];
  await room.handleMessage(guesserSocket, JSON.stringify({ type: "drawGuess", word: g.secretWord.toUpperCase() }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players[guesser].score, 1000);
  assert.equal(room.data.players[g.drawerId].score, 500);
  assert.equal(room.data.game.results[guesser], 1000);
  assert.equal(storage.alarm, null);
  assert.equal(room.stateMessage(guesser).game.secretWord, g.secretWord);
});

test("fout raden verbruikt geen beurt en accenten worden genegeerd", async () => {
  const { room, sockets } = await startDrawFixture();
  const g = room.data.game;
  const guesser = g.participants.find(id => id !== g.drawerId);
  const ws = sockets[guesser === "p1" ? 0 : 1];
  await room.handleMessage(ws, JSON.stringify({ type: "drawGuess", word: "dit is fout" }));
  assert.equal(room.data.game.guesses[guesser], undefined);
  await room.handleMessage(ws, JSON.stringify({ type: "drawGuess", word: g.secretWord.replace("e", "é") }));
  assert.equal(room.data.game.guesses[guesser], true);
  assert.equal(room.data.game.revealed, true);
});

test("Teken & Raad timer onthult het woord en de volgende ronde wisselt de tekenaar", async () => {
  const { room, storage, sockets } = await startDrawFixture();
  const firstDrawer = room.data.game.drawerId;
  await room.alarm();
  assert.equal(room.data.game.revealed, true);
  assert.equal(storage.alarm, null);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "nextDraw" }));
  assert.equal(room.data.game.round, 1);
  assert.notEqual(room.data.game.drawerId, firstDrawer);
  assert.equal(room.data.game.revealed, false);
  assert.ok(storage.alarm > Date.now());
});

test("alleen de partyleader kan Teken & Raad onthullen en doorgaan", async () => {
  const { room, sockets } = await startDrawFixture();
  await room.handleMessage(sockets[1], JSON.stringify({ type: "drawReveal" }));
  assert.equal(room.data.game.revealed, false);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "drawReveal" }));
  assert.equal(room.data.game.revealed, true);
  const round = room.data.game.round;
  await room.handleMessage(sockets[1], JSON.stringify({ type: "nextDraw" }));
  assert.equal(room.data.game.round, round);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "nextDraw" }));
  assert.equal(room.data.game.round, round + 1);
});


test("Geo-raadsel teammodus verdeelt het teamgemiddelde als individuele spelerspunten", async () => {
  const { room, sockets } = await startGeoFixture();
  room.data.settings.games.geo = { timer: 40, mode: "teams", teams: { p1: "A", p2: "A" } };
  const target = room.data.game.location;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoGuess", lat: target.lat, lon: target.lon }));
  await room.handleMessage(sockets[1], JSON.stringify({ type: "geoGuess", lat: target.lat + 1, lon: target.lon }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, room.data.players.p2.score);
  assert.equal(room.data.game.results.p1.points, room.data.game.results.p2.points);
  assert.equal(room.data.game.results.p1.teamAverage, true);
});

test("Teken & Raad teammodus laat teams om beurten tekenen en kent punten individueel toe", async () => {
  const { room, sockets } = await startDrawFixture({ mode: "teams" });
  assert.equal(room.data.game.drawerId, "p1");
  assert.deepEqual(room.data.game.guessers, ["p2"]);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "drawReveal" }));
  await room.handleMessage(sockets[0], JSON.stringify({ type: "nextDraw" }));
  assert.equal(room.data.game.drawerId, "p2");
  assert.deepEqual(room.data.game.guessers, ["p1"]);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "drawReveal" }));
  await room.handleMessage(sockets[0], JSON.stringify({ type: "nextDraw" }));
  assert.equal(room.data.game.drawerId, "p1");
});


test("de volledige browsercode in de HTML-template is syntactisch geldig", async () => {
  const source = await readFile(new URL("../src/index.js", import.meta.url), "utf8");
  const html = source.match(/const HTML = String.raw`([\s\S]*?)`;\s*const GEO_LOCATIONS/);
  assert.ok(html, "HTML-template gevonden");
  const scripts = [...html[1].matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, "één inline browserscript gevonden");
  assert.doesNotThrow(() => new Script(scripts[0][1]));
});


test("een spel kan niet starten met slechts één verbonden speler", async () => {
  const { room, sockets } = await fixture({ participants: ["p1"] });
  room.data.game = null;
  room.data.gameStarted = false;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "startGame", gameId: "geo" }));
  assert.equal(room.data.game, null);
  assert.equal(room.data.gameStarted, false);
  assert.equal(sockets[0].sent.at(-1).type, "error");
});
