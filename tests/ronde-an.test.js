// Ronde AN: iPhone Safari startscherm (Frank 28-12).
// Niet scrollen, code onbereikbaar, CTA over foutmelding,
// labels afgekapt, dode fullscreen-knop.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

test("ronde-an geserveerd (AL is laatste sinds CL)", async () => {
  const bouw = readFileSync(new URL("../bouw.mjs", import.meta.url), "utf8");
  assert.ok(bouw.indexOf("feesthal-ronde-an.js") < bouw.indexOf("feesthal-ronde-al.js"), "al echt laatste sinds CL");
  assert.ok(bouw.indexOf("feesthal-ronde-an.js") < bouw.indexOf("feesthal-eindblok.js"));
  const pagina = await (await worker.fetch(new Request("https://x/"), {})).text();
  const scripts = [...pagina.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  assert.ok(scripts.some(s=>/\/app\.js\?v=20261230cu/.test(s)), "an in pagina");
  assert.match(scripts.at(-1),/\/app\.js\?v=20261230cu/,"bundel is enige script, lagenvolgorde in ronde-cs");
  const js = await (await worker.fetch(new Request("https://x/ronde-an.js?v=20261230cu"), {})).text();
  assert.match(js, /an-geen-fs/);
  assert.match(js, /Zet op beginscherm/);
});

test("startscherm scrollt echt op iOS, raster slikt scroll niet op", () => {
  const an = lees("feesthal-ronde-an.js");
  assert.match(an, /#setup\{overflow-y:auto!important/);
  assert.match(an, /-webkit-overflow-scrolling:touch/);
  assert.match(an, /touch-action:pan-y/);
  assert.match(an, /#avatarGrid\{flex:none!important[\s\S]*overflow:visible!important/);
  assert.match(an, /grid-template-rows:none!important/);
});

test("CTA sticky in scrollstroom, code/fout met scroll-marge", () => {
  const an = lees("feesthal-ronde-an.js");
  assert.match(an, /#selCtaBalk\{position:sticky!important/);
  assert.doesNotMatch(an, /#selCtaBalk\{position:fixed/);
  assert.match(an, /safe-area-inset-bottom/);
  assert.match(an, /#joinBox,html body #setup #error\{\s*scroll-margin-bottom:120px/);
  assert.match(an, /scrollIntoView/);
  assert.match(an, /MutationObserver/);
});

test("karakterlabels volledig: wrappen, geen ellipsis", () => {
  const an = lees("feesthal-ronde-an.js");
  assert.match(an, /button\.avatar-choice span\{[\s\S]*white-space:normal!important/);
  assert.match(an, /text-overflow:clip!important/);
  assert.match(an, /overflow-wrap:anywhere!important/);
});

test("geen dode fullscreen-knop zonder ondersteuning", () => {
  const an = lees("feesthal-ronde-an.js");
  assert.match(an, /document\.fullscreenEnabled/);
  assert.match(an, /an-geen-fs \.es-fs-knop/);
  assert.match(an, /iPhone\|iPad\|iPod/);
  assert.match(an, /visualViewport/);
});
