import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker, { FeesthalRoom } from "../src/index.js";
class FakeStorage{values=new Map();alarm=null;
 async get(k){return this.values.get(k)??null}
 async put(k,v){this.values.set(k,structuredClone(v))}
 async delete(k){this.values.delete(k)}
 async setAlarm(w){this.alarm=w} async deleteAlarm(){this.alarm=null}}
class FakeSocket{constructor(){this.sent=[];this.attachment=null}
 serializeAttachment(a){this.attachment=a}
 deserializeAttachment(){return this.attachment}
 send(raw){this.sent.push(JSON.parse(raw))}
 errors(){return this.sent.filter(x=>x.type==="error").map(x=>x.message)}
 acks(){return this.sent.filter(x=>x.type==="ack")}}
globalThis.WebSocketPair=class{constructor(){this[0]=new FakeSocket();this[1]=new FakeSocket()}};
const EchteResponse=globalThis.Response;
globalThis.Response=class extends EchteResponse{
 constructor(body,init={}){if(init.status===101){super(body,{...init,status:200});this._status=101}else super(body,init)}
 get status(){return this._status??super.status}};
async function maakKamer(aantal=4){
 const sockets=[];
 const ctx={storage:new FakeStorage(),sockets,blockConcurrencyWhile:fn=>fn(),
  acceptWebSocket(ws){sockets.push(ws)},getWebSockets:()=>sockets,
  waitUntil(p){this._wacht=p}};
 const room=new FeesthalRoom(ctx,{});await room.ready;
 const r=await room.fetch(new Request("https://room/create",{method:"POST",
  headers:{"content-type":"application/json"},
  body:JSON.stringify({hostId:"p1",code:"TEST"})}));
 assert.equal(r.status,201);
 const socks={};
 for(let i=1;i<=aantal;i++){
  const res=await room.fetch(new Request(
   `https://room/ws?id=p${i}&name=Speler${i}&avatar=captain&color=%23111111`));
  assert.equal(res.status,101);socks["p"+i]=sockets.at(-1);
 }
 room.data.settings.global.goal=100000;await room.save();
 const send=(sock,obj)=>room.webSocketMessage(sock,JSON.stringify(obj));
 return{room,socks,send};
}
test("ronde-at geserveerd versie bq",async()=>{
 const js=await(await worker.fetch(
  new Request("https://feesthal.test/ronde-at.js?v=20261230dc"),{},{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/atLike/);assert.match(js,/drawSkipVote/);
 const pagina=await(await worker.fetch(
  new Request("https://feesthal.test/"),{},{})).text();
 assert.match(pagina,/\/app\.js\?v=20261230dc/);
});
test("ronde-at: moeilijkheid, snelheidsscore, tempo, anti-lek, duimpje",async()=>{
 const{room,socks,send}=await maakKamer(4);
 await send(socks.p1,{type:"startGame",gameId:"draw"});
 const g=room.data.game;
 assert.equal(g.id,"draw");assert.equal(g.keuze.length,3);
 assert.deepEqual(g.keuze.map(k=>k.label),["makkelijk","normaal","pittig"]);
 assert.equal(g.moeilijkheid,"makkelijk");
 const tekenaar=socks[g.drawerId];
 const raders=g.guessers.map(id=>socks[id]);
 await send(tekenaar,{type:"chat",text:g.secretWord});
 assert.ok(tekenaar.errors().some(m=>/geheim/.test(m)));
 assert.ok(!(room.data.chat||[]).some(m=>m.text===g.secretWord));
 await send(raders[0],{type:"drawGuess",word:"onzinwoord"});
 const feedLengte=room.data.game.guessFeed.length;
 await send(raders[0],{type:"drawGuess",word:"onzinwoord"});
 assert.equal(room.data.game.guessFeed.length,feedLengte);
 assert.ok(raders[0].acks().some(a=>/al geprobeerd/.test(a.message)));
 const bonusVoor=room.data.game.drawerBonus||0;
 await send(raders[1],{type:"drawLike"});
 await send(raders[1],{type:"drawLike"});
 assert.equal(room.data.game.drawerBonus,bonusVoor+25);
 const eindVoor=room.data.game.endsAt;
 await send(raders[0],{type:"drawGuess",word:g.secretWord});
 assert.ok(room.data.game.results[g.guessers[0]]>=800);
 await send(raders[1],{type:"drawGuess",word:g.secretWord});
 await room.queue;
 assert.ok(room.data.game.endsAt<eindVoor);
 assert.ok(room.data.game.endsAt-Date.now()<=21000);
 await send(raders[0],{type:"chat",text:"het is "+g.secretWord});
 assert.ok(raders[0].errors().some(m=>/geheim/.test(m)),JSON.stringify({e:raders[0].errors(),chat:room.data.chat,secret:g.secretWord,guesses:room.data.game.guesses,revealed:room.data.game.revealed}));
});
test("ronde-at: overslaan stemmen bij vastgelopen tekenaar",async()=>{
 const{room,socks,send}=await maakKamer(3);
 await send(socks.p1,{type:"startGame",gameId:"draw"});
 const g=room.data.game;
 g.startedAt=Date.now()-30000;
 const raders=g.guessers.map(id=>socks[id]);
 await send(raders[0],{type:"drawSkipVote"});
 assert.equal(room.data.game.revealed,true);
});
