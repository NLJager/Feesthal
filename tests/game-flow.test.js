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
  // Nieuw gedrag: eerst een ack naar de antwoorder, daarna broadcast de
  // commit een verse state naar iedereen (ack is dus niet het laatste bericht).
  const types = sockets[0].sent.map(x => x.type);
  assert.ok(types.includes("ack"), "ack ontvangen");
  assert.ok(types.indexOf("ack") < types.lastIndexOf("state"), "ack vóór de state-broadcast");
  assert.equal(types.at(-1), "state");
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
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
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


async function startGeoFixture({ mode = "individual", teams = { p1: "A", p2: "B" } } = {}) {
  const fixtureData = await fixture({ participants: ["p1", "p2"] });
  fixtureData.room.data.settings.games.geo = { timer: 60, mode, teams };
  fixtureData.room.data.game = null; // nieuw gedrag: geen nieuw spel tijdens een lopend spel
  fixtureData.room.data.gameStarted = false;
  await fixtureData.room.handleMessage(fixtureData.sockets[0], JSON.stringify({ type: "startGame", gameId: "geo" }));
  return fixtureData;
}

test.skip("Wereldraadsel start met vier opties, drie verborgen hints en een serveralarm [slapend spel: allowlist CL]", async () => {
  const { room, storage } = await startGeoFixture();
  const g = room.data.game;
  assert.equal(g.id, "geo");
  assert.equal(g.phase, "playing");
  assert.equal(g.participants.length, 2);
  assert.equal(g.question.options.length, 4);
  assert.ok(g.question.options.includes(g.location.name));
  assert.equal(new Set(g.question.options).size, 4);
  assert.ok(storage.alarm > Date.now());
  const publicGame = room.stateMessage("p1").game;
  assert.equal(publicGame.question.clues.length, 1);
  assert.equal(publicGame.location, undefined);
  assert.equal(publicGame.locationIndex, undefined);
  assert.equal(publicGame.rawPoints, undefined);
  assert.equal(room.stateMessage("p2").game.guesses.p1, undefined);
});

test.skip("Wereldraadsel geeft meer punten voor een vroeg goed antwoord en onthult na alle juiste antwoorden [slapend spel: allowlist CL]", async () => {
  const { room, sockets, storage } = await startGeoFixture();
  const target = room.data.game.location.name;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(room.data.game.revealed, false);
  assert.equal(room.data.players.p1.score, 0);
  assert.equal(room.data.game.rawPoints.p1, 1000);
  await room.handleMessage(sockets[1], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players.p1.score, 1000);
  assert.equal(room.data.players.p2.score, 1000);
  assert.equal(room.data.game.results.p1.stage, 1);
  assert.equal(room.data.game.results.p1.points, 1000);
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
  assert.equal(room.stateMessage().game.location.name, target);
});

test.skip("Wereldraadsel laat na een fout antwoord pas bij de volgende hint opnieuw proberen [slapend spel: allowlist CL]", async () => {
  const { room, sockets } = await startGeoFixture();
  const g = room.data.game, target = g.location.name;
  const wrong = g.question.options.find(x => x !== target);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoAnswer", answer: wrong }));
  assert.equal(g.guesses.p1[0].correct, false);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(g.guesses.p1[0].answer, wrong);
  assert.equal(g.rawPoints.p1, undefined);
  await room.alarm();
  assert.equal(room.stateMessage("p1").game.question.clues.length, 2);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(g.rawPoints.p1, 700);
  assert.equal(g.guesses.p1[1].correct, true);
});

test.skip("Wereldraadsel geeft op latere aanwijzingen minder punten [slapend spel: allowlist CL]", async () => {
  const { room, sockets } = await startGeoFixture();
  const g = room.data.game, target = g.location.name;
  await room.alarm();
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(g.rawPoints.p1, 700);
  await room.alarm();
  assert.equal(room.stateMessage("p1").game.question.clues.length, 3);
  await room.handleMessage(sockets[1], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(g.rawPoints.p2, 400);
});

test.skip("Wereldraadsel timer onthult de locatie en geeft geen punten aan spelers zonder goed antwoord [slapend spel: allowlist CL]", async () => {
  const { room, storage } = await startGeoFixture();
  const g = room.data.game;
  g.endsAt = Date.now() - 1000;
  await room.alarm();
  assert.equal(g.revealed, true);
  assert.equal(room.data.players.p1.score, 0);
  assert.equal(room.data.players.p2.score, 0);
  assert.equal(g.results.p1.correct, false);
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
});

test.skip("Wereldraadsel teammodus verdeelt de gemiddelde individuele score [slapend spel: allowlist CL]", async () => {
  const { room, sockets } = await startGeoFixture({ mode: "teams", teams: { p1: "A", p2: "A" } });
  const g = room.data.game, target = g.location.name;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "geoAnswer", answer: target }));
  await room.handleMessage(sockets[1], JSON.stringify({ type: "geoAnswer", answer: target }));
  assert.equal(g.revealed, true);
  assert.equal(room.data.players.p1.score, 1000);
  assert.equal(room.data.players.p2.score, 1000);
  assert.equal(g.results.p1.teamAverage, true);
});

test.skip("alleen de partyleader kan Wereldraadsel voortijdig beëindigen of de volgende ronde starten [slapend spel: allowlist CL]", async () => {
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


async function startEstimateFixture({ mode = "individual", teams = { p1: "A", p2: "B" } } = {}) {
  const fixtureData = await fixture({ participants: ["p1", "p2"] });
  fixtureData.room.data.settings.games.estimate = { timer: 40, mode, teams };
  fixtureData.room.data.game = null; // nieuw gedrag: geen nieuw spel tijdens een lopend spel
  fixtureData.room.data.gameStarted = false;
  await fixtureData.room.handleMessage(fixtureData.sockets[0], JSON.stringify({ type: "startGame", gameId: "estimate" }));
  return fixtureData;
}
async function startDrawFixture({ mode = "individual", teams = { p1: "A", p2: "B" }, participants = ["p1", "p2"] } = {}) {
  const fixtureData = await fixture({ participants });
  fixtureData.room.data.settings.games.draw = { timer: 90, mode, teams };
  fixtureData.room.data.game = null; // nieuw gedrag: geen nieuw spel tijdens een lopend spel
  fixtureData.room.data.gameStarted = false;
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
  assert.equal(room.strokes.length, 0);
  await room.handleMessage(sockets[drawerIndex], JSON.stringify({ type: "drawStroke", stroke }));
  assert.equal(room.strokes.length, 1);
  assert.equal(room.strokes[0].playerId, drawer);
  assert.equal(room.stateMessage(drawer).game.strokes.length, 1);
  await room.handleMessage(sockets[drawerIndex], JSON.stringify({ type: "drawStroke", stroke: { points: [[-1, 0], [1, 1]] } }));
  assert.equal(room.strokes.length, 1);
});

test("goed raden geeft individuele punten en een bonus aan de tekenaar", async () => {
  const { room, sockets, storage } = await startDrawFixture();
  const g = room.data.game;
  const guesser = g.participants.find(id => id !== g.drawerId);
  const guesserSocket = sockets[guesser === "p1" ? 0 : 1];
  await room.handleMessage(guesserSocket, JSON.stringify({ type: "drawGuess", word: g.secretWord.toUpperCase() }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.players[guesser].score, 1000);
  assert.equal(room.data.players[g.drawerId].score, 300); // ronde-at: 120 per rader + 180 snelheidsbonus
  assert.equal(room.data.game.results[guesser], 1000);
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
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
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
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
  assert.ok(scripts.length >= 1, "inline browserscripts gevonden (boot + hoofd)");
  for (const [, code] of scripts) assert.doesNotThrow(() => new Script(code));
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


test.skip("Schat het! verbergt het juiste antwoord en de schattingen van andere spelers [slapend spel: allowlist CL]", async () => {
  const { room } = await startEstimateFixture();
  const g = room.data.game;
  assert.equal(g.id, "estimate");
  assert.ok(g.question.prompt);
  assert.ok(g.question.unit);
  assert.equal(room.stateMessage("p1").game.answer, undefined);
  assert.equal(room.stateMessage("p1").game.explanation, undefined);
  assert.deepEqual(room.stateMessage("p2").game.guesses, {});
  assert.ok(g.answer > 0);
});

test.skip("Schat het! kent punten toe op basis van de afwijking [slapend spel: allowlist CL]", async () => {
  const { room, sockets, storage } = await startEstimateFixture();
  const answer = room.data.game.answer;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "estimateAnswer", value: answer }));
  assert.equal(room.data.game.revealed, false);
  assert.equal(room.stateMessage("p2").game.guesses.p1, undefined);
  await room.handleMessage(sockets[1], JSON.stringify({ type: "estimateAnswer", value: answer / 2 }));
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.game.results.p1.points, 1000);
  assert.equal(room.data.game.results.p2.points, 500);
  assert.equal(room.data.players.p1.score, 1000);
  assert.equal(room.data.players.p2.score, 500);
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
  assert.equal(room.stateMessage("p1").game.answer, answer);
});

test.skip("Schat het! weigert ongeldige en dubbele schattingen [slapend spel: allowlist CL]", async () => {
  const { room, sockets } = await startEstimateFixture();
  await room.handleMessage(sockets[0], JSON.stringify({ type: "estimateAnswer", value: -1 }));
  assert.equal(room.data.game.guesses.p1, undefined);
  await room.handleMessage(sockets[0], JSON.stringify({ type: "estimateAnswer", value: 12 }));
  await room.handleMessage(sockets[0], JSON.stringify({ type: "estimateAnswer", value: 999 }));
  assert.equal(room.data.game.guesses.p1, 12);
  assert.equal(room.data.game.revealed, false);
});

test.skip("Schat het! verdeelt in teammodus het gemiddelde als persoonlijke punten [slapend spel: allowlist CL]", async () => {
  const { room, sockets } = await startEstimateFixture({ mode: "teams", teams: { p1: "A", p2: "A" } });
  const answer = room.data.game.answer;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "estimateAnswer", value: answer }));
  await room.handleMessage(sockets[1], JSON.stringify({ type: "estimateAnswer", value: answer / 2 }));
  assert.equal(room.data.players.p1.score, 750);
  assert.equal(room.data.players.p2.score, 750);
  assert.equal(room.data.game.results.p1.teamAverage, true);
});

test.skip("Schat het! timer onthult het antwoord als iemand niet instuurt [slapend spel: allowlist CL]", async () => {
  const { room, sockets, storage } = await startEstimateFixture();
  const answer = room.data.game.answer;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "estimateAnswer", value: answer }));
  room.data.game.endsAt = Date.now() - 1;
  await room.alarm();
  assert.equal(room.data.game.revealed, true);
  assert.equal(room.data.game.results.p1.points, 1000);
  assert.equal(room.data.game.results.p2.points, 0);
  assert.equal(storage.alarm, room.data.game.autoNextAt, "auto-doorgaan-alarm na onthulling");
});


test("Wereldraadsel heeft een grote locatiebank zonder dubbele namen", async () => {
  const source = await readFile(new URL("../src/index.js", import.meta.url), "utf8");
  const block = source.match(/const GEO_LOCATIONS=\[([\s\S]*?)\n\];/);
  assert.ok(block, "locatiebank gevonden");
  const names = [...block[1].matchAll(/\{name:"([^"]+)"/g)].map(x => x[1]);
  assert.ok(names.length >= 50, "minimaal vijftig locaties");
  assert.equal(new Set(names).size, names.length, "alle locatienamen zijn uniek");
});

test("Schat het! heeft een gevarieerde, gecontroleerde vragenbank", async () => {
  const source = await readFile(new URL("../src/index.js", import.meta.url), "utf8");
  // Nieuw gedrag: 26 handgeschreven ESTIMATE_ITEMS als basis, aangevuld
  // met de gegenereerde bank uit vragen.json (ESTIMATE_QUESTIONS = basis + aanvulling).
  const block = source.match(/const ESTIMATE_ITEMS=\[([\s\S]*?)\n\];/);
  assert.ok(block, "schattingsvragen gevonden");
  const prompts = [...block[1].matchAll(/\["([^"]+)",/g)].map(x => x[1]);
  assert.equal(prompts.length, 26, "26 basis-schattingsvragen");
  assert.equal(new Set(prompts).size, prompts.length, "geen dubbele vragen");
  const bank = JSON.parse(await readFile(new URL("../src/vragen.json", import.meta.url), "utf8"));
  assert.ok(bank.estimate.length >= 1000, "gegenereerde aanvulling geladen");
  const bankPrompts = bank.estimate.map(x => x.prompt);
  assert.equal(new Set(bankPrompts).size, bankPrompts.length, "geen dubbele vragen in de aanvulling");
});


test("Teken & Raad heeft een grote woordenbank en herhaalt geen woord binnen een wedstrijd", async () => {
  const source = await readFile(new URL("../src/index.js", import.meta.url), "utf8");
  const block = source.match(/const DRAW_WORDS=\[([\s\S]*?)\n\];/);
  assert.ok(block, "woordenbank gevonden");
  const words = [...block[1].matchAll(/word:"([^"]+)"/g)].map(x => x[1]);
  assert.ok(words.length >= 80, "minimaal tachtig tekenwoorden");
  assert.equal(new Set(words).size, words.length, "alle woorden zijn uniek");
  const { room, sockets } = await startDrawFixture();
  const used = [room.data.game.secretWord];
  for (let i = 1; i < 5; i++) {
    await room.handleMessage(sockets[0], JSON.stringify({ type: "drawReveal" }));
    await room.handleMessage(sockets[0], JSON.stringify({ type: "nextDraw" }));
    used.push(room.data.game.secretWord);
  }
  assert.equal(new Set(used).size, 5, "geen herhaling binnen vijf rondes");
});


test("Teken & Raad geeft de tekenbonus in teammodus alleen aan de tekenaar zelf", async () => {
  const { room, sockets } = await startDrawFixture({ mode: "teams", participants: ["p1", "p2", "p3"], teams: { p1: "A", p2: "A", p3: "B" } });
  const g = room.data.game;
  assert.equal(g.drawerId, "p1");
  await room.handleMessage(sockets[2], JSON.stringify({ type: "drawGuess", word: g.secretWord }));
  assert.equal(room.data.players.p3.score, 1000);
  assert.equal(room.data.players.p1.score, 300); // ronde-at: 120 + 180 snelheidsbonus, alleen tekenaar
  assert.equal(room.data.players.p2.score, 0);
});

test.skip("Wikidata-vragenbank vult Hoger of Lager aan en kiest zonder herhaling [slapend spel: allowlist CL]", async () => {
  const { room, sockets } = await fixture();
  room.data.game = null; // nieuw gedrag: geen nieuw spel tijdens een lopend spel
  room.data.gameStarted = false;
  await room.handleMessage(sockets[0], JSON.stringify({ type: "startGame", gameId: "higher" }));
  // Nieuw gedrag: deck van 20 nog-niet-gespeelde vergelijkingen uit de
  // (met vragen.json aangevulde) pool; gespeelde vragen in data.played.higher.
  const deck = room.data.game.deck;
  assert.equal(deck.length, 20, "deck van twintig vergelijkingen");
  assert.equal(new Set(deck).size, deck.length, "een spelrondevolgorde bevat geen dubbele vraagindex");
  assert.ok(room.data.played?.higher?.length, "gespeelde vraag bijgehouden");
  assert.ok(room.data.game.question.a.label);
});
