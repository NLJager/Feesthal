// ============================================================
// FEESTHAL ronde X (scriptversie as): totale sanity check.
// Oude spellen uit stemgrid, avond loopt niet vast bij te
// weinig spelers, startscherm logisch, dubbele/dode knoppen
// weg, bevestigingen op gevaarlijke acties, eerlijke labels.
// Alleen Franks 3 spellen.
// ============================================================

// Oude spellen definitief uit namen/stemming.
delete MEER_NAMES.keten;delete MEER_NAMES.duel;
if(typeof AVOND_POOL!=="undefined")AVOND_POOL.splice(0,AVOND_POOL.length,"pano","draw","mrwhite");
if(typeof ALLE_NAMEN!=="undefined"){
 delete ALLE_NAMEN.keten;delete ALLE_NAMEN.duel;
}

// Avondmodus: minimum herchecken bij elk spel in de reeks.
const rxBaseAvondSpeel=FeesthalRoom.prototype.avondSpeel;
if(rxBaseAvondSpeel)FeesthalRoom.prototype.avondSpeel=async function(){
 const av=this.data.avond;
 if(av){
  const verbonden=this.connectedIds().length;
  let id=av.queue[av.index];
  if(id==="mrwhite"&&verbonden<4){
   av.queue[av.index]="pano";
   this.meerSay("🕵️ Mr White heeft minstens 4 spelers nodig. We spelen Waar ben ik? in plaats daarvan.");
  }else if(id==="draw"&&verbonden<2){
   av.queue[av.index]="pano";
   this.meerSay("✎ Teken & Raad heeft minstens 2 spelers nodig. We spelen Waar ben ik? in plaats daarvan.");
  }else if(!["pano","draw","mrwhite"].includes(id)){
   av.queue[av.index]="pano";
  }
 }
 return rxBaseAvondSpeel.call(this);
};

// Podium-stemmen alleen op de 3 spellen, ook na herstart.
const rxBaseMeerStart=FeesthalRoom.prototype.meerStart;
if(rxBaseMeerStart)FeesthalRoom.prototype.meerStart=async function(forceerPick){
 if(forceerPick&&!["pano","draw","mrwhite"].includes(forceerPick))
  forceerPick="pano";
 if(this.meerLast&&!["pano","draw","mrwhite"].includes(this.meerLast))
  this.meerLast="pano";
 if(this.votes)for(const pid of Object.keys(this.votes))
  if(!["pano","draw","mrwhite"].includes(this.votes[pid]))
   delete this.votes[pid];
 return rxBaseMeerStart.call(this,forceerPick);
};

function rondeXClient(){
 const st=document.createElement("style");st.id="rxStijl";
 st.textContent=`
 /* Start: joinrij als kolom, codeveld volle breedte */
 html body #setup #joinBox{flex-direction:column!important;
  align-items:stretch!important;gap:8px!important}
 html body #setup #joinBox h2{white-space:normal!important}
 html body #setup #joinBox input{width:100%!important;
  box-sizing:border-box!important}
 html body #setup #joinBox button{width:100%!important}
 /* Dubbele uitlegknop weg, alleen Zo werkt het blijft */
 .rx-verberg{display:none!important}
 /* Tegels compacter */
 html body .lq-spelbeeld{height:72px!important}
 `;
 document.head.appendChild(st);

 // Offline-feedback bij elke knop.
 try{
  const rxBaseSend=send;
  send=function(type,data){
   const ok=rxBaseSend(type,data);
   if(!ok){
    let t=document.getElementById("rxOffline");
    if(!t){
     t=document.createElement("div");t.id="rxOffline";
     t.setAttribute("role","alert");
     t.style.cssText="position:fixed;left:16px;right:16px;bottom:150px;z-index:99;background:#7f1d1d;color:#fff;padding:12px;border-radius:14px;text-align:center;font-weight:900";
     document.body.appendChild(t);
    }
    t.textContent="Geen verbinding. Probeer het zo nog eens.";
    t.style.display="block";
    setTimeout(()=>{t.style.display="none"},2600);
   }
   return ok;
  };
 }catch(e){}

 function knoppen(){
  return [...document.querySelectorAll("button")];
 }
 function sanity(){
  // Oude spellen uit podium-stemgrid.
  knoppen().forEach(b=>{
   const tekst=(b.textContent||"").trim();
   if(/Doorfluistertekening|Duel aan tafel/.test(tekst))
    b.classList.add("rx-verberg");
   // Dubbele uitleg: ⓘ weg, ❓ blijft.
   if(tekst==="ⓘ"||tekst==="i")b.classList.add("rx-verberg");
   // Verlaten in lobby-codekaart weg: 🏠 is de ene uitgang.
   if(tekst==="Verlaten"&&b.closest("#panel-home"))
    b.classList.add("rx-verberg");
   // Eerlijke labels.
   if(tekst.includes("Nog één ronde (zelfde spel)"))
    b.textContent="🔁 Nog een keer: zelfde spel";
   if(tekst.includes("Overslaan naar stemmen"))
    b.textContent="Naar discussie";
   if(tekst==="Verder spelen")b.textContent="Terug naar lobby";
   // Stemkeuze onmiskenbaar.
   if(b.getAttribute("aria-pressed")==="true"
    &&/stem/i.test(b.className+" "+(b.dataset.game||""))
    &&!tekst.startsWith("✓"))b.textContent="✓ "+tekst;
  });
  // Publiek-label eerlijk.
  document.querySelectorAll("button,p,span,div").forEach(el=>{
   if(el.children.length===0&&/geest-stemmen/.test(el.textContent||""))
    el.textContent=el.textContent.replace(/\(geest-stemmen\)/g,"(alleen meekijken)")
     .replace(/geest-stemmen/g,"alleen meekijken");
  });
  // Avondlabels: potjes, geen spellen.
  knoppen().forEach(b=>{
   if(/Klassiek · 5 spellen/.test(b.textContent||""))
    b.textContent=b.textContent.replace("5 spellen","5 potjes");
   if(/Marathon · 7 spellen/.test(b.textContent||""))
    b.textContent=b.textContent.replace("7 spellen","7 potjes");
  });
  // Kies een spel boven de tafel, niet eronder.
  const kies=document.getElementById("uxKiesSpel");
  const tafel=document.getElementById("lqTafelKaart");
  if(kies&&tafel&&kies.parentNode===tafel.parentNode
   &&kies.compareDocumentPosition(tafel)&Node.DOCUMENT_POSITION_PRECEDING)
   tafel.parentNode.insertBefore(kies,tafel);
  // Teams/Mr White-timer: instellingen die niets doen verbergen.
  const admin=document.getElementById("adminGame");
  if(admin){
   const teams=document.getElementById("gameMode")?.closest(".setting-row,div");
   const teamBlok=document.getElementById("teamAssign");
   const timer=document.getElementById("gameTimer")?.closest("div");
   const mr=admin.value==="mrwhite";
   if(teamBlok)teamBlok.classList.add("rx-verberg");
   document.querySelectorAll("label").forEach(l=>{
    if(/Teams indelen|Spelvorm/.test(l.textContent||""))
     l.classList.add("rx-verberg");
   });
   const mode=document.getElementById("gameMode");
   if(mode)mode.classList.add("rx-verberg");
   if(timer)timer.style.display=mr?"none":"";
  }
  // Album: niet-host kan lokaal sluiten.
  const album=document.getElementById("rcAlbum");
  if(album&&album.classList.contains("rc-open")
   &&!document.getElementById("rcAlbumSluit")
   &&!document.getElementById("rxAlbumSluit")){
   const b=document.createElement("button");
   b.type="button";b.id="rxAlbumSluit";b.className="secondary";
   b.textContent="Sluiten ✕";
   b.onclick=()=>{album.classList.remove("rc-open");b.remove()};
   album.appendChild(b);
  }
  // Spelhal-knop: host label + bevestiging, niet-host verbergen.
  knoppen().forEach(b=>{
   const tekst=(b.textContent||"").trim();
   if(tekst.includes("Spelhal")){
    if(document.body.hasAttribute("data-host")){
     if(!b.dataset.rxBevestig){
      b.dataset.rxBevestig="1";
      b.textContent="Spel beëindigen";
      b.addEventListener("click",ev=>{
       if(!confirm("Spel voor iedereen beëindigen?")){
        ev.preventDefault();ev.stopImmediatePropagation();
       }
      },true);
     }
    }else b.classList.add("rx-verberg");
   }
   if(tekst==="Onthul nu"&&!b.dataset.rxBevestig){
    b.dataset.rxBevestig="1";
    b.addEventListener("click",ev=>{
     if(!confirm("Nu onthullen voor iedereen? Pins die nog niet vaststaan tellen niet mee.")){
      ev.preventDefault();ev.stopImmediatePropagation();
     }
    },true);
   }
  });
 }
 sanity();setInterval(()=>{if(!document.hidden)sanity()},2000);
 // Rondes-autosave zoals de hint belooft.
 const rondes=document.getElementById("gameRounds");
 if(rondes&&!rondes.dataset.rxSave){
  rondes.dataset.rxSave="1";
  rondes.addEventListener("change",()=>{
   document.getElementById("saveGame")?.click();
  });
 }
}
const RONDE_X_JS="("+rondeXClient.toString()+")();";
