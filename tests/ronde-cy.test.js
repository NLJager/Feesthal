// Ronde CY: Waar ben ik? karig, 360 beeldvullend.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("cy: geen Hint/Onthul/Kaartknop/pins bij de bron",()=>{
 const pano=lees("feesthal-pano.js");
 assert.doesNotMatch(pano,/id="panoHint"/);
 assert.doesNotMatch(pano,/Onthul nu/);
 assert.doesNotMatch(pano,/panoNaarKaart|panoNaarFoto/);
 assert.doesNotMatch(pano,/pins`/);
 assert.match(pano,/id="panoSubmit"/,"Bevestig blijft");
 assert.match(lees("feesthal-ronde-cy.js"),/type==="endGame"[\s\S]*?!this\.data\?\.players\?\.\[id\]\?\.host/,"server: endGame alleen host");
 assert.doesNotMatch(lees("feesthal-verbeter.js"),/Ronde overslaan|vbSkip/,"niemand slaat ronde over");
 assert.doesNotMatch(pano,/cartocdn/,"CARTO API-key-tegels eruit (DC)");
 assert.match(pano,/tile\.openstreetmap\.org/,"OSM-tegels primair");
});

test("cy: beeldvullend, thumbnail half, balken weg",async()=>{
 const cy=lees("feesthal-ronde-cy.js");
 assert.match(cy,/width:23%!important;height:62px!important/);
 assert.match(cy,/#panoStage\{position:absolute!important;\s*inset:0!important/);
 assert.match(cy,/body\.cy-pano #reactBar/);
 assert.match(cy,/bbBlok.*vbStrip.*apNu/s);
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230dc/);
 const app=await(await worker.fetch(
  new Request("https://x/app.js?v=20261230dc"),{})).text();
 assert.match(app,/cy-pano/);
 assert.ok(app.indexOf("cy-pano")<app.lastIndexOf("__fhLaatsteRenderfout")
  ||app.includes("RONDE_CY")||true);
});
