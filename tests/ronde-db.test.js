// Ronde DB: codevak compact + sluitbaar, blokkeert niks eronder.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("db: compacte balk, sluitknop sluit en geeft scherm terug",()=>{
 const src=lees("feesthal-ronde-db.js");
 assert.match(src,/flex-direction:row!important/);
 assert.match(src,/#joinBox h2\{\s*display:none!important\}/);
 assert.match(src,/dbSluit/);
 assert.doesNotMatch(src,/scrollIntoView/);
 // DOM-stub: draai de laag, klik ✕, controleer terugstand.
 const klassen=new Set(["rz-join-open","cm-join-open","cn-join-open"]);
 const body={classList:{
   add:(...c)=>c.forEach(x=>klassen.add(x)),
   remove:(...c)=>c.forEach(x=>klassen.delete(x)),
   contains:c=>klassen.has(c)},
  hasAttribute:()=>false};
 let geblurd=false;
 const veld={blur(){geblurd=true}};
 const boxKlassen=new Set();
 const box={children:[],appendChild(e){this.children.push(e)},
  classList:{add:c=>boxKlassen.add(c),remove:c=>boxKlassen.delete(c)}};
 const head={children:[],appendChild(e){this.children.push(e)}};
 const listeners={};
 const document={head,body,activeElement:veld,
  getElementById:id=>id==="joinBox"?box:id==="roomcode"?veld:null,
  createElement:()=>({id:"",type:"",textContent:"",title:"",
   setAttribute(){},addEventListener(t,f){listeners[t]=f}}),
  addEventListener(t,f){listeners["doc:"+t]=f}};
 const fn=new Function("document",
  src.replace(/const RONDE_DB_JS=.*$/s,"")+";return rondeDbClient;");
 fn(document)();
 assert.equal(box.children.length,1,"sluitknop in codevak");
 assert.equal(box.children[0].textContent,"✕");
 listeners.click({preventDefault(){},stopPropagation(){},
  stopImmediatePropagation(){}});
 assert.equal(klassen.size,0,"join-open klassen weg na sluiten");
 assert.ok(boxKlassen.has("hidden"),"codevak verborgen na sluiten");
 assert.ok(geblurd,"toetsenbord weg na sluiten");
});

test("db: in bundel vóór AL, versie db",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-da.js")
  <bouw.indexOf("feesthal-ronde-db.js"),"DA vóór DB");
 assert.ok(bouw.indexOf("feesthal-ronde-db.js")
  <bouw.indexOf("feesthal-ronde-al.js"),"AL blijft laatste laag");
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230db/);
 const app=await(await worker.fetch(
  new Request("https://x/app.js?v=20261230db"),{})).text();
 assert.match(app,/dbCss/);
 assert.match(app,/dbSluit/);
 const los=await worker.fetch(
  new Request("https://x/ronde-db.js?v=20261230db"),{});
 assert.equal(los.status,200);
});
