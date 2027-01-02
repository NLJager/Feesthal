// Ronde DP: Waar ben ik? bevestiging vragen (Frank 02-01).
// >8s resterend: Bevestig vraagt eerst "Weet je het zeker?",
// client-only (niets naar de server, timer loopt door),
// annuleren = terug naar kaart om pin te verplaatsen,
// definitief = bestaande confirm-route exact 1x.
// <=8s: direct bevestigen zoals voorheen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const lees=p=>readFileSync(new URL(p,import.meta.url),"utf8");
const dp=lees("../src/onderdelen/feesthal-ronde-dp.js");

test("dp: laagpatroon, client-only, geen eigen verkeer",()=>{
 assert.match(dp,/const RONDE_DP_JS="\("\+rondeDpClient\.toString\(\)\+"\)\(\);";/);
 assert.match(dp,/window\.__fhDp/,"dubbele registratie veilig");
 // Geen eigen serverroute: geen send/fetch/socket/panoGuess
 // in deze laag; alleen de bestaande knop mag versturen.
 assert.doesNotMatch(dp,/\bsend\s*\(|\bfetch\s*\(|WebSocket|panoGuess/);
 // Timer ongemoeid: endsAt alleen lezen, nooit schrijven.
 assert.doesNotMatch(dp,/\.endsAt\s*=[^=]/);
 assert.match(dp,/rest<=8000/,"grens: <=8s direct, >8s vragen");
});

test("dp: registratie zoals andere lagen (bouw + eindblok)",()=>{
 const bouw=lees("../bouw.mjs");
 const eind=lees("../src/onderdelen/feesthal-eindblok.js");
 const volgorde=s=>[...s.matchAll(/feesthal-ronde-(dl|do|dp)\.js|feesthal-gameflow\.js/g)]
  .map(m=>m[0]);
 assert.deepEqual(volgorde(bouw),
  ["feesthal-ronde-dl.js","feesthal-ronde-do.js","feesthal-ronde-dp.js","feesthal-gameflow.js"],
  "bouw: dp na dl/do, voor gameflow");
 assert.match(eind,/RONDE_DL_JS,RONDE_DO_JS,RONDE_DP_JS,GAMEFLOW_JS/,
  "APP_LAGEN: dp na dl/do, voor gameflow");
 assert.match(eind,/u\.pathname==="\/ronde-dp\.js"\)return jsResponse\(RONDE_DP_JS,u\)/,
  "losse route zoals andere lagen");
});

test("dp: karig overlay middenin, geen overlap timer/pill/thumbnail",()=>{
 // Exact midden in gemeten viewport, breedte begrensd.
 assert.match(dp,/left:calc\(var\(--dg-links,0px\) \+ var\(--dg-breedte,100vw\)\/2\)/);
 assert.match(dp,/top:calc\(var\(--dg-top,0px\)\s*\+ min\(var\(--dg-hoogte,100svh\),100dvh\)\/2\)/);
 assert.match(dp,/transform:translate\(-50%,-50%\)/);
 assert.match(dp,/width:min\(320px,calc\(var\(--dg-breedte,100vw\) - 32px\)\)/);
 // Alleen vraag + 2 knoppen in de DOM-opbouw.
 assert.match(dp,/vraag\.textContent="Weet je het zeker\?"/);
 assert.match(dp,/nee\.textContent="Andere plek"/);
 assert.match(dp,/ja\.textContent="Ja, bevestig"/);
 // Geometrie: kaartje ~14+21+10+52+14=111px hoog (<=420px
 // schermhoogte: 10+19+8+44+10=91px). Timer/pill eindigen
 // ~52px van boven (8+~36+safe), thumbnail/acties beginnen
 // 74px+safe van onder. Gecentreerd blijft het kaartje bij
 // landschap (330px) en portret (660px) vrij van alle drie.
 for(const [h,kaart] of [[330,91],[390,91],[660,111],[844,111]]){
  const boven=h/2-kaart/2,onder=h/2+kaart/2;
  assert.ok(boven>52,h+"px: bovenrand "+boven+" onder timer/pill");
  assert.ok(onder<h-74,h+"px: onderrand "+onder+" boven thumbnail/acties");
 }
});

// --- Minimale fake DOM, zoals ronde-dl/dg.test.js ---
class El{
 constructor(tag){this.tagName=tag.toUpperCase();this.nodeType=1;
  this.id="";this.children=[];this.parentElement=null;
  this.dataset={};this.attrs={};this._tekst="";this.disabled=false;
  this.style={};
  const k=new Set();this._k=k;
  this.classList={add:(...c)=>c.forEach(x=>k.add(x)),
   remove:(...c)=>c.forEach(x=>k.delete(x)),
   contains:c=>k.has(c),
   toggle:(c,f)=>{const aan=f===undefined?!k.has(c):!!f;
    aan?k.add(c):k.delete(c);return aan}};
 }
 get className(){return[...this._k].join(" ")}
 set className(v){this._k.clear();
  String(v).split(/\s+/).filter(Boolean).forEach(c=>this._k.add(c))}
 get textContent(){return this._tekst
  +this.children.map(c=>c.textContent).join("")}
 set textContent(v){this._tekst=String(v);this.children=[]}
 setAttribute(k,v){this.attrs[k]=String(v)}
 appendChild(c){c.remove?.();c.parentElement=this;
  this.children.push(c);return c}
 remove(){if(this.parentElement){
  const i=this.parentElement.children.indexOf(this);
  if(i>=0)this.parentElement.children.splice(i,1);
  this.parentElement=null}}
 closest(sel){
  let el=this;
  while(el){
   if(sel.startsWith("#")&&el.id===sel.slice(1))return el;
   el=el.parentElement;
  }
  return null;
 }
 dispatchEvent(e){(this._ev??=[]).push(e.type);return true}
}
const maak=(tag,id,tekst)=>{const el=new El(tag);
 if(id)el.id=id;if(tekst)el.textContent=tekst;return el};

function maakWereld({restMs=30000,modus="kaart",klokGestart=true}={}){
 const head=maak("head"),body=maak("body");
 const stage=maak("div","panoStage");stage.dataset.modus=modus;
 const mapWrap=maak("div","panoMapWrap");
 const klok=maak("p","panoClock","⏱️ "+Math.ceil(restMs/1000)+"s");
 stage.appendChild(mapWrap);stage.appendChild(klok);
 const acties=maak("div","panoActions");
 const submit=maak("button","panoSubmit","Bevestig");
 acties.appendChild(submit);
 body.appendChild(stage);body.appendChild(acties);
 const zoek=(n,id)=>{if(n.id===id)return n;
  for(const c of n.children||[]){const v=zoek(c,id);if(v)return v}
  return null};
 let nu=1_000_000;
 const game={id:"pano",round:0,startedAt:nu-10000,
  endsAt:nu+restMs,klokGestart,revealed:false,guesses:{}};
 const listeners={};const intervallen=[];
 let bestaand=0; // pano's eigen handler: verstuurt panoGuess
 const klikKnop=()=>{
  const e={target:submit,_gestopt:false,
   preventDefault(){this._pd=true},
   stopPropagation(){this._gestopt=true}};
  (listeners.click||[]).forEach(f=>f(e)); // window capture
  if(!e._gestopt&&!submit.disabled)bestaand++;
  return e;
 };
 submit.click=klikKnop;
 const ctx={
  console,
  setInterval:(fn,ms)=>{intervallen.push({fn,ms});
   return intervallen.length},
  clearInterval:()=>{},
  Event:class{constructor(type,opt){this.type=type;this.opt=opt}},
  PointerEvent:class{constructor(type,opt){this.type=type;this.opt=opt}},
  state:{game,players:[{id:"ik"}]},playerId:"ik",
  document:{head,body,
   createElement:t=>new El(t),
   getElementById:id=>zoek(head,id)||zoek(body,id)},
 };
 ctx.window={__fhServerNu:()=>nu,
  addEventListener:(t,f,cap)=>{(listeners[t]??=[]).push(f)}};
 ctx.globalThis=ctx;
 vm.createContext(ctx);
 vm.runInContext(dp+"\n;globalThis.__DP=RONDE_DP_JS;",ctx);
 vm.runInContext(ctx.__DP,ctx);
 const overlay=()=>zoek(body,"dpBevestig");
 const knoppen=()=>overlay()?.children[1]?.children||[];
 return {body,stage,mapWrap,klok,submit,game,klikKnop,overlay,
  knoppen,intervallen,listeners,
  get bestaand(){return bestaand},
  zetNu:v=>{nu=v},nu:()=>nu,
  css:head.children[0]?.textContent||""};
}

test("dp: >8s vraagt eerst, niets verstuurd, timer loopt door",()=>{
 const w=maakWereld({restMs:30000});
 const e=w.klikKnop();
 assert.ok(e._gestopt,"klik tegengehouden voor pano-handler");
 assert.equal(w.bestaand,0,"niets naar de server");
 const o=w.overlay();assert.ok(o,"overlay open");
 assert.equal(o.children[0].textContent,"Weet je het zeker?");
 assert.deepEqual(w.knoppen().map(b=>b.textContent),
  ["Andere plek","Ja, bevestig"]);
 assert.equal(w.game.endsAt,w.nu()+30000,"timer niet aangeraakt");
 // Herhaalde Bevestig-tik: zelfde vraag, nog steeds niets.
 w.klikKnop();
 assert.equal(w.body.children.filter(c=>c.id==="dpBevestig").length,1);
 assert.equal(w.bestaand,0);
});

test("dp: grens exact: 8001ms vraagt, 8000ms en minder direct",()=>{
 const vraag=maakWereld({restMs:8001});
 vraag.klikKnop();
 assert.ok(vraag.overlay(),"8001ms: vragen");
 assert.equal(vraag.bestaand,0);
 for(const rest of [8000,7999,2000,0]){
  const w=maakWereld({restMs:rest});
  w.klikKnop();
  assert.equal(w.overlay(),null,rest+"ms: geen vraag");
  assert.equal(w.bestaand,1,rest+"ms: direct bestaande confirm");
 }
});

test("dp: klok nog niet gestart (foto laadt) vraagt ook",()=>{
 const w=maakWereld({restMs:3000,klokGestart:false});
 w.klikKnop();
 assert.ok(w.overlay(),"volle tijd over: vragen");
 assert.equal(w.bestaand,0);
});

test("dp: definitief stuurt bestaande confirm exact 1x",()=>{
 const w=maakWereld({restMs:45000});
 w.klikKnop();
 const ja=w.knoppen()[1];
 ja.onclick();
 assert.equal(w.bestaand,1,"bestaande route een keer");
 assert.equal(w.overlay(),null,"overlay dicht");
 ja.onclick(); // dubbele tik op verdwenen knop
 assert.equal(w.bestaand,1,"nog steeds exact 1x");
});

test("dp: annuleren terug naar kaart, pin verplaatsbaar, opnieuw vragen kan",()=>{
 // Vanuit pano-modus: annuleren schakelt kaart groot via
 // de bestaande thumbnail-pointerdown.
 const w=maakWereld({restMs:30000,modus:"pano"});
 w.klikKnop();
 w.knoppen()[0].onclick();
 assert.equal(w.overlay(),null,"overlay dicht");
 assert.equal(w.bestaand,0,"niets verstuurd");
 assert.deepEqual(w.mapWrap._ev,["pointerdown"],
  "kaart groot via bestaande wisselroute");
 // Pin verplaatst, opnieuw Bevestig: opnieuw vragen (>8s),
 // dan definitief alsnog 1x.
 w.stage.dataset.modus="kaart";
 w.klikKnop();
 assert.ok(w.overlay(),"opnieuw vragen");
 w.knoppen()[1].onclick();
 assert.equal(w.bestaand,1);
 // Al in kaartmodus annuleren: geen wissel nodig.
 const k=maakWereld({restMs:30000,modus:"kaart"});
 k.klikKnop();k.knoppen()[0].onclick();
 assert.equal(k.mapWrap._ev,undefined,"kaart al groot: geen wissel");
 assert.equal(k.bestaand,0);
});

test("dp: Escape annuleert als Andere plek",()=>{
 const w=maakWereld({restMs:30000,modus:"pano"});
 w.klikKnop();
 (w.listeners.keydown||[]).forEach(f=>f({key:"Escape"}));
 assert.equal(w.overlay(),null);
 assert.deepEqual(w.mapWrap._ev,["pointerdown"]);
 assert.equal(w.bestaand,0);
});

test("dp: onthulling/vast tijdens vraag sluit stil, stuurt niets",()=>{
 // Timer loopt door: auto-pin (T-2s, pano) legt pin vast of
 // ronde wordt onthuld terwijl de vraag openstaat.
 for(const zet of [
  g=>{g.guesses={ik:{lat:1,lng:2}}},
  g=>{g.revealed=true},
 ]){
  const w=maakWereld({restMs:30000});
  w.klikKnop();assert.ok(w.overlay());
  zet(w.game);
  assert.ok(w.intervallen.some(i=>i.ms===250),"bewaker actief");
  w.intervallen.forEach(i=>i.fn());
  assert.equal(w.overlay(),null,"kaartje stil dicht");
  assert.equal(w.bestaand,0,"niets alsnog verstuurd");
 }
 // Nieuwe ronde terwijl vraag openstaat: ook dicht.
 const w=maakWereld({restMs:30000});
 w.klikKnop();
 w.game.round=1;w.game.startedAt+=60000;
 w.intervallen.forEach(i=>i.fn());
 assert.equal(w.overlay(),null,"nieuwe ronde: dicht");
 assert.equal(w.bestaand,0);
});

test("dp: al vast/onthuld of knop uit = ongemoeid doorlaten",()=>{
 const vast=maakWereld({restMs:30000});
 vast.game.guesses={ik:{lat:1,lng:2}};
 vast.klikKnop();
 assert.equal(vast.overlay(),null,"al vast: geen vraag");
 const uit=maakWereld({restMs:30000});
 uit.submit.disabled=true; // geen pin gekozen
 uit.klikKnop();
 assert.equal(uit.overlay(),null,"uitgeschakelde knop: geen vraag");
 assert.equal(uit.bestaand,0);
});
