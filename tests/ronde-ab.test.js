import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker, { FeesthalRoom } from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
class FakeStorage{values=new Map();alarm=null;puts=0;
 async get(k){return this.values.get(k)??null}
 async put(k,v){this.puts++;this.values.set(k,structuredClone(v))}
 async delete(k){this.values.delete(k)}
 async setAlarm(w){this.alarm=w} async deleteAlarm(){this.alarm=null}}
class FakeSocket{constructor(){this.sent=[];this.attachment=null}
 serializeAttachment(a){this.attachment=a} deserializeAttachment(){return this.attachment}
 send(raw){this.sent.push(JSON.parse(raw))}}
globalThis.WebSocketPair=class{constructor(){this[0]=new FakeSocket();this[1]=new FakeSocket()}};
const EchteResponse=globalThis.Response;
if(!globalThis.__abResponse){globalThis.__abResponse=true;
 globalThis.Response=class extends EchteResponse{
  constructor(body,init={}){if(init.status===101){super(body,{...init,status:200});this._status=101}else super(body,init)}
  get status(){return this._status??super.status}}}
async function maakKamer(n=3){
 const storage=new FakeStorage(),sockets=[];
 const ctx={storage,sockets,blockConcurrencyWhile:fn=>fn(),
  acceptWebSocket(ws){sockets.push(ws)},getWebSockets:()=>sockets,waitUntil(){}};
 const room=new FeesthalRoom(ctx,{});await room.ready;
 await room.fetch(new Request("https://room/create",{method:"POST",
  headers:{"content-type":"application/json"},
  body:JSON.stringify({hostId:"p1",code:"TEST"})}));
 const socks={};
 for(let i=1;i<=n;i++){
  await room.fetch(new Request(`https://room/ws?id=p${i}&name=Speler${i}&avatar=captain&color=%23111111`));
  socks["p"+i]=sockets.at(-1);}
 const stuur=async(id,msg)=>{await room.webSocketMessage(socks[id],JSON.stringify(msg));await room.queue};
 return{room,socks,stuur,storage};
}
test("ronde-ab geserveerd versie aw, Henk overal, geen Mr FEESTHAL",async()=>{
 const js=await(await worker.fetch(new Request("https://feesthal.test/ronde-ab.js"),{},{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/strokesOngewijzigd/);
 const pagina=await(await worker.fetch(new Request("https://feesthal.test/"),{},{})).text();
 assert.match(pagina,/\/ronde-ab\.js\?v=20261229cg/);
 for(const f of ["feesthal-ronde-z.js","feesthal-ronde-n.js","feesthal-ronde-i.js","feesthal-ronde-aa.js"]){
  assert.doesNotMatch(lees(f),/Mr FEESTHAL/,f);
 }
 assert.match(lees("feesthal-ronde-z.js"),/Henk de Hausmeister hier\. Even tussen het vegen door/);
 assert.match(lees("feesthal-alles.js"),/setInterval\(refreshLB,900000\)/);
 assert.match(lees("feesthal-alles.js"),/data-inroom/);
});
test("foute gok stuurt geen hele tekening opnieuw; undo wel",async()=>{
 const{room,socks,stuur}=await maakKamer(3);
 await stuur("p1",{type:"startGame",gameId:"draw"});
 const g=room.data.game,tekenaar=g.drawerId;
 const rader=["p1","p2","p3"].find(id=>id!==tekenaar);
 await stuur(tekenaar,{type:"drawStroke",stroke:{points:[[0.1,0.1],[0.5,0.5],[0.9,0.1]],color:"#e11d48",width:4}});
 room.broadcast();
 const eerste=socks[rader].sent.filter(m=>m.type==="state").at(-1);
 assert.ok(Array.isArray(eerste.game.strokes)&&eerste.game.strokes.length===1);
 socks[rader].sent.length=0;
 await stuur(rader,{type:"drawGuess",word:"zekerfoutwoord"});
 const naGok=socks[rader].sent.filter(m=>m.type==="state").at(-1);
 assert.ok(naGok,"state na gok");
 assert.equal(naGok.game.strokes,undefined,"strokes weggelaten bij ongewijzigd");
 assert.equal(naGok.game.strokesOngewijzigd,true);
 assert.ok(naGok.game.guessFeed.length>=1,"feed wel bijgewerkt");
 socks[rader].sent.length=0;
 await stuur(tekenaar,{type:"drawUndo"});
 const naUndo=socks[rader].sent.filter(m=>m.type==="state").at(-1);
 assert.ok(Array.isArray(naUndo.game.strokes),"na undo volledige strokes");
 assert.equal(naUndo.game.strokes.length,0);
});
test("save schrijft één keer per save, secret compleet",async()=>{
 const{room,storage}=await maakKamer(2);
 storage.puts=0;
 room.data._saveTest=(room.data._saveTest||0)+1; // echte wijziging: dedupe (ronde AR) slaat identieke save over
 await room.save();
 assert.equal(storage.puts,1);
 const bewaard=storage.values.get("data");
 assert.ok(bewaard.secret,"secret bewaard");
 assert.ok("extra" in bewaard.secret&&"strokes" in bewaard.secret);
});
test("live segment: afgerond, geen echo naar tekenaar",async()=>{
 const{room,socks,stuur}=await maakKamer(3);
 await stuur("p1",{type:"startGame",gameId:"draw"});
 const tekenaar=room.data.game.drawerId;
 const ander=["p1","p2","p3"].find(id=>id!==tekenaar);
 socks[tekenaar].sent.length=0;socks[ander].sent.length=0;
 await stuur(tekenaar,{type:"drawSegment",stroke:{points:[[0.123456,0.1],[0.234567,0.2]],color:"#e11d48",width:4}});
 const seg=socks[ander].sent.find(m=>m.type==="drawStroke"&&m.stroke.live);
 assert.ok(seg);
 assert.deepEqual(seg.stroke.points,[[0.123,0.1],[0.235,0.2]]);
 assert.ok(!socks[tekenaar].sent.some(m=>m.type==="drawStroke"),"geen echo");
});
test("streetview: config eerlijk, embed alleen met sleutel",async()=>{
 const cfg=await(await worker.fetch(new Request("https://feesthal.test/api/streetview-config"),{},{})).json();
 assert.equal(cfg.beschikbaar,false);
 const cfg2=await(await worker.fetch(new Request("https://feesthal.test/api/streetview-config"),{GOOGLE_MAPS_API_KEY:"TESTSLEUTEL"},{})).json();
 assert.equal(cfg2.beschikbaar,true);
 const pano=lees("feesthal-pano.js");
 assert.match(pano,/maps\/embed\/v1\/streetview/);
 assert.match(pano,/GOOGLE_MAPS_API_KEY/);
 const{room,stuur}=await maakKamer(2);
 room.env={GOOGLE_MAPS_API_KEY:"TESTSLEUTEL"};
 await stuur("p1",{type:"startGame",gameId:"pano"});
 assert.match(room.data.game.current.streetviewUrl,/google\.com\/maps\/embed\/v1\/streetview\?key=TESTSLEUTEL&location=/);
});
