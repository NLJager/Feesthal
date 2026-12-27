import test from "node:test";
import assert from "node:assert/strict";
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
