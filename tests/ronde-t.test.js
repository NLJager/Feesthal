import { fileURLToPath } from "node:url";
// Ronde T (scriptversie ao): audit-P0's + codebalk binnen beeld.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde T: panorama/kaart vullen stage, reveal foto bereikbaar", () => {
  const t = lees("src/onderdelen/feesthal-ronde-t.js");
  assert.ok(t.includes("#panoStage #panoView"));
  assert.ok(t.includes("height:100%!important;min-height:0!important"));
  assert.ok(t.includes("#panoView[hidden]"));
});

test("ronde T: foto-URL lekt geen pleknaam", () => {
  const t = lees("src/onderdelen/feesthal-ronde-t.js");
  assert.ok(t.includes('"/pano-foto/"'));
  assert.ok(t.includes("g.volgendeImg=rtFotoToken"));
  const e = lees("src/onderdelen/feesthal-eindblok.js");
  assert.ok(e.includes('u.pathname.startsWith("/pano-foto/")'));
});

test("ronde T: codebalk en balken volledig binnen gemeten breedte", () => {
  const t = lees("src/onderdelen/feesthal-ronde-t.js");
  assert.ok(t.includes("max-width:calc(var(--app-breedte,100vw) - 16px)"));
  assert.ok(t.includes("#codeBar .es-fs-knop{margin-left:0!important"));
  assert.ok(t.includes("width:calc(var(--app-breedte,100vw) - 20px)"));
  assert.ok(t.includes("text-overflow:ellipsis"));
});

test("ronde T: woord wisselen geblokkeerd, raadspam begrensd", () => {
  const t = lees("src/onderdelen/feesthal-ronde-t.js");
  assert.ok(t.includes('p?.type==="drawPick"') && t.includes("g.revealed"));
  assert.ok(t.includes("venster.length>=10"));
  assert.ok(t.includes("g.endsAt+=8000"), "laadbuffer elke geo-ronde");
});

test("ronde T: worker serveert ronde-t.js versie ao", async () => {
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  const js = await (await worker.fetch(new Request("https://x/ronde-t.js"), {})).text();
  assert.ok(js.includes("panoStage") && js.includes("__name"));
  const nf = await worker.fetch(new Request("https://x/pano-foto/onbekend"), {});
  assert.equal(nf.status, 404);
});
