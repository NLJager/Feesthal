// RONDE AU — professionele game feel / show-regie.
// Onderzoek (Jackbox/Kahoot/game-feel): host trekt spelers mee,
// pauzes laten tafel reageren, geluid bouwt spanning, podium
// is ceremonie. Juice in lagen: klein bij tik, groot alleen op
// beloningsmoment, stilte tijdens denken.
// - tik-pop + scale-punch, zwevende +punten + toonladder
// - hartslag-spanning laatste 10s + Henk op 10s
// - onthulling lichtflits; podium confetti-kanonnen, sweep,
//   bas-fanfare, Henk benoemt kampioen
// - Henk presentator bij spelstart/stemfase, avondstippen
// Client-only, geen extra DO-verkeer. Respecteert mute/
// trillen/effecten-uit/reduced-motion. Alleen Franks 3 spellen.
function rondeAuClient(){
 const $=id=>document.getElementById(id);
 const rustig=()=>document.body.dataset.effects==="off"
  ||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const st=document.createElement("style");st.id="auStijl";
 st.textContent=`
 button.au-punch{animation:aqPunch .18s ease}
 @keyframes aqPunch{40%{transform:scale(.96)}}
 #auScorePop{position:fixed;left:50%;top:34%;z-index:88;transform:translate(-50%,0);pointer-events:none;font-size:clamp(30px,9vw,46px);font-weight:950;color:#fff;text-shadow:0 3px 0 #b45309,0 10px 28px #000c;opacity:0}
 #auScorePop.au-aan{animation:aqScore .95s ease forwards}
 @keyframes aqScore{15%{opacity:1;transform:translate(-50%,-8px) scale(1.12)}100%{opacity:0;transform:translate(-50%,-64px) scale(1)}}
 #auHenk{position:fixed;left:50%;z-index:87;max-width:92vw;bottom:calc(148px + env(safe-area-inset-bottom,0px));transform:translate(-50%,12px);opacity:0;pointer-events:none;background:#241407;color:#ffe6c7;border:1px solid #b45309;border-radius:16px;padding:10px 14px;font-size:14px;font-weight:800;text-align:center;box-shadow:0 14px 34px #000b;transition:opacity .25s ease,transform .25s ease}
 body[data-ingame] #auHenk{bottom:calc(96px + env(safe-area-inset-bottom,0px))}
 #auHenk.au-aan{opacity:1;transform:translate(-50%,0);pointer-events:auto}
 #auAvond{position:fixed;left:50%;z-index:70;pointer-events:none;top:calc(64px + env(safe-area-inset-top,0px));transform:translateX(-50%);background:#0009;color:#ffe6c7;border:1px solid #ffffff33;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:850;display:none}
 #auAvond.au-aan{display:block}
 body.au-spanning::after{content:"";position:fixed;inset:0;z-index:63;pointer-events:none;animation:aqHart 1s ease-in-out infinite;background:radial-gradient(ellipse at center,transparent 58%,#7f1d1d66 100%)}
 @keyframes aqHart{50%{opacity:.35}}
 .au-flits{animation:aqFlits .5s ease}
 @keyframes aqFlits{0%{filter:brightness(1.55)}100%{filter:brightness(1)}}
 .au-kanon{position:fixed;bottom:-16px;z-index:86;pointer-events:none;animation:aqKanon linear forwards}
 @keyframes aqKanon{to{transform:translate(var(--aux),-88dvh) rotate(640deg);opacity:.1}}
 #auSweep{position:fixed;inset:0;z-index:64;pointer-events:none;opacity:0;background:linear-gradient(105deg,transparent 30%,#ffffff2e 48%,transparent 62%);background-size:250% 100%}
 #auSweep.au-aan{animation:aqSweep 1.6s ease forwards}
 @keyframes aqSweep{0%{opacity:1;background-position:120% 0}100%{opacity:0;background-position:-60% 0}}
 body[data-effects="off"] button.au-punch,body[data-effects="off"] #auScorePop.au-aan,body[data-effects="off"] .au-flits{animation:none}
 body[data-effects="off"] .au-kanon,body[data-effects="off"] #auSweep{display:none}
 body[data-effects="off"].au-spanning::after{display:none}
 @media (prefers-reduced-motion:reduce){button.au-punch,#auScorePop.au-aan,.au-flits{animation:none}.au-kanon,#auSweep{display:none}body.au-spanning::after{display:none}#auHenk{transition:none}}`;
 document.head.appendChild(st);
 let AC=null;
 const ac=()=>{try{
  if(localStorage.getItem("feesthal-mute")==="1")return null;
  if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state!=="running")AC.resume();
  return AC;
 }catch(e){return null}};
 function toon(freq,delay,dur,vol,type){
  const c=ac();if(!c)return;
  const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;
  o.type=type||"triangle";o.frequency.value=freq;
  g.gain.setValueAtTime(vol||.05,t);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.03);
 }
 const tril=p=>{try{
  if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
   navigator.vibrate(p);
 }catch(e){}};
 const scoreLadder=delta=>{
  const stappen=delta>=500?5:delta>=250?4:delta>=100?3:2;
  [523,659,784,1047,1319].slice(0,stappen)
   .forEach((f,i)=>toon(f,i*.07,.16,.055));
 };
 const hartslag=sec=>{
  toon(58+(10-sec)*2,0,.16,.10,"sine");
  toon(52+(10-sec)*2,.18,.14,.08,"sine");
 };
 const kanonWhoosh=()=>{
  const c=ac();if(!c)return;
  const duur=.7,buf=c.createBuffer(1,c.sampleRate*duur,c.sampleRate);
  const d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)*.6;
  const src=c.createBufferSource();src.buffer=buf;
  const f=c.createBiquadFilter();f.type="lowpass";
  f.frequency.setValueAtTime(400,c.currentTime);
  f.frequency.exponentialRampToValueAtTime(3200,c.currentTime+.35);
  const g=c.createGain();g.gain.value=.12;
  src.connect(f);f.connect(g);g.connect(c.destination);src.start();
  [262,330,392,523].forEach((fr,i)=>toon(fr,.25+i*.13,.3,.06,"triangle"));
 };
 document.addEventListener("click",e=>{
  const b=e.target?.closest?.("button");
  if(!b||b.disabled)return;
  if(!rustig()){b.classList.remove("au-punch");void b.offsetWidth;
   b.classList.add("au-punch")}
  toon(620,0,.06,.025,"sine");
 },true);
 let henkTimer=null,laatsteHenk="";
 function henk(sleutel,tekst,ms){
  // DC (Frank): Henk geen tips/messages tijdens het spelen.
  if(document.body.hasAttribute("data-ingame"))return;
  if(sleutel===laatsteHenk)return;
  laatsteHenk=sleutel;
  let el=$("auHenk");
  if(!el){el=document.createElement("div");el.id="auHenk";
   el.setAttribute?.("aria-live","polite");
   el.onclick=()=>el.classList.remove("au-aan");
   document.body.appendChild(el)}
  el.textContent="🧹 Henk: "+tekst;
  el.classList.add("au-aan");
  clearTimeout(henkTimer);
  henkTimer=setTimeout(()=>el.classList.remove("au-aan"),ms||4200);
 }
 const SPEL_INTRO={
  pano:"Waar ben ik? Kijk goed rond. Ik veeg hier al jaren, ik ken elke straat. Bijna.",
  draw:"Teken & Raad. Kunst aan tafel. Ik haal alvast de bezem voor de mislukte meesterwerken.",
  mrwhite:"Mr White. Iemand liegt. Ik zeg niks, ik werk hier alleen. Al veertig jaar."
 };
 let vorigeScore=null;
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d?.players||[]).find(p=>p.id===playerId);
   if(me&&typeof me.score==="number"){
    if(vorigeScore!==null&&me.score>vorigeScore){
     const delta=me.score-vorigeScore;
     scoreLadder(delta);tril(delta>=250?[35,40,70]:30);
     if(!rustig()){
      let pop=$("auScorePop");
      if(!pop){pop=document.createElement("div");pop.id="auScorePop";
       document.body.appendChild(pop)}
      pop.textContent="+"+delta;
      pop.classList.remove("au-aan");void pop.offsetWidth;
      pop.classList.add("au-aan");
     }
    }
    vorigeScore=me.score;
   }
   let chip=$("auAvond");
   const av=d?.avond;
   const toonChip=!!(av&&av.total>1&&(!d.game||d.game.id==="podium"));
   if(toonChip){
    if(!chip){chip=document.createElement("div");chip.id="auAvond";
     document.body.appendChild(chip)}
    const stippen=Array.from({length:av.total},(_,i)=>
     i<av.index?"●":i===av.index?"◐":"○").join(" ");
    chip.textContent="🌙 Avond · spel "+(av.index+1)+" van "+av.total+"  "+stippen;
    chip.classList.add("au-aan");
   }else chip?.classList.remove("au-aan");
  }catch(e){}
 };
 let spanningTimer=null,spanningSleutel="",laatsteSec=-1;
 let laatsteEndsAt=0; // AW: actuele eindtijd, geen closure-kopie
 let introSleutel="",onthulSleutel="",podiumSleutel="";
 function stopSpanning(){
  clearInterval(spanningTimer);spanningTimer=null;
  document.body.classList.remove("au-spanning");laatsteSec=-1;
 }
 function startSpanning(g,sleutel){
  if(spanningSleutel===sleutel&&spanningTimer)return;
  stopSpanning();spanningSleutel=sleutel;
  spanningTimer=setInterval(()=>{
   // AW-fix: +30s/pauze/respijt/klokstart verschuift endsAt;
   // lees de laatst geziene eindtijd, niet die van de start.
   const sec=Math.ceil(((laatsteEndsAt||g.endsAt||0)-Date.now())/1000);
   if(sec<=0||sec>10){if(sec<=0)stopSpanning();return}
   if(sec===laatsteSec)return;
   laatsteSec=sec;
   document.body.classList.add("au-spanning");
   hartslag(sec);
   if(sec===10)henk("tien:"+sleutel,
    "Nog tien seconden. Beslis, of ik beslis. En ik kies altijd verkeerd.",3600);
   if(sec<=3)tril(25);
  },200);
 }
 function kanonnen(){
  if(rustig())return;
  const tekens=["🎉","🎊","✨","🧡","⭐","🇳🇱"];
  for(const kant of [0,1])for(let i=0;i<18;i++){
   const s=document.createElement("span");
   s.className="au-kanon";
   s.textContent=tekens[i%tekens.length];
   s.style.left=kant?"96%":"2%";
   s.style.setProperty("--aux",((kant?-1:1)*(60+Math.random()*180))+"px");
   s.style.fontSize=(15+Math.random()*15)+"px";
   s.style.animationDuration=(1.5+Math.random()*1.1)+"s";
   s.style.animationDelay=(Math.random()*.35)+"s";
   document.body.appendChild(s);
   setTimeout(()=>s.remove(),3200);
  }
 }
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{
   if(g?.endsAt)laatsteEndsAt=g.endsAt;
   if(!g){stopSpanning();return}
   const sleutel=g.id+":"+(g.round??0)+":"+(g.startedAt||"");
   if(g.id==="podium"){
    stopSpanning();
    const pk=sleutel+":"+(g.ranking?.[0]?.name||"");
    if(podiumSleutel!==pk){
     podiumSleutel=pk;
     const kamp=g.ranking?.[0],twee=g.ranking?.[1];
     setTimeout(()=>{kanonnen();kanonWhoosh()},650);
     let sweep=$("auSweep");
     if(!sweep){sweep=document.createElement("div");sweep.id="auSweep";
      document.body.appendChild(sweep)}
     sweep.classList.remove("au-aan");void sweep.offsetWidth;
     sweep.classList.add("au-aan");
     if(kamp)henk("podium:"+pk,
      kamp.name+" wint. Ik heb het podium net geveegd, dus geniet ervan."
      +(twee?" "+twee.name+", net niet. Ook mooi.":""),5200);
    }
    return;
   }
   if((g.round??0)===0&&SPEL_INTRO[g.id]&&introSleutel!==sleutel){
    introSleutel=sleutel;
    henk("intro:"+sleutel,SPEL_INTRO[g.id],4800);
   }
   if(g.id==="mrwhite"&&(g.mrFase==="stemmen"||g.fase==="stemmen"))
    henk("stem:"+sleutel,
     "Stemmen maar. Wijs iemand aan. Ik wijs alleen met de bezem.",4200);
   if(g.revealed){
    stopSpanning();
    if(onthulSleutel!==sleutel){
     onthulSleutel=sleutel;
     const vak=$("gameContent");
     if(vak&&!rustig()){vak.classList.remove("au-flits");
      void vak.offsetWidth;vak.classList.add("au-flits")}
    }
   }else if(g.phase==="playing"&&g.endsAt&&g.endsAt>Date.now()){
    startSpanning(g,sleutel);
   }else stopSpanning();
  }catch(e){}
 };
}
const RONDE_AU_JS="("+rondeAuClient.toString()+")();";
