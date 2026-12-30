// Ronde CQ — Extra-balk weg, pijl/puntjes vrij, pixel-perfect lobby.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cq: script cq, CQ vóór AL, AL echt laatste",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 const scripts=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230cs/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230cs/,"bundel is enige script, lagenvolgorde in ronde-cs");
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cq.js?v=20261230cs"),{})).text();
 assert.match(js,/cqCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
});

test("cq: Extra-balk weg bij bron en als vangnet",()=>{
 assert.match(lees("feesthal-ronde-as.js"),/zetKnop=\(\)=>\{return; \/\/ CQ/);
 const cq=lees("feesthal-ronde-cq.js");
 assert.match(cq,/#asKnop\{display:none!important\}/);
 assert.match(cq,/\$\("asKnop"\)\?\.remove\(\)/);
});

test("cq: pijl in goot, inhoud houdt 62px vrij, tekst past",()=>{
 const cq=lees("feesthal-ronde-cq.js");
 assert.match(cq,/\.ru-switch\{top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 222px\)!important/);
 assert.match(cq,/#cmTip,#cmScherm1>button\{margin-right:62px!important\}/);
 assert.match(cq,/grid-template-columns:repeat\(3,minmax\(0,1fr\)\)!important/);
 assert.match(cq,/border-radius:24px!important/);
});
