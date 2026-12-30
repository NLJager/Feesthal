// ============================================================
// RONDE CZ — iPhone fullscreen-knop (Frank, 30-12): "Kun je
// die knop er niet aan linken?"
// iPhone Safari kent geen element-fullscreen, dus ronde AN
// haalde de ⛶-knop weg en zette alleen een statische tip op
// het startscherm. Frank wil de knop terug, gekoppeld aan de
// uitleg. Alleen Apple-gebruikers zien knop + uitleg; Android
// houdt de echte fullscreen-knop en ziet hier niets van.
// De knop staat op dezelfde plekken als de Android-knop
// (merkrij op start, codebalk in de kamer) en opent een nette
// overlay: Deel → Zet op beginscherm → Voeg toe. Draait
// Feesthal al vanaf het beginscherm (standalone), dan is de
// knop overbodig en blijft hij weg. De statische AN-tip
// verdwijnt: de knop ís nu de uitleg, scherm blijft clean.
// ============================================================
function rondeCzClient(){
 const kanFs=!!(document.fullscreenEnabled&&
  document.documentElement.requestFullscreen);
 const isIos=/iPhone|iPad|iPod/.test(navigator.userAgent||"")||
  (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const standalone=!!(navigator.standalone||
  (window.matchMedia&&
   window.matchMedia("(display-mode: standalone)").matches));
 // Alleen Apple zonder echte fullscreen en nog niet vanaf het
 // beginscherm: iedereen anders ziet hier niets van.
 if(!isIos||kanFs||standalone)return;

 const st=document.createElement("style");st.id="czStijl";
 st.textContent=`
 /* Statische AN-tip weg: de knop opent nu de uitleg. */
 html body #anFsUitleg{display:none!important}
 /* Zelfde maat/plek als de Android ⛶-knop, eigen klasse zodat
    de AN-opruimer (.es-fs-knop) hem niet weghaalt. */
 .cz-fs-knop{flex:none;width:48px;height:48px;min-height:48px;padding:0;
  margin-left:auto;border-radius:14px;font-size:20px;line-height:1;
  display:grid;place-items:center;cursor:pointer;
  background:#10121bcc;color:#fff;border:1px solid #ffffff44;
  box-shadow:none}
 html body #codeBar .cz-fs-knop{margin-left:6px;
  width:40px!important;min-width:40px!important;height:40px!important;
  min-height:40px!important;max-width:40px!important;font-size:17px!important}
 html body[data-inroom] .brand .cz-fs-knop{display:none!important}
 /* Nette overlay binnen de gemeten zichtbare hoogte. */
 #czFsOverlay{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:var(--app-hoogte,100svh);z-index:120;display:none;
  align-items:flex-end;justify-content:center;
  background:#0b0614b8;backdrop-filter:blur(8px);
  padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px))}
 #czFsOverlay.cz-open{display:flex}
 .cz-fs-kaart{width:100%;max-width:440px;border-radius:24px;
  padding:20px 20px 16px;color:#fff;
  background:linear-gradient(160deg,#2b1a4de8,#17102be8);
  border:1px solid #ffffff33;box-shadow:0 18px 48px #000a}
 .cz-fs-kaart h2{margin:0 0 6px;font-size:20px;line-height:1.2}
 .cz-fs-kaart p{margin:0 0 14px;font-size:14px;line-height:1.45;opacity:.92}
 .cz-fs-stappen{margin:0 0 16px;padding:0;list-style:none;
  display:flex;flex-direction:column;gap:10px}
 .cz-fs-stappen li{display:flex;align-items:center;gap:12px;
  font-size:15px;line-height:1.35}
 .cz-fs-nr{flex:none;width:30px;height:30px;border-radius:50%;
  display:grid;place-items:center;font-weight:900;font-size:14px;
  background:#ff8a00;color:#1a0f00}
 .cz-fs-deel{display:inline-grid;place-items:center;width:26px;height:26px;
  border-radius:7px;background:#ffffff22;font-size:15px;vertical-align:-6px}
 .cz-fs-sluit{width:100%;min-height:52px;border-radius:16px;border:0;
  font-size:16px;font-weight:900;cursor:pointer;
  background:#ff8a00;color:#1a0f00}
 @media (prefers-reduced-motion:reduce){
  #czFsOverlay{backdrop-filter:none}}
 `;
 document.head.appendChild(st);

 // Overlay één keer bouwen, daarna alleen tonen/verbergen.
 const overlay=document.createElement("div");
 overlay.id="czFsOverlay";
 overlay.setAttribute("role","dialog");
 overlay.setAttribute("aria-modal","true");
 overlay.setAttribute("aria-label","Volledig scherm op iPhone");
 overlay.innerHTML=
  '<div class="cz-fs-kaart">'+
  "<h2>⛶ Volledig scherm op iPhone</h2>"+
  "<p>Safari kan geen volledig scherm, maar vanaf je beginscherm "+
  "opent Feesthal wél schermvullend, zonder browserbalken.</p>"+
  '<ol class="cz-fs-stappen">'+
  '<li><span class="cz-fs-nr">1</span><span>Tik onderin Safari op '+
  '<span class="cz-fs-deel">⬆︎</span> <strong>Delen</strong></span></li>'+
  '<li><span class="cz-fs-nr">2</span><span>Scroll en tik op '+
  "<strong>“Zet op beginscherm”</strong></span></li>"+
  '<li><span class="cz-fs-nr">3</span><span>Tik op '+
  "<strong>“Voeg toe”</strong> en open Feesthal vanaf je beginscherm</span></li>"+
  "</ol>"+
  '<button type="button" class="cz-fs-sluit">Begrepen</button>'+
  "</div>";
 document.body.appendChild(overlay);
 const sluit=()=>overlay.classList.remove("cz-open");
 overlay.querySelector(".cz-fs-sluit").addEventListener("click",sluit);
 overlay.addEventListener("click",e=>{if(e.target===overlay)sluit()});
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape")sluit();
 });
 const open=()=>overlay.classList.add("cz-open");

 // Knop op dezelfde plekken als Android: merkrij + codebalk.
 // Codebalk kan later verschijnen, dus periodiek bijplaatsen
 // (goedkoop: twee querySelector, alleen als tab zichtbaar).
 function plaats(){
  for(const ouder of [document.querySelector(".brand"),
                      document.getElementById("codeBar")]){
   if(!ouder||ouder.querySelector(".cz-fs-knop"))continue;
   const b=document.createElement("button");
   b.type="button";b.className="cz-fs-knop";b.textContent="⛶";
   b.title="Volledig scherm";
   b.setAttribute("aria-label","Volledig scherm: uitleg voor iPhone");
   b.addEventListener("click",open);
   ouder.appendChild(b);
  }
 }
 plaats();
 setInterval(()=>{if(!document.hidden)plaats()},2000);
}
const RONDE_CZ_JS="("+rondeCzClient.toString()+")();";
