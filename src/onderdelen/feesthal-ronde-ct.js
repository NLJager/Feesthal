// ============================================================
// RONDE CT — Franks screenshot THDC (script ct), pixel-perfect.
// "De pijl overlapt nog. Past hij in het lege gedeelte naast
// de Henk-tekst? Ook de onderste balken met emoji en menu:
// radius van de hoeken van de knoppen komt niet overeen met
// die van de rechthoek waar ze in zitten. Maak perfect."
// 1. Pijl omhoog, in het lege vak rechts naast de Henk-tip
//    (tip houdt 62px vrij); puntjes eronder in dezelfde goot,
//    naast de oefenknop. Oorzaak overlap: oefenknop had
//    inline width:100%, dus margin-right kromp hem niet —
//    nu echt smaller. Niks overlapt op beide schermen.
// 2. Onderste balken concentrisch: container radius 23px,
//    padding 5px, rand 1px => knopradius 23-5-1=17px.
//    Hoekcentra van knop en container vallen samen, op
//    emoji-balk én menubalk gelijk. Ruimtebesparing (kleine
//    padding) gaat niet meer ten koste van de vorm.
// ============================================================
function rondeCtClient(){
 const css=document.createElement("style");css.id="ctCss";
 css.textContent=`
 /* --- 1. Pijl naast de Henk-tip, puntjes in de goot --- */
 .ru-switch{top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 262px)!important;
  right:14px!important;width:44px!important;align-items:center!important;
  gap:7px!important}
 #cmTip{margin-right:62px!important}
 #cmScherm1>button,html body #bcOefenOpen{
  width:calc(100% - 62px)!important;margin-right:62px!important;
  box-sizing:border-box!important}
 html body.ru-lobby #ruActies{margin-right:62px!important}
 /* --- 2. Balken concentrisch: 23 buiten, 5 padding, 17 knop --- */
 html body[data-inroom] #reactBar,html body[data-inroom] .tabs{
  border-radius:23px!important;padding:5px!important;gap:6px!important;
  border:1px solid rgba(255,255,255,.4)!important;
  box-sizing:border-box!important}
 html body[data-inroom] #reactBar button,
 html body[data-inroom] .tabs button.tab{
  border-radius:17px!important;box-sizing:border-box!important;
  height:100%!important;min-height:0!important;margin:0!important}`;
 /* --- 3. Emoji-klik: regen over het hele scherm --- */
 css.textContent+=`
 .ct-regen{position:fixed;inset:0;z-index:98;pointer-events:none;
  overflow:hidden}
 .ct-regen span{position:absolute;top:-8vh;will-change:transform,opacity;
  animation:ctVal linear forwards;text-shadow:0 6px 18px rgba(0,0,0,.35)}
 @keyframes ctVal{
  0%{transform:translate3d(0,-8vh,0) rotate(0deg);opacity:0}
  8%{opacity:1}
  85%{opacity:1}
  100%{transform:translate3d(var(--ct-zij,0px),112vh,0)
   rotate(var(--ct-draai,180deg));opacity:0}}
 html body[data-inroom] #reactBar button:active{transform:scale(1.18)}
 @media (prefers-reduced-motion:reduce){
  .ct-regen span{animation:none;opacity:0}}`;
 document.head.appendChild(css);
 let regenBezig=0;
 const rustig=()=>{try{
  return matchMedia("(prefers-reduced-motion: reduce)").matches
   ||document.body.dataset.effects==="off"}catch(e){return false}};
 document.addEventListener("click",e=>{
  const b=e.target?.closest?.("#reactBar [data-ft-em]");
  if(!b||rustig()||regenBezig>=2)return;
  const emoji=b.dataset.ftEm||b.textContent.trim();
  if(!emoji)return;
  regenBezig++;
  const laag=document.createElement("div");
  laag.className="ct-regen";laag.setAttribute("aria-hidden","true");
  const aantal=18;
  for(let i=0;i<aantal;i++){
   const s=document.createElement("span");
   s.textContent=emoji;
   s.style.left=(Math.random()*96)+"vw";
   s.style.fontSize=(22+Math.random()*26)+"px";
   s.style.animationDuration=(1.6+Math.random()*1.4)+"s";
   s.style.animationDelay=(Math.random()*.45)+"s";
   s.style.setProperty("--ct-zij",((Math.random()*120)-60)+"px");
   s.style.setProperty("--ct-draai",((Math.random()*360)-180)+"deg");
   laag.appendChild(s);
  }
  document.body.appendChild(laag);
  setTimeout(()=>{laag.remove();regenBezig--},3600);
 },true);
}
const RONDE_CT_JS="("+rondeCtClient.toString()+")();";
