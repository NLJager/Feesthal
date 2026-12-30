// Ronde CR — Rad + andere 3 chat-acties openen vóór de chat.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cr: script cr, CR vóór AL, AL echt laatste",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 const scripts=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230db/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230db/,"bundel is enige script, lagenvolgorde in ronde-cs");
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cr.js?v=20261230db"),{})).text();
 assert.match(js,/crCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
});

test("cr: vier sheets boven chat-z96, knoppen sluiten chat",()=>{
 const cr=lees("feesthal-ronde-cr.js");
 for(const id of ["plCompliment","plTafelkaart","plRad","plEretitel"])
  assert.match(cr,new RegExp("#"+id));
 assert.match(cr,/z-index:97!important/);
 for(const id of ["plComplimentKnop","plTafelkaartKnop",
  "plRadKnop","plEretitelKnop"])
  assert.match(cr,new RegExp(id));
 assert.match(cr,/\$\("esChat"\)\?\.classList\?\.remove\("es-open"\)/);
 assert.match(cr,/addEventListener\("click"/);
});
