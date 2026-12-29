// Ronde AU: professionele game feel / show-regie (client-only).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("ronde-au geserveerd en in pagina",async()=>{
 const pagina=await (await worker.fetch(new Request("https://x/"),{})).text();
 const m=pagina.match(/\/ronde-au\.js\?v=(20261229[a-z][a-z])/);
 assert.ok(m,"ronde-au script in pagina");
 const js=await (await worker.fetch(
  new Request("https://x/ronde-au.js?v="+m[1]),{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/auScorePop/);
 assert.match(js,/Henk/);
});

test("show-regie: lagen, spanning, podium, Henk, avond",()=>{
 const au=lees("feesthal-ronde-au.js");
 assert.match(au,/au-punch/);                 // tier 1 tik
 assert.match(au,/scoreLadder/);              // tier 2 score
 assert.match(au,/hartslag/);                 // spanning laatste 10s
 assert.match(au,/Nog tien seconden/);
 assert.match(au,/kanonnen/);                 // podium-kanonnen
 assert.match(au,/auSweep/);                  // spotlight-sweep
 assert.match(au,/SPEL_INTRO/);               // Henk presentator
 assert.match(au,/mrwhite/);
 assert.match(au,/auAvond/);                  // avondstippen
 assert.match(au,/prefers-reduced-motion/);
 assert.match(au,/feesthal-mute/);
 assert.match(au,/feesthal-tril/);
 // Alleen Franks 3 spellen in intro's, geen nieuwe spellen.
 assert.doesNotMatch(au,/startGame|gameId:/);
});
