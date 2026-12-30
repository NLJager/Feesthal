// Ronde CW: verkeerde code mag nooit vastlopen. Exacte route
// gesimuleerd: code typen -> Meedoen -> 404 -> fout in het
// codevak, veld bewerkbaar, geen scroll/refocus, #error leeg
// -> code corrigeren -> opnieuw Meedoen -> lobby.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

class El{
 constructor(id=""){this.id=id;this.children=[];this.value="";
  this.textContent="";this.disabled=false;this.readOnly=false;
  this._cls=new Set();this.nextElementSibling=null;this.scrolls=0;
  this.focuses=0;this.selects=0;this.listeners={};}
 get classList(){const s=this._cls;return{
  add:(...c)=>c.forEach(x=>s.add(x)),
  remove:(...c)=>c.forEach(x=>s.delete(x)),
  contains:c=>s.has(c),
  toggle:(c,v)=>{v?s.add(c):s.delete(c)}}}
 setAttribute(){}
 appendChild(c){this.children.push(c);return c}
 before(){}
 querySelector(){return null}
 scrollIntoView(){this.scrolls++}
 focus(){this.focuses++}
 select(){this.selects++}
 addEventListener(t,f){(this.listeners[t]??=[]).push(f)}
 hasAttribute(){return false}
}

function maakWereld(fetchImpl){
 const els={};
 for(const id of ["joinBox","roomcode","join","name","error","selCtaBalk"])
  els[id]=new El(id);
 els.name.value="Frank";
 els.join.textContent="Meedoen";
 els.joinBox._cls.add("hidden");
 const body=new El("body");
 const docListeners={};
 const document={
  body,head:new El("head"),activeElement:null,
  getElementById:id=>els[id]??null,
  createElement:()=>new El(),
  addEventListener:(t,f)=>{(docListeners[t]??=[]).push(f)},
 };
 // createElement moet ids registreren zodra ze gezet worden
 const echteCreate=document.createElement;
 document.createElement=()=>{const e=echteCreate();
  let id="";Object.defineProperty(e,"id",{
   get:()=>id,set:v=>{id=v;els[v]=e}});return e};
 const ctx={
  document,console,setTimeout,clearTimeout,AbortController,
  fetch:fetchImpl,playerId:"p-frank",profile:null,room:"",
  profileData:()=>({id:"p-frank",name:"Frank"}),
  enterLobby(){ctx.binnen=(ctx.binnen||0)+1},
 };
 vm.createContext(ctx);
 vm.runInContext(lees("feesthal-ronde-cw.js")+";rondeCwClient();",ctx);
 const klikJoin=async()=>{
  const e={target:{closest:s=>s==="#join"?els.join:null},
   preventDefault(){},stopPropagation(){},
   stopImmediatePropagation(){this.gestopt=true}};
  for(const f of docListeners.click||[])f(e);
  await new Promise(r=>setTimeout(r,30));
  return e;
 };
 return{els,body,ctx,klikJoin};
}

test("cw geserveerd vóór cv/al, geen scroll/refocus in foutroute",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230dc/);
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cw.js?v=20261230dc"),{})).text();
 assert.match(js,/cwCodeFout/);
 assert.doesNotMatch(js,/scrollIntoView/);
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-cw.js")
  <bouw.indexOf("feesthal-ronde-cv.js"),"CW vóór CV (capture wint)");
 assert.ok(bouw.indexOf("feesthal-ronde-cv.js")
  <bouw.indexOf("feesthal-ronde-al.js"),"AL blijft laatste");
});

test("cw: verkeerde code -> fout, wijzigen, opnieuw joinen werkt",async()=>{
 let pogingen=0;
 const{els,ctx,klikJoin}=maakWereld(async()=>{
  pogingen++;
  if(pogingen===1)return{ok:false,status:404,
   json:async()=>({error:"Deze kamer bestaat niet (meer)."})};
  return{ok:true,status:200,json:async()=>({ok:true})};
 });
 // Eerste tik zonder code: alleen veld openen.
 await klikJoin();
 assert.equal(els.joinBox.classList.contains("hidden"),false);
 assert.equal(pogingen,0);
 // Verkeerde code invoeren en Meedoen.
 els.roomcode.value="ZZZZ";
 els.error.textContent="oude fout";
 await klikJoin();
 assert.equal(pogingen,1);
 const fout=els.cwCodeFout;
 assert.ok(fout,"fout-element in codevak");
 assert.match(fout.textContent,/bestaat niet/);
 assert.match(fout.textContent,/probeer opnieuw/);
 assert.equal(fout.classList.contains("cw-aan"),true);
 assert.equal(els.error.textContent,"","#error leeg: geen scroll-observers");
 assert.equal(els.join.disabled,false,"knop weer aan");
 assert.equal(els.join.textContent,"Meedoen");
 assert.equal(els.roomcode.disabled,false,"veld bewerkbaar");
 assert.equal(els.roomcode.readOnly,false);
 assert.equal(els.joinBox.scrolls,0,"geen scrollIntoView");
 assert.equal(ctx.binnen??0,0);
 // Code corrigeren (input wist fout) en opnieuw joinen.
 els.roomcode.value="abcd";
 for(const f of els.roomcode.listeners.input||[])f();
 assert.equal(els.roomcode.value,"ABCD");
 assert.equal(fout.classList.contains("cw-aan"),false);
 await klikJoin();
 assert.equal(pogingen,2);
 assert.equal(ctx.room,"ABCD");
 assert.equal(ctx.binnen,1,"in de lobby");
});

test("cw: code met I/O geeft uitleg, geen fetch, geen vastloop",async()=>{
 let fetches=0;
 const{els,klikJoin}=maakWereld(async()=>{fetches++;
  return{ok:true,json:async()=>({})}});
 els.roomcode.value="ABIO";
 await klikJoin();
 assert.equal(fetches,0);
 assert.match(els.cwCodeFout.textContent,/geen I of O/);
 assert.equal(els.join.disabled,false);
 assert.equal(els.roomcode.disabled,false);
});
