// Ronde AX: 44px raakvlakken, gedeelde AudioContext,
// album als afbeelding, Henk geo-checklist. Client-only.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("ronde-ax geserveerd met versie bt",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.includes("feesthal-ronde-ax.js"));
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/ronde-ax\.js\?v=20261230cm/);
 const js=await(await worker.fetch(
  new Request("https://x/ronde-ax.js?v=20261230cm"),{})).text();
 assert.match(js,/Avondalbum/);
 assert.match(js,/__name/);
});

test("raakvlakken 44px en focus-ring",()=>{
 const ax=lees("feesthal-ronde-ax.js");
 assert.match(ax,/pointer:coarse/);
 assert.match(ax,/min-height:44px/);
 assert.match(ax,/min-width:44px/);
 assert.match(ax,/focus-visible/);
});

test("gedeelde AudioContext met unlock bij tik",()=>{
 const ax=lees("feesthal-ronde-ax.js");
 assert.match(ax,/__axAudioPatch/);
 assert.match(ax,/gedeeld\.state!=="closed"/);
 assert.match(ax,/pointerdown/);
 assert.match(ax,/visibilitychange/);
});

test("album-afbeelding delen met download-fallback",()=>{
 const ax=lees("feesthal-ronde-ax.js");
 assert.match(ax,/1080/);
 assert.match(ax,/canShare/);
 assert.match(ax,/feesthal-avondalbum\.png/);
 assert.match(ax,/AbortError/);
 assert.doesNotMatch(ax,/fetch\(/);
});

test("Henk geo-checklist alleen tijdens geo-ronde",()=>{
 const ax=lees("feesthal-ronde-ax.js");
 assert.match(ax,/GEO_TIPS/);
 assert.match(ax,/kentekens/);
 assert.match(ax,/g\.id==="pano"\|\|g\.id==="geo"/);
 assert.doesNotMatch(ax,/tv=1/);
});
