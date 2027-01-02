// Ronde DJ: onthulling Waar ben ik? (Frank Android-
// screenshots na DG): ? zichtbaar, pill "Wereld · …"
// afgekapt, attributie rechts afgekapt, pin-tooltip rechts
// afgekapt. Root cause eerste drie: DD+DG schoon() zette
// bezig=true en returnde vroeg bij "nog geen stage"
// (lobby-start) zonder bezig=false, dus beide lagen waren
// voorgoed dood en alleen kale DD/CY-CSS werkte. Deze
// tests starten daarom ZONDER stage (echte route), in
// tegenstelling tot ronde-dd/dg.test.js die mét stage
// begonnen en de bug misten. Tooltip-klem is nieuw in DJ.
// Bouw/eindblok-registratie doet de coordinator.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const lees=f=>readFileSync(
 new URL("../src/onderdelen/"+f,import.meta.url),"utf8");
const dd=lees("feesthal-ronde-dd.js");
const dg=lees("feesthal-ronde-dg.js");
const dj=lees("feesthal-ronde-dj.js");

test("dj: bezig-reset in finally in DD en DG (bron-fix)",()=>{
 for(const [naam,bron] of [["dd",dd],["dg",dg]]){
  assert.match(bron,/\}catch\(e\)\{\}finally\{bezig=false\}/,
   naam+": bezig reset ook na vroege return");
  assert.doesNotMatch(bron,/\}catch\(e\)\{\}\s*\n\s*bezig=false;/,
   naam+": oude reset-na-try (overgeslagen bij return) weg");
 }
 // ?/banner-CSS alleen op cy-pano: weg ook als DG-JS hapert
 assert.match(dg,/html body\.cy-pano #rjHelp,\s*html body\.cy-pano \.rj-help,\s*html body\.cy-pano #rjBanner\{display:none!important\}/);
});

test("dj: laagpatroon, tooltip-CSS, geen Henk/chat",()=>{
 assert.match(dj,/const RONDE_DJ_JS="\(\"\+rondeDjClient\.toString\(\)\+"\)\(\);";/);
 assert.match(dj,/window\.__fhDj/,"dubbele registratie veilig");
 assert.match(dj,/#panoStage \.leaflet-tooltip\{[^}]*max-width:calc\(var\(--dg-breedte,100vw\) - 24px\)!important;[^}]*white-space:normal!important/);
 assert.match(dj,/\.leaflet-tooltip-top:before\{\s*left:calc\(50% - var\(--dj-shift,0px\)\)!important;/,
  "pijltje schuift mee terug boven de pin");
 assert.doesNotMatch(dj,/auHenk|esChat|meer-toast/,
  "Henk/chat blijft stil tijdens spel");
});

// --- Minimale fake DOM (zoals ronde-dg.test.js) ---
class El{
 constructor(tag){this.tagName=tag.toUpperCase();this.nodeType=1;
  this.id="";this.children=[];this.parentElement=null;
  this.dataset={};this.attrs={};this._tekst="";this._props={};
  this._rect=null;
  this.style={marginLeft:"",marginTop:"",
   setProperty:(k,v)=>{this._props[k]=String(v)}};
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
 // Rect volgt de inline margin, zoals een echte browser:
 // marginLeft schuift de box, Leaflets transform zit in
 // de basis-rect verwerkt.
 getBoundingClientRect(){
  const b=this._rect||{left:0,top:0,width:0,height:0};
  const ml=parseFloat(this.style.marginLeft)||0;
  const mt=parseFloat(this.style.marginTop)||0;
  return {left:b.left+ml,top:b.top+mt,width:b.width,
   height:b.height,right:b.left+ml+b.width,
   bottom:b.top+mt+b.height};
 }
 matches(sel){return sel.split(",").some(s=>{
  const delen=s.trim().split(/\s+/);
  const simpel=(el,d)=>d.startsWith("#")?el.id===d.slice(1)
   :d.startsWith(".")?el._klassen.has(d.slice(1))
   :el.tagName===d.toUpperCase();
  if(!simpel(this,delen[delen.length-1]))return false;
  let n=this.parentElement;
  for(let i=delen.length-2;i>=0;i--){
   while(n&&!simpel(n,delen[i]))n=n.parentElement;
   if(!n)return false;n=n.parentElement;
  }
  return true})}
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

// Wereld start als lobby: gameContent leeg, GEEN stage.
// Dat is de echte route die DD/DG doodde.
function maakWereld(bron,globaal){
 const head=maak("head"),body=maak("body"),html=maak("html");
 const box=maak("div","gameContent");
 body.appendChild(box);
 const zoek=(n,id)=>{if(n.id===id)return n;
  for(const c of n.children||[]){const v=zoek(c,id);if(v)return v}
  return null};
 const vv={width:390,height:700,offsetTop:0,offsetLeft:0,
  listeners:{},
  addEventListener(t,f){(this.listeners[t]??=[]).push(f)}};
 const timers=[];let observerCb=null;
 const ctx={console,
  // DD heeft een serverdeel boven de clientlaag
  FeesthalRoom:class{},
  setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length},
  clearTimeout:()=>{},
  Event:class{constructor(type){this.type=type}},
  MutationObserver:class{constructor(cb){observerCb=cb}
   observe(){}},
  state:{game:{id:"pano",round:1,total:5,modus:"wereld",
    revealed:true},
   players:[{id:"ik",score:1234,host:true}]},
  playerId:"ik",pointUnit:()=>"punten",
  document:{head,body,documentElement:html,
   createElement:t=>new El(t),
   createTextNode:t=>({nodeType:3,textContent:String(t),
    parentElement:null,remove(){if(this.parentElement){
     const i=this.parentElement.children.indexOf(this);
     if(i>=0)this.parentElement.children.splice(i,1);
     this.parentElement=null}}}),
   getElementById:id=>zoek(head,id)||zoek(body,id),
   querySelectorAll:sel=>body.querySelectorAll(sel)}};
 ctx.window={visualViewport:vv,innerWidth:390,innerHeight:700,
  addEventListener:()=>{},dispatchEvent:()=>true};
 ctx.globalThis=ctx;
 vm.createContext(ctx);
 vm.runInContext(bron+"\n;globalThis.__LAAG="+globaal+";",ctx);
 vm.runInContext(ctx.__LAAG,ctx);
 return {ctx,body,box,zoek,
  get observerCb(){return observerCb},
  flush:()=>{const t=timers.splice(0);t.forEach(x=>x.fn())}};
}
const kopMetStage=()=>{
 const kop=maak("div",null,"es-spelkop");
 // Originele pano-kop, zoals in de screenshot afgekapt
 kop.appendChild(maak("div",null,"eyebrow",
  "🌍 Wereld · Ronde 2 / 5"));
 const ls=maak("div",null,"live-score","Score ");
 ls.appendChild(maak("strong",null,null,"10"));
 kop.appendChild(ls);
 const stage=maak("div","panoStage");
 stage.dataset.modus="kaart";
 stage._rect={left:0,top:0,width:390,height:700};
 return {kop,stage};
};

test("dj: DG leeft na lobby-start, ? weg, pill volledig",()=>{
 const w=maakWereld(dg,"RONDE_DG_JS");
 assert.ok(!w.body.classList.contains("dg-pano"),
  "lobby: nog geen pano");
 const {kop,stage}=kopMetStage();
 const help=maak("button","rjHelp","rj-help secondary","?");
 const resultaten=maak("div","panoResults");
 resultaten.appendChild(maak("div",null,"player","Frank 900"));
 for(const el of [kop,stage,resultaten,help])w.box.appendChild(el);
 w.observerCb([{type:"childList",target:w.box,
  addedNodes:[stage,help]}]);
 assert.ok(w.body.classList.contains("dg-pano"),
  "dg-pano aan na lobby->spel (was: nooit, bezig hing)");
 assert.ok(w.body.classList.contains("cy-pano"));
 assert.ok(w.body.classList.contains("dg-onthuld"));
 assert.equal(w.zoek(w.body,"rjHelp"),null,
  "? echt uit de DOM bij onthulling");
 assert.equal(kop.querySelector(".eyebrow").textContent,
  "🌍 Wereld · Ronde 2/5","pill volledig incl. ronde");
 // Stage weg (volgende spel/lobby) en weer terug: tweede
 // ronde moet ook werken, bezig reset elke keer.
 stage.remove();resultaten.remove();
 w.observerCb([{type:"childList",target:w.box,addedNodes:[]}]);
 assert.ok(!w.body.classList.contains("dg-pano"));
 const tweede=kopMetStage();
 const help2=maak("button","rjHelp","rj-help secondary","?");
 for(const el of [tweede.stage,help2])w.box.appendChild(el);
 w.observerCb([{type:"childList",target:w.box,
  addedNodes:[tweede.stage,help2]}]);
 assert.ok(w.body.classList.contains("dg-pano"),
  "tweede spel: DG nog steeds levend");
 assert.equal(w.zoek(w.body,"rjHelp"),null);
});

test("dj: DD leeft na lobby-start, pill/strip opgeruimd",()=>{
 const w=maakWereld(dd,"RONDE_DD_JS");
 const {kop,stage}=kopMetStage();
 const strip=maak("div","vbStrip");
 for(const el of [kop,stage,strip])w.box.appendChild(el);
 w.observerCb([{type:"childList",target:w.box,
  addedNodes:[stage]}]);
 assert.ok(w.body.classList.contains("cy-pano"),
  "cy-pano aan na lobby->spel (was: DD dood)");
 assert.equal(w.zoek(w.body,"vbStrip"),null,
  "dubbele strip echt uit de DOM");
 assert.equal(kop.querySelector(".eyebrow").textContent,
  "🌍 Ronde 2 / 5","DD ververst de pill (DG zet modus erbij)");
 assert.equal(kop.querySelector(".live-score").textContent,
  "Score 1234 punten","score actueel, niet stale");
 stage.remove();
 w.observerCb([{type:"childList",target:w.box,addedNodes:[]}]);
 assert.ok(!w.body.classList.contains("cy-pano"));
 const strip2=maak("div","vbStrip");
 w.box.appendChild(stage);w.box.appendChild(strip2);
 w.observerCb([{type:"childList",target:w.box,
  addedNodes:[stage]}]);
 assert.ok(w.body.classList.contains("cy-pano"),
  "tweede spel: DD nog steeds levend");
 assert.equal(w.zoek(w.body,"vbStrip"),null);
});

test("dj: pin-tooltip geklemd binnen stage, pixel-exact",()=>{
 const w=maakWereld(dj,"RONDE_DJ_JS");
 const {stage}=kopMetStage(); // stage 390x700 op 0,0
 w.box.appendChild(stage);
 const tip=maak("div",null,
  "leaflet-tooltip leaflet-tooltip-top",
  "Frank: 12 km · 4800 punten");
 // Pin bij rechterrand: tooltip gecentreerd op pin,
 // rechts 460 = 70px buiten de stage (screenshot).
 tip._rect={left:300,top:200,width:160,height:30};
 stage.appendChild(tip);
 w.observerCb([{type:"childList",target:stage,
  addedNodes:[tip]}]);
 assert.equal(tip.style.marginLeft,"-80px",
  "rechterrand exact op stage-10 (380)");
 assert.equal(tip.getBoundingClientRect().right,380);
 assert.equal(tip._props["--dj-shift"],"-80px",
  "pijltje schuift mee terug boven de pin");
 assert.equal(tip.style.marginTop,"","verticaal ongemoeid");
 // Eigen style-mutatie (margin) mag niet driften/lussen
 w.observerCb([{type:"attributes",attributeName:"style",
  target:tip,addedNodes:[]}]);
 assert.equal(tip.style.marginLeft,"-80px","stabiel, geen lus");
 // Pan: pin schuift 40px naar rechts, Leaflet zet nieuwe
 // transform (basis-rect), klem rekent opnieuw.
 tip._rect={left:340,top:200,width:160,height:30};
 w.observerCb([{type:"attributes",attributeName:"style",
  target:tip,addedNodes:[]}]);
 assert.equal(tip.style.marginLeft,"-120px");
 assert.equal(tip.getBoundingClientRect().right,380);
 // Linkerrand: tooltip steekt links uit
 tip._rect={left:-40,top:200,width:160,height:30};
 w.observerCb([{type:"attributes",attributeName:"style",
  target:tip,addedNodes:[]}]);
 assert.equal(tip.style.marginLeft,"50px");
 assert.equal(tip.getBoundingClientRect().left,10);
 // Bovenin: onder pill/clock (52px) klemmen
 tip._rect={left:115,top:20,width:160,height:30};
 w.observerCb([{type:"attributes",attributeName:"style",
  target:tip,addedNodes:[]}]);
 assert.equal(tip.style.marginLeft,"0px","gecentreerd: geen shift");
 assert.equal(tip.style.marginTop,"32px");
 assert.equal(tip.getBoundingClientRect().top,52);
 // Midden in beeld: helemaal ongemoeid
 tip._rect={left:115,top:300,width:160,height:30};
 w.observerCb([{type:"attributes",attributeName:"style",
  target:tip,addedNodes:[]}]);
 assert.equal(tip.style.marginLeft,"0px");
 assert.equal(tip.style.marginTop,"0px");
});
