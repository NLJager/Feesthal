import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/index.js";

test("ronde-ae lobby-borging versie ba: stoelen, tab-sync, één uitgang",async()=>{
 const js=await(await worker.fetch(new Request("https://feesthal.test/ronde-ae.js?v=20261228bh"),{},{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/aeLobby/);
 assert.match(js,/aeTabSync/);
 assert.match(js,/MutationObserver/);
 assert.match(js,/Verlaten/);
 assert.match(js,/lq-stoel/);
 assert.match(js,/adSpelers/);
 const pagina=await(await worker.fetch(new Request("https://feesthal.test/"),{},{})).text();
 assert.match(pagina,/\/ronde-ae\.js\?v=20261228bh/);
 assert.doesNotMatch(pagina,/20261228az/);
});
