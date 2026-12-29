// Ronde BG: alarm-lusbreker. Een verlopen alarmmoment werd
// telkens op nu+100ms gezet = 10 DO-verzoeken/seconde,
// 36.000/uur, gratis dagbudget in ~3 uur op (29-12).
import test from "node:test";
import assert from "node:assert/strict";
import { FeesthalRoom } from "../src/index.js";

class FakeStorage {
  values = new Map(); alarm = null; setTeller = 0; delTeller = 0;
  async get(k) { return this.values.get(k) ?? null; }
  async put(k, v) { this.values.set(k, structuredClone(v)); }
  async delete(k) { this.values.delete(k); }
  async setAlarm(w) { this.alarm = w; this.setTeller++; }
  async deleteAlarm() { this.alarm = null; this.delTeller++; }
}

async function kamer() {
  const ctx = {
    storage: new FakeStorage(),
    blockConcurrencyWhile: fn => fn(),
    acceptWebSocket() {}, getWebSockets: () => [],
    waitUntil() {},
  };
  const room = new FeesthalRoom(ctx, {});
  await room.ready;
  room.data = room.data || {};
  room.data.players = {
    p1: { id: "p1", name: "Frank", host: true, connected: true },
  };
  return { room, ctx };
}

test("bg: verlopen moment geeft geen 100ms-lus", async () => {
  const { room, ctx } = await kamer();
  const nu = Date.now();
  room.data.game = {
    id: "pano", phase: "playing", revealed: false,
    klokGestart: true, endsAt: nu - 60000,
    nextClueAt: nu - 120000, laadTot: nu - 90000,
  };
  // Simuleer de lus: alarm vuurt, planning draait opnieuw.
  for (let i = 0; i < 100; i++) await room.syncAlarm();
  assert.ok(ctx.storage.setTeller <= 2,
    `setAlarm ${ctx.storage.setTeller}x, verwacht <=2`);
  assert.ok(ctx.storage.alarm === null ||
    ctx.storage.alarm > nu + 1000,
    "alarm staat niet op +100ms");
  assert.equal(room.data.game.nextClueAt, undefined,
    "verlopen nextClueAt bij pano opgeruimd");
});

test("bg: toekomstig moment normaal plannen met dedupe", async () => {
  const { room, ctx } = await kamer();
  const doel = Date.now() + 60000;
  room.data.game = {
    id: "pano", phase: "playing", revealed: false,
    klokGestart: true, endsAt: doel,
  };
  await room.syncAlarm();
  await room.syncAlarm();
  await room.syncAlarm();
  assert.equal(ctx.storage.alarm, doel);
  assert.equal(ctx.storage.setTeller, 1);
});

test("bg: geen momenten = alarm weg, één keer", async () => {
  const { room, ctx } = await kamer();
  room.data.game = null;
  room.__bgAlarm = Date.now() + 5000;
  await room.syncAlarm();
  await room.syncAlarm();
  assert.equal(ctx.storage.alarm, null);
  assert.equal(ctx.storage.delTeller, 1);
});
