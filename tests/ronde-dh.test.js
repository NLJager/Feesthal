// Ronde DH: podium/finale. Rang-hoogte 1>2>3 (ook bij
// 2 spelers, waar nth-child nr.2 het hoogst maakte),
// ranglijst nette 1-koloms rijen zonder overlap-krimp,
// container scrollbaar binnen gemeten hoogte met zichtbaar
// balkje + indicator, CTA sticky, hint-bewijsbord weg
// tijdens finale maar ongemoeid tijdens Mr White.
// Alleen deze laag; bouw/eindblok doet de parent.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const lees=f=>readFileSync(
 new URL("../src/onderdelen/"+f,import.meta.url),"utf8");

class El{
 constructor(tag="div"){this.tagName=tag;this.id="";
  this.children=[];this.parentElement=null;this.textContent="";
  this.dataset={};this.attrs={};this.listeners={};
  this._cls=new Set();this.scrollTop=0;this.scrollHeight=0;
  this.clientHeight=0;this.rectTop=120;this.verwijderd=false;
  this.style={props:{},
   setProperty:(k,v)=>{this.style.props[k]=v}};}
 get classList(){const s=this._cls;return{
  add:(...c)=>c.forEach(x=>s.add(x)),
  remove:(...c)=>c.forEach(x=>s.delete(x)),
  contains:c=>s.has(c),
  toggle:(c,v)=>{v?s.add(c):s.delete(c)}}}
 set className(v){this._cls=new Set(String(v).split(/\s+/)
  .filter(Boolean))}
 get className(){return[...this._cls].join(" ")}
 get lastChild(){return this.children[this.children.length-1]
  ||null}
 setAttribute(k,v){this.attrs[k]=v}
 appendChild(c){c.parentElement?.children.splice(
   c.parentElement.children.indexOf(c),1);
  c.parentElement=this;this.children.push(c);return c}
 remove(){this.verwijderd=true;
  if(this.parentElement){const i=this.parentElement.children
   .indexOf(this);if(i>=0)this.parentElement.children.splice(i,1);
   this.parentElement=null}}
 *loop(){yield this;for(const c of this.children)yield*c.loop()}
 querySelectorAll(sel){const klassen=sel.split(",")
  .map(s=>s.trim().replace(/^\./,""));
  return[...this.loop()].filter(e=>e!==this
   &&klassen.some(k=>e._cls.has(k)))}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
 getBoundingClientRect(){return{top:this.rectTop}}
 addEventListener(t,f){(this.listeners[t]??=[]).push(f)}
 vuur(t){for(const f of this.listeners[t]||[])f()}
}

function kolom(rang,naam){
 const col=new El();col.className="podium-col";
 const naamEl=new El();naamEl.className="podium-name";
 naamEl.textContent=naam;
 const stap=new El();stap.className="podium-step";
 stap.textContent=String(rang);
 col.appendChild(naamEl);col.appendChild(stap);
 return col;
}

function maakWereld({rangen=[1,2],spel="podium",
 scrollHeight=900,clientHeight=500}={}){
 const body=new El("body"),head=new El("head");
 const box=new El();box.id="gameContent";
 box.scrollHeight=scrollHeight;box.clientHeight=clientHeight;
 const podium=new El();podium.className="podium";
 const cols=rangen.map((r,i)=>kolom(r,"Speler"+r));
 cols.forEach(c=>podium.appendChild(c));
 if(rangen.length)box.appendChild(podium);
 const bewijs=new El();bewijs.id="bjBewijs";
 const fiche=new El();fiche.id="bjWhite";
 box.appendChild(bewijs);box.appendChild(fiche);
 body.appendChild(box);
 const observers=[];
 class NepObserver{
  constructor(cb){this.cb=cb;observers.push(this)}
  observe(){}
 }
 const document={body,head,
  getElementById:id=>[...body.loop(),...head.loop()]
   .find(e=>e.id===id)||null,
  createElement:t=>new El(t)};
 const ctx={document,console,setTimeout,clearTimeout,
  MutationObserver:NepObserver,
  state:{game:{id:spel}},
  window:{addEventListener(){}}};
 vm.createContext(ctx);
 vm.runInContext(lees("feesthal-ronde-dh.js")
  +";rondeDhClient();",ctx);
 return{body,head,box,cols,bewijs,fiche,document,ctx,
  muteer:()=>observers.forEach(o=>o.cb())};
}

test("dh css: rang-hoogtes 1>2>3, onderkant gelijk, volgorde 2-1-3",()=>{
 const dh=lees("feesthal-ronde-dh.js");
 const hoogte=r=>Number(dh.match(new RegExp(
  `data-dh-rang="${r}"\\] \\.podium-step\\{\\s*height:(\\d+)px`))[1]);
 assert.ok(hoogte(1)>hoogte(2)&&hoogte(2)>hoogte(3),
  `1=${hoogte(1)} 2=${hoogte(2)} 3=${hoogte(3)}`);
 assert.match(dh,/align-items:flex-end!important/);
 assert.match(dh,/justify-content:flex-end!important/);
 assert.match(dh,/data-dh-rang="2"\]\{order:1\}/);
 assert.match(dh,/data-dh-rang="1"\]\{order:2\}/);
 assert.match(dh,/data-dh-rang="3"\]\{order:3\}/);
 // Geen nth-child-hoogtes meer (dat was de 2-speler-bug)
 // en geen stagger-transform op kolommen/stappen.
 assert.doesNotMatch(dh,/nth-child\(\d\) \.podium-step/);
 assert.match(dh,/\.podium-col\{[^}]*animation:none!important/s);
 assert.match(dh,/const RONDE_DH_JS=/);
});

test("dh: 2 spelers [1,2] krijgen rang 1 en 2, niet DOM-positie",()=>{
 const{body,cols}=maakWereld({rangen:[1,2]});
 assert.equal(body.classList.contains("dh-podium"),true);
 assert.deepEqual(cols.map(c=>c.dataset.dhRang),["1","2"]);
});

test("dh: 3 spelers [2,1,3] houden hun echte rang",()=>{
 const{cols}=maakWereld({rangen:[2,1,3]});
 assert.deepEqual(cols.map(c=>c.dataset.dhRang),
  ["2","1","3"]);
});

test("dh css: ranglijst 1 kolom, geen krimp/max-height, nette rijen",()=>{
 const dh=lees("feesthal-ronde-dh.js");
 assert.match(dh,/#gameContent>\*\{[^}]*flex:0 0 auto!important/s);
 assert.match(dh,/grid-template-columns:1fr!important/);
 assert.match(dh,/#allesBadges \.players/);
 assert.match(dh,/max-height:none!important;overflow:visible!important/);
 assert.match(dh,/\.sel-rang-rij,[^}]*position:static!important/s);
 assert.match(dh,/\.player-name\{[^}]*min-width:0!important/s);
 assert.match(dh,/\.es-pod-pane\.es-aan\{[^}]*overflow:visible!important/s);
});

test("dh css: container scrollt binnen gemeten hoogte, balkje zichtbaar",()=>{
 const dh=lees("feesthal-ronde-dh.js");
 assert.match(dh,/overflow-y:auto!important/);
 assert.match(dh,/max-height:min\(100%,calc\(var\(--app-hoogte,100svh\)/);
 assert.match(dh,/var\(--dh-top,0px\)/);
 assert.match(dh,/#gameContent::-webkit-scrollbar\{\s*width:6px\}/);
 assert.match(dh,/#gameContent::-webkit-scrollbar-thumb/);
 assert.match(dh,/scrollbar-width:thin/);
 assert.match(dh,/scrollbar-color:/);
 // Knoppen bereikbaar zonder scrollen.
 assert.match(dh,/#esPodiumCta\{[^}]*position:sticky!important;bottom:0!important/s);
 assert.match(dh,/\.dh-scroll-hint\{[^}]*position:sticky!important/s);
});

test("dh: gemeten top gezet, indicator aan tot onderkant bereikt",()=>{
 const{box,document}=maakWereld();
 assert.equal(box.style.props["--dh-top"],"120px");
 const hint=document.getElementById("dhScrollHint");
 assert.ok(hint,"indicator bestaat");
 assert.equal(box.lastChild,hint,"indicator is laatste kind");
 assert.equal(hint.classList.contains("dh-weg"),false,
  "meer onder de vouw: indicator zichtbaar");
 box.scrollTop=400;box.vuur("scroll");
 assert.equal(hint.classList.contains("dh-weg"),true,
  "onderkant bereikt: indicator weg");
 box.scrollTop=0;box.vuur("scroll");
 assert.equal(hint.classList.contains("dh-weg"),false);
});

test("dh: geen indicator als alles past",()=>{
 const{document}=maakWereld({scrollHeight:480,
  clientHeight:500});
 const hint=document.getElementById("dhScrollHint");
 assert.equal(hint.classList.contains("dh-weg"),true);
});

test("dh: bewijsbord weg op podium, ook als BJ het herschept",()=>{
 const{box,bewijs,fiche,muteer}=maakWereld();
 assert.equal(bewijs.verwijderd,true);
 assert.equal(fiche.verwijderd,true);
 // BJ herschept op /mr white/-tekstmatch in de stemchips.
 const opnieuw=new El();opnieuw.id="bjBewijs";
 box.appendChild(opnieuw);
 muteer();
 assert.equal(opnieuw.verwijderd,true,
  "observer haalt herschapen bord direct weg");
 const dh=lees("feesthal-ronde-dh.js");
 assert.match(dh,/body\.dh-podium div#bjBewijs/);
});

test("dh: tijdens Mr White blijft het bewijsbord staan",()=>{
 const{body,bewijs,fiche,document}=maakWereld(
  {rangen:[],spel:"mrwhite"});
 // Geen .podium in beeld en geen podium-state.
 assert.equal(body.classList.contains("dh-podium"),false);
 assert.equal(bewijs.verwijderd,false);
 assert.equal(fiche.verwijderd,false);
 assert.equal(document.getElementById("dhScrollHint"),null);
});
