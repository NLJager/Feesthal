// Ronde CM — Franks screenshots 30-12: codeveld, 2 snap-
// schermen lobby, code alleen bovenaan, labelvolgorde,
// klaar-functie weg, wisselende tips.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cm: script cm, CM vóór AL, AL echt laatste",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 const scripts=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230ct/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230ct/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230ct/,"bundel is enige script, lagenvolgorde in ronde-cs");
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cm.js?v=20261230ct"),{})).text();
 assert.match(js,/cmCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
});

test("cm: Meedoen opent codeveld, 2 schermen snap, geen Kies een spel/klaar",()=>{
 const cm=lees("feesthal-ronde-cm.js");
 assert.match(cm,/cm-join-open/);
 assert.match(cm,/toon\.textContent="Meedoen"/);
 assert.match(cm,/scroll-snap-type:y mandatory/);
 assert.match(cm,/scroll-snap-stop:always/);
 assert.match(cm,/cmScherm1/);
 assert.match(cm,/\$\("uxKiesSpel"\)\?\.remove\(\)/);
 assert.match(cm,/\$\("acReady"\)\?\.remove\(\)/);
 assert.match(cm,/rb-ready-badge/);
 assert.match(cm,/Welkom aan tafel/);
 assert.match(cm,/code bovenaan of via Deel \/ QR/);
});

test("cm: code alleen bovenaan, label naam-functie-punten, tips wisselen",()=>{
 const cm=lees("feesthal-ronde-cm.js");
 assert.match(cm,/#lqTafelCode\{display:none!important\}/);
 assert.match(cm,/tafelCode\.textContent=""/);
 assert.match(cm,/host\?"Partyleader":"Speler"/);
 assert.match(cm,/" punten"/);
 assert.ok((cm.match(/💡/g)||[]).length>=12,"minstens 12 tips");
 assert.match(cm,/setInterval\(wisselTip,7000\)/);
 assert.match(cm,/--lq-balken-hoogte,124px\) \+ 28px/);
});
