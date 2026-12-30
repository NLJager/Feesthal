// Zaterdagavond: vijf nieuwe spellen, avondmodus, pauze, profiel, capaciteit.
import test from "node:test";
import assert from "node:assert/strict";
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
  states() { return this.sent.filter(x => x.type === "state"); }
  errors() { return this.sent.filter(x => x.type === "error").map(x => x.message); }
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
  const score = id => room.data.players[id].score || 0;
  return { room, ctx, s, send, join, score };
}

test.skip("Blufquiz: bluf schrijven, stemmen, punten voor echt antwoord en gevangen stemmen [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "bluf" });
  const g = k.room.data.game;
  assert.equal(g.id, "bluf"); assert.equal(g.fase, "schrijf");
  // Echt antwoord lekt niet in de status
  const staat = k.s[1].states().at(-1);
  assert.ok(!JSON.stringify(staat.game).includes(k.room.zat.answer), "antwoord verborgen");
  await k.send(k.s[0], { type: "zTekst", value: "zeven" });
  await k.send(k.s[0], { type: "zTekst", value: "tweede poging" }); // dubbel telt niet
  assert.equal(k.room.zat.fakes.p1, "zeven");
  await k.send(k.s[1], { type: "zTekst", value: "twaalf" });
  assert.equal(k.room.data.game.fase, "schrijf", "wacht op derde speler");
  await k.send(k.s[2], { type: "zTekst", value: "een half" });
  assert.equal(k.room.data.game.fase, "stem");
  const opties = k.room.zat.options;
  const echt = opties.findIndex(o => o.author === null && !o.afleider);
  const blufP1 = opties.findIndex(o => o.author === "p1");
  assert.ok(echt >= 0 && blufP1 >= 0);
  // Op eigen bluf stemmen wordt geweigerd
  await k.send(k.s[0], { type: "zStem", value: blufP1 });
  assert.equal(k.room.zat.votes.p1, undefined);
  await k.send(k.s[0], { type: "zStem", value: echt });      // p1 vindt echt: +1000
  await k.send(k.s[1], { type: "zStem", value: blufP1 });    // p2 trapt in p1: p1 +500
  assert.equal(k.room.data.game.revealed, false);
  await k.send(k.s[2], { type: "zStem", value: echt });      // p3 vindt echt: +1000
  assert.equal(k.room.data.game.revealed, true);
  assert.equal(k.score("p1"), 1500);
  assert.equal(k.score("p2"), 0);
  assert.equal(k.score("p3"), 1000);
  assert.equal(k.room.data.game.answer, k.room.zat.answer);
  // Volgende ronde + alleen host mag door
  await k.send(k.s[1], { type: "zNext" });
  assert.equal(k.room.data.game.round, 0);
  await k.send(k.s[0], { type: "zNext" });
  assert.equal(k.room.data.game.round, 1);
  assert.equal(k.room.data.game.fase, "schrijf");
});

test.skip("Blufquiz: wie het echte antwoord schrijft scoort en stemt niet mee [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "bluf" });
  await k.send(k.s[0], { type: "zTekst", value: k.room.zat.answer.toUpperCase() });
  await k.send(k.s[1], { type: "zTekst", value: "iets verzonnens" });
  assert.equal(k.room.data.game.fase, "stem");
  assert.equal(k.room.data.game.guesses.p1, true, "weet het al, stemt niet");
  const echt = k.room.zat.options.findIndex(o => o.author === null && !o.afleider);
  await k.send(k.s[1], { type: "zStem", value: echt });
  assert.equal(k.room.data.game.revealed, true);
  assert.equal(k.score("p1"), 1000);
  assert.equal(k.score("p2"), 1000);
});

test.skip("Blufquiz: timer zet de fase door en onthult daarna [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "bluf" });
  await k.send(k.s[0], { type: "zTekst", value: "blufje" });
  k.room.data.game.endsAt = Date.now() - 1;
  await k.room.alarm();
  assert.equal(k.room.data.game.fase, "stem", "alarm gaat naar stemfase");
  k.room.data.game.endsAt = Date.now() - 1;
  await k.room.alarm();
  assert.equal(k.room.data.game.revealed, true);
});

test.skip("Meest waarschijnlijke: meeste stemmen winnen, winnaar krijgt eer-punten [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "waarschijnlijk" });
  await k.send(k.s[0], { type: "zKies", value: "p2" });
  await k.send(k.s[1], { type: "zKies", value: "p2" });
  await k.send(k.s[2], { type: "zKies", value: "p1" });
  assert.equal(k.room.data.game.revealed, true);
  assert.deepEqual(k.room.data.game.winnaars, ["Speler2"]);
  assert.equal(k.score("p1"), 600);
  assert.equal(k.score("p2"), 600 + 300);
  assert.equal(k.score("p3"), 0);
});

test.skip("Golflengte: hint, slider, afstandspunten en zenderbonus; doel geheim voor raders [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "golf" });
  let g = k.room.data.game;
  assert.equal(g.fase, "hint");
  const zender = g.zenderId;
  const doel = k.room.zat.target;
  // Rader ziet het doel niet, zender wel
  const raderIdx = ["p1", "p2", "p3"].findIndex(id => id !== zender);
  assert.equal(k.s[raderIdx].states().at(-1).game.doel, undefined);
  const zenderIdx = ["p1", "p2", "p3"].indexOf(zender);
  assert.equal(k.s[zenderIdx].states().at(-1).game.doel, doel);
  // Alleen de zender geeft de hint
  await k.send(k.s[raderIdx], { type: "zHint", value: "nep" });
  assert.equal(k.room.data.game.fase, "hint");
  await k.send(k.s[zenderIdx], { type: "zHint", value: "een hint" });
  g = k.room.data.game;
  assert.equal(g.fase, "raad"); assert.equal(g.hint, "een hint");
  const raders = ["p1", "p2", "p3"].filter(id => id !== zender);
  await k.send(k.s[["p1", "p2", "p3"].indexOf(raders[0])], { type: "zSlider", value: doel });
  assert.equal(k.room.data.game.revealed, false);
  await k.send(k.s[["p1", "p2", "p3"].indexOf(raders[1])], { type: "zSlider", value: doel >= 50 ? doel - 50 : doel + 50 });
  // Ruim gemist = steal-kans: links/rechts van de eigen slider.
  assert.equal(k.room.data.game.fase, "steal");
  assert.deepEqual(k.room.data.game.stealVoor, [raders[1]]);
  await k.send(k.s[["p1", "p2", "p3"].indexOf(raders[1])], { type: "zSteal", value: doel >= 50 ? "links" : "rechts" }); // bewust mis
  assert.equal(k.room.data.game.revealed, true);
  assert.equal(k.score(raders[0]), 1000, "exact erop");
  assert.equal(k.score(raders[1]), 0, "50 ernaast = 0");
  assert.equal(k.score(zender), 250, "gemiddelde 500, helft voor zender");
  assert.equal(k.room.data.game.doel, doel);
});

test.skip("Golflengte: zender wisselt per ronde en timer zonder hint gaat door [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "golf" });
  const eerste = k.room.data.game.zenderId;
  k.room.data.game.endsAt = Date.now() - 1;
  await k.room.alarm();
  assert.equal(k.room.data.game.fase, "raad");
  assert.match(k.room.data.game.hint, /geen hint/);
  await k.send(k.s[0], { type: "zReveal" });
  assert.equal(k.room.data.game.revealed, true);
  await k.send(k.s[0], { type: "zNext" });
  assert.notEqual(k.room.data.game.zenderId, eerste);
});

test.skip("Zeg hetzelfde: match scoort, uniek woord niet, hoofdletters tellen niet [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  await k.send(k.s[0], { type: "zTekst", value: "Rood" });
  await k.send(k.s[1], { type: "zTekst", value: "rood" });
  await k.send(k.s[2], { type: "zTekst", value: "blauw" });
  assert.equal(k.room.data.game.revealed, true);
  assert.equal(k.score("p1"), 600);
  assert.equal(k.score("p2"), 600);
  assert.equal(k.score("p3"), 0);
});

test.skip("Emoji-raadsel: snel goed scoort, fout niet, antwoord verborgen tot onthulling [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  const g = k.room.data.game;
  const goed = g.options.indexOf(k.room.zat.answer);
  const fout = g.options.findIndex((_, i) => i !== goed);
  await k.send(k.s[0], { type: "zKies", value: goed });
  await k.send(k.s[1], { type: "zKies", value: fout });
  assert.equal(k.room.data.game.revealed, true);
  assert.ok(k.score("p1") >= 900, "snel goed = bijna 1000, was " + k.score("p1"));
  assert.equal(k.score("p2"), 0);
});

test.skip("nieuwe spellen: alleen host start, halverwege aansluiten doet volgende ronde mee [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[1], { type: "startGame", gameId: "zeg" });
  assert.equal(k.room.data.game, null, "niet-host start niets");
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  const s3 = await k.join("p3", "Laatkomer");
  await k.send(s3, { type: "zTekst", value: "rood" });
  assert.equal(k.room.zat.words.p3, undefined, "kijkt deze ronde mee");
  await k.send(k.s[0], { type: "zTekst", value: "rood" });
  await k.send(k.s[1], { type: "zTekst", value: "rood" });
  assert.equal(k.room.data.game.revealed, true, "laatkomer blokkeert de ronde niet");
  await k.send(k.s[0], { type: "zNext" });
  assert.ok(k.room.data.game.participants.includes("p3"), "volgende ronde doet hij mee");
});

test.skip("nieuwe spellen spelen helemaal uit tot het podium en stemmen kan erop [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "emoji" });
  for (let ronde = 0; ronde < 8; ronde++) {
    const g = k.room.data.game;
    assert.equal(g.id, "emoji");
    const goed = g.options.indexOf(k.room.zat.answer);
    await k.send(k.s[0], { type: "zKies", value: goed });
    await k.send(k.s[1], { type: "zKies", value: goed });
    assert.equal(k.room.data.game.revealed, true);
    await k.send(k.s[0], { type: "zNext" });
  }
  assert.equal(k.room.data.game.id, "podium");
  // Stemmen op een nieuw spel vanaf het podium
  await k.send(k.s[0], { type: "vote", gameId: "draw" });
  await k.send(k.s[1], { type: "vote", gameId: "draw" });
  assert.equal(k.room.data.game.id, "draw", "winnende stem start het aangegeven spel");
});

test("avondmodus: reeks, tussenstand, finale met titels, doel hersteld", async () => {
  const k = await maakKamer(2);
  k.room.data.settings.global.goal = 5000;
  await k.send(k.s[1], { type: "avondStart", aantal: 3 });
  assert.equal(k.room.data.avond, undefined, "alleen host start de avond");
  await k.send(k.s[0], { type: "avondStart", aantal: 3 });
  const av = k.room.data.avond;
  assert.equal(av.active, true);
  assert.equal(av.queue.length, 3);
  assert.equal(k.room.data.settings.global.goal, 100000, "doel tijdelijk uit");
  assert.ok(k.room.data.game && k.room.data.game.id === av.queue[0]);
  // Stemmen en handmatig starten zijn tijdens de avond geblokkeerd
  for (let spel = 0; spel < 3; spel++) {
    // Spel beëindigen -> tussenstand/finale-podium
    await k.send(k.s[0], { type: "endGame" });
    const g = k.room.data.game;
    assert.equal(g.id, "podium", `podium na spel ${spel + 1}`);
    assert.equal(g.avond.index, spel);
    assert.equal(g.avond.finale, spel === 2);
    if (spel < 2) {
      assert.ok(g.avond.volgende, "volgende spel bekend");
      await k.send(k.s[1], { type: "avondNext" });
      assert.equal(k.room.data.game.id, "podium", "alleen host gaat door");
      await k.send(k.s[0], { type: "avondNext" });
      assert.equal(k.room.data.game.id, k.room.data.avond.queue[spel + 1]);
    }
  }
  assert.ok(k.room.data.game.titels.length >= 1, "finale heeft titels");
  assert.match(k.room.data.game.titels[0].titel, /Kampioen/);
  await k.send(k.s[0], { type: "avondNext" });
  assert.equal(k.room.data.avond, null);
  assert.equal(k.room.data.game, null);
  assert.equal(k.room.data.settings.global.goal, 5000, "doel hersteld");
});

test("avondmodus stoppen halverwege zet alles terug naar de lobby", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "avondStart", aantal: 5 });
  assert.equal(k.room.data.avond.queue.length, 5);
  await k.send(k.s[0], { type: "avondStop" });
  assert.equal(k.room.data.avond, null);
  assert.equal(k.room.data.game, null);
});

test.skip("pauze: klok staat stil, acties geblokkeerd, hervatten schuift de tijd op [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  const eindeVoor = k.room.data.game.endsAt;
  await k.send(k.s[1], { type: "pauze" });
  assert.equal(k.room.data.game.pausedAt, undefined, "alleen host pauzeert");
  await k.send(k.s[0], { type: "pauze" });
  assert.ok(k.room.data.game.pausedAt);
  assert.equal(k.ctx.storage.alarm, null, "alarm uit tijdens pauze");
  await k.send(k.s[0], { type: "zTekst", value: "rood" });
  assert.equal(k.room.zat.words.p1, undefined, "actie tijdens pauze geblokkeerd");
  assert.ok(k.s[0].errors().some(m => /pauze/i.test(m)));
  // Alarm tijdens pauze onthult niets
  await k.room.alarm();
  assert.equal(k.room.data.game.revealed, false);
  k.room.data.game.pausedAt -= 10000; // 10 seconden pauze simuleren
  await k.send(k.s[0], { type: "hervat" });
  assert.equal(k.room.data.game.pausedAt, undefined);
  assert.ok(k.room.data.game.endsAt >= eindeVoor + 9000, "eindtijd opgeschoven");
  await k.send(k.s[0], { type: "zTekst", value: "rood" });
  assert.equal(k.room.zat.words.p1, "rood", "na hervatten weer spelen");
});

test("profiel wijzigen tijdens de avond (naam, karakter, kleur)", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[1], { type: "profiel", name: "Nieuwe Naam", avatar: "pirate", color: "#ff7a00" });
  const p = k.room.data.players.p2;
  assert.equal(p.name, "Nieuwe Naam");
  assert.equal(p.avatar, "pirate");
  assert.equal(p.color, "#ff7a00");
  await k.send(k.s[1], { type: "profiel", name: "", avatar: "ONGELDIG!", color: "rood" });
  assert.equal(k.room.data.players.p2.name, "Nieuwe Naam", "ongeldige waarden genegeerd");
});

test("kamer kan 12 spelers aan, de 13e wordt publiek (ronde D)", async () => {
  const k = await maakKamer(12);
  assert.equal(k.room.connectedIds().length, 12, "12 spelers aan tafel");
  const check = await k.room.fetch(new Request("https://room/check?id=p13"));
  assert.equal(check.status, 200);
  assert.equal((await check.json()).publiek, true, "check meldt publiek");
  const res = await k.room.fetch(new Request("https://room/ws?id=p13&name=Teveel&avatar=captain&color=%23111111"));
  assert.equal(res.status, 101, "13e komt binnen als publiek");
  assert.equal(k.room.data.players.p13.publiek, true);
  assert.equal(k.room.connectedIds().length, 12, "tafel blijft 12 spelers");
});

test.skip("instellingen bestaan voor de nieuwe spellen (timer + teams) [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  for (const id of ["bluf", "waarschijnlijk", "golf", "zeg", "emoji"]) {
    assert.ok(k.room.data.settings.games[id], `instellingen voor ${id}`);
  }
  await k.send(k.s[0], { type: "gameSettings", gameId: "bluf", config: { timer: 60, mode: "teams", teams: { p1: "A", p2: "B" } } });
  assert.equal(k.room.data.settings.games.bluf.timer, 60);
  await k.send(k.s[0], { type: "startGame", gameId: "bluf" });
  assert.ok(k.room.data.game.endsAt - k.room.data.game.startedAt >= 59000, "timer uit instellingen");
});

test("worker serveert /zaterdag.js met __name-helper", async () => {
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/zaterdag.js?v=20261230cm"));
  const js = await (await worker.fetch(new Request("https://x/zaterdag.js"), env)).text();
  assert.ok(js.startsWith("var __name="));
  assert.match(js, /Blufquiz/);
});
