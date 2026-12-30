import { fileURLToPath } from "node:url";
// Ronde Q (scriptversie am): layoutbugs screenshot Frank.
// QR-overlay binnen beeld, codekaart compact, banner niet onder
// reactiebalk, decoratie netjes, feestdag-aanloop kort.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");

test("ronde Q overlays begrensd op gemeten scherm", () => {
  const q = lees("src/onderdelen/feesthal-ronde-q.js");
  assert.ok(q.includes("--app-breedte"), "gemeten breedte");
  assert.ok(q.includes("--app-links"), "gemeten linker offset");
  assert.ok(q.includes("visualViewport"), "visualViewport meten");
  for (const sel of [".es-overlay", ".rb-overlay", "#rcAlbum",
    "#rbPauze", "#lqStartOverlay", ".rj-overlay"])
    assert.ok(q.includes(sel), sel + " begrensd");
  assert.ok(q.includes("width:var(--app-breedte,100vw)!important"),
    "overlay nooit breder dan zichtbaar scherm");
  assert.ok(q.includes("#esInvite .vb-invite"), "QR-inhoud begrensd");
  assert.ok(q.includes("overflow-wrap:anywhere"), "link breekt netjes af");
  assert.ok(q.includes("MutationObserver"), "QR altijd verplaatst");
  assert.ok(q.includes("#roomInvite #vbInvite{display:none!important}"),
    "QR nooit in codekaart");
});

test("ronde Q lobby compact en geen overlap met balken", () => {
  const q = lees("src/onderdelen/feesthal-ronde-q.js");
  assert.ok(q.includes("#lqLobbyKop"), "codekaart compact");
  assert.ok(q.includes("flex:none!important;height:auto!important"),
    "codekaart groeit niet");
  assert.ok(q.includes("grid-template-columns:auto minmax(0,1fr) auto"),
    "code/Deel/Verlaten in één rij");
  assert.ok(q.includes("padding-bottom:calc(var(--lq-balken-hoogte,132px) + 28px)"),
    "lobby-padding boven vaste balken");
  assert.ok(q.includes("#rnFeest"), "feestdagbanner scroll-marge");
  assert.ok(q.includes(".rn-vlok:nth-child(odd){left:2%!important}"),
    "decoratie langs randen");
  assert.ok(q.includes("opacity:.38!important"), "decoratie zacht");
});

test("feestdag-aanloop kort en realistisch", () => {
  const n = lees("src/onderdelen/feesthal-ronde-n.js");
  assert.ok(n.includes('inAanloop(new Date(j,11,31),4,"oudennieuw")'),
    "oud en nieuw vanaf 27 dec");
  assert.ok(n.includes('inAanloop(new Date(j,11,5),7,"sinterklaas")'),
    "Sinterklaas maximaal een week");
  assert.ok(!n.includes('inAanloop(new Date(j,11,5),21'),
    "geen 21 dagen Sinterklaas-banner");
  assert.ok(n.includes('inAanloop(p,2,"pasen")'), "Pasen enkele dagen");
  assert.ok(n.includes('inAanloop(plus(p,39),2,"hemelvaart")'),
    "Hemelvaart twee dagen");
  assert.ok(n.includes('inAanloop(plus(p,49),2,"pinksteren")'),
    "Pinksteren twee dagen");
  assert.ok(n.includes('inAanloop(new Date(j,0,6),2,"driekoningen")'),
    "Driekoningen twee dagen");
});

test("ronde Q bedraad: bouw, route en scriptversie am", async () => {
  const bouw = lees("bouw.mjs");
  const eindblok = lees("src/onderdelen/feesthal-eindblok.js");
  const index = lees("src/index.js");
  assert.ok(bouw.includes('"feesthal-ronde-q.js"'), "in bouwvolgorde");
  assert.ok(eindblok.includes('"/ronde-q.js"'), "route bestaat");
  assert.ok(eindblok.includes("20261230dc"), "scriptversie am");
  assert.ok(!eindblok.includes("20261228al"), "oude versie weg");
  assert.ok(index.includes("RONDE_Q_JS"), "in gebouwde index");
  const pagina = await (await worker.fetch(
    new Request("https://x/"), {})).text();
  assert.ok(pagina.includes("/app.js?v=20261230dc"), "in pagina");
  const js = await (await worker.fetch(
    new Request("https://x/ronde-q.js?v=20261230dc"), {})).text();
  assert.ok(js.includes("--app-breedte"), "ronde-q.js serveert inhoud");
});
