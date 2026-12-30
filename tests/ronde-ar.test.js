// Ronde AR: performance & betrouwbaarheid.
// DO-besparing (save-dedupe, ping zonder commit) +
// mobiele reconnect (resumeCheck, jitter, render-dedupe).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { FeesthalRoom } from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

function nepRoom() {
  const puts = [];
  const ctx = {
    storage: {
      get: async () => null,
      put: async (k, v) => { puts.push(k); },
      delete: async () => {},
      setAlarm: async () => {},
      deleteAlarm: async () => {},
    },
    blockConcurrencyWhile: async fn => { await fn(); },
    getWebSockets: () => [],
    acceptWebSocket: () => {},
  };
  const room = new FeesthalRoom(ctx, {});
  return { room, puts };
}

test("ronde-ar bedraad en geserveerd", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.indexOf("feesthal-ronde-ar.js") > bouw.indexOf("feesthal-ronde-ao.js"));
  assert.ok(bouw.indexOf("feesthal-ronde-ar.js") < bouw.indexOf("feesthal-eindblok.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  const scripts = [...pagina.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.ok(scripts.some(x=>/\/app\.js\?v=/.test(x)),"bundel in pagina");
  const js = await (await worker.fetch(new Request("https://x" + "/ronde-ar.js?v=20261230cx"), {})).text();
  assert.match(js, /resumeCheck/);
  assert.match(js, /visibilitychange/);
});

test("save dedupeert identieke staat, schrijft bij wijziging", async () => {
  const { room, puts } = nepRoom();
  await room.ready;
  room.data = { code: "TEST", hostId: "h", createdAt: Date.now(),
    players: {}, chat: [], settings: room.data?.settings, game: null, gameStarted: false };
  // settings zoals mergeSettings ze zou maken
  const { defaultSettings } = await import("../src/index.js").catch(() => ({}));
  if (defaultSettings) room.data.settings = defaultSettings();
  await room.save();
  const naEerste = puts.length;
  assert.ok(naEerste >= 1, "eerste save schrijft");
  await room.save();
  await room.save();
  assert.equal(puts.length, naEerste, "identieke saves schrijven niet opnieuw");
  room.data.chat = [{ id: "h", name: "H", text: "hoi", at: 1 }];
  await room.save();
  assert.ok(puts.length > naEerste, "gewijzigde staat schrijft wel");
});

test("ping krijgt pong zonder commit/save", async () => {
  const { room, puts } = nepRoom();
  await room.ready;
  room.data = { code: "TEST", hostId: "h", createdAt: Date.now(),
    players: { h: { id: "h", name: "H", connected: true, host: true, score: 0 } },
    chat: [], settings: undefined, game: null, gameStarted: false };
  const verzonden = [];
  const ws = { deserializeAttachment: () => ({ id: "h" }),
    send: m => verzonden.push(m) };
  await room.handle(ws, JSON.stringify({ type: "ping" }));
  assert.equal(puts.length, 0, "ping schrijft niets weg");
  assert.ok(verzonden.some(m => JSON.parse(m).type === "pong"));
  await room.handle(ws, "geen json");
  assert.equal(puts.length, 0, "rommel schrijft niets weg");
});

test("alarm-dedupe: identiek alarm kost geen row written", async () => {
  let sets = 0, dels = 0;
  const ctx = { storage: { get: async () => null, put: async () => {},
      delete: async () => {}, setAlarm: async () => { sets++; },
      deleteAlarm: async () => { dels++; } },
    blockConcurrencyWhile: async fn => { await fn(); },
    getWebSockets: () => [], acceptWebSocket: () => {} };
  const room = new FeesthalRoom(ctx, {});
  await room.ready;
  await room.fetch(new Request("https://room/check"));
  await ctx.storage.setAlarm(12345);
  await ctx.storage.setAlarm(12345);
  await ctx.storage.setAlarm(12345);
  assert.equal(sets, 1);
  await ctx.storage.deleteAlarm();
  await ctx.storage.deleteAlarm();
  assert.equal(dels, 1);
});

test("client: resume-signalen, jitter en render-dedupe aanwezig", () => {
  const ar = lees("feesthal-ronde-ar.js");
  assert.match(ar, /visibilitychange/);
  assert.match(ar, /pageshow/);
  assert.match(ar, /persisted/);
  assert.match(ar, /addEventListener\("online"/);
  assert.match(ar, /Math\.random\(\)\*plafond/);
  assert.match(ar, /sig===vorige/);
  assert.match(ar, /setWebSocketAutoResponse/);
});
