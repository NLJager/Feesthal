// Ronde CX: join-freeze (toast-pingpong observer-lus) + performance.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cx: toast-verhuis idempotent, geen firstChild-eis (join-freeze)",async()=>{
 const bm=lees("feesthal-ronde-bm.js");
 // Oorzaak: meerdere toasts vochten om firstChild -> prepend-lus
 // via MutationObserver zodra Henk-groet verscheen bij join.
 assert.doesNotMatch(bm,/firstElementChild!==el/);
 assert.match(bm,/if\(el\.parentElement!==d\)d\.prepend\(el\)/);
 assert.match(bm,/bmBezig/);
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230cy/);
});

test("cx performance: geen body.innerText in observers/ticks",()=>{
 for(const f of ["feesthal-ronde-bi.js","feesthal-ronde-bj.js"]){
  const src=lees(f);
  assert.doesNotMatch(src,/document\.body\.innerText/,
   f+" leest geen hele pagina meer");
 }
 const bi=lees("feesthal-ronde-bi.js");
 assert.match(bi,/addedNodes/,"Henk-motief alleen op nieuwe nodes");
 const bk=lees("feesthal-ronde-bk.js");
 assert.match(bk,/observe\(bkGrid/,"BK observeert alleen avatarGrid");
});
