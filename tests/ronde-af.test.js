import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/index.js";

test("ronde-af geserveerd versie bb: teken geen overlap, canvas groot, zoom compact", async () => {
  const js = await (await worker.fetch(
    new Request("https://feesthal.test/ronde-af.js?v=20261229bz"), {}, {})).text();
  new Script(js.replace(/^var __name.*$/m, ""));
  // Alleen op het tekenscherm, canvas is het enige flex-kind.
  assert.match(js, /data-af-spel="draw"/);
  assert.match(js, /#gameContent>\*\{[^}]*flex:none!important;min-height:auto!important/);
  assert.match(js, /\.ri-canvaswrap\{\s*flex:1 1 0!important;min-height:170px!important/);
  // Zoom compact, palet één scrollrij.
  assert.match(js, /\.ri-zoom button\{[^}]*width:34px!important;height:34px!important/);
  assert.match(js, /\.ri-palet\{[^}]*flex-wrap:nowrap;overflow-x:auto/);
  // Hostknoppen/kop in eigen rij, nooit overlappend.
  assert.match(js, /#vbStrip \.vb-host button\{[^}]*min-height:38px!important/);
  assert.match(js, /\.es-spelkop \.live-score\{/);
  const pagina = await (await worker.fetch(
    new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, /\/ronde-af\.js\?v=20261229bz/);
  assert.doesNotMatch(pagina, /20261228ba/);
  const cache = await worker.fetch(
    new Request("https://feesthal.test/ronde-af.js?v=20261229bz"), {}, {});
  assert.match(cache.headers.get("cache-control"), /immutable/);
});

test("ronde-af: canvas/formulier/kleur overleven broadcasts, bitmap volgt CSS", async () => {
  const js = await (await worker.fetch(
    new Request("https://feesthal.test/ronde-af.js?v=20261229bz"), {}, {})).text();
  // Bewaarde knopen worden teruggezet na de herbouw.
  assert.match(js, /oudCanvas/);
  assert.match(js, /nieuwCanvas\.replaceWith\(oudCanvas\)/);
  assert.match(js, /oudForm/);
  assert.match(js, /nieuwForm\.replaceWith\(oudForm\)/);
  assert.match(js, /hadFocus/);
  // Kleur/dikte niet resetten.
  assert.match(js, /\$\("drawColor"\)\.value=kleur/);
  assert.match(js, /\$\("drawWidth"\)\.value=dikte/);
  // Bitmap = CSS-maat × dpr, repaint, nooit tijdens het tekenen.
  assert.match(js, /afCanvasMaat/);
  assert.match(js, /Math\.min\(2,window\.devicePixelRatio\|\|1\)/);
  assert.match(js, /if\(!c\|\|afTekent\)return/);
  assert.match(js, /paintDrawStroke\(s\)/);
  assert.match(js, /ResizeObserver/);
  // Alleen dezelfde ronde/tekenaar bewaren.
  assert.match(js, /zelfdeRonde=sleutel===afSleutel/);
});
