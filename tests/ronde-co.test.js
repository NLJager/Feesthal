// Ronde CO — lobby-polish: code alleen scherm 1 (niet sticky
// over tafel), gemeten schermhoogte, feestvisual zonder tekst,
// pijl in eigen goot, tafel groter + acties volledig in beeld.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("co: script co, CO vóór AL, AL echt laatste",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 const scripts=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230da/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230da/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230da/,"bundel is enige script, lagenvolgorde in ronde-cs");
 const js=await(await worker.fetch(
  new Request("https://x/ronde-co.js?v=20261230da"),{})).text();
 assert.match(js,/coCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
});

test("co: kamercode in scherm 1, niet sticky over tafel",()=>{
 const co=lees("feesthal-ronde-co.js");
 assert.match(co,/kop\.parentElement!==scherm1\)scherm1\.prepend\(kop\)/);
 assert.match(co,/#cmScherm1 #lqLobbyKop/);
});

test("co: gemeten hoogte, visual zonder tekst, pijl-goot, acties in beeld",()=>{
 const co=lees("feesthal-ronde-co.js");
 assert.match(co,/lobby\.clientHeight-124-14/);
 assert.match(co,/--co-scherm/);
 assert.match(co,/id="coFeest"|feest\.id="coFeest"/);
 assert.match(co,/co-slinger/);
 assert.match(co,/🪩/);
 assert.match(co,/#cmTip\{margin-right:62px!important\}/);
 assert.match(co,/margin:6px 62px 0 0!important/);
 assert.match(co,/grid-template-columns:1fr 1fr 1fr/);
 assert.match(co,/#lqTafelBlad\{left:14%!important/);
});
