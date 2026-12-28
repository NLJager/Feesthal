// Ronde AO: lobby beginnen gaf "Ongeldig antwoord" (Frank 28-12).
// Live gaf POST /api/rooms HTTP 500 text/plain (error code 1101):
// de Durable Object-route crashte en de client kon geen JSON lezen.
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

test("kamer-crash geeft eerlijke JSON-fout, geen Ongeldig antwoord", async () => {
  const env = { ROOMS: {
    idFromName: code => code,
    get: () => ({ fetch: async () => { throw new Error("DO testcrash"); } })
  }};
  const r = await worker.fetch(new Request("https://x/api/rooms", {
    method: "POST", headers: {"content-type":"application/json"},
    body: JSON.stringify({hostId:"p1"})
  }), env, {});
  assert.equal(r.status, 502);
  const d = await r.json();
  assert.match(d.error, /kamer kon niet worden gestart/i);
  assert.match(d.error, /DO testcrash/);
  assert.doesNotMatch(d.error, /^Ongeldig antwoord$/);
});

test("join-crash geeft ook JSON-fout", async () => {
  const env = { ROOMS: {
    idFromName: code => code,
    get: () => ({ fetch: async () => { throw new Error("DO testcrash"); } })
  }};
  const r = await worker.fetch(new Request("https://x/api/join", {
    method: "POST", headers: {"content-type":"application/json"},
    body: JSON.stringify({code:"ABCD",id:"p1"})
  }), env, {});
  assert.equal(r.status, 502);
  assert.match((await r.json()).error, /kamer kon niet worden gestart/i);
});

test("DO free-tier limiet geeft eerlijke Nederlandse melding", async () => {
  const env = { ROOMS: {
    idFromName: code => code,
    get: () => ({ fetch: async () => { throw new Error("Exceeded allowed volume of requests in Durable Objects free tier."); } })
  }};
  const r = await worker.fetch(new Request("https://x/api/rooms", {
    method: "POST", headers: {"content-type":"application/json"},
    body: JSON.stringify({hostId:"p1"})
  }), env, {});
  assert.equal(r.status, 503);
  const d = await r.json();
  assert.match(d.error, /gratis serverlimiet/i);
  assert.match(d.error, /01:00/);
});
