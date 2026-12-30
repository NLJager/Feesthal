// Ronde CT — pijl naast Henk-tip, balken concentrisch.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("ct: script ct, CT vóór AL in bundel",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230cu/);
 const js=await(await worker.fetch(
  new Request("https://x/ronde-ct.js?v=20261230cu"),{})).text();
 assert.match(js,/ctCss/);
 assert.doesNotMatch(js,/speechSynthesis/);
 const eind=lees("feesthal-eindblok.js");
 assert.ok(eind.indexOf("RONDE_CT_JS")<eind.indexOf("RONDE_AL_JS]"),
  "CT vóór AL, AL echt laatste");
});

test("ct: pijl naast tip, oefenknop echt smaller",()=>{
 const ct=lees("feesthal-ronde-ct.js");
 assert.match(ct,/\.ru-switch\{top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 262px\)!important/);
 assert.match(ct,/#bcOefenOpen\{\s*width:calc\(100% - 62px\)!important/);
 assert.match(ct,/#cmTip\{margin-right:62px!important\}/);
});

test("ct: balken concentrisch 23-5-1=17",()=>{
 const ct=lees("feesthal-ronde-ct.js");
 assert.match(ct,/#reactBar,html body\[data-inroom\] \.tabs\{\s*border-radius:23px!important;padding:5px!important/);
 assert.match(ct,/#reactBar button,\s*html body\[data-inroom\] \.tabs button\.tab\{\s*border-radius:17px!important/);
});

test("ct: emoji-klik geeft regen, reduced motion gerespecteerd",()=>{
 const ct=lees("feesthal-ronde-ct.js");
 assert.match(ct,/ct-regen/);
 assert.match(ct,/@keyframes ctVal/);
 assert.match(ct,/prefers-reduced-motion: reduce/);
 assert.match(ct,/pointer-events:none/);
 assert.match(ct,/regenBezig>=2/);
});
