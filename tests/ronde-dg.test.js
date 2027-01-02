// Ronde DG: ?-glitch (#rjHelp uit ronde-j) weg tijdens
// pano/kaart, pill volledig "Wereld · Ronde x/y" + Score
// zonder ellipsis, Leaflet/Mapillary-attributie volledig in
// beeld boven de thumbnail, stage/pill/acties/sheet fixed op
// de gemeten visualViewport (iPhone Safari-balk), invalidate
// na maat-/modus-/onthullingswijziging. Alleen deze laag;
// bouw/eindblok-registratie doet de coordinator.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const dg=readFileSync(
 new URL("../src/onderdelen/feesthal-ronde-dg.js",import.meta.url),"utf8");

test("dg: laagpatroon, geen fullscreen-eis/gebruikersactie",()=>{
 assert.match(dg,/const RONDE_DG_JS="\("\+rondeDgClient\.toString\(\)\+"\)\(\);";/);
 assert.doesNotMatch(dg,/requestFullscreen|webkitRequestFullscreen/);
 assert.match(dg,/window\.__fhDg/,"dubbele registratie veilig");
});

test("dg: ?-bron is #rjHelp en verdwijnt alleen tijdens pano",()=>{
 // DJ: alleen op cy-pano gesleuteld (CY togglet betrouwbaar),
 // niet op dg-pano, zodat ? ook weg is als DG-JS hapert.
 assert.match(dg,/html body\.cy-pano #rjHelp,\s*html body\.cy-pano \.rj-help,\s*html body\.cy-pano #rjBanner\{display:none!important\}/);
 assert.match(dg,/document\.getElementById\("rjHelp"\)\?\.remove\(\)/,
  "echt uit de DOM, niet alleen verborgen");
 // Geen ongescopete #rjHelp-verbergregel: buiten pano blijft
 // de uitlegknop van ronde-j bestaan.
 for(const m of dg.matchAll(/[^\n]*#rjHelp[^\n]*\{[^\n]*/g))
  assert.match(m[0],/cy-pano/,m[0]);
});

test("dg: stage exact gemeten viewport, voorouders neutraal",()=>{
 assert.match(dg,/#gameContent>#panoStage\{\s*position:fixed!important;\s*left:var\(--dg-links,0px\)!important;\s*top:var\(--dg-top,0px\)!important;\s*width:var\(--dg-breedte,100vw\)!important;\s*height:var\(--dg-hoogte,100svh\)!important;/);
 // clip-path/transform/filter op voorouders (DE-clip op
 // #lobby!) maken fixed tot absolute-in-voorouder.
 assert.match(dg,/html body\.cy-pano\.dg-pano main,html body\.cy-pano\.dg-pano #lobby,[\s\S]*?clip-path:none!important;transform:none!important;/);
 assert.match(dg,/backdrop-filter:none!important/);
 // Thumbnail onderkant = gemeten onderkant -12 -safe-area
 assert.match(dg,/bottom:calc\(12px \+ env\(safe-area-inset-bottom,0px\)\)!important;\s*width:23%!important;height:62px!important/);
 assert.match(dg,/right:calc\(10px \+ env\(safe-area-inset-right,0px\)\)!important/);
 // Leaflet-container donker i.p.v. default grijs #ddd
 assert.match(dg,/#panoStage \.leaflet-container\{\s*background:#0c0e15!important\}/);
 // Tijdens maatwijziging geen .38s container-animatie
 assert.match(dg,/body\.cy-pano\.dg-pano\.dg-meet \.pano-vak\{\s*transition:none!important\}/);
});

test("dg: pill volledig zonder ellipsis, timer geen overlap",()=>{
 assert.match(dg,/\.es-spelkop\{\s*position:fixed!important;\s*left:calc\(var\(--dg-links,0px\) \+ var\(--dg-breedte,100vw\)\)!important;\s*top:calc\(var\(--dg-top,0px\) \+ 8px/);
 assert.match(dg,/transform:translateX\(calc\(-100% - 10px/);
 assert.match(dg,/\.es-spelkop \.eyebrow\{[^}]*flex:none!important;[^}]*overflow:visible!important;\s*text-overflow:clip!important;white-space:nowrap!important;\s*font-size:11px!important/);
 assert.match(dg,/\.es-spelkop \.live-score\{[^}]*flex:none!important;[^}]*text-overflow:clip!important/);
 assert.doesNotMatch(dg,/\.es-spelkop[^{]*\{[^}]*text-overflow:ellipsis/,
  "pill kapt nooit af met ellipsis");
 assert.match(dg,/@media \(max-width:380px\)\{[\s\S]*?font-size:10\.5px!important/,
  "compact op smalle telefoons");
 assert.match(dg,/#panoClock\{[^}]*max-width:min\(34%,calc\(var\(--dg-breedte,100vw\) - 257px\)\)!important/);
 // Rekensom (schatting glyph-breedtes system-ui): slechtste
 // pill "🌍 Wereld · Ronde 5/5" + "Score 99999 sterren"
 // ~228px bij 11px, ~218px bij 10.5px (<=380px scherm),
 // incl. gap/padding/rand. Timer eindigt <=10+cap.
 for(const breedte of [320,360,390,430]){
  const pill=breedte<=380?218:228;
  const timerRechts=10+Math.min(0.34*breedte,breedte-257);
  const pillLinks=breedte-10-pill;
  assert.ok(pillLinks-timerRechts>=8,
   breedte+"px: gat "+(pillLinks-timerRechts)+"px");
  assert.ok(pillLinks>0&&timerRechts<breedte);
 }
});

test("dg: attributie volledig boven thumbnail / erbinnen",()=>{
 // Kaart groot: de Leaflet-HOEK wordt gepositioneerd (DD
 // positioneerde de attributie zelf binnen die hoek, dus
 // right/bottom klopten niet en rechts werd afgekapt).
 assert.match(dg,/#panoStage\[data-modus="kaart"\]\s*\.leaflet-control-container \.leaflet-bottom\.leaflet-right\{\s*position:absolute!important;left:10px!important;\s*right:calc\(10px \+ env\(safe-area-inset-right,0px\)\)!important;\s*bottom:calc\(82px \+ env\(safe-area-inset-bottom,0px\)\)!important;/,
  "boven thumbnail (top=74px), 8px lucht");
 assert.match(dg,/#panoStage\[data-modus="kaart"\]\s*\.leaflet-control-attribution\{\s*position:static!important;[^}]*max-width:100%!important;white-space:nowrap!important;\s*overflow:visible!important;font-size:9px!important/);
 // Kaart als thumbnail: gewrapt volledig erbinnen
 assert.match(dg,/#panoStage\[data-modus="pano"\]\s*\.leaflet-control-container \.leaflet-bottom\.leaflet-right\{\s*position:absolute!important;left:0!important;right:0!important;\s*bottom:0!important;/);
 assert.match(dg,/#panoStage\[data-modus="pano"\]\s*\.leaflet-control-attribution\{[^}]*white-space:normal!important;[^}]*font-size:7px!important/);
 // Mapillary idem beide modi
 assert.match(dg,/#panoStage\[data-modus="pano"\]\s*#panoViewWrap \.mapillary-attribution-container\{[^}]*bottom:calc\(82px \+ env\(safe-area-inset-bottom,0px\)\)!important;[^}]*max-width:calc\(100% - 20px\)!important;/);
 assert.match(dg,/#panoStage\[data-modus="kaart"\]\s*#panoViewWrap \.mapillary-attribution-container\{[^}]*left:0!important;right:0!important;\s*bottom:0!important;[^}]*font-size:7px!important/);
});

test("dg: onthulling-sheet + acties binnen gemeten hoogte",()=>{
 // Sheet strak boven thumbnail/acties: 82px = 12+62+8
 // (was 106px, sheet zweefde met 32px gat, bundel di).
 assert.match(dg,/#panoResults:not\(:empty\)\{\s*position:fixed!important;\s*left:calc\(var\(--dg-links,0px\) \+ 8px\)!important;\s*top:calc\(var\(--dg-top,0px\) \+ var\(--dg-hoogte,100svh\)\)!important;\s*top:calc\(var\(--dg-top,0px\)\s*\+ min\(var\(--dg-hoogte,100svh\),100dvh\)\)!important;[^}]*transform:translateY\(calc\(-100% - 82px/);
 assert.doesNotMatch(dg,/translateY\(calc\(-100% - 106px/,
  "geen zwevende sheet meer");
 assert.match(dg,/#panoResults:not\(:empty\)\{[^}]*width:calc\(var\(--dg-breedte,100vw\) - 16px\)!important;\s*max-height:calc\(var\(--dg-hoogte,100svh\)\*\.36\)!important;\s*max-height:calc\(min\(var\(--dg-hoogte,100svh\),100dvh\)\*\.36\)!important;/,
  "sheet-hoogte begrensd door gemeten hoogte, niet 100svh");
 assert.match(dg,/#panoActions\{\s*position:fixed!important;[^}]*top:calc\(var\(--dg-top,0px\)\s*\+ min\(var\(--dg-hoogte,100svh\),100dvh\)\)!important;[^}]*transform:translateY\(calc\(-100% - 12px/,
  "acties binnen min(gemeten,100dvh): nooit onder Safari-balk");
 assert.match(dg,/height:var\(--dg-hoogte,100svh\)!important;\s*height:min\(var\(--dg-hoogte,100svh\),100dvh\)!important;/,
  "stage vult gemeten hoogte, gekapt op 100dvh");
 // Attributie bij onthulling linksboven, niet onder sheet
 assert.match(dg,/body\.cy-pano\.dg-pano\.dg-onthuld #panoStage\[data-modus="kaart"\]\s*\.leaflet-control-container \.leaflet-bottom\.leaflet-right\{[^}]*top:calc\(8px \+ env\(safe-area-inset-top,0px\)\)!important;/);
 assert.match(dg,/body\.cy-pano\.dg-pano\.dg-onthuld #panoClock\{\s*display:none!important\}/);
});

test("dg: meten op visualViewport + invalidate-routes",()=>{
 assert.match(dg,/const vv=window\.visualViewport;/);
 for(const v of ["--dg-links","--dg-top","--dg-breedte","--dg-hoogte",
  "--app-links","--app-top","--app-breedte","--app-hoogte"])
  assert.ok(dg.includes('setProperty("'+v+'"'),v+" gezet");
 assert.match(dg,/window\.visualViewport\?\.addEventListener\?\.\("resize",meet\)/);
 assert.match(dg,/window\.visualViewport\?\.addEventListener\?\.\("scroll",meet\)/);
 assert.match(dg,/window\.addEventListener\?\.\("resize",meet\)/);
 assert.match(dg,/window\.addEventListener\?\.\("orientationchange"/);
 assert.match(dg,/window\.addEventListener\?\.\("pageshow"/);
 // Kaartinstantie zit in pano-closure: invalidate via
 // resize-event naar panoResize (180ms debounce daar).
 assert.match(dg,/window\.dispatchEvent\(new Event\("resize"\)\)/);
 assert.match(dg,/\[30,460\]\.forEach/,
  "direct + na de .38s modus-transitie");
 assert.match(dg,/attributeFilter:\["data-modus"\]/,
  "moduswissel pano<->kaart triggert hermeting");
});

// --- Minimale fake DOM, zoals ronde-dd.test.js ---
class El{
 constructor(tag){this.tagName=tag.toUpperCase();this.nodeType=1;
  this.id="";this.children=[];this.parentElement=null;
  this.dataset={};this.attrs={};this._tekst="";
  this._props={};
  this.style={setProperty:(k,v)=>{this._props[k]=String(v)}};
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

function maakWereld({onthuld=false}={}){
 const head=maak("head"),body=maak("body");
 const html=maak("html");
 const box=maak("div","gameContent");
 const kop=maak("div",null,"es-spelkop");
 // DD-stand: moduslabel weg, score stale
 kop.appendChild(maak("div",null,"eyebrow","🌍 Ronde 1 / 5"));
 const oud=maak("div",null,"live-score","Score ");
 oud.appendChild(maak("strong",null,null,"10"));
 kop.appendChild(oud);
 const stage=maak("div","panoStage");
 stage.dataset.modus="kaart";
 stage.appendChild(maak("p","panoClock",null,"⏱️ 42s"));
 const acties=maak("div","panoActions");
 acties.appendChild(maak("button","panoSubmit",null,"Bevestig"));
 const resultaten=maak("div","panoResults");
 if(onthuld)
  resultaten.appendChild(maak("div",null,"player","Frank 900"));
 const credit=maak("div","panoCredit",null,"Foto: Mapillary");
 const help=maak("button","rjHelp","rj-help secondary","?");
 for(const el of [kop,stage,acties,resultaten,credit,help])
  box.appendChild(el);
 body.appendChild(box);
 const zoek=(n,id)=>{if(n.id===id)return n;
  for(const c of n.children||[]){const v=zoek(c,id);if(v)return v}
  return null};
 // iPhone Safari: gemeten hoogte 660 < innerHeight 844
 // (Safari-balk + adresbalk), offsetTop 0.
 const vv={width:390,height:660,offsetTop:0,offsetLeft:0,
  listeners:{},
  addEventListener(t,f){(this.listeners[t]??=[]).push(f)}};
 const winListeners={};let resizeEvents=0;
 const timers=[];const intervallen=[];
 let observerCb=null,observerOpts=null;
 const ctx={
  console,
  setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length},
  clearTimeout:()=>{},
  setInterval:(fn,ms)=>{intervallen.push({fn,ms});
   return intervallen.length},
  Event:class{constructor(type){this.type=type}},
  MutationObserver:class{constructor(cb){observerCb=cb}
   observe(el,opts){observerOpts=opts}},
  state:{game:{id:"pano",round:1,total:5,modus:"wereld"},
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
   addEventListener:(t,f)=>{(winListeners["doc:"+t]??=[]).push(f)},
   querySelectorAll:sel=>body.querySelectorAll(sel)},
 };
 ctx.window={visualViewport:vv,innerWidth:390,innerHeight:844,
  addEventListener:(t,f)=>{(winListeners[t]??=[]).push(f)},
  dispatchEvent:e=>{if(e.type==="resize")resizeEvents++;
   return true}};
 ctx.globalThis=ctx;
 vm.createContext(ctx);
 vm.runInContext(dg+"\n;globalThis.__DG=RONDE_DG_JS;",ctx);
 vm.runInContext(ctx.__DG,ctx);
 const flush=()=>{const t=timers.splice(0);t.forEach(x=>x.fn())};
 return {ctx,head,body,html,box,kop,stage,resultaten,credit,
  vv,winListeners,flush,zoek,intervallen,
  get resizeEvents(){return resizeEvents},
  get observerCb(){return observerCb},
  get observerOpts(){return observerOpts}};
}

test("dg: client ruimt ? op, pill volledig, vars gemeten",()=>{
 const w=maakWereld();
 assert.ok(w.body.classList.contains("dg-pano"));
 assert.ok(w.body.classList.contains("cy-pano"));
 assert.equal(w.zoek(w.body,"rjHelp"),null,
  "? echt uit de DOM tijdens kaart");
 assert.equal(w.kop.querySelector(".eyebrow").textContent,
  "🌍 Wereld · Ronde 2/5","volledige pill-tekst, geen Werel…");
 assert.equal(w.kop.querySelector(".live-score").textContent,
  "Score 1234 punten","score actueel");
 const props=w.html._props;
 assert.equal(props["--dg-breedte"],"390px");
 assert.equal(props["--dg-hoogte"],"660px",
  "gemeten Safari-hoogte, niet innerHeight 844");
 assert.equal(props["--dg-top"],"0px");
 assert.equal(props["--app-hoogte"],"660px","shell meegesynct");
 assert.ok(w.observerOpts.characterData);
 assert.equal(w.observerOpts.attributeFilter.join(","),"data-modus");
 // Stage verscheen: invalidate gepland (30+460ms)
 w.flush();
 assert.ok(w.resizeEvents>=2,"resize-events naar panoResize");
 // DD herschrijft eyebrow opnieuw zonder moduslabel:
 // observer herstelt direct, daarna stabiel (geen lus).
 const eb=w.kop.querySelector(".eyebrow");
 eb.textContent="🌍 Ronde 2 / 5";
 w.observerCb([{type:"characterData",target:eb,addedNodes:[]}]);
 assert.equal(eb.textContent,"🌍 Wereld · Ronde 2/5");
 w.observerCb([{type:"characterData",target:eb,addedNodes:[]}]);
 assert.equal(eb.textContent,"🌍 Wereld · Ronde 2/5","stabiel");
 // ronde-j herschept ? per render: direct weer weg
 const help2=maak("button","rjHelp","rj-help secondary","?");
 w.box.appendChild(help2);
 w.observerCb([{type:"childList",target:w.box,addedNodes:[help2]}]);
 assert.equal(w.zoek(w.body,"rjHelp"),null,"herschapen ? direct weg");
 // Kloktekst-mutatie triggert geen schoonmaak/invalidate
 const voor=w.resizeEvents;
 w.observerCb([{type:"characterData",
  target:w.zoek(w.body,"panoClock"),addedNodes:[]}]);
 w.flush();
 assert.equal(w.resizeEvents,voor,"kloktick is geen relevante mutatie");
});

test("dg: Safari-balk klapt in/uit, orientatie, moduswissel",()=>{
 const w=maakWereld();
 w.flush();
 const basis=w.resizeEvents;
 // Balk verdwijnt: visualViewport groeit 660 -> 760
 w.vv.height=760;
 w.vv.listeners.resize.forEach(f=>f());
 assert.equal(w.html._props["--dg-hoogte"],"760px");
 assert.ok(w.body.classList.contains("dg-meet"),
  "transitie uit tijdens maatwijziging");
 w.flush();
 assert.ok(w.resizeEvents>basis,"invalidate na vv-resize");
 assert.ok(!w.body.classList.contains("dg-meet"),
  "transitie weer aan na meten");
 // Zelfde maat opnieuw: geen dispatch-storm
 const na=w.resizeEvents;
 w.vv.listeners.resize.forEach(f=>f());
 w.vv.listeners.scroll.forEach(f=>f());
 w.flush();
 assert.equal(w.resizeEvents,na,"ongewijzigde maat = geen events");
 // offsetTop (ingeschoven viewport) wordt meegenomen
 w.vv.offsetTop=47;w.vv.height=613;
 w.vv.listeners.scroll.forEach(f=>f());
 assert.equal(w.html._props["--dg-top"],"47px");
 assert.equal(w.html._props["--dg-hoogte"],"613px");
 w.flush();
 // Orientatie: listeners bestaan, hermeting vertraagd
 assert.ok(w.winListeners.orientationchange?.length);
 assert.ok(w.winListeners.resize?.length);
 assert.ok(w.winListeners.pageshow?.length);
 w.vv.width=844;w.vv.height=330;w.vv.offsetTop=0;
 // inner* draait in het echt mee; de meet-cap (kleinste
 // van vv/inner/client/dvh-probe) rekent er terecht mee.
 w.ctx.window.innerWidth=844;w.ctx.window.innerHeight=390;
 w.winListeners.orientationchange.forEach(f=>f());
 w.flush(); // 60/300ms meet-timers + invalidate-timers
 assert.equal(w.html._props["--dg-breedte"],"844px");
 assert.equal(w.html._props["--dg-hoogte"],"330px");
 // Moduswissel kaart -> pano: invalidate na transitie
 const voorModus=w.resizeEvents;
 w.stage.dataset.modus="pano";
 w.observerCb([{type:"attributes",attributeName:"data-modus",
  target:w.stage,addedNodes:[]}]);
 w.flush();
 assert.ok(w.resizeEvents>voorModus,"invalidate na moduswissel");
});

test("dg: onthulling sheet-stand, credit erin, stage weg",()=>{
 const w=maakWereld({onthuld:true});
 assert.ok(w.body.classList.contains("dg-onthuld"),
  "clock weg + sheet-stand bij onthulling");
 assert.equal(w.credit.parentElement,w.resultaten,
  "credit in resultaten-sheet, geen overlap onderin");
 assert.equal(w.kop.querySelector(".eyebrow").textContent,
  "🌍 Wereld · Ronde 2/5","pill ook bij onthulling volledig");
 w.flush();
 assert.ok(w.resizeEvents>=2,"kaart hermeten bij onthulling");
 // Stage weg = pano voorbij: klassen uit, ? mag terug
 // (uitlegknop in andere spellen/lobby blijft bestaan).
 w.stage.remove();
 w.observerCb([{type:"childList",target:w.box,addedNodes:[]}]);
 assert.ok(!w.body.classList.contains("dg-pano"));
 assert.ok(!w.body.classList.contains("cy-pano"));
 assert.ok(!w.body.classList.contains("dg-onthuld"));
 const help=maak("button","rjHelp","rj-help secondary","?");
 w.box.appendChild(help);
 w.observerCb([{type:"childList",target:w.box,addedNodes:[help]}]);
 assert.ok(w.zoek(w.body,"rjHelp"),
  "buiten pano wordt ? niet verwijderd");
});

test("dg: stale visualViewport wordt gekapt door dvh-probe",()=>{
 // Bundel di, iPhone: Safari-balk schuift over de layout
 // viewport zonder vv-resize; vv.height blijft 844 terwijl
 // er maar 660 zichtbaar is. De 100dvh-probe (660) kapt de
 // gemeten hoogte, zodat stage/acties/thumbnail boven de
 // balk blijven. Polling + touchend hermeten zonder event.
 const w=maakWereld();
 w.flush();
 assert.equal(w.html._props["--dg-hoogte"],"660px");
 const probe=w.body.children.find(
  el=>String(el.style?.cssText||"").includes("100dvh"));
 assert.ok(probe,"dvh-probe in de DOM");
 probe.offsetWidth=390;probe.offsetHeight=660;
 // Balk verschijnt: vv blijft stale groot, geen resize-event
 w.vv.height=844;w.ctx.window.innerHeight=844;
 assert.ok(w.winListeners.touchend?.length,"hermeten op touchend");
 assert.ok(w.winListeners.click?.length,"hermeten op click");
 assert.ok(w.intervallen.some(i=>i.ms===300),
  "polling elke 300ms tijdens pano");
 w.intervallen.forEach(i=>i.fn());
 assert.equal(w.html._props["--dg-hoogte"],"660px",
  "probe kapt stale vv: onderkant boven de Safari-balk");
 // Balk verdwijnt weer: probe groeit mee, stage vult alles
 probe.offsetHeight=760;w.vv.height=760;
 w.winListeners.touchend.forEach(f=>f());
 assert.equal(w.html._props["--dg-hoogte"],"760px",
  "beeldvullend zodra de balk weg is");
 w.flush();
});
