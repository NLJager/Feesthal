// ============================================================
// FEESTHAL ronde Y (scriptversie at): open sanity-punten.
// Thema dekt overlays, koppenstapeling spelscherm korter,
// tellers eenduidig, host-instellingen op één plek (Leader).
// Geo-klok/banner zitten in pano.js + ronde-j.js.
// Alleen Franks 3 spellen.
// ============================================================
function rondeYClient(){
 const st=document.createElement("style");st.id="ryStijl";
 st.textContent=`
 /* Thema dekt elke overlay: kaarten volgen de themavariabelen
    in plaats van vaste donkere vlakken. */
 html body .es-overlay,html body .rj-overlay,html body #lqStartOverlay{
  background:color-mix(in srgb,var(--lq-b,#1c1c22) 55%,rgba(0,0,0,.72))!important}
 html body .es-overlay>.card,html body .rj-kaart,html body #lqStartKaart{
  background:var(--lq-kaart,rgba(28,28,34,.92))!important;
  color:var(--lq-tekst,#fff)!important;
  border:1px solid var(--lq-dim,rgba(255,255,255,.25))!important;
  backdrop-filter:blur(18px) saturate(160%)}
 /* Koppenstapeling spelscherm: banner + stappen compacter,
    zodat foto/tekening de ruimte krijgt. */
 html body #rjBanner .rj-banner{margin:4px 0!important;
  padding:7px 10px!important;font-size:15px!important}
 html body #rjBanner .rj-stappen{margin:4px 0!important}
 html body #rjBanner .rj-stap{padding:5px 2px!important}
 html body .es-spelkop{margin:2px 0!important}
 .ry-verberg{display:none!important}
 `;
 document.head.appendChild(st);

 function sanityY(){
  // Tellers eenduidig: altijd "X van Y", nooit "X/Y klaar"
  // naast "X van Y" door elkaar.
  document.querySelectorAll("p,span,div,button").forEach(el=>{
   if(el.children.length)return;
   const t=el.textContent||"";
   if(/^\s*[✅⏳]?\s*\d+\/\d+\s+klaar/.test(t))
    el.textContent=t.replace(/(\d+)\/(\d+)\s+klaar/,"$1 van $2 klaar");
  });
  // Host-instellingen op één plek: in Uiterlijk alleen een
  // verwijzing naar Leader, geen tweede set hostknoppen.
  document.querySelectorAll("#panel-look button")
   .forEach(b=>{
    const t=(b.textContent||"").trim();
    if(/^(Kamer vergrendelen|Kamer ontgrendelen|Spel beëindigen)$/.test(t))
     b.classList.add("ry-verberg");
   });
 }
 sanityY();setInterval(()=>{if(!document.hidden)sanityY()},2000);
}
const RONDE_Y_JS="("+rondeYClient.toString()+")();";
