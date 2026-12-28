// ============================================================
// FEESTHAL ronde H: oudjaar-modus + scherm wakker houden.
// Laatste laag vóór het eindblok (na ronde-e), script
// /ronde-h.js, scriptversie ac.
//
// 1. Oudjaar-modus (alleen zichtbaar op 31 december vanaf
//    12:00 en op 1 januari tot 02:00, of met ?oudjaar=1 om
//    vooraf te testen): aftelbanner in de lobby met live
//    klok tot middernacht, proost-knop en oudjaar-vragen
//    voor in de chat. In de laatste 10 seconden telt het
//    scherm groot mee af; om middernacht vuurwerk-emoji,
//    trillen en "Gelukkig nieuwjaar!" op elk toestel.
// 2. Scherm wakker houden: tijdens de avond gaat het
//    telefoonscherm niet meer op zwart midden in een spel
//    (Wake Lock, waar de browser het ondersteunt). Aan/uit
//    in 🎨 Uiterlijk, onthouden per apparaat, standaard aan.
//    Bij terugkeer naar het tabblad wordt de lock vernieuwd.
// Alleen browserkant: geen serverwijziging, geen geheimen.
// ============================================================

function rondeHClient(){
 const st=document.createElement("style");
 st.textContent=`
 #rhOudjaar{margin:0 0 10px;padding:12px 14px;border-radius:16px;
  text-align:center;color:#fff;
  background:linear-gradient(135deg,#1e1b4b,#7c2d12 55%,#b45309);
  border:1px solid #fbbf2466;box-shadow:0 10px 28px #0006}
 #rhOudjaar .rh-kop{font-weight:900;font-size:17px}
 #rhOudjaar .rh-klok{font-weight:900;font-size:clamp(26px,8vw,38px);
  letter-spacing:2px;font-variant-numeric:tabular-nums;margin:2px 0}
 #rhOudjaar .rh-sub{font-size:13px;opacity:.92}
 #rhOudjaar .rh-knoppen{display:flex;gap:8px;justify-content:center;
  flex-wrap:wrap;margin-top:9px}
 #rhOudjaar .rh-knoppen button{min-height:44px}
 #rhAftel{position:fixed;inset:0;z-index:95;display:none;
  place-items:center;background:#000a;pointer-events:none;
  font-weight:900;font-size:clamp(90px,32vw,220px);color:#fde68a;
  text-shadow:0 0 60px #f59e0b}
 #rhAftel.rh-aan{display:grid}
 #rhVuurwerk{position:fixed;inset:0;z-index:94;pointer-events:none;
  overflow:hidden;display:none}
 #rhVuurwerk.rh-aan{display:block}
 .rh-pijl{position:absolute;bottom:-40px;font-size:34px;
  animation:rhStijg 2.6s ease-out forwards}
 @keyframes rhStijg{to{transform:translateY(-105vh) rotate(24deg);
  opacity:.15}}
 body[data-effects="off"] .rh-pijl{animation:none;display:none}
 #rhWakker{margin:10px 0;padding:12px 14px;border-radius:14px;
  border:1px solid var(--line,#444);display:flex;gap:10px;
  align-items:center;justify-content:space-between}
 #rhWakker button{min-height:44px;white-space:nowrap}
 `;
 document.head.appendChild(st);

 const tril=p=>{try{
  if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
   navigator.vibrate(p);
 }catch(e){}};
 const praat=t=>{try{if(typeof send==="function")send("chat",{text:t})}catch(e){}};

 // ---------- 1. Oudjaar-modus ----------
 const params=new URLSearchParams(location.search);
 const testModus=params.get("oudjaar")==="1";
 const nu=new Date();
 const isOudjaar=nu.getMonth()===11&&nu.getDate()===31&&nu.getHours()>=12;
 const isNieuwjaar=nu.getMonth()===0&&nu.getDate()===1&&nu.getHours()<2;
 const VRAGEN=[
  "🎆 Oudjaar-vraag: wat was jouw hoogtepunt van dit jaar?",
  "🎆 Oudjaar-vraag: wat is je goede voornemen — en hoe lang houd je het vol?",
  "🎆 Oudjaar-vraag: wie aan tafel had het beste jaar, en waarom?",
  "🎆 Oudjaar-vraag: wat laat je dit jaar graag achter je?",
  "🎆 Oudjaar-vraag: voorspelling voor volgend jaar: wie wint de meeste spelavonden?",
  "🎆 Oudjaar-vraag: beste moment aan deze tafel dit jaar?",
  "🎆 Oudjaar-vraag: oliebollen met of zonder krenten? Stemmen maar!",
  "🎆 Oudjaar-vraag: wat wordt de hit van volgend jaar aan deze tafel?",
 ];
 if(testModus||isOudjaar||isNieuwjaar){
  const banner=document.createElement("section");
  banner.id="rhOudjaar";
  banner.setAttribute("aria-label","Oudjaar-modus");
  banner.innerHTML=`
   <div class="rh-kop">🎆 Oudjaar aan tafel</div>
   <div class="rh-klok" id="rhKlok" aria-live="off">--:--:--</div>
   <div class="rh-sub" id="rhSub">Tot middernacht — finale vóór twaalf uur,
    podium als het vuurwerk begint!</div>
   <div class="rh-knoppen">
    <button type="button" id="rhProost">🥂 Proost!</button>
    <button type="button" id="rhVraag" class="secondary">🎆 Oudjaar-vraag</button>
   </div>`;
  try{
   const home=$("panel-home");
   if(home)home.prepend(banner);
   else document.querySelector("main")?.prepend(banner);
  }catch(e){}
  let laatsteProost=0,vraagIdx=Math.floor(Math.random()*VRAGEN.length);
  $("rhProost")?.addEventListener("click",()=>{
   const t=Date.now();
   if(t-laatsteProost<5000)return;
   laatsteProost=t;tril([30,40,30]);
   praat("🥂 Proost! Op een mooi nieuw jaar aan deze tafel!");
  });
  $("rhVraag")?.addEventListener("click",()=>{
   praat(VRAGEN[vraagIdx%VRAGEN.length]);vraagIdx++;tril(20);
  });

  const aftel=document.createElement("div");
  aftel.id="rhAftel";aftel.setAttribute("aria-hidden","true");
  document.body.appendChild(aftel);
  const vuur=document.createElement("div");
  vuur.id="rhVuurwerk";vuur.setAttribute("aria-hidden","true");
  document.body.appendChild(vuur);
  let gevierd=isNieuwjaar&&!testModus;
  const vier=()=>{
   if(gevierd)return;gevierd=true;
   tril([120,60,120,60,240]);
   const tekens=["🎆","🎇","✨","🥂","🎉","🟤"];
   for(let i=0;i<36;i++){
    const s=document.createElement("span");
    s.className="rh-pijl";
    s.textContent=tekens[i%tekens.length];
    s.style.left=(Math.random()*96)+"vw";
    s.style.animationDelay=(Math.random()*1.6)+"s";
    vuur.appendChild(s);
   }
   vuur.classList.add("rh-aan");
   setTimeout(()=>{vuur.classList.remove("rh-aan");vuur.innerHTML=""},5200);
   const sub=$("rhSub");
   if(sub)sub.textContent="🎉 Gelukkig nieuwjaar! Proost op de tafel — en op Bruno!";
   const kop=banner.querySelector(".rh-kop");
   if(kop)kop.textContent="🎉 Gelukkig nieuwjaar!";
  };
  const tik=()=>{
   const d=new Date();
   const middernacht=new Date(d.getFullYear(),11,31,24,0,0);
   let rest=middernacht-d;
   if(testModus&&!(d.getMonth()===11&&d.getDate()===31))
    rest=(23-d.getHours())*3600e3+(59-d.getMinutes())*60e3
     +(59-d.getSeconds())*1000;
   const klok=$("rhKlok");
   if(rest<=0||isNieuwjaar){
    if(klok)klok.textContent="00:00:00";
    aftel.classList.remove("rh-aan");
    vier();return;
   }
   const s=Math.ceil(rest/1000);
   const u=String(Math.floor(s/3600)).padStart(2,"0");
   const m=String(Math.floor(s%3600/60)).padStart(2,"0");
   const sec=String(s%60).padStart(2,"0");
   if(klok)klok.textContent=u+":"+m+":"+sec;
   if(s<=10){
    aftel.textContent=String(s);
    aftel.classList.add("rh-aan");
    tril(40);
   }else aftel.classList.remove("rh-aan");
  };
  tik();setInterval(tik,500);
 }

 // ---------- 2. Scherm wakker houden ----------
 const wakkerAan=()=>localStorage.getItem("feesthal-wakker")!=="0";
 let lock=null;
 const vraagLock=async()=>{
  if(!wakkerAan()||lock||document.visibilityState!=="visible")return;
  try{
   if(!("wakeLock" in navigator))return;
   lock=await navigator.wakeLock.request("screen");
   lock.addEventListener?.("release",()=>{lock=null});
  }catch(e){lock=null}
 };
 const laatLos=async()=>{
  try{await lock?.release()}catch(e){}
  lock=null;
 };
 document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="visible")vraagLock();
 });
 document.addEventListener("pointerdown",()=>vraagLock(),{passive:true});
 vraagLock();
 try{
  const look=$("panel-look");
  const kaart=look?.querySelector(".card")||look;
  if(kaart&&!$("rhWakker")){
   const rij=document.createElement("div");
   rij.id="rhWakker";
   const werkBij=()=>{
    rij.innerHTML=`<span>🔆 <b>Scherm wakker houden</b><br>
      <span class="hint">Geen zwart scherm midden in een spel.</span></span>
     <button type="button" id="rhWakkerKnop" aria-pressed="${wakkerAan()}">
      ${wakkerAan()?"Aan ✓":"Uit"}</button>`;
    $("rhWakkerKnop").onclick=()=>{
     const aan=!wakkerAan();
     localStorage.setItem("feesthal-wakker",aan?"1":"0");
     if(aan)vraagLock();else laatLos();
     tril(20);werkBij();
    };
   };
   werkBij();kaart.appendChild(rij);
  }
 }catch(e){}
}
const RONDE_H_JS="("+rondeHClient.toString()+")();";
