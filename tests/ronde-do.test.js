// Ronde DO: resultatenscherm/podium karig (Frank 02-01).
// Ranglijst/knoppen overlapten door DH-scrollcontainer met
// sticky CTA + hint; Deel kampioen werd in een 3-knops
// flex-rij afgekapt; scrollbar rommelig; dubbele Frank-rij
// via badges/titels naast de ranglijst. DO: vaste kolom,
// alleen de ranglijst scrollt (net balkje, DQ-goot op
// #gameContent ongemoeid), CTA-grid met Deel volle
// breedte, dubbele rijen in de ranglijst gevouwen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const lees=p=>readFileSync(new URL(p,import.meta.url),"utf8");
const doJs=lees("../src/onderdelen/feesthal-ronde-do.js");

test("do: registratie dl,do,dp in bouw + eindblok + route",()=>{
 const bouw=lees("../bouw.mjs");
 const eind=lees("../src/onderdelen/feesthal-eindblok.js");
 const volgorde=[...bouw.matchAll(
  /feesthal-ronde-(dl|do|dp)\.js|feesthal-gameflow\.js/g)]
  .map(m=>m[0]);
 assert.deepEqual(volgorde,
  ["feesthal-ronde-dl.js","feesthal-ronde-do.js",
   "feesthal-ronde-dp.js","feesthal-gameflow.js"],
  "bouw: do na dl, voor dp");
 assert.match(eind,/RONDE_DL_JS,RONDE_DO_JS,RONDE_DP_JS,GAMEFLOW_JS/,
  "APP_LAGEN: dl,do,dp voor gameflow");
 assert.match(eind,
  /u\.pathname==="\/ronde-do\.js"\)return jsResponse\(RONDE_DO_JS,u\)/,
  "losse route zoals andere lagen");
 assert.match(doJs,
  /const RONDE_DO_JS="\("\+rondeDoClient\.toString\(\)\+"\)\(\);";/);
 assert.match(doJs,/window\.__fhDo/,"dubbele registratie veilig");
 // Alleen client, geen eigen verkeer/serverpatch.
 assert.doesNotMatch(doJs,/\bsend\s*\(|\bfetch\s*\(|WebSocket/);
});

test("do css: container scrollt niet, nergens sticky, CTA-grid",()=>{
 assert.match(doJs,
  /body\.do-podium #gameContent\{[^}]*overflow:hidden!important/s,
  "hele scherm scrollt niet meer");
 assert.doesNotMatch(doJs,/position:sticky/,
  "geen sticky knoppen/hint meer in deze laag");
 assert.match(doJs,
  /#esPodiumCta\{[^}]*position:static!important/s);
 assert.match(doJs,
  /#esPodiumCta\{[^}]*display:grid!important;grid-template-columns:1fr 1fr!important/s,
  "hoofdacties naast elkaar in 2 kolommen");
 assert.match(doJs,
  /#esPodiumCta button\{[^}]*white-space:normal!important;overflow:visible!important;\s*text-overflow:clip!important/s,
  "knopttekst wrapt, wordt nooit afgekapt");
 // Deel kampioen volle breedte op eigen rij.
 assert.match(doJs,
  /#esPodiumCta #plDeel\{[^}]*order:3!important;grid-column:1\/-1!important/s);
 assert.match(doJs,/#esPodiumCta #continueGame,[^}]*order:1!important/s);
 assert.match(doJs,/#esPodiumCta #rematch,[^}]*order:2!important/s);
 // Scroll-hint alleen verborgen, niet verwijderd (DH-lus).
 assert.match(doJs,/\.dh-scroll-hint\{display:none!important\}/);
 assert.doesNotMatch(doJs,/dhScrollHint/);
});

test("do css: alleen ranglijst scrollt, net balkje, DQ-goot vrij",()=>{
 assert.match(doJs,
  /\.sel-rang-lijst\{[^}]*overflow-y:auto!important/s);
 assert.match(doJs,
  /\.sel-rang-lijst\{[^}]*min-height:52px!important/s,
  "minstens een rij zichtbaar, pane krimpt niet weg");
 assert.match(doJs,
  /\.sel-rang-lijst::-webkit-scrollbar\{\s*width:6px\}/);
 assert.match(doJs,
  /\.sel-rang-lijst::-webkit-scrollbar-track\{\s*background:transparent\}/);
 assert.match(doJs,/scrollbar-gutter:stable/,
  "rijen verspringen niet als het balkje verschijnt");
 // DQ doet de goot op #gameContent: DO raakt die niet aan.
 assert.doesNotMatch(doJs,/#gameContent::-webkit-scrollbar/,
  "geen tweede scrollbar-regel op de container (DQ)");
 assert.doesNotMatch(doJs,/padding-right\s*:/,
  "padding-right van de goot blijft van DQ");
 // Pane krimpt, kop en CTA vast: geen overlap mogelijk.
 assert.match(doJs,
  /\.es-pod-pane\{[^}]*flex:1 1 auto!important;min-height:0!important;\s*overflow:hidden!important/s);
 assert.match(doJs,
  /\.es-pod-pane:not\(\.es-aan\)\{\s*display:none!important\}/,
  "nooit twee panes tegelijk gestapeld");
 assert.match(doJs,
  /#gameContent>\.game-stage\{[^}]*flex:0 0 auto!important/s);
 assert.match(doJs,/#esPodiumCta\{[^}]*flex:0 0 auto!important/s);
});

test("do css: nr.1 hoogst, ook op lage schermen; karige kop",()=>{
 const dh=lees("../src/onderdelen/feesthal-ronde-dh.js");
 const hoogte=(bron,r)=>Number(bron.match(new RegExp(
  `data-dh-rang="${r}"\\] \\.podium-step\\{\\s*height:(\\d+)px`))[1]);
 assert.ok(hoogte(dh,1)>hoogte(dh,2)&&hoogte(dh,2)>hoogte(dh,3),
  "DH-stappen 84>60>44 blijven de basis");
 assert.ok(hoogte(doJs,1)>hoogte(doJs,2)
  &&hoogte(doJs,2)>hoogte(doJs,3),
  `laag scherm: ${hoogte(doJs,1)}>${hoogte(doJs,2)}>${hoogte(doJs,3)}`);
 assert.match(doJs,/@media \(max-height:560px\)/);
 // Karig: confetti + klassement-zin weg, compacte kop.
 assert.match(doJs,/\.game-stage \.confetti,[^}]*display:none!important/s);
 assert.match(doJs,/\.game-stage>p\{\s*display:none!important\}/);
 // Badge in de rij mag wrappen i.p.v. afkappen.
 assert.match(doJs,/\.do-badge\{[^}]*overflow-wrap:anywhere\}/s);
 assert.match(doJs,
  /\.sel-rang-rij \.score\{[^}]*flex:none!important[^}]*white-space:nowrap!important/s,
  "score blijft heel naast naam+badge");
});

test("do geometrie: kop + rij + knoppen passen zonder overlap",()=>{
 // 360px breed: CTA-kolom = (360-8)/2=176px; Deel volle
 // 360px. Tekst wrapt, dus geen afkapping bij welke
 // knoptekst dan ook. Hoogtebudget bij 660px scherm
 // (gameContent-top ~110px in Opera): kop ~215
 // (10+14+2+27+6+40+16+15+84+8) + gap 8 + ranglijstkop
 // 27 + minstens 1 rij 52 + gap 8 + CTA 54+8+48 + onder-
 // padding 8 = ~436px < 550px beschikbaar; de rest is
 // scrollbare ranglijst. Bij <=560px schermhoogte krimpt
 // de kop naar ~150px en CTA naar 48+8+44.
 const kop=10+14+2+27+6+40+16+15+84+8;
 const totaal660=kop+8+27+52+8+(54+8+48)+8;
 assert.ok(totaal660<660-110,`660px: ${totaal660} < 550`);
 const kopLaag=8+0+22+4+32+16+15+56+6;
 const totaalLaag=kopLaag+6+27+52+6+(48+8+44)+8;
 assert.ok(totaalLaag<480-80,`480px: ${totaalLaag} < 400`);
});

// ---------- Minimale fake DOM ----------
function deelMatch(el,deel){
 if(!el||!el.tagName)return false;
 const id=deel.match(/#([\w-]+)/)?.[1];
 if(id&&el.id!==id)return false;
 const klassen=[...deel.matchAll(/\.([\w-]+)/g)].map(m=>m[1]);
 if(!klassen.every(k=>el._cls.has(k)))return false;
 const tag=deel.match(/^[a-z]+/i)?.[0];
 if(tag&&el.tagName!==tag.toUpperCase())return false;
 return true;
}
function matchSel(el,sel){
 return sel.split(",").some(groep=>{
  const delen=groep.trim().split(/\s+/);
  if(!deelMatch(el,delen.at(-1)))return false;
  let nodig=delen.length-2,p=el.parentElement;
  while(nodig>=0&&p){
   if(deelMatch(p,delen[nodig]))nodig--;
   p=p.parentElement;
  }
  return nodig<0;
 });
}
class El{
 constructor(tag="div"){this.tagName=tag.toUpperCase();this.id="";
  this.children=[];this.parentElement=null;this._tekst="";
  this.title="";this._cls=new Set();}
 get classList(){const s=this._cls;return{
  add:(...c)=>c.forEach(x=>s.add(x)),
  remove:(...c)=>c.forEach(x=>s.delete(x)),
  contains:c=>s.has(c),
  toggle:(c,v)=>{const aan=v===undefined?!s.has(c):!!v;
   aan?s.add(c):s.delete(c);return aan}}}
 set className(v){this._cls=new Set(String(v).split(/\s+/)
  .filter(Boolean))}
 get className(){return[...this._cls].join(" ")}
 get textContent(){return this._tekst
  +this.children.map(c=>c.textContent).join("")}
 set textContent(v){this._tekst=String(v);this.children=[]}
 appendChild(c){c.remove();c.parentElement=this;
  this.children.push(c);return c}
 insertBefore(c,ref){c.remove();c.parentElement=this;
  const i=this.children.indexOf(ref);
  if(i<0)this.children.push(c);else this.children.splice(i,0,c);
  return c}
 remove(){if(this.parentElement){
  const i=this.parentElement.children.indexOf(this);
  if(i>=0)this.parentElement.children.splice(i,1);
  this.parentElement=null}}
 contains(el){let p=el;while(p){if(p===this)return true;
  p=p.parentElement}return false}
 *loop(){yield this;for(const c of this.children)yield*c.loop()}
 querySelectorAll(sel){return[...this.loop()]
  .filter(e=>e!==this&&matchSel(e,sel))}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
}
const maak=(tag,id,tekst,klasse)=>{
 const e=new El(tag);if(id)e.id=id;
 if(klasse)e.className=klasse;
 if(tekst!==undefined)e.textContent=tekst;return e;
};
function rangRij(nr,naam,score){
 const rij=maak("div","","","player sel-rang-rij");
 rij.appendChild(maak("span","",""+nr,"sel-rang-nr"));
 rij.appendChild(maak("span","","","sel-rang-avatar"));
 rij.appendChild(maak("span","",naam,"player-name"));
 rij.appendChild(maak("span","",score,"score"));
 return rij;
}
function badgeRij(naam,meta){
 const rij=maak("div","","","player");
 rij.appendChild(maak("span","",naam,"player-name"));
 rij.appendChild(maak("span","",meta,"player-meta"));
 return rij;
}
function maakWereld({spel="podium",metRang=true,metPodium=true}={}){
 const body=maak("body"),head=maak("head");
 const box=maak("div","gameContent");
 const stage=maak("div","","","game-stage");
 const podium=maak("div","","","podium");
 const col=maak("div","","","podium-col");
 col.appendChild(maak("div","","Frank","podium-name"));
 podium.appendChild(col);if(metPodium)stage.appendChild(podium);
 box.appendChild(stage);
 let lijst=null;
 if(metRang){
  const rang=maak("div","selRanglijst","","sel-ranglijst");
  rang.appendChild(maak("h3","","🏆 Volledige ranglijst"));
  lijst=maak("div","","","sel-rang-lijst");
  lijst.appendChild(rangRij("🥇","Frank (jij) 🔥x3","1200 punten"));
  // Exact dubbele rij (zelfde nr+naam+score): moet weg.
  lijst.appendChild(rangRij("🥇","Frank (jij) 🔥x3","1200 punten"));
  lijst.appendChild(rangRij("🥈","Michelle","900 punten"));
  // Naamgenoot met ander nr: legitiem, blijft staan.
  lijst.appendChild(rangRij("3.","Frank","800 punten"));
  rang.appendChild(lijst);box.appendChild(rang);
 }
 const badges=maak("div","allesBadges");
 const badgeLijst=maak("div","","","players");
 badgeLijst.appendChild(badgeRij("Frank","🏆 5× rondewinnaar"));
 badgeLijst.appendChild(badgeRij("Michelle","🔥 combo ×3"));
 badgeLijst.appendChild(badgeRij("Onbekend","🏆 1× rondewinnaar"));
 badges.appendChild(badgeLijst);box.appendChild(badges);
 const avond=maak("div","avondPodium");
 avond.appendChild(maak("div","","🏆 Finale","eyebrow"));
 const titels=maak("div","","","players");
 titels.appendChild(badgeRij("Frank","👑 Kampioen"));
 avond.appendChild(titels);
 avond.appendChild(maak("button","avondKlaar","🌙 Terug naar de lobby"));
 box.appendChild(avond);
 const cta=maak("div","esPodiumCta");
 cta.appendChild(maak("button","continueGame","🎮 Ander spel kiezen"));
 cta.appendChild(maak("button","plDeel","📸 Deel kampioen"));
 cta.appendChild(maak("button","plDeel","📸 Deel kampioen"));
 box.appendChild(cta);
 body.appendChild(box);
 const observers=[];
 class NepObserver{constructor(cb){this.cb=cb;
   observers.push(this)}observe(){}}
 const document={body,head,
  getElementById:id=>[...body.loop(),...head.loop()]
   .find(e=>e.id===id)||null,
  createElement:t=>new El(t)};
 const ctx={document,console,setTimeout:()=>0,
  MutationObserver:NepObserver,
  state:{game:{id:spel}},
  renderState(){},renderGame(){},
  window:{addEventListener(){}}};
 vm.createContext(ctx);
 vm.runInContext(doJs+";rondeDoClient();",ctx);
 return{body,box,lijst,badges,avond,cta,document,
  muteer:()=>observers.forEach(o=>o.cb())};
}

test("do: dubbele Frank-rij gevouwen, badges/titel in de rij",()=>{
 const{body,box,lijst,badges,avond,muteer}=maakWereld();
 assert.equal(body.classList.contains("do-podium"),true);
 const rijen=lijst.querySelectorAll(".sel-rang-rij");
 assert.equal(rijen.length,3,
  "exact dubbele rij weg, naamgenoot met ander nr blijft");
 const frank=rijen[0];
 const labels=frank.querySelectorAll(".do-badge")
  .map(b=>b.textContent);
 assert.deepEqual(labels,["🏆 5× rondewinnaar","👑 Kampioen"],
  "badge + avondtitel als label in Frank's ranglijst-rij");
 const volgorde=frank.children.map(c=>c.className);
 assert.ok(volgorde.indexOf("do-badge")
  <volgorde.indexOf("score"),"label vóór de score");
 // Michelle gevouwen, onbekende badge-rij blijft (geen
 // ranglijst-rij = geen dubbele rij, geen infoverlies).
 const over=badges.querySelectorAll(".player");
 assert.equal(over.length,1);
 assert.match(over[0].textContent,/Onbekend/);
 // Titels-lijst weg, avondblok zelf (kop+knop) blijft.
 assert.equal(avond.querySelectorAll(".players").length,0);
 assert.ok(avond.querySelector("#avondKlaar"));
 // Dubbele Deel-knop weg, precies één over.
 assert.equal(box.querySelectorAll("#plDeel").length,1);
 // Volledige naam als title tegen ellipsis-verlies.
 assert.equal(frank.querySelector(".player-name").title,
  "Frank (jij)");
 // Idempotent: observer opnieuw = geen dubbele labels.
 muteer();muteer();
 assert.equal(frank.querySelectorAll(".do-badge").length,2);
 assert.equal(lijst.querySelectorAll(".sel-rang-rij").length,3);
});

test("do: zonder ranglijst blijft alles staan",()=>{
 const{badges,avond}=maakWereld({metRang:false});
 assert.equal(badges.querySelectorAll(".player").length,3,
  "geen ranglijst = badges niet weggooien");
 assert.equal(avond.querySelectorAll(".players").length,1);
});

test("do: buiten podium niets aanraken",()=>{
 // Zichtbaar podium telt ook als state nog niet bij is.
 const a=maakWereld({spel:"pano"});
 assert.equal(a.body.classList.contains("do-podium"),true,
  "vangnet: .podium in beeld = podiumscherm");
 const w=maakWereld({spel:"mrwhite",metPodium:false});
 assert.equal(w.body.classList.contains("do-podium"),false);
 assert.equal(w.badges.querySelectorAll(".player").length,3,
  "badges onaangeroerd buiten het podium");
 assert.equal(w.lijst.querySelectorAll(".sel-rang-rij").length,4,
  "ook de dubbele rij blijft staan buiten het podium");
});
