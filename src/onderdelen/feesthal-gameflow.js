// ============================================================
// FEESTHAL GAMEFLOW — duidelijke startflow voor de spelavond.
// Browserlaag bovenop de bestaande spellen: selecteren, zien
// wie mee kan doen en daarna bewust starten of laten verrassen.
// De bestaande startknoppen en server-authority blijven leidend.
// ============================================================
function gameflowClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="fhGameflowCss";
 css.textContent=`
 html body #panel-games .game-tile.fh-game-selected{
  border:2px solid var(--lq-glow)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 0 3px color-mix(in srgb,var(--lq-glow) 25%,transparent),0 14px 30px rgba(0,0,0,.4)!important;
  transform:translateY(-1px)}
 html body #panel-games .game-tile[tabindex]{outline:none}
 html body #panel-games .game-tile[tabindex]:focus-visible{
  outline:3px solid var(--lq-glow)!important;outline-offset:3px}
 html body #panel-games .fh-flow-bar{
  position:fixed;z-index:42;left:50%;bottom:calc(132px + env(safe-area-inset-bottom,0px));
  transform:translateX(-50%);width:min(620px,calc(100vw - 24px));
  display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;
  padding:12px 14px;border:1px solid rgba(255,255,255,.38);border-radius:22px;
  background:linear-gradient(145deg,rgba(255,255,255,.23),var(--lq-kaart) 48%,rgba(0,0,0,.45));
  backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.56),0 16px 38px rgba(0,0,0,.48)}
 html body #panel-games:not(.active) .fh-flow-bar{display:none}
 html body #panel-games .fh-flow-copy{min-width:0}
 html body #panel-games .fh-flow-title{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font-size:14px;font-weight:900;color:var(--lq-tekst)}
 html body #panel-games .fh-flow-status{display:block;margin-top:3px;font-size:12px;line-height:1.3;color:var(--lq-dim)}
 html body #panel-games .fh-flow-actions{display:flex;gap:8px;align-items:center}
 html body #panel-games .fh-flow-actions button{width:auto;min-height:46px;margin:0;padding:9px 13px;
  white-space:nowrap;font-size:14px;border-radius:15px!important}
 html body #panel-games .fh-flow-actions #fhFlowStart:disabled,
 html body #panel-games .fh-flow-actions #fhFlowRandom:disabled{opacity:.52;filter:saturate(.6);cursor:not-allowed}
 html body[data-inroom] #panel-games.active .card{padding-bottom:224px}
 html body #setup button.avatar-choice.fh-avatar-choice-hidden{display:none!important}
 html body #setup .fh-avatar-toggle{width:100%;margin-top:10px;min-height:46px}
 @media(max-width:560px){
  html body #panel-games .fh-flow-bar{grid-template-columns:1fr;gap:8px;padding:10px 11px;border-radius:18px}
  html body #panel-games .fh-flow-title{font-size:13px}
  html body #panel-games .fh-flow-status{font-size:11px}
  html body #panel-games .fh-flow-actions{display:grid;grid-template-columns:1fr 1fr}
  html body #panel-games .fh-flow-actions button{min-height:44px;padding:8px;font-size:13px}
  html body[data-inroom] #panel-games.active .card{padding-bottom:252px}
 }
 @media(prefers-reduced-motion:reduce){html body #panel-games .game-tile.fh-game-selected{transform:none}}
 `;
 document.head.appendChild(css);

 // Minder scroll op start: toon eerst acht karakters, alle opties
 // blijven beschikbaar. Een eerder gekozen karakter blijft zichtbaar.
 try{
  const grid=$("avatarGrid"),avatars=grid?[...grid.querySelectorAll(".avatar-choice")]:[];
  if(grid&&avatars.length>10&&!$("fhAvatarToggle")){
   const toggle=document.createElement("button");
   toggle.id="fhAvatarToggle";toggle.type="button";toggle.className="secondary fh-avatar-toggle";
   toggle.setAttribute("aria-controls","avatarGrid");
   let open=avatars.findIndex(a=>a.classList.contains("selected"))>=10;
   const paint=()=>{
    avatars.forEach((a,i)=>a.classList.toggle("fh-avatar-choice-hidden",!open&&i>=10));
    const hidden=avatars.length-10;
    toggle.textContent=open?"Minder karakters tonen":"Toon "+hidden+" meer karakters";
    toggle.setAttribute("aria-expanded",String(open));
   };
   toggle.onclick=()=>{open=!open;paint()};
   grid.after(toggle);paint();
  }
 }catch(e){console.warn("Feesthal avatarlijst",e)}

 const panel=$("panel-games"),card=panel?.querySelector(".card");
 if(!panel||!card)return;
 const tiles=[...card.querySelectorAll(".game-tile")];
 if(!tiles.length)return;
 const idFor=tile=>{
  if(tile.dataset?.game)return tile.dataset.game;
  const button=tile.querySelector("button[id]");
  if(!button)return "";
  return ({startHigher:"higher",startGeo:"geo",startDraw:"draw",startEstimate:"estimate",startPano:"pano"})[button.id]
   ||button.id.replace(/^start_?/i,"").toLowerCase();
 };
 const titleFor=tile=>tile.querySelector("h3")?.textContent?.trim()||"dit spel";
 const minFor=tile=>{
  const meta=tile.querySelector(".lq-spelmeta")?.textContent||"";
  const m=meta.match(/(?:👥\s*)?(\d+)\s*[–-]/u);
  return Number(m?.[1])||(idFor(tile)==="mrwhite"?4:2);
 };
 let selected=null,lastGame="";

 const bar=document.createElement("section");bar.className="fh-flow-bar";
 bar.setAttribute("aria-label","Gekozen spel starten");
 bar.innerHTML=`<div class="fh-flow-copy"><strong class="fh-flow-title" id="fhFlowTitle">Kies jullie eerste uitdaging</strong>
  <span class="fh-flow-status" id="fhFlowStatus" aria-live="polite">Tik op een kaart om de uitdaging te bekijken.</span></div>
  <div class="fh-flow-actions"><button type="button" class="secondary" id="fhFlowRandom">🎲 Verrassingsspel</button>
  <button type="button" id="fhFlowStart" disabled>▶ Start spel</button></div>`;
 card.appendChild(bar);
 const title=$("fhFlowTitle"),status=$("fhFlowStatus"),start=$("fhFlowStart"),random=$("fhFlowRandom");

 const spelers=()=>((typeof state!=="undefined"&&state?.players)||[]).filter(p=>p.connected!==false);
 const ik=()=>((typeof state!=="undefined"&&state?.players)||[]).find(p=>p.id===playerId);
 function werkKnoppenBij(){
  const count=spelers().length,me=ik(),host=!!me?.host;
  const activeGame=typeof state!=="undefined"&&state?.game&&state.game.id!=="podium";
  tiles.forEach(tile=>{
   const on=tile===selected;tile.classList.toggle("fh-game-selected",on);
   tile.setAttribute("aria-current",on?"true":"false");
   tile.setAttribute("tabindex","0");tile.setAttribute("aria-label",titleFor(tile)+(on?", geselecteerd":""));
  });
  if(!selected){title.textContent="Kies jullie eerste uitdaging";
   status.textContent=host?count+" spelers aan tafel · tik op een kaart om te kiezen.":"Tik op een kaart en laat de partyleader straks starten.";
   start.textContent="▶ Start spel";start.disabled=true;
  }else{
   const min=minFor(selected),naam=titleFor(selected);
   title.textContent="Gekozen: "+naam;
   if(!host)status.textContent="Jij speelt mee. De partyleader kan dit spel starten.";
   else if(count<min)status.textContent="Nog "+(min-count)+" speler"+(min-count===1?"":"s")+" nodig · minimaal "+min+".";
   else status.textContent=count+" spelers aan tafel · klaar voor de start.";
   start.textContent="▶ Start "+naam;
   start.disabled=!host||count<min||!!activeGame;
  }
  random.disabled=!host||!!activeGame||!tiles.some(t=>spelers().length>=minFor(t));
 }
 function select(tile){selected=tile;werkKnoppenBij()}
 function startTile(tile){
  if(!tile||!ik()?.host||spelers().length<minFor(tile))return false;
  // Mr White heeft naast zijn verborgen startknop ook een oude
  // tegelhandler. Rechtstreeks verzenden voorkomt dubbel starten.
  if(idFor(tile)==="mrwhite"&&typeof send==="function")
   return send("startGame",{gameId:"mrwhite"});
  const button=tile.querySelector("button[id]:not(.rb-info-knop):not(.rj-hoe)");
  if(button){button.click();return true}
  const id=idFor(tile);if(id&&typeof send==="function")return send("startGame",{gameId:id});
  return false;
 }
 // Capture vangt alleen een tik op de kaart. Uitlegknoppen houden
 // hun eigen handler; de bestaande startknoppen blijven ongewijzigd.
 document.addEventListener("click",e=>{
  const tile=e.target?.closest?.("#panel-games .game-tile");if(!tile)return;
  const button=e.target?.closest?.("button,a,input,select");
  if(button){if(button.classList.contains("rj-hoe")||button.classList.contains("rb-info-knop"))select(tile);return}
  e.preventDefault();e.stopPropagation();select(tile);
 },true);
 tiles.forEach(tile=>tile.addEventListener("keydown",e=>{
  if(e.target!==tile||(e.key!=="Enter"&&e.key!==" "))return;
  e.preventDefault();select(tile);
 }));
 start.onclick=()=>{if(!start.disabled&&selected)startTile(selected)};
 random.onclick=()=>{
  const pool=tiles.filter(t=>spelers().length>=minFor(t));
  const fresh=pool.filter(t=>idFor(t)!==lastGame),choices=fresh.length?fresh:pool;
  if(!ik()?.host||!choices.length)return;
  const tile=choices[Math.floor(Math.random()*choices.length)];select(tile);startTile(tile);
 };
 const baseRender=renderState;
 renderState=function(d){
  try{
   baseRender(d);
   if(d?.game&&d.game.id!=="podium")lastGame=d.game.id;
   werkKnoppenBij();
  }catch(e){console.warn("Feesthal spelkeuze",e)}
 };
 werkKnoppenBij();
}
const GAMEFLOW_JS="("+gameflowClient.toString()+")();";
