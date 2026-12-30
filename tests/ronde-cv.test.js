// Ronde CV: verkeerde code wijzigen, join-vastloop, kamerthema.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { FeesthalRoom } from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

class FakeStorage{
 values=new Map();alarm=null;
 async get(k){return this.values.get(k)??null}
 async put(k,v){this.values.set(k,structuredClone(v))}
 async delete(k){this.values.delete(k)}
 async setAlarm(w){this.alarm=w}
 async deleteAlarm(){this.alarm=null}
}
class FakeSocket{
 constructor(){this.sent=[];this.attachment=null}
 serializeAttachment(a){this.attachment=a}
 deserializeAttachment(){return this.attachment}
 send(raw){this.sent.push(JSON.parse(raw))}
}
globalThis.WebSocketPair=class{
 constructor(){this[0]=new FakeSocket();this[1]=new FakeSocket()}
};
const EchteResponse=globalThis.Response;
if(!globalThis.__cvResponse){
 globalThis.__cvResponse=true;
 globalThis.Response=class extends EchteResponse{
  constructor(body,init={}){
   if(init.status===101){super(body,{...init,status:200});this._status=101}
   else super(body,init);
  }
  get status(){return this._status??super.status}
 };
}
async function maakKamer(){
 const storage=new FakeStorage(),sockets=[];
 const ctx={storage,sockets,blockConcurrencyWhile:fn=>fn(),
  acceptWebSocket(ws){sockets.push(ws)},
  getWebSockets:()=>sockets,waitUntil(){}};
 const room=new FeesthalRoom(ctx,{});
 await room.ready;
 await room.fetch(new Request("https://room/create",{
  method:"POST",headers:{"content-type":"application/json"},
  body:JSON.stringify({hostId:"p1",code:"TEST"})}));
 return{room,sockets};
}
const join=(room,id,naam)=>room.fetch(new Request(
 "https://room/ws?id="+id+"&name="+naam+"&avatar=captain&color=%23111111"));

test("cv geserveerd, start oranje, kamer volgt host, code-fout herstelbaar",async()=>{
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230dc/);
 const js=await(await worker.fetch(
  new Request("https://x/ronde-cv.js?v=20261230dc"),{})).text();
 assert.match(js,/zetThema\("oranje"\)/);
 assert.match(js,/kamerThema/);
 assert.match(js,/cvCodeFout/);
 assert.match(js,/veld\.select/);
 assert.doesNotMatch(js,/speechSynthesis/);
 const cv=lees("feesthal-ronde-cv.js");
 // Dedupe zonder serverNow: identieke join-burst rendert 1x.
 assert.match(cv,/delete kop\.serverNow/);
 assert.match(cv,/sig===vorigeSig/);
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.indexOf("feesthal-ronde-cv.js")
  <bouw.indexOf("feesthal-ronde-al.js"),"CV vóór AL-boundary");
});

test("cv: alleen host zet kamerthema, whitelist, joiner ziet het in state",async()=>{
 const{room,sockets}=await maakKamer();
 await join(room,"p1","Frank");
 await join(room,"p2","Michelle");
 const host=sockets.find(s=>s.attachment.id==="p1");
 const gast=sockets.find(s=>s.attachment.id==="p2");
 // Gast kan het thema niet zetten.
 await room.handle(gast,JSON.stringify({type:"kamerThema",thema:"paars"}));
 assert.equal(room.data.settings.global.kamerThema??null,null);
 // Ongeldig thema van host wordt geweigerd.
 await room.handle(host,JSON.stringify({type:"kamerThema",thema:"hack"}));
 assert.equal(room.data.settings.global.kamerThema??null,null);
 // Host zet landenthema: staat in state voor iedereen.
 await room.handle(host,JSON.stringify({type:"kamerThema",thema:"nl"}));
 assert.equal(room.data.settings.global.kamerThema,"nl");
 await room.handle(host,JSON.stringify({type:"kamerThema",thema:"kerst"}));
 assert.equal(room.data.settings.global.kamerThema,"kerst");
 const stateGast=gast.sent.filter(m=>m.type==="state").at(-1);
 assert.equal(stateGast.settings.global.kamerThema,"kerst");
 // globalSettings overschrijft het kamerthema niet.
 await room.handle(host,JSON.stringify({type:"globalSettings",
  settings:{goal:5000,finishRule:"game",pointUnit:"bitterballen"}}));
 assert.equal(room.data.settings.global.kamerThema,"kerst");
});

test("cv: verkeerde code faalt netjes, juiste code joint daarna",async()=>{
 const{room}=await maakKamer();
 const fout=await room.fetch(new Request("https://room/check?id=p9"));
 assert.equal(fout.status,200); // kamer TEST bestaat
 const leeg=new FeesthalRoom({storage:new FakeStorage(),sockets:[],
  blockConcurrencyWhile:fn=>fn(),acceptWebSocket(){},
  getWebSockets:()=>[],waitUntil(){}},{});
 await leeg.ready;
 const mis=await leeg.fetch(new Request("https://room/check?id=p9"));
 assert.equal(mis.status,404);
 assert.match((await mis.json()).error,/bestaat niet/);
 // Daarna met de goede code alsnog binnenkomen kan.
 await join(room,"p9","Laatkomer");
 assert.equal(room.data.players.p9.connected,true);
});
