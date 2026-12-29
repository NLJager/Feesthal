import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("bk: pixel-perfect Apple-clean feestelijk, versie ch",()=>{
 const bk=lees("feesthal-ronde-bk.js");
 for(const s of ["es-fs-knop","place-items:center","inset 0 0 0 1px",
  "SF Pro","backdrop-filter:blur(18px)","Drakentemmer","Nieuwe spelavond",
  "avatarGrid","selCtaBalk","prefers-reduced-motion"])
  assert.ok(bk.includes(s),"bk mist: "+s);
 const eind=lees("feesthal-eindblok.js");
 assert.match(eind,/SCRIPT_VERSIE="20261229ch"/);
 assert.match(eind,/ronde-bk\.js\?v=20261229ch/);
 assert.match(eind,/\/ronde-bk\.js.*RONDE_BK_JS/);
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-bj.js")<bouw.indexOf("feesthal-ronde-bk.js"));
 assert.ok(bouw.indexOf("feesthal-ronde-bk.js")<bouw.indexOf("feesthal-eindblok.js"));
});
