import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker, { FeesthalRoom } from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
const aa=lees("feesthal-ronde-aa.js"),pano=lees("feesthal-pano.js"),rj=lees("feesthal-ronde-j.js");
class FakeStorage{values=new Map();alarm=null;
 async get(k){return this.values.get(k)??null}
 async put(k,v){this.values.set(k,structuredClone(v))}
 async delete(k){this.values.delete(k)}
 async setAlarm(w){this.alarm=w} async deleteAlarm(){this.alarm=null}}
class FakeSocket{constructor(){this.sent=[];this.attachment=null}
 serializeAttachment(a){this.attachment=a} deserializeAttachment(){return this.attachment}
 send(raw){this.sent.push(JSON.parse(raw))}}
globalThis.WebSocketPair=class{constructor(){this[0]=new FakeSocket();this[1]=new FakeSocket()}};
const EchteResponse=globalThis.Response;
if(!globalThis.__aaResponse){globalThis.__aaResponse=true;
 globalThis.Response=class extends EchteResponse{
  constructor(body,init={}){if(init.status===101){super(body,{...init,status:200});this._status=101}else super(body,init)}
  get status(){return this._status??super.status}}}
async function maakKamer(n=4){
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
test("ronde-aa geserveerd versie av, live segmenten + klokwaarschuwing",async()=>{
 const js=await(await worker.fetch(new Request("https://feesthal.test/ronde-aa.js"),{},{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/drawSegment/);assert.match(js,/klok loopt door/);
 const pagina=await(await worker.fetch(new Request("https://feesthal.test/"),{},{})).text();
 assert.match(pagina,/\/ronde-aa\.js\?v=20261229cd/);
 assert.doesNotMatch(rj,/markeer\(g\.id\);toonUitleg/);
});
test("werelddeck gestratificeerd, ook makkelijk heeft wereld",()=>{
 assert.match(pano,/Wereld gestratificeerd/);
 assert.match(pano,/patroon=\[wereld,europa,wereld,nl,europa\]/);
});
test("hostovername buitenste laag bij elk bericht na respijt",async()=>{
 const{room,stuur}=await maakKamer(3);
 room.data.players.p1.connected=false;
 room.data.hostGoneAt=Date.now()-91000;
 await stuur("p2",{type:"mrHint",tekst:"test"});
 assert.notEqual(room.data.hostId,"p1");
 assert.equal(room.data.players[room.data.hostId].host,true);
});
test("tekenaar weg: respijt, terugkeer geeft tijd terug",async()=>{
 const{room,socks,stuur}=await maakKamer(3);
 await stuur("p1",{type:"startGame",gameId:"draw"});
 const g=room.data.game;assert.equal(g.id,"draw");
 const tekenaar=g.drawerId,ends=g.endsAt;
 await room.webSocketClose(socks[tekenaar]);await room.queue;
 assert.ok(room.data.game.drawerGoneAt);
 room.data.game.drawerGoneAt=Date.now()-5000;
 room.data.players[tekenaar].connected=true;
 await stuur(tekenaar,{type:"chat",text:"terug"});
 assert.equal(room.data.game.drawerGoneAt,undefined);
 assert.ok(room.data.game.endsAt>=ends+4000);
});
test("live segment broadcast zonder opslag, alleen tekenaar",async()=>{
 const{room,socks,stuur}=await maakKamer(3);
 await stuur("p1",{type:"startGame",gameId:"draw"});
 const g=room.data.game,tekenaar=g.drawerId;
 const ander=tekenaar==="p1"?"p2":"p1";
 const voor=room.strokes.length;
 await stuur(tekenaar,{type:"drawSegment",stroke:{points:[[0.1,0.1],[0.2,0.2]],color:"#e11d48",width:4}});
 assert.equal(room.strokes.length,voor);
 assert.ok(socks[ander].sent.some(m=>m.type==="drawStroke"&&m.stroke.live));
 socks[ander].sent.length=0;
 await stuur(ander,{type:"drawSegment",stroke:{points:[[0.1,0.1],[0.2,0.2]]}});
 assert.ok(!socks[ander].sent.some(m=>m.type==="drawStroke"));
});
test("mr eliminatie zonder host loopt automatisch door",async()=>{
 const{room,stuur}=await maakKamer(4);
 await stuur("p1",{type:"startGame",gameId:"mrwhite"});
 const g=room.data.game;g.mrFase="eliminatie";g.endsAt=null;
 room.data.players.p1.connected=false;
 await stuur("p2",{type:"chat",text:"hallo"});
 assert.ok(room.data.game.aaVerderAt);
 room.data.game.aaVerderAt=Date.now()-1000;
 await room.onAlarm();await room.queue;
 assert.notEqual(room.data.game.mrFase,"eliminatie");
});
