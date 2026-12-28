// ============================================================
// FEESTHAL liquid UI (alleen browserkant, allerlaatste laag)
// Frank 28-12: startscherm werkt; vink bij gekozen karakter
// weg, karakters groter. Lobby is onspeelbaar omdat delen
// afgesneden zijn en scrollen niet kan: op het lobbyscherm
// mag scrollen wel. Maak er een echte lobby van waar mensen
// zien dat ze samen aan een tafel zitten. Oranjestijl blijft
// standaard maar instelbaar met echte kleurthema's die het
// hele UI omkleuren (niet alleen tekstkleur). Hele UI
// moderner, liquid crystal / liquid glass achtig.
// Spelschermen blijven één scherm zonder scrollen; lobby,
// instellingen en lijsten scrollen met vaste balken onderaan
// (reactiebalk + tabbalk blijven in de flow van de gemeten
// app-shell, dus altijd bereikbaar, ook in Opera).
// ============================================================

function liquidClient(){
 const THEMAS=[
  {id:"oranje",naam:"🧡 Oranje feest",a:"#ff8c1a",b:"#e85d04"},
  {id:"paars",naam:"💜 Paars neon",a:"#a855f7",b:"#6d28d9"},
  {id:"ijs",naam:"🧊 Blauw ijs",a:"#38bdf8",b:"#2563eb"},
  {id:"groen",naam:"🌿 Groen",a:"#34d399",b:"#059669"},
  {id:"roze",naam:"🌸 Roze",a:"#f472b6",b:"#db2777"},
  {id:"goud",naam:"👑 Donker goud",a:"#f5c451",b:"#b8860b"}
 ];
 const OUD_NAAR_NIEUW={neon:"paars",tropisch:"groen",middernacht:"ijs",goud:"goud",oranje:"oranje"};
 function leesPref(){
  try{return JSON.parse(localStorage.getItem("feesthal-voorkeuren")||"{}")}catch(e){return{}}
 }
 let thema=OUD_NAAR_NIEUW[leesPref().thema]||leesPref().thema||"oranje";
 if(!THEMAS.some(t=>t.id===thema))thema="oranje";

 const st=document.createElement("style");
 st.id="lqStijl";
 st.textContent=`
 /* ---------- Thema-variabelen: hele UI kleurt mee ---------- */
 html body{--lq-a:#ff8c1a;--lq-b:#e85d04;--lq-glow:#ffb35c;
  --lq-bg1:#3a1c05;--lq-bg2:#140a02;--lq-dim:#ffd9ae;--lq-tekst:#fff6ea}
 html body[data-liquid-thema="paars"]{--lq-a:#a855f7;--lq-b:#6d28d9;--lq-glow:#e879f9;
  --lq-bg1:#2a1052;--lq-bg2:#0d0618;--lq-dim:#e9d5ff;--lq-tekst:#faf5ff}
 html body[data-liquid-thema="ijs"]{--lq-a:#38bdf8;--lq-b:#2563eb;--lq-glow:#a5f3fc;
  --lq-bg1:#082f49;--lq-bg2:#04121f;--lq-dim:#bae6fd;--lq-tekst:#f0f9ff}
 html body[data-liquid-thema="groen"]{--lq-a:#34d399;--lq-b:#059669;--lq-glow:#a7f3d0;
  --lq-bg1:#052e22;--lq-bg2:#03130e;--lq-dim:#a7f3d0;--lq-tekst:#ecfdf5}
 html body[data-liquid-thema="roze"]{--lq-a:#f472b6;--lq-b:#db2777;--lq-glow:#fbcfe8;
  --lq-bg1:#3b0a24;--lq-bg2:#170510;--lq-dim:#fbcfe8;--lq-tekst:#fdf2f8}
 html body[data-liquid-thema="goud"]{--lq-a:#f5c451;--lq-b:#b8860b;--lq-glow:#fde68a;
  --lq-bg1:#2e2105;--lq-bg2:#120c02;--lq-dim:#fde68a;--lq-tekst:#fffbeb}
 html body{background:
  radial-gradient(ellipse 90% 55% at 50% -8%,var(--lq-a)55,transparent 65%),
  radial-gradient(ellipse 70% 45% at 110% 105%,var(--lq-b)44,transparent 60%),
  radial-gradient(ellipse 60% 40% at -10% 80%,var(--lq-glow)22,transparent 60%),
  linear-gradient(180deg,var(--lq-bg1),var(--lq-bg2))!important;
  color:var(--lq-tekst)!important}

 /* ---------- Liquid glass: kaarten, balken, tegels ---------- */
 html body .card,html body .brand,html body #codeBar,html body .tabs,
 html body #reactBar,html body #selCtaBalk{
  background:linear-gradient(150deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 45%,rgba(255,255,255,.09))!important;
  border:1px solid rgba(255,255,255,.28)!important;border-radius:24px!important;
  backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(255,255,255,.08),
   0 18px 40px rgba(0,0,0,.45)!important}
 html body .player,html body .game-tile,html body .game-stage,
 html body .question-card,html body .ux-preview,html body .vb-strip{
  background:linear-gradient(150deg,rgba(255,255,255,.13),rgba(255,255,255,.04))!important;
  border:1px solid rgba(255,255,255,.22)!important;border-radius:18px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 24px rgba(0,0,0,.35)!important}
 html body input,html body select{
  background:rgba(0,0,0,.32)!important;color:var(--lq-tekst)!important;
  border:1px solid rgba(255,255,255,.3)!important;border-radius:16px!important;
  box-shadow:inset 0 2px 8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.18)!important}
 html body .hint,html body .note,html body .muted{color:var(--lq-dim)!important}
 html body .eyebrow{color:var(--lq-glow)!important}
 /* Primaire knoppen: thema-gradient met glans */
 html body button:not(.avatar-choice):not(.choice):not(.geo-choice):not(.tab)
  :not(.ux-chip):not(.ux-swatch):not(.secondary):not(.ghost){
  background:linear-gradient(160deg,var(--lq-glow),var(--lq-a) 45%,var(--lq-b))!important;
  color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.35);
  border:1px solid rgba(255,255,255,.45)!important;border-radius:18px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -8px 16px rgba(0,0,0,.18),
   0 12px 28px rgba(0,0,0,.4)!important}
 html body button.secondary,html body button.ghost,
 html body .es-segment button,html body button.ux-chip,html body button.tab,
 html body #reactBar button{
  background:linear-gradient(150deg,rgba(255,255,255,.15),rgba(255,255,255,.05))!important;
  color:var(--lq-tekst)!important;border:1px solid rgba(255,255,255,.25)!important;
  border-radius:16px!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 8px 20px rgba(0,0,0,.3)!important}
 html body .es-segment button.es-aan,html body button.tab.active{
  background:linear-gradient(160deg,var(--lq-glow),var(--lq-a) 50%,var(--lq-b))!important;
  color:#fff!important;border-color:rgba(255,255,255,.6)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 0 2px rgba(255,255,255,.85),
   0 12px 28px rgba(0,0,0,.45)!important}
 html body button.tab.active::after{content:none!important;display:none!important}
 html body .brand-mark{background:linear-gradient(150deg,#fff,var(--lq-glow))!important}
 html body #roomInvite .roomcode,html body #cbCode{color:var(--lq-glow)!important}
 html body .score{color:var(--lq-glow)!important}
 html body .sel-gekozen-tekst{background:linear-gradient(150deg,#fff,rgba(255,255,255,.82))!important}

 /* ---------- Startscherm: geen vink, karakters groter ---------- */
 html body #setup button.avatar-choice.selected::after{content:none!important;display:none!important}
 html body #setup button.avatar-choice{min-height:78px;padding:7px 2px;border-radius:18px!important;
  background:linear-gradient(150deg,rgba(255,255,255,.12),rgba(255,255,255,.04))!important;
  border:1px solid rgba(255,255,255,.2)!important}
 html body #setup .avatar-choice .portrait{width:clamp(42px,11.5vw,56px);height:clamp(42px,11.5vw,56px)}
 html body #setup button.avatar-choice span{font-size:11px!important;color:var(--lq-tekst)!important}
 html body #setup button.avatar-choice.selected{
  background:linear-gradient(150deg,var(--lq-a)66,rgba(255,255,255,.1))!important;
  box-shadow:0 0 0 3px #fff,0 0 0 6px var(--lq-a),0 14px 30px rgba(0,0,0,.5)!important}
 @media (max-height:700px){
  html body #setup button.avatar-choice{min-height:64px}
  html body #setup .avatar-choice .portrait{width:38px;height:38px}
 }
 @media (max-height:600px){
  html body #setup button.avatar-choice{min-height:52px}
  html body #setup .avatar-choice .portrait{width:30px;height:30px}
 }

 /* ---------- Lobby mag scrollen, balken altijd bereikbaar ---------- */
 html body[data-inroom]:not([data-ingame]) #lobby{
  overflow-y:auto!important;overscroll-behavior:contain;
  -webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:4px}
 html body[data-inroom]:not([data-ingame]) #lobby::-webkit-scrollbar{display:none}
 html body[data-inroom]:not([data-ingame]) .panel{flex:none;overflow:visible}
 html body[data-inroom]:not([data-ingame]) .panel.active{display:flex;flex-direction:column;gap:8px}
 html body[data-inroom]:not([data-ingame]) #panel-home .card,
 html body[data-inroom]:not([data-ingame]) #panel-games .card,
 html body[data-inroom]:not([data-ingame]) #panel-admin .card,
 html body[data-inroom]:not([data-ingame]) #panel-look .card{
  flex:none;min-height:0;overflow:visible}
 html body[data-inroom]:not([data-ingame]) .es-pane{flex:none;min-height:0;overflow:visible}
 html body[data-inroom]:not([data-ingame]) .es-pane>.setting-section,
 html body[data-inroom]:not([data-ingame]) #panel-look .es-pane .setting-section{
  flex:none;min-height:0;overflow:visible}
 html body[data-inroom]:not([data-ingame]) #players,
 html body[data-inroom]:not([data-ingame]) #scores,
 html body[data-inroom]:not([data-ingame]) #lbList,
 html body[data-inroom]:not([data-ingame]) #ftEigenLijst,
 html body[data-inroom]:not([data-ingame]) #uxAvatars,
 html body[data-inroom]:not([data-ingame]) #teamGrid{
  flex:none;min-height:0;overflow:visible!important;max-height:none!important}
 html body[data-inroom]:not([data-ingame]) #scores,
 html body[data-inroom]:not([data-ingame]) #lbList{grid-template-columns:minmax(0,1fr)}
 html body[data-inroom]:not([data-ingame]) #esSpelRaster{
  flex:none;min-height:0;overflow:visible;grid-template-rows:none!important}
 html body[data-inroom]:not([data-ingame]) .game-tile{min-height:76px!important}
 html body[data-inroom]:not([data-ingame]) .player-name{
  white-space:normal!important;overflow:visible!important;text-overflow:clip!important;
  overflow-wrap:anywhere}
 /* Reactie- en tabbalk blijven in de shell-flow onderaan: vast in beeld */
 html body[data-inroom]:not([data-ingame]) #reactBar,
 html body[data-inroom]:not([data-ingame]) .tabs{flex:none}

 /* ---------- De tafel: samen aan één tafel ---------- */
 #lqTafelKaart{padding:12px!important}
 #lqTafelKaart h2{font-size:17px;margin:0 0 2px}
 #lqTafel{position:relative;height:320px;margin-top:6px}
 #lqTafelBlad{position:absolute;left:13%;right:13%;top:15%;bottom:15%;
  border-radius:50%;
  background:radial-gradient(ellipse at 50% 38%,rgba(255,255,255,.3),rgba(255,255,255,.07) 55%,rgba(0,0,0,.25)),
   linear-gradient(160deg,var(--lq-a),var(--lq-b));
  border:2px solid rgba(255,255,255,.5);
  box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -18px 34px rgba(0,0,0,.4),
   0 24px 44px rgba(0,0,0,.5)}
 #lqTafelMidden{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  text-align:center;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.5);width:56%}
 #lqTafelMidden .lq-code{font-size:30px;font-weight:900;letter-spacing:7px}
 #lqTafelMidden .lq-sub{font-size:12px;font-weight:700;opacity:.95}
 #lqTafelDeel{margin-top:7px;min-height:46px;padding:7px 14px;font-size:14px}
 .lq-stoel{position:absolute;transform:translate(-50%,-50%);width:76px;
  text-align:center;z-index:2}
 .lq-stoel .lq-portret{position:relative;width:56px;height:56px;margin:0 auto;
  border-radius:50%;padding:3px;
  background:linear-gradient(150deg,rgba(255,255,255,.5),rgba(255,255,255,.12));
  border:2px solid rgba(255,255,255,.65);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 10px 22px rgba(0,0,0,.45)}
 .lq-stoel .lq-portret svg{width:100%;height:100%;display:block;border-radius:50%}
 .lq-stoel.lq-ik .lq-portret{border-color:#fff;
  box-shadow:0 0 0 3px var(--lq-a),0 0 22px var(--lq-glow),0 10px 22px rgba(0,0,0,.45)}
 .lq-stoel.lq-offline{opacity:.45;filter:grayscale(.7)}
 .lq-kroon{position:absolute;top:-17px;left:50%;transform:translateX(-50%);
  font-size:19px;text-shadow:0 2px 6px rgba(0,0,0,.6)}
 .lq-dot{position:absolute;right:-1px;bottom:1px;width:15px;height:15px;border-radius:50%;
  background:#4ade80;border:3px solid rgba(0,0,0,.55)}
 .lq-stoel.lq-offline .lq-dot{background:#9ca3af}
 .lq-naam{margin-top:3px;font-size:12px;font-weight:850;line-height:1.15;color:var(--lq-tekst);
  text-shadow:0 1px 5px rgba(0,0,0,.7);overflow-wrap:anywhere}
 .lq-punten{font-size:11px;font-weight:750;color:var(--lq-glow)}
 .lq-stoel.lq-vrij .lq-portret{background:rgba(255,255,255,.06);
  border:2px dashed rgba(255,255,255,.45);box-shadow:none;
  display:grid;place-items:center;font-size:24px;color:rgba(255,255,255,.75)}
 .lq-stoel.lq-vrij .lq-naam{color:var(--lq-dim);font-weight:700}

 /* ---------- Thema-keuze met preview ---------- */
 #uxThemas{display:grid!important;grid-template-columns:1fr 1fr;gap:9px}
 button.lq-thema{min-height:92px!important;padding:10px!important;text-align:left;
  border-radius:20px!important;position:relative;overflow:hidden;
  border:2px solid rgba(255,255,255,.35)!important;color:#fff!important;
  text-shadow:0 1px 4px rgba(0,0,0,.55);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 12px 26px rgba(0,0,0,.4)!important}
 button.lq-thema .lq-thema-naam{display:block;font-size:15px;font-weight:900}
 button.lq-thema .lq-mini{display:flex;gap:5px;margin-top:9px}
 button.lq-thema .lq-mini i{display:block;height:16px;flex:1;border-radius:7px;
  background:rgba(255,255,255,.28);border:1px solid rgba(255,255,255,.5)}
 button.lq-thema .lq-mini i.lq-mini-knop{flex:1.6}
 button.lq-thema.gekozen{border-color:#fff!important;transform:scale(1.03);
  box-shadow:0 0 0 3px #fff,0 0 0 6px rgba(0,0,0,.65),0 16px 32px rgba(0,0,0,.5)!important}
 button.lq-thema.gekozen::after{content:"✓";position:absolute;top:7px;right:9px;
  width:25px;height:25px;display:grid;place-items:center;border-radius:50%;
  background:#fff;color:#10121b;font-size:15px;font-weight:900}
 @media (prefers-reduced-motion:reduce){
  html body .card,html body .tabs,html body #reactBar{backdrop-filter:none;-webkit-backdrop-filter:none}
  button.lq-thema.gekozen{transform:none}}
 body[data-effects="off"] .card,body[data-effects="off"] .tabs,
 body[data-effects="off"] #reactBar{backdrop-filter:none;-webkit-backdrop-filter:none}
 `;
 document.head.appendChild(st);

 const qsa=(sel,root)=>{try{return [...(root||document).querySelectorAll(sel)]}catch(e){return[]}};
 const el=(tag,cls,tekst)=>{const n=document.createElement(tag);if(cls)n.className=cls;
  if(tekst!=null)n.textContent=tekst;return n};

 // ---------- Thema toepassen + keuze in Uiterlijk ----------
 function pasThemaToe(){
  document.body.dataset.liquidThema=thema;
  const t=THEMAS.find(x=>x.id===thema);
  if(t){
   document.body.style.setProperty?.("--ux-b1",t.a);
   document.body.style.setProperty?.("--ux-b2",t.b);
  }
  qsa("[data-lq-thema]").forEach(b=>{
   const aan=b.dataset.lqThema===thema;
   b.classList.toggle("gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
  });
  const regel=$("selGekozenThema");
  if(regel&&t)regel.textContent="Gekozen thema: "+t.naam;
 }
 try{
  const doos=$("uxThemas");
  if(doos){
   doos.innerHTML=THEMAS.map(t=>
    `<button type="button" class="lq-thema" data-lq-thema="${t.id}" `+
    `style="background:linear-gradient(150deg,${t.a},${t.b})!important" `+
    `aria-label="Thema ${t.naam}">`+
    `<span class="lq-thema-naam">${t.naam}</span>`+
    `<span class="lq-mini"><i></i><i class="lq-mini-knop" `+
    `style="background:linear-gradient(90deg,${t.a},${t.b})"></i><i></i></span></button>`
   ).join("");
   qsa("[data-lq-thema]",doos).forEach(b=>b.onclick=()=>{
    thema=b.dataset.lqThema;
    const pref=leesPref();pref.thema=thema;
    try{localStorage.setItem("feesthal-voorkeuren",JSON.stringify(pref))}catch(e){}
    pasThemaToe();
   });
   // Oude accentkeuze (alleen knopkleur) weg: thema kleurt alles om
   const accenten=$("uxAccenten");
   if(accenten){
    accenten.style.display="none";
    const noot=accenten.previousElementSibling;
    if(noot)noot.textContent="Het thema kleurt de hele app om: achtergrond, kaarten, knoppen en accenten. Alleen op jouw telefoon.";
   }
  }
 }catch(e){}
 pasThemaToe();

 // ---------- De tafel in de lobby ----------
 const tafelKaart=el("div","card");tafelKaart.id="lqTafelKaart";
 tafelKaart.innerHTML=`<h2>🍻 Samen aan tafel</h2>
  <p class="hint" id="lqTafelHint">Iedereen die binnenkomt, schuift hier aan.</p>
  <div id="lqTafel"><div id="lqTafelBlad"></div>
   <div id="lqTafelMidden"><div class="lq-code" id="lqTafelCode">····</div>
   <div class="lq-sub" id="lqTafelSub">Aan tafel</div>
   <button type="button" id="lqTafelDeel">📱 Deel / QR</button></div></div>`;
 try{
  const home=$("panel-home");
  if(home)home.prepend(tafelKaart);
 }catch(e){}
 const deel=$("lqTafelDeel");
 if(deel)deel.onclick=()=>{
  const knop=$("esDeelKnop");
  if(knop)knop.click();
  else $("esInvite")?.classList?.add("es-open");
 };
 function stoelPositie(i,aantal){
  const hoek=(-90+(360/Math.max(aantal,1))*i)*Math.PI/180;
  return[50+43*Math.cos(hoek),50+40*Math.sin(hoek)];
 }
 function tekenTafel(d){
  const tafel=$("lqTafel");
  if(!tafel)return;
  qsa(".lq-stoel",tafel).forEach(n=>n.remove?.());
  const spelers=(d?.players||[]).slice(0,12);
  const stoelen=Math.min(12,Math.max(6,spelers.length+2));
  const code=(typeof room!=="undefined"&&room)||d?.code||"";
  const codeEl=$("lqTafelCode");
  if(codeEl)codeEl.textContent=code||"····";
  const sub=$("lqTafelSub");
  if(sub)sub.textContent=spelers.length===1
   ?"1 speler aan tafel · nodig vrienden uit"
   :spelers.length+" spelers aan tafel";
  for(let i=0;i<stoelen;i++){
   const[x,y]=stoelPositie(i,stoelen);
   const p=spelers[i];
   const stoel=el("div","lq-stoel");
   stoel.style.left=x+"%";stoel.style.top=y+"%";
   if(p){
    const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
     ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
    if(p.id===playerId)stoel.classList.add("lq-ik");
    if(!p.connected)stoel.classList.add("lq-offline");
    stoel.innerHTML=
     `<div class="lq-portret">${p.host?'<span class="lq-kroon">👑</span>':""}`+
     `${a&&typeof avatarSvg==="function"?avatarSvg(a):""}<span class="lq-dot"></span></div>`+
     `<div class="lq-naam">${escapeHtml(p.name||"Speler")}${p.id===playerId?" (jij)":""}</div>`+
     `<div class="lq-punten">${p.host?"Partyleader · ":""}${p.connected?"Aan tafel":"Even weg"} · ${p.score||0} pt</div>`;
   }else{
    stoel.classList.add("lq-vrij");
    stoel.innerHTML=`<div class="lq-portret">+</div><div class="lq-naam">Vrije stoel</div>`;
    stoel.setAttribute?.("aria-label","Vrije stoel, nodig een vriend uit");
   }
   tafel.appendChild(stoel);
  }
 }
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{tekenTafel(d);pasThemaToe()}catch(e){}
 };
 try{if(typeof state!=="undefined"&&state)tekenTafel(state)}catch(e){}
}
const LIQUID_JS="("+liquidClient.toString()+")();";
