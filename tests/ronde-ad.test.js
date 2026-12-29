import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("ronde-ad geserveerd versie ay: foutgrens, lobby-spelers, teken-layout",async()=>{
 const js=await(await worker.fetch(new Request("https://feesthal.test/ronde-ad.js?v=20261229cb"),{},{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/adHerstel/);
 assert.match(js,/adSpelers/);
 assert.match(js,/Aan tafel \(/);
 assert.match(js,/lq-stoel/);
 assert.match(js,/data-tab/);
 assert.match(js,/ri-canvaswrap\{flex:1 1 0!important/);
 assert.match(js,/ri-zoom button\{width:36px/);
 assert.match(js,/vb-host button\{flex:1;min-height:40px/);
 assert.match(js,/#leave\{display:none/);
 const pagina=await(await worker.fetch(new Request("https://feesthal.test/"),{},{})).text();
 assert.match(pagina,/\/ronde-ad\.js\?v=20261229cb/);
 assert.doesNotMatch(pagina,/20261228ax/);
 const cache=await worker.fetch(new Request("https://feesthal.test/ronde-ad.js?v=20261229cb"),{},{});
 assert.match(cache.headers.get("cache-control"),/immutable/);
});

test("client-render laadt alle scripts, geen deelverzameling",()=>{
 const t=readFileSync(new URL("./client-render.test.js",import.meta.url),"utf8");
 assert.match(t,/matchAll\(\/<script src=/);
 assert.doesNotMatch(t,/"ronde-e"\]/);
});
