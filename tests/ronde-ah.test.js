import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/index.js";

test("ronde-ah geserveerd versie be: reactiebalk in beeld, Henk-toast boven balken", async () => {
  const js = await (await worker.fetch(
    new Request("https://feesthal.test/ronde-ah.js?v=20261230cq"), {}, {})).text();
  new Script(js.replace(/^var __name.*$/m, ""));
  // Specificiteit die ronde-o's min-width:44px verslaat.
  assert.match(js, /body\[data-inroom\] #reactBar button\{[^}]*min-width:0!important/);
  assert.match(js, /body\[data-inroom\] #reactBar\{gap:5px!important/);
  // Toast boven reactie+tabbalk, binnen gemeten scherm.
  assert.match(js, /#acToast\{bottom:auto!important/);
  assert.match(js, /--lq-balken-hoogte,132px\) - 12px/);
  assert.match(js, /translate\(-50%,-100%\)/);
  // Chat boven balken/toast, invoer altijd bereikbaar.
  assert.match(js, /#esChat\{z-index:96!important\}/);
  assert.match(js, /#esChat #chatform\{flex:none!important\}/);
  // Henk: geen badge, geen toast als chat open staat.
  assert.match(js, /henk-hausmeister/);
  assert.match(js, /es-open"\)\)\{\s*\$\("acToast"\)/);
  // Chat aria + reactie-throttle.
  assert.match(js, /aria-expanded/);
  assert.match(js, /ahLaatsteReactie<250/);
  const pagina = await (await worker.fetch(
    new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, /\/ronde-ah\.js\?v=20261230cq/);
  assert.doesNotMatch(pagina, /20261228bd/);
  const cache = await worker.fetch(
    new Request("https://feesthal.test/ronde-ah.js?v=20261230cq"), {}, {});
  assert.match(cache.headers.get("cache-control"), /immutable/);
});
