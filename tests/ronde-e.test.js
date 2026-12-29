// Ronde E: Duel aan tafel (2 duelisten schrijven, jury stemt
// anoniem, geest-stemmen half) + bugfixes: golf-steal-scherm,
// dubbele punten bij aangepast rondenaantal, Wereldraadsel-hint
// meteen door, briefing overslaan door de host.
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
  const r = await room.fetch(new Request("https://room/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostId: "p1", code: "TEST" }),
  }));
  assert.equal(r.status, 201);
  const join = async (id, name, extra = "") => {
    const res = await room.fetch(new Request(
      `https://room/ws?id=${id}&name=${encodeURIComponent(name)}&avatar=captain&color=%23111111${extra}`));
    assert.equal(res.status, 101, `join ${id}`);
    return sockets.at(-1);
  };
  const s = {};
  for (let i = 1; i <= aantal; i++) s["p" + i] = await join("p" + i, "Speler" + i);
  room.data.settings.global.goal = 100000;
  room.data.settings.global.finishRule = "game";
  await room.save();
  const send = (sock, obj) => room.webSocketMessage(sock, JSON.stringify(obj));
  return { room, s, send, join };
}
const env = { ROOMS: { idFromName: () => "GLOBAL",
  get: () => ({ fetch: async () => new Response("{}") }) } };
const haal = async pad => (await worker.fetch(new Request("https://x" + pad), env)).text();

// Eén duelronde uitspelen: duelisten schrijven, jury stemt op
// het antwoord van winnaarPid (of verdeeld bij gelijkspel).
async function speelDuel(k, winnaarPid = null) {
  const g = k.room.data.game;
  assert.equal(g.id, "duel");
  assert.equal(g.fase, "schrijf");
  const [a, b] = g.duelisten;
  await k.send(k.s[a], { type: "duelAntwoord", value: "antwoord van " + a });
  await k.send(k.s[b], { type: "duelAntwoord", value: "antwoord van " + b });
  assert.equal(k.room.data.game.fase, "stem", "beide binnen = stemmen");
  const jury = g.participants.filter(pid => !g.duelisten.includes(pid));
  const idxVan = pid => k.room.duel.volgorde.indexOf(pid);
  for (let i = 0; i < jury.length; i++) {
    const doel = winnaarPid || (i % 2 === 0 ? a : b);
    await k.send(k.s[jury[i]], { type: "duelStem", value: idxVan(doel) });
  }
  assert.equal(k.room.data.game.revealed, true, "jury klaar = onthulling");
  return { a, b, jury };
}

test.skip("duel: min 3 spelers, alleen host start, antwoorden geheim tijdens schrijven [slapend spel: allowlist CL]", async () => {
  const klein = await maakKamer(2);
  await klein.send(klein.s.p1, { type: "startGame", gameId: "duel" });
  assert.equal(klein.room.data.game, null, "2 spelers is te weinig (jury ontbreekt)");
  assert.match(klein.s.p1.sent.find(m => m.type === "error").message, /minimaal 3 spelers/);

  const k = await maakKamer(5);
  await k.send(k.s.p2, { type: "startGame", gameId: "duel" });
  assert.equal(k.room.data.game, null, "alleen host start");
  await k.send(k.s.p1, { type: "startGame", gameId: "duel" });
  const g = k.room.data.game;
  assert.equal(g.id, "duel");
  assert.equal(g.duelisten.length, 2);
  assert.equal(g.total, 6, "standaard 6 duels");
  assert.ok(k.room.data.settings.games.duel, "instellingen bestaan");
  const [a, b] = g.duelisten;
  await k.send(k.s[a], { type: "duelAntwoord", value: "geheim antwoord" });
  for (const pid of ["p1", "p2", "p3", "p4", "p5", "__tv__x"]) {
    if (pid === a) continue;
    const staat = JSON.stringify(k.room.stateMessage(pid).game);
    assert.ok(!staat.includes("geheim antwoord"), `antwoord lekt niet naar ${pid}`);
  }
  // Jury kan niet schrijven, duelist kan niet stemmen op eigen duel
  const juryPid = g.participants.find(pid => !g.duelisten.includes(pid));
  await k.send(k.s[juryPid], { type: "duelAntwoord", value: "jury schrijft mee" });
  assert.equal(k.room.duel.antwoorden[juryPid], undefined);
  await k.send(k.s[b], { type: "duelAntwoord", value: "tweede antwoord" });
  assert.equal(k.room.data.game.fase, "stem");
  await k.send(k.s[a], { type: "duelStem", value: 0 });
  assert.equal(k.room.duel.stemmen[a], undefined, "duelist stemt niet mee");
  // Anoniem: stem-state bevat teksten maar geen auteurskoppeling
  const stemStaat = k.room.stateMessage(juryPid).game;
  assert.equal(stemStaat.duel.antwoorden.length, 2);
  assert.ok(!JSON.stringify(stemStaat.duel.antwoorden).includes(a),
    "geen auteur bij anonieme antwoorden");
  assert.equal(stemStaat.uitslag, undefined, "uitslag pas na onthulling");
});

test.skip("duel: scoring winnaar/verliezer/jury, rotatie en podium [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(5);
  k.room.data.settings.games.duel.rounds = 3;
  await k.room.save();
  await k.send(k.s.p1, { type: "startGame", gameId: "duel" });
  const gezien = new Set();
  for (let ronde = 0; ronde < 3; ronde++) {
    const g = k.room.data.game;
    g.duelisten.forEach(pid => gezien.add(pid));
    const winnaar = g.duelisten[0];
    const voor = Object.fromEntries(
      Object.values(k.room.data.players).map(p => [p.id, p.score]));
    const { jury } = await speelDuel(k, winnaar);
    const na = k.room.data.game;
    assert.equal(na.uitslag.winnaar, winnaar);
    // 3 juryleden, allemaal op de winnaar: 600+300 / 200+0 / jury 300
    // Laatste ronde dubbele punten.
    const factor = ronde === 2 ? 2 : 1;
    assert.equal(na.results[winnaar].points, 900, `winnaar ronde ${ronde}`);
    assert.ok(k.room.data.players[winnaar].score - voor[winnaar] >= 900 * factor,
      "comeback-bonus mag erbij");
    const verliezer = na.duelisten.find(pid => pid !== winnaar);
    assert.equal(na.results[verliezer].points, 200);
    for (const pid of jury)
      assert.equal(na.results[pid].points, 300,
        `jury met smaak ronde ${ronde}`);
    assert.equal(na.scoreUitleg[winnaar].totaal,
      k.room.data.players[winnaar].score - voor[winnaar], "score-uitleg klopt");
    await k.send(k.s.p1, { type: "duelNext" });
  }
  assert.equal(k.room.data.game.id, "podium", "na 3 duels podium");
  assert.ok(gezien.size >= 4, `rotatie: ${gezien.size} verschillende duelisten in 3 duels`);
});

test.skip("duel: gelijkspel en geest-stemmen van publiek (half, begrensd) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(4); // 2 duelisten + 2 jury
  const pub = await k.join("pub1", "Publiek", "&publiek=1");
  await k.send(k.s.p1, { type: "startGame", gameId: "duel" });
  const g = k.room.data.game;
  const [a, b] = g.duelisten;
  await k.send(k.s[a], { type: "duelAntwoord", value: "antwoord a" });
  await k.send(k.s[b], { type: "duelAntwoord", value: "antwoord b" });
  const jury = g.participants.filter(pid => !g.duelisten.includes(pid));
  const idxVan = pid => k.room.duel.volgorde.indexOf(pid);
  // Jury verdeeld 1-1, publiek stemt op a: a wint met 1,5 tegen 1
  await k.send(k.s[jury[0]], { type: "duelStem", value: idxVan(a) });
  await k.send(pub, { type: "duelStem", value: idxVan(a) });
  assert.equal(k.room.data.game.revealed, false, "geest-stem onthult niet alleen");
  await k.send(k.s[jury[1]], { type: "duelStem", value: idxVan(b) });
  assert.equal(k.room.data.game.revealed, true);
  assert.equal(k.room.data.game.uitslag.winnaar, a, "geest-stem telt half mee");
  const kantA = k.room.data.game.uitslag.kanten.find(x => x.pid === a);
  assert.equal(kantA.gewicht, 1.5);
  assert.equal(kantA.geest, 1);
  assert.equal(k.room.data.players.pub1.score, 0, "publiek verdient geen punten");

  // Gelijkspel zonder geest: 400+75 per stem, jury 150
  const k2 = await maakKamer(4);
  await k2.send(k2.s.p1, { type: "startGame", gameId: "duel" });
  const { a: a2, b: b2, jury: jury2 } = await speelDuel(k2, null);
  assert.equal(k2.room.data.game.uitslag.winnaar, null, "1-1 is gelijkspel");
  assert.equal(k2.room.data.players[a2].score, 475);
  assert.equal(k2.room.data.players[b2].score, 475);
  for (const pid of jury2) assert.equal(k2.room.data.players[pid].score, 150);
});

test.skip("duel: pauze blokkeert, offline duelist blokkeert niet, album-moment [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(5);
  await k.send(k.s.p1, { type: "startGame", gameId: "duel" });
  const g = k.room.data.game;
  const [a, b] = g.duelisten;
  await k.send(k.s.p1, { type: "pauze" });
  await k.send(k.s[a], { type: "duelAntwoord", value: "tijdens pauze" });
  assert.equal(k.room.duel.antwoorden[a], undefined, "antwoord tijdens pauze geblokkeerd");
  await k.send(k.s.p1, { type: "hervat" });
  await k.send(k.s[a], { type: "duelAntwoord", value: "winnend antwoord" });
  // Tegenstander valt weg: timer/host hoeft niet te wachten op hem
  // zodra de fase door de host wordt doorgezet; jury stemt daarna.
  await k.room.webSocketClose(k.s[b]);
  // Weggevallen duelist blokkeert niet: zodra de ander klaar is
  // gaat het duel vanzelf naar de stemfase.
  assert.equal(k.room.data.game.fase, "stem");
  assert.equal(k.room.data.game.revealed, false);
  assert.match(k.room.duel.antwoorden[b], /geen antwoord/);
  const jury = g.participants.filter(pid => !g.duelisten.includes(pid)
    && k.room.data.players[pid].connected);
  const idxA = k.room.duel.volgorde.indexOf(a);
  for (const pid of jury) await k.send(k.s[pid], { type: "duelStem", value: idxA });
  assert.equal(k.room.data.game.revealed, true);
  assert.equal(k.room.data.game.uitslag.winnaar, a);
  const album = k.room.data.rc?.album || [];
  assert.ok(album.some(m => m.spel === "duel" && m.tekst.includes("winnend antwoord")),
    "duel-moment in het avondalbum");
});

test.skip("duel verwijderd uit podium-stemming (sanity ronde X) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(5);
  k.room.data.settings.games.quiz.rounds = 1;
  await k.room.save();
  await k.send(k.s.p1, { type: "startGame", gameId: "quiz" });
  const goed = String(k.room.extra.answer);
  for (const pid of ["p1", "p2", "p3", "p4", "p5"])
    await k.send(k.s[pid], { type: "xAnswer", value: goed });
  await k.send(k.s.p1, { type: "xNext" });
  assert.equal(k.room.data.game.id, "podium");
  for (const pid of ["p1", "p2", "p3", "p4", "p5"])
    await k.send(k.s[pid], { type: "vote", gameId: "duel" });
  assert.ok(["podium","pano","draw","mrwhite"].includes(k.room.data.game.id), "alleen de 3 spellen starten via stemming");
});

test.skip("bugfix: golf-steal-scherm zit in de client, niet als dode servercode [slapend spel: allowlist CL]", async () => {
  const js = await haal("/zaterdag.js");
  assert.ok(js.includes("data-steal"), "steal-knoppen in client");
  assert.ok(js.includes("Steal-kans"), "steal-scherm in client");
  // Server: steal-fase werkt en scoort
  const k = await maakKamer(4);
  await k.send(k.s.p1, { type: "startGame", gameId: "golf" });
  const g = k.room.data.game;
  await k.send(k.s[g.zenderId], { type: "zHint", value: "hintje" });
  const doel = k.room.zat.target;
  const raders = g.participants.filter(pid => pid !== g.zenderId);
  for (const pid of raders)
    await k.send(k.s[pid], { type: "zSlider", value: doel >= 50 ? doel - 40 : doel + 40 });
  assert.equal(k.room.data.game.fase, "steal", "ruim ernaast = steal-fase");
  for (const pid of k.room.data.game.stealVoor)
    await k.send(k.s[pid], { type: "zSteal", value: doel >= 50 ? "rechts" : "links" });
  assert.equal(k.room.data.game.revealed, true);
  for (const pid of raders)
    assert.equal(k.room.data.game.results[pid].steal.goed, true, "steal goed geraden");
});

test.skip("bugfix: dubbele punten alleen in de echte laatste ronde [slapend spel: allowlist CL]", async () => {
  // Korter dan standaard: geo met 2 rondes, ronde 2 is dubbel
  const k = await maakKamer(3);
  k.room.data.settings.games.geo.rounds = 2;
  await k.room.save();
  await k.send(k.s.p1, { type: "startGame", gameId: "geo" });
  for (let r = 0; r < 2; r++) {
    const g = k.room.data.game;
    const voor = k.room.data.players.p1.score;
    await k.send(k.s.p1, { type: "geoAnswer", answer: g.location.name });
    const fout = g.question.options.find(o => o !== g.location.name);
    await k.send(k.s.p2, { type: "geoAnswer", answer: fout });
    await k.send(k.s.p3, { type: "geoAnswer", answer: fout });
    if (!k.room.data.game.revealed) await k.send(k.s.p1, { type: "geoReveal" });
    assert.equal(k.room.data.players.p1.score - voor, r === 0 ? 1000 : 2000,
      `geo ronde ${r + 1} ${r === 0 ? "enkel" : "dubbel"}`);
    await k.send(k.s.p1, { type: "nextGeo" });
  }
  assert.equal(k.room.data.game.id, "podium");
  // Langer dan standaard: estimate met 10 rondes, alleen ronde 10 dubbel
  const k2 = await maakKamer(3);
  k2.room.data.settings.games.estimate.rounds = 10;
  await k2.room.save();
  await k2.send(k2.s.p1, { type: "startGame", gameId: "estimate" });
  for (let r = 0; r < 10; r++) {
    const g = k2.room.data.game;
    const voor = k2.room.data.players.p1.score;
    for (const pid of ["p1", "p2", "p3"])
      await k2.send(k2.s[pid], { type: "estimateAnswer", value: String(g.answer) });
    assert.equal(k2.room.data.players.p1.score - voor, r === 9 ? 2000 : 1000,
      `estimate ronde ${r + 1}`);
    await k2.send(k2.s.p1, { type: "nextEstimate" });
  }
});

test.skip("bugfix: Wereldraadsel-hint gaat meteen door als iedereen hem gebruikte [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s.p1, { type: "startGame", gameId: "geo" });
  const g = k.room.data.game;
  const fout = g.question.options.find(o => o !== g.location.name);
  await k.send(k.s.p1, { type: "geoAnswer", answer: fout });
  assert.equal(g.clueStage, 0, "nog niet iedereen: hint blijft");
  await k.send(k.s.p2, { type: "geoAnswer", answer: fout });
  await k.send(k.s.p3, { type: "geoAnswer", answer: g.location.name });
  assert.equal(g.clueStage, 1, "iedereen gebruikt: meteen volgende hint");
  assert.equal(g.revealed, false);
  // Foute spelers mogen bij de nieuwe hint opnieuw proberen
  await k.send(k.s.p1, { type: "geoAnswer", answer: g.location.name });
  assert.equal(g.rawPoints.p1, 700, "goed bij hint 2 = 700");
  await k.send(k.s.p2, { type: "geoAnswer", answer: g.location.name });
  assert.equal(g.revealed, true, "iedereen goed = onthulling");
});

test.skip("bugfix: host kan de briefing van Hoger of Lager overslaan [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(4);
  await k.send(k.s.p1, { type: "startGame", gameId: "higher" });
  assert.equal(k.room.data.game.phase, "briefing");
  await k.send(k.s.p2, { type: "skipRound" });
  assert.equal(k.room.data.game.phase, "briefing", "niet-host kan niet skippen");
  await k.send(k.s.p1, { type: "skipRound" });
  assert.equal(k.room.data.game.phase, "playing", "host start zonder alle klaar-tikken");
  assert.equal(k.room.data.game.participants.length, 4);
});

test("ronde-e client geserveerd, geldige syntax, versie y", async () => {
  const js = await haal("/ronde-e.js");
  assert.ok(js.startsWith("var __name="), "__name-helper aanwezig");
  assert.doesNotThrow(() => new Script(js), "syntactisch geldig");
  assert.ok(js.includes("Duel aan tafel"));
  const pagina = await haal("/");
  assert.match(pagina, /\/ronde-e\.js\?v=20261229cl/);
  assert.ok(!pagina.includes("20261228x"), "geen oude versie meer");
});

test("punt-eenheid: één kiezer, bitterbal/oliebol/frikandel/euro, host stelt in", async () => {
  const k = await maakKamer(3);
  // Alleen de partyleader stelt de eenheid in voor de kamer
  await k.send(k.s.p2, { type: "currency", value: "bitter" });
  assert.notEqual(k.room.data.currency, "bitter", "niet-host kan het niet wijzigen");
  for (const eenheid of ["bitter", "oliebol", "frikandel", "kroket", "biertje",
                         "EUR", "stroop", "pinda", "munten", "XP", "punten"]) {
    await k.send(k.s.p1, { type: "currency", value: eenheid });
    assert.equal(k.room.data.currency, eenheid, eenheid + " onthouden");
    assert.equal(k.room.stateMessage("p2").currency, eenheid,
      eenheid + " gaat mee naar alle spelers");
  }
  await k.send(k.s.p1, { type: "currency", value: "goudstaven" });
  assert.equal(k.room.data.currency, "punten", "onbekende eenheid geweigerd");
  // Oude kamer met alleen pointUnit neemt die over
  const oud = await maakKamer(3);
  oud.room.data.settings.global.pointUnit = "sterren";
  assert.equal(oud.room.stateMessage("p1").currency, "sterren", "legacy-migratie");
  // Precies één kiezer in de pagina/client, dode duplicaat weg
  const pagina = await haal("/");
  assert.ok(!pagina.includes('id="pointUnit"'), "dode pointUnit-select verwijderd");
  assert.ok(!pagina.includes('id="visualTheme"'), "dode thema-select verwijderd");
  const feest = await haal("/feest.js");
  assert.equal((feest.match(/id="curSel"/g) || []).length, 1, "één punt-eenheid-kiezer");
  for (const stuk of ["Bitterballen", "Oliebollen", "Frikandellen", "Kroketten",
                      "Biertjes", "Euro", "Stroopwafels", "bitterbal 🟤",
                      "oliebollen 🎆", "frikandellen 🌭"])
    assert.ok(feest.includes(stuk), stuk + " in de kiezer");
});
