// Ronde DD: Waar ben ik? echt beeldvullend, geen hint/
// landfase/onthul/skip op de server, observer zonder flits.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const dd=readFileSync(
 new URL("../src/onderdelen/feesthal-ronde-dd.js",import.meta.url),"utf8");

test("dd: laagpatroon, observer direct zonder 40ms-flits",()=>{
 assert.match(dd,/const RONDE_DD_JS="\("\+rondeDdClient\.toString\(\)\+"\)\(\);";/);
 assert.match(dd,/new MutationObserver\(muts=>\{if\(relevant\(muts\)\)schoon\(\)\}\)/);
 assert.doesNotMatch(dd,/setTimeout\(schoon/,"geen debounce op schoonmaken");
 assert.doesNotMatch(dd,/klok=setTimeout/);
});

test("dd: CSS wint specificiteit, codeBar alleen tijdens pano weg",()=>{
 // Elke #codeBar-regel hangt onder html body.cy-pano
 for(const m of dd.matchAll(/[^\n]*#codeBar[^\n]*/g))
  if(m[0].includes("{")||m[0].includes(","))
   assert.match(m[0],/html body\.cy-pano #codeBar/,m[0]);
 assert.match(dd,/html body\.cy-pano main\{padding:0!important/);
 assert.match(dd,/html body\.cy-pano #lobby\{padding:0!important/,
  "86px dode strip (CU) weg");
 assert.match(dd,/clip-path:none!important/);
 assert.match(dd,/html body\.cy-pano #gameView>\.card\{padding:0!important/);
 assert.match(dd,/html body\.cy-pano #gameContent\{[^}]*padding:0!important/);
 assert.match(dd,/#panoStage\{position:absolute!important;\s*inset:0!important/);
 assert.match(dd,/width:23%!important;height:62px!important/,
  "thumbnail 23%x62 rechtsonder");
 assert.match(dd,/left:calc\(100% - 23% - 10px\)!important/);
});

test("dd: timer links, pill rechts, ronde zichtbaar <480px",()=>{
 assert.match(dd,/#panoClock\{position:absolute!important;[^}]*left:10px!important/);
 assert.match(dd,/#panoClock\{[^}]*max-width:34%!important/);
 assert.match(dd,/\.es-spelkop\{position:absolute!important;[^}]*right:10px!important/);
 assert.match(dd,/\.es-spelkop\{[^}]*max-width:calc\(66% - 28px\)!important/);
 // Rekensom: timer eindigt <=10px+34%, pill begint
 // >=100%-10px-(66%-28px)=34%+18px => altijd >=8px gat.
 for(const breedte of [320,360,390,430]){
  const timerRechts=10+0.34*breedte;
  const pillLinks=breedte-10-(0.66*breedte-28);
  assert.ok(pillLinks-timerRechts>=7.99,breedte+"px scherm");
 }
 assert.doesNotMatch(dd,/@media \(max-width:480px\)\{[^}]*eyebrow\{display:none/,
  "ronde niet meer verborgen op telefoons (CY-fout)");
 assert.match(dd,/@media \(max-width:480px\)\{\s*html body\.cy-pano \.es-spelkop \.eyebrow\{display:block!important/);
 assert.match(dd,/#panoActions\{position:absolute!important;\s*left:10px!important/,
  "Bevestig linksonder");
 assert.match(dd,/#panoActions\{[^}]*max-width:calc\(77% - 28px\)!important/,
  "acties raken thumbnail niet");
});

test("dd: geen bars/toasts/Henk/zoom-overlap tijdens pano",()=>{
 for(const sel of ["#reactBar",".tabs","#vbStrip","#bbBlok","#apNu",
  "#axGeoTip",".pano-bediening","#acToast","#rbToast","#selToast",
  ".meer-toast","#auHenk"])
  assert.ok(dd.includes("html body.cy-pano "+sel),sel+" verborgen in pano");
 assert.match(dd,/\.leaflet-control-zoom,\s*html body\.cy-pano #panoStage \.pnlm-controls\{display:none!important\}/);
 assert.match(dd,/leaflet-control-attribution\{\s*position:absolute!important;right:10px!important;\s*bottom:calc\(82px/,
  "OSM-attribution boven thumbnail");
 assert.match(dd,/mapillary-attribution-container\{\s*right:10px!important;\s*bottom:calc\(82px/,
  "Mapillary-attribution boven thumbnail");
 assert.match(dd,/#panoResults:not\(:empty\)\{[^}]*bottom:calc\(106px/,
  "resultaten boven attribution");
 assert.match(dd,/#panoResults #panoCredit\{position:static!important/,
  "credit in sheet, geen overlap onderin");
});

test("dd: server weigert hint/landfase/onthul/skip in pano",async()=>{
 class FakeRoom{
  constructor(){this.gezien=[];this.ready=Promise.resolve();
   this.data={game:{id:"pano"}}}
  async handle(ws,raw){
   try{this.gezien.push(JSON.parse(String(raw)).type)}catch(e){}
   return "basis";
  }
 }
 const ctx={FeesthalRoom:FakeRoom,console};
 vm.createContext(ctx);
 vm.runInContext(dd,ctx);
 const kamer=new FakeRoom();
 for(const type of ["panoHint","panoLandFase","panoReveal","skipRound"]){
  const uit=await kamer.handle({},JSON.stringify({type}));
  assert.equal(uit,undefined,type+" geweigerd");
 }
 assert.deepEqual(kamer.gezien,[],"niets bereikt de basis-handler");
 // Normaal spelverkeer blijft werken
 assert.equal(await kamer.handle({},
  JSON.stringify({type:"panoGuess",lat:1,lng:2})),"basis");
 assert.equal(await kamer.handle({},
  JSON.stringify({type:"endGame"})),"basis",
  "host-uitweg endGame blijft (CY bewaakt host)");
 // skipRound buiten pano blijft bestaan (Mr White-fases)
 kamer.data.game={id:"mrwhite"};
 assert.equal(await kamer.handle({},
  JSON.stringify({type:"skipRound"})),"basis");
 // hint-types ook zonder lopend pano-spel geweigerd
 kamer.data.game=null;
 assert.equal(await kamer.handle({},
  JSON.stringify({type:"panoHint"})),undefined);
});

// --- Minimale fake DOM voor de clientlaag ---
class El{
 constructor(tag){this.tagName=tag.toUpperCase();this.nodeType=1;
  this.id="";this.children=[];this.parentElement=null;
  this.dataset={};this.style={};this.attrs={};this._tekst="";
  const klassen=new Set();this._klassen=klassen;
  this.classList={
   add:(...c)=>c.forEach(x=>klassen.add(x)),
   remove:(...c)=>c.forEach(x=>klassen.delete(x)),
   contains:c=>klassen.has(c),
   toggle:(c,force)=>{const aan=force===undefined
     ?!klassen.has(c):!!force;
    aan?klassen.add(c):klassen.delete(c);return aan}};
 }
 get className(){return [...this._klassen].join(" ")}
 set className(v){this._klassen.clear();
  String(v).split(/\s+/).filter(Boolean)
   .forEach(c=>this._klassen.add(c))}
 get childNodes(){return this.children}
 get textContent(){return this._tekst
  +this.children.map(c=>c.textContent).join("")}
 set textContent(v){this._tekst=String(v);
  for(const c of this.children)c.parentElement=null;
  this.children=[]}
 setAttribute(k,v){this.attrs[k]=String(v)}
 appendChild(c){c.remove?.();c.parentElement=this;
  this.children.push(c);return c}
 prepend(c){c.remove?.();c.parentElement=this;
  this.children.unshift(c);return c}
 remove(){if(this.parentElement){
  const i=this.parentElement.children.indexOf(this);
  if(i>=0)this.parentElement.children.splice(i,1);
  this.parentElement=null}}
 contains(el){for(let n=el;n;n=n.parentElement)
  if(n===this)return true;return false}
 matches(sel){return sel.split(",").some(s=>{s=s.trim();
  if(s.startsWith("#"))return this.id===s.slice(1);
  if(s.startsWith("."))return this._klassen.has(s.slice(1));
  return this.tagName===s.toUpperCase()})}
 querySelectorAll(sel){const uit=[];
  const loop=n=>{for(const c of n.children||[]){
   if(c.nodeType===1&&c.matches(sel))uit.push(c);loop(c)}};
  loop(this);return uit}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
}
const maak=(tag,id,klasse,tekst)=>{
 const el=new El(tag);if(id)el.id=id;
 if(klasse)el.className=klasse;
 if(tekst)el.textContent=tekst;return el;
};

test("dd: client ruimt direct op, pill ververst, credit in sheet",()=>{
 const head=maak("head"),body=maak("body");
 const main=maak("main"),codeBar=maak("div","codeBar");
 const lobby=maak("section","lobby"),gameView=maak("section","gameView");
 const card=maak("div",null,"card"),box=maak("div","gameContent");
 const kop=maak("div",null,"es-spelkop");
 kop.appendChild(maak("div",null,"eyebrow","🌍 Wereld · Ronde 1 / 5"));
 const oudScore=maak("div",null,"live-score","Score ");
 oudScore.appendChild(maak("strong",null,null,"10"));
 kop.appendChild(oudScore);
 const stage=maak("div","panoStage");
 stage.appendChild(maak("div",null,"pano-bediening"));
 const acties=maak("div","panoActions");
 const resultaten=maak("div","panoResults");
 resultaten.appendChild(maak("div",null,"player","Frank 900"));
 const credit=maak("div","panoCredit",null,"Foto: Mapillary");
 const vb=maak("div","vbStrip");
 const bb=maak("div","bbBlok");bb.dataset.sleutel="1-dicht-mag-geenpin";
 bb.appendChild(maak("button","bbLandOpen",null,"Landfase"));
 const dubbel=maak("div",null,"live-score","Score 999");
 for(const el of [kop,stage,acties,resultaten,credit,vb,bb,dubbel])
  box.appendChild(el);
 card.appendChild(box);gameView.appendChild(maak("div","apNu"));
 gameView.appendChild(card);lobby.appendChild(gameView);
 main.appendChild(codeBar);main.appendChild(lobby);
 body.appendChild(main);
 body.appendChild(maak("div","axGeoTip"));
 const toast=maak("div","acToast","zichtbaar","Henk zegt iets");
 body.appendChild(toast);
 const zoek=(n,id)=>{if(n.id===id)return n;
  for(const c of n.children||[]){const v=zoek(c,id);if(v)return v}
  return null};
 let observerCb=null;
 const ctx={
  console,setTimeout:()=>0,
  FeesthalRoom:class{async handle(){}},
  Event:class{constructor(type){this.type=type}},
  window:{dispatchEvent:()=>true},
  MutationObserver:class{constructor(cb){observerCb=cb}
   observe(){}},
  state:{game:{id:"pano",round:1,total:5,modus:"europa"},
   players:[{id:"ik",score:1234,host:true}]},
  playerId:"ik",pointUnit:()=>"bitterballen",
  document:{head,body,
   createElement:t=>new El(t),
   createTextNode:t=>({nodeType:3,textContent:String(t),
    parentElement:null,remove(){if(this.parentElement){
     const i=this.parentElement.children.indexOf(this);
     if(i>=0)this.parentElement.children.splice(i,1);
     this.parentElement=null}}}),
   getElementById:id=>zoek(head,id)||zoek(body,id),
   querySelectorAll:sel=>body.querySelectorAll(sel)},
 };
 ctx.globalThis=ctx;
 vm.createContext(ctx);
 vm.runInContext(dd+"\n;globalThis.__DD=RONDE_DD_JS;",ctx);
 vm.runInContext(ctx.__DD,ctx);
 assert.ok(body.classList.contains("cy-pano"));
 assert.equal(zoek(body,"vbStrip"),null,"vbStrip echt weg");
 assert.equal(zoek(body,"apNu"),null,"apNu echt weg");
 assert.equal(zoek(body,"axGeoTip"),null,"axGeoTip echt weg");
 assert.equal(stage.querySelector(".pano-bediening"),null,
  "pano-bediening echt weg");
 const bbNa=zoek(body,"bbBlok");
 assert.ok(bbNa,"bb-tombstone blijft tegen 800ms-herschepping");
 assert.equal(bbNa.childNodes.length,0,"landfase-inhoud weg");
 assert.equal(bbNa.dataset.sleutel,"1-dicht-mag-geenpin");
 assert.equal(box.querySelectorAll(".live-score").length,1,
  "dubbele score weg");
 assert.equal(kop.querySelector(".eyebrow").textContent,
  "🇪🇺 Ronde 2 / 5","ronde zichtbaar en actueel");
 assert.equal(kop.querySelector(".live-score").textContent,
  "Score 1234 bitterballen","score ververst, niet stale");
 assert.equal(credit.parentElement,resultaten,
  "credit in resultaten-sheet");
 assert.ok(!toast.classList.contains("zichtbaar"),"toast uit");
 // Herschapen vbStrip + nieuwe score: observer synchroon,
 // geen timer nodig (geen flits-frame).
 ctx.state.players[0].score=2000;
 const vb2=maak("div","vbStrip");box.appendChild(vb2);
 observerCb([{target:box,addedNodes:[vb2]}]);
 assert.equal(zoek(body,"vbStrip"),null,"direct weer weg");
 assert.equal(kop.querySelector(".live-score").textContent,
  "Score 2000 bitterballen","pill ververst mee");
 // Stage weg = pano voorbij, balken mogen terug
 stage.remove();
 observerCb([{target:box,addedNodes:[]}]);
 assert.ok(!body.classList.contains("cy-pano"));
});
