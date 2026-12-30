// Ronde CL — clean-integratie: allowlist, AL echt laatste,
// tokens/contrast, apNu visually-hidden, Mr White fiche/
// fasebalk compact, echt verwijderen i.p.v. verbergen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { FeesthalRoom } from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

test("cl: script cl, AL is echt de laatste clientlaag", async () => {
  const eind = lees("feesthal-eindblok.js");
  assert.match(eind, /SCRIPT_VERSIE="20261230cy"/);
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  const scripts = [...pagina.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.match(scripts.at(-1),/\/app\.js\?v=20261230cy/,"bundel is enige script, lagenvolgorde in ronde-cs");
  assert.match(scripts.at(-1),/\/app\.js\?v=20261230cy/,"bundel is enige script, lagenvolgorde in ronde-cs");
  const js = await (await worker.fetch(
    new Request("https://x/ronde-cl.js?v=20261230cy"), {})).text();
  assert.match(js, /clCss/);
  assert.match(js, /--gold:var\(--lq-glow\)/, "--gold aan thema gekoppeld");
  assert.match(js, /clip-path:inset\(50%\)/, "apNu visually-hidden");
  assert.doesNotMatch(js, /speechSynthesis/, "geen robotstem");
});

test("cl: startGame-allowlist blokkeert oude spellen server-side", async () => {
  const cl = lees("feesthal-ronde-cl.js");
  assert.match(cl, /CL_SPELLEN=\["pano","draw","mrwhite"\]/);
  class FakeStorage {
    values = new Map();
    async get(k) { return this.values.get(k) ?? null; }
    async put(k, v) { this.values.set(k, structuredClone(v)); }
    async delete(k) { this.values.delete(k); }
    async setAlarm() {} async deleteAlarm() {}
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
  const sockets = [];
  const ctx = { storage: new FakeStorage(), sockets,
    blockConcurrencyWhile: fn => fn(),
    acceptWebSocket(ws) { sockets.push(ws); },
    getWebSockets: () => sockets, waitUntil() {} };
  const room = new FeesthalRoom(ctx, {});
  await room.ready;
  await room.fetch(new Request("https://room/create", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostId: "p1", code: "CLCL" }) }));
  for (const id of ["p1", "p2"])
    await room.fetch(new Request(
      `https://room/ws?id=${id}&name=${id}&avatar=captain&color=%23111111`));
  const s1 = sockets[0];
  await room.webSocketMessage(s1,
    JSON.stringify({ type: "startGame", gameId: "quiz" }));
  assert.equal(room.data.game, null, "quiz start niet");
  assert.ok(s1.sent.some(m => m.type === "error"
    && /doet niet mee/.test(m.message)), "nette melding");
  await room.webSocketMessage(s1,
    JSON.stringify({ type: "startGame", gameId: "draw" }));
  assert.equal(room.data.game?.id, "draw", "Teken & Raad start wel");
});

test("cl: geo kap monotoon, foto-reset (hintknop weg in cy)", () => {
  const pano = lees("feesthal-pano.js");
  assert.match(pano, /ladder\.maxPct=Math\.min\(ladder\.maxPct,volgende\.maxPct\)/);
  assert.match(pano, /this\.pano\.hintLadder=\{\};this\.pano\.landFase=\{\}/);
  assert.doesNotMatch(pano, /id="panoHint"/, "hintknop weg (cy, Frank karig)");
  const bl = lees("feesthal-ronde-bl.js");
  assert.doesNotMatch(bl, /#panoStatus\{[^}]*max-height:44px/,
    "hinttekst niet meer afgekapt");
});

test("cl: teken clean — tip/feedteller/hulp weg, letters alleen raders", () => {
  assert.doesNotMatch(lees("feesthal-ronde-at.js"), /at-tip|TIPS_RADER/);
  assert.doesNotMatch(lees("feesthal-ronde-k.js"), /rkFeedTeller/);
  assert.doesNotMatch(lees("feesthal-ronde-p.js"), /rpPinHulp|rpRaadHulp|rpHintHulp/);
  assert.match(lees("feesthal-ronde-at.js"),
    /viewerId===echt\.drawerId\?null/);
  assert.match(lees("feesthal-ronde-ad.js"), /\.ri-zoom button\{width:44px/);
  assert.match(lees("feesthal-ronde-af.js"), /width:44px!important;height:44px/);
});

test("cl: BA dedupe pas na succes, leaderboard throttle, voettekst weg", () => {
  const ba = lees("feesthal-ronde-ba.js");
  assert.ok(ba.indexOf("const uit=basis(d)") < ba.indexOf("vorige=sig"),
    "sig pas bewaren na geslaagde render");
  assert.match(lees("feesthal-alles.js"), /Date\.now\(\)-lbLaatst<60000/);
  assert.doesNotMatch(lees("00-kop.js"), /id="roomCodeFooter"/);
  assert.doesNotMatch(lees("00-kop.js"), /id="codeFooter"/);
});
