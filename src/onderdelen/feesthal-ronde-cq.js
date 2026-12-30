// ============================================================
// RONDE CQ — Franks screenshot tafel (script cq), pixel-perfect.
// "Extra: stats, album, eigen woorden" stond nog als balk onder
// de tafel (derde element in de lobby-scroll), pijl overlapt
// die balk en puntjes ook. Maak netter, geen overlappen.
// 1. Extra-balk echt weg: knop bij de bron uit (ronde AS zet
//    hem niet meer) + hier verwijderd/verborgen als vangnet.
//    Lobby = precies 2 schermen, niks eronder.
// 2. Pijl+puntjes in eigen goot rechts, gecentreerd, ruim
//    boven de emoji-balk; tip/oefenknop/tafelacties houden
//    62px vrij. Niks overlapt op beide schermen.
// 3. Pixel-audit: kaarten gelijke radius/rand/uitlijning,
//    actieraster gelijke kolommen/gaten, knoptekst past
//    (Emoji-regen niet meer afgekapt), randen concentrisch.
// ============================================================
function rondeCqClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="cqCss";
 css.textContent=`
 /* --- 1. Extra-balk weg, lobby precies 2 schermen --- */
 html body #asKnop{display:none!important}
 /* --- 2. Pijl + puntjes: goot rechts, gecentreerd, vrij --- */
 .ru-switch{top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 222px)!important;
  right:12px!important;width:44px!important;align-items:center!important;
  gap:7px!important}
 .ru-switch button{width:44px!important;height:44px!important;
  min-height:44px!important;display:grid!important;place-items:center!important;
  padding:0!important;line-height:1!important}
 .ru-switch .ru-dots{display:flex!important;flex-direction:column!important;
  align-items:center!important;gap:5px!important}
 #cmTip,#cmScherm1>button{margin-right:62px!important}
 html body.ru-lobby #ruActies{margin-right:62px!important}
 /* --- 3. Pixel-perfect: kaarten, raster, tekst past --- */
 html body.ru-lobby #cmScherm1,html body.ru-lobby #lqTafelKaart{
  border-radius:24px!important;box-sizing:border-box!important;
  border:1px solid rgba(255,255,255,.28)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),
   0 18px 40px rgba(0,0,0,.42)!important}
 html body.ru-lobby #panel-home{gap:14px!important}
 html body.ru-lobby #ruActies{display:grid!important;
  grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
 html body.ru-lobby #ruActies button{min-width:0!important;
  min-height:44px!important;height:44px!important;
  font-size:12px!important;padding:0 2px!important;
  white-space:nowrap!important;overflow:hidden!important;
  text-overflow:ellipsis!important;border-radius:14px!important;
  display:flex!important;align-items:center!important;
  justify-content:center!important;gap:4px!important}
 html body.ru-lobby #lqTafelKaart h2{margin:2px 0 0!important;
  line-height:1.2!important}
 html body.ru-lobby .lq-label{border-radius:12px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),
   0 6px 16px rgba(0,0,0,.35)!important}`;
 document.head.appendChild(css);
 const ruimOp=()=>{try{$("asKnop")?.remove()}catch(e){}};
 ruimOp();
 let gepland=false;
 new MutationObserver(()=>{
  if(gepland||document.hidden)return;
  gepland=true;setTimeout(()=>{gepland=false;ruimOp()},120);
 }).observe(document.body,{childList:true,subtree:true});
 setInterval(()=>{if(!document.hidden)ruimOp()},2500);
}
const RONDE_CQ_JS="("+rondeCqClient.toString()+")();";
