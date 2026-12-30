// Ronde DA: kamercode bovenaan, leesbaar boven toetsenbord.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("da: codevak vast bovenaan + eerste in startscherm",()=>{
 const src=lees("feesthal-ronde-da.js");
 assert.match(src,/position:fixed!important/);
 assert.match(src,/top:calc\(var\(--app-top,0px\) \+ 10px\)!important/);
 assert.match(src,/z-index:90!important/);
 assert.match(src,/insertBefore\(box,setup\.firstElementChild\)/);
 assert.doesNotMatch(src,/scrollIntoView/);
 // Draai de laag met een minimale DOM-stub.
 const kinderen=[{id:"karakter"},{id:"joinBox"}];
 const setup={get firstElementChild(){return kinderen[0]},
  insertBefore(box){const i=kinderen.indexOf(box);
   kinderen.splice(i,1);kinderen.unshift(box)}};
 const box=kinderen[1];
 const head={children:[],appendChild(e){this.children.push(e)}};
 const document={head,getElementById:id=>
   id==="joinBox"?box:id==="setup"?setup:null,
  createElement:()=>({id:"",textContent:""})};
 const fn=new Function("document",
  src.replace(/const RONDE_DA_JS=.*$/s,"")+";return rondeDaClient;");
 fn(document)();
 assert.equal(kinderen[0].id,"joinBox","codevak bovenaan startscherm");
 assert.match(head.children[0].textContent,/position:fixed/);
});

test("da: in bundel vóór AL, versie da, cz iPhone-knop mee",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-cz.js")
  <bouw.indexOf("feesthal-ronde-da.js"),"CZ vóór DA");
 assert.ok(bouw.indexOf("feesthal-ronde-da.js")
  <bouw.indexOf("feesthal-ronde-al.js"),"AL blijft laatste laag");
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230dc/);
 const app=await(await worker.fetch(
  new Request("https://x/app.js?v=20261230dc"),{})).text();
 assert.match(app,/daCss/);
 assert.match(app,/cz-fs-knop/,"iPhone-knop in dezelfde bundel");
 const los=await worker.fetch(
  new Request("https://x/ronde-da.js?v=20261230dc"),{});
 assert.equal(los.status,200);
});
