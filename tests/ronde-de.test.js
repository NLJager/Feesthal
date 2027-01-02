// Ronde DE: UI/lobby-audit. CV-watchdog geneutraliseerd
// (CW blijft enige joinroute), clip +12px, tab-scroll-reset
// + pijl-sync, codevak safe-area, geen vinkje in
// Instellingen, CTA-radius 17, Extra-DOM weg, theme-color
// oranje. Alleen deze laag; bouw/eindblok doet de parent.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const lees=f=>readFileSync(
 new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
const wacht=ms=>new Promise(r=>setTimeout(r,ms));

class El{
 constructor(id=""){this.id=id;this.children=[];this.value="";
  this.textContent="";this.content="";this.scrollTop=0;
  this._cls=new Set();this.listeners={};this.attrs={};
  this.scrolls=0;this.focuses=0;this.selects=0;this.blurs=0;
  this.verwijderd=false;}
 get classList(){const s=this._cls;return{
  add:(...c)=>c.forEach(x=>s.add(x)),
  remove:(...c)=>c.forEach(x=>s.delete(x)),
  contains:c=>s.has(c),
  toggle:(c,v)=>{v?s.add(c):s.delete(c)}}}
 setAttribute(k,v){this.attrs[k]=v}
 hasAttribute(k){return k in this.attrs}
 appendChild(c){this.children.push(c);return c}
 remove(){this.verwijderd=true}
 querySelector(){return null}
 scrollIntoView(){this.scrolls++}
 focus(){this.focuses++}
 select(){this.selects++}
 blur(){this.blurs++}
 addEventListener(t,f){(this.listeners[t]??=[]).push(f)}
}

function maakWereld(){
 const els={};
 for(const id of["joinBox","roomcode","join","showJoin","name",
  "lobby","panel-home","panel-games","panel-look","ruSwitchKnop",
  "asKnop","asPaneel","cwCodeFout","cvCodeFout","dbSluit"])
  els[id]=new El(id);
 els.joinBox._cls.add("hidden");
 els.name.value="Frank";
 const body=new El("body");
 const meta=new El();meta.attrs={name:"theme-color"};
 meta.content="#10121b";
 const puntjes=[new El(),new El()];
 puntjes[1]._cls.add("ru-aan");
 els.ruSwitchKnop.textContent="↑";
 const winListeners={};
 const observers=[];
 class NepObserver{
  constructor(cb){this.cb=cb;observers.push(this)}
  observe(){}
 }
 const document={
  body,head:new El("head"),activeElement:null,
  getElementById:id=>els[id]??null,
  createElement:()=>new El(),
  querySelector:s=>s.includes("theme-color")?meta:null,
  querySelectorAll:s=>s===".panel"
   ?[els["panel-home"],els["panel-games"],els["panel-look"]]
   :s===".ru-puntjes i"?puntjes:[],
  addEventListener(){},
 };
 const ctx={document,console,setTimeout,clearTimeout,
  MutationObserver:NepObserver,
  window:{addEventListener:(t,f)=>{(winListeners[t]??=[]).push(f)}}};
 vm.createContext(ctx);
 vm.runInContext(lees("feesthal-ronde-de.js")+";rondeDeClient();",ctx);
 const vuur=(type,doel,extra={})=>{
  const e={target:{closest:s=>doel[s]??null},...extra};
  for(const f of winListeners[type]||[])f(e);
 };
 const muteer=()=>observers.forEach(o=>o.cb());
 return{els,body,meta,puntjes,document,vuur,muteer};
}

test("de css: clip +12, safe-area, geen vinkje, CTA 17",()=>{
 const de=lees("feesthal-ronde-de.js");
 assert.match(de,/clip-path:inset\(0 0 calc\(134px \+ var\(--cu-onder,12px\)\) 0\)/);
 assert.match(de,/env\(safe-area-inset-top,0px\)/);
 assert.match(de,/#panel-look button\.avatar-choice\.selected::after/);
 assert.match(de,/#panel-look button\.lq-thema\.gekozen::after/);
 assert.doesNotMatch(de,/#setup button\.avatar-choice\.selected::after/,
  "vinkje alleen in Instellingen weg, start ongemoeid");
 assert.match(de,/#selCtaBalk button\{border-radius:17px!important\}/);
 assert.match(de,/const RONDE_DE_JS=/);
 // Geen eigen join/fetch: CW-route blijft de enige.
 assert.doesNotMatch(de,/fetch\(|\/api\/join|enterLobby/);
});

test("de: theme-color oranje en Extra-DOM verwijderd",()=>{
 const{els,meta}=maakWereld();
 assert.equal(meta.content,"#ff8c1a");
 assert.equal(els.asKnop.verwijderd,true);
 assert.equal(els.asPaneel.verwijderd,true);
});

test("de: watchdog na ✕ heropent/scrollt/focust niet",()=>{
 const{els,body,vuur,muteer}=maakWereld();
 // Vak open, verkeerde code, CW-fout zichtbaar.
 body._cls.add("cn-join-open");
 els.joinBox._cls.delete("hidden");
 els.cwCodeFout._cls.add("cw-aan");muteer();
 // Gebruiker sluit met ✕ (DB doet het sluiten zelf).
 vuur("click",{"#dbSluit":els.dbSluit});
 body._cls.delete("cn-join-open");
 els.joinBox._cls.add("hidden");
 // CV-watchdog vuurt alsnog na 7s: heropen + fout + focus.
 body._cls.add("rz-join-open","cm-join-open","cn-join-open",
  "cv-join-fout");
 els.joinBox._cls.delete("hidden");
 els.cvCodeFout._cls.add("cv-aan");
 muteer();
 assert.equal(body.classList.contains("cv-join-fout"),false);
 assert.equal(els.cvCodeFout.classList.contains("cv-aan"),false);
 assert.equal(body.classList.contains("cn-join-open"),false,
  "✕ blijft gerespecteerd");
 assert.equal(els.joinBox.classList.contains("hidden"),true);
 els.joinBox.scrollIntoView();
 assert.equal(els.joinBox.scrolls,0,"geen scroll naar codevak");
 els.roomcode.focus();els.roomcode.select();
 assert.equal(els.roomcode.focuses,0,"geen refocus na sluiten");
 assert.equal(els.roomcode.selects,0);
});

test("de: watchdog tijdens CW-fout laat vak open, geen refocus",()=>{
 const{els,body,vuur,muteer}=maakWereld();
 vuur("click",{"#join,#showJoin":els.join});
 body._cls.add("cn-join-open");
 els.joinBox._cls.delete("hidden");
 els.cwCodeFout._cls.add("cw-aan");muteer();
 // CW mag direct na de fout selecteren (overtypen).
 els.roomcode.select();
 assert.equal(els.roomcode.selects,1);
 // Gebruiker corrigeert de code; watchdog vuurt daarna.
 els.roomcode.value="ABCD";
 for(const f of els.roomcode.listeners.input||[])f();
 body._cls.add("cv-join-fout");
 els.cvCodeFout._cls.add("cv-aan");
 muteer();
 assert.equal(body.classList.contains("cv-join-fout"),false);
 assert.equal(els.joinBox.classList.contains("hidden"),false,
  "vak blijft open zoals CW het liet");
 assert.equal(body.classList.contains("cn-join-open"),true);
 els.roomcode.focus();els.roomcode.select();
 assert.equal(els.roomcode.focuses,0,"geen refocus na CW-fout");
 assert.equal(els.roomcode.selects,1,
  "geen selectie over de correctie heen");
});

test("de: eerste Meedoen-tik focust zonder scroll",()=>{
 const{els,vuur}=maakWereld();
 vuur("click",{"#join,#showJoin":els.join});
 els.joinBox.scrollIntoView(); // CN/UX zouden dit doen
 els.roomcode.focus();
 assert.equal(els.joinBox.scrolls,0);
 assert.equal(els.roomcode.focuses,1,"focus mag wel");
});

test("de: naam leeg + geldige code focust naamveld",async()=>{
 const{els,vuur}=maakWereld();
 els.roomcode.value="ABCD";els.name.value="";
 vuur("click",{"#join,#showJoin":els.join});
 await wacht(90);
 assert.equal(els.name.focuses,1);
 assert.equal(els.name.scrolls,1);
});

test("de: tabwissel reset lobby-scroll en synct pijl",async()=>{
 const{els,puntjes,vuur}=maakWereld();
 els.lobby.scrollTop=640;
 els["panel-games"].scrollTop=300;
 els["panel-look"].scrollTop=220;
 const tab=new El();tab.dataset={tab:"games"};
 vuur("click",{"[data-tab]":tab});
 await wacht(120);
 assert.equal(els.lobby.scrollTop,0);
 assert.equal(els["panel-games"].scrollTop,0);
 assert.equal(els["panel-look"].scrollTop,0);
 assert.equal(els.ruSwitchKnop.textContent,"↓");
 assert.equal(puntjes[0].classList.contains("ru-aan"),true);
 assert.equal(puntjes[1].classList.contains("ru-aan"),false);
});

test("de: tabwissel tijdens spel reset niets",async()=>{
 const{els,body,vuur}=maakWereld();
 body.attrs["data-ingame"]="";
 els.lobby.scrollTop=640;
 const tab=new El();tab.dataset={tab:"look"};
 vuur("click",{"[data-tab]":tab});
 await wacht(120);
 assert.equal(els.lobby.scrollTop,640);
});
