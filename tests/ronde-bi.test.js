import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("bi: geen robotstem meer",()=>{
 for(const f of ["feesthal-ronde-d.js","feesthal-ronde-as.js"])
  assert.doesNotMatch(lees(f),/SpeechSynthesisUtterance|speechSynthesis\.speak/);
 assert.doesNotMatch(lees("feesthal-ronde-bi.js"),/speechSynthesis|SpeechSynthesisUtterance/);
 assert.doesNotMatch(lees("feesthal-ronde-d.js"),/rdMix-stem|🎙️ Stem/);
});
test("bi: 20 punten bedraad, versie cf",()=>{
 const bi=lees("feesthal-ronde-bi.js");
 for(const s of ["Avondstand","Tafelreeks","Rustige modus","Ontspannen",
  "Thema-pakketten","Grijs-uitdaging","Blink","Clue-les","Afstandsband",
  "Deel uitslag","Niemand eruit","Letters tekenen","Superlatief",
  "Finale-ronde","Laatkomer","Streak","Like dit moment"])
  assert.match(bi,new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")));
 assert.match(lees("feesthal-eindblok.js"),/ronde-bi\.js\?v=20261229cl/);
 assert.match(lees("feesthal-eindblok.js"),/RONDE_BI_JS/);
});
