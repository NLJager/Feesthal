import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("bj: 20 punten zichtbaar/werkend client-side, versie cf",()=>{
 const bj=lees("feesthal-ronde-bj.js");
 for(const s of ["QR schermvullend","wakeLock","Bankstoel","Spookstoel",
  "Henk de Hausmeister","Snel","Aan tafel","Tot sluitingstijd",
  "Stemfiche","Revanche","Avondstand","Rustig aan tafel",
  "Klaar-poort","slechtste naar beste","300","200","100",
  "Achterblijver","Zekerheidsfiche","Hint-bewijsbord","Warm-signaal",
  "Tekenaar-bonus plafond","Punten =","Geluidswoordenboek",
  "stilte-pocket","Muziek alleen bij de host","Tril-taal",
  "Even vastgelopen","Bijna-raak","feesthal-mute","send(\"chat\""])
  assert.ok(bj.includes(s),"bj mist: "+s);
 const eind=lees("feesthal-eindblok.js");
 assert.match(eind,/SCRIPT_VERSIE="20261230cp"/);
 assert.match(eind,/ronde-bj\.js\?v=20261230cp/);
 assert.match(eind,/\/ronde-bj\.js.*RONDE_BJ_JS/);
 // BJ is laatste laag na BI in bouwvolgorde
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-bi.js")<bouw.indexOf("feesthal-ronde-bj.js"));
 assert.ok(bouw.indexOf("feesthal-ronde-bj.js")<bouw.indexOf("feesthal-eindblok.js"));
});
test("bj guard: geen robotstem in gebouwde src/index.js of onderdelen",()=>{
 const gebouwd=readFileSync(new URL("../src/index.js",import.meta.url),"utf8");
 assert.doesNotMatch(gebouwd,/speechSynthesis|SpeechSynthesisUtterance/);
 for(const f of ["feesthal-ronde-bi.js","feesthal-ronde-bj.js",
  "feesthal-ronde-d.js","feesthal-ronde-as.js"])
  assert.doesNotMatch(lees(f),/speechSynthesis|SpeechSynthesisUtterance/,f);
});
