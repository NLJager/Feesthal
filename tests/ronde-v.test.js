import { fileURLToPath } from "node:url";
// Ronde V (scriptversie aq): audit-P0's geo/teken/mrwhite.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde V: foto-route stateless uit PANO_PLEKKEN, fallback breedtes", () => {
  const e = lees("src/onderdelen/feesthal-eindblok.js");
  assert.ok(e.includes("for(const plek of PANO_PLEKKEN)"));
  assert.ok(e.includes('bron.replace("/1280px-","/800px-")'));
  assert.ok(e.includes("andere isolates"));
});

test("ronde V: bekend token haalt foto op via worker-route", async () => {
  // Token berekenen zoals ronde T, voor een echte plek-URL.
  const pano = lees("src/onderdelen/feesthal-pano.js");
  const m = pano.match(/"img":\s*"(https:[^"]+)"/);
  assert.ok(m, "plek-URL gevonden");
  const klein = m[1].replace("/1920px-", "/1280px-");
  let h = 5381; const s = String(klein);
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  const token = h.toString(36) + s.length.toString(36);
  const echteFetch = globalThis.fetch;
  globalThis.fetch = async url => new Response("beeld", { status: 200, headers: { "content-type": "image/jpeg" } });
  try {
    delete globalThis.__panoFoto;
    const res = await worker.fetch(new Request("https://x/pano-foto/" + token), {});
    assert.equal(res.status, 200);
    assert.equal(await res.text(), "beeld");
  } finally { globalThis.fetch = echteFetch; }
});

test("ronde V: herstel vóór alle paden, everDrew, deadline, matching", () => {
  const v = lees("src/onderdelen/feesthal-ronde-v.js");
  assert.ok(v.includes('for(const naam of ["fetch","onAlarm","leave"])'));
  assert.ok(v.includes("g.everDrew=true"));
  assert.ok(v.includes("Date.now()>g.endsAt+1500"));
  assert.ok(v.includes("function rvGoed"));
  assert.ok(v.includes("minKm=modus===\"nl\"?18"));
});

test("ronde V: reveal zichtbaar, wisselknop thumbnail weg", () => {
  const v = lees("src/onderdelen/feesthal-ronde-v.js");
  assert.ok(v.includes("#panoView.hidden{display:block!important}"));
  assert.ok(v.includes('[data-modus="kaart"] #panoViewWrap .pano-wissel'));
});

test("ronde V: worker serveert ronde-v.js versie aq", async () => {
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-v.js"), {})).text();
  assert.ok(js.includes("rvStijl") && js.includes("__name"));
});
