// Ronde AS: functies alles, telefoon-only, geen TV-modus.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("ronde-as geserveerd",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.includes("feesthal-ronde-as.js"));
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/ronde-as\.js\?v=20261229[a-z][a-z]/);
 const js=await(await worker.fetch(new Request("https://x/ronde-as.js?v=20261229ci"),{})).text();
 assert.match(js,/Extra aan tafel/);
});

test("geen TV-modus, puur telefoon",()=>{
 const as=lees("feesthal-ronde-as.js");
 assert.match(as,/searchParams\.delete\("tv"\)/);
 assert.match(as,/rcTvOpen/);
 assert.match(as,/geen tv nodig/);
 assert.doesNotMatch(as,/\?tv=1/);
});

test("extra functies zonder extra serververbruik",()=>{
 const as=lees("feesthal-ronde-as.js");
 for(const s of ["Statistieken","Avondalbum","Eigen woorden",
  "Toegankelijkheid","Henk de Hausmeister","Deel uitnodiging",
  "navigator.share","localStorage","prefers-reduced-motion"])
  assert.ok(as.includes(s),s);
 assert.doesNotMatch(as,/fetch\(/);
});
