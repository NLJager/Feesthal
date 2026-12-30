import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("bn: sanity, overbodige balken/tekst/chips weg, versie ck",()=>{
 const bn=lees("feesthal-ronde-bn.js");
 for(const s of ["#apStappen","#apNu",".bi-balk",".bj-balk",
   ".bi-banner",".bj-banner",".bj-regel","#rnFeest .rn-sub",
   ".rs-sub","rb-info-knop","display:none!important"])
  assert.ok(bn.includes(s),"bn mist: "+s);
 const eind=lees("feesthal-eindblok.js");
 assert.match(eind,/SCRIPT_VERSIE="20261230cq"/);
 assert.match(eind,/ronde-bn\.js\?v=20261230cq/);
 assert.match(eind,/\/ronde-bn\.js"\)return jsResponse\(RONDE_BN_JS/);
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.includes('"feesthal-ronde-bn.js"'),"bn in bouwvolgorde");
 assert.ok(bouw.indexOf('"feesthal-ronde-bn.js"')>
  bouw.indexOf('"feesthal-ronde-bm.js"'),"bn na bm");
});
