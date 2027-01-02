import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker, { FeesthalRoom } from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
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
if(!globalThis.__amResponse){globalThis.__amResponse=true;
 globalThis.Response=class extends EchteResponse{
  constructor(body,init={}){if(init.status===101){super(body,{...init,status:200});this._status=101}else super(body,init)}
  get status(){return this._status??super.status}}}
async function maakKamer(env={},n=2){
 const storage=new FakeStorage(),sockets=[];
 const ctx={storage,sockets,blockConcurrencyWhile:fn=>fn(),
  acceptWebSocket(ws){sockets.push(ws)},getWebSockets:()=>sockets,waitUntil(){}};
 const room=new FeesthalRoom(ctx,env);await room.ready;
 await room.fetch(new Request("https://room/create",{method:"POST",
  headers:{"content-type":"application/json"},
  body:JSON.stringify({hostId:"p1",code:"TEST"})}));
 const socks={};
 for(let i=1;i<=n;i++){
  await room.fetch(new Request(`https://room/ws?id=p${i}&name=Speler${i}&avatar=captain&color=%23111111`));
  socks["p"+i]=sockets.at(-1);}
 const stuur=async(id,msg)=>{await room.webSocketMessage(socks[id],JSON.stringify(msg));await room.queue};
 return{room,socks,stuur};
}

test("mapillary: route-keuze gratis hoofdroute, google js alleen expliciet",async()=>{
 const cfg=async env=>(await worker.fetch(
  new Request("https://feesthal.test/api/streetview-config"),env,{})).json();
 assert.deepEqual(await cfg({}),
  {beschikbaar:false,route:"foto",fallback:"360-foto",mapillaryToken:null});
 const mly=await cfg({MAPILLARY_CLIENT_TOKEN:"MLY|TESTTOKEN"});
 assert.equal(mly.route,"mapillary");
 assert.equal(mly.beschikbaar,true);
 assert.equal(mly.mapillaryToken,"MLY|TESTTOKEN");
 const beide=await cfg({MAPILLARY_CLIENT_TOKEN:"MLY|TESTTOKEN",GOOGLE_MAPS_API_KEY:"GOOGLETEST"});
 assert.equal(beide.route,"mapillary","mapillary vóór google embed (labels verraden plek)");
 const js=await cfg({MAPILLARY_CLIENT_TOKEN:"MLY|TESTTOKEN",
  GOOGLE_MAPS_API_KEY:"GOOGLETEST",STREETVIEW_ROUTE:"js"});
 assert.equal(js.route,"js");
 assert.equal(js.mapillaryToken,null,"token alleen als mapillary-route actief is");
 assert.doesNotMatch(JSON.stringify(js),/GOOGLETEST/,"google-sleutel nooit in config");
});

test("mapillary: server zoekt pano bij gecureerde plek, alleen beeld-id naar spelers",async()=>{
 const echteFetch=globalThis.fetch;
 const verzoeken=[];
 globalThis.fetch=async(url,opties={})=>{
  verzoeken.push({url:String(url),opties});
  const bbox=new URL(String(url)).searchParams.get("bbox").split(",").map(Number);
  const lon=(bbox[0]+bbox[2])/2+0.0004,lat=(bbox[1]+bbox[3])/2+0.0004;
  // DM: echte weg-sequence (>=10, spreiding, buren beide kanten)
  const data=Array.from({length:20},(_,i)=>({
   id:i===10?"987654321":"weg"+i,is_pano:true,sequence_id:"weg1",captured_at:1000+i,
   computed_geometry:{coordinates:[lon+(i-10)*0.0002,lat+(i-10)*0.00005]},
   creator:{username:"tester"}}));
  return new Response(JSON.stringify({data}),
   {status:200,headers:{"content-type":"application/json"}});
 };
 try{
  const{room,stuur}=await maakKamer({MAPILLARY_CLIENT_TOKEN:"MLY|TESTTOKEN"});
  await stuur("p1",{type:"startGame",gameId:"pano"});
  const g=room.data.game;
  assert.match(g.current.mapillaryId,/^(987654321|weg\d+)$/,"start in middelste deel van weg-sequence (DN: niet exact midden)");
  assert.equal(g.current.streetviewUrl,null,"geen google-url/coördinaten naast mapillary");
  assert.ok(g.current.img,"foto-fallback blijft klaarstaan");
  assert.ok(verzoeken.length>=1,"mapillary api geraadpleegd");
  assert.match(verzoeken[0].url,/graph\.mapillary\.com\/images/);
  assert.match(verzoeken[0].url,/is_pano=true/);
  assert.equal(verzoeken[0].opties.headers.Authorization,"OAuth MLY|TESTTOKEN",
   "token in header, niet in url");
  assert.doesNotMatch(verzoeken[0].url,/TESTTOKEN/);
  const bericht=room.stateMessage("p2");
  const huidig=JSON.stringify(bericht.game.current);
  assert.doesNotMatch(huidig,/lat|lon|name|TESTTOKEN/,
   "geen antwoord/coördinaten/token in spelstate");
 }finally{globalThis.fetch=echteFetch}
});

test("mapillary: geen dekking of api-fout valt terug op 360-foto",async()=>{
 const echteFetch=globalThis.fetch;
 globalThis.fetch=async()=>new Response("{}",{status:503});
 try{
  const{room,stuur}=await maakKamer({MAPILLARY_CLIENT_TOKEN:"MLY|TESTTOKEN"});
  await stuur("p1",{type:"startGame",gameId:"pano"});
  assert.equal(room.data.game.current.mapillaryId,null);
  assert.ok(room.data.game.current.img,"panoramax/wikimedia-foto als fallback");
 }finally{globalThis.fetch=echteFetch}
});

test("mapillary client: bewegen aan, attributie aan, geen cover/labels, foto-fallback",()=>{
 const pano=lees("feesthal-pano.js");
 assert.match(pano,/mapillary-js@4\.1\.1\/dist\/mapillary\.js/);
 assert.match(pano,/new Viewer\(\{/);
 assert.match(pano,/direction:g\.beweging!=="vast"\?\{distinguishSequence:true/,"pijlen om te bewegen, uit bij niet-bewegen");
 assert.match(pano,/sequence:\{visible:false/,"sequence-balk verborgen, navigatie via pijlen");
 assert.match(pano,/attribution:true,cover:false/);
 assert.match(pano,/zoom:false/,"geen dubbele zoomknoppen");
 assert.doesNotMatch(pano,/Loop door de straat met de pijlen/); // hulptekst weg
 assert.match(pano,/P\.mly\.remove\(\)/,"viewer opruimen");
 assert.match(pano,/initFotoViewer\(k\)/,"fallback bij fout/traag");
 const paginaVersie=lees("feesthal-eindblok.js");
 assert.match(paginaVersie,/20261230dc/);
});
