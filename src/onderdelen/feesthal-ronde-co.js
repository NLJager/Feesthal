// ============================================================
// RONDE CO — Franks screenshots 30-12 (script co), lobby-polish.
// Werkt, maar niet top: grote lege ruimte op welkomstscherm,
// tip afgekapt door pijlknop, actieknoppen half onder de
// emoji-balk, kamercode sticky zichtbaar op het tafelscherm.
// 1. Kamercode-kaart ín scherm 1: scrollt mee weg, op scherm 2
//    (tafel) geen code meer in beeld. Code alleen scherm 1.
// 2. Schermhoogte echt gemeten (lobby-hoogte min balken), dus
//    beide schermen volledig in beeld binnen gemeten hoogte:
//    niks afgesneden, niks half onder menu-/emoji-balk.
// 3. Lege ruimte scherm 1 gevuld met feestelijke visual
//    (slingers, lichtjes, discobal, proost) — geen extra tekst.
// 4. Pijlknop in eigen goot rechts: tip en actieknoppen
//    houden 62px vrij, dus geen overlap/afkapping meer.
// 5. Tafel groter en feestelijker (groter blad, glans, glow,
//    confetti-gloed in de kaart), acties als compact raster
//    volledig binnen de kaart.
// 2 cleane schermen, label naam/functie/punten blijft (CM).
// Alleen Waar ben ik? / Teken & Raad / Mr White, telefoon.
// ============================================================
function rondeCoClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="coCss";
 css.textContent=`
 /* --- 2. Gemeten schermhoogte: volledig in beeld --- */
 html body{--co-scherm:calc(var(--app-hoogte,100svh) - 196px)}
 html body.ru-lobby #lobby{
  padding-bottom:calc(var(--lq-balken-hoogte,124px) + 14px)!important;
  scroll-padding-bottom:calc(var(--lq-balken-hoogte,124px) + 14px)!important}
 html body.ru-lobby #cmScherm1,html body.ru-lobby #lqTafelKaart{
  height:var(--co-scherm)!important;min-height:var(--co-scherm)!important;
  max-height:var(--co-scherm)!important}
 /* --- Scherm 1 als feestelijke glaskaart, geen kale leegte --- */
 html body.ru-lobby #cmScherm1{position:relative;padding:12px!important;
  border-radius:24px;border:1px solid rgba(255,255,255,.3);
  background:
   radial-gradient(circle at 12% 8%,rgba(255,190,90,.4),transparent 42%),
   radial-gradient(circle at 88% 16%,rgba(255,105,180,.28),transparent 44%),
   radial-gradient(circle at 50% 96%,rgba(90,160,255,.26),transparent 52%),
   linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 55%,rgba(0,0,0,.2));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 18px 40px rgba(0,0,0,.42);
  backdrop-filter:blur(14px) saturate(160%);
  -webkit-backdrop-filter:blur(14px) saturate(160%)}
 /* --- 1. Kamercode-kaart in scherm 1, scrollt mee weg --- */
 html body.ru-lobby #cmScherm1 #lqLobbyKop{flex:none;order:0!important;
  margin:0!important;padding:10px 12px!important;border-radius:18px;
  background:rgba(8,5,2,.34);border:1px solid rgba(255,255,255,.24);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
 #cmScherm1 #rzWelkom{padding:6px 6px 0}
 #cmScherm1 #rzWelkom h2{font-size:27px}
 /* --- 3. Feestelijke visual vult de ruimte, geen tekst --- */
 #coFeest{flex:1 1 auto!important;min-height:118px;position:relative;
  overflow:hidden;border-radius:20px;margin:0!important;
  border:1px solid rgba(255,255,255,.28);
  background:
   radial-gradient(circle at 50% 46%,rgba(255,220,150,.5),transparent 46%),
   radial-gradient(circle at 16% 78%,rgba(255,120,190,.34),transparent 44%),
   radial-gradient(circle at 84% 76%,rgba(110,190,255,.34),transparent 44%),
   linear-gradient(165deg,rgba(70,32,110,.55),rgba(24,12,52,.62) 58%,rgba(60,24,8,.55));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),
   inset 0 -22px 38px rgba(0,0,0,.4)}
 #coFeest .co-slinger{position:absolute;left:0;right:0;top:0;width:100%;
  height:46px;display:block}
 #coFeest .co-confetti{position:absolute;inset:0;
  background:
   radial-gradient(circle 3px at 8% 30%,#ffd166 98%,transparent),
   radial-gradient(circle 2.5px at 18% 62%,#ff7eb6 98%,transparent),
   radial-gradient(circle 3px at 30% 22%,#7ee8fa 98%,transparent),
   radial-gradient(circle 2.5px at 42% 80%,#a7f3a0 98%,transparent),
   radial-gradient(circle 3px at 58% 18%,#ffb35c 98%,transparent),
   radial-gradient(circle 2.5px at 70% 66%,#ffd166 98%,transparent),
   radial-gradient(circle 3px at 82% 30%,#ff7eb6 98%,transparent),
   radial-gradient(circle 2.5px at 92% 58%,#7ee8fa 98%,transparent),
   radial-gradient(circle 2px at 24% 88%,#ffffff 98%,transparent),
   radial-gradient(circle 2px at 76% 88%,#ffffff 98%,transparent)}
 #coFeest .co-midden{position:absolute;inset:0;display:flex;
  align-items:center;justify-content:center;gap:2px}
 #coFeest .co-bol{font-size:min(104px,26vw);line-height:1;
  filter:drop-shadow(0 0 26px rgba(255,225,170,.85))
   drop-shadow(0 14px 22px rgba(0,0,0,.5));
  animation:coZweef 3.6s ease-in-out infinite alternate}
 #coFeest .co-proost{font-size:min(58px,15vw);line-height:1;
  filter:drop-shadow(0 10px 16px rgba(0,0,0,.5));
  animation:coZweef 3.6s ease-in-out -1.8s infinite alternate}
 @keyframes coZweef{from{transform:translateY(4px) rotate(-2deg)}
  to{transform:translateY(-6px) rotate(2deg)}}
 /* --- 4. Pijl in eigen goot: tip/acties houden rechts vrij --- */
 #cmTip{margin-right:62px!important}
 .ru-switch{top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 202px)!important;
  right:10px!important}
 /* --- 5. Tafel groter, feestelijker, acties volledig in beeld --- */
 html body.ru-lobby #lqTafelKaart{position:relative;padding:12px 12px 12px!important;
  background:
   radial-gradient(circle at 50% 42%,rgba(255,196,110,.34),transparent 52%),
   radial-gradient(circle at 10% 6%,rgba(255,105,180,.22),transparent 40%),
   radial-gradient(circle at 90% 92%,rgba(90,160,255,.22),transparent 44%),
   linear-gradient(160deg,rgba(255,255,255,.15),rgba(255,255,255,.05) 55%,rgba(0,0,0,.2))!important}
 html body.ru-lobby #lqTafelKaart h2{text-align:center;font-size:18px}
 html body.ru-lobby #lqTafel{margin:24px 0 4px!important}
 html body.ru-lobby #lqTafelBlad{left:14%!important;right:14%!important;
  top:18%!important;bottom:18%!important;
  box-shadow:inset 0 3px 0 rgba(255,255,255,.65),
   inset 0 0 0 12px rgba(255,255,255,.09),
   inset 0 -22px 40px rgba(0,0,0,.42),
   0 0 54px rgba(255,190,100,.4),0 26px 48px rgba(0,0,0,.52)!important}
 html body.ru-lobby #lqTafelMidden{width:62%}
 html body.ru-lobby #lqTafelMidden .lq-sub{font-size:14.5px;line-height:1.35}
 html body.ru-lobby #lqTafelDeel{min-height:42px;margin-top:8px}
 html body.ru-lobby #ruActies{display:grid!important;
  grid-template-columns:1fr 1fr 1fr;gap:6px;flex:none;
  margin:6px 62px 0 0!important}
 html body.ru-lobby #ruActies button{min-height:42px!important;
  font-size:12.5px!important;padding:4px 2px!important;
  white-space:nowrap;border-radius:14px!important}
 @media (prefers-reduced-motion:reduce){
  #coFeest .co-bol,#coFeest .co-proost{animation:none}}`;
 document.head.appendChild(css);

 // Slinger als SVG: koord + vlaggetjes + lichtjes, geen tekst.
 const VLAG=["#f59e0b","#ec4899","#22c55e","#3b82f6","#eab308","#a855f7"];
 let slinger='<svg class="co-slinger" viewBox="0 0 360 46" '+
  'preserveAspectRatio="none" aria-hidden="true">'+
  '<path d="M0 2 Q 90 30 180 14 T 360 2" fill="none" '+
  'stroke="rgba(255,255,255,.65)" stroke-width="2"/>';
 for(let i=0;i<12;i++){
  const x=8+i*30,y=6+Math.round(9*Math.sin(i/11*Math.PI));
  slinger+='<polygon points="'+x+','+y+' '+(x+22)+','+y+' '+
   (x+11)+','+(y+24)+'" fill="'+VLAG[i%VLAG.length]+'" opacity=".92"/>';
  slinger+='<circle cx="'+(x+26)+'" cy="'+(y+3)+'" r="3.2" '+
   'fill="#ffe9b0"/>';
 }
 slinger+="</svg>";

 const plaats=()=>{
  try{
   const scherm1=$("cmScherm1");if(!scherm1)return;
   // 1. Codekaart in scherm 1 (scrollt weg naar de tafel).
   const kop=$("lqLobbyKop");
   if(kop&&kop.parentElement!==scherm1)scherm1.prepend(kop);
   // 3. Feestvisual tussen feestbanner en tip.
   if(!$("coFeest")){
    const feest=document.createElement("div");
    feest.id="coFeest";feest.setAttribute("aria-hidden","true");
    feest.innerHTML=slinger+'<div class="co-confetti"></div>'+
     '<div class="co-midden"><span class="co-proost">🍺</span>'+
     '<span class="co-bol">🪩</span>'+
     '<span class="co-proost">🍺</span></div>';
    const tip=$("cmTip");
    if(tip)tip.before(feest);else scherm1.appendChild(feest);
   }
  }catch(e){}
 };
 // 2. Echte schermhoogte meten: lobby min vaste balken.
 const meet=()=>{
  try{
   const lobby=$("lobby");if(!lobby)return;
   const h=lobby.clientHeight-124-14;
   if(h>320)document.body.style.setProperty("--co-scherm",h+"px");
  }catch(e){}
 };
 plaats();meet();
 let gepland=false;
 new MutationObserver(()=>{
  if(gepland||document.hidden)return;
  gepland=true;setTimeout(()=>{gepland=false;plaats();meet()},140);
 }).observe(document.body,{childList:true,subtree:true});
 addEventListener("resize",meet);
 window.visualViewport?.addEventListener?.("resize",meet);
 setInterval(()=>{if(!document.hidden){plaats();meet()}},2500);
}
const RONDE_CO_JS="("+rondeCoClient.toString()+")();";
