// ============================================================
// FEESTHAL ronde U (scriptversie ap): Franks screenshots + lobby
// als 2 schermen.
// 1. Kamercode volledig leesbaar: compacte icoonknoppen, code
//    kapt nooit af.
// 2. Karaktertegels ruimer, geen schaal-glitch door elkaar,
//    labels volledig leesbaar.
// 3. Reactiebalk: minder emoji, wel bier, alles binnen beeld.
// 4. Startpagina: één fullscreen-knop (geen dubbel kruisje).
// 5. Lobby 2 schermen hoog: boven join-gegevens/spelkeuze,
//    onder gezellige tafel vol scherm met interactie (proost,
//    high-five, emoji-regen op een persoon), scroll-snap en
//    duidelijke switch-knop/puntjes.
// 6. Audit: niet-host kan Leader-menu navigeren, reactiebalk
//    keert terug in het spel, oude preview weg, Kamer-menu
//    alleen voor host.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// Bier als reactie toestaan op de server.
try{if(typeof FT_REACTIES!=="undefined"&&!FT_REACTIES.includes("🍺"))FT_REACTIES.push("🍺")}catch(e){}


// Content: meer tafelwoorden en Mr White-paren.
const RU_TEKEN_EXTRA=[["bierpul","Café"],["proost","Feest"],["tafelkaart","Spel"],["dobbelsteen","Spel"],["kamercode","Spel"],["lobbytafel","Spel"],["vuurwerkpijl","Oudjaar"],["oliebollenkraam","Oudjaar"],["kanaalbrug","Klazienaveen"],["turfschip","Klazienaveen"],["geheime zender","Radio"],["beagle","Dieren"]];
for(const [word,category] of RU_TEKEN_EXTRA)
 try{if(!DRAW_WORDS.some(w=>w.word===word))DRAW_WORDS.push({word,category})}catch(e){}
const RU_MR_EXTRA=[["bierpul","wijnglas","Café"],["dobbelsteen","speelkaart","Spel"],["oliebollenkraam","visboer","Markt"],["kanaalbrug","sluisdeur","Water"],["turfschip","zeilboot","Water"],["radio","televisie","Media"],["lobbytafel","stamtafel","Café"],["vuurwerkpijl","sterretje","Oudjaar"]];
for(const paar of RU_MR_EXTRA)
 try{if(!MR_WOORDEN.some(p=>p[0]===paar[0]&&p[1]===paar[1]))MR_WOORDEN.push(paar)}catch(e){}

function rondeUClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 const st=document.createElement("style");st.id="ruStijl";
 st.textContent=`
 /* 1. Code leesbaar, knoppen compact */
 html body #codeBar{gap:5px!important;padding:4px 6px!important}
 html body #codeBar #lqStartKnop,html body #codeBar #cbSnd,
 html body #codeBar #vbTril,html body #codeBar .es-fs-knop{
  width:40px!important;min-width:40px!important;height:40px!important;
  min-height:40px!important;max-width:40px!important;padding:0!important;
  font-size:17px!important;flex:none!important}
 html body #codeBar #cbCode{flex:1 1 auto!important;min-width:0!important;
  overflow:visible!important;text-overflow:clip!important;
  font-size:16px!important;font-weight:900!important;letter-spacing:1px!important;
  white-space:nowrap!important;padding:4px 2px!important;text-align:left!important}
 html body #codeBar #cbNum{letter-spacing:3px!important}
 /* 2. Karaktertegels: lucht, geen glitch-schaal, labels heel */
 html body .avatar-grid{gap:8px!important;padding:10px 8px 6px!important}
 html body button.avatar-choice{transform:none!important;transition:none!important;
  overflow:hidden!important}
 html body button.avatar-choice.selected{transform:none!important}
 html body button.avatar-choice:active{transform:none!important}
 html body button.avatar-choice span{display:block!important;white-space:normal!important;
  overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important;
  line-height:1.15!important;font-size:10.5px!important}
 html body #setup .avatar-choice .portrait{width:clamp(36px,10vw,48px)!important;
  height:clamp(36px,10vw,48px)!important}
 /* 3. Reactiebalk binnen beeld, gelijke knoppen */
 html body #reactBar{display:flex!important;gap:5px!important;
  box-sizing:border-box!important;overflow:hidden!important}
 html body #reactBar button{flex:1 1 0!important;min-width:0!important;
  width:auto!important;padding:4px 0!important;font-size:22px!important}
 /* 4. Eén fullscreen-knop: merkrij-knop alleen op start,
       codebalk-knop alleen in kamer/spel */
 html body[data-inroom] .brand .es-fs-knop{display:none!important}
 html body:not([data-inroom]) #codeBar{display:none!important}
 /* 6. Oude preview dubbel met spiegel: weg */
 html body #uxPreview{display:none!important}
 /* Reactiebalk terug in het spel, ook als je in instellingen zat */
 html body[data-ingame].rs-instellingen #reactBar{display:flex!important}
 /* 5. Lobby als 2 schermen: scroll-snap, tafel vol scherm */
 html body.ru-lobby #lobby{scroll-snap-type:y proximity!important}
 html body.ru-lobby #panel-home>*{scroll-snap-align:start;
  scroll-margin-top:8px}
 html body.ru-lobby #lqTafelKaart{
  min-height:calc(var(--app-hoogte,100svh) - 250px)!important;
  display:flex!important;flex-direction:column!important}
 html body.ru-lobby #lqTafel{flex:1 1 auto!important;height:auto!important;
  min-height:340px!important;margin:18px 4px 8px!important}
 .ru-switch{position:fixed;right:14px;z-index:56;display:none;
  flex-direction:column;align-items:center;gap:6px;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 250px)}
 html body.ru-lobby .ru-switch{display:flex}
 .ru-switch button{width:46px;height:46px;min-height:46px;border-radius:50%!important;
  font-size:20px;padding:0}
 .ru-puntjes{display:flex;flex-direction:column;gap:5px}
 .ru-puntjes i{width:9px;height:9px;border-radius:50%;
  background:rgba(255,255,255,.35);display:block}
 .ru-puntjes i.ru-aan{background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.35)}
 .ru-acties{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
 .ru-acties button{flex:1 1 30%;min-height:50px;font-size:14px}
 .ru-regen{position:absolute;z-index:9;pointer-events:none;font-size:26px;
  animation:ruVal 1.4s ease-in forwards}
 @keyframes ruVal{0%{transform:translateY(-46px) scale(.7);opacity:0}
  20%{opacity:1}100%{transform:translateY(34px) scale(1.2);opacity:0}}
 @media (prefers-reduced-motion:reduce){.ru-regen{animation:none}}
 body[data-effects="off"] .ru-regen{animation:none}
 .lq-stoel{cursor:pointer}
 `;
 document.head.appendChild(st);

 // 3. Reactiebalk: minder, wel bier en duimpje en chat.
 const EMO=["👏","🔥","😂","🎉","🍺","👍"];
 function bouwReactie(){
  const bar=$("reactBar");if(!bar)return;
  const chat=$("esChatKnop");
  qsa("button[data-ft-em],button[data-em]",bar).forEach(b=>b.remove());
  EMO.forEach(e=>{
   const b=document.createElement("button");b.type="button";
   b.dataset.ftEm=e;b.textContent=e;
   b.setAttribute("aria-label","Reactie "+e);
   bar.insertBefore(b,chat||null);
  });
  bar.onclick=ev=>{
   const b=ev.target.closest?.("[data-ft-em]");
   if(b&&typeof send==="function")send("reactie",{emoji:b.dataset.ftEm});
  };
 }
 bouwReactie();setTimeout(bouwReactie,400);

 // 6. Niet-host: Leader-menu navigatie weer bedienbaar.
 //    Kamer-menu-item alleen voor host.
 function herstelMenu(){
  qsa("#panel-admin .rs-menu button,#panel-admin .rs-terug button")
   .forEach(b=>{b.disabled=false;b.removeAttribute("disabled")});
  const host=document.body.hasAttribute("data-host");
  qsa("#panel-look .rs-menu button").forEach(b=>{
   if((b.textContent||"").includes("Kamer"))
    b.style.display=host?"":"none";
  });
 }
 setInterval(()=>{if(!document.hidden)herstelMenu()},2000);herstelMenu();

 // 5. Lobby 2 schermen: tafel onder join/spelkeuze, switch + interactie.
 const home=$("panel-home"),lobby=$("lobby"),tafel=$("lqTafelKaart");
 if(home&&lobby&&tafel){
  const anker=$("avondKaart")||$("rbVoor")||$("uxKiesSpel");
  if(anker&&anker.parentElement===home)anker.after(tafel);
  else home.appendChild(tafel);
  // Interactie-knoppen onder de tafel.
  if(!$("ruActies")){
   const acties=document.createElement("div");
   acties.id="ruActies";acties.className="ru-acties";
   acties.innerHTML=`
    <button type="button" data-ru="proost">🍺 Proost!</button>
    <button type="button" data-ru="highfive">🙌 High-five</button>
    <button type="button" data-ru="regen">🎉 Emoji-regen</button>
    <button type="button" data-ru="kaart">🎲 Tafelkaart</button>
    <button type="button" data-ru="rad">🎡 Rad</button>
    <button type="button" data-ru="poll">🗳️ Wie wint?</button>`;
   tafel.appendChild(acties);
   const hint=document.createElement("p");hint.className="hint";
   hint.textContent="Tik op iemand aan tafel voor een proost of high-five. Vrije stoel? Tik om vrienden uit te nodigen.";
   tafel.appendChild(hint);
  }
  // Switch-knop + puntjes.
  let sw=$("ruSwitch");
  if(!sw){
   sw=document.createElement("div");sw.id="ruSwitch";sw.className="ru-switch";
   sw.innerHTML=`<button type="button" id="ruSwitchKnop"
     aria-label="Wissel tussen join-gegevens en lobbytafel">↓</button>
    <span class="ru-puntjes"><i class="ru-aan"></i><i></i></span>`;
   document.body.appendChild(sw);
  }
  const naarTafel=()=>tafel.scrollIntoView({behavior:"smooth",block:"start"});
  const naarBoven=()=>lobby.scrollTo({top:0,behavior:"smooth"});
  let bijTafel=false;
  $("ruSwitchKnop").onclick=()=>{bijTafel?naarBoven():naarTafel()};
  lobby.addEventListener("scroll",()=>{
   const rect=tafel.getBoundingClientRect();
   bijTafel=rect.top<window.innerHeight*0.45;
   const knop=$("ruSwitchKnop");if(knop)knop.textContent=bijTafel?"↑":"↓";
   qsa(".ru-puntjes i",sw).forEach((p,i)=>
    p.classList.toggle("ru-aan",bijTafel?i===1:i===0));
  },{passive:true});
  // Lobby-stand bijhouden.
  const stand=()=>{
   const aan=document.body.hasAttribute("data-inroom")
    &&!document.body.hasAttribute("data-ingame")
    &&home.classList.contains("active");
   document.body.classList.toggle("ru-lobby",!!aan);
  };
  setInterval(()=>{if(!document.hidden)stand()},1000);stand();
  // Interactie: tik op stoel / actieknoppen.
  const regenOp=(plek,emoji)=>{
   if(!plek)return;
   for(let i=0;i<10;i++){
    const s=document.createElement("span");s.className="ru-regen";
    s.textContent=emoji;
    s.style.left=(Math.random()*70)+"%";s.style.top="0";
    s.style.animationDelay=(Math.random()*0.35)+"s";
    plek.appendChild(s);setTimeout(()=>s.remove(),1900);
   }
  };
  const stuurChat=tekst=>{try{send("chat",{text:tekst})}catch(e){}};
  const stuurReactie=emoji=>{try{send("reactie",{emoji})}catch(e){}};
  tafel.addEventListener("click",ev=>{
   const actie=ev.target.closest?.("[data-ru]")?.dataset.ru;
   if(actie){
    if(actie==="proost"){stuurChat("🍺 Proost aan tafel!");stuurReactie("🍺");regenOp(tafel,"🍺")}
    if(actie==="highfive"){stuurChat("🙌 High-five aan tafel!");stuurReactie("👏");regenOp(tafel,"🙌")}
    if(actie==="regen"){stuurReactie("🎉");regenOp(tafel,"🎉")}
    if(actie==="kaart")$("plTafelkaartKnop")?.click();
    if(actie==="rad")$("plRadKnop")?.click();
    if(actie==="poll")$("rbPollKnop")?.click();
    return;
   }
   const stoel=ev.target.closest?.(".lq-stoel");
   if(!stoel||ev.target.closest?.("#lqTafelDeel"))return;
   if(stoel.classList.contains("lq-vrij")){
    $("lqTafelDeel")?.click();return;
   }
   const naam=(stoel.querySelector(".lq-naam")?.textContent||"")
    .replace(/\s*\(jij\)\s*$/,"").trim();
   if(!naam)return;
   const eigen=stoel.classList.contains("lq-ik");
   stuurChat(eigen?"🍺 Proost op mezelf!":"🍺 Proost, "+naam+"!");
   stuurReactie("🍺");regenOp(stoel,"🍺");
   try{navigator.vibrate?.(25)}catch(e){}
  });
 }
}
const RONDE_U_JS="("+rondeUClient.toString()+")();";
