// Ronde AY: geo shuffle-bag-herhalingsgeheugen + stad-dedup,
// ready-check-bevestiging, persoonlijke deelkaart (script bu).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";
const lees=f=>readFileSync(new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

test("ronde-ay geserveerd met versie bu",async()=>{
 const bouw=readFileSync(new URL("../bouw.mjs",import.meta.url),"utf8");
 assert.ok(bouw.includes("feesthal-ronde-ay.js"));
 const pagina=await(await worker.fetch(new Request("https://x/"),{})).text();
 assert.match(pagina,/\/ronde-ay\.js\?v=20261229bw/);
 const js=await(await worker.fetch(
  new Request("https://x/ronde-ay.js?v=20261229bw"),{})).text();
 assert.match(js,/Toch starten/);
 assert.match(js,/__name/);
});

// Deck-logica functioneel testen: knip PANO_PLEKKEN..fetchPanoDeck
// uit pano.js en draai met stubs voor shuffle/distKm.
function deckFuncties(){
 const pano=lees("feesthal-pano.js");
 const start=pano.indexOf("const PANO_PLEKKEN=[");
 const eind=pano.indexOf("const panoImgKlein");
 assert.ok(start>=0&&eind>start);
 const code=pano.slice(start,eind);
 const shuffle=a=>{const x=[...a];
  for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));
   [x[i],x[j]]=[x[j],x[i]]}return x};
 const distKm=(a,b)=>Math.hypot(a.lat-b.lat,a.lon-b.lon)*111;
 return new Function("shuffle","distKm",
  code+";return{fetchPanoDeck,panoStad,PANO_PLEKKEN}")(shuffle,distKm);
}

test("geo-deck: nooit 2x dezelfde stad in een potje",async()=>{
 const {fetchPanoDeck,panoStad}=deckFuncties();
 for(const modus of ["nl","europa","wereld"]){
  for(let i=0;i<30;i++){
   const deck=await fetchPanoDeck(5,modus,"normaal",[]);
   assert.equal(deck.length,5);
   const steden=deck.map(panoStad);
   assert.equal(new Set(steden).size,5,
    modus+": dubbele stad "+steden.join("/"));
   assert.equal(new Set(deck.map(x=>x.img)).size,5);
  }
 }
});

test("geo-deck: recente plekken worden vermeden (shuffle-bag)",async()=>{
 const {fetchPanoDeck,PANO_PLEKKEN}=deckFuncties();
 const eerste=await fetchPanoDeck(5,"wereld","normaal",[]);
 const vermijd=eerste.map(x=>x.img);
 for(let i=0;i<20;i++){
  const deck=await fetchPanoDeck(5,"wereld","normaal",vermijd);
  for(const x of deck)
   assert.ok(!vermijd.includes(x.img),"herhaling ondanks verse pool");
 }
 // Alles gezien: deck blijft vol (herhaling als laatste redmiddel)
 const alles=PANO_PLEKKEN.map(x=>x.img);
 const deck=await fetchPanoDeck(5,"nl","makkelijk",alles);
 assert.equal(deck.length,5);
});

test("herhalingsgeheugen per kamer opgeslagen, begrensd",()=>{
 const pano=lees("feesthal-pano.js");
 assert.match(pano,/this\.data\.geoGezien/);
 assert.match(pano,/slice\(-25\)/);
 assert.match(pano,/fetchPanoDeck\(this\.roundsFor\("pano"\),modus,rcKeuze\.panoNiveau,this\.data\.geoGezien/);
});

test("ready-check: bevestiging noemt wie niet klaar is",()=>{
 const ay=lees("feesthal-ronde-ay.js");
 assert.match(ay,/type==="startGame"\|\|type==="avondStart"/);
 assert.match(ay,/klaar\.length>=1&&niet\.length/);
 assert.match(ay,/nog niet klaar \(/);
 assert.match(ay,/Toch starten\?/);
 assert.doesNotMatch(ay,/fetch\(/);
 assert.doesNotMatch(ay,/tv=1/);
});

test("persoonlijke deelkaart met plek en Henk-regel",()=>{
 const ay=lees("feesthal-ronde-ay.js");
 assert.match(ay,/ayMijnKaart/);
 assert.match(ay,/feesthal-mijn-kaart\.png/);
 assert.match(ay,/canShare/);
 assert.match(ay,/kampioen\. Ik veeg de confetti/);
});
