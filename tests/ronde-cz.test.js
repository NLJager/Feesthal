// Ronde CZ: iPhone fullscreen-knop gekoppeld aan uitleg.
// Alleen Apple ziet knop/uitleg; Android houdt echte fullscreen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

// Minimale DOM-stub om de clientlaag echt te draaien.
function fakeDom({ua,kanFs,standalone}){
 class El{
  constructor(tag){this.tagName=tag;this.children=[];this.className="";
   this.id="";this.textContent="";this.innerHTML="";this.listeners={};
   this.classList={_s:new Set(),
    add:c=>this.classList._s.add(c),
    remove:c=>this.classList._s.delete(c),
    contains:c=>this.classList._s.has(c)};}
  appendChild(k){this.children.push(k);return k}
  setAttribute(k,v){this[k]=v}
  addEventListener(k,f){(this.listeners[k]??=[]).push(f)}
  querySelector(sel){
   const cls=sel.startsWith(".")?sel.slice(1):null;
   const zoek=el=>el.children.find(c=>
    (cls&&c.className.split(" ").includes(cls))||zoek(c));
   return zoek(this)||null;}
  click(){(this.listeners.click||[]).forEach(f=>f({target:this}))}
 }
 const brand=new El("header");brand.className="brand";
 const codeBar=new El("div");codeBar.id="codeBar";
 const head=new El("head"),body=new El("body");
 const sluitKnop=new El("button");sluitKnop.className="cz-fs-sluit";
 const document={
  fullscreenEnabled:kanFs,
  documentElement:{requestFullscreen:kanFs?()=>{}:undefined},
  head,body,
  createElement:t=>{const e=new El(t);
   if(t==="div")e.querySelector=s=>s===".cz-fs-sluit"?sluitKnop:null;
   return e;},
  querySelector:s=>s===".brand"?brand:null,
  getElementById:id=>id==="codeBar"?codeBar:null,
  addEventListener:()=>{},hidden:false};
 const navigator={userAgent:ua,platform:"",maxTouchPoints:5,
  standalone:!!standalone};
 const window={matchMedia:()=>({matches:!!standalone})};
 return {document,navigator,window,brand,codeBar,body,sluitKnop};
}
function draai(env){
 const src=lees("feesthal-ronde-cz.js")
  .replace(/const RONDE_CZ_JS=.*$/s,"");
 const fn=new Function("document","navigator","window","setInterval",
  src+";return rondeCzClient;");
 fn(env.document,env.navigator,env.window,()=>0)();
}

test("cz: iPhone krijgt knop + overlay Delen -> beginscherm",()=>{
 const env=fakeDom({ua:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)",
  kanFs:false});
 draai(env);
 const knop=env.brand.querySelector(".cz-fs-knop");
 assert.ok(knop,"knop in merkrij op iPhone");
 assert.ok(env.codeBar.querySelector(".cz-fs-knop"),
  "knop in codebalk in de kamer");
 const overlay=env.body.children.find(e=>e.id==="czFsOverlay");
 assert.ok(overlay,"overlay gebouwd");
 assert.match(overlay.innerHTML,/Delen/);
 assert.match(overlay.innerHTML,/Zet op beginscherm/);
 assert.match(overlay.innerHTML,/Voeg toe/);
 knop.click();
 assert.ok(overlay.classList.contains("cz-open"),"knop opent uitleg");
 env.sluitKnop.click();
 assert.ok(!overlay.classList.contains("cz-open"),"sluiten werkt");
});

test("cz: Android en standalone zien niets, echte fullscreen blijft",()=>{
 const android=fakeDom({ua:"Mozilla/5.0 (Linux; Android 14)",
  kanFs:true});
 draai(android);
 assert.equal(android.brand.querySelector(".cz-fs-knop"),null);
 assert.equal(android.body.children.length,0,"geen overlay op Android");
 const thuis=fakeDom({ua:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)",
  kanFs:false,standalone:true});
 draai(thuis);
 assert.equal(thuis.brand.querySelector(".cz-fs-knop"),null,
  "vanaf beginscherm al schermvullend, geen knop nodig");
 // Android-route onaangeroerd: echte Fullscreen API in eenscherm.
 assert.match(lees("feesthal-eenscherm.js"),/requestFullscreen/);
});

test("cz: in bundel vóór AL, versie cz live-route",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-cz.js")<
  bouw.indexOf("feesthal-ronde-al.js"),"AL blijft laatste laag");
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230db/);
 const app=await(await worker.fetch(
  new Request("https://x/app.js?v=20261230db"),{})).text();
 assert.match(app,/cz-fs-knop/);
 assert.match(app,/Zet op beginscherm/);
 const los=await worker.fetch(
  new Request("https://x/ronde-cz.js?v=20261230db"),{});
 assert.equal(los.status,200);
});
