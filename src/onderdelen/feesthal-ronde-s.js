// ============================================================
// FEESTHAL ronde S (scriptversie an): instellingen herontwerp.
// Frank: "informatie overload... emoji zijn leuk, maar hoeft
// niet bij instellingen... chaotisch" + "Wees creatief ermee."
//
// Instellingen worden een rustig menu: één onderwerp tegelijk.
// - Jij: kleedkamer met spiegel (zo zien anderen jou)
// - Thema: verfpalet met live mini-lobby als preview
// - Geluid: mengpaneel (mix verhuist hierheen, was altijd
//   zichtbaar onder elk segment = overload)
// - Feestdagen: kalender met de feestdagen + schakelaar
// - Kamer: host-instellingen apart en duidelijk
// Geen emoji-reactiebalk bij instellingen (alleen lobby/spel),
// geen emoji in instellingen-koppen, niets onder de tabbalk:
// scrollruimte houdt alleen rekening met de tabbalk.
// Leader-instellingen krijgen hetzelfde rustige menu.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeSClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>[...r.querySelectorAll(s)];

 const st=document.createElement("style");
 st.id="rsInstellingenStijl";
 st.textContent=`
 /* Geen reactiebalk bij instellingen */
 html body.rs-instellingen #reactBar{display:none!important}
 html body.rs-instellingen #lobby{
  padding-bottom:calc(70px + 16px)!important;
  scroll-padding-bottom:calc(70px + 16px)!important}
 /* Rustig menu: grote rijen, witruimte, één onderwerp */
 .rs-menu{display:flex;flex-direction:column;gap:10px;margin-top:6px}
 .rs-menu button{display:flex;align-items:center;gap:12px;text-align:left;
  min-height:64px;padding:14px 16px;border-radius:18px;width:100%}
 .rs-menu .rs-titel{font-size:17px;font-weight:850;display:block}
 .rs-menu .rs-sub{font-size:13px;opacity:.75;display:block;margin-top:2px;font-weight:600}
 .rs-menu .rs-pijl{margin-left:auto;font-size:20px;opacity:.6}
 .rs-terug{display:flex;align-items:center;gap:10px;margin:2px 0 12px}
 .rs-terug button{min-height:48px;padding:8px 16px;border-radius:14px}
 .rs-terug .rs-kop{font-size:19px;font-weight:900}
 .rs-uitleg{font-size:14px;opacity:.8;margin:0 2px 12px;line-height:1.45}
 /* Kleedkamer-spiegel */
 .rs-spiegel{display:flex;align-items:center;gap:16px;padding:16px;
  border-radius:20px;margin-bottom:14px;
  background:linear-gradient(150deg,var(--lq-gloed-a,rgba(255,255,255,.14)),
   var(--lq-kaart,rgba(255,255,255,.06)) 60%,var(--lq-gloed-b,rgba(255,255,255,.1)));
  border:1px solid rgba(255,255,255,.35)}
 .rs-spiegel .portrait{width:76px;height:76px;flex:none}
 .rs-spiegel .rs-naam{font-size:22px;font-weight:900;overflow-wrap:anywhere}
 .rs-spiegel .rs-sub{font-size:13px;opacity:.8;margin-top:3px}
 /* Verfpalet: live mini-lobby */
 .rs-preview{border-radius:20px;padding:14px;margin-bottom:14px;
  background:linear-gradient(150deg,var(--lq-gloed-a,rgba(255,255,255,.14)),
   var(--lq-kaart,rgba(255,255,255,.06)) 60%,var(--lq-gloed-b,rgba(255,255,255,.1)));
  border:1px solid rgba(255,255,255,.35)}
 .rs-preview .rs-tafel{border-radius:50%;width:150px;height:96px;margin:6px auto;
  display:grid;place-items:center;font-weight:900;letter-spacing:3px;
  background:linear-gradient(150deg,var(--lq-a,#f59e0b),var(--lq-b,#ea580c));
  color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.35)}
 .rs-preview .rs-knoppen{display:flex;gap:8px}
 .rs-preview .rs-knoppen span{flex:1;text-align:center;padding:11px 4px;
  border-radius:14px;font-weight:850;font-size:14px;
  background:linear-gradient(150deg,var(--lq-a,#f59e0b),var(--lq-b,#ea580c));color:#fff}
 .rs-preview .rs-knoppen span:last-child{background:rgba(255,255,255,.16)}
 /* Feestdag-kalender */
 .rs-kalender{display:flex;flex-direction:column;gap:8px;margin-top:12px}
 .rs-kalender div{display:flex;justify-content:space-between;gap:10px;
  padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.08);
  font-size:14px}
 .rs-kalender b{font-weight:850}
 .rs-kalender span{opacity:.8;text-align:right}
 /* Rust in de panelen zelf */
 html body #panel-look .card,html body #panel-admin .card{padding:18px 16px}
 html body #panel-look .setting-section,
 html body #panel-admin .setting-section{margin:0 0 14px;padding:16px}
 html body #panel-look h2,html body #panel-admin h2{margin-bottom:4px}
 /* Info-knoppen in bibliotheek weer zichtbaar (audit) */
 html body .game-tile button.rb-info-knop,
 html body .game-tile button.rj-hoe{display:grid!important}`;
 document.head.appendChild(st);

 // Emoji uit instellingen-koppen en labels halen (rustig).
 const stripEmoji=tekst=>tekst
  .replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D#*0-9️⃣]+/u,"").trim();
 const schoonKoppen=wortel=>{
  qsa("h2,h3,label",wortel).forEach(el=>{
   if(el.children.length)return;
   const schoon=stripEmoji(el.textContent||"");
   if(schoon&&schoon!==el.textContent)el.textContent=schoon;
  });
 };

 // Menu bouwen boven bestaande segment-panes.
 function maakMenu(panelId,items){
  const kaart=document.querySelector("#"+panelId+" .card");
  if(!kaart||kaart.querySelector(".rs-menu"))return null;
  const panes=qsa(":scope > .es-pane",kaart);
  if(!panes.length)return null;
  // Oude chip-balk weg: menu vervangt hem.
  qsa(":scope > .es-segment",kaart).forEach(b=>b.style.display="none");
  const menu=document.createElement("div");
  menu.className="rs-menu";
  const terug=document.createElement("div");
  terug.className="rs-terug";terug.style.display="none";
  terug.innerHTML=`<button type="button" class="secondary">← Terug</button>
   <span class="rs-kop"></span>`;
  const toonMenu=()=>{
   menu.style.display="";terug.style.display="none";
   panes.forEach(p=>p.classList.remove("es-aan"));
   kaart.scrollIntoView?.({block:"start"});
  };
  const openPane=(pane,titel)=>{
   menu.style.display="none";terug.style.display="";
   terug.querySelector(".rs-kop").textContent=titel;
   panes.forEach(p=>p.classList.toggle("es-aan",p===pane));
  };
  terug.querySelector("button").onclick=toonMenu;
  items.forEach(item=>{
   const pane=item.pane||panes[item.index];
   if(!pane)return;
   if(!panes.includes(pane))panes.push(pane);
   const b=document.createElement("button");
   b.type="button";b.className="secondary";
   b.innerHTML=`<span><span class="rs-titel"></span>
    <span class="rs-sub"></span></span><span class="rs-pijl">›</span>`;
   b.querySelector(".rs-titel").textContent=item.titel;
   b.querySelector(".rs-sub").textContent=item.sub;
   b.onclick=()=>openPane(pane,item.titel);
   menu.appendChild(b);
  });
  const kop=kaart.querySelector("h2");
  if(kop){kop.after(menu);menu.after(terug);}
  else{kaart.prepend(terug);kaart.prepend(menu);}
  toonMenu();
  return{kaart,panes,menu,openPane,toonMenu};
 }

 try{
  const lookKaart=document.querySelector("#panel-look .card");
  const panes=lookKaart?qsa(":scope > .es-pane",lookKaart):[];
  // Verdwaalde blokken naar hun onderwerp verhuizen:
  // geluidsmix -> Geluid, scherm-wakker -> Jij.
  const mix=$("rdMix");if(mix&&panes[2])panes[2].appendChild(mix);
  const wakker=$("rhWakker");if(wakker&&panes[0])panes[0].appendChild(wakker);
  // Feestdagen: eigen onderwerp met kalender.
  const feestPane=document.createElement("div");
  feestPane.className="es-pane";
  const feestSec=document.createElement("div");
  feestSec.className="setting-section";
  feestSec.innerHTML=`<h3>Feestdagen</h3>
   <p class="rs-uitleg">Feesthal leeft mee met de Nederlandse
   feestdagen: alleen de dagen zelf en de korte aanloop ernaartoe,
   nooit weken van tevoren.</p>
   <div class="rs-kalender">
    <div><b>Sinterklaas</b><span>intocht t/m 5 december</span></div>
    <div><b>Advent en Kerst</b><span>kaarsjes, 24 t/m 26 december</span></div>
    <div><b>Oud en Nieuw</b><span>vanaf 27 december, aftellen</span></div>
    <div><b>Driekoningen</b><span>6 januari</span></div>
    <div><b>Goede Vrijdag en Pasen</b><span>voorjaar</span></div>
    <div><b>Hemelvaart</b><span>39 dagen na Pasen</span></div>
    <div><b>Pinksteren</b><span>49 en 50 dagen na Pasen</span></div>
   </div>`;
  feestPane.appendChild(feestSec);
  const schakel=$("rnSchakel");
  if(schakel)feestSec.insertBefore(schakel,feestSec.querySelector(".rs-kalender"));
  if(lookKaart)lookKaart.appendChild(feestPane);

  // Kleedkamer-spiegel boven in Jij.
  if(panes[0]&&!$("rsSpiegel")){
   const spiegel=document.createElement("div");
   spiegel.id="rsSpiegel";spiegel.className="rs-spiegel";
   spiegel.innerHTML=`<div class="rs-portret"></div>
    <div><div class="rs-naam">Jij</div>
    <div class="rs-sub">Zo zien de anderen jou aan tafel.</div></div>`;
   panes[0].prepend(spiegel);
   const werkBij=()=>{
    const gekozen=document.querySelector(
     "#panel-look .avatar-choice.selected .portrait, "+
     "#panel-look .avatar-choice[aria-pressed='true'] .portrait");
    const plek=spiegel.querySelector(".rs-portret");
    if(gekozen&&plek)plek.innerHTML=gekozen.outerHTML;
    const naamVeld=document.querySelector(
     "#panel-look input[type='text'],#panel-look input:not([type])");
    const naam=naamVeld?.value?.trim();
    if(naam)spiegel.querySelector(".rs-naam").textContent=naam;
   };
   panes[0].addEventListener("click",()=>setTimeout(werkBij,30));
   panes[0].addEventListener("input",werkBij);
   setTimeout(werkBij,300);
  }
  // Verfpalet-preview boven in Thema.
  if(panes[1]&&!$("rsPreview")){
   const preview=document.createElement("div");
   preview.id="rsPreview";preview.className="rs-preview";
   preview.innerHTML=`<div class="rs-tafel">TAFEL</div>
    <div class="rs-knoppen"><span>Spel starten</span><span>Deel / QR</span></div>
    <p class="rs-uitleg" style="margin:10px 2px 0">Zo ziet de lobby
    eruit met dit thema. Kies hieronder een kleur of land.</p>`;
   panes[1].prepend(preview);
  }

  maakMenu("panel-look",[
   {index:0,titel:"Jij",sub:"Naam en karakter, als in de kleedkamer"},
   {index:1,titel:"Uiterlijk",sub:"Thema, kleuren en landen voor de hele lobby"},
   {index:2,titel:"Geluid en trillen",sub:"Mengpaneel voor dit toestel"},
   {pane:feestPane,titel:"Feestdagen",sub:"Kalender: banner en decoratie leven mee"},
   {index:3,titel:"Kamer",sub:"Voor iedereen: punten en moeilijkheid"},
  ]);
  maakMenu("panel-admin",[
   {index:0,titel:"Wedstrijd",sub:"Doel en hoe de avond eindigt"},
   {index:1,titel:"Per spel",sub:"Rondes en speeltijd per spel"},
   {index:2,titel:"Klassement",sub:"Punten bekijken en wissen"},
   {index:3,titel:"Rustig spelen",sub:"Langzamere timers, grotere knoppen"},
  ]);
  schoonKoppen($("panel-look"));
  schoonKoppen($("panel-admin"));
 }catch(e){/* instellingen-herontwerp mag het spel nooit breken */}

 // Reactiebalk alleen in lobby/spel, niet bij instellingen.
 const werkBalkBij=()=>{
  const instellingen=
   $("panel-look")?.classList.contains("active")||
   $("panel-admin")?.classList.contains("active");
  document.body.classList.toggle("rs-instellingen",!!instellingen);
 };
 document.addEventListener("click",()=>setTimeout(werkBalkBij,30));
 try{
  const obs=new MutationObserver(werkBalkBij);
  ["panel-look","panel-admin","panel-home","panel-games"].forEach(id=>{
   const el=$(id);if(el)obs.observe(el,{attributes:true,attributeFilter:["class"]});
  });
 }catch(e){}
 werkBalkBij();
}
const RONDE_S_JS="("+rondeSClient.toString()+")();";
