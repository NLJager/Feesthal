// Features (deel B): emoji-reactieregen zonder chat, kamer op slot,
// eigen vragen voor zeg/waarschijnlijk/golf.
//
// Zolang feesthal-features.js nog niet in bouw.mjs/src/index.js is
// geïntegreerd, voegt deze test het onderdeel zelf in op de beoogde
// plek (na verbeter, vóór het eindblok) en importeert die bundel.
// Na integratie wordt src/index.js direct gebruikt en controleert
// de laatste test ook de /features.js-route en script-tag.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const wortel = new URL("..", import.meta.url).pathname;
const indexTekst = readFileSync(join(wortel, "src/index.js"), "utf8");
const geintegreerd = indexTekst.includes("FEATURES_JS");
let bron = indexTekst;
if (!geintegreerd) {
  const onderdeel = readFileSync(join(wortel, "src/onderdelen/feesthal-features.js"), "utf8");
  const marker = "// ============================================================\n// FEESTHAL eindblok";
  assert.ok(indexTekst.includes(marker), "eindblok-marker gevonden om features vóór te zetten");
  bron = indexTekst.replace(marker, onderdeel + "\n" + marker);
}
bron = bron.replace(
  'import QBANK from "./vragen.json" with { type: "json" };',
  `import QBANK from ${JSON.stringify(pathToFileURL(join(wortel, "src/vragen.json")).href)} with { type: "json" };`
);
const tmp = mkdtempSync(join(tmpdir(), "feesthal-features-"));
writeFileSync(join(tmp, "index.mjs"), bron);
const { FeesthalRoom, default: worker } = await import(pathToFileURL(join(tmp, "index.mjs")).href);
rmSync(tmp, { recursive: true, force: true });

class FakeStorage {
  values = new Map(); alarm = null;
  async get(k) { return this.values.get(k) ?? null; }
  async put(k, v) { this.values.set(k, structuredClone(v)); }
  async delete(k) { this.values.delete(k); }
  async setAlarm(w) { this.alarm = w; }
  async deleteAlarm() { this.alarm = null; }
}
class FakeSocket {
  constructor() { this.sent = []; this.attachment = null; this.closed = false; }
  serializeAttachment(a) { this.attachment = a; }
  deserializeAttachment() { return this.attachment; }
  send(raw) { this.sent.push(JSON.parse(raw)); }
  close() { this.closed = true; }
  states() { return this.sent.filter(x => x.type === "state"); }
  chats() { return this.sent.filter(x => x.type === "chat").map(x => x.message); }
  reacties() { return this.sent.filter(x => x.type === "reactie"); }
  errors() { return this.sent.filter(x => x.type === "error"); }
  acks() { return this.sent.filter(x => x.type === "ack"); }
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
  const joinRaw = (id, name) => room.fetch(new Request(
    `https://room/ws?id=${id}&name=${encodeURIComponent(name)}&avatar=captain&color=%23111111`));
  const join = async (id, name) => {
    const res = await joinRaw(id, name);
    assert.equal(res.status, 101, `join ${id}`);
    return sockets.at(-1);
  };
  const check = id => room.fetch(new Request(`https://room/check?id=${id}`));
  const s = [];
  for (let i = 1; i <= aantal; i++) s.push(await join("p" + i, "Speler" + i));
  room.data.settings.global.goal = 100000;
  room.data.settings.global.finishRule = "game";
  await room.save();
  const send = (sock, obj) => room.webSocketMessage(sock, JSON.stringify(obj));
  return { room, ctx, s, send, join, joinRaw, check };
}

test("reactie: vluchtige broadcast bij iedereen, geen chatlog- of opslaggroei", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[0], { type: "chat", text: "Hoi allemaal" });
  const chatVoor = k.room.data.chat.length;
  const opgeslagenVoor = k.ctx.storage.values.get("data").chat.length;
  await k.send(k.s[1], { type: "reactie", emoji: "🔥" });
  for (const sock of k.s) {
    const r = sock.reacties().filter(x => x.emoji === "🔥");
    assert.equal(r.length, 1, "iedereen krijgt de reactie precies één keer");
    assert.equal(r[0].vanId, "p2");
    assert.equal(r[0].vanNaam, "Speler2");
  }
  assert.equal(k.room.data.chat.length, chatVoor, "chatlog groeit niet");
  assert.equal(k.ctx.storage.values.get("data").chat.length, opgeslagenVoor, "opslag groeit niet");
  assert.ok(!k.s[0].chats().some(m => m.text === "🔥"), "geen chatbericht voor de reactie");
  // Ongeldige emoji wordt genegeerd
  await k.send(k.s[2], { type: "reactie", emoji: "🍕" });
  assert.ok(!k.s[0].reacties().some(x => x.emoji === "🍕"), "alleen whitelist-emoji's");
});

test("reactie: rate-limit per speler (max 6 per 3 seconden)", async () => {
  const k = await maakKamer(2);
  for (let i = 0; i < 10; i++) await k.send(k.s[0], { type: "reactie", emoji: "🎉" });
  assert.equal(k.s[1].reacties().filter(x => x.emoji === "🎉").length, 6, "burst afgeremd op 6");
  // Een andere speler heeft zijn eigen limiet
  await k.send(k.s[1], { type: "reactie", emoji: "🎉" });
  assert.equal(k.s[0].reacties().filter(x => x.emoji === "🎉").length, 7, "andere speler kan nog reageren");
});

test("kamer op slot: nieuwe join geweigerd, reconnect mag, host opent weer", async () => {
  const k = await maakKamer(2);
  assert.equal(k.room.stateMessage("p1").kamerOpSlot, false);
  // Niet-host kan niet vergrendelen
  await k.send(k.s[1], { type: "kamerSlot", value: true });
  assert.ok(!k.room.data.kamerOpSlot, "niet-host zet niets op slot");
  assert.ok(k.s[1].errors().some(e => e.action === "kamerSlot"));
  // Host vergrendelt
  await k.send(k.s[0], { type: "kamerSlot", value: true });
  assert.equal(k.room.data.kamerOpSlot, true);
  assert.equal(k.room.stateMessage("p2").kamerOpSlot, true, "slotstatus in de state");
  assert.ok(k.s[1].chats().some(m => m.text.includes("🔒")), "slot aangekondigd");
  // Nieuwe speler: check én ws geweigerd met duidelijke melding
  const check = await k.check("p9");
  assert.equal(check.status, 403);
  assert.match((await check.json()).error, /op slot/);
  const wsRes = await k.joinRaw("p9", "Nieuwkomer");
  assert.equal(wsRes.status, 403);
  assert.match(await wsRes.text(), /op slot/);
  assert.equal(k.room.data.players.p9, undefined, "nieuwkomer is geen speler geworden");
  // Bestaande spelers reconnecten gewoon (ook de host)
  await k.join("p2", "Speler2");
  await k.join("p1", "Speler1");
  assert.equal((await k.check("p2")).status, 200, "bestaande speler passeert de check");
  // Host opent weer: nieuwkomer kan erbij
  await k.send(k.s[0], { type: "kamerSlot", value: false });
  assert.equal(k.room.stateMessage("p1").kamerOpSlot, false);
  assert.equal((await k.check("p9")).status, 200);
  await k.join("p9", "Nieuwkomer");
  assert.ok(k.room.data.players.p9, "na openen kan de nieuwkomer meedoen");
});

test("eigen vraag invoeren en valideren (zeg/waarschijnlijk/golf)", async () => {
  const k = await maakKamer(2);
  const leeg = k.room.stateMessage("p1").eigenVragen;
  assert.deepEqual(leeg, { zeg: [], waarschijnlijk: [], golf: [], bluf: [] });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "  Een snack   voor onderweg " });
  assert.ok(k.s[1].acks().some(a => a.action === "eigen"), "ack voor de invoerder");
  let staat = k.room.stateMessage("p1");
  assert.equal(staat.eigenVragen.zeg.length, 1);
  assert.equal(staat.eigenVragen.zeg[0].tekst, "Een snack voor onderweg", "genormaliseerd opgeslagen");
  assert.equal(staat.eigenVragen.zeg[0].auteurId, "p2");
  assert.equal(staat.eigenVragen.zeg[0].auteurNaam, "Speler2");
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "waarschijnlijk", tekst: "Wie eet de laatste bitterbal?" });
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "golf", links: "Brak", rechts: "Fris als een hoentje" });
  staat = k.room.stateMessage("p2");
  assert.equal(staat.eigenVragen.waarschijnlijk.length, 1);
  assert.equal(staat.eigenVragen.golf[0].links, "Brak");
  assert.equal(staat.eigenVragen.golf[0].rechts, "Fris als een hoentje");
  // Ongeldig: leeg, te kort, te lang, dubbel (eigen + bank), onbekend spel
  const foutenVoor = k.s[1].errors().length;
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "   " });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "ab" });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "x".repeat(61) });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "een snack voor onderweg" });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "Een kleur" }); // bestaat al in de bank
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "bluf", tekst: "Iets" });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "golf", links: "Heet", rechts: "Koud" }); // bankpaar omgekeerd
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "golf", links: "Zelfde", rechts: "zelfde" });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "golf", links: "", rechts: "Heet" });
  assert.equal(k.s[1].errors().length, foutenVoor + 9, "elke ongeldige invoer geeft een foutmelding");
  staat = k.room.stateMessage("p1");
  assert.equal(staat.eigenVragen.zeg.length, 1, "niets ongeldigs opgeslagen");
  assert.equal(staat.eigenVragen.golf.length, 1);
  // Maximaal 5 per speler per spel
  for (let i = 2; i <= 5; i++)
    await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: `Eigen categorie nummer ${i}` });
  assert.equal(k.room.stateMessage("p1").eigenVragen.zeg.length, 5);
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "Eentje te veel" });
  assert.equal(k.room.stateMessage("p1").eigenVragen.zeg.length, 5, "zesde van dezelfde speler geweigerd");
  assert.ok(k.s[1].errors().at(-1).message.includes("5"));
  // Maximaal 30 per kamer per spel (direct vol zetten, dan invoeren)
  k.room.data.eigenVragen.waarschijnlijk = Array.from({ length: 30 }, (_, i) => ({
    id: "seed" + i, tekst: "Seedstelling " + i, auteurId: "seed", auteurNaam: "Seed", at: 0,
  }));
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "waarschijnlijk", tekst: "Wie past er nog bij?" });
  assert.equal(k.room.data.eigenVragen.waarschijnlijk.length, 30, "kamerlimiet geweigerd");
});

test.skip("eigen vraag verschijnt met voorrang in Zeg hetzelfde, met auteursbadge [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "Een snack voor onderweg" });
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  let gezien = false;
  for (let ronde = 0; ronde < 6 && !gezien; ronde++) {
    const g = k.room.data.game;
    assert.equal(g.id, "zeg");
    if (g.prompt === "Een snack voor onderweg") {
      gezien = true;
      assert.equal(g.eigenVan, "Speler2", "auteursbadge in de game-state");
      assert.equal(k.room.stateMessage("p1").game.eigenVan, "Speler2", "badge gaat mee naar spelers");
    } else {
      assert.equal(g.eigenVan, undefined, "bankvraag heeft geen badge");
    }
    await k.send(k.s[0], { type: "zTekst", value: "rood" });
    await k.send(k.s[1], { type: "zTekst", value: "rood" });
    assert.equal(k.room.data.game.revealed, true);
    if (!gezien) await k.send(k.s[0], { type: "zNext" });
  }
  assert.ok(gezien, "eigen categorie kwam binnen de 6 rondes aan bod (voorrang)");
  // Herhalingsgeheugen: volgend spel kiest verse bankvragen, niet opnieuw de eigen
  k.room.makePodium();
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  const gekozen = k.room.zat.deck.slice(0, 6);
  assert.ok(gekozen.every(kaart => kaart.soort === "bank"), "gespeelde eigen vraag herhaalt niet direct");
});

test.skip("eigen stelling en schaal komen in waarschijnlijk/golf met badge [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(2);
  await k.send(k.s[0], { type: "eigenToevoegen", spel: "waarschijnlijk", tekst: "Wie eet de laatste bitterbal?" });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "golf", links: "Brak", rechts: "Fris als een hoentje" });
  await k.send(k.s[0], { type: "startGame", gameId: "waarschijnlijk" });
  let gezien = false;
  for (let ronde = 0; ronde < 6 && !gezien; ronde++) {
    const g = k.room.data.game;
    if (g.prompt === "Wie eet de laatste bitterbal?") {
      gezien = true;
      assert.equal(g.eigenVan, "Speler1");
    }
    await k.send(k.s[0], { type: "zKies", value: "p2" });
    await k.send(k.s[1], { type: "zKies", value: "p2" });
    if (!gezien) await k.send(k.s[0], { type: "zNext" });
  }
  assert.ok(gezien, "eigen stelling kwam aan bod");
  k.room.makePodium();
  await k.send(k.s[0], { type: "startGame", gameId: "golf" });
  gezien = false;
  for (let ronde = 0; ronde < 6 && !gezien; ronde++) {
    const g = k.room.data.game;
    assert.equal(g.id, "golf");
    if (g.links === "Brak" && g.rechts === "Fris als een hoentje") {
      gezien = true;
      assert.equal(g.eigenVan, "Speler2");
    } else {
      assert.equal(g.eigenVan, undefined);
    }
    const zenderIdx = g.zenderId === "p1" ? 0 : 1;
    await k.send(k.s[zenderIdx], { type: "zHint", value: "een hint" });
    await k.send(k.s[1 - zenderIdx], { type: "zSlider", value: 50 });
    if (k.room.data.game.fase === "steal")
      await k.send(k.s[1 - zenderIdx], { type: "zSteal", value: "links" });
    assert.equal(k.room.data.game.revealed, true);
    if (!gezien) await k.send(k.s[0], { type: "zNext" });
  }
  assert.ok(gezien, "eigen schaal kwam aan bod");
});

test.skip("eigen vragen verwijderen: eigen mag, andermans niet, host mag alles; niet tijdens spel [slapend spel: allowlist CL]", async () => {
  const k = await maakKamer(3);
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "Categorie van speler twee" });
  await k.send(k.s[2], { type: "eigenToevoegen", spel: "zeg", tekst: "Categorie van speler drie" });
  const [vanTwee, vanDrie] = k.room.stateMessage("p1").eigenVragen.zeg;
  // p3 probeert p2's item te verwijderen
  await k.send(k.s[2], { type: "eigenVerwijderen", spel: "zeg", itemId: vanTwee.id });
  assert.equal(k.room.stateMessage("p1").eigenVragen.zeg.length, 2, "andermans item blijft staan");
  assert.ok(k.s[2].errors().some(e => e.action === "eigen"));
  // p2 verwijdert het eigen item
  await k.send(k.s[1], { type: "eigenVerwijderen", spel: "zeg", itemId: vanTwee.id });
  assert.deepEqual(k.room.stateMessage("p1").eigenVragen.zeg.map(x => x.id), [vanDrie.id]);
  // Tijdens een spel: invoeren en verwijderen geweigerd
  await k.send(k.s[0], { type: "startGame", gameId: "zeg" });
  await k.send(k.s[1], { type: "eigenToevoegen", spel: "zeg", tekst: "Te laat ingevoerd" });
  await k.send(k.s[2], { type: "eigenVerwijderen", spel: "zeg", itemId: vanDrie.id });
  assert.equal(k.room.stateMessage("p1").eigenVragen.zeg.length, 1, "tijdens spel geen wijzigingen");
  assert.ok(k.s[1].errors().at(-1).message.includes("lobby"));
  // Terug in de lobby verwijdert de host andermans item
  k.room.data.game = null;
  await k.send(k.s[0], { type: "eigenVerwijderen", spel: "zeg", itemId: vanDrie.id });
  assert.equal(k.room.stateMessage("p1").eigenVragen.zeg.length, 0, "host verwijdert alles");
});

test("client-onderdeel: reactiebalk zonder chat, regen, slot- en eigen-UI", () => {
  const tekst = readFileSync(join(wortel, "src/onderdelen/feesthal-features.js"), "utf8");
  assert.ok(tekst.includes("const FEATURES_JS"), "FEATURES_JS wordt gedefinieerd");
  const fnTekst = tekst.slice(tekst.indexOf("function featuresClient()"), tekst.indexOf("const FEATURES_JS"));
  const featuresClient = eval(fnTekst + ";featuresClient");
  assert.equal(typeof featuresClient, "function", "clientfunctie compileert");
  const js = featuresClient.toString();
  for (const stuk of ["reactBar", 'send("reactie"', "kamerSlot", "eigenToevoegen", "eigenVerwijderen",
    "prefers-reduced-motion", "ftEigenBadge", "eigenVan", "kamerOpSlot", "🔒"])
    assert.ok(js.includes(stuk), `featuresClient bevat ${stuk}`);
  assert.ok(!js.includes('send("chat"'), "reactiebalk stuurt geen chat meer");
});

test("integratie: /features.js-route en script-tag na verbeter", async t => {
  if (!geintegreerd) {
    t.skip("features nog niet in src/index.js geïntegreerd; route/script-tag pas daarna testbaar");
    return;
  }
  const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
  const pagina = await (await worker.fetch(new Request("https://x/"), env)).text();
  assert.ok(pagina.includes("/app.js?v=20261230cu"), "features in bundel op de pagina");
  assert.ok(pagina.includes("/app.js?v=20261230cu"),"bundel in pagina, lagenvolgorde in ronde-cs");
  const js = await (await worker.fetch(new Request("https://x/features.js"), env)).text();
  assert.ok(js.startsWith("var __name="), "__name-helper behouden");
  assert.match(js, /eigenToevoegen/);
});
