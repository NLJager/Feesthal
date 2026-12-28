// Ronde J: de 3 aangegeven spellen tot in den treure uitgewerkt,
// super duidelijk voor beginners (Frank, 28-12). Alleen:
// 🌍 Waar ben ik? · ✎ Teken & Raad · 🕵️ Mr White.
// Iteratielog: ITERATIES-3-SPELLEN.md (10+ iteraties per spel).
function rondeJClient(){
 const UITLEG={
  pano:{titel:"🌍 Waar ben ik?",min:"1–12 spelers (alleen oefenen kan ook)",
   stappen:["1. Kijk rond in de 360°-foto: sleep met je vinger.",
    "2. Zoek borden, taal, planten, auto's: welk land is dit?",
    "3. Tik op de kaart om je pin te zetten. Je kunt hem blijven verplaatsen.",
    "4. Druk op Bevestig. Hoe dichterbij je pin, hoe meer punten (max 5000)."],
   voorbeeld:"Voorbeeld: je ziet een kanaal, fietsen en een bord met 'gracht'. Dat is Nederland. Pin bij Amsterdam en je scoort hoog als het daar was."},
  draw:{titel:"✎ Teken & Raad",min:"2–12 spelers",
   stappen:["1. Eén speler tekent een geheim woord. Letters tekenen mag niet!",
    "2. De rest typt wat het is. Ieders poging is zichtbaar.",
    "3. De lettervakjes laten zien hoeveel letters het woord heeft.",
    "4. Snel goed raden = meer punten. De tekenaar krijgt ook punten."],
   voorbeeld:"Voorbeeld: het woord is 'bitterbal' (9 letters). Teken een ronde bal met een prikker erin, geen letters!"},
  mrwhite:{titel:"🕵️ Mr White",min:"4–12 spelers",
   stappen:["1. Iedereen ziet hetzelfde geheime woord, behalve Mr White. Die ziet niets!",
    "2. Om de beurt geef je één hintwoord. Niet te duidelijk, niet te vaag.",
    "3. Praat erover: wie blufft? Stem daarna geheim wie Mr White is.",
    "4. Mr White eruit? Dan mag hij nog het woord raden om alleen te winnen."],
   voorbeeld:"Voorbeeld: het woord is 'strand'. Goede hint: 'zand'. Te vaag: 'leuk'. Te duidelijk: 'zee' als iedereen dat al zei."}
 };
 const st=document.createElement("style");
 st.textContent=`
 .rj-banner{flex:none;margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);
  font-weight:800;font-size:16px;line-height:1.35}
 .rj-stappen{display:flex;gap:6px;flex:none;margin:6px 0}
 .rj-stap{flex:1;text-align:center;padding:7px 2px;border-radius:10px;
  background:rgba(0,0,0,.28);font-size:12px;font-weight:800;opacity:.65}
 .rj-stap.rj-nu{background:#fff;color:#111;opacity:1}
 .rj-uitleg{margin-top:8px;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.28);font-size:14px;line-height:1.45}
 .rj-uitleg b{font-size:15px}
 .rj-help{position:absolute;top:8px;right:8px;width:44px;height:44px;
  border-radius:50%;font-size:20px;font-weight:900;z-index:5}
 .rj-overlay{position:fixed;inset:0;z-index:60;display:flex;
  align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:16px}
 .rj-kaart{max-width:480px;width:100%;max-height:92%;overflow-y:auto;
  background:#1c1c22;color:#fff;border-radius:20px;padding:20px;
  box-shadow:0 18px 50px rgba(0,0,0,.5)}
 .rj-kaart h2{margin:0 0 4px}.rj-kaart ol{padding-left:20px;line-height:1.55}
 .rj-kaart button{width:100%;min-height:56px;font-size:18px;font-weight:900}
 .rj-tijd{color:#fbbf24}`;
 document.head.appendChild(st);

 const gezien=()=>{try{return JSON.parse(localStorage.getItem("feesthal-uitleg")||"{}")}catch(e){return{}}};
 const markeer=id=>{try{const g=gezien();g[id]=1;
  localStorage.setItem("feesthal-uitleg",JSON.stringify(g))}catch(e){}};
 function toonUitleg(id){
  document.querySelector(".rj-overlay")?.remove();
  const u=UITLEG[id];if(!u)return;
  const ov=document.createElement("div");ov.className="rj-overlay";
  ov.innerHTML=`<div class="rj-kaart" role="dialog" aria-label="Uitleg ${escapeHtml(u.titel)}">
   <h2>${escapeHtml(u.titel)}</h2><p class="hint">${escapeHtml(u.min)}</p>
   <ol>${u.stappen.map(s=>`<li>${escapeHtml(s.replace(/^\d+\.\s*/,""))}</li>`).join("")}</ol>
   <p>${escapeHtml(u.voorbeeld)}</p>
   <button type="button" class="primary" id="rjBegrepen">Begrepen, spelen! ▶️</button></div>`;
  document.body.appendChild(ov);
  ov.querySelector("#rjBegrepen").onclick=()=>{markeer(id);ov.remove()};
  ov.onclick=e=>{if(e.target===ov){markeer(id);ov.remove()}};
 }
 window.rjToonUitleg=toonUitleg;

 function stappenHtml(labels,nu){
  return `<div class="rj-stappen">${labels.map((l,i)=>
   `<div class="rj-stap${i===nu?" rj-nu":""}">${escapeHtml(l)}</div>`).join("")}</div>`;
 }
 function zetBanner(html,stappen){
  const inhoud=$("gameContent");if(!inhoud)return;
  let b=$("rjBanner");
  if(!b){b=document.createElement("div");b.id="rjBanner";
   inhoud.prepend(b);}
  b.innerHTML=(stappen||"")+`<div class="rj-banner">${html}</div>`;
 }

 const rjBaseState=renderState;
 renderState=function(d){
  rjBaseState(d);
  try{
   const g=d.game,me=(d.players||[]).find(p=>p.id===playerId);
   // Bibliotheek: per spel een "Zo werkt het"-knop voor beginners.
   document.querySelectorAll("#panel-games .game-tile").forEach(tegel=>{
    const id=tegel.dataset.game||tegel.id?.replace("tile-","")||(tegel.querySelector("#startPano")?"pano":tegel.querySelector("#startDraw")?"draw":"");
    if(!UITLEG[id]||tegel.querySelector(".rj-hoe"))return;
    const knop=document.createElement("button");
    knop.type="button";knop.className="rj-hoe secondary";
    knop.textContent="❓ Zo werkt het";
    knop.style.cssText="min-height:44px;margin-top:6px;width:100%";
    knop.onclick=e=>{e.stopPropagation();toonUitleg(id)};
    tegel.appendChild(knop);
   });
   if(!g||!UITLEG[g.id])return;
   if(!gezien()[g.id]){markeer(g.id);toonUitleg(g.id);}
   const rest=g.endsAt?Math.max(0,Math.ceil((g.endsAt-Date.now())/1000)):null;
   const tijd=rest!==null&&rest<=10&&!g.revealed
    ?` <span class="rj-tijd">⏰ Nog ${rest} seconden!</span>`:"";
   if(g.id==="pano"){
    const pin=!!g.guesses?.[playerId];
    zetBanner(g.revealed
     ?"🎯 Dit was de plek! Hoe dichterbij je pin stond, hoe meer punten."
     :pin?"✅ Je pin staat. Wachten op de anderen…"+tijd
     :(!g.klokGestart&&g.laadTot&&Date.now()<g.laadTot)?"⏳ De foto laadt. De klok start pas als het beeld er is."
     :"👀 Kijk rond in de foto, zet dan je pin op de kaart en druk op Bevestig."+tijd,
     stappenHtml(["1 Kijk rond","2 Zet pin","3 Bevestig","4 Uitslag"],
      g.revealed?3:pin?2:(g.endsAt&&g.startedAt&&Date.now()>g.startedAt+(g.endsAt-g.startedAt)/3?1:0)));
   }else if(g.id==="draw"){
    const tekenaar=playerId===g.drawerId;
    const naam=(d.players||[]).find(p=>p.id===g.drawerId)?.name||"De tekenaar";
    zetBanner(g.revealed?"🎉 Het woord was: "+escapeHtml(g.secretWord||"")
     :tekenaar?"✎ Jij tekent: <strong>"+escapeHtml(g.secretWord||"")+"</strong>. Geen letters tekenen! Pinch om te zoomen."
     :"🔎 "+escapeHtml(naam)+" tekent. Typ wat je denkt dat het is. Foute pogingen van iedereen zie je onder de tekening."+tijd,
     stappenHtml(["1 Tekenen","2 Raden","3 Hints","4 Uitslag"],
      g.revealed?3:tekenaar?0:1));
   }else if(g.id==="mrwhite"){
    const fasen={onthullen:0,hints:1,discussie:2,stemmen:3,raden:3,eliminatie:3,einde:3};
    const beurtNaam=(d.players||[]).find(p=>p.id===g.volgorde?.[g.beurt])?.name;
    const teksten={
     onthullen:g.benWhite?"🕵️ Jij bent Mr White: je ziet géén woord. Doe alsof je het weet!"
      :g.doetMee===false?"👀 Je kijkt mee. Iedereen ziet een woord, behalve Mr White."
      :"👀 Houd je kaart ingedrukt. Onthoud je woord, laat niemand meekijken!",
     hints:g.volgorde?.[g.beurt]===playerId?"💬 Jij bent aan de beurt: geef één hintwoord."
      :"💬 "+escapeHtml(beurtNaam||"Iemand")+" geeft een hint. Eén woord per persoon.",
     discussie:"🗣️ Praat aan tafel: wie blufft? Druk op klaar als je wilt stemmen.",
     stemmen:g.stemmen?.[playerId]?"🗳️ Je stem staat. Wachten op de anderen…"
      :"🗳️ Stem geheim op wie jij denkt dat Mr White is.",
     raden:"🕵️ Mr White is gevonden! Hij mag nog het woord raden om alleen te winnen.",
     eliminatie:"👋 Die speler ligt eruit. Het spel gaat door met een nieuwe hintronde.",
     einde:"🏆 Partij afgelopen. Burgers 200 punten, Mr White 600 als hij wint."};
    zetBanner((teksten[g.mrFase]||"")+tijd,
     stappenHtml(["1 Kaart","2 Hints","3 Praten","4 Stemmen"],fasen[g.mrFase]??0));
   }
   // ?-knop om uitleg opnieuw te openen.
   const inhoud=$("gameContent");
   if(inhoud&&!$("rjHelp")){
    const h=document.createElement("button");
    h.id="rjHelp";h.className="rj-help secondary";h.type="button";
    h.textContent="?";h.setAttribute("aria-label","Uitleg opnieuw bekijken");
    h.onclick=()=>toonUitleg(g.id);
    inhoud.style.position="relative";inhoud.appendChild(h);
   }
  }catch(e){/* beginnerslaag mag het spel nooit breken */}
 };
}
const RONDE_J_JS="("+rondeJClient.toString()+")();";
