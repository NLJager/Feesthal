import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker from "../src/index.js";

const eindblok = readFileSync(
  new URL("../src/onderdelen/feesthal-eindblok.js", import.meta.url), "utf8");
const versie = eindblok.match(/SCRIPT_VERSIE="([^"]+)"/)[1];

test("ronde-ai geserveerd: hostkeuzes op één plek in Leader", async () => {
  const js = await (await worker.fetch(
    new Request(`https://feesthal.test/ronde-ai.js?v=${versie}`), {}, {})).text();
  new Script(js.replace(/^var __name.*$/m, ""));
  // Punt-eenheid, presentatie en moeilijkheid verhuizen naar
  // Leader > Kamer & spelers; Henk hoort daar ook.
  assert.match(js, /\["curSel","celebrations","diffSel"\]/);
  assert.match(js, /aiHostKeuzes/);
  assert.match(js, /\["rzBot","abStreetview"\]/);
  assert.match(js, /Punt-eenheid voor de hele kamer/);
  // Dode Kamer-ingang in Uiterlijk weg.
  assert.match(js, /#panel-look \.rs-menu button/);
  assert.match(js, /uxHostBlok/);
  const pagina = await (await worker.fetch(
    new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, new RegExp(`/ronde-ai\\.js\\?v=${versie}`));
  const cache = await worker.fetch(
    new Request(`https://feesthal.test/ronde-ai.js?v=${versie}`), {}, {});
  assert.match(cache.headers.get("cache-control"), /immutable/);
});

test("ronde-ai: Kamer-pane volgt rustig menu, Terug zichtbaar", async () => {
  const js = await (await worker.fetch(
    new Request(`https://feesthal.test/ronde-ai.js?v=${versie}`), {}, {})).text();
  // Pane in de Leader-kaart, zichtbaarheid via .es-aan.
  assert.match(js, /pane\.parentElement!==kaart/);
  assert.match(js, /kaart\.appendChild\(pane\)/);
  assert.match(js, /pane\.classList\.remove\("hidden"\)/);
  assert.match(js, /p\.classList\.toggle\("es-aan",p===pane\)/);
  // Terug-balk echt tonen en menu weer terug bij Terug.
  assert.match(js, /terug\.style\.display=""/);
  assert.match(js, /menu\.style\.display=""/);
  // Menu-rij in dezelfde vorm als de andere onderwerpen.
  assert.match(js, /rs-titel">Kamer &amp; spelers/);
  assert.match(js, /Punt-eenheid, Henk, spelers en kamer op slot/);
});

test("ronde-ai: geen emoji-balk/koppen bij instellingen, menu bedienbaar", async () => {
  const js = await (await worker.fetch(
    new Request(`https://feesthal.test/ronde-ai.js?v=${versie}`), {}, {})).text();
  assert.match(js, /body\.rs-instellingen\[data-ingame\] #reactBar\{display:none!important\}/);
  assert.match(js, /lq-thema-groep/);
  assert.match(js, /stripEmoji/);
  // Feestdag-tip wijst naar de nieuwe plek van de punt-eenheid.
  assert.match(js, /bij Leader > Kamer & spelers/);
  // Niet-host kan het menu navigeren.
  assert.match(js, /#panel-admin \.rs-menu button/);
  assert.match(js, /b\.disabled=false/);
  // Henk-toggle alleen host.
  assert.match(js, /henkKnop\.disabled=!host/);
});
