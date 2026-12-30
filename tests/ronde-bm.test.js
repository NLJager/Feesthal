import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
test("bm: geen overflow, toast in flow, podium rustig, versie ck",()=>{
 const bm=lees("feesthal-ronde-bm.js");
 for(const s of ["flex-wrap:wrap","overflow-x:clip","bm-toast-inflow",
   "fh-podium","#bjWhite","verhuis","max-width:100%"])
  assert.ok(bm.includes(s),"bm mist: "+s);
 assert.ok(!bm.includes("overflow-x:auto"),"bm mag geen scroll-rij terugbrengen");
 const eind=lees("feesthal-eindblok.js");
 assert.match(eind,/SCRIPT_VERSIE="20261230cn"/);
 assert.match(eind,/ronde-bm\.js\?v=20261230cn/);
 assert.match(eind,/\/ronde-bm\.js"\)return jsResponse\(RONDE_BM_JS/);
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.includes('"feesthal-ronde-bm.js"'),"bm in bouwvolgorde");
});

import vm from "node:vm";
test("bm: toast verhuist in flow, podiumklasse aan/uit",()=>{
 class El{
  constructor(id=""){this.id=id;this.children=[];this.parentElement=null;
   this.dataset={};this.offsetParent={};this._cls=new Set();
   this.classList={add:(...c)=>c.forEach(x=>this._cls.add(x)),
    remove:(...c)=>c.forEach(x=>this._cls.delete(x)),
    contains:c=>this._cls.has(c),
    toggle:(c,v)=>{v?this._cls.add(c):this._cls.delete(c);return !!v}};}
  get firstElementChild(){return this.children[0]||null}
  prepend(e){e.parentElement?.children.splice(
    e.parentElement.children.indexOf(e),1);
   e.parentElement=this;this.children.unshift(e)}
  appendChild(e){e.parentElement=this;this.children.push(e);return e}
 }
 const els={};
 for(const id of ["gameContent","lobby","setup","acToast","bjPodium"])
  els[id]=new El(id);
 els.acToast._cls.add("zichtbaar");
 const body=new El("body");body.dataset.ingame="1";
 body.appendChild(els.acToast);
 const document={body,head:new El("head"),
  createElement:()=>new El(),
  getElementById:id=>els[id]||null,
  querySelector:()=>null,querySelectorAll:()=>[],hidden:false};
 const sandbox={document,console,setInterval:()=>0,
  MutationObserver:class{observe(){}},state:{game:{id:"podium"}}};
 sandbox.window=sandbox;vm.createContext(sandbox);
 const src=lees("feesthal-ronde-bm.js")
  .match(/function rondeBmClient\(\)\{[\s\S]*\n\}\nconst RONDE_BM_JS/)[0]
  .replace(/\nconst RONDE_BM_JS$/,"");
 vm.runInContext(src+"\nrondeBmClient();",sandbox);
 assert.equal(els.acToast.parentElement,els.gameContent,
  "Henk-toast staat in de flow van het spelscherm, niet zwevend");
 assert.ok(els.acToast._cls.has("bm-toast-inflow"));
 assert.ok(body._cls.has("fh-podium"),"podiumklasse aan bij podium");
});
