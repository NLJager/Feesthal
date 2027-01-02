// Ronde DL: lobby-pijl state-sync + geen blauwe tap-flits.
// Browser-matrix: Opera Android, Safari iPhone, Chrome —
// dezelfde laag, geen UA-branching; profielen verschillen in
// viewport/safe-area/visualViewport-aanwezigheid.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const dl=readFileSync(new URL(
 "../src/onderdelen/feesthal-ronde-dl.js",import.meta.url),"utf8");

test("dl: tap-highlight globaal uit, focus-ring themakleur",()=>{
 assert.match(dl,/html\{-webkit-tap-highlight-color:transparent\}/);
 assert.match(dl,/html body \*\{-webkit-tap-highlight-color:transparent\}/);
 assert.match(dl,/#ruSwitchKnop:active\{[^}]*brightness/);
 assert.match(dl,/#ruSwitchKnop:focus-visible\{[^}]*var\(--accent/);
 assert.doesNotMatch(dl,/navigator\.userAgent|OPR\/|CriOS|FxiOS/,
  "geen UA-branching: alle browsers zelfde code");
});

class El{
 constructor(tag){this.tagName=tag.toUpperCase();this.id="";
  this.children=[];this.parentElement=null;this.dataset={};
  this.textContent="";this.scrollTop=0;this.offsetTop=0;
  this._rect={top:900,height:600};this.attrs={};
  const k=new Set();this._k=k;
  this.classList={add:(...c)=>c.forEach(x=>k.add(x)),
   remove:(...c)=>c.forEach(x=>k.delete(x)),
   contains:c=>k.has(c),
   toggle:(c,f)=>{const aan=f===undefined?!k.has(c):!!f;
    aan?k.add(c):k.delete(c);return aan}};
 }
 set className(v){this._k.clear();
  String(v).split(/\s+/).filter(Boolean).forEach(c=>this._k.add(c))}
 get className(){return[...this._k].join(" ")}
 appendChild(c){c.parentElement=this;this.children.push(c);return c}
 setAttribute(k,v){this.attrs[k]=v}
 getBoundingClientRect(){return this._rect}
 scrollTo(o){this.scrollTop=o.top;this._scrollNaar=o}
 scrollIntoView(o){this._intoView=o}
 blur(){this._blur=true}
 closest(sel){
  let el=this;
  while(el){
   if(sel.startsWith("#")&&el.id===sel.slice(1))return el;
   if(sel==="[data-tab]"&&el.dataset.tab)return el;
   el=el.parentElement;
  }
  return null;
 }
 querySelectorAll(sel){
  const uit=[];const loop=e=>{e.children.forEach(c=>{
   if(sel===".ru-puntjes i"&&c.tagName==="I")uit.push(c);
   loop(c)})};
  loop(this);return uit;
 }
 addEventListener(){}
}

function maakWereld(profiel){
 const byId={};
 const mk=(tag,id,ouder)=>{const e=new El(tag);e.id=id;
  if(ouder)ouder.appendChild(e);if(id)byId[id]=e;return e};
 const body=new El("body"),head=new El("head");
 const home=mk("section","panel-home",body);home.classList.add("active");
 const lobby=mk("div","lobby",home);
 const tafel=mk("div","lqTafelKaart",lobby);tafel.offsetTop=800;
 const sw=mk("div","ruSwitch",body);
 const knop=mk("button","ruSwitchKnop",sw);knop.textContent="↓";
 const puntjes=new El("span");puntjes.className="ru-puntjes";
 sw.appendChild(puntjes);
 const p1=new El("i"),p2=new El("i");
 puntjes.appendChild(p1);puntjes.appendChild(p2);p1.classList.add("ru-aan");
 const tabLobby=new El("button");tabLobby.dataset.tab="home";
 body.appendChild(tabLobby);
 const listeners={};
 const timers=[];
 const document={body,head,hidden:false,
  getElementById:id=>byId[id]||null,
  createElement:tag=>new El(tag),
  querySelectorAll:sel=>body.querySelectorAll(sel),
  addEventListener:(t,f)=>{(listeners[t]??=[]).push(f)}};
 const window={innerHeight:profiel.hoogte,
  visualViewport:profiel.vv?{height:profiel.hoogte-90}:undefined,
  addEventListener:(t,f)=>{(listeners[t]??=[]).push(f)}};
 const ctx=vm.createContext({window,document,console,
  setTimeout:(f,ms)=>{timers.push({f,ms});return timers.length},
  MutationObserver:class{observe(){}}});
 vm.runInContext(dl+"\nrondeDlClient();",ctx);
 const vuurTimers=()=>{timers.splice(0).forEach(t=>t.f())};
 const klik=doel=>{
  const e={target:doel,preventDefault(){this._pd=true},
   stopPropagation(){},stopImmediatePropagation(){this._si=true}};
  (listeners.click||[]).forEach(f=>f(e));return e;
 };
 return {home,lobby,tafel,knop,p1,p2,tabLobby,klik,vuurTimers,
  css:head.children[0]?.textContent||""};
}

const PROFIELEN=[
 {naam:"Opera Android",hoogte:780,vv:true},
 {naam:"Safari iPhone",hoogte:844,vv:true},
 {naam:"Chrome Android",hoogte:800,vv:true},
 {naam:"Chrome desktop",hoogte:900,vv:false},
];
for(const profiel of PROFIELEN){
 test("dl matrix "+profiel.naam+": pijl sync + klik beide kanten",()=>{
  const w=maakWereld(profiel);
  w.vuurTimers();
  assert.equal(w.knop.textContent,"↓","scherm1: pijl omlaag");
  assert.ok(w.p1.classList.contains("ru-aan"));
  // Naar tafel scrollen -> pijl omhoog
  w.tafel._rect={top:80,height:600};w.lobby.scrollTop=800;
  w.klik(w.tabLobby);w.vuurTimers();
  assert.equal(w.knop.textContent,"↑","tafel: pijl omhoog");
  assert.ok(w.p2.classList.contains("ru-aan"));
  // Andere pagina en terug, browser herstelt scroll naar tafel
  w.home.classList.remove("active");
  w.knop.textContent="↓"; // DE-reset terwijl verborgen
  w.home.classList.add("active");
  w.klik(w.tabLobby);w.vuurTimers();
  assert.equal(w.knop.textContent,"↑",
   "terug van andere pagina: pijl klopt met herstelde positie");
  // Klik bij tafel -> naar boven, stale closure genegeerd
  const e=w.klik(w.knop);
  assert.ok(e._si,"klik overgenomen in capture");
  assert.equal(w.lobby.scrollTop,0,"klik bij tafel scrollt omhoog");
  assert.ok(w.knop._blur,"focus weg na tik, geen blauw");
  // Klik boven -> naar tafel
  w.tafel._rect={top:900,height:600};w.vuurTimers();
  assert.equal(w.knop.textContent,"↓");
  w.klik(w.knop);
  assert.ok(w.tafel._intoView,"klik boven scrollt naar tafel");
  assert.match(w.css,/-webkit-tap-highlight-color:transparent/);
 });
}
