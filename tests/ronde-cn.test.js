import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("cn: Meedoen met lege code opent codeveld, joint niet direct",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 const scripts=[...pagina.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230cs/,"bundel is enige script, lagenvolgorde in ronde-cs");
 assert.match(scripts.at(-1),/\/app\.js\?v=20261230cs/,"bundel is enige script, lagenvolgorde in ronde-cs");
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cn.js?v=20261230cs"),{})).text();
 assert.match(js,/cn-join-open/);
 assert.doesNotMatch(js,/speechSynthesis/);
 const cn=lees("feesthal-ronde-cn.js");
 assert.match(cn,/closest\?\.\("#join,#showJoin"\)/);
 assert.match(cn,/knop\.id==="join"&&geldig\(\)/);
 assert.match(cn,/stopImmediatePropagation/);
 assert.match(cn,/balk\.before\(box\)/);
 assert.match(cn,/preventScroll:true/);
 assert.match(cn,/Vul de kamercode in/);
});
