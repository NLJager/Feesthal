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
if(!globalThis.__acResponse){globalThis.__acResponse=true;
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

test("ronde-ac geserveerd versie ax, lobby/Leader/toast aanwezig",async()=>{
 const js=await(await worker.fetch(new Request("https://feesthal.test/ronde-ac.js?v=20261229cl"),{},{})).text();
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/Kamer & spelers/);
 assert.match(js,/acReady/);
 assert.match(js,/Henk de Hausmeister/);
 assert.match(js,/Kamercode gekopieerd/);
 assert.match(js,/#leave\{display:none/);
 const pagina=await(await worker.fetch(new Request("https://feesthal.test/"),{},{})).text();
 assert.match(pagina,/\/ronde-ac\.js\?v=20261229cl/);
 assert.doesNotMatch(pagina,/20261228aw/);
});

test("scripts immutable alleen met huidige versie, HTML no-store",async()=>{
 const pagina=await worker.fetch(new Request("https://feesthal.test/"),{},{});
 assert.equal(pagina.headers.get("cache-control"),"no-store");
 const huidig=await worker.fetch(new Request("https://feesthal.test/ronde-ac.js?v=20261229cl"),{},{});
 assert.match(huidig.headers.get("cache-control"),/immutable/);
 assert.match(huidig.headers.get("cache-control"),/max-age=31536000/);
 const oud=await worker.fetch(new Request("https://feesthal.test/ronde-ac.js?v=20261228aw"),{},{});
 assert.equal(oud.headers.get("cache-control"),"no-store");
 const kaal=await worker.fetch(new Request("https://feesthal.test/ronde-ac.js"),{},{});
 assert.equal(kaal.headers.get("cache-control"),"no-store");
});

test("panoGeladen: stil tot klokstart, dan één broadcast",async()=>{
 const{room,socks,stuur,storage}=await maakKamer(3);
 await stuur("p1",{type:"startGame",gameId:"pano"});
 const g=room.data.game;
 assert.equal(g.klokGestart,false);
 for(const s of Object.values(socks))s.sent.length=0;
 storage.puts=0;
 await stuur("p1",{type:"panoGeladen"});
 await stuur("p2",{type:"panoGeladen"});
 assert.equal(g.klokGestart,false);
 assert.equal(storage.puts,0,"geen save voor klokstart");
 for(const s of Object.values(socks))
  assert.equal(s.sent.filter(m=>m.type==="state").length,0,"geen broadcast voor klokstart");
 await stuur("p3",{type:"panoGeladen"});
 assert.equal(g.klokGestart,true);
 for(const s of Object.values(socks))
  assert.equal(s.sent.filter(m=>m.type==="state").length,1,"precies één broadcast bij klokstart");
 // Duplicaat na start: stil.
 for(const s of Object.values(socks))s.sent.length=0;
 await stuur("p1",{type:"panoGeladen"});
 for(const s of Object.values(socks))
  assert.equal(s.sent.filter(m=>m.type==="state").length,0);
});

test("alarm: aaVerderAt overleeft volgende commit",async()=>{
 const{room,stuur,storage}=await maakKamer(4);
 await stuur("p1",{type:"startGame",gameId:"mrwhite"});
 const g=room.data.game;
 g.mrFase="eliminatie";
 g.aaVerderAt=Date.now()+8000;
 await room.commit();
 assert.equal(storage.alarm,g.aaVerderAt,"commit wist het timerloze alarm niet");
 // Een gewone commit daarna ook niet.
 await stuur("p2",{type:"chat",text:"hoi"});
 assert.equal(storage.alarm,g.aaVerderAt);
});

test("alarm: pano laadbuffer start klok via onAlarm",async()=>{
 const{room,stuur,storage}=await maakKamer(2);
 await stuur("p1",{type:"startGame",gameId:"pano"});
 const g=room.data.game;
 assert.equal(storage.alarm,g.laadTot,"alarm op laadbuffer-einde");
 g.laadTot=Date.now()-1000;
 await room.onAlarm();
 assert.equal(g.klokGestart,true,"klok gestart zonder panoGeladen");
 assert.ok(g.endsAt>Date.now());
 assert.equal(storage.alarm,g.endsAt,"alarm nu op eindtijd");
});

test("alarm: timerloze Mr White-fase loopt door via onAlarm als host weg is",async()=>{
 const{room,stuur,storage}=await maakKamer(4);
 await stuur("p1",{type:"startGame",gameId:"mrwhite"});
 const g=room.data.game;
 g.mrFase="eliminatie";
 room.data.players.p1.connected=false;
 await room.onAlarm();
 assert.ok(g.aaVerderAt>Date.now(),"auto-doorgaan ingepland");
 assert.equal(storage.alarm,g.aaVerderAt);
 g.aaVerderAt=Date.now()-1000;
 const rondeVoor=g.hintRonde;
 await room.onAlarm();
 assert.ok(g.mrFase!=="eliminatie"||g.hintRonde!==rondeVoor,"fase doorgelopen via alarm");
});

test("streetview: config route eerlijk, geen sleutel in config, JS-loader inert zonder sleutel",async()=>{
 const cfg=await(await worker.fetch(new Request("https://feesthal.test/api/streetview-config"),{},{})).json();
 assert.deepEqual(cfg,{beschikbaar:false,route:"foto",fallback:"360-foto",mapillaryToken:null});
 const cfgEmbed=await(await worker.fetch(new Request("https://feesthal.test/api/streetview-config"),
  {GOOGLE_MAPS_API_KEY:"TESTSLEUTEL"},{})).json();
 assert.equal(cfgEmbed.route,"embed");
 assert.doesNotMatch(JSON.stringify(cfgEmbed),/TESTSLEUTEL/);
 const cfgJs=await(await worker.fetch(new Request("https://feesthal.test/api/streetview-config"),
  {GOOGLE_MAPS_API_KEY:"TESTSLEUTEL",STREETVIEW_ROUTE:"js"},{})).json();
 assert.equal(cfgJs.route,"js");
 assert.doesNotMatch(JSON.stringify(cfgJs),/TESTSLEUTEL/);
 const loaderUit=await worker.fetch(new Request("https://feesthal.test/api/maps-js-loader.js"),{},{});
 assert.equal(loaderUit.status,404);
 const loaderAan=await worker.fetch(new Request("https://feesthal.test/api/maps-js-loader.js"),
  {GOOGLE_MAPS_API_KEY:"TESTSLEUTEL",STREETVIEW_ROUTE:"js"},{});
 assert.equal(loaderAan.status,200);
 assert.match(await loaderAan.text(),/maps\.googleapis\.com\/maps\/api\/js/);
 const pano=lees("feesthal-pano.js");
 assert.match(pano,/StreetViewService/);
 assert.match(pano,/showRoadLabels:false/);
 assert.match(pano,/addressControl:false/);
 assert.match(pano,/meldGeladen/);
});

test("intervals getemperd met hidden-guards",()=>{
 assert.match(lees("feesthal-feest.js"),/document\.hidden\)convert\(\)\},1500/);
 assert.match(lees("feesthal-ux.js"),/poetsLabels\(\)\},2000/);
 assert.match(lees("feesthal-ronde-x.js"),/sanity\(\)\},2000/);
 assert.match(lees("feesthal-ronde-y.js"),/sanityY\(\)\},2000/);
 assert.match(lees("feesthal-ronde-ab.js"),/clearInterval\(svKlok\)/);
});
