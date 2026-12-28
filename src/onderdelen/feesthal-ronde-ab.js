// ============================================================
// FEESTHAL ronde AB (scriptversie aw): scherp dooritereren.
// - Teken-bandbreedte: volledige tekening gaat alleen mee in
//   state als de strokes-versie voor die socket nieuw is.
//   Foute gokken sturen dus geen hele tekening meer rond.
// - Opslag: save-keten schrijft nog één keer per save
//   (was 5x; secret-merges gebeuren vóór de basis-save).
// - Henk de Hausmeister is de botnaam (ronde Z hernoemd).
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function abStrokesSignatuur(strokes){
 let h=2166136261>>>0;
 const meng=n=>{h^=(n|0);h=Math.imul(h,16777619)>>>0};
 meng((strokes||[]).length);
 for(const st of strokes||[]){
  meng(st.fill?7:3);meng(Math.round((st.width||4)*10));
  const kleur=String(st.color||st.fill||"");
  for(let i=0;i<kleur.length;i++)meng(kleur.charCodeAt(i));
  const pts=st.points||[];meng(pts.length);
  for(const pt of pts){meng(Math.round(pt[0]*1000));meng(Math.round(pt[1]*1000))}
 }
 return h;
}

const abBaseBroadcast=FeesthalRoom.prototype.broadcast;
FeesthalRoom.prototype.broadcast=function(extra){
 if(extra?.exceptId){
  const {exceptId,...bericht}=extra;
  for(const ws of this.ctx.getWebSockets()){
   if(ws.deserializeAttachment()?.id===exceptId)continue;
   try{ws.send(JSON.stringify(bericht))}catch(e){}
  }
  return;
 }
 if(extra)return abBaseBroadcast.call(this,extra);
 const g=this.data?.game;
 const versie=g?.id==="draw"?abStrokesSignatuur(this.strokes):null;
 this._abVerstuurd=this._abVerstuurd||new WeakMap();
 for(const ws of this.ctx.getWebSockets()){
  try{
   const m=this.stateMessage(ws.deserializeAttachment()?.id);
   if(m.game?.id==="draw"){
    m.game.strokesVersie=versie;
    if(this._abVerstuurd.get(ws)===versie){
     delete m.game.strokes;
     m.game.strokesOngewijzigd=true;
    }else this._abVerstuurd.set(ws,versie);
   }
   ws.send(JSON.stringify(m));
  }catch(e){}
 }
};


function rondeABClient(){
 // Strokes-merge: server laat de tekening weg als ze voor
 // deze socket ongewijzigd is; zet de vorige terug vóór de
 // rest van de render-keten ermee aan de slag gaat.
 let vorigeStrokes=null,vorigeSleutel=null;
 const basis=typeof renderState==="function"?renderState:null;
 if(basis){
  renderState=function(d){
   try{
    const g=d?.game;
    if(g?.id==="draw"){
     const sleutel=(g.round??"")+"|"+(g.drawerId||"");
     if(Array.isArray(g.strokes)){
      vorigeStrokes=g.strokes;vorigeSleutel=sleutel;
     }else if(g.strokesOngewijzigd&&vorigeStrokes&&vorigeSleutel===sleutel){
      g.strokes=vorigeStrokes;
     }else if(!Array.isArray(g.strokes)){
      g.strokes=[];
     }
    }else{vorigeStrokes=null;vorigeSleutel=null}
   }catch(e){}
   return basis(d);
  };
 }
 // Street View-status in Leader: eerlijk tonen of echte
 // Street View actief is of dat er nog een sleutel nodig is.
 let svStatus=null;
 const svInfo=()=>{
  const kaart=document.querySelector("#panel-admin .card");
  if(!kaart||document.getElementById("abStreetview"))return;
  const rij=document.createElement("div");rij.id="abStreetview";
  rij.innerHTML="<span><b>Echte Street View</b><br>"+
   '<span class="hint" id="abStreetviewTekst">Controleren…</span></span>';
  kaart.appendChild(rij);
  const zet=tekst=>{const el=document.getElementById("abStreetviewTekst");if(el)el.textContent=tekst};
  if(svStatus!==null){zet(svStatus);return}
  fetch("/api/streetview-config").then(r=>r.json()).then(d=>{
   svStatus=d.route==="js"?
    "Actief via Google Maps JavaScript API: dekking wordt per plek gecontroleerd, zonder dekking valt het spel terug op de 360°-foto.":
    d.route==="mapillary"?
    "Actief via Mapillary (gratis): loop door straten waar Mapillary 360°-dekking heeft; zonder dekking valt het spel terug op de 360°-foto.":
    d.route==="embed"?
    "Actief via Google Street View (Embed): je kunt door straten lopen waar Google dekking heeft.":
    "Nog niet actief: zet een gratis Mapillary client-token als Worker-secret MAPILLARY_CLIENT_TOKEN (geen betaalmethode nodig). Tot dan spelen we met 360°-foto's.";
   zet(svStatus);
  }).catch(()=>zet("Status onbekend; 360°-foto's blijven werken."));
 };
 const svKlok=setInterval(()=>{
  if(document.hidden)return;
  svInfo();
  if(document.getElementById("abStreetview")&&svStatus!==null)clearInterval(svKlok);
 },1500);svInfo();
}
const RONDE_AB_JS="("+rondeABClient.toString()+")();";
