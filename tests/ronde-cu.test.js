// Ronde CU — balken omhoog (afgeronde schermhoeken), geen clip,
// Even oefenen volledig in beeld.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cu: script cu, CU vóór AL in bundel",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230da/);
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cu.js?v=20261230da"),{})).text();
 assert.match(js,/cuCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
 const eind=lees("feesthal-eindblok.js");
 assert.ok(eind.indexOf("RONDE_CU_JS")<eind.indexOf("RONDE_AL_JS]"),
  "CU vóór AL, AL echt laatste");
});

test("cu: balken omhoog, 8px tussenruimte, geen overlap",()=>{
 const cu=lees("feesthal-ronde-cu.js");
 // menu 58 hoog, onderkant 12px boven schermrand
 assert.match(cu,/--cu-onder:max\(12px,env\(safe-area-inset-bottom/);
 assert.match(cu,/\[data-inroom\] \.tabs\{\s*top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\)\s*- 58px - var\(--cu-onder\)\)!important\}/);
 // emoji 62 hoog: top -128-onder => onderkant 8px boven menubalk-top
 assert.match(cu,/- 128px - var\(--cu-onder\)\)!important\}/);
 assert.match(cu,/--lq-balken-hoogte:140px!important/);
});

test("cu: oefenen vervangt visual+tip, goot rechts, niet afgekapt",()=>{
 const cu=lees("feesthal-ronde-cu.js");
 assert.match(cu,/#cmScherm1:has\(#bcOefen\) #coFeest,\s*#cmScherm1:has\(#bcOefen\) #cmTip\{display:none!important\}/);
 assert.match(cu,/#bcOefen\{margin:0 62px 0 0!important/);
 assert.match(cu,/overflow-y:auto!important/);
 assert.match(cu,/calc\(var\(--co-scherm\) - 22px\)/);
});
