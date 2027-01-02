// Ronde DC: Apple-lobby safe-area, Henk stil tijdens spel,
// kaart OSM i.p.v. CARTO API-key, Mapillary beweging.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("dc: lobby-schermen rekenen met safe-area als de balken",()=>{
 const dc=lees("feesthal-ronde-dc.js");
 assert.match(dc,/--lq-balken-hoogte:calc\(128px \+ var\(--cu-onder,12px\)\)/);
 assert.match(dc,/height:calc\(var\(--co-scherm\) - 10px - var\(--cu-onder,12px\)\)/);
 assert.match(dc,/padding-bottom:calc\(148px \+ var\(--cu-onder,12px\)\)/);
 assert.match(dc,/clip-path:inset\(0 0 calc\(122px \+ var\(--cu-onder,12px\)\) 0\)/);
 // Rekensom: Android cu=12 -> scherm lobbyH-160 (ongewijzigd),
 // iPhone cu=34 -> lobbyH-182; clearance boven emoji-balk 20px.
 for(const cu of [12,34]){
  const lobbyH=800,S=lobbyH-148-cu;
  assert.equal(S,lobbyH-(cu===12?160:182));
 }
});

test("dc: Henk geen tips/messages tijdens het spelen",()=>{
 assert.match(lees("feesthal-ronde-au.js"),
  /function henk\(sleutel,tekst,ms\)\{\s*\/\/ DC[^\n]*\n\s*if\(document\.body\.hasAttribute\("data-ingame"\)\)return;/);
 assert.match(lees("feesthal-ronde-ax.js"),/const aan=false;/);
 assert.doesNotMatch(lees("feesthal-ronde-bi.js"),/Kijk elkaar even aan/);
 assert.doesNotMatch(lees("feesthal-ronde-bb.js"),/Henk is onder de indruk/);
 assert.match(lees("feesthal-ronde-z.js"),/if\(d\.game\)return false;/);
 assert.match(lees("feesthal-ronde-bd.js"),/&&!this\.data\.game\)\{/);
 assert.match(lees("feesthal-ronde-cy.js"),/#axGeoTip/);
});

test("dc: kaart OSM primair, geen CARTO, laadindicatie tot tegel",()=>{
 const pano=lees("feesthal-pano.js");
 assert.doesNotMatch(pano,/cartocdn/);
 const osm=pano.indexOf("tile.openstreetmap.org");
 const de=pano.indexOf("tile.openstreetmap.de");
 assert.ok(osm>0&&de>osm,"OSM primair, .de fallback");
 assert.match(pano,/tegels\.on\("tileload"/);
 assert.match(pano,/P\.map\.removeLayer\(tegels\)/);
 assert.match(pano,/openstreetmap\.org\/copyright/);
});

test("dc: Mapillary beweging, deadline, geen stilstaand beeld",()=>{
 const pano=lees("feesthal-pano.js");
 assert.doesNotMatch(pano,/on\("load",meld\)/);
 assert.match(pano,/querySelector\("canvas"\)/);
 assert.match(pano,/const deadline=Date\.now\(\)\+10000/);
 assert.match(pano,/minWidth:60,maxWidth:170/);
 assert.match(pano,/bearing:false/);
 assert.match(pano,/trackResize:true/);
 assert.match(pano,/perSequence/); // DM: sequence-eis i.p.v. buur binnen 80m
 const cy=lees("feesthal-ronde-cy.js");
 assert.match(cy,/max-width:calc\(100% - 122px\)/);
 assert.match(cy,/mapillary-attribution-container/);
});

test("dc: in bundel vóór AL, versie dc",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-db.js")
  <bouw.indexOf("feesthal-ronde-dc.js"),"DB vóór DC");
 assert.ok(bouw.indexOf("feesthal-ronde-dc.js")
  <bouw.indexOf("feesthal-ronde-al.js"),"AL blijft laatste laag");
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230dc/);
 const app=await(await worker.fetch(
  new Request("https://x/app.js?v=20261230dc"),{})).text();
 assert.match(app,/dcCss/);
 assert.doesNotMatch(app,/speechSynthesis/);
 const los=await worker.fetch(
  new Request("https://x/ronde-dc.js?v=20261230dc"),{});
 assert.equal(los.status,200);
});
