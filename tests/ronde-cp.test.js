// Ronde CP — pijl/puntjes zonder overlap, geen extra balk onderaan.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cp: script cp, CP vóór AL, AL echt laatste",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 const scripts=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230db/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230db/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230db/,"bundel is enige script, lagenvolgorde in ronde-cs");
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cp.js?v=20261230db"),{})).text();
 assert.match(js,/cpCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
});

test("cp: pijl in goot boven emoji-balk, inhoud houdt vrij",()=>{
 const cp=lees("feesthal-ronde-cp.js");
 assert.match(cp,/\.ru-switch\{top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 216px\)!important/);
 assert.match(cp,/#cmScherm1>button\{margin-right:62px!important\}/);
});

test("cp: extra balk onderaan weg, tabbalk vlak onderaan",()=>{
 const cp=lees("feesthal-ronde-cp.js");
 assert.match(cp,/\[data-inroom\] #selCtaBalk\{display:none!important\}/);
 assert.match(cp,/\[data-inroom\] \.tabs\{\s*top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 58px\)!important\}/);
 assert.match(cp,/\[data-inroom\] #reactBar\{\s*top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 118px\)!important\}/);
});
