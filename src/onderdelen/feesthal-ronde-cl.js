// ============================================================
// RONDE CL — clean-integratie na 10 audits (script cl).
// Frank: slimme functies/details behouden, chaos en visuele
// overload weg. Alleen Waar ben ik? / Teken & Raad / Mr White,
// telefoon-only, Apple-clean feestelijk, geen robotstem,
// geen overbodige info. Verwijderen echt (uit de DOM), niet
// verbergen, waar dat veilig kan.
//
// Server: startGame-allowlist — alleen pano/draw/mrwhite kan
// nog starten, ook niet via een handgemaakt bericht. De oude
// slapende spellen blijven code, maar zijn onbereikbaar.
// Client: design-tokens laag (--gold aan thema gekoppeld),
// contrast op primaire knoppen, apNu visually-hidden (aria-
// live blijft werken), Mr White fiche/hintbord + fasebalk
// compact terug, dubbele instructies en info-balken echt
// verwijderd, één rustig-schakelaar, aria-labels op icoon-
// knoppen. De crash boundary (AL) laadt hierna als laatste.
// ============================================================

// ---------- Server: alleen Franks 3 spellen starten ----------
const CL_SPELLEN=["pano","draw","mrwhite"];
const clBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(raw)}catch{}
 if(p?.type==="startGame"&&!CL_SPELLEN.includes(p.gameId)){
  try{ws.send(JSON.stringify({type:"error",
   message:"Dit spel doet niet mee in de Feesthal. Kies Waar ben ik?, Teken & Raad of Mr White."}))}catch{}
  return;
 }
 return clBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: /ronde-cl.js ----------
function rondeClClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="clCss";
 css.textContent=`
 /* Design-tokens: één laag bovenop de thema-variabelen.
    --gold/--muted/--line volgen nu elk thema (ook landen),
    in plaats van vast goud uit de kop. */
 html body{--fh-accent:var(--lq-a);--fh-accent2:var(--lq-b);
  --fh-gloed:var(--lq-glow);--fh-tekst:var(--lq-tekst);
  --fh-dim:var(--lq-dim);--fh-kaart:var(--lq-kaart);
  --fh-rand:rgba(255,255,255,.22);--fh-radius:18px;
  --fh-knop-radius:16px;--gold:var(--lq-glow);
  --muted:var(--lq-dim);--line:var(--fh-rand)}
 /* Contrast: primaire knoptekst was wit op lichte gloed.
    Gradient iets donkerder, tekst wit en vet. */
 html body button:not(.avatar-choice):not(.choice):not(.geo-choice):not(.tab):not(.ux-chip):not(.ux-swatch):not(.secondary):not(.ghost):not(.lq-thema){
  background:linear-gradient(160deg,
   color-mix(in srgb,var(--lq-a) 80%,#000),
   color-mix(in srgb,var(--lq-b) 88%,#000))!important;
  color:#fff!important;font-weight:850;
  text-shadow:0 1px 3px rgba(0,0,0,.45)}
 html body .eyebrow{color:var(--fh-gloed)!important}
 html body .score{color:var(--fh-gloed)!important}
 /* apNu: geen tweede instructiebalk in beeld, maar de
    aria-live status blijft voor schermlezers bestaan. */
 html body div#apNu{position:absolute!important;width:1px!important;
  height:1px!important;margin:-1px!important;padding:0!important;
  overflow:hidden!important;clip:rect(0 0 0 0)!important;
  clip-path:inset(50%)!important;white-space:nowrap!important;
  border:0!important;display:block!important}
 /* Mr White slimme details compact terug (BN verstopte ze):
    fasebalk als één rustige regel, fiche + hintbord als
    chips zonder dashed banner-look. */
 html body div#biWhite{display:block!important;margin:0 0 6px!important;
  padding:6px 10px!important;border:1px solid var(--fh-rand)!important;
  border-radius:999px!important;background:rgba(0,0,0,.22)!important;
  font-size:13px!important;font-weight:800;text-align:center}
 html body div#bjWhite{display:flex!important;flex-wrap:wrap;gap:6px;
  padding:4px 0!important;overflow:visible}
 html body div#bjBewijs{display:block!important;margin:4px 0!important;
  padding:8px 10px!important;border:1px solid var(--fh-rand)!important;
  border-radius:var(--fh-radius)!important;
  background:rgba(0,0,0,.20)!important;font-size:13.5px}
 html body #bjBewijs .bj-balk{display:flex!important;flex-wrap:wrap;
  gap:6px;padding:6px 0 0!important;overflow:visible}
 html body #bjWhite .bj-chip,html body #bjBewijs .bj-chip{
  min-height:44px!important;padding:8px 12px!important;
  font-size:13.5px;border-radius:999px}
 /* Thema-pakketten horen in Instellingen en mogen zichtbaar. */
 html body div#biPakketten{display:block!important}
 html body #biPakketten .bi-balk{display:flex!important;flex-wrap:wrap;
  gap:6px;overflow:visible}
 html body #biPakketten .bi-chip{min-height:44px!important}
 /* Avondkaart compact: kop + keuzes, geen uitlegblok. */
 html body #avondKaart{padding:10px 12px!important}
 html body #avondKaart h2{font-size:16px!important;margin:0 0 6px!important}
 html body #avondKaart .hint{margin:0 0 6px!important}
 /* Hinttekst volledig leesbaar, zoomknoppen minstens 44. */
 html body[data-ingame] #panoStatus{max-height:none!important;
  overflow:visible!important;white-space:normal!important}
 html body[data-ingame] .ri-zoom button{width:44px!important;
  height:44px!important;min-height:44px!important}
 html body #panoHint{white-space:normal;line-height:1.25}
 /* Eén rustig-schakelaar in Instellingen. */
 #clRustig{display:flex;align-items:center;gap:10px}
 #clRustig button{min-height:48px;padding:8px 16px;border-radius:999px;
  font-weight:800}
 #clRustig span{flex:1;font-weight:700}`;
 document.head.appendChild(css);

 // Echt verwijderen wat BN alleen verborg: dubbele
 // instructies, info-balken/chips en decoratie-labels.
 // Behouden: biWhite (fasebalk), bjWhite/bjBewijs (fiche/
 // hintbord), biPakketten (Instellingen), apNu (SR-status).
 const WEG=[
  "#apStappen","#selGekozenStart","#selGekozenLook",
  "#selGekozenThema","#bjOpdracht","#bjVastloop","#bjWacht",
  "#bjBank","#bjFinale","#bjReveal","#biFinale",".rj-banner",
  ".rj-stappen","#rbOnboard","#biLobby","#bjLobby","#biGeo",
  "#biTeken","#biReveal","#biPodium","#bjTeken","#bjPodium",
  "#axGeoTip","#rkGeoTip",".rk-tip","#rpHintHulp",".rp-hulp",
  "#bfTekst",".rb-info-knop",".rs-sub",".rs-uitleg",
  "#rnFeest .rn-sub","#rnFeest .rn-eenheid",".bj-banner",
  ".bi-banner:not(#biWhite)",".bj-regel:not(#bjBewijs)",
  "#gameView .topbar .eyebrow","#panel-games .card>.eyebrow",
  "#panel-games .card>.hint","#panel-look .card>.eyebrow",
  "#panel-look .card>.hint"].join(",");
 const ruimOp=()=>{
  try{
   document.querySelectorAll(WEG).forEach(el=>el.remove());
   // Fasebalk compact: alleen de fase, geen tweede uitleg.
   const fase=$("biWhite");
   if(fase&&!fase.dataset.cl){
    fase.dataset.cl="1";
    fase.textContent=/stem/i.test(fase.textContent)
     ?"🗳️ Stemronde":"🕵️ Hintronde";
   }
   labels();
   rustigSchakelaar();
  }catch(e){}
 };

 // Aria-labels op icoon-knoppen zonder tekstlabel.
 const LABELS={"❤️":"Leuk","👍":"Duim omhoog","😂":"Lachen",
  "🎉":"Feest","🔥":"Vuur","👏":"Applaus","🍺":"Proost",
  "✕":"Sluiten","×":"Sluiten","⌂":"Naar start","⛶":"Volledig scherm",
  "📋":"Kopieer","🔗":"Deel link","🚪":"Verlaten","🏠":"Naar start",
  "⚙️":"Instellingen","🔊":"Geluid aan of uit","🔇":"Geluid aan of uit"};
 const labels=()=>{
  document.querySelectorAll("button").forEach(b=>{
   if(b.getAttribute("aria-label"))return;
   const tekst=(b.textContent||"").trim();
   if(LABELS[tekst])b.setAttribute("aria-label",LABELS[tekst]);
   else if(!tekst&&b.title)b.setAttribute("aria-label",b.title);
   else if(tekst.length<=2&&!/[\p{L}\p{N}]/u.test(tekst)&&b.title)
    b.setAttribute("aria-label",b.title);
  });
 };

 // Dubbele schakelaars (BI rustige modus + BJ rustig aan
 // tafel) geconsolideerd tot één in Instellingen; beide
 // klassen en sleutels blijven synchroon.
 const rustigAan=()=>document.body.classList.contains("bi-rustig")
  ||document.body.classList.contains("bj-rustig");
 const zetRustig=aan=>{
  document.body.classList.toggle("bi-rustig",aan);
  document.body.classList.toggle("bj-rustig",aan);
  try{localStorage.setItem("fh-bi-rustig",JSON.stringify(aan));
   localStorage.setItem("fh-bj-rustig",JSON.stringify(aan))}catch(e){}
 };
 const rustigSchakelaar=()=>{
  const look=$("panel-look");
  if(!look||$("clRustig"))return;
  const rij=document.createElement("div");
  rij.id="clRustig";rij.className="setting-section";
  rij.innerHTML="<span>🌙 Rustig aan tafel<br>"
   +"<small>Grotere knoppen, minder beweging. Alleen deze telefoon.</small></span>";
  const knop=document.createElement("button");
  knop.type="button";knop.className="secondary";
  const toon=()=>{knop.textContent=rustigAan()?"Aan":"Uit";
   knop.setAttribute("aria-pressed",String(rustigAan()))};
  knop.onclick=()=>{zetRustig(!rustigAan());toon()};
  toon();rij.appendChild(knop);
  (look.querySelector(".card")||look).appendChild(rij);
 };
 // Oude voorkeur van één van beide schakelaars overnemen.
 try{
  const oud=JSON.parse(localStorage.getItem("fh-bi-rustig")||"false")
   ||JSON.parse(localStorage.getItem("fh-bj-rustig")||"false");
  if(oud)zetRustig(true);
 }catch(e){}

 ruimOp();
 let gepland=false;
 new MutationObserver(()=>{
  if(gepland||document.hidden)return;
  gepland=true;
  setTimeout(()=>{gepland=false;ruimOp()},120);
 }).observe(document.body,{childList:true,subtree:true});
 setInterval(()=>{if(!document.hidden)ruimOp()},2000);
}
const RONDE_CL_JS="("+rondeClClient.toString()+")();";
