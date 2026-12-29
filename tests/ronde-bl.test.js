import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("bl: pixel-audit lobby/spel, versie ci",()=>{
 const bl=lees("feesthal-ronde-bl.js");
 for(const s of ["1.45fr","lqTafelBlad","panoStatus","ri-hints","fh-kort","place-items:center"])
  assert.ok(bl.includes(s),"bl mist: "+s);
 const eind=lees("feesthal-eindblok.js");
 assert.match(eind,/SCRIPT_VERSIE="20261229cl"/);
 assert.match(eind,/ronde-bl\.js\?v=20261229cl/);
});
