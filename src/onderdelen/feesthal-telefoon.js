// ============================================================
// FEESTHAL telefoon-layout + extra's (alleen browserkant)
// 1. Plak dit bestand vóór `export default{` in feesthal-backend-v2.js
//    (je kunt het ook na de extras-blokken plakken).
// 2. In `export default`, vervang de regel met HTML.replace("</body>", ...) door:
//    HTML.replace("</body>",'<script src="/pano.js"></script><script src="/extras.js"></script><script src="/telefoon.js"></script></body>')
// 3. Voeg daaronder toe:
//    if(u.pathname==="/telefoon.js")return new Response(TELEFOON_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
// ============================================================

function telefoonClient(){
 const CSS=`
 #codeBar,#reactBar{display:none}
 body[data-inroom] #codeBar{display:flex}
 body[data-inroom] #reactBar{display:flex;position:sticky;bottom:8px;z-index:40;background:#1b1f2cee;border-radius:14px;padding:6px}
 body[data-ingame]{overflow:hidden;overscroll-behavior:none}
 body[data-ingame] header.brand,body[data-ingame] #lobby>.card.hero,body[data-ingame] .tabs{display:none}
 body[data-ingame] main{height:100vh;height:100dvh;max-width:none;margin:0;padding:6px 10px calc(8px + env(safe-area-inset-bottom,0px));box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden}
 body[data-ingame] #codeBar{display:flex}
 body[data-ingame] #reactBar{display:flex}
 body[data-ingame] #lobby{flex:1;min-height:0;display:flex;flex-direction:column}
 body[data-ingame] #gameView{flex:1;min-height:0;display:flex;flex-direction:column}
 body[data-ingame] #gameView>.card{flex:1;min-height:0;display:flex;flex-direction:column;margin:0;padding:10px 12px;overflow:hidden}
 body[data-ingame] #gameView .topbar{margin:0 0 4px}
 body[data-ingame] #backLobby{padding:6px 10px;font-size:13px}
 body[data-ingame] #gameContent{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
 body[data-ingame] #gameContent>*{flex-shrink:1;min-height:0}
 body[data-ingame] h2{font-size:clamp(18px,5.4vw,26px);margin:4px 0}
 body[data-ingame] .live-score{margin:0 auto 4px;padding:5px 12px;font-size:13px}
 body[data-ingame] .big-number{font-size:clamp(28px,9vw,40px);margin:0}
 body[data-ingame] .game-stage{padding:10px;margin:0}
 body[data-ingame] .hint,body[data-ingame] .note,body[data-ingame] .eyebrow{margin:2px 0;font-size:12px}
 body[data-ingame] .choice,body[data-ingame] .geo-choice{min-height:0;padding:10px 6px;font-size:clamp(14px,4.2vw,16px)}
 body[data-ingame] .geo-choices{margin:4px 0;gap:8px}
 body[data-ingame] .actions{margin:4px 0 0!important;gap:8px}
 body[data-ingame] .actions button{padding:10px 8px}
 body[data-ingame] .players{display:grid;grid-template-columns:1fr 1fr;gap:6px;overflow:hidden;margin:0}
 body[data-ingame] .player{padding:5px 8px;gap:6px;min-width:0}
 body[data-ingame] .player-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
 body[data-ingame] .player-meta{font-size:11px;white-space:nowrap}
 body[data-ingame] #panoView,body[data-ingame] #panoMap{height:auto!important;flex:1 1 0;min-height:110px}
 body[data-ingame] #drawCanvas{height:auto!important;flex:1 1 0;min-height:140px;margin:0!important}
 body[data-ingame] #xBox{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:hidden}
 body[data-ingame] #xBox>*{flex-shrink:1}
 body[data-ingame] #xGo{flex:1;min-height:0!important}
 body[data-ingame] #xBox .geo-choices{grid-template-columns:1fr 1fr}
 #codeBar{align-items:center;justify-content:space-between;gap:8px;background:#1b1f2c;border:1px solid #343b50;border-radius:14px;padding:6px 10px;margin-bottom:6px;flex:none;font-size:13px;color:#dfe2ea}
 #cbCode{all:unset;cursor:pointer;font-weight:800;letter-spacing:2px;color:#f1ce8b;white-space:nowrap}
 #cbTop{flex:1;min-width:0;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#a9afbf;font-size:12px}
 #reactBar{gap:6px;flex:none;margin-top:6px}
 #reactBar button{flex:1;width:auto;padding:8px 0;font-size:20px;border-radius:12px;background:#252b3b;color:#fff;box-shadow:none;border:1px solid #343b50}
 .fz{position:fixed;bottom:110px;font-size:34px;pointer-events:none;z-index:50;animation:fz 1.8s ease-out forwards}
 @keyframes fz{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-45vh) scale(1.3);opacity:0}}
 body[data-effects="off"] .fz{display:none}
 `;
 const st=document.createElement("style");
 st.textContent=CSS;
 document.head.appendChild(st);

 // 1. Joincode direct onder de titel, niet onderaan
 $("setup").firstElementChild.after($("joinBox"));

 // 2. Spelcode altijd bovenaan tijdens het spel (tik om te kopiëren)
 const bar=document.createElement("div");
 bar.id="codeBar";
 bar.innerHTML='<button id="cbCode" type="button">Code <span id="cbNum"></span> ⧉</button><span id="cbTop"></span>';
 document.querySelector("main").prepend(bar);
 $("cbCode").onclick=()=>navigator.clipboard?.writeText(room);

 // 3. Emoji-reacties onderaan het spel. Ze gaan als chatbericht, dus er is geen serverwijziging nodig.
 const EMO=["👏","🔥","😂","😮","💀"];
 const react=document.createElement("div");
 react.id="reactBar";
 react.innerHTML=EMO.map(e=>`<button type="button" data-em="${e}">${e}</button>`).join("");
 react.onclick=ev=>{const b=ev.target.closest("[data-em]");if(b)send("chat",{text:b.dataset.em})};
 $("gameView").after(react);

 function floatEmo(e){
  const s=document.createElement("span");
  s.className="fz";
  s.textContent=e;
  s.style.left=(8+Math.random()*78)+"%";
  document.body.appendChild(s);
  setTimeout(()=>s.remove(),1900);
 }
 // Oude berichten (bij het verbinden) niet opnieuw laten zweven: alleen berichten van de laatste 5 seconden
 const baseAdd=addMessage;
 addMessage=function(m){
  baseAdd(m);
  const t=String(m.text||"").trim();
  if(EMO.includes(t)&&Date.now()-(m.at||0)<5000)floatEmo(t);
 };

 // 4. Elke 400 ms: ingame-status, code, top 2 en voortgang
 function sync(){
  const inroom=!$("lobby").classList.contains("hidden");
  const ingame=inroom&&!$("gameView").classList.contains("hidden");
  document.body.toggleAttribute("data-inroom",inroom);
  document.body.toggleAttribute("data-ingame",ingame);
  if(!inroom)return;
  const num=$("cbNum");
  if(num.textContent!==room)num.textContent=room;
  const ps=(state?.players||[]).slice().sort((a,b)=>(b.score||0)-(a.score||0)).slice(0,2);
  let txt=ps.map((p,i)=>["🥇","🥈"][i]+" "+p.name+" "+(p.score||0)).join("  ·  ");
  const g=state?.game;
  // Voortgang alleen tonen waar de server alle antwoorden doorgeeft (geen wereldraadsel of schat-het)
  if(g&&g.phase==="playing"&&g.participants&&!g.revealed&&!["geo","estimate"].includes(g.id)){
   const total=(g.guessers||g.participants).length;
   const done=Object.keys(g.answers||g.guesses||{}).length;
   txt+="  ·  "+done+"/"+total+" klaar";
  }
  const top=$("cbTop");
  if(top.textContent!==txt)top.textContent=txt;
 }
 // "← Spelhal" was alleen lokaal: de volgende statusupdate zette je zo
 // weer in het spel. De host beëindigt er nu echt het spel mee (naar de
 // lobby, of naar het podium als het doel bereikt is).
 $("backLobby").onclick=()=>{
  const me=(state?.players||[]).find(p=>p.id===playerId);
  if(state?.game&&me?.host)send("endGame");
  else restoreLobby();
 };
 setInterval(()=>{if(!document.hidden)sync()},500);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)sync()});
 sync();
}
const TELEFOON_JS="("+telefoonClient.toString()+")();";
