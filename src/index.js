import QBANK from "./vragen.json" with { type: "json" };


const HTML = String.raw`<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#10121b"><title>Feesthal</title>
<style>
:root{color-scheme:dark;--bg:#10121b;--panel:#1b1f2c;--panel2:#252b3b;--gold:#edc477;--muted:#a9afbf;--line:#343b50;--green:#73d6a0;--red:#ff8f91}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -10%,#34344a 0,#171a27 42%,#0e1018 100%);color:#f8f6f0;font:15px system-ui,-apple-system,Segoe UI,sans-serif;min-height:100vh}button,input,select{font:inherit}button{border:0;border-radius:13px;padding:13px 16px;font-weight:750;cursor:pointer;background:linear-gradient(135deg,#f4d18c,#d8a84f);color:#241b0c;box-shadow:0 6px 18px #0003}button.secondary{background:#292f40;color:#f8f6f0;border:1px solid #414960;box-shadow:none}button.ghost{background:transparent;color:var(--muted);border:1px solid var(--line);box-shadow:none}button:disabled{opacity:.45;cursor:not-allowed}input,select{width:100%;padding:13px 14px;border:1px solid var(--line);border-radius:12px;background:#111521;color:white;outline:none}input:focus,select:focus{border-color:var(--gold)}label{display:block;color:var(--muted);font-size:12px;margin:12px 0 6px}main{max-width:900px;margin:auto;padding:20px 15px 48px}.hidden{display:none!important}.muted,.hint{color:var(--muted);font-size:13px}.brand{text-align:center;padding:22px 10px 18px}.brand-mark{display:inline-grid;place-items:center;width:58px;height:58px;border-radius:20px;background:linear-gradient(145deg,#f7d998,#b97d31);color:#21180c;font-size:26px;box-shadow:0 10px 35px #dcae5a44}.brand h1{font-size:clamp(34px,8vw,48px);letter-spacing:5px;margin:10px 0 0;color:#f1ce8b;text-shadow:0 4px 24px #dba84a44}.brand p{margin:4px 0;color:#b8bdca}.eyebrow{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--gold);font-weight:800}.card{background:linear-gradient(145deg,#202434f5,#191d29f5);border:1px solid #343b50;border-radius:20px;padding:19px;margin:13px 0;box-shadow:0 14px 36px #0003}.card h2{font-size:18px;margin:0 0 12px}.hero{padding:24px;text-align:center;background:radial-gradient(ellipse at 50% 0,#4a3a2a 0,#252536 54%,#1b1f2c 100%);overflow:hidden}.hero h2{font-size:25px;margin:8px 0}.hero p{color:#c3c6d0;max-width:450px;margin:8px auto 16px}.actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}.field-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.avatar-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px}.avatar-choice{padding:8px 5px;background:#171b27;border:1px solid #343b50;border-radius:16px;box-shadow:none;color:white}.avatar-choice.selected{border:2px solid var(--gold);background:#333042}.portrait{width:62px;height:62px;margin:auto;display:block}.avatar-choice span{display:block;font-size:11px;margin-top:4px;color:#d9dce5}.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px}.roomcode{font-size:32px;font-weight:900;letter-spacing:8px;color:var(--gold);text-align:center}.status{display:flex;align-items:center;justify-content:center;gap:7px;color:var(--muted);font-size:12px;margin-top:8px}.dot{width:8px;height:8px;border-radius:50%;background:#dfaa4f}.dot.ok{background:var(--green)}.players{display:grid;gap:8px}.player{display:flex;align-items:center;gap:10px;background:#141925;padding:10px 12px;border:1px solid #2b3245;border-radius:14px}.mini-portrait{width:42px;height:42px;flex:none}.player-name{font-weight:750}.player-meta{font-size:11px;color:var(--muted);margin-left:auto}.score{color:var(--gold);font-weight:850;margin-left:8px}.tabs{display:flex;gap:7px;overflow:auto;padding:4px 0 10px}.tab{white-space:nowrap;width:auto;margin:0;padding:10px 14px;background:#242a3a;color:#c5cada;box-shadow:none}.tab.active{background:#f0c77e;color:#261c0e}.panel{display:none}.panel.active{display:block}.game-tile{display:flex;gap:13px;align-items:center;padding:14px;border-radius:16px;background:#151a27;border:1px solid #333b50;margin:10px 0}.game-art{width:64px;height:64px;flex:none;border-radius:17px;display:grid;place-items:center;background:linear-gradient(145deg,#62513c,#292a3d);font-size:28px}.game-tile h3{margin:0 0 3px;font-size:16px}.game-tile p{margin:0;color:var(--muted);font-size:12px}.game-tile button{width:auto;margin-left:auto;white-space:nowrap}.setting-section{border:1px solid #353d51;border-radius:15px;padding:14px;margin:12px 0;background:#171c29}.setting-section h3{margin:0 0 5px;color:var(--gold);font-size:15px}.setting-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.note{font-size:12px;color:var(--muted);margin-top:8px}.chatlog{height:170px;overflow:auto;background:#111521;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}.msg{font-size:13px;overflow-wrap:anywhere}.msg b{color:var(--gold)}.chatrow{display:flex;gap:8px;margin-top:9px}.chatrow input{min-width:0}.chatrow button{width:78px;margin:0}.game-stage{text-align:center;padding:20px;background:radial-gradient(ellipse at 50% 0,#4b3b2b,#1a1e2b 68%);border:1px solid #65513a;border-radius:20px}.versus{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin:18px 0}.choice{padding:18px 10px;background:#151a27;border:1px solid #4a5269;border-radius:16px;box-shadow:none;color:white}.geo-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}.geo-choice{min-height:76px;font-weight:800;font-size:16px;line-height:1.25}.question-card{padding:18px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(135deg,rgba(212,175,55,.12),rgba(92,75,150,.13));margin-top:14px}.question-card h2{margin:8px 0 0}.choice strong{display:block;font-size:22px;color:var(--gold);margin-top:7px}.choice.picked{border:2px solid var(--gold);background:#353044}.choice.correct{background:linear-gradient(145deg,#174d38,#123728)!important;border:2px solid #65dfa0!important;color:#eafff2!important;box-shadow:0 0 22px #46d98a33}.choice.incorrect{background:linear-gradient(145deg,#542d35,#38202a)!important;border:2px solid #e77c83!important;color:#ffecee!important}.live-score{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid #8e7547;border-radius:999px;background:#302a20;color:#f4d18c;font-weight:850;margin:10px auto 16px}.live-score strong{font-size:20px;color:#fff2cf}.big-number{font-size:46px;font-weight:900;color:var(--gold)}.answer-list{display:grid;gap:7px}.team-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.team-box{background:#151a27;border:1px solid #343b50;border-radius:14px;padding:12px}.team-box h4{margin:0 0 8px;color:var(--gold)}.podium{display:flex;align-items:end;justify-content:center;gap:8px;margin:24px auto 4px;max-width:500px}.podium-col{flex:1;text-align:center}.podium-avatar{font-size:34px}.podium-step{display:grid;place-items:center;border-radius:12px 12px 0 0;background:linear-gradient(#e9c579,#9c6c32);color:#241a0c;font-weight:900;font-size:24px}.podium-col:nth-child(1) .podium-step{height:80px}.podium-col:nth-child(2) .podium-step{height:118px}.podium-col:nth-child(3) .podium-step{height:60px}.podium-name{font-size:12px;font-weight:750;margin:7px 0}.podium-points{font-size:11px;color:var(--gold)}.confetti{font-size:30px;letter-spacing:8px;animation:floaty 1.8s ease-in-out infinite alternate}@keyframes floaty{to{transform:translateY(-8px) rotate(3deg)}}.error{color:#ff9b9b;font-size:13px;margin-top:8px}.choice.incorrect,.choice[data-result="wrong"]{background:linear-gradient(145deg,#702b37,#3b1721)!important;border:3px solid #ff6f7d!important;color:#fff!important;box-shadow:0 0 0 3px #ff6f7d22,0 0 24px #ff536a66!important}.choice.correct,.choice[data-result="correct"]{background:linear-gradient(145deg,#176442,#103b2a)!important;border:3px solid #68f0a8!important;color:#fff!important;box-shadow:0 0 0 3px #68f0a822,0 0 24px #42e58b55!important}body[data-theme="neon"]{--gold:#70f0ff;--panel:#17162b;--panel2:#282044;background:radial-gradient(ellipse at 50% -10%,#40306d,#111020 60%,#080914)}body[data-theme="tropical"]{--gold:#ffd36e;--panel:#193b3c;--panel2:#225354;background:radial-gradient(ellipse at 50% -10%,#276a63,#132d35 60%,#0b1922)}body[data-theme="midnight"]{--gold:#c8b7ff;--panel:#202033;--panel2:#2b2944}body[data-effects="off"] *,body[data-effects="off"] *:before,body[data-effects="off"] *:after{animation:none!important;transition:none!important}@media(max-width:520px){main{padding:12px 11px 35px}.card{padding:15px}.avatar-grid{grid-template-columns:repeat(4,1fr)}.portrait{width:54px;height:54px}.field-grid,.setting-row{grid-template-columns:1fr}.actions{grid-template-columns:1fr}.game-tile{gap:9px}.game-art{width:52px;height:52px}.game-tile button{padding:10px}.roomcode{font-size:27px}.versus{gap:6px}.choice{padding:14px 6px}}
</style></head><body><main>
<header class="brand"><div class="brand-mark">FH</div><div class="eyebrow">De digitale spelshow</div><h1>FEESTHAL</h1><p>Maak herrie. Scoor punten. Word legendarisch.</p></header>
<section id="setup">
 <div class="card hero"><div class="eyebrow">Welkom in de Feesthal</div><h2>Vanavond wordt er gespeeld.</h2><p>Kies je karakter, maak een kamer aan of spring bij je vrienden naar binnen. De show begint zodra jullie er klaar voor zijn.</p><div class="actions"><button id="create">✦ Nieuwe spelavond</button><button class="secondary" id="showJoin">Ik heb een kamercode</button></div></div>
 <div class="card"><h2>Jouw karakter</h2><label for="name">Hoe noemen we jou?</label><input id="name" maxlength="18" placeholder="Spelersnaam" autocomplete="nickname"><p class="hint">Kies een karakter. De Feesthal geeft je automatisch een bijpassende kleur.</p><div class="avatar-grid" id="avatarGrid"></div><div id="error" class="error"></div></div>
 <div class="card hidden" id="joinBox"><h2>Aansluiten bij vrienden</h2><label for="roomcode">Kamercode</label><input id="roomcode" maxlength="4" placeholder="ABCD" autocapitalize="characters"><button id="join">Meedoen met de spelavond</button></div>
</section>
<section id="lobby" class="hidden">
 <div class="card hero"><div class="topbar"><span class="eyebrow">Live spelkamer</span><button class="ghost" id="leave" style="width:auto;margin:0">Verlaten</button></div><div id="roomInvite"><div class="roomcode" id="code"></div><p>Deel de code met je vrienden</p><button class="secondary" id="copy" style="max-width:240px">Kopieer uitnodigingscode</button></div><div class="status"><span class="dot" id="dot"></span><span id="connection">Verbinden…</span></div></div>
 <div class="tabs"><button class="tab active" data-tab="home">Spelhal</button><button class="tab" data-tab="games">Spellen</button><button class="tab hidden" id="adminTab" data-tab="admin">Partyleader</button></div>
 <section class="panel active" id="panel-home">
  <div class="card"><div class="topbar"><h2>De spelers</h2><span id="count" class="muted"></span></div><div id="players" class="players"></div><p class="note">Iedereen die binnenkomt, verschijnt hier live. Maximaal 6 spelers.</p></div>
  <div class="card"><div class="topbar"><h2>Klassement</h2><span class="eyebrow">Individueel</span></div><div id="scores" class="players"></div></div>
  <div class="card"><h2>De groepschat</h2><div id="chatlog" class="chatlog"></div><form id="chatform" class="chatrow"><input id="chatinput" maxlength="240" placeholder="Stuur iets naar de groep…"><button type="submit">Stuur</button></form></div>
 </section>
 <section class="panel" id="panel-games"><div class="card"><div class="eyebrow">Kies jullie uitdaging</div><h2>De spellenbibliotheek</h2><p class="hint">De partyleader start een spel. De spelregels en instellingen worden per spel apart bewaard.</p><div class="game-tile"><div class="game-art">↕</div><div><h3>Hoger of Lager</h3><p>Welke van de twee heeft het hoogste getal? Iedereen speelt tegelijk.</p><span class="eyebrow">Speelbaar · eerste spel</span></div><button id="startHigher" class="hidden">Start</button></div><div class="game-tile"><div class="game-art">🌍</div><div><h3>Wereldraadsel</h3><p>Los wereldberoemde plekken op met drie steeds duidelijkere aanwijzingen. Denk snel en scoor slim.</p><span class="eyebrow">Speelbaar · drie hints en vier antwoorden</span></div><button id="startGeo" class="hidden">Start</button></div><div class="game-tile"><div class="game-art">✎</div><div><h3>Teken &amp; Raad</h3><p>Eén speler tekent in realtime, de rest raadt het woord.</p><span class="eyebrow">Speelbaar · live tekentafel</span></div><button id="startDraw" class="hidden">Start</button></div><div class="game-tile"><div class="game-art">🎯</div><div><h3>Schat het!</h3><p>Iedereen schat tegelijk. Hoe dichter je bij het juiste getal zit, hoe meer punten je verdient.</p><span class="eyebrow">Speelbaar · 8 schattingsrondes</span></div><button id="startEstimate" class="hidden">Start</button></div><div id="gameNotice" class="note"></div><div id="roomCodeFooter" class="setting-section hidden"><div class="eyebrow">Jullie spelkamer</div><div class="roomcode" id="codeFooter"></div><button class="secondary" id="copyFooter">Kopieer kamercode</button></div></div></section>
 <section class="panel" id="panel-admin">
  <div class="card"><div class="eyebrow">Alleen zichtbaar voor de host</div><h2>Partyleader-centrum</h2><p class="hint">Instellingen zijn bewust opgesplitst: algemene wedstrijdregels staan los van de instellingen per spel.</p>
   <div class="setting-section"><h3>⚙ Algemene spelinstellingen</h3><p class="note">Gelden voor de volledige spelavond, ongeacht welk spel je start.</p><label for="goal">Einddoel per speler (punten)</label><input id="goal" type="number" min="100" max="100000" step="100" value="5000"><label for="finishRule">Wanneer eindigt de wedstrijd?</label><select id="finishRule"><option value="round">Na de lopende spelronde</option><option value="game">Na het lopende spel</option></select><button id="saveGlobal">Algemene instellingen opslaan</button></div>
   <div class="setting-section"><h3>🎮 Instellingen per spel</h3><p class="note">Selecteer een spel. Tijd en spelvorm worden afzonderlijk opgeslagen.</p><label for="adminGame">Spel</label><select id="adminGame"><option value="higher">Hoger of Lager</option><option value="geo">Wereldraadsel</option><option value="draw">Teken &amp; Raad</option><option value="estimate">Schat het!</option></select><div class="setting-row"><div><label for="gameTimer">Speeltijd (seconden)</label><input id="gameTimer" type="number" min="10" max="600" step="5" value="40"></div><div><label for="gameRounds">Aantal rondes</label><input id="gameRounds" type="number" min="1" max="20" step="1" value="5"></div><div><label for="gameMode">Spelvorm</label><select id="gameMode"><option value="individual">Individueel</option><option value="teams">Teams</option></select></div></div><label for="teamControl">Teams indelen</label><select id="teamControl"><option value="host">Partyleader deelt teams in</option></select><div id="teamAssign" class="hidden"><p class="note">Wijs iedere speler toe aan een team voor dit spel. Geen teamscore: punten worden individueel toegekend.</p><div id="teamGrid" class="team-grid"></div><button id="saveTeams" class="secondary">Teamindeling opslaan</button></div><button id="saveGame">Instellingen voor dit spel opslaan</button></div>
   <div class="setting-section"><h3>✨ Sfeer &amp; presentatie</h3><p class="note">Deze keuzes gelden voor iedereen in de kamer.</p><label for="celebrations">Feestelijke effecten</label><select id="celebrations"><option value="on">Animaties aan</option><option value="off">Rustige weergave</option></select><button id="saveLook">Sfeerinstellingen opslaan</button></div><div class="setting-section"><h3>🏆 Klassement beheren</h3><p class="note">Reset wist alle individuele punten van deze kamer.</p><button class="secondary" id="resetScores">Alle spelerspunten resetten</button></div><div id="adminnote" class="note"></div>
  </div>
 </section>
 <section id="gameView" class="hidden"><div class="card"><div class="topbar"><button class="ghost" id="backLobby" style="width:auto;margin:0">← Spelhal</button><span class="eyebrow">Live spel</span></div><div id="gameContent"></div></div></section>
</section>
</main>
<script>
const $=id=>document.getElementById(id);function pointUnit(){return state?.settings?.global?.pointUnit||"punten"}function applyLook(g){const x=g||{};document.body.dataset.theme=["royal","neon","tropical","midnight"].includes(x.visualTheme)?x.visualTheme:"royal";document.body.dataset.effects=x.celebrations==="off"?"off":"on"}
const AVATARS=[
 {id:"captain",name:"Kapitein",color:"#e8ad55",skin:"#d99a70",hair:"#4a3027",shirt:"#2c7186",hat:"#dca64f"},
 {id:"scientist",name:"Professor",color:"#70b7d8",skin:"#edc09a",hair:"#eee2c9",shirt:"#526d9a",hat:"#d8e2eb"},
 {id:"queen",name:"Koningin",color:"#d68ab4",skin:"#e5b18d",hair:"#4c243b",shirt:"#8b4773",hat:"#e4bb6a"},
 {id:"ranger",name:"Avonturier",color:"#8cbd82",skin:"#b97850",hair:"#2b211b",shirt:"#54764d",hat:"#c68a49"},
 {id:"robot",name:"Robot",color:"#8da6e8",skin:"#9eb5c9",hair:"#4c5b75",shirt:"#566b91",hat:"#b8d5e5"},
 {id:"artist",name:"Kunstenaar",color:"#d99b69",skin:"#e8b99a",hair:"#8b4e35",shirt:"#b96a48",hat:"#e6c46e"},
 {id:"viking",name:"Viking",color:"#bd9bdf",skin:"#e6c1a0",hair:"#b77a38",shirt:"#73568d",hat:"#a8b5c6"},
 {id:"detective",name:"Detective",color:"#a3a8b7",skin:"#c88f70",hair:"#302b35",shirt:"#454a58",hat:"#d2b579"},
 {id:"pirate",name:"Piraat",color:"#d77d62",skin:"#c98e6b",hair:"#342326",shirt:"#6c3340",hat:"#242331"},
 {id:"astronaut",name:"Astronaut",color:"#8bc9e8",skin:"#d9ad91",hair:"#473c35",shirt:"#d8e0e8",hat:"#9fc5df"},
 {id:"wizard",name:"Tovenaar",color:"#a98be8",skin:"#e4b997",hair:"#ded7e8",shirt:"#57417e",hat:"#8065bd"},
 {id:"ninja",name:"Ninja",color:"#dc6f78",skin:"#b97f65",hair:"#201d2b",shirt:"#292b3d",hat:"#d35b69"},
 {id:"chef",name:"Chef",color:"#e5c6a0",skin:"#e8b99a",hair:"#4a3027",shirt:"#f0eee7",hat:"#fff7e8"},
 {id:"rockstar",name:"Rockster",color:"#e18bc0",skin:"#d69a7c",hair:"#38223e",shirt:"#3c304d",hat:"#d9b7d0"},
 {id:"pilot",name:"Piloot",color:"#78a9d8",skin:"#d5a17e",hair:"#4a3027",shirt:"#34516f",hat:"#d3b16d"},
 {id:"dragon",name:"Drakentemmer",color:"#85bd78",skin:"#c98e6b",hair:"#422a20",shirt:"#47704a",hat:"#8fbd6d"},
 {id:"alien",name:"Ruimtewezen",color:"#78d6c3",skin:"#86c9a8",hair:"#355b63",shirt:"#356b70",hat:"#8de7d1"},
 {id:"royal",name:"Prins",color:"#e7c56e",skin:"#e4b18e",hair:"#69422c",shirt:"#354b7a",hat:"#f1d27b"},
 {id:"racer",name:"Coureur",color:"#e17d54",skin:"#c88f70",hair:"#2b211b",shirt:"#9a3c36",hat:"#e4e6ed"},
 {id:"mermaid",name:"Zeemeermin",color:"#68c9c5",skin:"#e2b69a",hair:"#245d65",shirt:"#347f83",hat:"#9ce4d8"}
];
function avatarSvg(a){return '<svg class="portrait" viewBox="0 0 80 80" role="img" aria-label="'+a.name+'"><defs><linearGradient id="bg'+a.id+'" x2="1" y2="1"><stop stop-color="'+a.color+'"/><stop offset="1" stop-color="#292d40"/></linearGradient></defs><circle cx="40" cy="40" r="38" fill="url(#bg'+a.id+')"/><path d="M12 76Q15 54 40 54Q65 54 68 76" fill="'+a.shirt+'"/><path d="M24 33Q21 13 40 13Q60 13 57 37L53 52Q48 62 40 62Q29 61 25 49Z" fill="'+a.skin+'"/><path d="M23 35Q18 12 40 10Q62 10 58 37L53 28Q45 33 32 26L26 42Z" fill="'+a.hair+'"/><path d="M30 39h4M46 39h4" stroke="#382a2a" stroke-width="2.8" stroke-linecap="round"/><path d="M35 49Q40 53 45 49" fill="none" stroke="#8d4e4b" stroke-width="2" stroke-linecap="round"/>'+(a.id==="captain"?'<path d="M21 27L24 15L33 21L40 9L47 21L57 15L59 29Z" fill="'+a.hat+'" stroke="#8b642e" stroke-width="2"/>':a.id==="scientist"?'<path d="M20 24Q22 5 40 5Q58 5 60 24Z" fill="'+a.hat+'"/><path d="M23 25H57" stroke="#9eacbd" stroke-width="4"/>':a.id==="queen"?'<path d="M24 24L27 9L38 19L48 7L56 25Z" fill="'+a.hat+'" stroke="#8c693c" stroke-width="2"/>':a.id==="ranger"?'<path d="M16 28Q40 3 64 28L58 31H22Z" fill="'+a.hat+'"/><path d="M26 26H54" stroke="#76502e" stroke-width="3"/>':a.id==="robot"?'<rect x="22" y="12" width="36" height="42" rx="9" fill="#9eb5c9" stroke="#52647f" stroke-width="3"/><circle cx="33" cy="34" r="3" fill="#27344c"/><circle cx="47" cy="34" r="3" fill="#27344c"/>':a.id==="artist"?'<path d="M20 26Q22 8 42 9Q59 11 61 27L52 22L29 23Z" fill="'+a.hat+'"/>':a.id==="viking"?'<path d="M21 29L15 10L29 19L40 7L51 19L65 10L59 30Z" fill="'+a.hat+'" stroke="#64758c" stroke-width="2"/>':'<path d="M18 29Q20 9 40 9Q60 9 62 29L56 24H24Z" fill="'+a.hat+'"/><path d="M17 29H63" stroke="#786849" stroke-width="4"/>')+'</svg>'}
const avatarSvgBase=avatarSvg;
avatarSvg=function(a){
 const details={
  pirate:'<path d="M17 28Q40 4 63 28L57 34H23Z" fill="#262333" stroke="#e4bd70" stroke-width="2"/><circle cx="40" cy="24" r="4" fill="#f3d37e"/>',
  astronaut:'<circle cx="40" cy="35" r="27" fill="none" stroke="#e9f2fb" stroke-width="5"/><path d="M18 34Q40 14 62 34Q40 55 18 34Z" fill="#69a9c8" opacity=".65"/>',
  wizard:'<path d="M19 28L40 0L62 28Z" fill="#6e52a4" stroke="#d7c0ff" stroke-width="2"/><circle cx="40" cy="15" r="4" fill="#ffe58a"/>',
  ninja:'<path d="M21 33Q40 24 59 33V43Q40 51 21 43Z" fill="#282535"/><path d="M30 38H50" stroke="#f4d7d0" stroke-width="3"/>',
  chef:'<path d="M23 23Q17 5 31 8Q39 -2 48 8Q65 5 57 24Z" fill="#fffaf0" stroke="#d7dce5" stroke-width="2"/>',
  rockstar:'<path d="M24 24L28 10L39 19L50 8L57 25Z" fill="#35253d" stroke="#f0c4e3" stroke-width="2"/>',
  pilot:'<path d="M19 26Q40 8 61 26L56 31H24Z" fill="#344c69" stroke="#e2c47c" stroke-width="2"/><path d="M25 29H55" stroke="#e2c47c" stroke-width="3"/>',
  dragon:'<path d="M22 25L14 10L31 19L40 4L49 19L66 10L58 29Z" fill="#6d9d55" stroke="#d5ed9c" stroke-width="2"/>',
  alien:'<ellipse cx="40" cy="35" rx="18" ry="23" fill="#8bd9c4" opacity=".7"/><ellipse cx="32" cy="37" rx="4" ry="6" fill="#183d4a"/><ellipse cx="48" cy="37" rx="4" ry="6" fill="#183d4a"/>',
  royal:'<path d="M21 27L24 9L34 20L40 5L47 20L57 9L60 28Z" fill="#f2d276" stroke="#a57a34" stroke-width="2"/>',
  racer:'<path d="M20 25Q40 9 60 25L56 31H24Z" fill="#f0f1f5" stroke="#d25b48" stroke-width="3"/><path d="M40 14V27" stroke="#d25b48" stroke-width="4"/>'
 };
 return avatarSvgBase(a).replace("</svg>",(details[a.id]||"")+"</svg>");
};

let selectedAvatar="captain";const playerId=localStorage.getItem("feesthal-player-id")||crypto.randomUUID();localStorage.setItem("feesthal-player-id",playerId);let profile=null,room="",socket=null,retryTimer=null,leaving=false,state=null,currentGameSettings={},localTimer=null,answerLocked=false;
$("avatarGrid").innerHTML=AVATARS.map(a=>'<button class="avatar-choice '+(a.id===selectedAvatar?'selected':'')+'" data-avatar="'+a.id+'">'+avatarSvg(a)+'<span>'+a.name+'</span></button>').join("");
$("avatarGrid").addEventListener("click",e=>{const b=e.target.closest("[data-avatar]");if(!b)return;selectedAvatar=b.dataset.avatar;document.querySelectorAll(".avatar-choice").forEach(x=>x.classList.toggle("selected",x.dataset.avatar===selectedAvatar))});
function profileData(){const name=$("name").value.trim();if(!name){$("error").textContent="Vul eerst je spelersnaam in.";return null}const a=AVATARS.find(x=>x.id===selectedAvatar);return{id:playerId,name,avatar:selectedAvatar,color:a.color}}
function api(path,data){return fetch(path,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(data)}).then(async r=>{const d=await r.json().catch(()=>({error:"Ongeldig antwoord"}));if(!r.ok)throw Error(d.error||"Er ging iets mis");return d})}
async function createRoom(){profile=profileData();if(!profile)return;try{$("create").disabled=true;const d=await api("/api/rooms",{hostId:playerId});room=d.code;enterLobby()}catch(e){$("error").textContent=e.message}finally{$("create").disabled=false}}
async function joinRoom(){profile=profileData();if(!profile)return;const code=$("roomcode").value.trim().toUpperCase();if(!/^[A-HJ-NP-Z]{4}$/.test(code)){$("error").textContent="Vul een geldige code van vier letters in.";return}try{$("join").disabled=true;await api("/api/join",{code,id:playerId});room=code;enterLobby()}catch(e){$("error").textContent=e.message}finally{$("join").disabled=false}}
function enterLobby(){$("setup").classList.add("hidden");$("lobby").classList.remove("hidden");$("code").textContent=room;leaving=false;connect()}
function connect(){clearTimeout(retryTimer);const u=new URL("/api/ws/"+room,location.href);u.protocol="wss:";for(const [k,v] of Object.entries(profile))u.searchParams.set(k,v);socket=new WebSocket(u);socket.onopen=()=>{$("dot").classList.add("ok");$("connection").textContent="Verbonden · spelmotor v2"};socket.onmessage=e=>{let d;try{d=JSON.parse(e.data)}catch{return}try{if(d.type==="state")renderState(d);if(d.type==="drawStroke"&&d.stroke?.playerId!==playerId)paintDrawStroke(d.stroke);if(d.type==="drawClear")clearDrawCanvas();if(d.type==="chat")addMessage(d.message);if(d.type==="game")renderGame(d.game);if(d.type==="notice")$("adminnote").textContent=d.text;if(d.type==="ack"&&d.action==="answer"){$("answerStatus")?.replaceChildren(document.createTextNode("✓ "+d.message+" Wachten op de anderen."))}if(d.type==="ack"&&d.action==="drawGuess"&&$("drawStatus"))$("drawStatus").textContent=d.message;if(d.type==="error"){if($("answerStatus"))$("answerStatus").replaceChildren(document.createTextNode(d.message));if($("gameNotice"))$("gameNotice").textContent=d.message}}catch(error){console.error("Feesthal-schermfout",error);try{window.__fhLaatsteRenderfout=String(error?.stack||error?.message||error)}catch(e){}try{if($("gameNotice"))$("gameNotice").textContent="Even een hapering in het scherm; je spel loopt door."}catch(e){}try{window.__fhToast?.("Even hapering","Het scherm herstelt zichzelf; je spel loopt door.",{duur:3500})}catch(e){}}};socket.onclose=()=>{if(!leaving){$("dot").classList.remove("ok");$("connection").textContent="Verbinding herstellen…";retryTimer=setTimeout(connect,1800)}}}
function send(type,data={}){if(socket&&socket.readyState===1){socket.send(JSON.stringify({type,...data}));return true}return false}
function renderState(d){state=d;applyLook(d.settings?.global||{});const ps=d.players||[];const hasStarted=!!(d.gameStarted||d.game);$("roomInvite")?.classList.toggle("hidden",hasStarted);$("roomCodeFooter")?.classList.toggle("hidden",!hasStarted);$("codeFooter")&&($("codeFooter").textContent=room);$("count").textContent=ps.length+"/6";$("players").innerHTML=ps.map(p=>'<div class="player'+(p.connected?"":" player-offline")+'">'+avatarSvg(AVATARS.find(a=>a.id===p.avatar)||AVATARS[0]).replace('class="portrait"','class="mini-portrait"')+'<span class="player-name" style="color:'+p.color+'">'+escapeHtml(p.name)+'</span><span class="player-meta">'+(p.host?"PARTYLEADER":"")+(p.connected?(p.host?"":"ONLINE"):" 💤 EVEN WEG")+'</span><span class="score">'+(p.score||0)+' '+escapeHtml(pointUnit())+'</span></div>').join("");const sorted=[...ps].sort((a,b)=>(b.score||0)-(a.score||0));$("scores").innerHTML=sorted.map((p,i)=>'<div class="player'+(p.connected?"":" player-offline")+'"><b>'+(["🥇","🥈","🥉"][i]||"🏅")+'</b>'+avatarSvg(AVATARS.find(a=>a.id===p.avatar)||AVATARS[0]).replace('class="portrait"','class="mini-portrait"')+'<span class="player-name">'+escapeHtml(p.name)+'</span>'+(p.connected?"":'<span class="ra-weg">💤 even weg</span>')+'<span class="score">'+(p.score||0)+' '+escapeHtml(pointUnit())+'</span></div>').join("")||'<p class="hint">Nog geen spelers.</p>';const me=ps.find(p=>p.id===playerId);const host=!!(me&&me.host);$("adminTab")?.classList.toggle("hidden",!host);$("startHigher")?.classList.toggle("hidden",!host);if(host&&!$("panel-admin").classList.contains("active"))loadAdmin(d.settings||{});$("startGeo")?.classList.toggle("hidden",!host);$("startDraw")?.classList.toggle("hidden",!host);$("startEstimate")?.classList.toggle("hidden",!host);if(d.game)renderGame(d.game);else if(!$("gameView").classList.contains("hidden"))restoreLobby()}
function loadAdmin(settings){const g=settings.global||{goal:5000,finishRule:"round"},games=settings.games||{};$("goal").value=g.goal;$("finishRule").value=g.finishRule||"round";$("celebrations").value=g.celebrations||"on";applyLook(g);loadGameSettings()}
function loadGameSettings(){const id=$("adminGame").value;const cfg=(state?.settings?.games||{})[id]||{timer:40,mode:"individual",teams:{}};$("gameTimer").value=cfg.timer;$("gameRounds").value=cfg.rounds||5;$("gameMode").value=cfg.mode;$("teamAssign").classList.toggle("hidden",cfg.mode!=="teams");renderTeamAssign(cfg.teams||{})}
function renderTeamAssign(teams){const ps=state?.players||[];$("teamGrid").innerHTML=ps.map(p=>'<div class="team-box"><label>'+escapeHtml(p.name)+'</label><select data-team-player="'+p.id+'"><option value="A" '+(teams[p.id]==="A"?"selected":"")+'>Team A</option><option value="B" '+(teams[p.id]==="B"?"selected":"")+'>Team B</option></select></div>').join("")}
function saveGameSettings(){const id=$("adminGame").value;send("gameSettings",{gameId:id,config:{timer:clamp($("gameTimer").value,10,600,40),rounds:clamp($("gameRounds").value,1,20,5),mode:$("gameMode").value,teams:collectTeams()}});$("adminnote").textContent="Instellingen voor dit spel opgeslagen."}
function collectTeams(){const t={};document.querySelectorAll("[data-team-player]").forEach(x=>t[x.dataset.teamPlayer]=x.value);return t}
function renderGame(g){if(!g)return;$("roomInvite")?.classList.add("hidden");$("roomCodeFooter")?.classList.remove("hidden");$("codeFooter").textContent=room;$("gameView").classList.remove("hidden");$("panel-home").classList.add("hidden");$("panel-games").classList.add("hidden");$("panel-admin").classList.add("hidden");document.querySelector(".tabs").classList.add("hidden");if(g.id==="podium"){const r=g.ranking||[];const order=r.length<=2?r:[r[1],r[0],r[2]].filter(Boolean);$("gameContent").innerHTML='<div class="game-stage"><div class="confetti">✦ ✧ ✦ ✧ ✦</div><div class="eyebrow">De Feesthal-kampioen</div><h2 style="font-size:30px;color:var(--gold)">Wat een finale!</h2><p>Dit is het klassement van deze spelavond.</p><div class="podium">'+order.map((p,i)=>{const rank=r.indexOf(p)+1;return '<div class="podium-col'+(p.connected===false?" player-offline":"")+'">'+avatarSvg(AVATARS.find(a=>a.id===p.avatar)||AVATARS[0])+'<div class="podium-name">'+escapeHtml(p.name)+(p.connected===false?'<div class="ra-weg">💤 even weg</div>':"")+'</div><div class="podium-points">'+(p.score||0)+' '+escapeHtml(pointUnit())+'</div><div class="podium-step">'+rank+'</div></div>'}).join("")+'</div><button id="continueGame" class="'+(state?.players?.find(p=>p.id===playerId)?.host?"":"hidden")+'">Verder spelen</button></div>';$("continueGame")?.addEventListener("click",()=>send("continue"));return}if(g.id==="geo"){renderGeoGame(g);return}if(g.id==="draw"){renderDrawGame(g);return}if(g.id==="estimate"){renderEstimateGame(g);return}if(g.id==="higher"){const rawQuestion=g.question||{};const fallbackQuestion={a:{label:"Aantal provincies in Nederland",value:12},b:{label:"Aantal dagen in een week",value:7},correct:"A",explain:"Nederland heeft 12 provincies en een week heeft 7 dagen."};const source=rawQuestion&&typeof rawQuestion==="object"?rawQuestion:fallbackQuestion;const q={a:source.a&&typeof source.a==="object"?{label:String(source.a.label??fallbackQuestion.a.label),value:source.a.value??fallbackQuestion.a.value}:fallbackQuestion.a,b:source.b&&typeof source.b==="object"?{label:String(source.b.label??fallbackQuestion.b.label),value:source.b.value??fallbackQuestion.b.value}:fallbackQuestion.b,correct:source.correct==="B"?"B":"A",explain:String(source.explain??fallbackQuestion.explain)};const correctOption=q[q.correct]||q.a;const me=state?.players?.find(p=>p.id===playerId);const answer=g.answers?.[playerId];clearInterval(localTimer);if(g.phase==="briefing"){const readyCount=Object.keys(g.ready||{}).length;const total=(state?.players||[]).filter(p=>p.connected).length;const iAmReady=!!g.ready?.[playerId];const myScore=me?.score||0;const roleLine=me?.host?'<p class="eyebrow">Partyleader · je speelt gewoon mee</p>':'<p class="eyebrow">Speler</p>';$("gameContent").innerHTML='<div class="game-stage" style="max-width:560px;margin:18px auto;text-align:center;padding:clamp(22px,5vw,38px);border:1px solid rgba(237,196,119,.22);border-radius:24px;background:linear-gradient(145deg,rgba(237,196,119,.10),rgba(255,255,255,.025))"><div style="font-size:30px;margin-bottom:12px;color:var(--gold)">✦</div><div class="eyebrow">Klaar voor de start?</div><h2 style="margin:8px 0 12px">Hoger of Lager</h2><p style="font-size:16px;line-height:1.6;color:#e5e2dc">Kies straks wat het hoogste aantal heeft. Goed gekozen? Dan verdien je <strong style="color:var(--gold)">100 punten</strong>.</p>'+roleLine+'<div class="live-score">Jouw score <strong>'+myScore+'</strong> punten</div><div style="height:1px;background:var(--line);margin:22px 0"></div><p class="hint" id="readyStatus">Gereed: '+readyCount+' / '+total+' spelers</p><button type="button" id="readyGame" style="width:100%;max-width:300px;margin:10px auto 0" '+(iAmReady?'disabled':'')+'>'+(iAmReady?'✓ Je bent klaar':'Ik ben klaar')+'</button><p class="note" style="margin-top:14px">We starten zodra iedereen klaar is.</p></div>';const readyButton=$("readyGame");readyButton?.addEventListener("click",()=>{if(iAmReady)return;if(send("ready")){readyButton.disabled=true;readyButton.textContent="✓ Klaar — wachten op anderen";$("readyStatus").textContent="Jij bent klaar. Nog even wachten op de rest…"}else{$("readyStatus").textContent="Geen verbinding. Probeer het zo nog eens."}});return}$("gameContent").innerHTML='<div class="eyebrow">Hoger of Lager · Ronde '+(g.round+1)+'</div>'+(me?.host?'<p class="eyebrow">Partyleader · je speelt gewoon mee</p>':'<p class="eyebrow">Speler</p>')+'<div class="live-score">Jouw score <strong>'+(me?.score||0)+'</strong> '+escapeHtml(pointUnit())+'</div><h2>Welke heeft het hoogste aantal?</h2><p class="hint">Kies A of B. Iedereen speelt tegelijk. Goed antwoord: 100 punten.</p><div class="versus"><button class="choice '+(answer==="A"?"picked ":"")+(g.revealed&&q.correct==="A"?"correct":"")+(g.revealed&&answer==="A"&&q.correct!=="A"?"incorrect":"")+'" data-result="'+(g.revealed?(q.correct==="A"?"correct":answer==="A"?"wrong":"neutral"):"pending")+'" data-answer="A" '+(g.revealed||answer?'disabled':'')+'>'+escapeHtml(q.a.label)+'</button><div class="eyebrow">OF</div><button class="choice '+(answer==="B"?"picked ":"")+(g.revealed&&q.correct==="B"?"correct":"")+(g.revealed&&answer==="B"&&q.correct!=="B"?"incorrect":"")+'" data-result="'+(g.revealed?(q.correct==="B"?"correct":answer==="B"?"wrong":"neutral"):"pending")+'" data-answer="B" '+(g.revealed||answer?'disabled':'')+'>'+escapeHtml(q.b.label)+'</button></div>'+(g.revealed?'<div class="game-stage"><div class="eyebrow">Het juiste antwoord</div><div class="big-number">'+correctOption.value+'</div><h2>'+escapeHtml(correctOption.label)+'</h2><p>'+escapeHtml(q.explain)+'</p><p class="eyebrow">Ronde afgerond · punten bijgewerkt</p>'+(me?.host?'<p class="hint">Klaar voor de volgende vraag? Jij bepaalt wanneer we doorgaan.</p>':'<p class="hint">Wachten op de partyleader om verder te gaan.</p>')+'</div>':('<p class="hint">'+Object.keys(g.answers||{}).length+' van '+(g.participants||(state?.players||[]).filter(p=>p.connected).map(p=>p.id)).length+' spelers hebben geantwoord.</p><p id="answerStatus" class="hint">'+(answer?'✓ Jouw antwoord is binnen. Wachten op de anderen.':'Kies je antwoord.')+'</p><p id="gameClock" class="eyebrow"></p>'))+'<div class="actions"><button id="nextRound" class="'+(me?.host?"":"hidden")+'">'+(g.revealed?"Volgende vraag":"Wachten op antwoorden")+'</button><button class="secondary '+(me?.host?"":"hidden")+'" id="endGame">Spel beëindigen</button></div>';}else return;document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>send("answer",{choice:b.dataset.answer}));$("nextRound")?.addEventListener("click",()=>send(g.revealed?"nextQuestion":"reveal"));$("endGame")?.addEventListener("click",()=>send("endGame"));if(!g.revealed){const tick=()=>{const left=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));const clock=$("gameClock");if(clock)clock.textContent="Nog "+left+" seconden";};tick();localTimer=setInterval(tick,1000)}}
function renderGeoGame(g){
 const me=state?.players?.find(p=>p.id===playerId),host=!!me?.host,attempts=g.guesses?.[playerId]||{},result=g.results?.[playerId];
 clearInterval(localTimer);
 const stage=Math.max(0,Math.min(2,g.clueStage||0)),attempt=attempts[stage],solved=!!result?.correct||Object.values(attempts).some(x=>x?.correct);
 const clue=escapeHtml(g.question?.clues?.[stage]||"De volgende aanwijzing wordt bijna vrijgegeven…");
 const labels=["Eerste aanwijzing","Tweede aanwijzing","Laatste aanwijzing"];
 const options=(g.question?.options||[]).map((v,i)=>'<button class="choice geo-choice" data-geo-index="'+i+'" '+(attempt||solved||g.revealed?'disabled':'')+'>'+escapeHtml(v)+'</button>').join("");
 const target=g.location;
 $("gameContent").innerHTML='<div class="eyebrow">Wereldraadsel · Ronde '+(g.round+1)+' / '+(g.total||8)+'</div><div class="live-score">Jouw score <strong>'+(me?.score||0)+'</strong> '+escapeHtml(pointUnit())+'</div><div class="game-stage"><div class="eyebrow">🧩 Los het wereldmysterie op</div><h2>'+labels[stage]+'</h2><p class="hint">Drie aanwijzingen. Vier mogelijke antwoorden. Hoe eerder je het goed hebt, hoe meer punten!</p><div class="question-card"><div class="eyebrow">Aanwijzing '+(stage+1)+' van 3</div><h2 id="geoClue">'+clue+'</h2></div></div><div class="geo-choices" id="geoChoices">'+(g.revealed?'':options)+'</div><div id="geoStatus" class="hint">'+(g.revealed?(result?.correct?'Goed geraden bij aanwijzing '+result.stage+'.':'Deze locatie bleef een mysterie.'):(solved?'✓ Jij hebt de locatie gevonden! Wachten op de onthulling.':attempt?'Niet helemaal. Wacht op de volgende aanwijzing voor een nieuwe kans.':'Kies het juiste antwoord. Je hebt één poging per aanwijzing.'))+'</div><p id="geoClock" class="eyebrow"></p><div class="actions"><button id="geoRevealHost" class="secondary '+(host&&!g.revealed?'':'hidden')+'">Onthul het antwoord</button></div>'+(g.revealed?'<div class="game-stage" style="margin-top:14px"><div class="eyebrow">Mysterie opgelost</div><h2>'+escapeHtml(target?.name||"Locatie")+'</h2><p>'+escapeHtml(target?.country||"")+' · '+geoContinent(target?.country||"")+'</p><p class="hint">'+escapeHtml(target?.clue||"")+'</p><p class="big-number">'+(result?.points??0)+'</p><p class="hint">Jouw verdiende punten</p><p><a href="https://www.openstreetmap.org/?mlat='+target?.lat+'&mlon='+target?.lon+'#map=8/'+target?.lat+'/'+target?.lon+'" target="_blank" rel="noopener">Bekijk de locatie op de wereldkaart ↗</a></p><div id="geoRoundResults" class="players"></div><button id="nextGeo" class="'+(host?'':'hidden')+'">Volgende mysterie</button></div>':'');
 $("geoChoices")?.querySelectorAll("[data-geo-index]").forEach(btn=>btn.addEventListener("click",()=>{const answer=g.question.options[Number(btn.dataset.geoIndex)];if(send("geoAnswer",{answer})){document.querySelectorAll(".geo-choice").forEach(x=>x.disabled=true);$("geoStatus").textContent="Antwoord ingestuurd…"}else $("geoStatus").textContent="Geen verbinding. Probeer opnieuw."}));
 $("geoRevealHost")?.addEventListener("click",()=>send("geoReveal"));
 $("nextGeo")?.addEventListener("click",()=>send("nextGeo"));
 if(g.revealed){const rows=Object.entries(g.results||{}).sort((a,b)=>b[1].points-a[1].points).map(([id,r])=>{const p=state?.players?.find(x=>x.id===id);return '<div class="player"><span class="player-name">'+escapeHtml(p?.name||"Speler")+'</span><span class="player-meta">'+(r.correct?'Goed bij aanwijzing '+r.stage:'Niet geraden')+(r.teamAverage?' · teamgemiddelde':'')+'</span><span class="score">'+r.points+' '+escapeHtml(pointUnit())+'</span></div>'}).join("");$("geoRoundResults").innerHTML=rows||'<p class="hint">Geen antwoorden ontvangen.</p>'}
 if(!g.revealed){const tick=()=>{const left=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));if($("geoClock"))$("geoClock").textContent="Nog "+left+" seconden";};tick();localTimer=setInterval(tick,1000)}
}
function renderEstimateGame(g){
 const me=state?.players?.find(p=>p.id===playerId),host=!!me?.host,ownGuess=g.guesses?.[playerId],result=g.results?.[playerId];
 clearInterval(localTimer);
 $("gameContent").innerHTML='<div class="eyebrow">Schat het! · Ronde '+(g.round+1)+' / '+(g.total||8)+'</div><div class="live-score">Jouw score <strong>'+(me?.score||0)+'</strong> '+escapeHtml(pointUnit())+'</div><div class="game-stage"><div class="eyebrow">🎯 Iedereen speelt tegelijk</div><h2>'+escapeHtml(g.question.prompt)+'</h2><p class="hint">Geef je beste schatting. Hoe dichter je zit, hoe meer punten je verdient.</p>'+(g.revealed?'<p class="big-number">'+Number(g.answer).toLocaleString("nl-NL")+' '+escapeHtml(g.question.unit)+'</p><p class="hint">'+escapeHtml(g.explanation||"")+'</p>':'<form id="estimateForm" class="chatrow"><input id="estimateInput" type="number" min="0" max="1000000000" step="any" inputmode="decimal" placeholder="Jouw schatting…" value="'+(ownGuess??"")+'" '+(ownGuess!=null?'disabled':'')+'><button type="submit" '+(ownGuess!=null?'disabled':'')+'>Schat!</button></form><p id="estimateStatus" class="hint">'+(ownGuess!=null?'Je schatting is vastgelegd. Wachten op de anderen.':'Je hebt één schatting. Denk goed na!')+'</p><p id="estimateClock" class="eyebrow"></p>')+'</div><div class="actions"><button id="estimateRevealHost" class="secondary '+(host&&!g.revealed?'':'hidden')+'">Onthul antwoord</button></div>'+(g.revealed?'<div class="game-stage"><div class="eyebrow">Resultaten</div><p class="big-number">'+(result?.points??0)+' '+escapeHtml(pointUnit())+'</p><p class="hint">'+(result?.guess==null?'Geen schatting ingestuurd.':'Jouw schatting: '+Number(result.guess).toLocaleString("nl-NL")+' '+escapeHtml(g.question.unit)+' · verschil: '+Number(result.difference).toLocaleString("nl-NL")+' '+escapeHtml(g.question.unit))+'</p><div id="estimateResults" class="players"></div><button id="nextEstimate" class="'+(host?'':'hidden')+'">Volgende schatting</button></div>':'');
 $("estimateForm")?.addEventListener("submit",e=>{e.preventDefault();const value=$("estimateInput").value;if(value!==""&&send("estimateAnswer",{value:Number(value)})){$("estimateInput").disabled=true;$("estimateForm").querySelector("button").disabled=true;$("estimateStatus").textContent="Je schatting is vastgelegd."}});
 $("estimateRevealHost")?.addEventListener("click",()=>send("estimateReveal"));$("nextEstimate")?.addEventListener("click",()=>send("nextEstimate"));
 if(g.revealed){const rows=Object.entries(g.results||{}).sort((a,b)=>b[1].points-a[1].points).map(([id,r])=>{const p=state?.players?.find(x=>x.id===id);return '<div class="player"><span class="player-name">'+escapeHtml(p?.name||"Speler")+'</span><span class="player-meta">'+(r.guess==null?'Geen schatting':'Schatting: '+Number(r.guess).toLocaleString("nl-NL")+' '+escapeHtml(g.question.unit))+(r.teamAverage?' · teamgemiddelde':'')+'</span><span class="score">'+r.points+' '+escapeHtml(pointUnit())+'</span></div>'}).join("");$("estimateResults").innerHTML=rows||'<p class="hint">Geen schattingen ontvangen.</p>'}
 if(!g.revealed){const tick=()=>{const left=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));if($("estimateClock"))$("estimateClock").textContent="Nog "+left+" seconden";};tick();localTimer=setInterval(tick,1000)}
}
function clearDrawCanvas(){const c=$("drawCanvas");if(c){const x=c.getContext("2d");x.clearRect(0,0,c.width,c.height)}}
function paintDrawStroke(st){const c=$("drawCanvas");if(!c||!st?.points?.length)return;const ctx=c.getContext("2d"),ratio=window.devicePixelRatio||1;ctx.strokeStyle=st.color||"#fff";ctx.lineWidth=(st.width||4)*ratio;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();st.points.forEach((p,i)=>{const x=p[0]*c.width,y=p[1]*c.height;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});ctx.stroke()}
function renderDrawGame(g){
 const me=state?.players?.find(p=>p.id===playerId),host=!!me?.host,drawer=playerId===g.drawerId,revealed=!!g.revealed;
 clearInterval(localTimer);
 const drawerName=state?.players?.find(p=>p.id===g.drawerId)?.name||"De tekenaar";
 $("gameContent").innerHTML='<div class="eyebrow">Teken & Raad · Ronde '+(g.round+1)+' / '+(g.total||5)+'</div><div class="live-score">Jouw score <strong>'+(me?.score||0)+'</strong> '+escapeHtml(pointUnit())+'</div><div class="game-stage"><div class="eyebrow">'+(drawer?'Jij bent aan het tekenen':'De tekenbeurt van '+escapeHtml(drawerName))+'</div><h2>'+(revealed?'Het woord was: '+escapeHtml(g.secretWord||""):(drawer?'Teken dit woord: '+escapeHtml(g.secretWord||""):'Wat wordt er getekend?'))+'</h2><p class="hint">Categorie: '+escapeHtml(g.category||"")+' · '+(drawer?'Laat het woord niet zien of typen!':'Raad het woord voordat de tijd om is.')+'</p></div><canvas id="drawCanvas" style="display:block;width:100%;height:330px;background:#fff;border-radius:16px;border:2px solid #d5d9e2;touch-action:none;margin:14px 0"></canvas>'+(drawer&&!revealed?'<div class="setting-row"><div><label for="drawColor">Tekenkleur</label><input id="drawColor" type="color" value="#202331"></div><div><label for="drawWidth">Pendikte</label><select id="drawWidth"><option value="3">Dun</option><option value="6" selected>Normaal</option><option value="11">Dik</option></select></div></div><div class="actions"><button class="secondary" id="drawUndo">Laatste lijn terug</button><button class="secondary" id="drawClear">Wis het bord</button></div>':'')+(!drawer&&!revealed?'<form id="drawGuessForm" class="chatrow"><input id="drawGuessInput" maxlength="50" placeholder="Jouw antwoord…"><button type="submit">Raad!</button></form>':'')+'<p id="drawStatus" class="hint">'+(revealed?'Ronde afgelopen.':'')+'</p>'+(revealed?'<div class="game-stage"><p class="hint">Goed geraden: '+Object.keys(g.guesses||{}).length+' van '+(g.guessers||[]).length+'</p><div class="players">'+Object.entries(g.results||{}).sort((a,b)=>b[1]-a[1]).map(([id,pts])=>'<div class="player"><span class="player-name">'+escapeHtml(state?.players?.find(p=>p.id===id)?.name||"Speler")+'</span><span class="score">'+pts+' '+escapeHtml(pointUnit())+'</span></div>').join("")+'</div><button id="nextDraw" class="'+(host?'':'hidden')+'">Volgende tekenronde</button></div>':'<p id="drawClock" class="eyebrow"></p>')+'<div class="actions"><button id="drawRevealHost" class="secondary '+(host&&!revealed?'':'hidden')+'">Ronde beëindigen</button></div>';
 const canvas=$("drawCanvas");if(canvas){const ratio=window.devicePixelRatio||1;canvas.width=Math.max(1,Math.floor(canvas.clientWidth*ratio));canvas.height=Math.floor(330*ratio);(g.strokes||[]).forEach(paintDrawStroke);if(drawer&&!revealed){let points=[],drawing=false,actief=null;const vingers=new Set();const point=e=>{const r=canvas.getBoundingClientRect();return[Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]};const stopLijn=()=>{if(drawing&&points.length>1)send("drawStroke",{stroke:{points,color:$("drawColor").value,width:Number($("drawWidth").value)}});drawing=false;actief=null;points=[]};canvas.addEventListener("pointerdown",e=>{vingers.add(e.pointerId);if(vingers.size>1){stopLijn();return}drawing=true;actief=e.pointerId;try{canvas.setPointerCapture(e.pointerId)}catch(_){}points=[point(e)]});canvas.addEventListener("pointermove",e=>{if(!drawing||e.pointerId!==actief)return;const p=point(e),prev=points[points.length-1];if(Math.hypot(p[0]-prev[0],p[1]-prev[1])<.002)return;points.push(p);if(points.length>120)points=points.filter((_,i)=>i%2===0);paintDrawStroke({points:[prev,p],color:$("drawColor").value,width:Number($("drawWidth").value)})});const finish=e=>{vingers.delete(e.pointerId);if(e.pointerId===actief)stopLijn()};canvas.addEventListener("pointerup",finish);canvas.addEventListener("pointercancel",finish)}}
 $("drawGuessForm")?.addEventListener("submit",e=>{e.preventDefault();const word=$("drawGuessInput").value.trim();if(word){send("drawGuess",{word});$("drawGuessInput").value=""}});
 $("drawUndo")?.addEventListener("click",()=>send("drawUndo"));$("drawClear")?.addEventListener("click",()=>send("drawClear"));$("drawRevealHost")?.addEventListener("click",()=>send("drawReveal"));$("nextDraw")?.addEventListener("click",()=>send("nextDraw"));
 if(!revealed){const tick=()=>{const left=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));if($("drawClock"))$("drawClock").textContent="Nog "+left+" seconden";};tick();localTimer=setInterval(tick,1000)}
}
function restoreLobby(){clearInterval(localTimer);$("gameView").classList.add("hidden");document.querySelector(".tabs").classList.remove("hidden");document.querySelectorAll(".panel").forEach(x=>x.classList.remove("hidden"));document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id==="panel-home"))}
function addMessage(m){const d=document.createElement("div");d.className="msg";const b=document.createElement("b");b.textContent=m.name+": ";const t=document.createElement("span");t.textContent=m.text;d.append(b,t);$("chatlog").append(d);$("chatlog").scrollTop=$("chatlog").scrollHeight}
function escapeHtml(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function clamp(v,min,max,def){return Math.max(min,Math.min(max,Number(v)||def))}
$("create").onclick=createRoom;$("showJoin").onclick=()=>$("joinBox").classList.toggle("hidden");$("join").onclick=joinRoom;$("roomcode").oninput=e=>e.target.value=e.target.value.toUpperCase();$("copy").onclick=()=>navigator.clipboard?.writeText(room);$("copyFooter").onclick=()=>navigator.clipboard?.writeText(room);$("adminGame").onchange=loadGameSettings;$("gameMode").onchange=()=>{$("teamAssign").classList.toggle("hidden",$("gameMode").value!=="teams")};$("saveTeams").onclick=saveGameSettings;$("saveGame").onclick=saveGameSettings;$("saveGlobal").onclick=()=>send("globalSettings",{settings:{...state?.settings?.global,goal:clamp($("goal").value,100,100000,5000),finishRule:$("finishRule").value}});$("saveLook").onclick=()=>{send("globalSettings",{settings:{...state?.settings?.global,goal:clamp($("goal").value,100,100000,5000),finishRule:$("finishRule").value,celebrations:$("celebrations").value}});$("adminnote").textContent="Sfeerinstellingen opgeslagen voor iedereen.";};$("resetScores").onclick=()=>{if(confirm("Alle individuele punten in deze kamer wissen?"))send("resetScores")};$("startHigher").onclick=()=>send("startGame",{gameId:"higher"});$("startGeo").onclick=()=>send("startGame",{gameId:"geo"});$("startDraw").onclick=()=>send("startGame",{gameId:"draw"});$("startEstimate").onclick=()=>send("startGame",{gameId:"estimate"});$("backLobby").onclick=restoreLobby;$("leave").onclick=()=>{leaving=true;clearTimeout(retryTimer);socket?.close();$("lobby").classList.add("hidden");$("setup").classList.remove("hidden")};document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id==="panel-"+b.dataset.tab))});$("chatform").onsubmit=e=>{e.preventDefault();const t=$("chatinput").value.trim();if(t)send("chat",{text:t});$("chatinput").value=""};
</script><script src="/feest.js"></script></body></html>`;

const GEO_LOCATIONS=[
 {name:"Eiffeltoren",country:"Frankrijk",clue:"Je staat bij een wereldberoemde ijzeren toren aan de Seine.",lat:48.8584,lon:2.2945},
 {name:"Colosseum",country:"Italië",clue:"Je staat bij een enorm amfitheater uit de Romeinse oudheid.",lat:41.8902,lon:12.4922},
 {name:"Vrijheidsbeeld",country:"Verenigde Staten",clue:"Een beroemd standbeeld verwelkomt bezoekers in een grote haven.",lat:40.6892,lon:-74.0445},
 {name:"Taj Mahal",country:"India",clue:"Een wit marmeren mausoleum, gebouwd uit liefde.",lat:27.1751,lon:78.0421},
 {name:"Sydney Opera House",country:"Australië",clue:"Een iconisch gebouw met zeilvormige daken aan een beroemde haven.",lat:-33.8568,lon:151.2153},
 {name:"Christus de Verlosser",country:"Brazilië",clue:"Een gigantisch Christusbeeld kijkt uit over een kuststad.",lat:-22.9519,lon:-43.2105},
 {name:"Sagrada Família",country:"Spanje",clue:"Een opvallende basiliek met torens en organische vormen, al generaties in aanbouw.",lat:41.4036,lon:2.1744},
 {name:"Big Ben",country:"Verenigd Koninkrijk",clue:"Een beroemde klokkentoren naast het Britse parlement.",lat:51.5007,lon:-0.1246},
 {name:"Machu Picchu",country:"Peru",clue:"Een oude Incastad hoog in de Andes.",lat:-13.1631,lon:-72.5450},
 {name:"Mount Fuji",country:"Japan",clue:"Een bijna perfect gevormde vulkaan is een nationaal symbool.",lat:35.3606,lon:138.7274},
 {name:"Brandenburger Tor",country:"Duitsland",clue:"Een monumentale stadspoort die symbool staat voor hereniging.",lat:52.5163,lon:13.3777},
 {name:"Atomium",country:"België",clue:"Een futuristisch bouwwerk van grote metalen bollen.",lat:50.8949,lon:4.3415},
 {name:"Akropolis",country:"Griekenland",clue:"Boven een historische stad staat een tempelcomplex op een rots.",lat:37.9715,lon:23.7257},
 {name:"Burj Khalifa",country:"Verenigde Arabische Emiraten",clue:"Je zoekt de hoogste wolkenkrabber ter wereld.",lat:25.1972,lon:55.2744},
 {name:"Golden Gate Bridge",country:"Verenigde Staten",clue:"Een opvallende rood-oranje hangbrug overspant een brede baai.",lat:37.8199,lon:-122.4783},
 {name:"De Nachtwacht-locatie",country:"Nederland",clue:"Je staat bij het museum op het Museumplein waar Rembrandts Nachtwacht hangt.",lat:52.3600,lon:4.8852},
 {name:"Grote Markt",country:"Nederland",clue:"Een historische markt in een noordelijke Nederlandse stad, met de Martinitoren vlakbij.",lat:53.2194,lon:6.5665},
 {name:"Tafelberg",country:"Zuid-Afrika",clue:"Een berg met een opvallend vlakke top kijkt uit over een oceaanstad.",lat:-33.9628,lon:18.4098},
 {name:"Petra",country:"Jordanië",clue:"Een eeuwenoude stad met gevels die rechtstreeks uit roze rots zijn gehouwen.",lat:30.3285,lon:35.4444},
 {name:"Angkor Wat",country:"Cambodja",clue:"Een enorm tempelcomplex met lotusvormige torens.",lat:13.4125,lon:103.8670}
,
 {name:"De Grote Muur",country:"China",clue:"Een eeuwenlang verdedigingswerk slingert over heuvels en bergkammen.",lat:40.4319,lon:116.5704},
 {name:"Verboden Stad",country:"China",clue:"Eeuwenlang mochten gewone inwoners dit enorme keizerlijke paleis niet betreden.",lat:39.9163,lon:116.3972},
 {name:"Piramides van Gizeh",country:"Egypte",clue:"Drie enorme stenen bouwwerken bewaken een oud koninklijk plateau.",lat:29.9792,lon:31.1342},
 {name:"Stonehenge",country:"Verenigd Koninkrijk",clue:"Een prehistorische cirkel van enorme stenen staat op een open vlakte.",lat:51.1789,lon:-1.8262},
 {name:"Scheve Toren van Pisa",country:"Italië",clue:"Een witte klokkentoren staat opvallend uit het lood op een plein.",lat:43.7230,lon:10.3966},
 {name:"Hagia Sophia",country:"Turkije",clue:"Dit monument in Istanbul was ooit kerk, later moskee en museum.",lat:41.0086,lon:28.9802},
 {name:"Neuschwanstein",country:"Duitsland",clue:"Een sprookjesachtig kasteel staat op een rots boven een Beiers dal.",lat:47.5576,lon:10.7498},
 {name:"Mont Saint-Michel",country:"Frankrijk",clue:"Een middeleeuwse abdij ligt op een rotsachtig getijdeneiland.",lat:48.6361,lon:-1.5115},
 {name:"Paleis van Versailles",country:"Frankrijk",clue:"Een gigantisch koninklijk paleis staat bekend om zijn Spiegelzaal en tuinen.",lat:48.8049,lon:2.1204},
 {name:"CN Tower",country:"Canada",clue:"Een hoge communicatietoren domineert de skyline van Toronto.",lat:43.6426,lon:-79.3871},
 {name:"Niagarawatervallen",country:"Canada",clue:"Een enorme waterval trekt de grens tussen twee Noord-Amerikaanse landen.",lat:43.0828,lon:-79.0742},
 {name:"Chichén Itzá",country:"Mexico",clue:"Een trappiramide van de Maya's staat op het schiereiland Yucatán.",lat:20.6843,lon:-88.5678},
 {name:"Moai van Paaseiland",country:"Chili",clue:"Reusachtige stenen gezichten kijken vanaf een afgelegen eiland over de oceaan.",lat:-27.1127,lon:-109.3497},
 {name:"Hallgrímskirkja",country:"IJsland",clue:"Een kerk met een opvallende getrapte gevel torent boven Reykjavik uit.",lat:64.1417,lon:-21.9266},
 {name:"Marina Bay Sands",country:"Singapore",clue:"Drie wolkenkrabbers dragen samen een lang dakterras in de vorm van een schip.",lat:1.2834,lon:103.8607},
 {name:"Petronas Towers",country:"Maleisië",clue:"Twee glanzende torens zijn verbonden door een hoge luchtbrug.",lat:3.1579,lon:101.7116},
 {name:"Matterhorn",country:"Zwitserland",clue:"Een beroemde bergtop heeft de vorm van een scherpe piramide.",lat:45.9763,lon:7.6586},
 {name:"Burcht van Praag",country:"Tsjechië",clue:"Een enorm kasteelcomplex kijkt uit over de rivier de Moldau.",lat:50.0909,lon:14.4005},
 {name:"Rode Plein",country:"Rusland",clue:"Een beroemd plein ligt direct naast het Kremlin in Moskou.",lat:55.7539,lon:37.6208},
 {name:"Kilimanjaro",country:"Tanzania",clue:"De hoogste vrijstaande berg van Afrika heeft een besneeuwde top.",lat:-3.0674,lon:37.3556},
 {name:"Groot Barrièrerif",country:"Australië",clue:"Een enorm onderwatergebied bestaat uit duizenden koraalriffen.",lat:-18.2871,lon:147.6992},
 {name:"Space Needle",country:"Verenigde Staten",clue:"Een futuristische uitkijktoren werd gebouwd voor een wereldtentoonstelling.",lat:47.6205,lon:-122.3493},
 {name:"Mount Rushmore",country:"Verenigde Staten",clue:"Vier Amerikaanse presidenten zijn uitgehouwen in een bergwand.",lat:43.8791,lon:-103.4591},
 {name:"Anne Frank Huis",country:"Nederland",clue:"In dit Amsterdamse huis dook een Joods meisje onder en schreef haar dagboek.",lat:52.3752,lon:4.8840},
 {name:"Kinderdijk",country:"Nederland",clue:"Een rij historische molens staat langs watergangen in een polderlandschap.",lat:51.8833,lon:4.6333},
 {name:"Hunebed D27",country:"Nederland",clue:"Een prehistorisch grafmonument van enorme zwerfkeien ligt bij Borger in Drenthe.",lat:52.9236,lon:6.7958},
 {name:"Drents Museum",country:"Nederland",clue:"Dit museum in Assen staat bekend om archeologie en de veenlijken.",lat:52.9958,lon:6.5652},
 {name:"Domtoren",country:"Nederland",clue:"De hoogste kerktoren van Nederland staat midden in een historische stad.",lat:52.0907,lon:5.1214},
 {name:"Karelsbrug",country:"Tsjechië",clue:"Een historische stenen brug met beelden overspant de Moldau.",lat:50.0865,lon:14.4114},
 {name:"Blauwe Moskee",country:"Turkije",clue:"Een grote moskee in Istanbul heeft meerdere minaretten en blauwe tegels.",lat:41.0054,lon:28.9768},
 {name:"Tafelberg kabelbaan",country:"Zuid-Afrika",clue:"Een kabelbaan brengt bezoekers naar een vlakke berg boven Kaapstad.",lat:-33.9529,lon:18.4035}
];
// ============================================================
// FEESTHAL backend v2
// Verwijder in je bestand alles vanaf de regel `const QUESTIONS=[`
// tot het einde en plak deze inhoud daarvoor in de plaats.
// `const HTML` en `const GEO_LOCATIONS` blijven ongewijzigd staan.
// ============================================================

const GAME_IDS=["higher","geo","draw","estimate"];
// Alle tien spellen: instellingen (timer/modus/teams) bestaan voor elk spel,
// ook voor pano en de extra-spellen die via panoMessage/extraMessage starten.
const ALL_GAME_IDS=["higher","geo","draw","estimate","pano","rekenen","stroop","spreuk","quiz","reflex","bluf","waarschijnlijk","golf","zeg","emoji","wie"];
const DEFAULT_TIMERS={higher:40,geo:40,draw:90,estimate:40,pano:40,rekenen:15,stroop:10,spreuk:20,quiz:20,reflex:8,bluf:45,waarschijnlijk:30,golf:40,zeg:30,emoji:20,wie:90};
const ROUNDS={higher:8,geo:8,estimate:8,draw:5,pano:5,rekenen:8,stroop:8,spreuk:8,quiz:8,reflex:5,bluf:5,waarschijnlijk:6,golf:6,zeg:6,emoji:8,wie:4};
const REVEAL=new Map([["reveal","higher"],["geoReveal","geo"],["estimateReveal","estimate"],["drawReveal","draw"]]);
const NEXT=new Map([["nextGeo","geo"],["nextEstimate","estimate"],["nextDraw","draw"]]);
const ROOM_CODE=/^[A-HJ-NP-Z]{4}$/;
const POINT_UNITS=["punten","munten","XP","sterren","tickets"];
const THEMES=["royal","neon","tropical","midnight"];

// Hoger of Lager: [label A, waarde A, label B, waarde B, uitleg]
// Het juiste antwoord volgt uit de waarden. De kant (links/rechts) wordt per ronde willekeurig gekozen.
const HIGHER_ITEMS=[
["Eiffeltoren: hoogte (m)",330,"Big Ben-toren: hoogte (m)",96,"De Eiffeltoren is inclusief antenne 330 meter hoog. De toren van Big Ben is ongeveer 96 meter."],
["Mount Everest: hoogte (m)",8849,"K2: hoogte (m)",8611,"Everest is de hoogste berg ter wereld. K2 is de op één na hoogste, maar nog altijd bijna 8.600 meter."],
["Aconcagua (Andes): hoogte (m)",6961,"Mont Blanc (Alpen): hoogte (m)",4806,"De Aconcagua is de hoogste berg buiten Azië. De Mont Blanc is de hoogste van de Alpen."],
["Diepste punt van de oceaan (m)",10935,"Hoogte van de Everest (m)",8849,"Het diepste punt van de oceaan, de Challengerdiep, ligt dieper dan de Everest hoog is."],
["Angel Falls (Venezuela): hoogte (m)",979,"Niagara-watervallen: hoogte (m)",51,"De Angel Falls zijn de hoogste waterval ter wereld. De Niagara-watervallen zijn ongeveer 51 meter hoog, maar wel erg breed."],
["Oppervlakte Monaco (km²)",2.02,"Oppervlakte Vaticaanstad (km²)",0.44,"Vaticaanstad is het kleinste land ter wereld. Monaco is bijna vijf keer zo groot."],
["Hoogste punt van Nederland (m)",322,"Hoogste punt van België (m)",694,"Het Vaalserberg is 322 meter. De Signal de Botrange in België is 694 meter."],
["Domtoren Utrecht: hoogte (m)",112,"Martinitoren Groningen: hoogte (m)",97,"De Dom is ruim 112 meter hoog. De Martinitoren is ongeveer 97 meter."],
["Afsluitdijk: lengte (km)",32,"Zeelandbrug: lengte (km)",5,"De Afsluitdijk is ongeveer 32 kilometer lang. De Zeelandbrug is ruim 5 kilometer."],
["Oppervlakte Nederland (km²)",41543,"Oppervlakte België (km²)",30688,"Nederland is ruim een derde groter dan België."],
["Tanden van een volwassene",32,"Melktanden van een kind",20,"Volwassenen hebben 32 tanden. Kinderen hebben 20 melktanden."],
["Botten van een pasgeboren baby (ongeveer)",270,"Botten van een volwassene",206,"Een baby heeft er ongeveer 270. Een deel van die botjes groeit later samen."],
["Burj Khalifa: hoogte (m)",828,"Empire State Building: hoogte tot het dak (m)",381,"De Burj Khalifa in Dubai is 828 meter hoog. Het Empire State Building is 381 meter tot het dak."],
["Landen in Afrika",54,"Landen in Zuid-Amerika",12,"Afrika telt 54 erkende landen. Zuid-Amerika telt er 12."],
["Buurlanden van Duitsland",9,"Buurlanden van Nederland (over land)",2,"Duitsland grenst aan negen landen. Nederland grenst over land alleen aan Duitsland en België."],
["Spelers per ijshockeyploeg op het ijs",6,"Spelers per basketbalploeg op het veld",5,"Ijshockey: zes spelers inclusief keeper. Basketbal: vijf spelers."],
["Lengte officieel hockeyveld (m)",91.4,"Lengte tennisbaan (enkelspel, m)",23.8,"Een hockeyveld is ruim 91 meter lang. Een tennisbaan voor enkelspel is 23,77 meter."],
["Hoogte van een basketbalring (cm)",305,"Hoogte van het volleybalnet voor mannen (cm)",243,"De basketbalring hangt op 3,05 meter. Het volleybalnet voor mannen hangt op 2,43 meter."],
["Speelduur voetbalwedstrijd (min, zonder blessuretijd)",90,"Speelduur NBA-wedstrijd (min)",48,"Een voetbalwedstrijd duurt 90 minuten. Een NBA-wedstrijd duurt 48 minuten, verdeeld over vier quarters."],
["Lengte van A4-papier (mm)",297,"Lengte van een creditcard (mm)",85.6,"Een A4 is 297 millimeter lang. Een creditcard is 85,6 millimeter."],
["Topsnelheid Shinkansen (km/u)",320,"Topsnelheid Nederlandse intercity (km/u)",140,"De Japanse Shinkansen rijdt tot 320 kilometer per uur. Nederlandse intercity's rijden maximaal 140."],
["Lengte blauwe vinvis (m, maximaal)",30,"Lengte Tyrannosaurus rex (m)",12,"Blauwe vinvissen worden tot ongeveer 30 meter lang. Een T. rex werd ongeveer 12 meter."],
["Hartslag van een muis (slagen per minuut)",600,"Hartslag van een olifant (slagen per minuut)",30,"Een muis heeft een extreem snelle hartslag. Een olifant heeft er maar een paar tientallen per minuut."],
["Lengte van de dunne darm (m)",6.5,"Lengte van de dikke darm (m)",1.5,"De dunne darm is veel langer dan de dikke darm, ook al is die breder."],
["Snelheid van geluid in water (m/s)",1480,"Snelheid van geluid in lucht (m/s)",343,"Geluid reist in water ruim vier keer zo snel als in lucht."],
["Smeltpunt ijzer (°C)",1538,"Kookpunt water op zeeniveau (°C)",100,"IJzer smelt bij ongeveer 1538 graden. Water kookt op zeeniveau bij 100 graden."],
["Lengte van de Rijn (km)",1230,"Lengte van de Maas (km)",925,"De Rijn is ongeveer 1230 kilometer lang. De Maas is ongeveer 925 kilometer."],
["Diameter van de aarde (km)",12742,"Diameter van Mars (km)",6779,"De aarde is bijna twee keer zo breed als Mars."],
["Topsnelheid cheetah (km/u)",110,"Duikvlucht slechtvalk (km/u)",390,"Een slechtvalk haalt in een duik ruim 380 kilometer per uur."],
["Mount Kilimanjaro: hoogte (m)",5895,"Elbroes: hoogte (m)",5642,"De Kilimanjaro is de hoogste berg van Afrika. De Elbroes in Rusland is de hoogste van Europa."],
["Giraf: hoogte van een mannetje (m, tot de kop)",5.5,"Afrikaanse olifant: schouderhoogte (m)",3.5,"Mannelijke giraffen worden tot ongeveer 5,5 meter hoog. Olifanten worden tot ongeveer 3,5 meter aan de schouder."],
["Afstand van Mars tot de zon (miljoen km, gemiddeld)",228,"Afstand van Venus tot de zon (miljoen km, gemiddeld)",108,"Mars staat gemiddeld ruim twee keer zo ver van de zon als Venus."]
];

// Schat het!: [vraag, antwoord, eenheid, uitleg]
const ESTIMATE_ITEMS=[
["Hoeveel toetsen heeft een standaard piano?",88,"toetsen","52 witte en 36 zwarte toetsen."],
["Hoeveel kilometer is een officiële marathon?",42.195,"km","42 kilometer en 195 meter, al sinds 1921 de officiële afstand."],
["Hoeveel stukken heeft elke speler aan het begin van een schaakpartij?",16,"stukken","Acht pionnen en acht stukken."],
["Hoeveel botten heeft een volwassen mens?",206,"botten","Een volwassen skelet telt meestal 206 botten."],
["Hoeveel stippen staan er samen op alle zes zijden van een dobbelsteen?",21,"stippen","1 + 2 + 3 + 4 + 5 + 6 = 21. Tegenoverliggende zijden tellen altijd op tot zeven."],
["Hoeveel stickers heeft een standaard Rubik's kubus in totaal?",54,"stickers","Zes vlakken van negen stickers."],
["Hoeveel landen zijn er in de Verenigde Naties?",193,"landen","Ook Kosovo, Taiwan en de Vaticaanstad tellen niet mee als VN-lidstaat. Er zijn 193 lidstaten."],
["Hoeveel kilometer is de omtrek van de aarde langs de evenaar?",40075,"km","Ongeveer 40.075 kilometer."],
["Hoeveel kilometer is de aarde gemiddeld van de maan?",384400,"km","Gemiddeld ongeveer 384.400 kilometer."],
["Hoeveel meter breed is een officieel voetbaldoel tussen de palen?",7.32,"meter","7,32 meter."],
["Hoeveel spelers staan er per rugbyploeg op het veld?",15,"spelers","Rugby union: vijftien spelers per team."],
["Hoeveel vlakken heeft een dodecaëder?",12,"vlakken","Twaalf vijfhoekige vlakken."],
["Hoeveel liter bloed heeft een volwassene ongeveer?",5,"liter","Rond de vijf liter, afhankelijk van lichaamsgewicht."],
["Hoeveel procent van het aardoppervlak is bedekt met water?",71,"procent","Ongeveer 71 procent van de aarde is water, vooral oceaan."],
["Hoeveel dagen duurt één omloop van Mars om de zon?",687,"dagen","Een Marsjaar duurt ruim 687 aardse dagen."],
["Hoeveel minuten doet het zonlicht over de reis naar de aarde?",8.3,"minuten","Ongeveer acht minuten en twintig seconden."],
["Hoeveel kilometer per uur gaat het geluid in de lucht (bij 20 graden)?",1235,"km/u","Ongeveer 343 meter per seconde, dat is circa 1235 kilometer per uur."],
["Hoeveel kilometer is de vlieglijn Amsterdam - New York?",5860,"km","Ongeveer 5.860 kilometer in een rechte lijn over de aarde."],
["Hoeveel kilometer is de vlieglijn Amsterdam - Tokio?",9340,"km","Ongeveer 9.340 kilometer in een rechte lijn over de aarde."],
["Hoeveel graden Celsius is het oppervlak van de zon ongeveer?",5500,"°C","Het zichtbare oppervlak van de zon is ongeveer 5.500 graden."],
["Bij welke temperatuur kookt water op de top van de Mount Everest (°C)?",70,"°C","Door de lage luchtdruk kookt water daar al rond de 70 graden."],
["Hoeveel procent van een volwassen lichaam bestaat ongeveer uit water?",60,"procent","Ongeveer zestig procent van het lichaamsgewicht is water."],
["Hoeveel km² is de Sahara ongeveer?",9200000,"km²","De Sahara is ongeveer 9,2 miljoen vierkante kilometer groot."],
["Hoeveel uur per dag slaapt een koala ongeveer?",20,"uur","Koala's slapen meestal achttien tot twintig uur per dag."],
["Hoeveel harten heeft een octopus?",3,"harten","Drie harten: twee voor de kieuwen en één voor de rest van het lichaam."],
["Hoeveel tijdzones heeft Rusland?",11,"tijdzones","Rusland is het grootste land ter wereld en telt elf tijdzones."]
];
const ESTIMATE_QUESTIONS=ESTIMATE_ITEMS.map(([prompt,answer,unit,explanation])=>({prompt,answer,unit,explanation}));

const DRAW_WORDS=[
{word:"fiets",category:"Vervoer"},{word:"vuurtoren",category:"Gebouwen"},{word:"olifant",category:"Dieren"},{word:"achtbaan",category:"Pretpark"},{word:"pannenkoek",category:"Eten"},{word:"vliegtuig",category:"Vervoer"},{word:"paraplu",category:"Voorwerpen"},{word:"kasteel",category:"Gebouwen"},{word:"ijsbeer",category:"Dieren"},{word:"gitaar",category:"Muziek"},{word:"regenboog",category:"Natuur"},{word:"sneeuwpop",category:"Winter"},{word:"brandweerauto",category:"Vervoer"},{word:"hamburger",category:"Eten"},{word:"ruimteraket",category:"Ruimte"},{word:"tandarts",category:"Beroepen"},{word:"achtarmige octopus",category:"Dieren"},{word:"voetbalstadion",category:"Sport"},{word:"verkeerslicht",category:"Straat"},{word:"draaimolen",category:"Pretpark"},{word:"schatkist",category:"Avontuur"},{word:"zonnebloem",category:"Natuur"},{word:"saxofoon",category:"Muziek"},{word:"wasmachine",category:"Voorwerpen"},{word:"sinterklaas",category:"Feest"},{word:"duikboot",category:"Vervoer"},{word:"luchtballon",category:"Vervoer"},{word:"krokodil",category:"Dieren"},{word:"pinguïn",category:"Dieren"},{word:"giraf",category:"Dieren"},{word:"kangoeroe",category:"Dieren"},{word:"schildpad",category:"Dieren"},{word:"flamingo",category:"Dieren"},{word:"vulkaan",category:"Natuur"},{word:"waterval",category:"Natuur"},{word:"windmolen",category:"Gebouwen"},{word:"telescoop",category:"Ruimte"},{word:"kompas",category:"Avontuur"},{word:"trampoline",category:"Sport"},{word:"koffiezetapparaat",category:"Voorwerpen"},{word:"stofzuiger",category:"Voorwerpen"},{word:"microfoon",category:"Muziek"},{word:"camera",category:"Voorwerpen"},{word:"kroon",category:"Voorwerpen"},{word:"ridder",category:"Personages"},{word:"spook",category:"Personages"},{word:"robot",category:"Techniek"},{word:"vampier",category:"Personages"},{word:"superheld",category:"Personages"},{word:"sneeuwvlok",category:"Winter"},{word:"kerstboom",category:"Feest"},{word:"paasei",category:"Feest"},{word:"verjaardagstaart",category:"Eten"},{word:"ijsje",category:"Eten"},{word:"pizza",category:"Eten"},{word:"stroopwafel",category:"Eten"},{word:"frikandel",category:"Eten"},{word:"patat",category:"Eten"},{word:"sushi",category:"Eten"},{word:"watermeloen",category:"Eten"},{word:"ananas",category:"Eten"},{word:"aardbei",category:"Eten"},{word:"broodrooster",category:"Voorwerpen"},{word:"koffer",category:"Voorwerpen"},{word:"parachute",category:"Avontuur"},{word:"duikbril",category:"Sport"},{word:"surfplank",category:"Sport"},{word:"racefiets",category:"Vervoer"},{word:"tractor",category:"Vervoer"},{word:"graafmachine",category:"Vervoer"},{word:"brandblusser",category:"Voorwerpen"},{word:"verrekijker",category:"Avontuur"},{word:"schaats",category:"Sport"},{word:"skateboard",category:"Sport"},{word:"trompet",category:"Muziek"},{word:"viool",category:"Muziek"},{word:"drumstel",category:"Muziek"},{word:"maanlander",category:"Ruimte"},{word:"satelliet",category:"Ruimte"},{word:"raket",category:"Ruimte"},{word:"dinosaurus",category:"Dieren"},{word:"neushoorn",category:"Dieren"},{word:"pauw",category:"Dieren"},{word:"bijenkorf",category:"Natuur"},{word:"kameleon",category:"Dieren"},{word:"zaklamp",category:"Voorwerpen"},{word:"brandweerhelm",category:"Voorwerpen"},{word:"sneeuwscooter",category:"Vervoer"},{word:"duizendpoot",category:"Dieren"}
];

function defaultSettings(){
 const games={};
 for(const id of ALL_GAME_IDS)games[id]={timer:DEFAULT_TIMERS[id],rounds:ROUNDS[id]||5,mode:"individual",teams:{}};
 return{global:{goal:100000,finishRule:"game",pointUnit:"punten",visualTheme:"royal",celebrations:"on"},games};
}
function mergeSettings(s){
 const d=defaultSettings(),o=s||{};
 d.global={...d.global,...(o.global||{})};
 // Migratie: oude standaard (doel 1500, einde na ronde) liet elk spel na 1 ronde eindigen
 if(d.global.goal<=1500&&d.global.finishRule==="round"){d.global.goal=100000;d.global.finishRule="game"}
 for(const id of ALL_GAME_IDS)d.games[id]={...d.games[id],...(o.games?.[id]||{})};
 return d;
}
function shuffle(a){const o=a.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
function makeHigher([la,va,lb,vb,explain]){
 const L={label:la,value:va},R={label:lb,value:vb};
 const [a,b]=Math.random()<.5?[L,R]:[R,L];
 return{a,b,correct:a.value>b.value?"A":"B",explain};
}
function geoContinent(country){
 const map={"Frankrijk":"Europa","Italië":"Europa","Verenigde Staten":"Noord-Amerika","India":"Azië","Australië":"Oceanië","Brazilië":"Zuid-Amerika","Spanje":"Europa","Verenigd Koninkrijk":"Europa","Peru":"Zuid-Amerika","Japan":"Azië","Duitsland":"Europa","België":"Europa","Griekenland":"Europa","Verenigde Arabische Emiraten":"Azië","Nederland":"Europa","Zuid-Afrika":"Afrika","Jordanië":"Azië","Cambodja":"Azië","China":"Azië","Egypte":"Afrika","Turkije":"Azië","Canada":"Noord-Amerika","Mexico":"Noord-Amerika","Chili":"Zuid-Amerika","IJsland":"Europa","Singapore":"Azië","Maleisië":"Azië","Zwitserland":"Europa","Tsjechië":"Europa","Rusland":"Europa/Azië","Tanzania":"Afrika"};
 return map[country]||"de wereld";
}
function distKm(a,b){
 const R=6371,t=x=>x*Math.PI/180;
 const dLat=t(b.lat-a.lat),dLon=t(b.lon-a.lon);
 const h=Math.sin(dLat/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dLon/2)**2;
 return 2*R*Math.asin(Math.sqrt(h));
}
function normalizeWord(v){return String(v||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")}
function randomCode(){const c="ABCDEFGHJKLMNPQRSTUVWXYZ",b=new Uint8Array(4);crypto.getRandomValues(b);return Array.from(b,x=>c[x%c.length]).join("")}
function json(d,s=200){return new Response(JSON.stringify(d),{status:s,headers:{"content-type":"application/json"}})}
function clamp(v,min,max,def){return Math.max(min,Math.min(max,Number(v)||def))}

export class FeesthalRoom{
 constructor(ctx,env){
  this.ctx=ctx;this.env=env;this.data=null;this.strokes=[];this.queue=Promise.resolve();
  this.ready=ctx.blockConcurrencyWhile(async()=>{
   this.data=(await ctx.storage.get("data"))||null;
   if(this.data)this.data.settings=mergeSettings(this.data.settings);
  });
 }

 async fetch(req){
  await this.ready;
  const u=new URL(req.url);
  if(this.data&&Date.now()-this.data.createdAt>21600000){this.data=null;this.strokes=[];await this.ctx.storage.delete("data")}
  if(u.pathname==="/create"&&req.method==="POST"){
   if(this.data)return json({error:"Kamer bestaat al"},409);
   const b=await req.json();
   this.data={code:b.code,hostId:String(b.hostId||""),createdAt:Date.now(),players:{},chat:[],settings:defaultSettings(),game:null,gameStarted:false};
   this.strokes=[];this.extra=null;this.pano=null;this.meerStreak={};this.votes={};
   await this.save();
   return json({code:b.code},201);
  }
  if(u.pathname==="/check"){
   if(!this.data)return json({error:"Deze kamer bestaat niet (meer)."},404);
   const id=u.searchParams.get("id")||"";
   if(!this.data.players[id]&&this.connectedIds().length>=12)return json({error:"Deze kamer is vol (maximaal 12 spelers)."},409);
   return json({ok:true});
  }
  if(u.pathname==="/ws"){
   if(!this.data)return new Response("Kamer bestaat niet",{status:404});
   const q=u.searchParams,id=(q.get("id")||"").slice(0,64);
   const name=(q.get("name")||"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,18);
   const avatar=/^[a-z]{3,16}$/.test(q.get("avatar")||"")?q.get("avatar"):"captain";
   const color=/^#[0-9a-fA-F]{6}$/.test(q.get("color")||"")?q.get("color"):"#e8ad55";
   if(!id||!name)return new Response("Naam ontbreekt",{status:400});
   if(!this.data.players[id]&&this.connectedIds().length>=12)return new Response("Kamer vol",{status:409});
   const pair=new WebSocketPair(),client=pair[0],server=pair[1];
   this.ctx.acceptWebSocket(server);
   server.serializeAttachment({id});
   const old=this.data.players[id]||{};
   this.data.players[id]={...old,id,name,avatar,color,connected:true,host:id===this.data.hostId,score:old.score||0};
   await this.save();
   this.broadcast();
   for(const m of this.data.chat||[])server.send(JSON.stringify({type:"chat",message:m}));
   return new Response(null,{status:101,webSocket:client});
  }
  return new Response("Not found",{status:404});
 }

 webSocketMessage(ws,msg){
  this.queue=this.queue.then(()=>this.handle(ws,String(msg))).catch(()=>{try{ws.send(JSON.stringify({type:"error",message:"De actie kon niet worden verwerkt. Probeer opnieuw."}))}catch{}});
  return this.queue;
 }
 webSocketClose(ws){this.queue=this.queue.then(()=>this.leave(ws)).catch(()=>{});return this.queue}
 webSocketError(ws){return this.webSocketClose(ws)}
 alarm(){this.queue=this.queue.then(()=>this.onAlarm()).catch(()=>{});return this.queue}

 // Compatibiliteit: tests/oude code roepen handleMessage aan.
 async handleMessage(ws,msg){return this.handle(ws,String(msg))}
 async handle(ws,raw){
  await this.ready;
  let p;try{p=JSON.parse(raw)}catch{return}
  const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
  if(!me)return;
  const g=this.data.game;
  const send=o=>{try{ws.send(JSON.stringify(o))}catch{}};
  const ack=(action,message)=>send({type:"ack",action,status:"accepted",message});
  const fail=message=>send({type:"error",message});

  if(p.type==="chat"){
   const text=String(p.text||"").trim().slice(0,240);
   if(!text)return;
   const m={id,name:me.name,text,at:Date.now()};
   this.data.chat=[...(this.data.chat||[]),m].slice(-40);
   await this.save();
   this.broadcast({type:"chat",message:m});
   return;
  }

  if(p.type==="drawStroke"){
   if(g?.id!=="draw"||g.phase!=="playing"||g.revealed||id!==g.drawerId||this.strokes.length>=150)return;
   const st=p.stroke||{};
   const pts=(Array.isArray(st.points)?st.points.slice(0,400):[]).filter(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(n=>Number.isFinite(n)&&n>=0&&n<=1));
   if(pts.length<2)return;
   const stroke={playerId:id,color:/^#[0-9a-fA-F]{6}$/.test(st.color||"")?st.color:"#202331",width:clamp(st.width,1,18,4),points:pts};
   this.strokes.push(stroke);
   this.broadcast({type:"drawStroke",stroke});
   return;
  }
  if(p.type==="drawClear"&&g?.id==="draw"&&g.phase==="playing"&&!g.revealed&&id===g.drawerId){this.strokes=[];this.broadcast({type:"drawClear"});return}
  if(p.type==="drawUndo"&&g?.id==="draw"&&g.phase==="playing"&&!g.revealed&&id===g.drawerId){this.strokes.pop();this.broadcast();return}

  if(p.type==="ready"){
   if(g?.id!=="higher"||g.phase!=="briefing")return;
   g.ready[id]=true;
   if(this.allConnectedReady(g)||me.host&&p.forceer)this.beginHigher();
   return this.commit();
  }

  if(p.type==="answer"){
   if(g?.id!=="higher"||g.phase!=="playing"||g.revealed||!["A","B"].includes(p.choice))return;
   if(!g.participants.includes(id))return fail("Je doet pas mee aan deze ronde.");
   if(g.answers[id])return;
   g.answers[id]=p.choice;
   ack("answer","Antwoord ontvangen.");
   await this.autoReveal();
   return this.commit();
  }

  if(p.type==="geoAnswer"){
   if(g?.id!=="geo"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.rawPoints[id]>0)return;
   const stage=g.clueStage,answer=String(p.answer||"").slice(0,100);
   if(!g.question.options.includes(answer))return;
   g.guesses[id]=g.guesses[id]||{};
   if(g.guesses[id][stage])return fail("Je hebt deze aanwijzing al gebruikt. Wacht op de volgende.");
   const correct=normalizeWord(answer)===normalizeWord(g.location.name);
   g.guesses[id][stage]={answer,correct};
   if(correct)g.rawPoints[id]=[1000,700,400][stage];
   ack("geoAnswer",correct?"Goed gevonden!":"Niet goed. Bij de volgende aanwijzing krijg je een nieuwe kans.");
   await this.autoReveal();
   return this.commit();
  }

  if(p.type==="estimateAnswer"){
   if(g?.id!=="estimate"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||id in g.guesses)return;
   const raw=String(p.value??"").trim(),v=Number(raw);
   if(!raw||!Number.isFinite(v)||v<0||v>1e9)return fail("Vul een geldig getal tussen 0 en 1.000.000.000 in.");
   g.guesses[id]=Math.round(v*100)/100;
   ack("estimateAnswer","Je schatting is vastgelegd.");
   await this.autoReveal();
   return this.commit();
  }

  if(p.type==="drawGuess"){
   if(g?.id!=="draw"||g.phase!=="playing"||g.revealed||!g.guessers.includes(id)||g.guesses[id])return;
   const word=normalizeWord(p.word);
   if(!word)return;
   if(word!==normalizeWord(g.secretWord)){send({type:"ack",action:"drawGuess",status:"rejected",message:"Nog niet goed. Probeer nog eens!"});return}
   const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
   g.guesses[id]=true;g.results[id]=pts;
   // Punten pas bij de onthulling bijschrijven (zoals alle andere spellen),
   // anders missen dubbele punten/combo/badge deze ronde.
   g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
   ack("drawGuess","Goed geraden! Je verdient "+pts+" punten.");
   await this.autoReveal();
   return this.commit();
  }

  // Waar ligt dit? en de vijf extra-spellen leven in latere onderdelen.
  // Zonder deze doorverwijzing werden hun berichten stil genegeerd en
  // konden die zes spellen helemaal niet starten.
  if(typeof this.panoMessage==="function"&&await this.panoMessage(p,id,me,fail))return this.commit();
  if(typeof this.extraMessage==="function"&&await this.extraMessage(p,id,me,fail))return this.commit();
  if(typeof this.zatMessage==="function"&&await this.zatMessage(p,id,me,fail))return this.commit();

  if(!me.host)return;

  if(p.type==="globalSettings"){
   const x=p.settings||{},gl=this.data.settings.global;
   this.data.settings.global={goal:clamp(x.goal,100,100000,gl.goal),finishRule:x.finishRule==="game"?"game":"round",pointUnit:POINT_UNITS.includes(x.pointUnit)?x.pointUnit:"punten",visualTheme:THEMES.includes(x.visualTheme)?x.visualTheme:"royal",celebrations:x.celebrations==="off"?"off":"on"};
   return this.commit();
  }
  if(p.type==="gameSettings"){
   if(!ALL_GAME_IDS.includes(p.gameId))return;
   const x=p.config||{};
   this.data.settings.games[p.gameId]={timer:clamp(x.timer,5,600,DEFAULT_TIMERS[p.gameId]||40),rounds:clamp(x.rounds,1,20,ROUNDS[p.gameId]||5),mode:x.mode==="teams"?"teams":"individual",teams:this.cleanTeams(x.teams)};
   return this.commit();
  }
  if(p.type==="resetScores"){for(const x of Object.values(this.data.players)){x.score=0;x.credited=0}return this.commit()}
  if(p.type==="startGame"){
   if(!GAME_IDS.includes(p.gameId))return;
   if(g&&g.id!=="podium")return fail("Er loopt al een spel. Beëindig het eerst.");
   if(this.connectedIds().length<2)return fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   if(p.gameId==="higher")this.startHigher();
   else if(p.gameId==="geo")this.startGeo(0,shuffle(GEO_LOCATIONS.map((_,i)=>i)));
   else if(p.gameId==="draw")this.startDraw(0,null);
   else this.startEstimate(0,shuffle(ESTIMATE_QUESTIONS.map((_,i)=>i)));
   return this.commit();
  }
  if(p.type==="endGame"){if(this.goalReached())this.makePodium();else this.data.game=null;return this.commit()}
  if(p.type==="continue"){if(g?.id==="podium")this.data.game=null;return this.commit()}
  if(p.type==="nextQuestion"){
   if(g?.id!=="higher"||!g.revealed)return;
   if(this.goalDone()||g.round+1>=Math.min(g.deck.length,this.roundsFor("higher")))this.makePodium();else this.setHigherRound(g.round+1);
   return this.commit();
  }
  if(REVEAL.has(p.type)){
   if(g?.id===REVEAL.get(p.type)&&g.phase==="playing"&&!g.revealed)await this.revealCurrent();
   return this.commit();
  }
  if(NEXT.has(p.type)){
   const gid=NEXT.get(p.type);
   if(g?.id!==gid||!g.revealed)return;
   const n=g.round+1;
   if(this.goalDone()||n>=this.roundsFor(gid))this.makePodium();
   else if(gid==="geo")this.startGeo(n,g.order);
   else if(gid==="estimate")this.startEstimate(n,g.order);
   else this.startDraw(n,g);
   return this.commit();
  }
 }

 async leave(ws){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  const pl=this.data?.players?.[id];if(!pl)return;
  if(!this.ctx.getWebSockets().some(s=>s!==ws&&s.deserializeAttachment()?.id===id))pl.connected=false;
  const g=this.data.game;
  if(g?.id==="higher"&&g.phase==="briefing"&&this.allConnectedReady(g))this.beginHigher();
  await this.autoReveal();
  return this.commit();
 }

 async onAlarm(){
  await this.ready;
  const g=this.data?.game;
  if(!g||g.revealed||g.phase!=="playing")return;
  if(g.id==="geo"&&Date.now()<g.endsAt){
   g.clueStage=Math.min(2,g.clueStage+1);
   const d=g.endsAt-g.startedAt;
   g.nextClueAt=g.clueStage<2?g.startedAt+Math.ceil(d*(g.clueStage+1)/3):g.endsAt;
  }else await this.revealCurrent();
  return this.commit();
 }

 async commit(){await this.syncAlarm();await this.save();this.broadcast()}
 async syncAlarm(){
  const g=this.data.game;
  if(g&&g.phase==="playing"&&!g.revealed)await this.ctx.storage.setAlarm(g.id==="geo"?g.nextClueAt:g.endsAt);
  else await this.ctx.storage.deleteAlarm();
 }
 async save(){await this.ctx.storage.put("data",this.data)}
 connectedIds(){return Object.values(this.data.players).filter(p=>p.connected).map(p=>p.id)}
 allConnectedReady(g){const live=this.connectedIds();return live.length>0&&live.every(x=>g.ready[x])}
 timer(id){return clamp(this.data.settings.games[id]?.timer,5,600,DEFAULT_TIMERS[id]||40)}
 roundsFor(id){return clamp(this.data.settings.games[id]?.rounds,1,20,ROUNDS[id]||5)}
 goalReached(){return Object.values(this.data.players).some(p=>(p.score||0)>=this.data.settings.global.goal)}
 goalDone(){return this.data.settings.global.finishRule==="round"&&this.goalReached()}
 // Nieuw spel vanaf het podium terwijl het doel al bereikt was: scores
 // resetten, anders eindigt elk volgend spel na de eerste ronde opnieuw.
 freshStartIfNeeded(){
  if(this.data.game?.id!=="podium"||!this.goalReached())return;
  for(const x of Object.values(this.data.players)){x.score=0;x.credited=0}
 }
 addScore(pid,pts){const p=this.data.players[pid];if(p)p.score=(p.score||0)+pts}
 cleanTeams(t){const out={};for(const[k,v]of Object.entries(t||{}))if(this.data.players[k]&&(v==="A"||v==="B"))out[k]=v;return out}
 makePodium(){
  this.data.game={id:"podium",ranking:Object.values(this.data.players).sort((a,b)=>(b.score||0)-(a.score||0)).map(({id,name,avatar,color,score,connected})=>({id,name,avatar,color,score:score||0,connected:!!connected}))};
 }

 broadcast(extra){
  for(const ws of this.ctx.getWebSockets()){
   try{ws.send(JSON.stringify(extra??this.stateMessage(ws.deserializeAttachment()?.id)))}catch{}
  }
 }
 stateMessage(viewerId){
  const g=this.data.game?structuredClone(this.data.game):null;
  if(g){
   delete g.usedWords;delete g.order;
   if(g.id==="higher"){
    delete g.deck;
    if(!g.revealed){delete g.question.correct;delete g.question.explain}
   }
   if(g.id==="geo"&&!g.revealed){
    const own=g.guesses[viewerId];
    delete g.location;delete g.rawPoints;delete g.results;
    g.question.clues=g.question.clues.slice(0,g.clueStage+1);
    g.guesses=own?{[viewerId]:own}:{};
   }
   if(g.id==="estimate"&&!g.revealed){
    const own=g.guesses[viewerId];
    delete g.answer;delete g.explanation;
    g.guesses=own!=null?{[viewerId]:own}:{};
   }
   if(g.id==="draw"){
    if(!g.revealed&&viewerId!==g.drawerId)delete g.secretWord;
    g.strokes=this.strokes;
   }
  }
  return{type:"state",players:Object.values(this.data.players),settings:this.data.settings,game:g,gameStarted:!!this.data.gameStarted};
 }

 // ---------- Hoger of Lager ----------
 startHigher(){
  const deck=shuffle(HIGHER_ITEMS.map((_,i)=>i));
  this.data.game={id:"higher",phase:"briefing",round:0,total:Math.min(deck.length,this.roundsFor("higher")),deck,question:makeHigher(HIGHER_ITEMS[deck[0]]),answers:{},ready:{},participants:[],revealed:false,startedAt:null,endsAt:null};
 }
 beginHigher(){
  const g=this.data.game;
  g.phase="playing";g.participants=this.connectedIds();g.answers={};
  g.startedAt=Date.now();g.endsAt=g.startedAt+this.timer("higher")*1000;
 }
 setHigherRound(n){
  const g=this.data.game,startedAt=Date.now();
  this.data.game={...g,phase:"playing",round:n,question:makeHigher(HIGHER_ITEMS[g.deck[n]]),answers:{},participants:this.connectedIds(),revealed:false,startedAt,endsAt:startedAt+this.timer("higher")*1000};
 }
 revealHigher(){
  const g=this.data.game,cfg=this.data.settings.games.higher;
  g.revealed=true;
  if(cfg.mode==="teams"){
   const teams={};
   for(const pid of g.participants){(teams[cfg.teams?.[pid]||"A"]||=[]).push(pid)}
   for(const members of Object.values(teams)){
    const a=members.filter(x=>g.answers[x]==="A").length,b=members.filter(x=>g.answers[x]==="B").length;
    if(a!==b&&(a>b?"A":"B")===g.question.correct)for(const pid of members)this.addScore(pid,100);
   }
  }else for(const pid of g.participants)if(g.answers[pid]===g.question.correct)this.addScore(pid,100);
 }

 // ---------- Wereldraadsel ----------
 startGeo(round,order){
  const target=GEO_LOCATIONS[order[round]];
  const startedAt=Date.now(),endsAt=startedAt+this.timer("geo")*1000;
  this.data.game={id:"geo",phase:"playing",round,total:this.roundsFor("geo"),order,location:{...target},
   question:{clues:[`Deze plek ligt op het continent ${geoContinent(target.country)}.`,`Je zoekt in ${target.country}.`,target.clue],options:this.geoOptions(target)},
   participants:this.connectedIds(),guesses:{},rawPoints:{},results:{},clueStage:0,revealed:false,startedAt,endsAt,
   nextClueAt:startedAt+Math.ceil((endsAt-startedAt)/3)};
 }
 geoOptions(t){
  const cont=geoContinent(t.country);
  const far=GEO_LOCATIONS.filter(x=>x.name!==t.name&&distKm(x,t)>80);
  const near=shuffle(far.filter(x=>geoContinent(x.country)===cont));
  const rest=shuffle(far.filter(x=>geoContinent(x.country)!==cont));
  return shuffle([t.name,...[...near.slice(0,2),...rest].slice(0,3).map(x=>x.name)]);
 }
 revealGeo(){
  const g=this.data.game;
  g.revealed=true;g.results={};
  const personal={};
  for(const pid of g.participants){
   const pts=g.rawPoints[pid]||0,att=g.guesses[pid]||{};
   const win=Object.keys(att).find(k=>att[k]?.correct);
   personal[pid]=pts;
   g.results[pid]={points:pts,correct:pts>0,stage:win==null?null:Number(win)+1};
  }
  this.award(g,personal,this.data.settings.games.geo);
 }

 // ---------- Schat het! ----------
 startEstimate(round,order){
  const q=ESTIMATE_QUESTIONS[order[round]],startedAt=Date.now();
  this.data.game={id:"estimate",phase:"playing",round,total:this.roundsFor("estimate"),order,question:{prompt:q.prompt,unit:q.unit},answer:q.answer,explanation:q.explanation,
   participants:this.connectedIds(),guesses:{},results:{},revealed:false,startedAt,endsAt:startedAt+this.timer("estimate")*1000};
 }
 revealEstimate(){
  const g=this.data.game;
  g.revealed=true;g.results={};
  const personal={};
  for(const pid of g.participants){
   const guess=g.guesses[pid]??null,diff=guess==null?null:Math.abs(guess-g.answer);
   const err=guess==null?1:Math.min(1,diff/Math.max(1,Math.abs(g.answer)));
   const pts=guess==null?0:Math.round(1000*(1-err));
   personal[pid]=pts;
   g.results[pid]={guess,difference:diff,errorPercent:Math.round(err*10000)/100,points:pts};
  }
  this.award(g,personal,this.data.settings.games.estimate);
 }

 // ---------- Teken & Raad ----------
 startDraw(round,prev){
  const cfg=this.data.settings.games.draw,ids=this.connectedIds();
  let drawerId,guessers;
  if(cfg.mode==="teams"){
   const team=pid=>cfg.teams?.[pid]||"A",side=round%2===0?"A":"B";
   const cands=ids.filter(x=>team(x)===side),choices=cands.length?cands:ids;
   drawerId=choices[Math.floor(round/2)%choices.length];
   guessers=ids.filter(x=>team(x)!==side&&x!==drawerId);
  }else{
   drawerId=ids[round%ids.length];
   guessers=ids.filter(x=>x!==drawerId);
  }
  let used=prev?.usedWords||[];
  let words=DRAW_WORDS.filter(w=>!used.includes(w.word));
  if(!words.length){used=[];words=DRAW_WORDS}
  const w=words[Math.floor(Math.random()*words.length)];
  const startedAt=Date.now();
  this.strokes=[];
  this.data.game={id:"draw",phase:"playing",round,total:this.roundsFor("draw"),drawerId,guessers,secretWord:w.word,category:w.category,usedWords:[...used,w.word],
   participants:ids,guesses:{},results:{},drawerBonus:0,scored:false,revealed:false,startedAt,endsAt:startedAt+this.timer("draw")*1000};
 }

 revealDraw(){
  const g=this.data.game;
  g.revealed=true;
  if(g.scored)return;
  g.scored=true;
  for(const [pid,pts] of Object.entries(g.results||{}))this.addScore(pid,pts);
  if(g.drawerBonus)this.addScore(g.drawerId,g.drawerBonus);
 }

 // ---------- Gedeeld ----------
 award(g,personal,cfg={}){
  if(cfg.mode==="teams"){
   const teams={};
   for(const pid of g.participants){(teams[cfg.teams?.[pid]||"A"]||=[]).push(pid)}
   for(const members of Object.values(teams)){
    const earned=Math.round(members.reduce((s,pid)=>s+(personal[pid]||0),0)/members.length);
    for(const pid of members){this.addScore(pid,earned);g.results[pid]={...g.results[pid],points:earned,teamAverage:true}}
   }
  }else for(const pid of g.participants){
   this.addScore(pid,personal[pid]||0);
   g.results[pid]={...g.results[pid],points:personal[pid]||0};
  }
 }
 async autoReveal(){
  const g=this.data.game;
  if(!g||g.revealed||g.phase!=="playing")return;
  let pool,done;
  if(g.id==="higher"){pool=g.participants;done=x=>x in g.answers}
  else if(g.id==="estimate"){pool=g.participants;done=x=>x in g.guesses}
  else if(g.id==="geo"){
   // Iedereen heeft deze aanwijzing gebruikt (goed of fout)? Dan
   // meteen door naar de volgende hint in plaats van de timer
   // uitzitten; wie goed zat, blijft goed zitten (ronde E).
   const liveGeo=g.participants.filter(x=>this.data.players[x]?.connected);
   const stage=g.clueStage||0;
   if(liveGeo.length&&stage<2&&liveGeo.some(x=>!(g.rawPoints[x]>0))&&liveGeo.every(x=>g.rawPoints[x]>0||g.guesses[x]?.[stage])){
    g.clueStage=stage+1;
    const d=g.endsAt-g.startedAt;
    g.nextClueAt=g.clueStage<2?g.startedAt+Math.ceil(d*(g.clueStage+1)/3):g.endsAt;
    if(g.nextClueAt<=Date.now())g.nextClueAt=Date.now()+Math.ceil(d/3);
    return;
   }
   pool=g.participants;done=x=>g.rawPoints[x]>0||!!g.guesses[x]?.[2]}
  else if(g.id==="draw"){pool=g.guessers;done=x=>!!g.guesses[x]}
  else if(g.id==="pano"||["rekenen","stroop","spreuk","quiz","reflex"].includes(g.id)){pool=g.participants;done=x=>!!g.guesses[x]}
  else return;
  const live=pool.filter(x=>this.data.players[x]?.connected);
  if(live.length&&live.every(done))await this.revealCurrent();
 }
 async revealCurrent(){
  const g=this.data.game;
  if(!g||g.revealed)return;
  if(g.id==="higher")this.revealHigher();
  else if(g.id==="estimate")this.revealEstimate();
  else if(g.id==="geo")this.revealGeo();
  else if(g.id==="draw")this.revealDraw();
  else if(g.id==="pano")this.revealPano();
  else if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(g.id)&&typeof this.zatReveal==="function")this.zatReveal();
  else if(typeof this.extraReveal==="function")this.extraReveal();
  // Doel bereikt? Dan volgt het podium pas als de host na de onthulling
  // op "volgende" drukt (goalDone in de next-handlers), zodat spelers
  // eerst de uitslag en alle bonuspunten zien.
 }
}
// ============================================================
// FEESTHAL – modus "Waar ligt dit?" (360° foto + wereldkaart)
// Plak dit blok in feesthal-backend-v2.js DIRECT NA de sluitende } van
// `export class FeesthalRoom{...}` en vóór `export default{`.
// ============================================================

function cleanText(s){return String(s||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().slice(0,120)}

// Gecureerde locaties: alleen BUITEN op straat/plein/pad (Frank, 28-12:
// "plekken mogen niet in gebouwen, alleen op wegen"). Elke foto is
// handmatig gekozen uit Wikimedia Commons spherical panoramas en
// visueel gecontroleerd op een contactvel: grondniveau, buiten,
// geen interieurs, geen luchtfoto's/drone, geen kerken van binnen.
// De oude willekeurige zoekopdracht leverde o.a. een kamer met ramen op.
const PANO_PLEKKEN=[
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/e940ff96-715b-4a0d-a0b4-de994b679e89/sd.jpg",
  "lat": 52.090665,
  "lon": 5.121369,
  "name": "Domplein bij de Domtoren, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/e940ff96-715b-4a0d-a0b4-de994b679e89/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/f1008c51-ab6b-4f76-bc48-7ec95f7347df/sd.jpg",
  "lat": 52.093184,
  "lon": 5.118965,
  "name": "Neude, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/f1008c51-ab6b-4f76-bc48-7ec95f7347df/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/66452f88-6ec7-4665-ba3d-1a83536e1101/sd.jpg",
  "lat": 52.093256,
  "lon": 5.122986,
  "name": "Janskerkhof, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/66452f88-6ec7-4665-ba3d-1a83536e1101/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/f224bafb-9db2-46a5-99b2-7aa708a0bfaa/sd.jpg",
  "lat": 52.083499,
  "lon": 5.122674,
  "name": "Oudegracht bij Ledig Erf, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/f224bafb-9db2-46a5-99b2-7aa708a0bfaa/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/a2/2d/65/88/c166-4a4d-8330-f4e21592d5fb/sd.jpg",
  "lat": 51.441879,
  "lon": 5.478236,
  "name": "18 Septemberplein, Eindhoven",
  "credit": "Peter Bremer via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/a2/2d/65/88/c166-4a4d-8330-f4e21592d5fb/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/6a/d4/1f/fd/007b-46ce-887d-5d04718bc63c/sd.jpg",
  "lat": 51.440903,
  "lon": 5.480194,
  "name": "Dommelstraat, Eindhoven",
  "credit": "Peter Bremer via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/6a/d4/1f/fd/007b-46ce-887d-5d04718bc63c/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 3
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/66/d3/bd/40/1b98-4012-a152-3fb9c9358ede/sd.jpg",
  "lat": 51.449075,
  "lon": 5.454807,
  "name": "Beukenlaan, Strijp-S, Eindhoven",
  "credit": "Peter Bremer via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/66/d3/bd/40/1b98-4012-a152-3fb9c9358ede/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 3
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/76/54/12/c5/fa1c-4685-916d-5cdcbee27cb3/sd.jpg",
  "lat": 52.157577,
  "lon": 4.485496,
  "name": "Rapenburg, Leiden",
  "credit": "GrassWarrior via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/76/54/12/c5/fa1c-4685-916d-5cdcbee27cb3/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/6f/4f/b8/83/9030-4a8f-afd2-461a314ff81f/sd.jpg",
  "lat": 52.154726,
  "lon": 5.392397,
  "name": "Zuidsingel, Amersfoort",
  "credit": "AlbaireN via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/6f/4f/b8/83/9030-4a8f-afd2-461a314ff81f/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/639ea555-589c-41f1-9820-fb17f65ee320/sd.jpg",
  "lat": 50.838776,
  "lon": 5.686785,
  "name": "Mergelweg, Maastricht",
  "credit": "Eebie via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/639ea555-589c-41f1-9820-fb17f65ee320/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg/1920px-20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg",
  "lat": 52.686931,
  "lon": 7.021569,
  "name": "Schaapskooi Bargerveen bij Klazienaveen",
  "credit": "Wutsje (Commons)",
  "creditUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg/1920px-20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "nl",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg/1920px-20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg",
  "lat": 53.203469,
  "lon": 5.792453,
  "name": "Groeneweg bij Coulonhûs, Leeuwarden",
  "credit": "Wutsje (Commons)",
  "creditUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg/1920px-20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg/1920px-Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg",
  "lat": 51.904588,
  "lon": 4.486158,
  "name": "Wilhelminapier, Rotterdam",
  "credit": "tumblecow (Commons/Mapillary)",
  "creditUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg/1920px-Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2023_Timi%C8%99oara_-_Bulevardul_Regele_Ferdinand_%26_Pia%C8%9Ba_Victoriei_01.jpg/1920px-2023_Timi%C8%99oara_-_Bulevardul_Regele_Ferdinand_%26_Pia%C8%9Ba_Victoriei_01.jpg",
  "lat": 45.751092,
  "lon": 21.224417,
  "name": "Piața Victoriei, Timișoara (Roemenië)",
  "credit": "Chainwit.",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:2023_Timi%C8%99oara_-_Bulevardul_Regele_Ferdinand_%26_Pia%C8%9Ba_Victoriei_01.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Spherical_panorama_Blue_Bridge_St_James_Park_20250522.jpg/1920px-Spherical_panorama_Blue_Bridge_St_James_Park_20250522.jpg",
  "lat": 51.502354,
  "lon": -0.135223,
  "name": "Blue Bridge, St James's Park, Londen",
  "credit": "Domob",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Spherical_panorama_Blue_Bridge_St_James_Park_20250522.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Adliswil_Hauptplatz_panosphere_20200205.jpg/1920px-Adliswil_Hauptplatz_panosphere_20200205.jpg",
  "lat": 47.312584,
  "lon": 8.525112,
  "name": "Hauptplatz, Adliswil (Zwitserland)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Adliswil_Hauptplatz_panosphere_20200205.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Square_du_Vert-Galant_panosphere.jpg/1920px-Square_du_Vert-Galant_panosphere.jpg",
  "lat": 48.857503,
  "lon": 2.339925,
  "name": "Square du Vert-Galant, Parijs",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Square_du_Vert-Galant_panosphere.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Panoramic_Parliament_Square_Tbilisi.jpg/1920px-Panoramic_Parliament_Square_Tbilisi.jpg",
  "lat": 41.69706,
  "lon": 44.79886,
  "name": "Parlementsplein, Tbilisi (Georgië)",
  "credit": "Unrecognizablepineapple",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panoramic_Parliament_Square_Tbilisi.jpg",
  "license": "CC0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Oppeln-Rathaus-Aussen-vNorden-IMG_6080-5x5B-360x180G-PanoS-06-08-2024.jpg/1920px-Oppeln-Rathaus-Aussen-vNorden-IMG_6080-5x5B-360x180G-PanoS-06-08-2024.jpg",
  "lat": 50.6681,
  "lon": 17.9222,
  "name": "Marktplein bij het raadhuis, Opole (Polen)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Oppeln-Rathaus-Aussen-vNorden-IMG_6080-5x5B-360x180G-PanoS-06-08-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Bunzlau-Rathaus-Aussen-vOsten-IMG_6260-5x5B-360x180G-PanoS-07-08-2024.jpg/1920px-Bunzlau-Rathaus-Aussen-vOsten-IMG_6260-5x5B-360x180G-PanoS-07-08-2024.jpg",
  "lat": 51.26294,
  "lon": 15.56567,
  "name": "Marktplein bij het raadhuis, Bolesławiec (Polen)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bunzlau-Rathaus-Aussen-vOsten-IMG_6260-5x5B-360x180G-PanoS-07-08-2024.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Wurzen-Marktplatz-mRathaus-uBrunnen-IMG_8646-10x5B-360x180G-PanoS-31-08-2024.jpg/1920px-Wurzen-Marktplatz-mRathaus-uBrunnen-IMG_8646-10x5B-360x180G-PanoS-31-08-2024.jpg",
  "lat": 51.36982,
  "lon": 12.73555,
  "name": "Marktplatz, Wurzen (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Wurzen-Marktplatz-mRathaus-uBrunnen-IMG_8646-10x5B-360x180G-PanoS-31-08-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Leipzig-Nikolaikirchhof-vNordWest-IMG_2740-11x3B-360x180G-PanoS-10-10-2022.jpg/1920px-Leipzig-Nikolaikirchhof-vNordWest-IMG_2740-11x3B-360x180G-PanoS-10-10-2022.jpg",
  "lat": 51.34063,
  "lon": 12.37824,
  "name": "Nikolaikirchhof, Leipzig",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Leipzig-Nikolaikirchhof-vNordWest-IMG_2740-11x3B-360x180G-PanoS-10-10-2022.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Panor%C3%A1mica_360_-_2026_-_Balderas_-_06.jpg/1920px-Panor%C3%A1mica_360_-_2026_-_Balderas_-_06.jpg",
  "lat": 19.427654,
  "lon": -99.149387,
  "name": "Balderas, Mexico-Stad",
  "credit": "ProtoplasmaKid",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_360_-_2026_-_Balderas_-_06.jpg",
  "license": "CC BY 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Borna-Marktplatz-mit-Rathaus-IMG_0271-8x5B-360x180G-PanoS-22-09-2024.jpg/1920px-Borna-Marktplatz-mit-Rathaus-IMG_0271-8x5B-360x180G-PanoS-22-09-2024.jpg",
  "lat": 51.12347,
  "lon": 12.49745,
  "name": "Marktplatz, Borna (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Borna-Marktplatz-mit-Rathaus-IMG_0271-8x5B-360x180G-PanoS-22-09-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Leipzig-Nikischplatz-S%C3%BCd-Ecke-nSkulptur-IMG_2229-8x5B-360x180G-PanoS-26-10-2024.jpg/1920px-Leipzig-Nikischplatz-S%C3%BCd-Ecke-nSkulptur-IMG_2229-8x5B-360x180G-PanoS-26-10-2024.jpg",
  "lat": 51.33975,
  "lon": 12.36796,
  "name": "Nikischplatz, Leipzig",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Leipzig-Nikischplatz-S%C3%BCd-Ecke-nSkulptur-IMG_2229-8x5B-360x180G-PanoS-26-10-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Andernach-historisches_Rathaus-vOsten-IMG_6598-8x3B-360x180G-PanoS-18-06-2025.jpg/1920px-Andernach-historisches_Rathaus-vOsten-IMG_6598-8x3B-360x180G-PanoS-18-06-2025.jpg",
  "lat": 50.43977,
  "lon": 7.40038,
  "name": "Bij het historische raadhuis, Andernach (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Andernach-historisches_Rathaus-vOsten-IMG_6598-8x3B-360x180G-PanoS-18-06-2025.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Geringswalde-Markt-und-Rathaus-IMG_2947-14x3B-360x180G-PanoS-19-06-2021.jpg/1920px-Geringswalde-Markt-und-Rathaus-IMG_2947-14x3B-360x180G-PanoS-19-06-2021.jpg",
  "lat": 51.07673,
  "lon": 12.90332,
  "name": "Markt, Geringswalde (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Geringswalde-Markt-und-Rathaus-IMG_2947-14x3B-360x180G-PanoS-19-06-2021.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Panor%C3%A1mica_360_-_2026_-_Plaza_La_Conchita.jpg/1920px-Panor%C3%A1mica_360_-_2026_-_Plaza_La_Conchita.jpg",
  "lat": 19.347089,
  "lon": -99.158964,
  "name": "Plaza La Conchita, Mexico-Stad",
  "credit": "ProtoplasmaKid",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_360_-_2026_-_Plaza_La_Conchita.jpg",
  "license": "CC BY 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/360_panorama_Fountain_of_the_Fallen_Angel_Madrid_2026-08-15_05-06-50_1.jpg/1920px-360_panorama_Fountain_of_the_Fallen_Angel_Madrid_2026-08-15_05-06-50_1.jpg",
  "lat": 40.411042,
  "lon": -3.682441,
  "name": "Fontein van de Gevallen Engel, Madrid",
  "credit": "G. Edward Johnson",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360_panorama_Fountain_of_the_Fallen_Angel_Madrid_2026-08-15_05-06-50_1.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Ludwigslust-Schloss-und-Park-von-S%C3%BCden-IMG_6328%2B-8x3B-360x180G-PanoS-22-05-2022.jpg/1920px-Ludwigslust-Schloss-und-Park-von-S%C3%BCden-IMG_6328%2B-8x3B-360x180G-PanoS-22-05-2022.jpg",
  "lat": 53.32273,
  "lon": 11.48913,
  "name": "Slotpark, Ludwigslust (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Ludwigslust-Schloss-und-Park-von-S%C3%BCden-IMG_6328%2B-8x3B-360x180G-PanoS-22-05-2022.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Belfort_Castle_Spherical_Panorama.jpg/1920px-Belfort_Castle_Spherical_Panorama.jpg",
  "lat": 46.671131,
  "lon": 9.610307,
  "name": "Burcht Belfort (Zwitserland)",
  "credit": "Capricorn4049",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Belfort_Castle_Spherical_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Markkleeberg-Z%C3%B6bigker-Schloss-vOsten-IMG_3277-5x5B-360x180G-PanoS-25-06-2024.jpg/1920px-Markkleeberg-Z%C3%B6bigker-Schloss-vOsten-IMG_3277-5x5B-360x180G-PanoS-25-06-2024.jpg",
  "lat": 51.2671,
  "lon": 12.34972,
  "name": "Slot Zöbigker, Markkleeberg (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Markkleeberg-Z%C3%B6bigker-Schloss-vOsten-IMG_3277-5x5B-360x180G-PanoS-25-06-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Wien-Schloss-Sch%C3%B6nbrunn-Gro%C3%9Fes-Parterre-IMG_4005-5x5B-360x180G-PanoS-14-07-2024.jpg/1920px-Wien-Schloss-Sch%C3%B6nbrunn-Gro%C3%9Fes-Parterre-IMG_4005-5x5B-360x180G-PanoS-14-07-2024.jpg",
  "lat": 48.184,
  "lon": 16.31164,
  "name": "Schönbrunn, Wenen",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Wien-Schloss-Sch%C3%B6nbrunn-Gro%C3%9Fes-Parterre-IMG_4005-5x5B-360x180G-PanoS-14-07-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Waldenburg-Schloss-F%C3%BCrstenstein-Aussen-vNordOst-IMG_5570-5x5B-360x180G-PanoS-05-08-2024.jpg/1920px-Waldenburg-Schloss-F%C3%BCrstenstein-Aussen-vNordOst-IMG_5570-5x5B-360x180G-PanoS-05-08-2024.jpg",
  "lat": 50.84261,
  "lon": 16.29303,
  "name": "Slot Fürstenstein, Wałbrzych (Polen)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Waldenburg-Schloss-F%C3%BCrstenstein-Aussen-vNordOst-IMG_5570-5x5B-360x180G-PanoS-05-08-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Ahorntal-Rabenstein-Burg-Rabenstein-vNordWest-IMG_0881-8x5B-360x180G-PanoS-28-09-2024.jpg/1920px-Ahorntal-Rabenstein-Burg-Rabenstein-vNordWest-IMG_0881-8x5B-360x180G-PanoS-28-09-2024.jpg",
  "lat": 49.82253,
  "lon": 11.36997,
  "name": "Burcht Rabenstein, Ahorntal (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Ahorntal-Rabenstein-Burg-Rabenstein-vNordWest-IMG_0881-8x5B-360x180G-PanoS-28-09-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Tire_tracks_in_beach_in_the_early_morning%2C_Praia_D%27El_Rey%2C_Amoreira%2C_Portugal_julesvernex2.jpg/1920px-Tire_tracks_in_beach_in_the_early_morning%2C_Praia_D%27El_Rey%2C_Amoreira%2C_Portugal_julesvernex2.jpg",
  "lat": 39.380888,
  "lon": -9.310308,
  "name": "Strand Praia D'El Rey, Portugal",
  "credit": "Jules Verne Times Two",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Tire_tracks_in_beach_in_the_early_morning,_Praia_D%27El_Rey,_Amoreira,_Portugal_julesvernex2.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg/1920px-Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg",
  "lat": 51.32217,
  "lon": 12.39564,
  "name": "Bij de Nationale Bibliotheek, Leipzig",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Machern-Schloss-vom-Vorplatz-IMG_6695-7x3B-360x180G-PanoS-04-07-2023.jpg/1920px-Machern-Schloss-vom-Vorplatz-IMG_6695-7x3B-360x180G-PanoS-04-07-2023.jpg",
  "lat": 51.36085,
  "lon": 12.63068,
  "name": "Slotplein, Machern (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Machern-Schloss-vom-Vorplatz-IMG_6695-7x3B-360x180G-PanoS-04-07-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Wermsdorf-Schloss-Hubertusburg-Schlosshof-IMG_6896-9x3B-360x180G-PanoS-14-07-2023.jpg/1920px-Wermsdorf-Schloss-Hubertusburg-Schlosshof-IMG_6896-9x3B-360x180G-PanoS-14-07-2023.jpg",
  "lat": 51.27721,
  "lon": 12.94049,
  "name": "Slot Hubertusburg, Wermsdorf (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Wermsdorf-Schloss-Hubertusburg-Schlosshof-IMG_6896-9x3B-360x180G-PanoS-14-07-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Trebsen-Mulde-Schloss-und-Rittergut-IMG_7211-8x3B-360x180G-PanoS-22-07-2023.jpg/1920px-Trebsen-Mulde-Schloss-und-Rittergut-IMG_7211-8x3B-360x180G-PanoS-22-07-2023.jpg",
  "lat": 51.29042,
  "lon": 12.75687,
  "name": "Slot Trebsen aan de Mulde (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Trebsen-Mulde-Schloss-und-Rittergut-IMG_7211-8x3B-360x180G-PanoS-22-07-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bad-Liebenstein-Schloss-Altenstein-vS%C3%BCdOst-IMG_8615-9x3B-360x180G-PanoS-20-08-2023.jpg/1920px-Bad-Liebenstein-Schloss-Altenstein-vS%C3%BCdOst-IMG_8615-9x3B-360x180G-PanoS-20-08-2023.jpg",
  "lat": 50.83484,
  "lon": 10.34963,
  "name": "Slot Altenstein, Bad Liebenstein (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bad-Liebenstein-Schloss-Altenstein-vS%C3%BCdOst-IMG_8615-9x3B-360x180G-PanoS-20-08-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Bad-Muskau-Neues-Schloss-von-der-Schlosswiese-IMG_4247-11x3B-360x180G-PanoS-07-05-2023.jpg/1920px-Bad-Muskau-Neues-Schloss-von-der-Schlosswiese-IMG_4247-11x3B-360x180G-PanoS-07-05-2023.jpg",
  "lat": 51.54751,
  "lon": 14.72417,
  "name": "Slotpark, Bad Muskau (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bad-Muskau-Neues-Schloss-von-der-Schlosswiese-IMG_4247-11x3B-360x180G-PanoS-07-05-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/T%C3%BCrlersee_panosphere_20200730.jpg/1920px-T%C3%BCrlersee_panosphere_20200730.jpg",
  "lat": 47.272613,
  "lon": 8.500982,
  "name": "Türlersee (Zwitserland)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:T%C3%BCrlersee_panosphere_20200730.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Grossm%C3%BCnster_Zwingliplatz_panosphere_20210709.jpg/1920px-Grossm%C3%BCnster_Zwingliplatz_panosphere_20210709.jpg",
  "lat": 47.37047,
  "lon": 8.544144,
  "name": "Zwingliplatz, Zürich",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Grossm%C3%BCnster_Zwingliplatz_panosphere_20210709.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Loipersdorf_Krafth%C3%BCgel_panosphere_20210721.jpg/1920px-Loipersdorf_Krafth%C3%BCgel_panosphere_20210721.jpg",
  "lat": 46.986215,
  "lon": 16.112365,
  "name": "Krafthügel, Loipersdorf (Oostenrijk)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Loipersdorf_Krafth%C3%BCgel_panosphere_20210721.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Eisenerz_Bergmannsplatz_panosphere_20210723.jpg/1920px-Eisenerz_Bergmannsplatz_panosphere_20210723.jpg",
  "lat": 47.541486,
  "lon": 14.888244,
  "name": "Bergmannsplatz, Eisenerz (Oostenrijk)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Eisenerz_Bergmannsplatz_panosphere_20210723.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Inverlochy_Castle_panosphere_20211023.jpg/1920px-Inverlochy_Castle_panosphere_20211023.jpg",
  "lat": 56.832277,
  "lon": -5.082364,
  "name": "Inverlochy Castle, Schotland",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Inverlochy_Castle_panosphere_20211023.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Z%C3%BCrich_Schanzengraben_Sihl_panosphere_20220503.jpg/1920px-Z%C3%BCrich_Schanzengraben_Sihl_panosphere_20220503.jpg",
  "lat": 47.376574,
  "lon": 8.536055,
  "name": "Schanzengraben, Zürich",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Z%C3%BCrich_Schanzengraben_Sihl_panosphere_20220503.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Paros_New_Golden_Beach_South_Panosphere_20250830.jpg/1920px-Paros_New_Golden_Beach_South_Panosphere_20250830.jpg",
  "lat": 37.012548,
  "lon": 25.24845,
  "name": "New Golden Beach, Paros (Griekenland)",
  "credit": "Domob",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Paros_New_Golden_Beach_South_Panosphere_20250830.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Bern_Bundesplatz_panosphere_20211007.jpg/1920px-Bern_Bundesplatz_panosphere_20211007.jpg",
  "lat": 46.946988,
  "lon": 7.443977,
  "name": "Bundesplatz, Bern",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bern_Bundesplatz_panosphere_20211007.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Scheveningen_Pier_panorama_-_2013-11-18.jpg/1920px-Scheveningen_Pier_panorama_-_2013-11-18.jpg",
  "lat": 52.116944,
  "lon": 4.281389,
  "name": "Strand en Pier, Scheveningen",
  "credit": "Wvdp",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Scheveningen_Pier_panorama_-_2013-11-18.jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Harderwijk_harbour_2018_-_360_panorama.jpg/1920px-Harderwijk_harbour_2018_-_360_panorama.jpg",
  "lat": 52.351461,
  "lon": 5.614181,
  "name": "Nieuwe haven, Harderwijk",
  "credit": "Wvdp",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Harderwijk_harbour_2018_-_360_panorama.jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Buikslotermeerplein_-_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Buikslotermeerplein_-_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.40011,
  "lon": 4.93352,
  "name": "Buikslotermeerplein, Amsterdam-Noord",
  "credit": "Greg Zaal via Poly Haven",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Buikslotermeerplein_-_Panorama_(Greg_Zaal_via_Poly_Haven).jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Museumplein_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Museumplein_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.35733,
  "lon": 4.88068,
  "name": "Museumplein, Amsterdam",
  "credit": "Greg Zaal via Poly Haven",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Museumplein_%E2%80%93_Panorama_(Greg_Zaal_via_Poly_Haven).jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Tears_of_steel_bridge_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Tears_of_steel_bridge_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.36178,
  "lon": 4.89606,
  "name": "Grachtenbrug, Amsterdam",
  "credit": "Greg Zaal via Poly Haven",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Tears_of_steel_bridge_%E2%80%93_Panorama_(Greg_Zaal_via_Poly_Haven).jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Hermesplantsoen_Photosphere.jpg/1920px-Hermesplantsoen_Photosphere.jpg",
  "lat": 51.917182,
  "lon": 4.472695,
  "name": "Hermesplantsoen, Rotterdam",
  "credit": "Vera de Kok",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Hermesplantsoen_Photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Oudekerkplein_%2839618702055%29.jpg/1920px-Oudekerkplein_%2839618702055%29.jpg",
  "lat": 52.37393,
  "lon": 4.89827,
  "name": "Oudekerksplein, Amsterdam",
  "credit": "Jam Willem Doormembal from Amsterdam Haarlem Nederland",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Oudekerkplein_%2839618702055%29.jpg",
  "license": "CC BY 2.0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sunny_vondelpark_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Sunny_vondelpark_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.356555,
  "lon": 4.857156,
  "name": "Vondelpark, Amsterdam",
  "credit": "Greg Zaal",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Sunny_vondelpark_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Van_Hallbrug_360_-_Mapillary_%28j5Tc0x-g8YqAchlnMx6ucQ%29.jpg/1920px-Van_Hallbrug_360_-_Mapillary_%28j5Tc0x-g8YqAchlnMx6ucQ%29.jpg",
  "lat": 52.378995,
  "lon": 4.872962,
  "name": "Van Hallbrug, Amsterdam",
  "credit": "amsterdam @ Mapillary.com",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Van_Hallbrug_360_-_Mapillary_%28j5Tc0x-g8YqAchlnMx6ucQ%29.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Buyskade_360_-_Mapillary_%28-b2-wA40WV6hlgaLwDbn4w%29.jpg/1920px-Buyskade_360_-_Mapillary_%28-b2-wA40WV6hlgaLwDbn4w%29.jpg",
  "lat": 52.376899,
  "lon": 4.870695,
  "name": "Buyskade, Amsterdam",
  "credit": "amsterdam @ Mapillary.com",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Buyskade_360_-_Mapillary_%28-b2-wA40WV6hlgaLwDbn4w%29.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Groen_van_Prinstererstraat_360_-_Mapillary_%282D8lQX5bLleRenYuVgXw2Q%29.jpg/1920px-Groen_van_Prinstererstraat_360_-_Mapillary_%282D8lQX5bLleRenYuVgXw2Q%29.jpg",
  "lat": 52.383287,
  "lon": 4.872227,
  "name": "Groen van Prinstererstraat, Amsterdam",
  "credit": "amsterdam @ Mapillary.com",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Groen_van_Prinstererstraat_360_-_Mapillary_%282D8lQX5bLleRenYuVgXw2Q%29.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Mapillary_%281182281332807743%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H44M37S630.jpg/1920px-Mapillary_%281182281332807743%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H44M37S630.jpg",
  "lat": 51.905477,
  "lon": 4.486786,
  "name": "Kop van Zuid, Rotterdam",
  "credit": "tumblecow",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Mapillary_%281182281332807743%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H44M37S630.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Mapillary_%28958328602646936%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H43M25S858.jpg/1920px-Mapillary_%28958328602646936%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H43M25S858.jpg",
  "lat": 51.907182,
  "lon": 4.491628,
  "name": "Bij de Erasmusbrug, Rotterdam",
  "credit": "tumblecow",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Mapillary_%28958328602646936%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H43M25S858.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Parc_de_Belleville%2C_Paris_June_2007.jpg/1920px-Parc_de_Belleville%2C_Paris_June_2007.jpg",
  "lat": 48.871578,
  "lon": 2.384017,
  "name": "Parc de Belleville, Parijs",
  "credit": "Alexandre Duret-Lutz from Paris, France",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Parc_de_Belleville%2C_Paris_June_2007.jpg",
  "license": "CC BY-SA 2.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Alte_Nationalgalerie%2C_Berlin-Mitte%2C_360_Grad_Panorama%2C_160101%2C_ako.jpg/1920px-Alte_Nationalgalerie%2C_Berlin-Mitte%2C_360_Grad_Panorama%2C_160101%2C_ako.jpg",
  "lat": 52.520433,
  "lon": 13.399413,
  "name": "Alte Nationalgalerie, Berlijn",
  "credit": "Ansgar Koreng",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie%2C_Berlin-Mitte%2C_360_Grad_Panorama%2C_160101%2C_ako.jpg",
  "license": "CC BY-SA 3.0 de",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Amphiteater_im_Mauerpark%2C_Berlin%2C_360x180%2C_1705280617%2C_ako.jpg/1920px-Amphiteater_im_Mauerpark%2C_Berlin%2C_360x180%2C_1705280617%2C_ako.jpg",
  "lat": 52.54288,
  "lon": 13.403272,
  "name": "Mauerpark, Berlijn",
  "credit": "Ansgar Koreng",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Amphiteater_im_Mauerpark%2C_Berlin%2C_360x180%2C_1705280617%2C_ako.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Bielefeld_Jahnplatz_Panorama.jpg/1920px-Bielefeld_Jahnplatz_Panorama.jpg",
  "lat": 52.02295,
  "lon": 8.532992,
  "name": "Jahnplatz, Bielefeld (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bielefeld_Jahnplatz_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Braunschweig_Burgplatz_Panorama.jpg/1920px-Braunschweig_Burgplatz_Panorama.jpg",
  "lat": 52.264646,
  "lon": 10.523707,
  "name": "Burgplatz, Braunschweig (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Braunschweig_Burgplatz_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Museumshafen_Leer_Panorama.jpg/1920px-Museumshafen_Leer_Panorama.jpg",
  "lat": 53.226014,
  "lon": 7.451172,
  "name": "Haven van Leer (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Museumshafen_Leer_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Mercatorbrunnen_Duisburg_Panorama.jpg/1920px-Mercatorbrunnen_Duisburg_Panorama.jpg",
  "lat": 51.435304,
  "lon": 6.761548,
  "name": "Mercatorfontein, Duisburg (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Mercatorbrunnen_Duisburg_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/360_photos_of_upper_Malm%C3%B6_-_Stortorget.jpg/1920px-360_photos_of_upper_Malm%C3%B6_-_Stortorget.jpg",
  "lat": 55.606264,
  "lon": 13.000884,
  "name": "Stortorget, Malmö (Zweden)",
  "credit": "Rose Abrams",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360_photos_of_upper_Malm%C3%B6_-_Stortorget.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/360_photos_of_upper_Malm%C3%B6_-_Lilla_Torg_1.jpg/1920px-360_photos_of_upper_Malm%C3%B6_-_Lilla_Torg_1.jpg",
  "lat": 55.60519,
  "lon": 12.99883,
  "name": "Lilla Torg, Malmö (Zweden)",
  "credit": "Rose Abrams",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360_photos_of_upper_Malm%C3%B6_-_Lilla_Torg_1.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Riksbron_panorama_i_novemberregn.jpg/1920px-Riksbron_panorama_i_novemberregn.jpg",
  "lat": 59.328096,
  "lon": 18.070129,
  "name": "Riksbron, Stockholm",
  "credit": "LA2",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Riksbron_panorama_i_novemberregn.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Main_Square_in_Bratislava.jpg/1920px-Main_Square_in_Bratislava.jpg",
  "lat": 48.1435,
  "lon": 17.108194,
  "name": "Hoofdplein, Bratislava (Slowakije)",
  "credit": "Georgy Palpurin ShareBulgaria team",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Main_Square_in_Bratislava.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Aldara_parks.jpg/1920px-Aldara_parks.jpg",
  "lat": 57.004167,
  "lon": 24.123333,
  "name": "Aldara-park, Riga (Letland)",
  "credit": "U.Bardins",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Aldara_parks.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Jelgava_Palace.jpg/1920px-Jelgava_Palace.jpg",
  "lat": 56.655556,
  "lon": 23.732778,
  "name": "Paleis van Jelgava (Letland)",
  "credit": "U. Bardins",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Jelgava_Palace.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Lademoen_park_A_Buen_360.jpg/1920px-Lademoen_park_A_Buen_360.jpg",
  "lat": 63.43667,
  "lon": 10.42629,
  "name": "Lademoenpark, Trondheim (Noorwegen)",
  "credit": "Asbjørn",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Lademoen_park_A_Buen_360.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/360%C2%B0_Krizisce_Areh_-_Ruse_-_Sumik_-_panoramio.jpg/1920px-360%C2%B0_Krizisce_Areh_-_Ruse_-_Sumik_-_panoramio.jpg",
  "lat": 46.483078,
  "lon": 15.445477,
  "name": "Boskruising bij Areh (Slovenië)",
  "credit": "Miha Kukovec",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360%C2%B0_Krizisce_Areh_-_Ruse_-_Sumik_-_panoramio.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Biebricher_Rheinufer%2C_Wiesbaden%2C_360x180%2C_160409%2C_ako.jpg/1920px-Biebricher_Rheinufer%2C_Wiesbaden%2C_360x180%2C_160409%2C_ako.jpg",
  "lat": 50.037383,
  "lon": 8.231227,
  "name": "Rijnoever bij Biebrich, Wiesbaden (Duitsland)",
  "credit": "Ansgar Koreng",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Biebricher_Rheinufer%2C_Wiesbaden%2C_360x180%2C_160409%2C_ako.jpg",
  "license": "CC BY-SA 3.0 de",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/2017-03-24_164625_Flemendorf_St.-Marien-Kirche_mit_Friedhof.jpg/1920px-2017-03-24_164625_Flemendorf_St.-Marien-Kirche_mit_Friedhof.jpg",
  "lat": 54.332659,
  "lon": 12.797908,
  "name": "Kerk van Flemendorf (Duitsland)",
  "credit": "Tim Rademacher",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:2017-03-24_164625_Flemendorf_St.-Marien-Kirche_mit_Friedhof.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Boston_Public_Library_courtyard_photosphere.jpg/1920px-Boston_Public_Library_courtyard_photosphere.jpg",
  "lat": 42.349514,
  "lon": -71.077447,
  "name": "Binnenhof openbare bibliotheek, Boston (VS)",
  "credit": "Sdkb",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Boston_Public_Library_courtyard_photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Entrance_of_Page_Museum_-_panoramio.jpg/1920px-Entrance_of_Page_Museum_-_panoramio.jpg",
  "lat": 34.063643,
  "lon": -118.355437,
  "name": "Ingang Page Museum, Los Angeles (VS)",
  "credit": "Greg Gebhardt",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Entrance_of_Page_Museum_-_panoramio.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Spherical_panorama_of_a_snowbound_street_in_Limoilou.jpg/1920px-Spherical_panorama_of_a_snowbound_street_in_Limoilou.jpg",
  "lat": 46.826,
  "lon": -71.229,
  "name": "Besneeuwde straat in Limoilou, Québec (Canada)",
  "credit": "Wilfredo Rodríguez (Wilfredor)",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Spherical_panorama_of_a_snowbound_street_in_Limoilou.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Panorama_view_near_the_animal_nursery%2C_at_Bestbrook_Mountain_Resort_in_July_2018.jpg/1920px-Panorama_view_near_the_animal_nursery%2C_at_Bestbrook_Mountain_Resort_in_July_2018.jpg",
  "lat": -28.059213,
  "lon": 152.299723,
  "name": "Bestbrook-boerderij, Queensland (Australië)",
  "credit": "JasonHK",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panorama_view_near_the_animal_nursery%2C_at_Bestbrook_Mountain_Resort_in_July_2018.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/-arya-_Ci_Manuk_river_Kali_Cimanuk_PANO.jpg/1920px--arya-_Ci_Manuk_river_Kali_Cimanuk_PANO.jpg",
  "lat": -6.504008,
  "lon": 108.320605,
  "name": "Oever van de Ci Manuk, West-Java (Indonesië)",
  "credit": "Aris riyanto",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:-arya-_Ci_Manuk_river_Kali_Cimanuk_PANO.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Endicott_College_Mingo_Beach_photosphere.jpg/1920px-Endicott_College_Mingo_Beach_photosphere.jpg",
  "lat": 42.550467,
  "lon": -70.840567,
  "name": "Mingo Beach, Beverly (VS)",
  "credit": "Sdkb",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Endicott_College_Mingo_Beach_photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Gallaudet_Mall_photosphere.jpg/1920px-Gallaudet_Mall_photosphere.jpg",
  "lat": 38.906342,
  "lon": -76.994264,
  "name": "Gallaudet-campus, Washington DC (VS)",
  "credit": "Sdkb",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Gallaudet_Mall_photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Soldiers_and_Sailors_Memorial_Arch_Panorama_-_North_Face.jpg/1920px-Soldiers_and_Sailors_Memorial_Arch_Panorama_-_North_Face.jpg",
  "lat": 41.765775,
  "lon": -72.680022,
  "name": "Soldiers and Sailors Memorial Arch, Hartford (VS)",
  "credit": "0x0077BE",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Soldiers_and_Sailors_Memorial_Arch_Panorama_-_North_Face.jpg",
  "license": "CC0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Cloudland_Canyon_Photosphere_-_panoramio.jpg/1920px-Cloudland_Canyon_Photosphere_-_panoramio.jpg",
  "lat": 34.835335,
  "lon": -85.480464,
  "name": "Cloudland Canyon, Georgia (VS)",
  "credit": "Allen Lyons",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Cloudland_Canyon_Photosphere_-_panoramio.jpg",
  "license": "CC BY 3.0",
  "regio": "wereld",
  "niveau": 3
 }
];

// Modi (ronde C): Nederland / Europa / Wereld + niveau.
// Nederland heeft nog weinig echte 360°-buitenfoto's op Commons,
// dus de NL-modus vult aan met de dichtstbijzijnde plekken over de
// grens (eerst België/Duitsland-kant), gescoord op NL-schaal en
// met de kaart startend op Nederland. Zodra er meer NL-plekken
// gecureerd zijn, schuiven die vanzelf vooraan.
const PANO_MODI={
 nl:{label:"🇳🇱 Nederland",schaalKm:60,kaart:[[52.15,5.3],7]},
 europa:{label:"🇪🇺 Europa",schaalKm:700,kaart:[[50.5,10],4]},
 wereld:{label:"🌍 Wereld",schaalKm:2500,kaart:[[20,0],2]},
};
const PANO_NL_CENTRUM={lat:52.15,lon:5.3};
function panoPool(modus,niveau){
 const niveaus={makkelijk:[1,2],normaal:[1,2,3],moeilijk:[2,3]}[niveau]||[1,2,3];
 let pool=PANO_PLEKKEN.filter(x=>niveaus.includes(x.niveau||2));
 if(modus==="nl"){
  const nl=shuffle(pool.filter(x=>x.regio==="nl"));
  const grens=pool.filter(x=>x.regio!=="nl")
   .sort((a,b)=>distKm(a,PANO_NL_CENTRUM)-distKm(b,PANO_NL_CENTRUM));
  // NL-plekken vooraan (geschud), daarna dichtstbijzijnde grensplekken
  // in een geschudde kopgroep zodat het niet elke avond dezelfde is.
  return [...nl,...shuffle(grens.slice(0,14)),...grens.slice(14)];
 }
 if(modus==="europa")return shuffle(pool.filter(x=>x.regio!=="wereld"));
 // Wereld gestratificeerd: echt wereldwijd, niet 88% Europa.
 // Niveau verbreden binnen regio wereld (makkelijk had 0 wereld).
 const wereld=shuffle(PANO_PLEKKEN.filter(x=>x.regio==="wereld"));
 const europa=shuffle(pool.filter(x=>x.regio==="europa"));
 const nl=shuffle(pool.filter(x=>x.regio==="nl"));
 const patroon=[wereld,europa,wereld,nl,europa];
 const uit=[];let i=0;
 while(uit.length<PANO_PLEKKEN.length){
  const rij=patroon[i%patroon.length];i++;
  if(rij.length)uit.push(rij.shift());
  if(!wereld.length&&!europa.length&&!nl.length)break;
 }
 return uit;
}
async function fetchPanoDeck(n,modus="wereld",niveau="normaal"){
 // Alleen gecureerde buitenplekken, nooit twee keer dezelfde.
 let deck=panoPool(modus,niveau).slice(0,Math.max(1,n));
 if(deck.length<Math.max(1,n)){ // niveau te smal: verbreed
  const extra=shuffle(PANO_PLEKKEN.filter(x=>!deck.includes(x)));
  deck=[...deck,...extra].slice(0,Math.max(1,n));
 }
 return deck;
}
const panoImgKlein=img=>String(img).replace("/1920px-","/1280px-"); // Wikimedia staat alleen standaard thumb-breedtes toe (2048/1024 geven 400)

// Server-methoden voor de nieuwe modus. Geheime antwoorden blijven in geheugen, niet in de opslag.
Object.assign(FeesthalRoom.prototype,{
 async panoMessage(p,id,me,fail){
  const g=this.data.game;
  if(!this.pano)this.pano={deck:[],answer:null,guesses:{}};
  if(p.type==="startGame"&&p.gameId==="pano"){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   // Alleen oefenen mag ook (GeoGuessr kan solo); met meer spelers is het een wedstrijd.
   if(this.connectedIds().length<1){fail("Er is nog niemand verbonden.");return true}
   const rcKeuze=this.data.rc||{};
   const modus=PANO_MODI[rcKeuze.panoModus]?rcKeuze.panoModus:"wereld";
   const deck=await fetchPanoDeck(this.roundsFor("pano"),modus,rcKeuze.panoNiveau);
   if(deck.length<this.roundsFor("pano")){fail("Er konden geen geschikte 360°-foto's worden geladen. Probeer het zo nog eens.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.pano={deck,answer:null,guesses:{},modus};
   this.panoSetRound(0);
   return true;
  }
  if(p.type==="panoGuess"){
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const lat=Number(p.lat),lon=Number(p.lng);
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return true;
   this.pano.guesses[id]={lat,lon};
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="panoGeladen"){
   // Klok start als alle verbonden deelnemers beeld hebben
   // (of de laadbuffer op is): trage telefoon/beginner verliest
   // geen speeltijd aan laden of uitleg lezen.
   if(g?.id==="pano"&&g.phase==="playing"&&!g.revealed&&!g.klokGestart&&g.participants.includes(id)){
    g.geladen=g.geladen||{};g.geladen[id]=true;
    const nu=Date.now();
    const live=g.participants.filter(x=>this.data.players[x]?.connected);
    if(nu>=g.laadTot||live.every(x=>g.geladen[x])){
     g.klokGestart=true;
     // Plus-tijd van de host blijft staan.
     g.endsAt=Math.max(g.endsAt||0,nu+this.timer("pano")*1000);
     if(nu<g.laadTot&&live.every(x=>g.geladen[x]))
      g.endsAt=Math.max(nu+this.timer("pano")*1000,
       (g.endsAt||0)-Math.max(0,g.laadTot-nu));
    }
   }
   return true;
  }
  if(!me.host)return false;
  if(p.type==="panoFotoKapot"){
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed)return true;
   if(Object.keys(g.guesses||{}).length){fail("Er staat al een pin vast, deze foto kan niet meer worden overgeslagen.");return true}
   const gebruikt=new Set(this.pano.deck.map(x=>x.img));
   const vervanger=panoPool(this.pano.modus||"wereld",this.data.rc?.panoNiveau).find(x=>!gebruikt.has(x.img));
   if(!vervanger){fail("Geen vervangende foto gevonden.");return true}
   this.pano.deck[g.round]=vervanger;
   this.meerSay?.("📷 Kapotte foto overgeslagen, nieuwe locatie geladen.");
   this.panoSetRound(g.round);
   return true;
  }
  if(p.type==="panoReveal"){
   if(g?.id==="pano"&&g.phase==="playing"&&!g.revealed)await this.revealCurrent();
   return true;
  }
  if(p.type==="nextPano"){
   if(g?.id==="pano"&&g.revealed){
    if(this.goalDone()||g.round+1>=this.roundsFor("pano"))this.makePodium();
    else this.panoSetRound(g.round+1);
   }
   return true;
  }
  return false;
 },
 panoSetRound(n){
  const item=this.pano.deck[n];
  this.pano.answer=item;this.pano.guesses={};
  const startedAt=Date.now();
  this.data.game={id:"pano",phase:"playing",round:n,total:this.roundsFor("pano"),modus:this.pano.modus||"wereld",
   current:{img:panoImgKlein(item.img),imgHoog:item.img,niveau:item.niveau||2,
    // Echte Street View (Google Maps Embed API, gratis) zodra er een
    // sleutel in de Worker-env staat; zonder sleutel foto-fallback.
    streetviewUrl:this.env?.GOOGLE_MAPS_API_KEY?
     "https://www.google.com/maps/embed/v1/streetview?key="+
     encodeURIComponent(this.env.GOOGLE_MAPS_API_KEY)+
     "&location="+item.lat+","+item.lon+"&heading=0&pitch=0&fov=90":null},guesses:{},results:{},revealed:false,participants:this.connectedIds(),startedAt,klokGestart:false,laadTot:startedAt+15000,endsAt:startedAt+15000+this.timer("pano")*1000/*laadbuffer: klok start pas als foto er is (panoGeladen), max 15s wachten*/};
 },
 revealPano(){
  const g=this.data.game,a=this.pano?.answer;
  g.revealed=true;g.results={};
  // Volgende locatie alvast laten preloaden tijdens de onthulling
  // (alleen de foto, geen coördinaten).
  const volgende=this.pano.deck[g.round+1];
  if(volgende)g.volgendeImg=panoImgKlein(volgende.img);
  if(!a)return;
  g.answer={lat:a.lat,lon:a.lon,name:a.name,credit:a.credit,creditUrl:a.creditUrl,license:a.license};
  const personal={};
  for(const pid of g.participants){
   const gs=this.pano.guesses[pid],km=gs?distKm(gs,a):null;
   const schaal=(PANO_MODI[g.modus]||PANO_MODI.wereld).schaalKm;
   const geoPts=gs?Math.round(5000*Math.exp(-km/schaal)):0;
   const pts=Math.round(geoPts/5);
   personal[pid]=pts;
   g.results[pid]={km:km==null?null:Math.round(km*10)/10,lat:gs?gs.lat:null,lon:gs?gs.lon:null,points:pts,geoPoints:geoPts};
  }
  this.award(g,personal,this.data.settings.games.pano);
 }
});

// ---------- Browserkant: draait in de pagina via /pano.js ----------
function panoClient(){
 // Eén melding per ronde; server commit alleen bij klokstart.
 const meldingen=new Set();window.__fhPanoMeldingen=meldingen;
 function meldGeladen(){
  const sleutel=P?P.key:"?";
  if(meldingen.has(sleutel))return;
  meldingen.add(sleutel);
  try{send("panoGeladen")}catch(e){meldingen.delete(sleutel)}
 }
 // CDN-fallbacks (Frank, 28-12: zwart beeld op Opera). Eén CDN die
 // 403 geeft mag nooit meer panorama én kaart tegelijk slopen:
 // elke bibliotheek probeert meerdere bronnen en kaart/panorama
 // laden onafhankelijk van elkaar.
 const LIBS={
  leafletCss:["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
   "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
   "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"],
  leafletJs:["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
   "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
   "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"],
  pannellumCss:["https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/pannellum.css",
   "https://unpkg.com/pannellum@2.5.6/build/pannellum.css",
   "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"],
  pannellumJs:["https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/pannellum.js",
   "https://unpkg.com/pannellum@2.5.6/build/pannellum.js",
   "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"]
 };

 // Om-en-om groot (Frank, 28-12): wat je bedient wordt groot, de
 // andere wordt een thumbnail rechtsonder. Tik op de thumbnail of
 // op de wisselknop om te wisselen. Zoals GeoGuessr op mobiel.
 if(!document.getElementById("panoStijl")){
  const pst=document.createElement("style");pst.id="panoStijl";
  pst.textContent=`
  html body[data-ingame] #gameContent>#panoStage{flex:1 1 0!important;min-height:210px!important;position:relative;margin-top:6px}
  .pano-vak{position:absolute;top:0;left:0;width:100%;height:100%;border-radius:16px;overflow:hidden;background:#0c0e15;
   transition:top .38s ease,left .38s ease,width .38s ease,height .38s ease,box-shadow .38s ease}
  #panoView,#panoMap{width:100%!important;height:100%!important;flex:none!important;min-height:0!important}
  #panoStage[data-modus="pano"] #panoViewWrap{z-index:1}
  #panoStage[data-modus="kaart"] #panoMapWrap{z-index:1}
  #panoStage[data-modus="pano"] #panoMapWrap,#panoStage[data-modus="kaart"] #panoViewWrap{
   top:calc(100% - 106px);left:calc(100% - 42% - 8px);width:42%;height:98px;z-index:6;cursor:pointer;
   border:2px solid #ffffffaa;box-shadow:0 10px 28px #000a}
  .pano-bediening{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:7}
  .pano-bediening button{width:44px;height:44px;min-height:44px;padding:0;font-size:19px;border-radius:12px;
   background:#10121bcc;color:#fff;border:1px solid #ffffff55;box-shadow:none}
  .pano-wissel{position:absolute;left:8px;bottom:8px;z-index:7;min-height:44px;padding:8px 13px;border-radius:999px;
   background:#10121bd9;color:#fff;border:1px solid #ffffff66;font-weight:800;box-shadow:none}
  #panoStage[data-modus="kaart"] .pano-bediening{display:none}
  #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-zoom,
  #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-attribution{display:none}
  #panoStage .leaflet-bar a{width:36px;height:36px;line-height:36px}
  .pano-hint{flex:none;margin:6px 0 0;font-size:12px}
  #panoClock{display:block;flex:none;text-align:center;font-weight:900;
   font-size:19px;margin:2px 0;min-height:24px;color:#fff}
  #panoLaad{position:absolute;inset:0;z-index:8;display:grid;place-items:center;
   background:linear-gradient(160deg,#123,#0c0e15);color:#fff;text-align:center;padding:18px}
  #panoLaad .pano-spin{font-size:44px;animation:panoDraai 1.4s linear infinite}
  @keyframes panoDraai{to{transform:rotate(360deg)}}
  #panoLaad p{margin:8px 0;font-weight:750}
  #panoLaad button{min-height:48px;padding:10px 18px}
  #panoPlat{position:absolute;inset:0;background-repeat:repeat-x;background-size:auto 100%;
   background-position:50% 50%;cursor:grab;touch-action:none}
  #panoKaartLaad{position:absolute;inset:0;z-index:8;display:grid;place-items:center;
   background:#16202e;color:#fff;text-align:center;padding:14px;font-weight:750}
  @media (prefers-reduced-motion:reduce){.pano-vak{transition:none}}
  `;
  document.head.appendChild(pst);
 }
 let panoResizeKlok=null;
 const panoResize=()=>{clearTimeout(panoResizeKlok);panoResizeKlok=setTimeout(()=>{
  try{P&&P.map&&P.map.invalidateSize()}catch(e){}
  try{P&&P.viewer&&P.viewer.resize()}catch(e){}},180)};
 window.addEventListener?.("resize",panoResize);
 window.visualViewport?.addEventListener("resize",panoResize);
 function zetModus(m){
  if(!P||P.modus===m)return;
  P.modus=m;
  const stage=$("panoStage");if(stage)stage.dataset.modus=m;
  [60,200,420].forEach(ms=>setTimeout(()=>{if(!P)return;
   try{P.map&&P.map.invalidateSize()}catch(e){}
   try{P.viewer&&P.viewer.resize()}catch(e){}},ms));
 }
 const loads={};
 const loadLib=(kind,src)=>loads[src]||(loads[src]=new Promise((res,rej)=>{
  const el=document.createElement(kind==="css"?"link":"script");
  if(kind==="css"){el.rel="stylesheet";el.href=src}else el.src=src;
  const klok=setTimeout(()=>{delete loads[src];rej(new Error("Timeout: "+src))},9000);
  el.onload=()=>{clearTimeout(klok);res()};
  el.onerror=()=>{clearTimeout(klok);delete loads[src];rej(new Error("Kon niet laden: "+src))};
  document.head.appendChild(el);
 }));
 async function loadMetFallback(kind,bronnen){
  let laatste=null;
  for(const src of bronnen){
   try{await loadLib(kind,src);return src}catch(e){laatste=e}
  }
  throw laatste||new Error("Laden mislukt");
 }
 // Afbeelding vooraf laden met breedte-fallbacks (1280 -> 800 -> 1920).
 function laadAfbeelding(urls){
  return new Promise((res,rej)=>{
   let i=0;
   const probeer=()=>{
    if(i>=urls.length)return rej(new Error("Foto kon niet laden"));
    const im=new Image();im.crossOrigin="anonymous";
    let beslist=false;
    const volgende=()=>{if(beslist)return;beslist=true;clearTimeout(klok);
     im.onload=im.onerror=null;i++;probeer()};
    const klok=setTimeout(()=>{try{im.src=""}catch(e){}volgende()},10000);
    im.onload=()=>{if(beslist)return;beslist=true;clearTimeout(klok);res(urls[i])};
    im.onerror=volgende;
    im.src=urls[i];
   };
   probeer();
  });
 }
 const breedtes=url=>[url,
  String(url).replace("/1280px-","/800px-").replace("/1920px-","/800px-"),
  String(url).replace("/1280px-","/1920px-")].filter((v,i,a)=>a.indexOf(v)===i);
 let P=null;

 // Knop in de spellenlijst en optie in het admin-paneel
 const tile=document.createElement("div");
 tile.className="game-tile";tile.dataset.game="pano";
 tile.innerHTML=`<div class="game-art">🌐</div><div><h3>🌍 Waar ben ik?</h3><p>Geo-raadspel: kijk rond in een echte 360°-foto en zet je pin op de wereldkaart. Hoe dichterbij, hoe meer punten (max 5000).</p><span class="eyebrow">5 rondes · 360° + wereldkaart</span></div><button id="startPano" class="hidden">Start</button>`;
 $("gameNotice").before(tile);
 $("startPano").onclick=()=>send("startGame",{gameId:"pano"});
 $("adminGame").add(new Option("🌍 Waar ben ik? (Geo-raadspel)","pano"));

 // Bestaande render-functies uitbreiden (de HTML roept ze op naam aan)
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  if(!d.game)panoStop();
  const me=(d.players||[]).find(p=>p.id===playerId);
  $("startPano")?.classList.toggle("hidden",!(me&&me.host));
 };
 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&g.id==="pano")showPano(g);
  else{panoStop();baseGame(g)}
 };

 function panoStop(){
  if(!P)return;
  clearInterval(P.clock);
  try{P.viewer&&P.viewer.destroy()}catch(e){}
  try{P.map&&P.map.remove()}catch(e){}
  P=null;
 }

 function showPano(g){
  const me=state?.players?.find(p=>p.id===playerId);
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter").classList.remove("hidden");$("codeFooter").textContent=room;
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id).classList.add("hidden"));
  document.querySelector(".tabs").classList.add("hidden");
  const key=g.startedAt+":"+g.round;
  if(!P||P.key!==key||!$("panoStage")){
   panoStop();
   P={key,g,viewer:null,map:null,marker:null,pin:null,layers:[],clock:null,revealDrawn:false,modus:"pano",kaartTikOnderdruk:0};
   $("gameContent").innerHTML=`
    <div class="es-spelkop"><div class="eyebrow">${{nl:"🇳🇱 Nederland",europa:"🇪🇺 Europa",wereld:"🌍 Wereld"}[g.modus]||"🌍 Waar ben ik?"} · Ronde ${g.round+1} / ${g.total||5}</div>
    <div class="live-score">Score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div></div>
    <div id="panoStage" data-modus="pano">
     <div id="panoViewWrap" class="pano-vak">
      <div id="panoView"></div>
      <div id="panoLaad"><div><div class="pano-spin">🌍</div>
       <p id="panoLaadTekst">360°-foto laden…</p>
       <button type="button" id="panoRetry" class="hidden">Opnieuw proberen</button></div></div>
      <div class="pano-bediening">
       <button type="button" id="panoZoomIn" aria-label="Inzoomen">+</button>
       <button type="button" id="panoZoomUit" aria-label="Uitzoomen">−</button>
       <button type="button" id="panoNoord" aria-label="Naar het noorden" title="Naar het noorden">🧭</button>
      </div>
      <button type="button" id="panoNaarKaart" class="pano-wissel">🗺️ Kaart</button>
     </div>
     <div id="panoMapWrap" class="pano-vak">
      <div id="panoMap"></div>
      <div id="panoKaartLaad">🗺️ Kaart laden…</div>
      <button type="button" id="panoNaarFoto" class="pano-wissel">🌍 Foto</button>
     </div>
    </div>
    <p class="hint pano-hint">Sleep om rond te kijken. Tik op de kaart voor je pin — die wordt dan groot. Moeilijkheid: ${"⭐".repeat(g.current?.niveau||2)}${"☆".repeat(3-(g.current?.niveau||2))}</p>
    <div id="panoStatus" class="hint" style="margin-top:6px"></div>
    <div id="panoActions" class="actions" style="margin-top:6px"></div>
    <p id="panoClock" class="pano-klok"></p>
    <div id="panoResults" class="players"></div>
    <div id="panoCredit" class="note"></div>`;
   const k=key;
   const klokTik=()=>{
    const el=$("panoClock");if(!el||!P||P.g.revealed)return;
    const cur=P.g;
    el.textContent=(!cur.klokGestart&&Date.now()<(cur.laadTot||0)?"⏳ Foto laden… de klok start zodra het beeld er is":"Nog "+Math.max(0,Math.ceil((cur.endsAt-Date.now())/1000))+" seconden");
   };
   klokTik();P.clock=setInterval(klokTik,500);
   initRound(k);
  }
  P.g=g;
  paint(g,me);
 }

 function laadTekst(t){const el=$("panoLaadTekst");if(el)el.textContent=t}
 function laadKlaar(){const el=$("panoLaad");if(el)el.style.display="none"}
 function laadFout(t){
  laadTekst(t);
  const b=$("panoRetry");
  if(b){b.classList.remove("hidden");b.onclick=()=>{if(!P)return;b.classList.add("hidden");initViewer(P.key,true)}}
  // Host kan een echt kapotte foto overslaan (server vervangt hem).
  const me=state?.players?.find(p=>p.id===playerId);
  let kapot=$("panoKapot");
  if(me?.host&&!kapot){
   kapot=document.createElement("button");kapot.type="button";kapot.id="panoKapot";
   kapot.textContent="📷 Foto kapot? Sla over";
   kapot.style.cssText="display:block;margin:10px auto 0;min-height:48px";
   kapot.onclick=()=>send("panoFotoKapot");
   b?.parentElement?.appendChild(kapot);
  }
 }
 // Kaart en panorama laden ONAFHANKELIJK: valt één CDN of de foto
 // uit, dan werkt de andere helft nog en zie je een nette melding
 // met herstelknop in plaats van een zwart vlak.
 function initRound(k){
  const zoom=stap=>{
   if(P.sv){try{P.sv.setZoom(Math.max(0,Math.min(4,(P.sv.getZoom()||1)+(stap<0?0.5:-0.5))))}catch(e){}return}
   if(P.plat){P.platZoom=Math.max(1,Math.min(2.6,(P.platZoom||1)*(stap<0?1.25:0.8)));platPasToe();return}
   try{const v=P.viewer;v.setHfov(Math.max(35,Math.min(120,v.getHfov()+stap)))}catch(e){}
  };
  $("panoZoomIn")?.addEventListener("click",e=>{e.stopPropagation();zoom(-18)});
  $("panoZoomUit")?.addEventListener("click",e=>{e.stopPropagation();zoom(18)});
  $("panoNoord")?.addEventListener("click",e=>{e.stopPropagation();
   if(P.sv){try{P.sv.setPov({heading:0,pitch:0})}catch(e){}return}
   if(P.plat){P.platX=50;P.platY=50;platPasToe();return}
   try{P.viewer.setYaw(0);P.viewer.setPitch(0)}catch(err){}});
  $("panoNaarKaart")?.addEventListener("click",e=>{e.stopPropagation();zetModus("kaart")});
  $("panoNaarFoto")?.addEventListener("click",e=>{e.stopPropagation();zetModus("pano")});
  $("panoViewWrap")?.addEventListener("pointerdown",()=>{if(P.modus!=="pano")zetModus("pano")});
  $("panoMapWrap")?.addEventListener("pointerdown",()=>{
   if(P.modus!=="kaart"){P.kaartTikOnderdruk=Date.now();zetModus("kaart")}
  },true);
  initKaart(k);
  initViewer(k);
 }
 async function initKaart(k){
  try{
   await Promise.all([loadMetFallback("css",LIBS.leafletCss),
    loadMetFallback("js",LIBS.leafletJs)]);
  }catch(e){
   const el=$("panoKaartLaad");
   if(el)el.innerHTML="🗺️ Kaart kon niet laden.<br><button type=\"button\" id=\"panoKaartRetry\" style=\"min-height:48px;margin-top:10px\">Opnieuw proberen</button>";
   $("panoKaartRetry")?.addEventListener("click",()=>initKaart(k));
   return;
  }
  if(!P||P.key!==k||P.map)return;
  if(typeof L==="undefined"||!L.map){
   const el=$("panoKaartLaad");
   if(el)el.innerHTML="🗺️ Kaart kon niet laden.<br><button type=\"button\" id=\"panoKaartRetry\" style=\"min-height:48px;margin-top:10px\">Opnieuw proberen</button>";
   $("panoKaartRetry")?.addEventListener("click",()=>initKaart(k));
   return;
  }
  const g=P.g;
  const kaartStart={nl:[[52.15,5.3],7],europa:[[50.5,10],4],wereld:[[20,0],2]}[g.modus]||[[20,0],2];
  try{P.map=L.map("panoMap",{minZoom:1,worldCopyJump:true}).setView(kaartStart[0],kaartStart[1])}
  catch(e){P.map=null;const el=$("panoKaartLaad");
   if(el)el.innerHTML="🗺️ Kaart kon niet laden.<br><button type=\"button\" id=\"panoKaartRetry\" style=\"min-height:48px;margin-top:10px\">Opnieuw proberen</button>";
   $("panoKaartRetry")?.addEventListener("click",()=>initKaart(k));return}
  const tegels=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
   {maxZoom:18,attribution:"&copy; OpenStreetMap-bijdragers"});
  let tegelFouten=0;
  tegels.on("tileerror",()=>{
   tegelFouten++;
   if(tegelFouten===6&&P&&P.map&&!P.tegelFallback){
    P.tegelFallback=true;
    L.tileLayer("https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png",
     {maxZoom:18,attribution:"&copy; OpenStreetMap &copy; CARTO"}).addTo(P.map);
   }
  });
  tegels.addTo(P.map);
  P.map.on("click",e=>{
   if(Date.now()-P.kaartTikOnderdruk<900)return;
   if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(e.latlng);
  });
  const kl=$("panoKaartLaad");if(kl)kl.style.display="none";
  setTimeout(()=>{if(P&&P.map)P.map.invalidateSize()},60);
  if(P.g.revealed){zetModus("kaart");drawReveal(P.g)}
 }
 let svConfig=null;
 async function streetviewJs(k,g){
  // Maps JavaScript API-route: alleen als de server route "js"
  // meldt (sleutel + STREETVIEW_ROUTE=js). Eerst dekking checken
  // met kleine radius; geen dekking of fout -> 360-foto.
  if(!svConfig){
   try{svConfig=await(await fetch("/api/streetview-config")).json()}
   catch(e){svConfig={route:"embed"}}
  }
  if(svConfig.route!=="js")return false;
  laadTekst("Street View laden…");
  try{
   if(!window.__fhMapsKlaar){
    await loadLib("js","/api/maps-js-loader.js");
   }
   const google=await Promise.race([window.__fhMapsKlaar,
    new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),9000))]);
   if(!P||P.key!==k)return true;
   const m=String(g.current.streetviewUrl).match(/location=([\-0-9.]+),([\-0-9.]+)/);
   if(!m)return false;
   const plek={lat:Number(m[1]),lng:Number(m[2])};
   const svc=new google.maps.StreetViewService();
   const uit=await new Promise(res=>{
    svc.getPanorama({location:plek,radius:50,source:"outdoor"},
     (data,status)=>res({data,status}));
   });
   if(!P||P.key!==k)return true;
   if(uit.status!=="OK"||!uit.data?.location?.pano)return "foto";
   const vak=$("panoView");if(!vak)return false;
   vak.innerHTML="";
   P.sv=new google.maps.StreetViewPanorama(vak,{
    pano:uit.data.location.pano,
    pov:{heading:0,pitch:0},zoom:1,
    addressControl:false,showRoadLabels:false,linksControl:true,
    panControl:false,zoomControl:false,fullscreenControl:false,
    motionTracking:false,clickToGo:true});
   let klaar=false;
   const meld=()=>{if(klaar)return;klaar=true;laadKlaar();meldGeladen()};
   P.sv.addListener("tilesloaded",meld);
   P.sv.addListener("status_changed",()=>{
    if(P.sv.getStatus&&P.sv.getStatus()!=="OK"&&!klaar){
     P.sv=null;initFotoViewer(k);
    }else meld();
   });
   setTimeout(meld,6000);
   const st=$("panoStatus");
   if(st&&!g.revealed)st.textContent="Loop door de straat en kijk rond. Tik op de kaart voor je pin.";
   return true;
  }catch(e){return false}
 }
 async function initViewer(k,opnieuw){
  const g=P.g;
  if(g.current?.streetviewUrl){
   const jsUit=await streetviewJs(k,g);
   if(jsUit===true)return;
   if(jsUit==="foto")return initFotoViewer(k);
   if(!P||P.key!==k)return;
   laadTekst("Street View laden…");
   const vak=$("panoView");
   if(vak){
    vak.innerHTML='<iframe title="Google Street View" src="'+g.current.streetviewUrl+
     '" style="width:100%;height:100%;border:0" loading="lazy" '+
     'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    const frame=vak.querySelector("iframe");
    let klaar=false;
    const meld=()=>{if(klaar)return;klaar=true;laadKlaar();meldGeladen()};
    frame?.addEventListener("load",meld);
    setTimeout(meld,4000);
   }
   const st=$("panoStatus");
   if(st&&!g.revealed)st.textContent="Loop door de straat en kijk rond. Tik op de kaart voor je pin.";
   return;
  }
  return initFotoViewer(k);
 }
 async function initFotoViewer(k){
  const g=P.g;
  laadTekst("360°-foto laden…");
  let img;
  try{img=await laadAfbeelding(breedtes(g.current.img))}
  catch(e){laadFout("De foto kon niet laden. Controleer je verbinding.");return}
  if(!P||P.key!==k)return;
  laadTekst("Foto klaar, 360°-beeld starten…");
  try{
   await Promise.all([loadMetFallback("css",LIBS.pannellumCss),
    loadMetFallback("js",LIBS.pannellumJs)]);
   if(typeof pannellum==="undefined")throw new Error("pannellum ontbreekt");
  }catch(e){platteViewer(img,k);return}
  if(!P||P.key!==k)return;
  try{P.viewer&&P.viewer.destroy()}catch(e){}
  P.plat=false;
  const vak=$("panoView");if(vak)vak.innerHTML="";
  const sceneCfg=u=>({type:"equirectangular",panorama:u,autoLoad:true,hfov:110,
   minHfov:35,maxHfov:120,compass:false,showZoomCtrl:false,
   showFullscreenCtrl:false,mouseZoom:true,crossOrigin:"anonymous"});
  try{P.viewer=pannellum.viewer("panoView",{default:{firstScene:"laag",sceneFadeDuration:0},
   scenes:{laag:sceneCfg(img),hoog:sceneCfg(g.current.imgHoog||img)}})}
  catch(e){platteViewer(img,k);return}
  let geladen=false;
  P.viewer.on("load",()=>{geladen=true;laadKlaar();meldGeladen()
   // Verscherpen naar 1920 zodra die binnen is, kijkrichting blijft.
   const hoog=g.current.imgHoog;
   const traag=navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||""));
   if(hoog&&hoog!==img&&!traag)laadAfbeelding([hoog]).then(u=>{
    try{if(P&&P.viewer&&!P.verscherpt){P.verscherpt=true;
     P.viewer.loadScene("hoog",P.viewer.getPitch(),P.viewer.getYaw(),P.viewer.getHfov())}}catch(e){}
   }).catch(()=>{});
  });
  P.viewer.on("error",()=>{if(!geladen&&P&&P.key===k)platteViewer(img,k)});
  setTimeout(()=>{if(P&&P.key===k&&!geladen&&!P.plat)platteViewer(img,k)},12000);
 }
 // Fallback zonder WebGL/Pannellum: sleepbare platte 360°-foto.
 // Minder mooi, maar altijd beeld in plaats van zwart.
 function platteViewer(img,k){
  if(!P||(k&&P.key!==k))return;
  P.plat=true;P.platX=50;P.platY=50;P.platZoom=1;
  const vak=$("panoView");if(!vak)return;
  vak.innerHTML='<div id="panoPlat" role="img" aria-label="360 graden foto, sleep om rond te kijken"></div>';
  const el=$("panoPlat");
  el.style.backgroundImage='url("'+img+'")';
  let sleep=null;
  el.addEventListener("pointerdown",e=>{sleep={x:e.clientX,y:e.clientY,px:P.platX,py:P.platY};
   try{el.setPointerCapture(e.pointerId)}catch(err){}});
  el.addEventListener("pointermove",e=>{
   if(!sleep)return;
   const r=el.getBoundingClientRect();
   P.platX=sleep.px-(e.clientX-sleep.x)/Math.max(1,r.width)*100/(P.platZoom||1);
   P.platY=Math.max(15,Math.min(85,sleep.py-(e.clientY-sleep.y)/Math.max(1,r.height)*60));
   platPasToe();
  });
  const stop=()=>{sleep=null};
  el.addEventListener("pointerup",stop);el.addEventListener("pointercancel",stop);
  platPasToe();
  laadKlaar();meldGeladen()
  const st=$("panoStatus");
  if(st&&!P.g.revealed)st.textContent="Sleep om rond te kijken. Tik op de kaart voor je pin.";
 }
 function platPasToe(){
  const el=$("panoPlat");if(!el||!P)return;
  el.style.backgroundSize="auto "+Math.round(100*(P.platZoom||1))+"%";
  el.style.backgroundPosition=(P.platX||50)+"% "+(P.platY||50)+"%";
 }

 function setPin(ll){
  if(!P||!P.map||typeof L==="undefined")return;
  P.pin=ll;
  if(P.marker)P.marker.setLatLng(ll);
  else{
   P.marker=L.marker(ll,{draggable:true,title:"Jouw pin"}).addTo(P.map);
   P.marker.on("dragend",()=>{if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(P.marker.getLatLng())});
  }
  paint(P.g,state?.players?.find(p=>p.id===playerId));
 }

 function drawReveal(g){
  const a=g.answer;if(!a||!P||!P.map||P.revealDrawn)return;
  P.revealDrawn=true;
  const pts=[[a.lat,a.lon]];
  P.layers.push(L.circleMarker([a.lat,a.lon],{radius:10,color:"#edc477",fillColor:"#edc477",fillOpacity:1,weight:2}).addTo(P.map).bindTooltip("Hier is de foto gemaakt"));
  for(const [pid,r] of Object.entries(g.results||{})){
   if(r.lat==null)continue;
   const pl=state?.players?.find(x=>x.id===pid);
   pts.push([r.lat,r.lon]);
   P.layers.push(L.polyline([[r.lat,r.lon],[a.lat,a.lon]],{color:"#ff8f91",weight:2,dashArray:"6 6"}).addTo(P.map));
   P.layers.push(L.marker([r.lat,r.lon]).addTo(P.map)
    .bindTooltip(`${pl?.name||"Speler"}: ${r.km?.toLocaleString("nl-NL")} km · ${r.geoPoints??r.points} punten`,{permanent:pid===playerId,direction:"top"}));
  }
  try{P.map.fitBounds(L.latLngBounds(pts),{padding:[30,30],maxZoom:{nl:12,europa:9,wereld:6}[g.modus]||6})}
  catch(e){try{P.map.setView([a.lat,a.lon],5)}catch(err){}}
  setTimeout(()=>{try{P&&P.map&&P.map.invalidateSize()}catch(e){}},120);
 }

 function paint(g,me){
  const st=$("panoStatus"),acts=$("panoActions");
  if(!st||!acts||!P)return;
  const locked=!!g.guesses?.[playerId];
  if(g.revealed){
   st.textContent="";st.style.display="none";
   const hintEl=document.querySelector(".pano-hint");if(hintEl)hintEl.style.display="none";
   acts.innerHTML=me?.host
    ?`<button id="panoNext">${g.round+1>=(g.total||5)?"Afronden":"Volgende locatie"}</button><button id="panoEnd" class="secondary">Spel beëindigen</button>`
    :'<span class="hint">Wachten op de partyleader…</span>';
   if(!P.revealModusGezet){P.revealModusGezet=true;zetModus("kaart")}
   if(g.volgendeImg&&!P.voorgeladen){P.voorgeladen=true;const v=new Image();v.src=g.volgendeImg}
   if(P.map&&!P.revealDrawn)drawReveal(g);
   renderReveal(g);
  }else{
   st.style.display="";
   st.textContent=locked?"✓ Je pin staat vast. Wachten op de anderen.":(P.pin?"Bevestig je pin, of klik nog eens om hem te verplaatsen.":"Klik op de kaart om je pin te zetten.");
   acts.innerHTML=(locked?"":`<button id="panoSubmit" ${P.pin?"":"disabled"}>Bevestig mijn pin</button>`)
    +(me?.host?'<button id="panoRevealHost" class="secondary">Onthul nu</button>':"");
  }
  $("panoSubmit")?.addEventListener("click",()=>{if(P.pin)send("panoGuess",{lat:P.pin.lat,lng:P.pin.lng})});
  $("panoRevealHost")?.addEventListener("click",()=>send("panoReveal"));
  $("panoNext")?.addEventListener("click",()=>send("nextPano"));
  $("panoEnd")?.addEventListener("click",()=>send("endGame"));
 }

 function renderReveal(g){
  const a=g.answer||{};
  $("panoResults").innerHTML=Object.entries(g.results||{}).sort((x,y)=>y[1].points-x[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${r.km==null?"Geen pin":r.km.toLocaleString("nl-NL")+" km"}</span><span class="score">${r.geoPoints??r.points} / 5000 geo · +${r.points} avond</span></div>`;
  }).join("")||'<p class="hint">Geen pins geplaatst.</p>';
  $("panoCredit").innerHTML=a.name
   ?`Locatie: <strong>${escapeHtml(a.name)}</strong><br>Foto: ${escapeHtml(a.credit||"")}${a.license?" · "+escapeHtml(a.license):""} · <a href="${escapeHtml(a.creditUrl||"#")}" target="_blank" rel="noopener">bekijk op Wikimedia Commons ↗</a>`
   :"";
  const clock=$("panoClock");if(clock)clock.textContent="5000 geo-punten = 1000 avondpunten. Hoe dichterbij, hoe meer.";
 }
}
const PANO_JS="("+panoClient.toString()+")();";
// ============================================================
// FEESTHAL spellen v4: vijf nieuwe spellen
// Plak dit blok direct na de sluitende } van `class FeesthalRoom`,
// vóór `export default{`. De wijzigingen in de rest van de backend
// staan in het antwoord.
// ============================================================

const EXTRA={rekenen:{rounds:8,timer:15},stroop:{rounds:8,timer:10},spreuk:{rounds:8,timer:20},quiz:{rounds:8,timer:20},reflex:{rounds:5,timer:8}};
const EXTRA_IDS=Object.keys(EXTRA);
const norm=v=>String(v).trim().toLowerCase();
const xrnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));

// Spreekwoorden: [begin, afmaking]
const SPREUK=[
["Hoge bomen vangen veel","wind"],
["Rome is niet in één dag","gebouwd"],
["Wie A zegt, moet ook","B zeggen"],
["Beter een vogel in de hand dan","tien in de lucht"],
["Als de kat van huis is,","dansen de muizen op tafel"],
["Eigen haard is","goud waard"],
["Morgen is er ook nog","een dag"],
["Kleine kinderen, kleine zorgen; grote kinderen,","grote zorgen"],
["Een appel valt niet ver van de","boom"],
["Wie de schoen past,","trekke hem aan"],
["Doe maar gewoon, dan doe je","al gek genoeg"],
["Dat is koren op zijn","molen"],
["Geen rook zonder","vuur"],
["Hoe meer haast,","hoe minder spoed"],
["Met de deur in huis","vallen"],
["De kat uit de boom","kijken"],
["Alle wegen leiden naar","Rome"]
];

// Weetjes-quiz: [vraag, goed antwoord, fout, fout, fout]
const QUIZ=[
["Welke rivier stroomt door Parijs?","De Seine","De Rijn","De Loire","De Maas"],
["Hoeveel spelers staan er per team op het veld bij voetbal?","11","9","10","12"],
["Welk metaal is bij kamertemperatuur vloeibaar?","Kwik","IJzer","Koper","Zilver"],
["In welk jaar viel de Berlijnse Muur?","1989","1961","1975","1991"],
["Wat is de hoofdstad van Australië?","Canberra","Sydney","Melbourne","Perth"],
["Welk dier is het snelste landdier?","De cheetah","De leeuw","De struisvogel","Het paard"],
["Welke kleur krijg je als je blauw en geel mengt?","Groen","Paars","Oranje","Bruin"],
["Wat is de chemische formule van water?","H₂O","CO₂","NaCl","O₂"],
["In welke plaats ligt het pretpark de Efteling?","Kaatsheuvel","Eindhoven","Tilburg","Breda"],
["Wie schreef het dagboek 'Het Achterhuis'?","Anne Frank","Multatuli","Harry Mulisch","Jan de Hartog"],
["Welk zoogdier kan echt vliegen?","De vleermuis","De egel","De mol","Het konijn"],
["Welk land is het grootste ter wereld qua oppervlakte?","Rusland","Canada","China","De Verenigde Staten"],
["Welk element heeft het scheikundige symbool Fe?","IJzer","Fosfor","Fluor","Zilver"],
["Wat is de hoofdstad van Canada?","Ottawa","Toronto","Montréal","Vancouver"],
["Welke sport speel je met een shuttle?","Badminton","Tennis","Squash","Tafeltennis"],
["In welk jaar werd de euro als rekeneenheid ingevoerd?","1999","1992","2002","2005"],
["Welke oceaan is de grootste?","De Stille Oceaan","De Atlantische Oceaan","De Indische Oceaan","De Noordelijke IJszee"],
["Hoeveel harten heeft een kikker?","3","2","4","1"]
];

// Maakt één ronde. Het antwoord gaat alleen naar het geheugen van de server.
function xMake(id,n,deck){
 if(id==="rekenen"){
  const hard=n>=4,op=["+","−","×"][xrnd(0,2)];
  let a,b,r;
  if(op==="+"){a=xrnd(10,hard?199:99);b=xrnd(10,hard?199:99);r=a+b}
  else if(op==="−"){a=xrnd(20,hard?300:99);b=xrnd(1,a);r=a-b}
  else{a=xrnd(2,hard?19:12);b=xrnd(2,hard?19:12);r=a*b}
  return{prompt:`${a} ${op} ${b} = ?`,answer:String(r)};
 }
 if(id==="stroop"){
  const names=["rood","blauw","groen","geel"],word=names[xrnd(0,3)];
  let ink;do{ink=names[xrnd(0,3)]}while(ink===word);
  return{prompt:"Welke kleur heeft de tekst? Niet het woord zelf.",word,ink,options:names,answer:ink};
 }
 if(id==="spreuk"){
  const s=SPREUK[deck[n%deck.length]],wrong=shuffle(SPREUK.filter(x=>x!==s).map(x=>x[1])).slice(0,3);
  return{prompt:s[0]+" …",options:shuffle([s[1],...wrong]),answer:s[1]};
 }
 if(id==="quiz"){
  const q=QUIZ[deck[n%deck.length]];
  return{prompt:q[0],options:shuffle(q.slice(1)),answer:q[1]};
 }
 return{prompt:"Klik zodra het groen wordt!",answer:null};
}

Object.assign(FeesthalRoom.prototype,{
 async extraMessage(p,id,me,fail){
  const g=this.data.game,live=EXTRA_IDS.includes(g?.id);
  if(!this.extra)this.extra={deck:[],answer:null,answers:{},times:{},clicks:{},early:{}};
  if(p.type==="startGame"&&EXTRA_IDS.includes(p.gameId)){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   if(this.connectedIds().length<2){fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.extra={deck:shuffle(p.gameId==="spreuk"?SPREUK.map((_,i)=>i):p.gameId==="quiz"?QUIZ.map((_,i)=>i):[0]),answer:null,answers:{},times:{},clicks:{},early:{}};
   this.extraRound(p.gameId,0);
   return true;
  }
  if(p.type==="xAnswer"){
   if(!live||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const v=String(p.value??"").trim().slice(0,40);
   if(!v)return true;
   this.extra.answers[id]=v;this.extra.times[id]=Date.now();g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="xClick"){
   if(g?.id!=="reflex"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   if(g.goAt==null)g.early[id]=true;
   else this.extra.clicks[id]=Date.now()-g.goAt;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(!me.host)return false;
  if(p.type==="xReveal"){if(live&&!g.revealed)await this.revealCurrent();return true}
  if(p.type==="xNext"){
   if(live&&g.revealed){if(this.goalDone()||g.round+1>=this.roundsFor(g.id))this.makePodium();else this.extraRound(g.id,g.round+1)}
   return true;
  }
  return false;
 },
 extraRound(id,n){
  const cfg=EXTRA[id],r=xMake(id,n,this.extra.deck||[]);
  const startedAt=Date.now();
  this.extra={...this.extra,answer:r.answer,answers:{},times:{},clicks:{},early:{}};
  const end=id==="reflex"?startedAt+2000+Math.random()*4000:startedAt+this.timer(id)*1000;
  this.data.game={id,phase:"playing",round:n,total:this.roundsFor(id),prompt:r.prompt,options:r.options||null,word:r.word||null,ink:r.ink||null,goAt:null,participants:this.connectedIds(),guesses:{},early:{},results:{},revealed:false,startedAt,endsAt:end};
 },
 extraReveal(){
  const g=this.data.game;
  // Reflex: eerst de wachttijd, daarna het groene signaal met een klikvenster.
  // Heeft iedereen al te vroeg geklikt, dan is er niets meer te wachten.
  if(g.id==="reflex"&&g.goAt==null){
   // Alleen verbonden spelers tellen: klikte iedereen die er nog
   // is te vroeg (de rest is offline), dan is de ronde voorbij
   // in plaats van een leeg groen signaal waar niemand op kan klikken.
   const live=g.participants.filter(pid=>this.data.players[pid]?.connected);
   if(!(live.length&&live.every(pid=>g.early[pid]))){g.goAt=Date.now();g.endsAt=g.goAt+6000;return}
  }
  g.revealed=true;
  const personal={};g.results={};
  if(g.id==="reflex"){
   const order=Object.keys(this.extra.clicks).sort((a,b)=>this.extra.clicks[a]-this.extra.clicks[b]);
   for(const pid of g.participants){
    const r=order.indexOf(pid),pts=r<0?0:([1000,800,600,400,200,100][r]??100);
    personal[pid]=pts;
    g.results[pid]={ms:this.extra.clicks[pid]??null,early:!!g.early[pid],points:pts};
   }
  }else{
   const ans=this.extra.answer;
   for(const pid of g.participants){
    const v=this.extra.answers[pid],ok=v!=null&&ans!=null&&norm(v)===norm(ans);
    const duur=Math.max(1,g.endsAt-g.startedAt);
    const pts=ok?Math.max(100,Math.min(1000,Math.round(1000*(1-(this.extra.times[pid]-g.startedAt)/duur)))):0;
    personal[pid]=pts;
    g.results[pid]={value:v??null,correct:ok,points:pts};
   }
   g.answer=ans??null;
  }
  this.award(g,personal,this.data.settings.games[g.id]);
 }
});

// ---------- Browserkant: wordt geladen via /extras.js ----------
function extrasClient(){
 const GAMES=[
  {id:"rekenen",name:"Snelrekenen",icon:"➗",desc:"Reken zo snel mogelijk uit. Hoe sneller goed, hoe meer punten.",tag:"Speelbaar · 8 rondes"},
  {id:"stroop",name:"Kleurenkwis",icon:"🎨",desc:"Welke kleur heeft de tekst? Let op de kleur, niet op het woord.",tag:"Speelbaar · 8 rondes"},
  {id:"spreuk",name:"Spreekwoorden",icon:"📜",desc:"Maak het Nederlandse spreekwoord af voordat de tijd op is.",tag:"Speelbaar · 8 rondes"},
  {id:"quiz",name:"Weetjes-quiz",icon:"🧠",desc:"Vier antwoorden, één goed. Wie snel is, scoort meer.",tag:"Speelbaar · 8 rondes"},
  {id:"reflex",name:"Wachten op groen",icon:"🚦",desc:"Wacht op het groene signaal en klik meteen. Te vroeg? Dan ben je uit.",tag:"Speelbaar · 5 rondes"}
 ];
 const COLORS={rood:"#ff5a5f",blauw:"#4da3ff",groen:"#5fd39a",geel:"#f5d04a"};
 const info=id=>GAMES.find(x=>x.id===id);
 let X=null;

 GAMES.forEach(x=>{
  const t=document.createElement("div");
  t.className="game-tile";
  t.innerHTML=`<div class="game-art">${x.icon}</div><div><h3>${x.name}</h3><p>${x.desc}</p><span class="eyebrow">${x.tag}</span></div><button id="start_${x.id}" class="hidden">Start</button>`;
  $("gameNotice").before(t);
  $("start_"+x.id).onclick=()=>send("startGame",{gameId:x.id});
  $("adminGame").add(new Option(x.name,x.id));
 });

 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  if(!d.game)stopX();
  const me=(d.players||[]).find(p=>p.id===playerId);
  GAMES.forEach(x=>$("start_"+x.id)?.classList.toggle("hidden",!(me&&me.host)));
 };
 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&info(g.id))showX(g);
  else{stopX();baseGame(g)}
 };

 function stopX(){if(!X)return;clearInterval(X.clock);X=null}

 function tick(){
  const el=$("xClock");if(!el||!X)return;
  const g=X.g;
  if(g.revealed||(g.id==="reflex"&&!g.goAt)){el.textContent="";return}
  el.textContent="Nog "+Math.max(0,Math.ceil((g.endsAt-Date.now())/1000))+" s";
 }

 function showX(g){
  const me=state?.players?.find(p=>p.id===playerId);
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter").classList.remove("hidden");$("codeFooter").textContent=room;
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(i=>$(i).classList.add("hidden"));
  document.querySelector(".tabs").classList.add("hidden");
  const key=g.id+":"+g.startedAt;
  if(!X||X.key!==key){
   stopX();
   X={key,g,pick:null,sig:"",clock:setInterval(tick,250)};
   $("gameContent").innerHTML='<div id="xBox"></div>';
  }
  X.g=g;
  // Alleen de box opnieuw opbouwen als er echt iets verandert, zodat getypte tekst blijft staan.
  const sig=[g.startedAt,g.revealed,g.goAt,X.pick,!!g.early?.[playerId]].join("|");
  if(sig!==X.sig){X.sig=sig;$("xBox").innerHTML=html(g,me);bind(g,!!me?.host)}
  tick();
 }

 function results(g){
  return Object.entries(g.results||{}).sort((a,b)=>b[1].points-a[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   const detail=g.id==="reflex"?(r.early?"Te vroeg":r.ms==null?"Geen klik":r.ms+" ms"):(r.value==null?"Geen antwoord":(r.correct?"✓ ":"✗ ")+escapeHtml(r.value));
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${detail}</span><span class="score">${r.points} ${escapeHtml(pointUnit())}</span></div>`;
  }).join("")||'<p class="hint">Geen antwoorden.</p>';
 }

 function html(g,me){
  const I=info(g.id),host=!!me?.host,early=!!g.early?.[playerId],mine=X.pick;
  let body="";
  if(g.id==="reflex"){
   if(g.revealed)body="";
   else if(early)body='<div class="game-stage"><h2>Te vroeg!</h2><p class="hint">Wacht op de volgende ronde.</p></div>';
   else if(!g.goAt)body='<button id="xWait" style="width:100%;min-height:200px;background:linear-gradient(145deg,#8c2432,#6b1d26);color:#fff;border-radius:20px"><span style="font-size:26px;font-weight:900">Wacht op groen…</span><br><span class="hint">Niet klikken, dan ben je uit.</span></button>';
   else body=`<button id="xGo" ${mine?"disabled":""} style="width:100%;min-height:200px;font-size:30px;background:linear-gradient(145deg,#2fbf71,#17794a);color:#fff">${mine?"✓ Geklikt":"KLIK!"}</button>`;
  }else if(g.id==="rekenen"){
   body=`<h2 style="font-size:36px;margin:18px 0">${escapeHtml(g.prompt)}</h2>`
    +(g.revealed?"":mine?`<p class="hint">✓ Verstuurd: ${escapeHtml(mine)}</p>`:`<form id="xForm" class="chatrow"><input id="xInput" inputmode="numeric" placeholder="Jouw antwoord…" autocomplete="off"><button type="submit">Stuur</button></form>`);
  }else{
   body=(g.id==="stroop"?`<div style="font-size:52px;font-weight:900;color:${COLORS[g.ink]};margin:14px 0">${escapeHtml(g.word)}</div>`:"")
    +`<h2 style="margin:8px 0 14px">${escapeHtml(g.prompt)}</h2><div class="geo-choices">`
    +(g.options||[]).map(o=>{
      const cls=g.revealed?(o===g.answer?"correct":mine===o?"incorrect":""):(mine===o?"picked":"");
      return `<button class="choice geo-choice ${cls}" data-v="${escapeHtml(o)}" ${g.revealed||mine?"disabled":""}>${escapeHtml(o)}</button>`;
    }).join("")+"</div>";
  }
  const reveal=g.revealed?`<p class="eyebrow" style="margin-top:12px">${g.id==="reflex"?"Uitslag":"Het juiste antwoord: "+escapeHtml(String(g.answer??"—"))}</p><div class="players">${results(g)}</div>`:"";
  const btns=host
   ?(g.revealed?`<button id="xNext">${g.round+1>=g.total?"Afronden":"Volgende ronde"}</button><button id="xEnd" class="secondary">Spel beëindigen</button>`:`<button id="xReveal" class="secondary">Onthul nu</button>`)
   :(g.revealed?"":'<p class="hint">Wachten op de partyleader…</p>');
  return `<div class="eyebrow">${escapeHtml(I.name)} · Ronde ${g.round+1} / ${g.total}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
   ${body}<p id="xClock" class="eyebrow"></p>${reveal}<div class="actions" style="margin-top:10px">${btns}</div>`;
 }

 function bind(g,host){
  document.querySelectorAll("#xBox [data-v]").forEach(b=>b.onclick=()=>{X.pick=b.dataset.v;send("xAnswer",{value:b.dataset.v})});
  const f=$("xForm");
  if(f)f.onsubmit=e=>{e.preventDefault();const v=$("xInput").value.trim();if(!v)return;X.pick=v;send("xAnswer",{value:v})};
  $("xGo")?.addEventListener("click",()=>{X.pick="go";send("xClick",{})});
  $("xWait")?.addEventListener("click",()=>{X.pick="early";send("xClick",{})});
  $("xReveal")?.addEventListener("click",()=>send("xReveal"));
  $("xNext")?.addEventListener("click",()=>send("xNext"));
  $("xEnd")?.addEventListener("click",()=>send("endGame"));
 }
}
const EXTRA_JS="("+extrasClient.toString()+")();";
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
// ============================================================
// FEESTHAL meer: dubbele punten, combo's, stemmen, aankondigingen
// 1. Plak dit blok NA de extras-blokken en vóór `export default{`.
//    De server-onderdelen zijn wrappers op de class (geen andere wijzigingen nodig).
// 2. In `export default`, voeg aan de HTML-injectie toe: <script src="/meer.js"></script>
//    (direct na /telefoon.js).
// 3. Voeg de route toe:
//    if(u.pathname==="/meer.js")return new Response(MEER_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
// ============================================================

const MEER_NAMES={draw:"Teken & Raad",pano:"🌍 Waar ben ik? (Geo-raadspel)",mrwhite:"🕵️ Mr White"};
const MEER_IDS=Object.keys(MEER_NAMES);

// Aantal rondes van het huidige spel
function meerTotal(g){
 // g.total is de echte rondentelling incl. instellingen; de vaste
 // ROUNDS-waarden gaven dubbele punten in de verkeerde ronde zodra
 // de partyleider het aantal rondes aanpaste (ronde E).
 if(g.total)return g.total;
 if(g.id==="higher")return g.deck?.length||8;
 if(g.id==="draw")return ROUNDS.draw;
 if(g.id==="geo"||g.id==="estimate")return ROUNDS[g.id];
 if(g.id==="pano")return ROUNDS.pano;
 if(g.total)return g.total;
 return EXTRA[g.id]?.rounds||({bluf:5,waarschijnlijk:6,golf:6,zeg:6,emoji:8,wie:4}[g.id])||5;
}

// Wie heeft deze ronde goed geantwoord? null = dit spel telt niet mee voor combo's.
function meerSuccess(g){
 const out={};
 if(g.id==="higher")for(const pid of g.participants)out[pid]=g.answers[pid]===g.question.correct;
 else if(g.id==="draw")for(const pid of g.guessers)out[pid]=!!g.guesses[pid];
 else if(g.id==="geo"||(EXTRA_IDS.includes(g.id)&&g.id!=="reflex")||["bluf","waarschijnlijk","golf","zeg","emoji","wie","duel"].includes(g.id))for(const pid of g.participants)out[pid]=!!g.results?.[pid]?.correct;
 else return null;
 return out;
}

FeesthalRoom.prototype.meerSay=function(text){
 const m={id:"feesthal",name:"Feesthal",text,at:Date.now()};
 this.data.chat=[...(this.data.chat||[]),m].slice(-40);
 this.broadcast({type:"chat",message:m});
};

// Dubbele punten in de laatste ronde + combo's (3+ goed op rij: bonus +100 per extra ronde, max 500)
const meerBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return meerBaseReveal.call(this);
 if(g.round===0)this.meerStreak={};
 const before={};
 for(const pid of Object.keys(this.data.players))before[pid]=this.data.players[pid].score||0;
 await meerBaseReveal.call(this);
 if(!g.revealed)return;
 const msgs=[];
 g.bonusUitleg={};
 if(g.round+1>=meerTotal(g)){
  let any=false;
  for(const pid of Object.keys(this.data.players)){
   const gained=(this.data.players[pid].score||0)-before[pid];
   if(gained>0){this.addScore(pid,gained);any=true;(g.bonusUitleg[pid]=g.bonusUitleg[pid]||{}).dubbel=gained}
  }
  if(any)msgs.push("⭐ Dubbele punten in de laatste ronde!");
 }
 const sc=meerSuccess(g);
 if(sc){
  this.meerStreak=this.meerStreak||{};
  for(const pid of Object.keys(sc)){
   if(!sc[pid]){this.meerStreak[pid]=0;continue}
   const n=(this.meerStreak[pid]||0)+1;
   this.meerStreak[pid]=n;
   if(n>=3){
    const bonus=Math.min(500,(n-2)*100);
    this.addScore(pid,bonus);
    const bu=(g.bonusUitleg[pid]=g.bonusUitleg[pid]||{});bu.combo=bonus;bu.comboN=n;
    msgs.push(`🔥 ${this.data.players[pid]?.name||"Speler"}: combo x${n} (+${bonus})`);
   }
  }
 }
 if(msgs.length)this.meerSay(msgs.join("  ·  "));
};

// Podium: stemmen op het volgende spel
const meerBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 const prev=this.data.game?.id;
 if(prev&&prev!=="podium")this.meerLast=prev;
 meerBasePodium.call(this);
 this.votes={};
 this.data.game.votes={};
};

FeesthalRoom.prototype.meerTally=function(){
 const t={};
 for(const pid of this.connectedIds()){
  const v=this.votes?.[pid];
  if(v)t[v]=(t[v]||0)+1;
 }
 return t;
};

FeesthalRoom.prototype.meerStart=async function(forceerPick){
 const t=this.meerTally(),vals=Object.values(t),best=vals.length?Math.max(...vals):0;
 const top=best?Object.keys(t).filter(k=>t[k]===best):[MEER_IDS.includes(this.meerLast)?this.meerLast:"pano"];
 const pick=forceerPick&&MEER_IDS.includes(forceerPick)?forceerPick:top[Math.floor(Math.random()*top.length)];
 const minSpelers=pick==="pano"?1:pick==="mrwhite"?4:2;
 if(this.connectedIds().length<minSpelers){
  this.meerSay(minSpelers===1?"Er moet minimaal één speler verbonden zijn."
   :`Dit spel heeft minimaal ${minSpelers} spelers nodig. Kies een ander spel!`);
  return;
 }
 const host=Object.values(this.data.players).find(p=>p.host)||Object.values(this.data.players)[0];
 const fail=m=>this.meerSay(m);
 // Pano/extra doen freshStartIfNeeded zelf (na geslaagde start);
 // de vier directe spellen hebben het hier nodig.
 if(["higher","geo","draw","estimate"].includes(pick))this.freshStartIfNeeded();
 this.data.gameStarted=true;
 if(pick==="higher")this.startHigher();
 else if(pick==="geo")this.startGeo(0,shuffle(GEO_LOCATIONS.map((_,i)=>i)));
 else if(pick==="draw")this.startDraw(0,null);
 else if(pick==="estimate")this.startEstimate(0,shuffle(ESTIMATE_QUESTIONS.map((_,i)=>i)));
 else if(pick==="pano")await this.panoMessage({type:"startGame",gameId:"pano"},host.id,host,fail);
 else if(pick==="mrwhite"&&typeof this.mrStart==="function")this.mrStart();
 else if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(pick))await this.zatMessage({type:"startGame",gameId:pick},host.id,host,fail);
 else await this.extraMessage({type:"startGame",gameId:pick},host.id,host,fail);
 this.votes={};
 if(this.data.game?.id===pick)this.meerSay("Volgend spel: "+MEER_NAMES[pick]);
};

FeesthalRoom.prototype.meerMessage=async function(p,ws){
 const id=ws.deserializeAttachment()?.id,me=this.data.players[id],g=this.data.game;
 if(!me||g?.id!=="podium")return;
 if(!this.votes)this.votes={};
 if(p.type==="vote"){
  if(!MEER_IDS.includes(p.gameId))return;
  this.votes[id]=p.gameId;
  g.votes=this.meerTally();
  const live=this.connectedIds();
  if(live.length&&live.every(x=>this.votes[x]))await this.meerStart();
  return this.commit();
 }
 if(p.type==="voteStart"){
  if(!me.host)return;
  await this.meerStart();
  return this.commit();
 }
 if(p.type==="rematch"){
  if(!me.host)return;
  await this.meerStart(this.meerLast);
  return this.commit();
 }
};

const meerBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p&&(p.type==="vote"||p.type==="voteStart"||p.type==="rematch"))return this.meerMessage(p,ws);
 return meerBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: wordt geladen via /meer.js ----------
function meerClient(){
 const MEER=[
  {id:"pano",name:"Waar ben ik? (Geo-raadspel)",icon:"🌍"},
  {id:"draw",name:"Teken & Raad",icon:"✎"},
  {id:"mrwhite",name:"Mr White",icon:"🕵️"}
 ];
 let MV=null;

 const st=document.createElement("style");
 st.textContent=`
 .meer-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
 .meer-grid button{width:100%;padding:8px 6px;font-size:12px;border-radius:10px;background:#252b3b;color:#f8f6f0;box-shadow:none;border:1px solid #414960}
 .meer-grid .picked{border:2px solid #edc477}
 .meer-toast{position:fixed;top:62px;left:50%;transform:translateX(-50%);background:#252b3b;border:1px solid #edc477;color:#f8f6f0;border-radius:14px;padding:8px 14px;font-size:14px;z-index:60;max-width:92vw;text-align:center;box-shadow:0 8px 24px #0006;pointer-events:none;animation:meerT 3.4s ease forwards}
 @keyframes meerT{0%{opacity:0}8%{opacity:1}85%{opacity:1}100%{opacity:0}}
 `;
 document.head.appendChild(st);

 function toast(text){
  const t=document.createElement("div");
  t.className="meer-toast";
  t.textContent=text;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),3500);
 }
 // Aankondigingen van de server (naam "Feesthal") als toast. Oude berichten bij het verbinden negeren.
 const baseAdd=addMessage;
 addMessage=function(m){
  baseAdd(m);
  if(m.name==="Feesthal"&&Date.now()-(m.at||0)<6000)toast(m.text);
 };

 function addVote(g){
  $("meerVote")?.remove();
  const box=$("gameContent");
  if(!box)return;
  const me=state?.players?.find(p=>p.id===playerId),counts=g.votes||{};
  const w=document.createElement("div");
  w.id="meerVote";
  w.innerHTML=`<div class="eyebrow" style="margin-top:8px">Stem op het volgende spel</div><div class="meer-grid">`
   +MEER.map(x=>`<button type="button" data-vote="${x.id}" class="${MV===x.id?"picked":""}">${x.icon} ${x.name}${counts[x.id]?" · "+counts[x.id]:""}</button>`).join("")
   +`</div>`+(me?.host?'<button type="button" id="rematch" style="width:100%;margin-top:8px;min-height:56px;font-size:17px">🔁 Nog één ronde (zelfde spel)</button><button type="button" id="voteStart" class="secondary" style="width:100%;margin-top:6px">Start het winnende spel nu</button>':"");
  box.appendChild(w);
  w.querySelectorAll("[data-vote]").forEach(b=>b.onclick=()=>{MV=b.dataset.vote;send("vote",{gameId:MV})});
  $("voteStart")?.addEventListener("click",()=>send("voteStart"));
  $("rematch")?.addEventListener("click",()=>send("rematch"));
 }

 const base=renderGame;
 renderGame=function(g){
  base(g);
  if(g&&g.id==="podium")addVote(g);
  else MV=null;
 };
}
const MEER_JS="("+meerClient.toString()+")();";
// ============================================================
// FEESTHAL alles: moeilijkheid, badges, alltime-klassement, geluid, meer vragen
// 1. Plak dit blok NA feesthal-meer.js en vóór `export default{`.
// 2. Voeg aan de HTML-injectie toe: <script src="/alles.js"></script> (na /meer.js).
// 3. Voeg in `export default` twee routes toe:
//    if(u.pathname==="/alles.js")return new Response(ALLES_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
//    if(u.pathname==="/api/lb")return env.ROOMS.get(env.ROOMS.idFromName("GLOBAL")).fetch("https://room/lb-get");
// ============================================================

// ---------- Meer vragen (toegevoegd aan de bestaande banken) ----------
QUIZ.push(
["Hoe heet de hoofdstad van Japan?","Tokio","Osaka","Kyoto","Nagoya"],
["Hoeveel procent van de lucht bestaat ongeveer uit zuurstof?","21 procent","78 procent","50 procent","10 procent"],
["Welke planeet staat het dichtst bij de zon?","Mercurius","Venus","Mars","Aarde"],
["Wie schilderde De Nachtwacht?","Rembrandt","Vermeer","Van Gogh","Frans Hals"],
["Hoeveel zijden heeft een achthoek?","8","6","7","10"],
["Welke kleuren heeft de Nederlandse vlag van boven naar beneden?","Rood, wit, blauw","Blauw, wit, rood","Rood, geel, blauw","Oranje, wit, blauw"],
["Welk getokkeld instrument heeft zes snaren?","Gitaar","Viool","Cello","Harp"],
["Wat is de grootste ster in ons zonnestelsel?","De zon","Sirius","Betelgeuze","De maan"],
["Wie schreef de roman 'Max Havelaar'?","Multatuli","Vondel","Gorter","Hooft"],
["In welk jaar werd het Koninkrijk der Nederlanden gesticht?","1815","1848","1900","1945"],
["Welk land won het WK voetbal in 2010?","Spanje","Nederland","Duitsland","Brazilië"],
["Welk is het hoogste gebergte van Europa?","De Alpen","De Pyreneeën","De Karpaten","De Apennijnen"],
["Welk dier met een zwart-witte vacht eet vooral bamboe?","De reuzenpanda","De koala","De luiaard","De wasbeer"],
["Hoeveel is 12 × 12?","144","124","132","121"],
["Welke vitamine maakt je lichaam aan door zonlicht?","Vitamine D","Vitamine C","Vitamine A","Vitamine B12"],
["Welk orgaan pompt het bloed door het lichaam?","Het hart","De lever","De longen","De nieren"],
["Hoeveel kleuren heeft een klassieke regenboog?","7","6","5","8"]
);
SPREUK.push(
["Oost west,","thuis best"],
["Een goed begin is het halve","werk"],
["Lege vaten klinken het","hardst"],
["Ieder voor zich en God voor","ons allen"],
["Wie zoekt,","die vindt"],
["Men moet het ijzer smeden","terwijl het heet is"],
["Ochtendstond","heeft goud in de mond"],
["Vele handen maken","licht werk"]
);

// ---------- Moeilijkheid ----------
let MEER_DIFF="normaal";
const DIFF_FACTOR={makkelijk:1.4,normaal:1,moeilijk:0.7};
FeesthalRoom.prototype.meerFactor=function(){return DIFF_FACTOR[this.data.difficulty]||1};

// Alle speltijden (ook geo, draw, estimate en Hoger of Lager) via deze wrapper
const allesBaseTimer=FeesthalRoom.prototype.timer;
FeesthalRoom.prototype.timer=function(id){return Math.max(5,Math.round(allesBaseTimer.call(this,id)*this.meerFactor()))};

// Rekenopgaven per moeilijkheid
function meerRekenen(n,diff){
 const easy=diff==="makkelijk",hard=diff==="moeilijk"||(diff!=="makkelijk"&&n>=4);
 const op=["+","−","×"][xrnd(0,2)];
 const hi=easy?30:hard?199:99,mul=easy?10:hard?19:12;
 let a,b,r;
 if(op==="+"){a=xrnd(easy?5:10,hi);b=xrnd(easy?5:10,hi);r=a+b}
 else if(op==="−"){a=xrnd(easy?10:20,hard?300:99);b=xrnd(1,a);r=a-b}
 else{a=xrnd(2,mul);b=xrnd(2,mul);r=a*b}
 return{prompt:`${a} ${op} ${b} = ?`,answer:String(r)};
}

// Extra-spellen: rekenopgaven en tijd per moeilijkheid
const allesBaseExtra=FeesthalRoom.prototype.extraRound;
FeesthalRoom.prototype.extraRound=function(id,n){
 MEER_DIFF=this.data.difficulty||"normaal";
 allesBaseExtra.call(this,id,n);
 const g=this.data.game;
 if(!g||g.id!==id)return;
 if(id==="rekenen"){const r=meerRekenen(n,MEER_DIFF);this.extra.answer=r.answer;g.prompt=r.prompt}
 // Geen extra tijdscaling hier: extraRound gebruikt this.timer(id) en die
 // wrapper past de moeilijkheidsfactor al toe. Dubbel schalen maakte
 // makkelijk 1,96x en moeilijk 0,49x zo lang.
};

// Moeilijkheid meesturen in de status, zodat de admin-keuze klopt
const allesBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=allesBaseState.call(this,viewerId);
 m.difficulty=this.data.difficulty||"normaal";
 return m;
};

// ---------- Badges: rondewinnaar en langste combo ----------
const allesBaseRC=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return allesBaseRC.call(this);
 const before={};
 for(const pid of Object.keys(this.data.players))before[pid]=this.data.players[pid].score||0;
 await allesBaseRC.call(this);
 if(!g.revealed)return;
 let best=0,ids=[];
 for(const pid of Object.keys(this.data.players)){
  const p=this.data.players[pid],gain=(p.score||0)-before[pid];
  if(gain>best){best=gain;ids=[pid]}
  else if(gain>0&&gain===best)ids.push(pid);
  const n=this.meerStreak?.[pid]||0;
  if(n>(p.maxCombo||0))p.maxCombo=n;
 }
 for(const pid of ids)this.data.players[pid].wins=(this.data.players[pid].wins||0)+1;
};

// ---------- Alltime-klassement: aparte opslag, bijgewerkt bij elk podium ----------
const allesBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 allesBasePodium.call(this);
 const rows=[];
 for(const p of Object.values(this.data.players)){
  const delta=(p.score||0)-(p.credited||0);
  if(delta>0)rows.push({id:p.id,name:p.name,pts:delta});
  p.credited=p.score||0;
 }
 if(rows.length&&this.env?.ROOMS){
  this.ctx.waitUntil(this.env.ROOMS.get(this.env.ROOMS.idFromName("GLOBAL"))
   .fetch("https://room/lb-add",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({rows})}).catch(()=>{}));
 }
};

// Routes op het GLOBAL-object: /lb-add (schrijven) en /lb-get (top 15)
const allesBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 const u=new URL(req.url);
 if(u.pathname==="/lb-add"&&req.method==="POST"){
  const body=await req.json().catch(()=>({}));
  const rows=Array.isArray(body.rows)?body.rows:[];
  await this.ctx.blockConcurrencyWhile(async()=>{
   const lb=(await this.ctx.storage.get("lb"))||{};
   for(const r of rows){
    if(!r||!r.id)continue;
    const e=lb[r.id]||{name:"",pts:0};
    lb[r.id]={name:String(r.name||e.name).slice(0,18),pts:e.pts+Math.max(0,Number(r.pts)||0)};
   }
   await this.ctx.storage.put("lb",lb);
  });
  return json({ok:true});
 }
 if(u.pathname==="/lb-get"){
  const lb=(await this.ctx.storage.get("lb"))||{};
  return json({top:Object.values(lb).sort((a,b)=>b.pts-a.pts).slice(0,15)});
 }
 return allesBaseFetch.call(this,req);
};

// ---------- Berichten: moeilijkheid instellen (alleen host) ----------
const allesBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p&&p.type==="difficulty"){
  await this.ready;
  const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
  if(me?.host&&["makkelijk","normaal","moeilijk"].includes(p.value)){
   this.data.difficulty=p.value;
   await this.save();
   this.broadcast();
  }
  return;
 }
 return allesBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: wordt geladen via /alles.js ----------
function allesClient(){
 const st=document.createElement("style");
 st.textContent="#cbSnd{all:unset;cursor:pointer;font-size:16px;padding:0 4px}";
 document.head.appendChild(st);

 // Geluid met Web Audio: geen bestanden nodig
 let AC=null,muted=localStorage.getItem("feesthal-mute")==="1";
 const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
 document.addEventListener("pointerdown",()=>{const c=ac();if(c&&c.state!=="running")c.resume()});
 function beep(f,dur,delay,vol,type){
  const c=ac();if(!c||localStorage.getItem("feesthal-mute")==="1")return; // mute vers lezen: ook uitzetten via Uiterlijk/presets dempt direct
  const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;
  o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(c.destination);
  o.start(t);o.stop(t+dur+0.02);
 }
 const SFX={
  round:()=>{beep(660,.1,0,.06,"sine");beep(880,.14,.12,.06,"sine")},
  reveal:()=>{beep(520,.12,0,.06,"triangle");beep(390,.18,.12,.06,"triangle")},
  good:()=>{beep(784,.1,0,.06,"sine");beep(988,.16,.1,.06,"sine")},
  combo:()=>{[523,659,784,1047].forEach((f,i)=>beep(f,.12,i*.09,.07,"triangle"))},
  podium:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>beep(f,.16,i*.13,.07,"triangle"))}
 };

 // Geluidsknop in de codebalk
 const cb=$("codeBar");
 if(cb){
  const b=document.createElement("button");
  b.id="cbSnd";b.type="button";b.textContent=muted?"🔇":"🔊";
  b.onclick=()=>{muted=!muted;localStorage.setItem("feesthal-mute",muted?"1":"0");b.textContent=muted?"🔇":"🔊"};
  cb.append(b);
 }

 // Moeilijkheid in de admin
 const card=document.querySelector("#panel-admin .card");
 if(card){
  const sec=document.createElement("div");
  sec.className="setting-section";
  sec.innerHTML='<h3>🧭 Moeilijkheid</h3><p class="note">Geldt voor alle spellen met tijd of rekenwerk.</p><select id="diffSel"><option value="makkelijk">Makkelijk: meer tijd</option><option value="normaal">Normaal</option><option value="moeilijk">Moeilijk: minder tijd, zwaarder rekenen</option></select>';
  card.append(sec);
  $("diffSel").onchange=()=>send("difficulty",{value:$("diffSel").value});
 }

 // Alltime-klassement in de lobby
 const lb=document.createElement("div");
 lb.className="card";
 lb.innerHTML='<div class="topbar"><h2>Alltime klassement</h2><span class="eyebrow">Alle avonden</span></div><div id="lbList" class="players"><p class="hint">Laden…</p></div>';
 $("panel-home").append(lb);
 function refreshLB(){
  // Zuinig pollen: alleen zichtbaar in de lobby, niet op het
  // startscherm, niet tijdens een spel, niet in achtergrond.
  if(document.hidden)return;
  if(!document.body.hasAttribute?.("data-inroom"))return;
  if(document.body.hasAttribute?.("data-ingame"))return;
  if($("panel-home")?.classList.contains("hidden"))return;
  fetch("/api/lb").then(r=>r.json()).then(d=>{
   const lijst=$("lbList");if(!lijst)return;
   lijst.innerHTML=(d.top||[]).map((x,i)=>`<div class="player"><b>${i+1}</b><span class="player-name">${escapeHtml(x.name)}</span><span class="score">${x.pts} ${escapeHtml(pointUnit())}</span></div>`).join("")||'<p class="hint">Nog geen scores.</p>';
  }).catch(()=>{});
 }
 refreshLB();
 setInterval(refreshLB,60000);
 document.addEventListener?.("visibilitychange",()=>{if(!document.hidden)refreshLB()});

 // Badges op het podium
 function addBadges(){
  const box=$("gameContent");
  if(!box)return;
  $("allesBadges")?.remove();
  const lines=[];
  for(const p of state?.players||[]){
   const b=[];
   if(p.wins)b.push(`🏆 ${p.wins}× rondewinnaar`);
   if((p.maxCombo||0)>=3)b.push(`🔥 combo ×${p.maxCombo}`);
   if(b.length)lines.push(`<div class="player"><span class="player-name">${escapeHtml(p.name)}</span><span class="player-meta">${b.join(" · ")}</span></div>`);
  }
  if(!lines.length)return;
  const d=document.createElement("div");
  d.id="allesBadges";
  d.innerHTML=`<div class="eyebrow" style="margin-top:8px">Badges</div><div class="players">${lines.join("")}</div>`;
  box.appendChild(d);
 }

 // Geluid bij rondes, onthullingen en het podium
 let lastRound="",lastRev=false,lastPodium=false;
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  const sel=$("diffSel");
  if(sel&&d.difficulty&&document.activeElement!==sel)sel.value=d.difficulty;
 };
 const baseGame=renderGame;
 renderGame=function(g){
  baseGame(g);
  if(!g)return;
  if(g.id==="podium"){
   addBadges();
   if(!lastPodium){lastPodium=true;SFX.podium();refreshLB()}
   return;
  }
  lastPodium=false;
  const rk=g.id+":"+g.startedAt+":"+g.round;
  if(rk!==lastRound){lastRound=rk;lastRev=false;SFX.round()}
  if(g.revealed&&!lastRev){lastRev=true;SFX.reveal()}
 };

 // Aankondigingen van de server: geluid bij combo's en dubbele punten
 const baseAdd=addMessage;
 addMessage=function(m){
  baseAdd(m);
  if(m.name==="Feesthal"&&Date.now()-(m.at||0)<6000){
   if(/combo/.test(m.text))SFX.combo();
   else if(/Dubbele/.test(m.text))SFX.good();
  }
 };
}
const ALLES_JS="("+allesClient.toString()+")();";
// ============================================================
// FEESTHAL reparatieronde
// Plak dit blok NA feesthal-alles.js en vóór `export default{`.
// Er zijn geen route- of injectiewijzigingen nodig.
// ============================================================

// ---------- Inhoud ----------
{
 // "Hoogste gebergte van Europa" is de Kaukasus (Elbroes), niet de Alpen. Vraag aangepast.
 const i=QUIZ.findIndex(q=>q[0].startsWith("Welk is het hoogste gebergte"));
 if(i>=0)QUIZ[i]=["Welk gebergte bevat de Mont Blanc, de hoogste berg van West-Europa?","De Alpen","De Pyreneeën","De Karpaten","De Apennijnen"];
 // Dubbelzinnige namen van locaties duidelijker maken
 for(const x of GEO_LOCATIONS){
  if(x.name==="Grote Markt")x.name="Grote Markt Groningen";
  if(x.name==="De Nachtwacht-locatie")x.name="Rijksmuseum (De Nachtwacht)";
 }
}

// ---------- 1. Tijdelijke staat bewaren ----------
// Antwoorden, pano-locaties, combo's en stemmen stonden alleen in het geheugen.
// Een Durable Object kan tussendoor uit het geheugen worden gehaald; dan was die informatie weg.
// Nu wordt ze meegeschreven in data.secret. Die sleutel zit niet in de status naar de spelers.
function fixRestore(room){
 if(room._fixRestored||!room.data)return;
 room._fixRestored=true;
 const s=room.data.secret||{};
 room.extra=s.extra||null;
 room.pano=s.pano||null;
 room.meerStreak=s.streak||{};
 room.votes=s.votes||{};
 room.zat=s.zat||null;
}
const fixBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 if(this.data&&this._fixRestored)this.data.secret={...(this.data.secret||{}),extra:this.extra||null,pano:this.pano||null,streak:this.meerStreak||{},votes:this.votes||{},zat:this.zat||null};
 return fixBaseSave.call(this);
};

const fixBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 fixRestore(this);
 return fixBaseFetch.call(this,req);
};

// ---------- 2. Berichten: kleinere tekenlijnen, chat afremmen ----------
// Tekenlijnen met veel decimalen maakten elke statusupdate zwaar. Nu max. 120 punten, 3 decimalen.
const fixBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 fixRestore(this);
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p?.type==="drawStroke"&&Array.isArray(p.stroke?.points)){
  p.stroke.points=p.stroke.points.slice(0,120).map(pt=>Array.isArray(pt)?pt.map(n=>Math.round(Number(n)*1000)/1000):pt);
  raw=JSON.stringify(p);
 }
 // Maximaal één chatbericht of reactie per 350 ms per speler
 if(p?.type==="chat"){
  const id=ws.deserializeAttachment()?.id,now=Date.now();
  this.fixLast=this.fixLast||{};
  if(now-(this.fixLast[id]||0)<350)return;
  this.fixLast[id]=now;
 }
 return fixBaseHandle.call(this,ws,raw);
};

// ---------- 3. Alarm: een fout mag het spel niet blijvend vastzetten ----------
// Als de alarmfunctie een fout gooide, werd het alarm niet opnieuw gezet. Het spel bleef dan hangen.
const fixBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 fixRestore(this);
 try{
  await fixBaseAlarm.call(this);
 }catch(err){
  console.error("Feesthal alarmfout:",err);
  const g=this.data?.game;
  if(g&&g.phase==="playing"&&!g.revealed){
   g.revealed=true;
   g.results=g.results||{};
   this.meerSay("Er ging iets mis met deze ronde. De partyleider kan verdergaan.");
  }
  await this.commit();
 }
};

// ---------- 4. Partyleider: als de host weg is, neemt de eerstvolgende speler het over ----------
// Zonder dit kon niemand het spel meer verder zetten als de host de verbinding verloor.
const fixBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 await this.ready;
 fixRestore(this);
 await fixBaseLeave.call(this,ws);
 const d=this.data;
 if(!d||d.players[d.hostId]?.connected)return;
 // Respijt: schermlock/app-wissel/wifi-hik mag het leiderschap niet
 // direct en permanent overdragen. Pas na 90s afwezigheid, gecontroleerd
 // bij elk volgend bericht (zie handle-wrapper hieronder).
 d.hostGoneAt=d.hostGoneAt||Date.now();
 if(!d.origHostId)d.origHostId=d.hostId;
 await this.commit();
};
// Bij elk bericht: host al >90s weg -> overdracht; oorspronkelijke
// host terug -> leiderschap terug (alleen als het automatisch was).
const fixBaseHandle2=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;fixRestore(this);
 const d=this.data,id=ws.deserializeAttachment()?.id;
 if(d&&id){
  if(d.origHostId&&id===d.origHostId&&d.hostId!==id&&d.hostAuto){
   d.hostId=id;d.hostAuto=false;d.hostGoneAt=null;
   for(const p of Object.values(d.players))p.host=p.id===id;
   this.meerSay(`👑 ${d.players[id]?.name||"De partyleader"} is terug als partyleader.`);
   await this.commit();
  }else if(d.players[d.hostId]?.connected){
   d.hostGoneAt=null;
  }else if(d.hostGoneAt&&Date.now()-d.hostGoneAt>90000){
   const next=this.connectedIds()[0];
   if(next&&next!==d.hostId){
    if(!d.origHostId)d.origHostId=d.hostId;
    d.hostId=next;d.hostAuto=true;d.hostGoneAt=null;
    for(const p of Object.values(d.players))p.host=p.id===next;
    this.meerSay(`${d.players[next].name} is nu partyleider (de vorige was weg).`);
    await this.commit();
   }
  }
 }
 return fixBaseHandle2.call(this,ws,raw);
};

// ---------- 5. Rekenen: "012" en "12,0" tellen als 12 ----------
const fixBaseER=FeesthalRoom.prototype.extraReveal;
FeesthalRoom.prototype.extraReveal=function(){
 const ans=this.extra?.answer;
 if(this.data.game?.id!=="reflex"&&ans!=null&&!isNaN(Number(ans))){
  for(const pid of Object.keys(this.extra.answers||{})){
   const v=String(this.extra.answers[pid]).trim().replace(",",".");
   if(v!==""&&!isNaN(Number(v)))this.extra.answers[pid]=String(Number(v));
  }
 }
 return fixBaseER.call(this);
};
// ============================================================
// FEESTHAL feest: vragenbank, herhalingsbewaking, valuta, competitie, oranje thema
// 1. Zet vragen.json naast je worker-bestand (maak die met maak-vragen.mjs).
//    Heb je die nog niet? Maak dan een bestand met: {"quiz":[],"estimate":[],"higher":[]}
// 2. Plak dit blok NA feesthal-fix.js en vóór `export default{`.
//    De import hieronder mag op topniveau midden in het bestand staan.
// 3. Injectie: voeg <script src="/feest.js"></script> toe na /alles.js.
// 4. Route in export default:
//    if(u.pathname==="/feest.js")return new Response(FEEST_JS,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
// ============================================================


const CUR_KEYS=["punten","munten","XP","sterren","tickets","EUR","USD","GBP","JPY","bitter","oliebol","frikandel","kroket","biertje","stroop","pinda","turf","eierbal","haring","tompouce","gehaktbal","friet","pepernoot","drop","kaas","knakworst","beschuit","eurocent","kerstkrans","koningskroon","paasei","pinksterbloem"];
const FEEST={quiz:QBANK.quiz||[],estimate:QBANK.estimate||[],higher:QBANK.higher||[]};
QUIZ.push(...FEEST.quiz.map(x=>[x.q,x.a,...x.w]));
ESTIMATE_QUESTIONS.push(...FEEST.estimate.map(x=>({prompt:x.prompt,answer:x.answer,unit:x.unit,explanation:x.explanation})));
HIGHER_ITEMS.push(...FEEST.higher.map(x=>[x.la,x.va,x.lb,x.vb,x.exp]));

// ---------- Herhaling: per kamer onthouden welke vragen al gespeeld zijn ----------
// Per soort maximaal 2000 bijgehouden. Daarna begint de lijst opnieuw, maar pas na 2000 verschillende vragen.
FeesthalRoom.prototype.markUsed=function(kind,idx){
 if(idx==null||idx<0)return;
 const d=this.data.played||(this.data.played={});
 const a=d[kind]||(d[kind]=[]);
 if(!a.includes(idx))a.push(idx);
 if(a.length>2000)a.splice(0,a.length-2000);
};
FeesthalRoom.prototype.unusedFirst=function(kind,pool){
 const used=new Set(this.data.played?.[kind]||[]);
 return [...shuffle(pool.filter(i=>!used.has(i))),...shuffle(pool.filter(i=>used.has(i)))];
};

// Wikikennis: Hoger of Lager gebruikt 20 vergelijkingen per spel, nog niet gespeeld eerst
const fBaseStartHigher=FeesthalRoom.prototype.startHigher;
FeesthalRoom.prototype.startHigher=function(){
 fBaseStartHigher.call(this);
 const g=this.data.game;
 g.deck=this.unusedFirst("higher",HIGHER_ITEMS.map((_,i)=>i)).slice(0,20);
 g.question=makeHigher(HIGHER_ITEMS[g.deck[0]]);
 this.markUsed("higher",g.deck[0]);
};
const fBaseSetHigher=FeesthalRoom.prototype.setHigherRound;
FeesthalRoom.prototype.setHigherRound=function(n){
 fBaseSetHigher.call(this,n);
 this.markUsed("higher",this.data.game.deck[n]);
};

// Schat het! en Wereldraadsel: eerst de nog niet gespeelde vragen
const fBaseStartEst=FeesthalRoom.prototype.startEstimate;
FeesthalRoom.prototype.startEstimate=function(round,order){
 const o=round===0?this.unusedFirst("estimate",order):order;
 fBaseStartEst.call(this,round,o);
 this.markUsed("estimate",o[round]);
};
const fBaseGeo=FeesthalRoom.prototype.startGeo;
FeesthalRoom.prototype.startGeo=function(round,order){
 const o=round===0?this.unusedFirst("geo",order):order;
 fBaseGeo.call(this,round,o);
 this.markUsed("geo",o[round]);
};

// Teken & Raad: woorden die al in de kamer gespeeld zijn, uitsluiten
const fBaseDraw=FeesthalRoom.prototype.startDraw;
FeesthalRoom.prototype.startDraw=function(round,prev){
 const played=(this.data.played?.draw||[]).map(i=>DRAW_WORDS[i]?.word).filter(Boolean);
 fBaseDraw.call(this,round,{usedWords:[...(prev?.usedWords||[]),...played]});
 this.markUsed("draw",DRAW_WORDS.findIndex(x=>x.word===this.data.game.secretWord));
};

// Weetjes-quiz en Spreekwoorden: elke ronde een nog niet gespeelde vraag
const fBaseExtra=FeesthalRoom.prototype.extraRound;
FeesthalRoom.prototype.extraRound=function(id,n){
 fBaseExtra.call(this,id,n);
 const g=this.data.game;
 if(!g||g.id!==id)return;
 if(id==="quiz"){
  const idx=this.unusedFirst("quiz",QUIZ.map((_,i)=>i))[0];
  const q=QUIZ[idx];
  g.prompt=q[0];
  g.options=shuffle(q.slice(1));
  this.extra.answer=q[1];
  this.markUsed("quiz",idx);
 }
 if(id==="spreuk"){
  const idx=this.unusedFirst("spreuk",SPREUK.map((_,i)=>i))[0];
  const s=SPREUK[idx];
  g.prompt=s[0]+" …";
  g.options=shuffle([s[1],...shuffle(SPREUK.filter(x=>x!==s).map(x=>x[1])).slice(0,3)]);
  this.extra.answer=s[1];
  this.markUsed("spreuk",idx);
 }
};

// ---------- Competitie: wie leidt, en een "Oei" bij een grote ronde ----------
const fBaseRC=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return fBaseRC.call(this);
 const leader=()=>{let best=null;for(const p of Object.values(this.data.players)){if((p.score||0)>0&&(!best||(p.score||0)>(best.score||0)))best=p}return best};
 const before=leader(),snap={};
 for(const pid of Object.keys(this.data.players))snap[pid]=this.data.players[pid].score||0;
 await fBaseRC.call(this);
 const after=leader();
 if(after&&before&&after.id!==before.id)this.meerSay(`🏁 ${after.name} neemt de leiding over van ${before.name}!`);
 else if(after&&!before)this.meerSay(`🏁 ${after.name} staat aan de leiding!`);
 for(const pid of Object.keys(this.data.players)){
  const gain=(this.data.players[pid].score||0)-(snap[pid]||0);
  if(gain>=1000)this.meerSay(`💥 Oei! ${this.data.players[pid].name} scoort +${gain} in één ronde!`);
 }
};

// ---------- Valuta: alleen weergave, de punten blijven gelijk ----------
const fBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=fBaseState.call(this,viewerId);
 // Eén punt-eenheid voor alles. Oude kamers met alleen een
 // pointUnit-instelling nemen die over als valuta.
 m.currency=this.data.currency
  ||(["munten","XP","sterren","tickets"].includes(this.data.settings?.global?.pointUnit)
     ?this.data.settings.global.pointUnit:"punten");
 return m;
};
const fBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;
 try{p=JSON.parse(raw)}catch{}
 if(p?.type==="currency"){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  if(this.data?.players?.[id]?.host&&CUR_KEYS.includes(p.value)){
   this.data.currency=p.value;
   await this.save();
   this.broadcast();
  }
  return;
 }
 return fBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: wordt geladen via /feest.js ----------
function feestClient(){
 const CUR={
  punten:{p:"",een:" punt",meer:" punten",rate:1,dec:0},
  munten:{p:"",een:" munt",meer:" munten",rate:1,dec:0},
  XP:{p:"",een:" XP",meer:" XP",rate:1,dec:0},
  sterren:{p:"",een:" ster",meer:" sterren",rate:1,dec:0},
  tickets:{p:"",een:" ticket",meer:" tickets",rate:1,dec:0},
  EUR:{p:"€ ",een:"",meer:"",rate:0.01,dec:2},
  USD:{p:"$ ",een:"",meer:"",rate:0.01,dec:2},
  GBP:{p:"£ ",een:"",meer:"",rate:0.01,dec:2},
  JPY:{p:"¥ ",een:"",meer:"",rate:1,dec:0},
  bitter:{p:"",een:" bitterbal 🟤",meer:" bitterballen 🟤",rate:0.01,dec:0,floor:true},
  oliebol:{p:"",een:" oliebol 🎆",meer:" oliebollen 🎆",rate:0.01,dec:0,floor:true},
  frikandel:{p:"",een:" frikandel 🌭",meer:" frikandellen 🌭",rate:0.005,dec:0,floor:true},
  kroket:{p:"",een:" kroket 🍟",meer:" kroketten 🍟",rate:0.01,dec:0,floor:true},
  biertje:{p:"",een:" biertje 🍺",meer:" biertjes 🍺",rate:0.002,dec:0,floor:true},
  stroop:{p:"",een:" stroopwafel 🧇",meer:" stroopwafels 🧇",rate:0.002,dec:0,floor:true},
  pinda:{p:"",een:" zakje pinda's 🥜",meer:" zakjes pinda's 🥜",rate:0.05,dec:0,floor:true},
  turf:{p:"",een:" turfje 🟫",meer:" turfjes 🟫",rate:0.01,dec:0,floor:true},
  eierbal:{p:"",een:" eierbal 🥚",meer:" eierballen 🥚",rate:0.005,dec:0,floor:true},
  haring:{p:"",een:" haring 🐟",meer:" haringen 🐟",rate:0.005,dec:0,floor:true},
  tompouce:{p:"",een:" tompouce 🍰",meer:" tompoucen 🍰",rate:0.005,dec:0,floor:true},
  gehaktbal:{p:"",een:" gehaktbal 🧆",meer:" gehaktballen 🧆",rate:0.01,dec:0,floor:true},
  friet:{p:"",een:" frietje 🍟",meer:" frietjes 🍟",rate:0.1,dec:0,floor:true},
  pepernoot:{p:"",een:" pepernoot 🟠",meer:" pepernoten 🟠",rate:0.1,dec:0,floor:true},
  drop:{p:"",een:" dropje ⚫",meer:" dropjes ⚫",rate:0.1,dec:0,floor:true},
  kaas:{p:"",een:" kaasblokje 🧀",meer:" kaasblokjes 🧀",rate:0.05,dec:0,floor:true},
  knakworst:{p:"",een:" knakworst 🌭",meer:" knakworsten 🌭",rate:0.02,dec:0,floor:true},
  beschuit:{p:"",een:" beschuit 🍞",meer:" beschuiten 🍞",rate:0.02,dec:0,floor:true},
  eurocent:{p:"",een:" eurocent 🪙",meer:" eurocent 🪙",rate:1,dec:0,floor:true},
  kerstkrans:{p:"",een:" kerstkransje 🎄",meer:" kerstkransjes 🎄",rate:0.02,dec:0,floor:true},
  koningskroon:{p:"",een:" koningskroon 👑",meer:" koningskronen 👑",rate:0.001,dec:0,floor:true},
  paasei:{p:"",een:" paaseitje 🐣",meer:" paaseitjes 🐣",rate:0.02,dec:0,floor:true},
  pinksterbloem:{p:"",een:" pinksterbloem 🕊️",meer:" pinksterbloemen 🕊️",rate:0.002,dec:0,floor:true}
 };
 const basePU=pointUnit;
 const EENHEID={punten:"punten",munten:"munten",XP:"XP",sterren:"sterren",tickets:"tickets"};
 pointUnit=function(){
  const c=state?.currency;
  if(c&&EENHEID[c])return EENHEID[c];
  if(c)return ""; // omgerekende valuta: convert() zet het label erbij
  return basePU();
 };
 const fmt=n=>{
  const c=CUR[state?.currency];
  if(!c)return String(n);
  let v=n*c.rate;
  if(c.floor)v=Math.floor(v);
  return c.p+v.toLocaleString("nl-NL",{minimumFractionDigits:c.dec,maximumFractionDigits:c.dec})
   +(v===1?c.een:c.meer);
 };
 // Scores in de pagina omzetten naar de gekozen valuta (elke 300 ms, dus ook na herbouw van het scherm)
 function convert(){
  if(!state?.currency)return;
  const zet=el=>{
   // Alleen kale punten omzetten. Anders zet de volgende tick de eigen
   // output ("10 bitterballen") opnieuw om en zakt alles naar 0.
   if(el.querySelector?.("span"))return; // podium count-up loopt: niet halverwege bevriezen
   const m=el.textContent.match(/^\s*(-?\d+)\s*(punten|munten|XP|sterren|tickets)?\s*$/);
   if(m)el.textContent=fmt(Number(m[1]));
  };
  document.querySelectorAll(".score,.podium-points,.lq-score").forEach(zet);
  if(!EENHEID[state.currency])
   document.querySelectorAll(".live-score strong,#vbPunten").forEach(zet);
 }
 setInterval(()=>{if(!document.hidden)convert()},1500);

 // Oranje Nederlands thema
 const st=document.createElement("style");
 st.textContent=`
 :root{--gold:#ff7a00}
 body{background:radial-gradient(ellipse at 50% -10%,#ff8c1a 0,#7a2f00 40%,#1b0c02 100%)!important}
 button{background:linear-gradient(135deg,#ff9f2e,#e85d04)!important;color:#1b0c02!important}
 button.secondary,button.ghost{background:#3a2412!important;color:#ffe6c7!important;border:1px solid #7a4b1f!important}
 .brand h1{color:#ffb35c!important;text-shadow:0 4px 24px #ff7a0066!important}
 .brand .eyebrow{color:#fff!important;text-shadow:0 1px 8px #000a!important}
 .brand p{color:#ffe6c7!important;text-shadow:0 1px 8px #000a!important}
 .brand-mark{background:linear-gradient(145deg,#ffb35c,#e85d04)!important}
 .card{border-color:#5a3418!important}
 .hero{background:radial-gradient(ellipse at 50% 0,#8a3d00 0,#3a1d08 60%,#24130a 100%)!important}
 .tab.active{background:#ff9f2e!important}
 input:focus,select:focus{border-color:#ff9f2e!important}
 #cbCode{color:#ffb35c!important}
 .rain{position:fixed;top:-40px;font-size:24px;z-index:70;pointer-events:none;animation:feestFall 3.5s linear forwards}
 @keyframes feestFall{to{transform:translateY(110vh) rotate(360deg)}}
 body[data-effects="off"] .rain{display:none}
 `;
 document.head.appendChild(st);
 const h1=document.querySelector(".brand h1");
 if(h1&&!h1.dataset.nl){h1.dataset.nl="1";h1.textContent="🇳🇱 "+h1.textContent}


 // Valuta kiezen in de admin
 const card=document.querySelector("#panel-admin .card");
 if(card){
  const sec=document.createElement("div");
  sec.className="setting-section";
  sec.innerHTML='<h3>💶 Punt-eenheid</h3><p class="note">Alleen weergave: de punten zelf veranderen niet.</p><select id="curSel"><option value="punten">Punten</option><option value="munten">Munten</option><option value="XP">XP</option><option value="sterren">Sterren</option><option value="tickets">Tickets</option><option value="EUR">Euro (€)</option><option value="USD">Dollar ($)</option><option value="GBP">Pond (£)</option><option value="JPY">Yen (¥)</option><option value="bitter">Bitterballen 🟤</option><option value="oliebol">Oliebollen 🎆</option><option value="frikandel">Frikandellen 🌭</option><option value="kroket">Kroketten 🍟</option><option value="biertje">Biertjes 🍺</option><option value="stroop">Stroopwafels 🧇</option><option value="pinda">Zakjes pinda\'s 🥜</option><option value="turf">Turfjes (Klazienaveen!) 🟫</option><option value="eierbal">Eierballen 🥚</option><option value="haring">Haringen 🐟</option><option value="tompouce">Tompoucen 🍰</option><option value="gehaktbal">Gehaktballen 🧆</option><option value="friet">Frietjes 🍟</option><option value="pepernoot">Pepernoten 🟠</option><option value="drop">Dropjes ⚫</option><option value="kaas">Kaasblokjes 🧀</option><option value="knakworst">Knakworsten 🌭</option><option value="beschuit">Beschuiten 🍞</option><option value="eurocent">Eurocent 🪙</option><option value="kerstkrans">Kerstkransjes 🎄</option><option value="koningskroon">Koningskronen 👑</option><option value="paasei">Paaseitjes 🐣</option><option value="pinksterbloem">Pinksterbloemen 🕊️</option></select><p class="note" id="curVoorbeeld"></p>';
  card.append(sec);
  $("curSel").onchange=()=>send("currency",{value:$("curSel").value});
 }

 // Confetti-regen op het podium
 function rain(){
  const emo=["🧡","🎉","🇳🇱","🎊","🟠","✨"];
  for(let i=0;i<36;i++){
   const s=document.createElement("span");
   s.className="rain";
   s.textContent=emo[i%emo.length];
   s.style.left=Math.random()*96+"%";
   s.style.animationDelay=Math.random()*1.5+"s";
   document.body.appendChild(s);
   setTimeout(()=>s.remove(),6000);
  }
 }
 const bState=renderState;
 renderState=function(d){
  bState(d);
  const s=$("curSel");
  if(s&&d.currency&&document.activeElement!==s)s.value=d.currency;
  const vb=$("curVoorbeeld");
  if(vb)vb.textContent="Voorbeeld: 1000 punten = "+fmt(1000);
 };
 let pod=false;
 const bGame=renderGame;
 renderGame=function(g){
  bGame(g);
  if(g?.id==="podium"){if(!pod){pod=true;rain()}}
  else pod=false;
 };
 convert();
}
const FEEST_JS="("+feestClient.toString()+")();";
// ============================================================
// FEESTHAL zaterdagavond: vijf nieuwe spellen + avondmodus + pauze
// Spellen: Blufquiz, Meest waarschijnlijke…, Golflengte,
// Zeg hetzelfde en Emoji-raadsel. Allemaal servergestuurd,
// 2–12 spelers, punten via award() (teams middelen dus mee),
// onthulling via de bestaande revealCurrent-keten (dubbele
// punten, combo's, badges en leiding-meldingen werken mee).
// Geheimen (echte antwoord, auteurs van blufs, doelpositie)
// staan alleen in this.zat en worden in data.secret bewaard
// (zie feesthal-fix.js), nooit in de status naar spelers.
// ============================================================

const ZAT={bluf:{rounds:5},waarschijnlijk:{rounds:6},golf:{rounds:6},zeg:{rounds:6},emoji:{rounds:8},wie:{rounds:4}};
const ZAT_IDS=Object.keys(ZAT);
const ZAT_NAMES={bluf:"Blufquiz",waarschijnlijk:"Meest waarschijnlijke…",golf:"Golflengte",zeg:"Zeg hetzelfde",emoji:"Emoji-raadsel",wie:"Wie ben ik?"};
const ALLE_NAMEN={higher:"Hoger of Lager",geo:"Wereldraadsel",draw:"Teken & Raad",estimate:"Schat het!",pano:"🌍 Waar ben ik? (Geo-raadspel)",rekenen:"Snelrekenen",stroop:"Kleurenkwis",spreuk:"Spreekwoorden",quiz:"Weetjes-quiz",reflex:"Wachten op groen",...ZAT_NAMES};

// Blufquiz: [zin met ___, echt antwoord]. Eigen zinnen, antwoorden
// zijn gewone feiten; de lol zit in de verzonnen antwoorden.
const BLUF=[
["Een octopus heeft ___ harten.","drie"],
["De eerste Nederlandse astronaut heette ___ .","Wubbo Ockels"],
["Een groep flamingo's noem je een ___ .","flamboyance"],
["Het langste woord in het Nederlands dat je met één hand typt is ___ .","stewardess"],
["Een koe kan geen trap ___ .","aflopen"],
["De uitvinder van de pindakaas heette ___ .","Marcellus Gilmore Edson"],
["In Zwitserland is het verboden om na tien uur 's avonds ___ door te spoelen.","de wc"],
["Een slak kan wel ___ jaar slapen.","drie"],
["Het hart van een blauwe vinvis is zo groot als een ___ .","kleine auto"],
["De eerste computerbug was echt een ___ .","mot"],
["In Schotland is de eenhoorn het ___ dier.","nationale"],
["Een dag op Venus duurt langer dan een ___ op Venus.","jaar"],
["Het woord 'robot' komt uit het Tsjechisch en betekent ___ .","dwangarbeid"],
["Zeepaardjes zijn de enige dieren waarbij het ___ zwanger wordt.","mannetje"],
["De Eiffeltoren wordt in de zomer door de warmte ___ centimeter hoger.","vijftien"],
["Een groep uilen heet een ___ .","parlement"],
["Het eerste wat in de ruimte werd gegeten was ___ .","appelmoes"],
["In Japan kun je ijs kopen met de smaak ___ .","inktvis"],
["Een mens deelt ongeveer de helft van zijn DNA met een ___ .","banaan"],
["De oudste boom ter wereld is ruim ___ jaar oud.","vijfduizend"],
["Kangoeroes kunnen niet ___ lopen.","achteruit"],
["Het geluid van een eend heeft geen ___ .","echo"],
["In IJsland zijn er geen ___ .","muggen"],
["Een wolk weegt gemiddeld evenveel als ___ olifanten.","honderd"],
["De eerste sms ooit luidde: ___ .","vrolijk kerstfeest"],
["Zeesterren hebben geen ___ .","hersenen"],
["Het nationale dier van Schotland is de ___ .","eenhoorn"],
["Een bij moet voor één pot honing ongeveer ___ bloemen bezoeken.","twee miljoen"],
["In Frankrijk mag je een varken geen ___ noemen.","Napoleon"],
["De tong van een giraffe is ___ van kleur.","blauw"],
["Het langste plaatsnaam in Nederland is ___ .","Gasselterboerveenschemond"],
["Een groep kraaien heet een ___ .","moord"],
["Astronauten kunnen in de ruimte niet ___ .","boeren"],
["Het eerste dier in een heteluchtballon was een ___ .","schaap"],
["In Australië zijn er meer ___ dan mensen.","kangoeroes"],
["Een menselijke neus kan ongeveer ___ geuren onderscheiden.","een biljoen"]
];

// Meest waarschijnlijke…: stem op een speler aan tafel.
const WAARSCHIJNLIJK=[
"Wie valt als eerste in slaap op de bank?",
"Wie zou het langst overleven op een onbewoond eiland?",
"Wie wordt als eerste miljonair?",
"Wie vergeet altijd waar de sleutels liggen?",
"Wie kan het beste een geheim bewaren?",
"Wie zou zonder aarzelen een spin oppakken?",
"Wie is het meest verslaafd aan de telefoon?",
"Wie wint een eetwedstrijd bitterballen?",
"Wie zou verdwalen mét navigatie aan?",
"Wie wordt ooit beroemd op internet?",
"Wie huilt het eerst bij een zielige film?",
"Wie is het slechtst in liegen?",
"Wie zou een week zonder koffie niet overleven?",
"Wie danst het wildst als niemand kijkt?",
"Wie komt altijd te laat?",
"Wie zou het beste een toespraak improviseren?",
"Wie praat het meest tegen huisdieren?",
"Wie wordt als eerste opa of oma van de groep?",
"Wie kan het langst zonder lachen blijven kijken?",
"Wie zou meedoen aan een survivalprogramma?",
"Wie heeft de rommeligste auto?",
"Wie vergeet verjaardagen het vaakst?",
"Wie zou een spookhuis als eerste uitrennen?",
"Wie is het meest competitief bij bordspellen?",
"Wie kan het beste koken voor een heel gezelschap?",
"Wie zou per ongeluk een hele serie in één nacht kijken?",
"Wie heeft altijd honger, ook net na het eten?",
"Wie zou het eerst een eigen café openen?",
"Wie is het beste in het raden van liedjes?",
"Wie zou verdwalen in een eigen woonplaats?",
"Wie geeft de beste knuffels?",
"Wie zou een marathon uitlopen zonder training?",
"Wie is het meest bang voor onweer?",
"Wie kan het beste geheimen van anderen doorvertellen?",
"Wie zou als eerste op het podium klimmen bij karaoke?",
"Wie heeft de luidste lach?",
"Wie zou een maand zonder internet volhouden?",
"Wie wordt het eerst herkend door de snackbar?",
"Wie kan het beste een baby in slaap krijgen?",
"Wie zou een schatkaart het snelst oplossen?"
];

// Golflengte: [linkerpool, rechterpool]
const GOLF=[
["Koud","Heet"],["Saai","Spannend"],["Goedkoop","Duur"],["Zacht","Hard"],
["Langzaam","Snel"],["Stil","Luidruchtig"],["Lelijk","Mooi"],["Gevaarlijk","Veilig"],
["Oud","Nieuw"],["Klein","Groot"],["Smerig","Schoon"],["Moeilijk","Makkelijk"],
["Verdrietig","Vrolijk"],["Licht","Zwaar"],["Droog","Nat"],["Scherp","Bot"],
["Arm","Rijk"],["Zwak","Sterk"],["Donker","Licht"],["Vies","Lekker"],
["Traag","Vlug"],["Nutteloos","Nuttig"],["Kinderachtig","Volwassen"],["Gewoon","Bijzonder"],
["Vriendelijk","Onvriendelijk"],["Rustig","Druk"],["Plat","Hoog"],["Smal","Breed"],
["Zuur","Zoet"],["Bros","Stevig"],["Vervelend","Gezellig"],["Onbekend","Beroemd"]
];

// Zeg hetzelfde: categorie, iedereen schrijft één woord.
const ZEG=[
"Een kleur","Een dier op de boerderij","Iets in de koelkast","Een Nederlandse stad",
"Een sport","Iets wat je meeneemt naar het strand","Een muziekinstrument","Een groente",
"Een beroep","Iets in de badkamer","Een filmgenre","Een drankje",
"Iets wat rolt","Een boom","Een voertuig","Iets wat je aantrekt in de winter",
"Een insect","Iets in een gereedschapskist","Een maand","Een lichaamsdeel",
"Iets wat vliegt","Een snoepje","Een meubelstuk","Iets wat geluid maakt",
"Een land in Europa","Iets in de keuken","Een vis","Iets wat je leest",
"Een feestdag","Iets wat smelt","Een bloem","Iets in de slaapkamer",
"Een huisdier","Iets wat je op vakantie doet","Een getal onder de tien","Iets wat groen is"
];

// Emoji-raadsel: [emoji's, goed antwoord, drie foute]
const EMOJI=[
["🐶🚀🌙","Hond in de ruimte","Ruimtehondje","Maanwandeling","Sterrenhond"],
["🍟🧀🥓","Patat met kaas en spek","Kapsalon","Frikandel speciaal","Hamburger"],
["🌧️☂️💃","Dansen in de regen","Regenjas","Paraplu verkopen","Zingen onder de douche"],
["🏠🔥🚒","Brandweer blust huisbrand","Kampvuur","Huis te koop","Verhuizing"],
["🐱👑🏰","Kat is koning van het kasteel","Prinses op de erwt","Kattenhotel","Ridder te paard"],
["⚽🏆🎉","Voetbalteam wint de beker","Verjaardagsfeest","Sportdag op school","Goal!"],
["🚲🌷🇳🇱","Fietsen tussen de tulpen","Vakantie in Frankrijk","Tulpen plukken","Rondvaart"],
["🍕🍍🤔","Ananas op pizza: ja of nee?","Pizza bakken","Italiaans restaurant","Fruitmand"],
["🦁👑🌅","Koning van de savanne","Zonsopgang","Safari","Dierentuin"],
["📚🐛🤓","Boekenwurm","Studeren voor examen","Bibliotheek","Leesclub"],
["🎸🔥🤘","Rockconcert","Gitaarles","Kampvuurliedjes","Muziekfestival"],
["🐷💰🏦","Spaarvarken","Bankoverval","Varkensstal","Geld verdienen"],
["🌊🏄‍♂️☀️","Surfen op zee","Zwemles","Stranddag","Bootje varen"],
["🍰🎂🕯️","Verjaardagstaart met kaarsjes","Bakkerij","Bruiloft","High tea"],
["🚗💨🏁","Autorace","File op de snelweg","Rijles","Tankstation"],
["🦉🌙📖","Uil leest 's nachts","Avondschool","Sprookje voor het slapengaan","Nachtdienst"],
["🍦☀️😋","IJsje in de zon","Zomerfeest","IJssalon","Smeltende sneeuwpop"],
["🐝🍯🌻","Bij maakt honing","Bloemenwinkel","Zonnebloemveld","Picknick"],
["🎩🐰✨","Goochelaar tovert konijn","Circus","Toverstaf","Verkleedfeest"],
["🏋️💪🥇","Sterkste van de sportschool","Olympische Spelen","Krachttraining","Winnaar"],
["🌴🥥🏝️","Onbewoond eiland","Kokosnoot plukken","Tropische vakantie","Piraat"],
["🚂🌉🏔️","Trein door de bergen","Bergbeklimmen","Station","Rondreis"],
["🍓🥛🥤","Aardbeienmilkshake","Ontbijt","Smoothiebar","Koeien melken"],
["🦊🍇🌳","Vos en de druiven","Wijngaard","Boswandeling","Fruit plukken"],
["🎣🐟🌅","Vissen bij zonsopgang","Visrestaurant","Aquarium","Boot huren"],
["🧀🐭🕳️","Muis steelt kaas","Kaasmarkt","Muizenval","Gatenkaas"],
["🚀👨‍🚀🪐","Astronaut naar een andere planeet","Maanlanding","Sterrenkijken","Ruimteschip"],
["🍻🎉🪩","Feestavond met vrienden","Verjaardag","Discotheek","Café"]
];


// Wie ben ik?: iedereen ziet de identiteit van de anderen, behalve
// die van zichzelf. Stel ja/nee-vragen aan tafel en raad wie je bent.
// [emoji, identiteit, categorie]
const WIE=[
["🦁","Leeuw","Dier"],["🐧","Pinguïn","Dier"],["🦒","Giraffe","Dier"],["🐙","Octopus","Dier"],
["🦉","Uil","Dier"],["🐷","Varken","Dier"],["🦊","Vos","Dier"],["🐢","Schildpad","Dier"],
["🎅","Sinterklaas","Personage"],["🏴‍☠️","Piraat","Personage"],["🧙","Tovenaar","Personage"],
["👸","Prinses","Personage"],["🦸","Superheld","Personage"],["🧛","Vampier","Personage"],
["🤖","Robot","Personage"],["👽","Alien","Personage"],["🧑‍🚀","Astronaut","Beroep"],
["👨‍🍳","Kok","Beroep"],["👩‍⚕️","Dokter","Beroep"],["👮","Politieagent","Beroep"],
["🧑‍🚒","Brandweerman","Beroep"],["👨‍🏫","Leraar","Beroep"],["🦷","Tandarts","Beroep"],
["🎤","Zanger","Beroep"],["⚽","Voetballer","Beroep"],["🍕","Pizza","Eten"],
["🍦","IJsje","Eten"],["🧀","Kaas","Eten"],["🍌","Banaan","Eten"],["🌭","Hotdog","Eten"],
["🎂","Verjaardagstaart","Eten"],["🍟","Patat","Eten"],["🚲","Fiets","Voorwerp"],
["☂️","Paraplu","Voorwerp"],["🎸","Gitaar","Voorwerp"],["📱","Telefoon","Voorwerp"],
["🕰️","Klok","Voorwerp"],["🚀","Raket","Voorwerp"],["🏰","Kasteel","Plek"],
["🌋","Vulkaan","Plek"],["🏝️","Onbewoond eiland","Plek"],["🎪","Circus","Plek"],
["⚓","Kapitein","Beroep"],["🕵️","Detective","Personage"],["🧜","Zeemeermin","Personage"],
["🐲","Draak","Personage"],["🦄","Eenhoorn","Dier"],["🍄","Paddenstoel","Natuur"],
["🌻","Zonnebloem","Natuur"],["❄️","Sneeuwpop","Personage"],
["🐶","Bruno de beagle","Dier"],["🦩","Flamingo","Dier"],["🦔","Egel","Dier"],
["🦭","Zeehond","Dier"],["🦜","Papegaai","Dier"],["🐄","Koe","Dier"],
["🦓","Zebra","Dier"],["🐺","Wolf","Dier"],["🦇","Vleermuis","Dier"],
["🎩","Goochelaar","Personage"],["🧟","Zombie","Personage"],["👻","Spook","Personage"],
["🧚","Fee","Personage"],["🎅","Kerstman","Personage"],["🦸‍♀️","Superheldin","Personage"],
["🕺","Disco-danser","Personage"],["🧑‍🌾","Boer","Beroep"],["🧑‍🎨","Kunstenaar","Beroep"],
["🧑‍🔬","Wetenschapper","Beroep"],["💈","Kapper","Beroep"],["🧑‍⚖️","Rechter","Beroep"],
["🏋️","Gewichtheffer","Beroep"],["🧀","Kaasboer","Beroep"],["🍺","Bierbrouwer","Beroep"],
["🥞","Pannenkoek","Eten"],["🍩","Donut","Eten"],["🧇","Wafel","Eten"],
["🌮","Taco","Eten"],["🍣","Sushi","Eten"],["🥒","Augurk","Eten"],
["🧅","Ui","Eten"],["🍰","Gebakje","Eten"],["🎺","Trompet","Voorwerp"],
["🧭","Kompas","Voorwerp"],["🔦","Zaklamp","Voorwerp"],["🪁","Vlieger","Voorwerp"],
["🛼","Rolschaats","Voorwerp"],["🧸","Knuffelbeer","Voorwerp"],["🏖️","Strand","Plek"],
["🎡","Reuzenrad","Plek"],["🏟️","Stadion","Plek"],["🌉","Brug","Plek"],
["⛺","Tent","Plek"],["🌈","Regenboog","Natuur"],["⛈️","Onweersbui","Natuur"],
["🌵","Cactus","Natuur"],["🍁","Herfstblad","Natuur"]
];

const zatNorm=v=>String(v||"").trim().toLowerCase().replace(/\s+/g," ");
const zatDeck=bank=>shuffle(bank.map((_,i)=>i));

Object.assign(FeesthalRoom.prototype,{
 // ---------- Starten ----------
 async zatMessage(p,id,me,fail){
  const g=this.data.game;
  if(p.type==="startGame"&&ZAT_IDS.includes(p.gameId)){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   if(this.connectedIds().length<2){fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.zatStart(p.gameId);
   return true;
  }
  if(!g||!ZAT_IDS.includes(g.id)||g.revealed||g.phase!=="playing")return false;
  if(p.type==="zReveal"&&me.host){await this.revealCurrent();return true}
  if(!g.participants.includes(id))return true; // halverwege erbij: meekijken, volgende ronde meedoen
  if(g.guesses[id])return true; // één keer per fase, dubbele tikken tellen niet
  const tekst=String(p.value??"").trim().slice(0,60);
  if(p.type==="zTekst"&&(g.id==="bluf"&&g.fase==="schrijf"||g.id==="zeg")){
   if(tekst.length<1)return true;
   if(g.id==="bluf")this.zat.fakes[id]=tekst;else this.zat.words[id]=tekst;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zHint"&&g.id==="golf"&&g.fase==="hint"&&id===g.zenderId){
   if(tekst.length<1)return true;
   this.zat.hint=tekst;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zStem"&&g.id==="bluf"&&g.fase==="stem"){
   const idx=Number(p.value);
   if(!Number.isInteger(idx)||!this.zat.options[idx])return true;
   if(this.zat.options[idx].author===id)return true; // niet op je eigen bluf stemmen
   this.zat.votes[id]=idx;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zKies"&&g.id==="wie"){
   const idx=Number(p.value);
   const opties=this.zat.optiesPerSpeler?.[id]||[];
   if(!Number.isInteger(idx)||!opties[idx])return true;
   this.zat.picks[id]=opties[idx];
   this.zat.times[id]=Date.now();
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zKies"&&(g.id==="waarschijnlijk"||g.id==="emoji")){
   if(g.id==="waarschijnlijk"){
    if(!g.participants.includes(String(p.value)))return true;
    this.zat.picks[id]=String(p.value);
   }else{
    const idx=Number(p.value);
    if(!Number.isInteger(idx)||!g.options[idx])return true;
    this.zat.picks[id]=idx;
   }
   this.zat.times[id]=Date.now();
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zSteal"&&g.id==="golf"&&g.fase==="steal"&&(g.stealVoor||[]).includes(id)){
   if(!["links","rechts"].includes(p.value))return true;
   (this.zat.steal=this.zat.steal||{})[id]=p.value;
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(p.type==="zSlider"&&g.id==="golf"&&g.fase==="raad"&&id!==g.zenderId){
   const v=Number(p.value);
   if(!Number.isFinite(v))return true;
   this.zat.picks[id]=Math.max(0,Math.min(100,Math.round(v)));
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  return false;
 },
 zatStart(id){
  const bank={bluf:BLUF,waarschijnlijk:WAARSCHIJNLIJK,golf:GOLF,zeg:ZEG,emoji:EMOJI,wie:WIE}[id];
  this.zat={deck:zatDeck(bank),fakes:{},votes:{},options:[],words:{},picks:{},times:{},hint:null,target:null,answer:null,identiteiten:{},optiesPerSpeler:{}};
  this.zatRound(id,0);
 },
 zatRound(id,n){
  const z=this.zat,idx=z.deck[n%z.deck.length];
  const startedAt=Date.now(),endsAt=startedAt+this.timer(id)*1000;
  const basis={id,phase:"playing",round:n,total:this.roundsFor(id),participants:this.connectedIds(),
   guesses:{},results:{},revealed:false,startedAt,endsAt};
  z.fakes={};z.votes={};z.options=[];z.words={};z.picks={};z.times={};z.hint=null;z.target=null;z.answer=null;z.steal={};z.stealGedaan=false;z.eigenAuteurId=null;
  if(id==="bluf"){z.answer=BLUF[idx][1];this.data.game={...basis,fase:"schrijf",prompt:BLUF[idx][0]}}
  else if(id==="waarschijnlijk"){this.data.game={...basis,fase:"stem",prompt:WAARSCHIJNLIJK[idx]}}
  else if(id==="golf"){
   const ids=basis.participants;
   z.target=5+Math.floor(Math.random()*91);
   this.data.game={...basis,fase:"hint",prompt:"De zender ziet een geheime plek op de schaal en geeft één hint.",
    links:GOLF[idx][0],rechts:GOLF[idx][1],zenderId:ids[n%ids.length]};
  }
  else if(id==="zeg"){this.data.game={...basis,fase:"schrijf",prompt:ZEG[idx]}}
  else if(id==="wie"){
   // Unieke identiteit per speler; opties: eigen identiteit + 3 afleiders
   // uit dezelfde categorie (of willekeurig als de categorie te klein is).
   const ids=basis.participants;
   const gekozen=shuffle(WIE.map((_,i)=>i)).slice(0,ids.length);
   z.identiteiten={};z.optiesPerSpeler={};
   ids.forEach((pid,i)=>{
    const eigen=WIE[gekozen[i]];
    z.identiteiten[pid]=eigen;
    const zelfdeCat=shuffle(WIE.filter(w=>w[2]===eigen[2]&&w[1]!==eigen[1]));
    const rest=shuffle(WIE.filter(w=>w[2]!==eigen[2]));
    const afleiders=[...zelfdeCat,...rest].slice(0,3);
    z.optiesPerSpeler[pid]=shuffle([eigen,...afleiders]).map(w=>w[0]+" "+w[1]);
   });
   this.data.game={...basis,fase:"raad",prompt:"Wie ben ik?"};
  }
  else{const e=EMOJI[idx];z.answer=e[1];this.data.game={...basis,fase:"kies",prompt:e[0],options:shuffle(e.slice(1))}}
 },
 // Fase-overgang of onthulling; één ingang voor timer, host en iedereen-klaar.
 zatReveal(){
  const g=this.data.game,z=this.zat;
  if(g.id==="bluf"&&g.fase==="schrijf"){
   // Opties: echt antwoord + unieke blufs (niet het echte antwoord).
   const gezien=new Set([zatNorm(z.answer)]),opts=[{text:z.answer,author:null}];
   for(const pid of g.participants){
    const f=z.fakes[pid];
    if(!f||gezien.has(zatNorm(f)))continue;
    gezien.add(zatNorm(f));opts.push({text:f,author:pid});
   }
   // Te weinig opties (iedereen schreef het echte antwoord of niets):
   // vul aan met antwoorden uit andere vragen als afleiders.
   for(const item of shuffle(BLUF)){
    if(opts.length>=4)break;
    if(!gezien.has(zatNorm(item[1]))){gezien.add(zatNorm(item[1]));opts.push({text:item[1],author:null,afleider:true})}
   }
   z.options=shuffle(opts);z.votes={};
   g.fase="stem";g.options=z.options.map(o=>o.text);
   g.guesses={};
   // Wie het echte antwoord al schreef, stemt niet mee (die weet het al).
   for(const pid of g.participants)if(z.fakes[pid]&&zatNorm(z.fakes[pid])===zatNorm(z.answer))g.guesses[pid]=true;
   // Persoonlijke blufvraag: de auteur kent het antwoord en stemt
   // niet mee (bluf schrijven om anderen te vangen mag wel).
   if(z.eigenAuteurId&&g.participants.includes(z.eigenAuteurId))g.guesses[z.eigenAuteurId]=true;
   g.startedAt=Date.now();g.endsAt=g.startedAt+Math.max(20,this.timer("bluf"))*1000;
   return;
  }
  if(g.id==="golf"&&g.fase==="hint"){
   if(!z.hint)z.hint="(geen hint gegeven)";
   g.fase="raad";g.hint=z.hint;z.picks={};
   g.guesses={[g.zenderId]:true};
   g.startedAt=Date.now();g.endsAt=g.startedAt+this.timer("golf")*1000;
   return;
  }
  if(g.id==="golf"&&g.fase==="raad"&&!z.stealGedaan){
   // Steal-kans (zoals Wavelength): wie ruim miste (>10 ernaast)
   // mag nog gokken of het doel links of rechts van de eigen
   // slider zit. Goed = +200. Wie dichtbij zat, kijkt toe.
   const kandidaten=g.participants.filter(pid=>pid!==g.zenderId
    &&z.picks[pid]!=null&&Math.abs(z.picks[pid]-z.target)>10);
   if(kandidaten.length){
    z.stealGedaan=true;z.steal={};
    g.fase="steal";g.stealVoor=kandidaten;
    g.guesses={};
    for(const pid of g.participants)g.guesses[pid]=!kandidaten.includes(pid);
    g.startedAt=Date.now();
    g.endsAt=g.startedAt+Math.max(15,Math.ceil(this.timer("golf")/2))*1000;
    return;
   }
  }
  g.revealed=true;g.results={};
  const personal={};
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  if(g.id==="bluf"){
   const echtIdx=z.options.findIndex(o=>o.author===null&&!o.afleider);
   for(const pid of g.participants){
    let pts=0,correct=false;
    if(z.fakes[pid]&&zatNorm(z.fakes[pid])===zatNorm(z.answer)&&pid!==z.eigenAuteurId){pts+=1000;correct=true}
    else if(z.votes[pid]===echtIdx){pts+=1000;correct=true}
    const gevangen=Object.values(z.votes).filter(v=>z.options[v]?.author===pid).length;
    pts+=gevangen*500;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct,gevangen,bluf:z.fakes[pid]||null};
   }
   g.answer=z.answer;
   g.optiesUitslag=z.options.map((o,i)=>({text:o.text,echt:i===echtIdx,
    auteur:o.author?naam(o.author):null,
    stemmen:Object.keys(z.votes).filter(pid=>z.votes[pid]===i).map(naam)}));
  }else if(g.id==="waarschijnlijk"){
   const telling={};
   for(const pid of g.participants)if(z.picks[pid])telling[z.picks[pid]]=(telling[z.picks[pid]]||0)+1;
   const max=Math.max(0,...Object.values(telling));
   const winnaars=Object.keys(telling).filter(pid=>telling[pid]===max&&max>0);
   for(const pid of g.participants){
    const goed=winnaars.includes(z.picks[pid]);
    let pts=goed?600:0;
    if(winnaars.includes(pid))pts+=300;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct:goed,stemmen:telling[pid]||0,keuze:z.picks[pid]?naam(z.picks[pid]):null};
   }
   g.winnaars=winnaars.map(naam);
  }else if(g.id==="golf"){
   const raders=g.participants.filter(pid=>pid!==g.zenderId);
   let som=0,geteld=0;
   for(const pid of raders){
    const v=z.picks[pid],afstand=v==null?null:Math.abs(v-z.target);
    const basis=afstand==null?0:afstand<=5?1000:Math.max(0,1000-afstand*20);
    if(v!=null){som+=basis;geteld++}
    const stealKeuze=z.steal?.[pid]||null;
    const stealGoed=!!stealKeuze&&v!=null&&((stealKeuze==="links"&&z.target<v)||(stealKeuze==="rechts"&&z.target>v));
    const pts=basis+(stealGoed?200:0);
    if(stealGoed)((g.bonusUitleg=g.bonusUitleg||{})[pid]=g.bonusUitleg[pid]||{}).steal=200;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct:afstand!=null&&afstand<=10,waarde:v??null,afstand,
     steal:stealKeuze?{keuze:stealKeuze,goed:stealGoed,bonus:stealGoed?200:0}:null};
   }
   const zenderPts=geteld?Math.round(som/geteld/2):0;
   personal[g.zenderId]=zenderPts;
   g.results[g.zenderId]={points:zenderPts,correct:zenderPts>=250,waarde:null,afstand:null,zender:true};
   g.doel=z.target;g.hint=z.hint;
  }else if(g.id==="zeg"){
   const groepen={};
   for(const pid of g.participants){
    const w=z.words[pid];if(!w)continue;
    (groepen[zatNorm(w)]||=[]).push(pid);
   }
   for(const pid of g.participants){
    const w=z.words[pid],match=w?(groepen[zatNorm(w)]||[]).length-1:0;
    const pts=match>0?400+match*200:0;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct:match>0,woord:w||null,match};
   }
  }else if(g.id==="wie"){
   for(const pid of g.participants){
    const eigen=z.identiteiten[pid];
    const keuze=z.picks[pid]||null;
    const correct=!!eigen&&keuze===eigen[0]+" "+eigen[1];
    const duur=Math.max(1,g.endsAt-g.startedAt);
    const snelheid=correct&&z.times[pid]?Math.round(400*(1-(z.times[pid]-g.startedAt)/duur)):0;
    const pts=correct?800+Math.max(0,snelheid):0;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct,identiteit:eigen?eigen[0]+" "+eigen[1]:null,keuze};
   }
  }else if(g.id==="emoji"){
   for(const pid of g.participants){
    const keuze=z.picks[pid]==null?null:g.options[z.picks[pid]];
    const correct=keuze===z.answer;
    const duur=Math.max(1,g.endsAt-g.startedAt);
    const pts=correct?Math.max(100,Math.min(1000,Math.round(1000*(1-(z.times[pid]-g.startedAt)/duur)))):0;
    personal[pid]=pts;
    g.results[pid]={points:pts,correct,value:keuze};
   }
   g.answer=z.answer;
  }
  this.award(g,personal,this.data.settings.games[g.id]);
 },
 zatNext(){
  const g=this.data.game;
  if(this.goalDone()||g.round+1>=this.roundsFor(g.id))this.makePodium();
  else this.zatRound(g.id,g.round+1);
 }
});

// Iedereen klaar? Dan fase verder of onthullen. Alleen verbonden
// spelers tellen mee: even weg zijn straft dus niemand en blokkeert niets.
const zatBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data.game;
 if(!g||g.revealed||g.phase!=="playing"||!ZAT_IDS.includes(g.id))return zatBaseAuto.call(this);
 let pool=g.participants;
 if(g.id==="golf"&&g.fase==="hint")pool=[g.zenderId];
 else if(g.id==="golf"&&g.fase==="raad")pool=g.participants.filter(pid=>pid!==g.zenderId);
 else if(g.id==="golf"&&g.fase==="steal")pool=g.stealVoor||[];
 const live=pool.filter(pid=>this.data.players[pid]?.connected);
 if(live.length&&live.every(pid=>g.guesses[pid]))await this.revealCurrent();
};

// zNext alleen na de onthulling (host), via dezelfde ingang als de rest.
const zatBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id],g=this.data?.game;
 if(p&&me){
  // Pauze: alleen chat, profiel en hervatten gaan door.
  if(g?.pausedAt&&!["hervat","chat","profiel"].includes(p.type)){
   try{ws.send(JSON.stringify({type:"error",message:"Even pauze 🍺 De partyleider hervat het spel zo weer."}))}catch{}
   return;
  }
  if(p.type==="pauze"&&me.host&&g&&g.phase==="playing"&&!g.revealed&&!g.pausedAt){
   g.pausedAt=Date.now();
   this.meerSay("⏸️ Pauze! Even een biertje halen.");
   return this.commit();
  }
  if(p.type==="hervat"&&me.host&&g?.pausedAt){
   const delta=Date.now()-g.pausedAt;
   for(const k of ["startedAt","endsAt","nextClueAt","goAt"])if(g[k])g[k]+=delta;
   delete g.pausedAt;
   this.meerSay("▶️ We gaan weer verder!");
   return this.commit();
  }
  if(p.type==="profiel"){
   const naam=String(p.name||"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,18);
   if(naam)me.name=naam;
   if(/^[a-z]{3,16}$/.test(p.avatar||""))me.avatar=p.avatar;
   if(/^#[0-9a-fA-F]{6}$/.test(p.color||""))me.color=p.color;
   return this.commit();
  }
  if(p.type==="zNext"&&me.host&&g&&ZAT_IDS.includes(g.id)&&g.revealed){
   this.zatNext();
   return this.commit();
  }
  // Avondmodus
  if(p.type==="avondStart"&&me.host)return this.avondStart(p);
  if(p.type==="avondNext"&&me.host)return this.avondNext();
  if(p.type==="avondStop"&&me.host)return this.avondStop();
  if(this.data.avond?.active){
   if(p.type==="vote"||p.type==="voteStart")return; // de reeks ligt vast
   if(p.type==="startGame"&&g?.id==="podium"){
    try{ws.send(JSON.stringify({type:"error",message:"De avondmodus loopt: gebruik de knop voor het volgende spel."}))}catch{}
    return;
   }
   if(p.type==="endGame"&&me.host&&g&&g.id!=="podium"){this.makePodium();return this.commit()}
   if(p.type==="continue"&&me.host&&g?.id==="podium")return this.avondNext();
  }
 }
 return zatBaseHandle.call(this,ws,raw);
};

// Pauze: alarm uitzetten zolang er gepauzeerd is; alarm dat toch
// afgaat tijdens pauze onthult niets.
const zatBaseSync=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 if(this.data.game?.pausedAt){await this.ctx.storage.deleteAlarm();return}
 return zatBaseSync.call(this);
};
const zatBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 if(this.data?.game?.pausedAt)return;
 return zatBaseAlarm.call(this);
};

// Geheimen uit de status houden + avond/pauze meesturen.
const zatBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=zatBaseState.call(this,viewerId),g=m.game;
 if(g&&ZAT_IDS.includes(g.id)&&!g.revealed){
  delete g.answer;delete g.optiesUitslag;delete g.winnaars;
  if(g.id==="golf"){
   if(viewerId===g.zenderId)g.doel=this.zat?.target??null;else delete g.doel;
  }
  if(g.id==="wie"){
   const ident=this.zat?.identiteiten||{};
   g.anderen=(g.participants||[]).filter(pid=>pid!==viewerId)
    .map(pid=>({id:pid,naam:this.data.players[pid]?.name||"Speler",
     identiteit:ident[pid]?ident[pid][0]+" "+ident[pid][1]:"?"}));
   g.opties=this.zat?.optiesPerSpeler?.[viewerId]||[];
   g.categorie=ident[viewerId]?ident[viewerId][2]:null;
   delete g.identiteiten;
  }
  if(g.id==="bluf"&&g.fase==="stem"){
   const mijn=this.zat?.options?.findIndex(o=>o.author===viewerId);
   g.mijnOptie=mijn>=0?mijn:null;
  }
 }
 const av=this.data.avond;
 m.avond=av?.active?{index:av.index,total:av.queue.length,
  huidige:ALLE_NAMEN[av.queue[av.index]]||av.queue[av.index],
  volgende:av.queue[av.index+1]?ALLE_NAMEN[av.queue[av.index+1]]:null,
  klaar:av.klaar.map(x=>ALLE_NAMEN[x]||x)}:null;
 return m;
};

// ---------- Avondmodus: reeks spellen, tussenstanden, finale ----------
// Frank (28-12): alleen spellen die hij zelf aangeeft. Nu: Waar ben ik?, Teken & Raad en Mr White.
const AVOND_POOL=["pano","draw","mrwhite"];
Object.assign(FeesthalRoom.prototype,{
 async avondStart(p){
  const g=this.data.game;
  if(g&&g.id!=="podium"){this.meerSay("Er loopt al een spel. Beëindig het eerst.");return}
  if(this.connectedIds().length<2){this.meerSay("Er moeten minimaal twee spelers verbonden zijn om te starten.");return}
  const aantal=[3,5,7].includes(Number(p.aantal))?Number(p.aantal):5;
  for(const x of Object.values(this.data.players)){x.score=0;x.credited=0;x.wins=0;x.maxCombo=0}
  this.meerStreak={};
  const pool=this.connectedIds().length>=4?AVOND_POOL:AVOND_POOL.filter(x=>x!=="mrwhite");
  const queue=[];while(queue.length<aantal){const cyclus=shuffle(pool);if(queue.length&&cyclus[0]===queue[queue.length-1])cyclus.push(cyclus.shift());queue.push(...cyclus)}
  this.data.avond={active:true,queue:queue.slice(0,aantal),index:0,klaar:[],
   startScores:{},spelWins:{},podiumVoor:-1,
   vorigDoel:this.data.settings.global.goal,vorigEind:this.data.settings.global.finishRule};
  // Tijdens de avond beslist de reeks wanneer het klaar is, niet het puntendoel.
  this.data.settings.global.goal=100000;
  this.data.settings.global.finishRule="game";
  this.data.gameStarted=true;
  this.meerSay(`🌙 De zaterdagavond begint! ${aantal} spellen: ${this.data.avond.queue.map(x=>ALLE_NAMEN[x]).join(" → ")}`);
  await this.avondSpeel();
  return this.commit();
 },
 async avondSpeel(){
  const av=this.data.avond,id=av.queue[av.index];
  av.startScores={};
  for(const pid of Object.keys(this.data.players))av.startScores[pid]=this.data.players[pid].score||0;
  const host=Object.values(this.data.players).find(x=>x.host)||Object.values(this.data.players)[0];
  const fail=m=>this.meerSay(m);
  if(id==="higher")this.startHigher();
  else if(id==="geo")this.startGeo(0,shuffle(GEO_LOCATIONS.map((_,i)=>i)));
  else if(id==="draw")this.startDraw(0,null);
  else if(id==="estimate")this.startEstimate(0,shuffle(ESTIMATE_QUESTIONS.map((_,i)=>i)));
  else if(id==="mrwhite"&&typeof this.mrStart==="function")this.mrStart();
  else if(ZAT_IDS.includes(id))this.zatStart(id);
  else if(id==="pano")await this.panoMessage({type:"startGame",gameId:"pano"},host.id,host,fail);
  else await this.extraMessage({type:"startGame",gameId:id},host.id,host,fail);
 },
 async avondNext(){
  const av=this.data.avond;
  if(!av?.active||this.data.game?.id!=="podium")return;
  if(av.index+1>=av.queue.length)return this.avondStop(true);
  av.index++;
  this.meerSay(`🎮 Spel ${av.index+1} van ${av.queue.length}: ${ALLE_NAMEN[av.queue[av.index]]}`);
  await this.avondSpeel();
  return this.commit();
 },
 async avondStop(finaal){
  const av=this.data.avond;
  if(av){
   this.data.settings.global.goal=av.vorigDoel??1500;
   this.data.settings.global.finishRule=av.vorigEind??"round";
  }
  this.data.avond=null;
  this.data.game=null;
  if(!finaal)this.meerSay("🌙 De avondmodus is gestopt. Jullie staan weer in de lobby.");
  return this.commit();
 }
});

// Podium tijdens de avond: tussenstand of finale met titels.
const zatBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 zatBasePodium.call(this);
 const av=this.data.avond;
 if(!av?.active)return;
 const g=this.data.game;
 if(av.podiumVoor!==av.index){
  av.podiumVoor=av.index;
  av.klaar.push(av.queue[av.index]);
  // Wie won dit spel (grootste scorewinst sinds de start ervan)?
  let best=-Infinity,winnaars=[];
  for(const pid of Object.keys(this.data.players)){
   const winst=(this.data.players[pid].score||0)-(av.startScores[pid]||0);
   if(winst>best){best=winst;winnaars=[pid]}
   else if(winst===best)winnaars.push(pid);
  }
  if(best>0)for(const pid of winnaars)av.spelWins[pid]=(av.spelWins[pid]||0)+1;
 }
 const finale=av.index+1>=av.queue.length;
 g.avond={index:av.index,total:av.queue.length,finale,
  gespeeld:ALLE_NAMEN[av.queue[av.index]],
  volgende:finale?null:ALLE_NAMEN[av.queue[av.index+1]],
  klaar:av.klaar.map(x=>ALLE_NAMEN[x]||x)};
 if(finale){
  const ranking=g.ranking||[],titels=[];
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  if(ranking[0])titels.push({naam:ranking[0].name,titel:"👑 Kampioen van de avond"});
  const spelWin=Object.entries(av.spelWins).sort((a,b)=>b[1]-a[1])[0];
  if(spelWin&&spelWin[1]>0)titels.push({naam:naam(spelWin[0]),titel:`🏅 Won ${spelWin[1]} spel${spelWin[1]>1?"len":""} deze avond`});
  const combo=Object.values(this.data.players).sort((a,b)=>(b.maxCombo||0)-(a.maxCombo||0))[0];
  if(combo&&(combo.maxCombo||0)>=3)titels.push({naam:combo.name,titel:`🔥 Combo-koning(in) ×${combo.maxCombo}`});
  const rondes=Object.values(this.data.players).sort((a,b)=>(b.wins||0)-(a.wins||0))[0];
  if(rondes&&(rondes.wins||0)>0)titels.push({naam:rondes.name,titel:`⭐ ${rondes.wins}× rondewinnaar`});
  if(ranking[1])titels.push({naam:ranking[1].name,titel:"🥈 Net niet… maar wat een avond!"});
  if(ranking.length>2)titels.push({naam:ranking.at(-1).name,titel:"🍺 Bierhaler van de avond"});
  g.titels=titels;
 }
};

// ---------- Browserkant: wordt geladen via /zaterdag.js ----------
function zaterdagClient(){
 const GAMES=[
  {id:"bluf",name:"Blufquiz",icon:"🤥",desc:"Verzin een nep-antwoord, stem op het echte. Wie trapt er in jouw bluf?",tag:"5 rondes · bluf & stem"},
  {id:"waarschijnlijk",name:"Meest waarschijnlijke…",icon:"👉",desc:"Wie aan tafel past het beste bij de vraag? Stemmen maar!",tag:"6 rondes · stemspel"},
  {id:"golf",name:"Golflengte",icon:"🎚️",desc:"De zender ziet een geheime plek op de schaal en geeft één hint. Waar zit het?",tag:"6 rondes · hint & slider"},
  {id:"zeg",name:"Zeg hetzelfde",icon:"🗣️",desc:"Iedereen schrijft één woord bij de categorie. Match met iemand = punten!",tag:"6 rondes · snel denken"},
  {id:"emoji",name:"Emoji-raadsel",icon:"😀",desc:"Welke zin zeggen deze emoji's? Snel goed is meer punten.",tag:"8 rondes · raden"},
  {id:"wie",name:"Wie ben ik?",icon:"🎭",desc:"Iedereen ziet wie jij bent, behalve jijzelf. Stel ja/nee-vragen aan tafel!",tag:"4 rondes · vragen & raden"}
 ];
 const info=id=>GAMES.find(x=>x.id===id);
 let Z=null;

 GAMES.forEach(x=>{
  const t=document.createElement("div");
  t.className="game-tile";
  t.dataset.game=x.id;
  t.innerHTML=`<div class="game-art">${x.icon}</div><div><h3>${x.name}</h3><p>${x.desc}</p><span class="eyebrow">${x.tag}</span></div><button id="start_${x.id}" class="hidden">Start</button>`;
  $("gameNotice").before(t);
  $("start_"+x.id).onclick=()=>send("startGame",{gameId:x.id});
  $("adminGame").add(new Option(x.name,x.id));
 });

 // Avondmodus-kaart in de lobby
 const avondKaart=document.createElement("div");
 avondKaart.className="card";
 avondKaart.id="avondKaart";
 $("panel-home").prepend(avondKaart);
 function renderAvond(d){
  const me=(d.players||[]).find(p=>p.id===playerId),host=!!me?.host,av=d.avond;
  if(av){
   avondKaart.innerHTML=`<div class="eyebrow">🌙 Zaterdagavond bezig</div>
    <h2>Spel ${av.index+1} van ${av.total}: ${escapeHtml(av.huidige)}</h2>
    <p class="hint">${av.klaar.length?"Gespeeld: "+av.klaar.map(escapeHtml).join(" ✓ · ")+" ✓":""}</p>
    <p class="hint">${av.volgende?"Hierna: "+escapeHtml(av.volgende):"Dit is het laatste spel — daarna de finale! 🏆"}</p>`
    +(host?'<button id="avondStop" class="secondary" style="width:100%">Avondmodus stoppen</button>':"");
   $("avondStop")?.addEventListener("click",()=>send("avondStop"));
   return;
  }
  avondKaart.innerHTML=`<div class="eyebrow">🌙 Zaterdagavond</div>
   <h2>Speel een hele avond achter elkaar</h2>
   <p class="hint">Een reeks spellen met tussenstanden en een finale-podium met titels. Halverwege aansluiten kan altijd.</p>`
   +(host?`<div class="actions">
      <button data-avond="3" class="secondary">Kort · 3 spellen</button>
      <button data-avond="5">Klassiek · 5 spellen</button>
      <button data-avond="7" class="secondary">Marathon · 7 spellen</button>
     </div>`:'<p class="hint">De partyleader kan de avond starten.</p>');
  avondKaart.querySelectorAll("[data-avond]").forEach(b=>b.onclick=()=>send("avondStart",{aantal:Number(b.dataset.avond)}));
 }

 // Pauzeknop + overlay
 const pauzeKnop=document.createElement("button");
 pauzeKnop.id="pauzeKnop";pauzeKnop.type="button";pauzeKnop.className="ghost hidden";
 pauzeKnop.style.cssText="width:auto;margin:0";
 pauzeKnop.textContent="⏸️ Pauze";
 $("backLobby").after(pauzeKnop);
 const overlay=document.createElement("div");
 overlay.id="pauzeOverlay";overlay.className="hidden";
 overlay.style.cssText="position:fixed;inset:0;z-index:80;background:#140a02d9;display:grid;place-items:center;text-align:center;padding:24px";
 overlay.innerHTML=`<div><div style="font-size:64px">🍺</div><h2 style="font-size:34px;margin:8px 0">Even pauze</h2>
  <p class="hint" style="font-size:16px">Haal een biertje, rek je uit. De klok staat stil.</p>
  <button id="hervatKnop" class="hidden" style="min-height:56px;padding:14px 28px;font-size:18px">▶️ Verder spelen</button></div>`;
 document.body.appendChild(overlay);
 pauzeKnop.onclick=()=>send("pauze");
 $("hervatKnop").onclick=()=>send("hervat");

 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  const me=(d.players||[]).find(p=>p.id===playerId);
  GAMES.forEach(x=>$("start_"+x.id)?.classList.toggle("hidden",!(me&&me.host)));
  renderAvond(d);
  const g=d.game,gepauzeerd=!!g?.pausedAt;
  overlay.classList.toggle("hidden",!gepauzeerd);
  $("hervatKnop").classList.toggle("hidden",!me?.host);
  pauzeKnop.classList.toggle("hidden",!(me?.host&&g&&g.phase==="playing"&&!g.revealed&&!gepauzeerd));
  if(!g||!info(g.id))Z=null;
 };

 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&info(g.id)){showZ(g);return}
  baseGame(g);
  if(g?.id==="podium")podiumExtra(g);
 };

 function podiumExtra(g){
  const box=$("gameContent");if(!box)return;
  if(g.avond)$("meerVote")?.remove(); // tijdens de avond ligt de reeks vast, geen stemronde
  const me=state?.players?.find(p=>p.id===playerId),host=!!me?.host;
  const w=document.createElement("div");w.id="avondPodium";
  if(g.avond&&!g.avond.finale){
   w.innerHTML=`<div class="eyebrow" style="margin-top:10px">🌙 Tussenstand na ${escapeHtml(g.avond.gespeeld)} · spel ${g.avond.index+1}/${g.avond.total}</div>
    <p class="hint">Gespeeld: ${g.avond.klaar.map(escapeHtml).join(" ✓ · ")} ✓</p>
    <h3 style="margin:8px 0">Volgende spel: ${escapeHtml(g.avond.volgende)}</h3>`
    +(host?'<button id="avondNext" style="width:100%;min-height:56px;font-size:18px">▶️ Start '+escapeHtml(g.avond.volgende)+'</button><button id="avondStop2" class="secondary" style="width:100%;margin-top:8px">Avond hier stoppen</button>'
           :'<p class="hint">De partyleader start het volgende spel…</p>');
   box.appendChild(w);
   $("avondNext")?.addEventListener("click",()=>send("avondNext"));
   $("avondStop2")?.addEventListener("click",()=>send("avondStop"));
   const c=$("continueGame");if(c)c.classList.add("hidden");
  }else if(g.avond?.finale){
   w.innerHTML=`<div class="eyebrow" style="margin-top:10px">🏆 Finale van de zaterdagavond</div>`
    +(g.titels?.length?`<div class="players">${g.titels.map(t=>`<div class="player"><span class="player-name">${escapeHtml(t.naam)}</span><span class="player-meta" style="font-size:14px">${escapeHtml(t.titel)}</span></div>`).join("")}</div>`:"")
    +(host?'<button id="avondKlaar" style="width:100%;min-height:56px;font-size:18px;margin-top:10px">🌙 Terug naar de lobby</button>'
           :'<p class="hint">Wat een avond! De partyleader sluit af.</p>');
   box.appendChild(w);
   $("avondKlaar")?.addEventListener("click",()=>send("avondNext"));
   const c=$("continueGame");if(c)c.classList.add("hidden");
  }
 }

 function tick(){
  const el=$("zClock");if(!el||!Z)return;
  const g=Z.g;
  if(g.revealed||g.pausedAt){el.textContent=g.pausedAt?"⏸️ Pauze":"";return}
  const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
  el.textContent="⏱️ Nog "+s+" s";
  el.style.color=s<=5?"#ff8f91":"";
 }

 function showZ(g){
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter").classList.add("hidden");
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin","panel-look"].forEach(i=>$(i)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  const key=g.id+":"+g.round+":"+g.fase+":"+g.startedAt;
  if(!Z||Z.key!==key){
   if(Z)clearInterval(Z.clock);
   Z={key,g,pick:null,clock:setInterval(tick,250)};
   $("gameContent").innerHTML='<div id="zBox"></div>';
   Z.sig="";
  }
  Z.g=g;
  const sig=[g.fase,g.revealed,!!g.guesses?.[playerId],Z.pick,g.pausedAt||0].join("|");
  if(sig!==Z.sig){Z.sig=sig;$("zBox").innerHTML=html(g);bind(g)}
  tick();
 }

 function uitslag(g){
  return Object.entries(g.results||{}).sort((a,b)=>b[1].points-a[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   let detail="";
   if(g.id==="bluf")detail=(r.bluf?"Bluf: “"+escapeHtml(r.bluf)+"”":"Geen bluf")+(r.gevangen?" · "+r.gevangen+"× iemand laten trappen 🎣":"");
   else if(g.id==="waarschijnlijk")detail=(r.keuze?"Stemde op "+escapeHtml(r.keuze):"Geen stem")+" · kreeg "+(r.stemmen||0)+" stem"+(r.stemmen===1?"":"men");
   else if(g.id==="golf")detail=(r.zender?"De zender 🎙️":r.waarde==null?"Geen gok":"Zette op "+r.waarde+" ("+r.afstand+" ernaast)")+(r.steal?(r.steal.goed?" · steal gelukt +200 🎯":" · steal mis ("+r.steal.keuze+")"):"");
   else if(g.id==="wie")detail=(r.correct?"✓ Was: ":"Was: ")+escapeHtml(r.identiteit||"?")+(r.keuze&&!r.correct?" · gokte: "+escapeHtml(r.keuze):"");
   else if(g.id==="zeg")detail=r.woord?"“"+escapeHtml(r.woord)+"”"+(r.match?" · match met "+r.match+" speler"+(r.match>1?"s":"")+" 🎉":" · niemand zei dit"):"Geen woord";
   else detail=r.value==null?"Geen antwoord":(r.correct?"✓ ":"✗ ")+escapeHtml(r.value);
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${detail}</span><span class="score">${r.points} ${escapeHtml(pointUnit())}</span></div>`;
  }).join("")||'<p class="hint">Geen antwoorden.</p>';
 }

 function html(g){
  const I=info(g.id),me=state?.players?.find(p=>p.id===playerId),host=!!me?.host;
  const doeMee=g.participants.includes(playerId),klaar=!!g.guesses?.[playerId];
  let body="";
  if(!doeMee&&!g.revealed)body='<div class="game-stage"><h2>👀 Je kijkt mee</h2><p class="hint">Je bent halverwege aangesloten en doet automatisch mee vanaf de volgende ronde.</p></div>';
  else if(g.revealed)body="";
  else if(g.id==="bluf"&&g.fase==="schrijf"){
   body=`<h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Verzin een antwoord dat echt klinkt. Wie trapt erin?</p>`
    +(klaar?'<p class="hint" style="font-size:16px">✓ Bluf ingeleverd. Wachten op de anderen…</p>'
      :`<form id="zForm" class="chatrow"><input id="zInput" maxlength="60" placeholder="Jouw verzonnen antwoord…" autocomplete="off"><button type="submit">Lever in</button></form>`);
  }else if(g.id==="bluf"&&g.fase==="stem"){
   body=`<h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Eén van deze antwoorden is echt. De rest is bluf van je vrienden!</p>
    <div class="geo-choices">`
    +(g.options||[]).map((o,i)=>{
      const eigen=g.mijnOptie===i;
      return `<button class="choice geo-choice ${Z.pick===i?"picked":""}" data-stem="${i}" ${klaar||eigen?"disabled":""}>${escapeHtml(o)}${eigen?" (jouw bluf)":""}</button>`;
    }).join("")+"</div>"
    +(klaar?'<p class="hint">✓ Gestemd. Wachten op de anderen…</p>':"");
  }else if(g.id==="waarschijnlijk"){
   body=`<h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Stem op wie het beste past. De meeste stemmen winnen.</p>
    <div class="geo-choices">`
    +g.participants.map(pid=>{
      const pl=state?.players?.find(x=>x.id===pid);
      return `<button class="choice geo-choice ${Z.pick===pid?"picked":""}" data-kies="${pid}" ${klaar?"disabled":""}>${escapeHtml(pl?.name||"Speler")}${pid===playerId?" (jij)":""}</button>`;
    }).join("")+"</div>"
    +(klaar?'<p class="hint">✓ Gestemd. Wachten op de anderen…</p>':"");
  }else if(g.id==="golf"&&g.fase==="hint"){
   const zender=state?.players?.find(x=>x.id===g.zenderId);
   body=`<div class="eyebrow">${escapeHtml(g.links)} ⟷ ${escapeHtml(g.rechts)}</div>`
    +(playerId===g.zenderId
      ?`<h2 style="margin:10px 0">Jij bent de zender 🎙️</h2>
        <p class="hint">Het geheime punt staat op <b style="font-size:20px">${g.doel}</b> van de 100
        (0 = helemaal ${escapeHtml(g.links)}, 100 = helemaal ${escapeHtml(g.rechts)}).
        Geef één hint waarmee de rest het kan vinden.</p>`
        +(klaar?'<p class="hint">✓ Hint gegeven!</p>'
          :`<form id="zForm" class="chatrow"><input id="zInput" maxlength="60" placeholder="Jouw hint…" autocomplete="off"><button type="submit">Geef hint</button></form>`)
      :`<h2 style="margin:10px 0">${escapeHtml(zender?.name||"De zender")} is de zender 🎙️</h2>
        <p class="hint">Wachten op de hint… Bedenk alvast waar het punt zou kunnen staan.</p>`);
  }else if(g.id==="golf"&&g.fase==="raad"){
   body=`<div class="eyebrow">${escapeHtml(g.links)} ⟷ ${escapeHtml(g.rechts)}</div>
    <h2 style="margin:10px 0">Hint: “${escapeHtml(g.hint||"")}”</h2>`
    +(playerId===g.zenderId?'<p class="hint">Jouw hint is gegeven. Kijk hoe dichtbij ze komen!</p>'
      :klaar?'<p class="hint" style="font-size:16px">✓ Vastgezet op '+Z.pick+'. Wachten op de anderen…</p>'
      :`<div style="display:flex;justify-content:space-between;font-weight:800"><span>${escapeHtml(g.links)}</span><span id="zSliderVal" style="font-size:24px">50</span><span>${escapeHtml(g.rechts)}</span></div>
        <input id="zSlider" type="range" min="0" max="100" value="50" style="width:100%;min-height:48px">
        <button id="zSliderBtn" style="width:100%;min-height:56px;font-size:18px">Zet vast</button>
        <p class="hint">Ruim ernaast? Dan krijg je nog een steal-kans: links of rechts?</p>`);
  }else if(g.id==="golf"&&g.fase==="steal"){
   const ikMag=(g.stealVoor||[]).includes(playerId);
   body=`<div class="eyebrow">${escapeHtml(g.links)} ⟷ ${escapeHtml(g.rechts)}</div>
    <h2 style="margin:10px 0">🎯 Steal-kans!</h2>
    <p class="hint">Hint was: “${escapeHtml(g.hint||"")}”. Wie ruim miste, mag nog gokken:
    zit het doel <b>links</b> of <b>rechts</b> van je eigen slider? Goed = +200.</p>`
    +(ikMag
      ?(klaar?'<p class="hint" style="font-size:16px">✓ Steal ingezet. Wachten op de anderen…</p>'
        :`<div class="geo-choices">
           <button class="choice geo-choice" data-steal="links">⬅️ Links van mijn slider</button>
           <button class="choice geo-choice" data-steal="rechts">Rechts van mijn slider ➡️</button>
          </div>`)
      :'<p class="hint">Jij zat dichtbij genoeg (of gaf de hint). Kijk hoe de anderen stelen…</p>');
  }else if(g.id==="zeg"){
   body=`<div class="eyebrow">Categorie</div><h2 style="margin:10px 0">${escapeHtml(g.prompt)}</h2>
    <p class="hint">Schrijf één woord. Zegt iemand hetzelfde? Dan scoren jullie allebei!</p>`
    +(klaar?'<p class="hint" style="font-size:16px">✓ Ingeleverd. Wachten op de anderen…</p>'
      :`<form id="zForm" class="chatrow"><input id="zInput" maxlength="60" placeholder="Jouw woord…" autocomplete="off"><button type="submit">Lever in</button></form>`);
  }else if(g.id==="wie"){
   body=`<p class="hint wie-hint" style="text-align:center">🎭 Stel <b>ja/nee-vragen</b> aan tafel. Jij bent een <b>${escapeHtml(g.categorie||"mysterie")}</b>… maar wie?</p>
    <div class="players wie-anderen" style="margin:6px 0">`
    +(g.anderen||[]).map(a=>`<div class="player"><span class="player-name">${escapeHtml(a.naam)}</span><span class="score">${escapeHtml(a.identiteit)}</span></div>`).join("")
    +`</div><p class="hint wie-hint" style="text-align:center">👆 Zo zien de anderen eruit. En jij bent…</p>
    <div class="geo-choices">`
    +(g.opties||[]).map((o,i)=>`<button class="choice geo-choice ${Z.pick===i?"picked":""}" data-kies="${i}" ${klaar?"disabled":""}>${escapeHtml(o)}</button>`).join("")
    +"</div>"+(klaar?'<p class="hint">✓ Geraden! Wachten op de anderen…</p>':"");
  }else if(g.id==="emoji"){
   body=`<div style="font-size:56px;text-align:center;margin:14px 0">${escapeHtml(g.prompt)}</div>
    <p class="hint" style="text-align:center">Wat zeggen deze emoji's?</p>
    <div class="geo-choices">`
    +(g.options||[]).map((o,i)=>`<button class="choice geo-choice ${Z.pick===i?"picked":""}" data-kies="${i}" ${klaar?"disabled":""}>${escapeHtml(o)}</button>`).join("")
    +"</div>"+(klaar?'<p class="hint">✓ Gekozen. Wachten op de anderen…</p>':"");
  }
  let reveal="";
  if(g.revealed){
   let kop="Uitslag";
   if(g.id==="bluf")kop="Het echte antwoord: "+escapeHtml(g.answer||"—");
   else if(g.id==="wie")kop="🎭 Iedereen onthuld!";
   else if(g.id==="emoji")kop="Het was: "+escapeHtml(g.answer||"—");
   else if(g.id==="waarschijnlijk")kop=g.winnaars?.length?"Meeste stemmen: "+g.winnaars.map(escapeHtml).join(" & "):"Niemand stemde";
   else if(g.id==="golf")kop="Het punt stond op "+g.doel+" · hint: “"+escapeHtml(g.hint||"")+"”";
   reveal=`<p class="eyebrow" style="margin-top:12px">${kop}</p>`;
   if(g.id==="bluf"&&g.optiesUitslag)reveal+=`<div class="players">${g.optiesUitslag.map(o=>
     `<div class="player"><span class="player-name">${o.echt?"✅":"🤥"} ${escapeHtml(o.text)}</span>
      <span class="player-meta">${o.echt?"echt antwoord":"bluf van "+escapeHtml(o.auteur||"de Feesthal")}${o.stemmen.length?" · gestemd door "+o.stemmen.map(escapeHtml).join(", "):""}</span></div>`).join("")}</div>`;
   if(g.id==="golf")reveal+=`<div style="position:relative;height:14px;border-radius:7px;background:linear-gradient(90deg,#4da3ff,#f5d04a,#ff5a5f);margin:12px 0">
     <span style="position:absolute;left:calc(${g.doel}% - 3px);top:-5px;width:6px;height:24px;background:#fff;border-radius:3px;box-shadow:0 0 0 2px #0008"></span></div>
     <div style="display:flex;justify-content:space-between" class="hint"><span>${escapeHtml(g.links)}</span><span>${escapeHtml(g.rechts)}</span></div>`;
   reveal+=`<div class="players">${uitslag(g)}</div>`;
  }
  const btns=host
   ?(g.revealed?`<button id="zNext">${g.round+1>=g.total?"🏆 Naar het podium":"Volgende ronde"}</button><button id="zEnd" class="secondary">Spel beëindigen</button>`
     :`<button id="zReveal" class="secondary">${(g.id==="bluf"&&g.fase==="schrijf")||(g.id==="golf"&&g.fase==="hint")?"Door naar de volgende fase":"Onthul nu"}</button>`)
   :(g.revealed?'<p class="hint">Wachten op de partyleader…</p>':"");
  return `<div class="eyebrow">${I.icon} ${escapeHtml(I.name)} · Ronde ${g.round+1} / ${g.total}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
   ${body}<p id="zClock" class="eyebrow"></p>${reveal}
   <div class="actions" style="margin-top:10px">${btns}</div>`;
 }

 function bind(g){
  const f=$("zForm");
  if(f)f.onsubmit=e=>{
   e.preventDefault();
   const v=$("zInput").value.trim();if(!v)return;
   Z.pick=v;
   send(g.id==="golf"?"zHint":"zTekst",{value:v});
  };
  document.querySelectorAll("#zBox [data-steal]").forEach(b=>b.onclick=()=>{Z.pick=b.dataset.steal;send("zSteal",{value:Z.pick})});
  document.querySelectorAll("#zBox [data-stem]").forEach(b=>b.onclick=()=>{Z.pick=Number(b.dataset.stem);send("zStem",{value:Z.pick})});
  document.querySelectorAll("#zBox [data-kies]").forEach(b=>b.onclick=()=>{
   Z.pick=(g.id==="emoji"||g.id==="wie")?Number(b.dataset.kies):b.dataset.kies;
   send("zKies",{value:Z.pick});
  });
  const sl=$("zSlider");
  if(sl)sl.oninput=()=>{$("zSliderVal").textContent=sl.value};
  $("zSliderBtn")?.addEventListener("click",()=>{Z.pick=Number(sl.value);send("zSlider",{value:Z.pick})});
  $("zReveal")?.addEventListener("click",()=>send("zReveal"));
  $("zNext")?.addEventListener("click",()=>send("zNext"));
  $("zEnd")?.addEventListener("click",()=>send("endGame"));
 }
}
const ZATERDAG_JS="("+zaterdagClient.toString()+")();";
// ============================================================
// FEESTHAL UX: logische flow + visuele afwerking (alleen browser)
// - Technische labels weg, begrijpelijke status
// - Startscherm: eerst naam/karakter, dan nieuwe avond of code
// - Eén plek "Uiterlijk & voorkeuren": karakter, kleur, thema,
//   accent, geluid, animaties, grote tekst (+ voor de partyleader:
//   puntnaam, valuta, moeilijkheid — die gelden voor iedereen)
// - Partyleader-instellingen gegroepeerd met snelknoppen,
//   terugknop, grote tikdoelen en automatisch opslaan
// - Spellenbibliotheek in categorieën, hele kaart tikbaar
// - Oranje identiteit + 🇳🇱 blijft; persoonlijke thema's mogen
//   daarvan afwijken, alleen op je eigen telefoon
// ============================================================

function uxClient(){
 const PREF_KEY="feesthal-voorkeuren";
 let pref={thema:"oranje",accent:"#ff7a00",animaties:"aan",groteTekst:"uit",kleur:null};
 try{pref={...pref,...JSON.parse(localStorage.getItem(PREF_KEY)||"{}")}}catch(e){}
 const bewaarPref=()=>{try{
  // Vers lezen en mergen: het liquid-thema (incl. landen) wordt
  // elders gekozen en mag hier niet met een oude kopie worden
  // overschreven (thema sprong anders na herladen terug).
  const vers=JSON.parse(localStorage.getItem(PREF_KEY)||"{}");
  pref={...vers,...pref,thema:vers.thema||pref.thema};
  localStorage.setItem(PREF_KEY,JSON.stringify(pref));
 }catch(e){}};

 const st=document.createElement("style");
 st.textContent=`
 :root{--ux-b1:#ff9f2e;--ux-b2:#e85d04}
 body{font-family:ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif}
 body button{background:linear-gradient(135deg,var(--ux-b1),var(--ux-b2))!important;min-height:52px;font-size:16px;border-radius:16px;transition:transform .12s ease,filter .12s ease}
 body button:active{transform:scale(.97)}
 body button.secondary,body button.ghost{min-height:48px}
 body[data-ux-theme="neon"]{background:radial-gradient(ellipse at 50% -10%,#40306d,#111020 60%,#080914)!important;--gold:#70f0ff}
 body[data-ux-theme="tropisch"]{background:radial-gradient(ellipse at 50% -10%,#276a63,#132d35 60%,#0b1922)!important;--gold:#ffd36e}
 body[data-ux-theme="middernacht"]{background:radial-gradient(ellipse at 50% -10%,#2b2944,#141422 60%,#0a0a12)!important;--gold:#c8b7ff}
 body[data-ux-theme="goud"]{background:radial-gradient(ellipse at 50% -10%,#4a3a2a,#1d1a24 55%,#0e1018)!important;--gold:#edc477}
 .card{border-radius:24px;backdrop-filter:blur(6px)}
 .brand h1{letter-spacing:3px}
 .panel.active{animation:uxOp .28s ease}
 @keyframes uxOp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
 body[data-effects="off"] .panel.active{animation:none}
 .game-tile{cursor:pointer;border-radius:20px;transition:transform .12s ease,border-color .12s ease}
 .game-tile:active{transform:scale(.985)}
 .game-art{font-size:34px;min-width:56px;text-align:center}
 .choice{min-height:60px;font-size:17px;border-radius:16px}
 .choice.picked{outline:3px solid var(--gold);outline-offset:-3px}
 input,select{min-height:52px;font-size:16px;border-radius:14px}
 #roomcode{font-size:30px;font-weight:900;letter-spacing:10px;text-align:center;text-transform:uppercase}
 #name{font-size:18px;font-weight:700}
 .tabs{position:fixed;left:0;right:0;bottom:0;z-index:45;margin:0;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));
  background:#160b03e8;backdrop-filter:blur(10px);border-top:1px solid #5a3418;justify-content:space-around}
 .tab{flex:1;min-height:54px;font-size:14px;border-radius:14px}
 body[data-inroom]:not([data-ingame]) main{padding-bottom:110px}
 body[data-ingame] .tabs{display:none}
 .ux-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
 .ux-chip{flex:1;min-width:96px;min-height:52px;border-radius:14px;background:#2a1a0c!important;color:#ffe6c7!important;
  border:1px solid #7a4b1f!important;box-shadow:none!important;font-size:15px}
 .ux-chip.gekozen{outline:3px solid var(--gold);outline-offset:-3px}
 .ux-swatches{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0}
 .ux-swatch{width:48px;height:48px;min-height:48px;border-radius:50%!important;padding:0;box-shadow:inset 0 0 0 2px #fff5!important}
 .ux-swatch.gekozen{outline:3px solid #fff;outline-offset:2px}
 .ux-cat{margin:20px 0 4px;font-size:15px;letter-spacing:1px;text-transform:uppercase;color:var(--gold)}
 .ux-terug{width:auto!important;margin:0 0 10px}
 .setting-section{border-top:1px solid #5a341866;padding:16px 0 6px;margin-top:14px}
 .setting-section h3{font-size:19px;margin:0 0 4px}
 .ux-preview{display:flex;align-items:center;gap:14px;background:#ffffff14;border:1px solid #ffffff2a;border-radius:20px;padding:14px}
 .ux-preview .portrait{width:72px;height:72px}
 body.ux-groot{font-size:19px}
 body.ux-groot .hint,body.ux-groot .note{font-size:16px}
 body.ux-groot button{font-size:19px;min-height:60px}
 .podium-step{animation:uxPodium .6s ease both}
 @keyframes uxPodium{from{transform:scaleY(.2);transform-origin:bottom}to{transform:scaleY(1)}}
 body[data-effects="off"] .podium-step{animation:none}
 @media (prefers-reduced-motion:reduce){.panel.active,.podium-step{animation:none}button{transition:none}}
 `;
 document.head.appendChild(st);

 function pasVoorkeurenToe(){
  document.body.dataset.uxTheme=pref.thema;
  document.body.style.setProperty?.("--ux-b1",pref.accent);
  document.body.style.setProperty?.("--ux-b2",pref.accent);
  document.body.classList.toggle("ux-groot",pref.groteTekst==="aan");
  if(pref.animaties==="uit")document.body.dataset.effects="off";
  else if(state?.settings?.global?.celebrations!=="off")document.body.dataset.effects="on";
 }
 pasVoorkeurenToe();

 // ---------- Startscherm: naam/karakter eerst, dan pas de keuze ----------
 const setup=$("setup"),hero=setup.querySelector(".hero"),joinBox=$("joinBox");
 const karakterKaart=[...setup.children].find(el=>el!==hero&&el!==joinBox);
 if(karakterKaart&&hero){
  setup.append(karakterKaart,hero,joinBox); // volgorde: wie ben je -> wat wil je -> code
  hero.querySelector("h2").textContent="Klaar voor de spelavond? 🍺";
  const p=hero.querySelector("p");
  if(p)p.textContent="Start een nieuwe avond en deel de code, of spring bij je vrienden naar binnen met hun code.";
  $("create").textContent="✦ Start een nieuwe spelavond";
  $("showJoin").textContent="Ik heb een kamercode";
 }
 joinBox.classList.remove("hidden");
 $("showJoin").onclick=()=>{
  joinBox.scrollIntoView?.({behavior:"smooth",block:"center"});
  setTimeout(()=>$("roomcode").focus?.(),350);
 };
 // Naam en karakter onthouden op dit toestel
 const bewaardeNaam=localStorage.getItem("feesthal-naam");
 if(bewaardeNaam&&!$("name").value)$("name").value=bewaardeNaam;
 const bewaardAvatar=localStorage.getItem("feesthal-avatar");
 if(bewaardeNaam&&bewaardAvatar&&AVATARS.some(a=>a.id===bewaardAvatar)){
  selectedAvatar=bewaardAvatar;
  document.querySelectorAll(".avatar-choice").forEach(x=>x.classList.toggle("selected",x.dataset.avatar===selectedAvatar));
 }
 const onthoud=()=>{
  const n=$("name").value.trim();
  if(n)localStorage.setItem("feesthal-naam",n);
  localStorage.setItem("feesthal-avatar",selectedAvatar);
 };
 $("create").addEventListener("click",onthoud);
 $("join").addEventListener("click",onthoud);

 // ---------- Tabs: begrijpelijke namen + Uiterlijk erbij ----------
 const tabsBalk=document.querySelector(".tabs");
 const tabNamen={home:"🏠 Lobby",games:"🎮 Spellen",admin:"👑 Leader"};
 document.querySelectorAll("[data-tab]").forEach(b=>{
  if(tabNamen[b.dataset.tab])b.textContent=tabNamen[b.dataset.tab];
 });
 const lookTab=document.createElement("button");
 lookTab.className="tab";lookTab.dataset.tab="look";lookTab.textContent="🎨 Uiterlijk";
 tabsBalk.appendChild(lookTab);
 const lookPanel=document.createElement("section");
 lookPanel.className="panel";lookPanel.id="panel-look";
 $("panel-admin").after(lookPanel);
 function gaNaarTab(naam){
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===naam));
  document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id==="panel-"+naam));
  window.scrollTo?.({top:0,behavior:"smooth"});
 }
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>gaNaarTab(b.dataset.tab));

 // ---------- Uiterlijk & voorkeuren ----------
 const THEMAS=[
  {id:"oranje",naam:"🧡 Oranje feest",bg:"linear-gradient(135deg,#ff8c1a,#7a2f00)"},
  {id:"neon",naam:"💜 Neon arcade",bg:"linear-gradient(135deg,#40306d,#70f0ff)"},
  {id:"tropisch",naam:"🌴 Tropisch",bg:"linear-gradient(135deg,#276a63,#ffd36e)"},
  {id:"middernacht",naam:"🌙 Middernacht",bg:"linear-gradient(135deg,#2b2944,#c8b7ff)"},
  {id:"goud",naam:"👑 Koninklijk goud",bg:"linear-gradient(135deg,#4a3a2a,#edc477)"}
 ];
 const ACCENTEN=["#ff7a00","#e63946","#2a9d8f","#4361ee","#9b5de5","#f15bb5","#00bbf9","#80b918"];
 const KLEUREN=["#ff7a00","#e63946","#ffb703","#2a9d8f","#4361ee","#9b5de5","#f15bb5","#ffffff"];
 lookPanel.innerHTML=`<div class="card">
  <button class="ghost ux-terug" id="lookTerug">← Terug naar de lobby</button>
  <div class="eyebrow">Alleen op jouw telefoon</div>
  <h2>🎨 Uiterlijk &amp; voorkeuren</h2>
  <p class="hint">Alles hieronder geldt alleen voor jou en werkt meteen, zonder opnieuw laden.</p>
  <div class="ux-preview" id="uxPreview"></div>
  <div class="setting-section"><h3>🙋 Wie ben je?</h3>
   <label for="uxNaam">Jouw naam</label>
   <input id="uxNaam" maxlength="18" placeholder="Spelersnaam">
   <p class="note">Kies je karakter:</p>
   <div class="avatar-grid" id="uxAvatars"></div>
   <p class="note">Jouw kleur in de spelerslijst:</p>
   <div class="ux-swatches" id="uxKleuren"></div>
  </div>
  <div class="setting-section"><h3>🌈 Thema</h3>
   <div class="ux-chips" id="uxThemas"></div>
   <p class="note">Accentkleur van de knoppen:</p>
   <div class="ux-swatches" id="uxAccenten"></div>
  </div>
  <div class="setting-section"><h3>🔊 Geluid &amp; beweging</h3>
   <div class="ux-chips">
    <button class="ux-chip" id="uxGeluid"></button>
    <button class="ux-chip" id="uxAnimaties"></button>
    <button class="ux-chip" id="uxGroot"></button>
   </div>
  </div>
  <div class="setting-section" id="uxHostBlok">
   <h3>👑 Voor iedereen aan tafel</h3>
   <p class="note">Alleen de partyleader ziet dit. Deze keuzes gelden voor de hele kamer.</p>
   <div id="uxHostSecties"></div>
  </div>
  <p class="note" style="text-align:center;margin-top:18px">Feesthal · 3 spellen · gemaakt voor zaterdagavond 🇳🇱</p>
 </div>`;
 $("lookTerug").onclick=()=>gaNaarTab("home");

 function mijnProfiel(){
  const me=state?.players?.find(p=>p.id===playerId);
  return me||{name:$("name").value.trim()||"Speler",avatar:selectedAvatar,color:pref.kleur||"#ff7a00",score:0};
 }
 function renderPreview(){
  const me=mijnProfiel(),a=AVATARS.find(x=>x.id===me.avatar)||AVATARS[0];
  $("uxPreview").innerHTML=avatarSvg(a)+
   `<div><div style="font-size:22px;font-weight:900;color:${escapeHtml(me.color||"#fff")}">${escapeHtml(me.name)}</div>
    <div class="hint">${escapeHtml(a.name)} · ${me.score||0} ${escapeHtml(pointUnit())}</div></div>`;
  if(document.activeElement!==$("uxNaam"))$("uxNaam").value=me.name||"";
 }
 $("uxAvatars").innerHTML=AVATARS.map(a=>
  `<button class="avatar-choice" data-ux-avatar="${a.id}">${avatarSvg(a)}<span>${a.name}</span></button>`).join("");
 $("uxAvatars").querySelectorAll("[data-ux-avatar]").forEach(b=>b.onclick=()=>{
  selectedAvatar=b.dataset.uxAvatar;
  localStorage.setItem("feesthal-avatar",selectedAvatar);
  document.querySelectorAll(".avatar-choice").forEach(x=>
   x.classList.toggle("selected",x.dataset.avatar===selectedAvatar||x.dataset.uxAvatar===selectedAvatar));
  const a=AVATARS.find(x=>x.id===selectedAvatar);
  send("profiel",{avatar:selectedAvatar,color:pref.kleur||a.color});
  renderPreview();
 });
 $("uxNaam").addEventListener("change",()=>{
  const n=$("uxNaam").value.trim();if(!n)return;
  $("name").value=n;localStorage.setItem("feesthal-naam",n);
  send("profiel",{name:n});renderPreview();
 });
 $("uxKleuren").innerHTML=KLEUREN.map(k=>
  `<button class="ux-swatch" data-kleur="${k}" style="background:${k}" aria-label="Kleur ${k}"></button>`).join("");
 $("uxKleuren").querySelectorAll("[data-kleur]").forEach(b=>b.onclick=()=>{
  pref.kleur=b.dataset.kleur;bewaarPref();
  send("profiel",{color:pref.kleur});markeerKeuzes();renderPreview();
 });
 $("uxThemas").innerHTML=THEMAS.map(t=>
  `<button class="ux-chip" data-thema="${t.id}" style="background:${t.bg}!important;color:#fff!important;text-shadow:0 1px 4px #000a">${t.naam}</button>`).join("");
 $("uxThemas").querySelectorAll("[data-thema]").forEach(b=>b.onclick=()=>{
  pref.thema=b.dataset.thema;bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 });
 $("uxAccenten").innerHTML=ACCENTEN.map(k=>
  `<button class="ux-swatch" data-accent="${k}" style="background:${k}" aria-label="Accent ${k}"></button>`).join("");
 $("uxAccenten").querySelectorAll("[data-accent]").forEach(b=>b.onclick=()=>{
  pref.accent=b.dataset.accent;bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 });
 function markeerKeuzes(){
  document.querySelectorAll("[data-thema]").forEach(b=>b.classList.toggle("gekozen",b.dataset.thema===pref.thema));
  document.querySelectorAll("[data-accent]").forEach(b=>b.classList.toggle("gekozen",b.dataset.accent===pref.accent));
  document.querySelectorAll("[data-kleur]").forEach(b=>b.classList.toggle("gekozen",b.dataset.kleur===pref.kleur));
  const me=mijnProfiel();
  document.querySelectorAll("[data-ux-avatar]").forEach(b=>b.classList.toggle("selected",b.dataset.uxAvatar===me.avatar));
  const muted=localStorage.getItem("feesthal-mute")==="1";
  $("uxGeluid").textContent=muted?"🔇 Geluid uit":"🔊 Geluid aan";
  $("uxGeluid").classList.toggle("gekozen",!muted);
  $("uxAnimaties").textContent=pref.animaties==="uit"?"🐢 Rustig":"✨ Animaties aan";
  $("uxAnimaties").classList.toggle("gekozen",pref.animaties!=="uit");
  $("uxGroot").textContent=pref.groteTekst==="aan"?"🔠 Grote tekst aan":"🔡 Grote tekst uit";
  $("uxGroot").classList.toggle("gekozen",pref.groteTekst==="aan");
 }
 $("uxGeluid").onclick=()=>{
  const muted=localStorage.getItem("feesthal-mute")==="1";
  localStorage.setItem("feesthal-mute",muted?"0":"1");
  const cb=$("cbSnd");if(cb)cb.textContent=muted?"🔊":"🔇";
  markeerKeuzes();
 };
 $("uxAnimaties").onclick=()=>{
  pref.animaties=pref.animaties==="uit"?"aan":"uit";
  bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 };
 $("uxGroot").onclick=()=>{
  pref.groteTekst=pref.groteTekst==="aan"?"uit":"aan";
  bewaarPref();pasVoorkeurenToe();markeerKeuzes();
 };
 renderPreview();markeerKeuzes();

 // ---------- Partyleader-instellingen: groeperen + host-keuzes naar Uiterlijk ----------
 const adminCard=document.querySelector("#panel-admin .card");
 const secties=[...document.querySelectorAll("#panel-admin .setting-section")];
 const zoekSectie=id=>secties.find(s=>s.querySelector("#"+id));
 const wedstrijd=zoekSectie("goal"),perSpel=zoekSectie("adminGame"),
       sfeer=zoekSectie("celebrations"),klassement=zoekSectie("resetScores"),
       moeilijkheid=zoekSectie("diffSel"),valuta=zoekSectie("curSel");
 if(adminCard){
  const kop=adminCard.querySelector("h2");
  if(kop)kop.textContent="👑 Partyleader-instellingen";
  const uitleg=adminCard.querySelector(".hint");
  if(uitleg)uitleg.textContent="Alles voor de hele kamer. Wijzigingen worden meteen opgeslagen. Je eigen uiterlijk regel je bij 🎨 Uiterlijk.";
  const terug=document.createElement("button");
  terug.className="ghost ux-terug";terug.textContent="← Terug naar de lobby";
  terug.onclick=()=>gaNaarTab("home");
  adminCard.prepend(terug);
  const nav=document.createElement("div");
  nav.className="ux-chips";
  nav.innerHTML=[["🏆 Wedstrijd",wedstrijd],["🎮 Per spel",perSpel],["🧹 Klassement",klassement]]
   .filter(([,s])=>s).map(([label],i)=>`<button class="ux-chip" data-nav="${i}">${label}</button>`).join("");
  const doelen=[wedstrijd,perSpel,klassement].filter(Boolean);
  nav.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>
   doelen[Number(b.dataset.nav)]?.scrollIntoView?.({behavior:"smooth",block:"start"}));
  kop?.after(nav);
  if(wedstrijd)wedstrijd.querySelector("h3").textContent="🏆 Wedstrijd";
  if(perSpel)perSpel.querySelector("h3").textContent="🎮 Per spel";
  if(klassement)klassement.querySelector("h3").textContent="🧹 Klassement";
  // Logische volgorde in de kaart
  [wedstrijd,perSpel,klassement].forEach(s=>{if(s)adminCard.appendChild(s)});
  const note=$("adminnote");if(note)adminCard.appendChild(note);
  // Dode keuze weg: teamindeling doet altijd de partyleader
  const tc=$("teamControl");
  if(tc){tc.classList.add("hidden");document.querySelector('label[for="teamControl"]')?.classList.add("hidden")}
  // Automatisch opslaan bij wijzigen (knoppen blijven als bevestiging)
  const opgeslagen=()=>{const n=$("adminnote");if(n)n.textContent="✓ Opgeslagen"};
  ["goal","finishRule"].forEach(id=>$(id)?.addEventListener("change",()=>{$("saveGlobal").click();opgeslagen()}));
  ["gameTimer","gameMode"].forEach(id=>$(id)?.addEventListener("change",()=>{$("saveGame").click();opgeslagen()}));
 }
 // Sfeer/valuta/moeilijkheid horen bij "Uiterlijk & voorkeuren" (host-blok)
 [sfeer,valuta,moeilijkheid].forEach(s=>{if(s)$("uxHostSecties").appendChild(s)});
 if(sfeer){
  sfeer.querySelector("h3").textContent="✨ Punten & presentatie";
  ["celebrations"].forEach(id=>
   $(id)?.addEventListener("change",()=>$("saveLook").click()));
 }

 // ---------- Lobby: één grote knop naar de spellen ----------
 const kiesKnop=document.createElement("button");
 kiesKnop.id="uxKiesSpel";
 kiesKnop.style.cssText="width:100%;min-height:64px;font-size:20px;margin:4px 0 12px";
 kiesKnop.textContent="🎮 Kies een spel";
 kiesKnop.onclick=()=>gaNaarTab("games");
 $("avondKaart")?.after(kiesKnop);

 // ---------- Spellenbibliotheek in categorieën, hele kaart tikbaar ----------
 const CATEGORIEEN=[
  ["🤥 Bluf & stemmen",["bluf","waarschijnlijk","zeg","wie"]],
  ["🧠 Kennis & schatten",["quiz","spreuk","higher","estimate","geo"]],
  ["⚡ Snelheid & reflex",["rekenen","stroop","reflex","emoji"]],
  ["🎨 Creatief & kijken",["draw","pano","golf"]]
 ];
 const KNOP_NAAR_SPEL={startHigher:"higher",startGeo:"geo",startDraw:"draw",startEstimate:"estimate",start_pano:"pano"};
 function spelVanTegel(tegel){
  if(tegel.dataset?.game)return tegel.dataset.game;
  const knop=tegel.querySelector("button[id]");
  if(!knop)return null;
  if(KNOP_NAAR_SPEL[knop.id])return KNOP_NAAR_SPEL[knop.id];
  return knop.id.replace(/^start_?/,"").toLowerCase();
 }
 const gamesCard=document.querySelector("#panel-games .card");
 if(gamesCard){
  const hint=gamesCard.querySelector(".hint");
  if(hint)hint.textContent="Tik op een spel om te starten (partyleader). Iedereen speelt mee op de eigen telefoon, 2 tot 12 spelers.";
  const tegels=[...gamesCard.querySelectorAll(".game-tile")];
  const perSpelId={};
  tegels.forEach(t=>{const id=spelVanTegel(t);if(id)perSpelId[id]=t});
  const anker=$("gameNotice");
  for(const [label,ids] of CATEGORIEEN){
   const kop=document.createElement("h3");
   kop.className="ux-cat";kop.textContent=label;
   anker.before(kop);
   ids.forEach(id=>{if(perSpelId[id])anker.before(perSpelId[id])});
  }
  tegels.forEach(t=>{
   t.addEventListener("click",e=>{
    if(e.target.closest("button"))return; // startknop doet het zelf
    const me=state?.players?.find(p=>p.id===playerId);
    const knop=t.querySelector("button[id]");
    if(me?.host&&knop&&!knop.classList.contains("hidden"))knop.click();
    else if(!me?.host){
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Stem straks op het podium mee over het volgende spel!";
    }
   });
  });
 }

 // ---------- Begrijpelijke labels, dubbele elementen weg ----------
 function poetsLabels(){
  $("versieBadge")?.remove();
  const c=$("connection");
  if(c&&/spelmotor|Verbonden ·/.test(c.textContent))c.textContent="Verbonden ✓ klaar om te spelen";
  const tel=$("count");
  if(tel&&/\/6$/.test(tel.textContent))tel.textContent=tel.textContent.replace(/\/6$/,"/12");
  $("roomCodeFooter")?.classList.add("hidden"); // code staat al bovenaan (codeBar)
  document.querySelectorAll(".game-tile .eyebrow").forEach(e=>{
   if(e.textContent.startsWith("Speelbaar · "))e.textContent=e.textContent.replace("Speelbaar · ","");
  });
  document.querySelectorAll("#panel-home .note").forEach(e=>{
   if(/Maximaal 6 spelers/.test(e.textContent))
    e.textContent="Iedereen die binnenkomt, verschijnt hier live. Maximaal 12 spelers — halverwege aansluiten kan altijd.";
  });
  const eyebrow=document.querySelector(".brand .eyebrow");
  if(eyebrow&&eyebrow.textContent==="De digitale spelshow")eyebrow.textContent="🇳🇱 De zaterdagavond-spelshow";
  const live=document.querySelector("#lobby .hero .eyebrow");
  if(live&&live.textContent==="Live spelkamer")live.textContent="Jullie spelkamer";
 }
 poetsLabels();
 setInterval(()=>{if(!document.hidden)poetsLabels()},2000);

 // ---------- State: voorkeuren blijven leidend op dit toestel ----------
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  pasVoorkeurenToe();
  const me=(d.players||[]).find(p=>p.id===playerId);
  $("uxHostBlok").classList.toggle("hidden",!me?.host);
  kiesKnop.textContent=me?.host?"🎮 Kies een spel":"🎮 Bekijk de spellen";
  renderPreview();markeerKeuzes();
  poetsLabels();
 };
 const baseGame=renderGame;
 renderGame=function(g){
  baseGame(g);
  if(g)$("panel-look").classList.add("hidden");
 };
}
const UX_JS="("+uxClient.toString()+")();";
// ============================================================
// FEESTHAL verbeter: join-link + QR, meekijken, onthullingsritme,
// geluid/trillen overal, host-controls, meer content, comeback,
// rustige timers. Laatste laag vóór het eindblok: wrappers op de
// room-class (server) + /verbeter.js (browser, als laatste script).
// ============================================================

// ---------- Content: dunne banken verdiepen (eigen NL-content) ----------
EMOJI.push(
["🦄🌈✨","Eenhoorn onder de regenboog","Paard op vakantie","Regenboogvis","Sprookjesbos"],
["🍔🍟🥤","Fastfoodmenu met frisdrank","Barbecue in de tuin","Picknickmand","Kookles"],
["🐧❄️🧊","Pinguïn op het ijs","Sneeuwpop smelt","Winterjas kopen","IJshockeywedstrijd"],
["🎤🎶🌟","Zanger wordt een ster","Karaokeavond","Radio uitzenden","Concertkaartjes"],
["🚁🏥🚨","Traumahelikopter onderweg","Vliegles","Helikoptertour","Brandweerladder"],
["🧀🇳🇱🐄","Nederlandse kaas van de koe","Kaasmarkt in Alkmaar","Melkboer op pad","Boerderijwinkel"],
["🏖️🍹😎","Cocktail op het strand","Zonnebrand smeren","Strandhuis huren","Surfschool"],
["🦉🎓📚","Uil studeert af","Bibliotheek openen","Examen halen","Boekenclub"],
["🚀🌍👨‍🚀","Astronaut kijkt naar de aarde","Raketschip bouwen","Satelliet lanceren","Ruimtestation"],
["🍩☕📰","Donut bij de ochtendkoffie","Bakker opent vroeg","Ontbijt op bed","Krant lezen"],
["🐘💦🌴","Olifant spuit water","Dierentuinbezoek","Safari in Afrika","Circusolifant"],
["🎿⛷️🏔️","Skiën in de Alpen","Sneeuwballengevecht","Bergbeklimmen","Wintersportvakantie"],
["🧑‍🍳🍳🔥","Kok bakt een ei","Kookprogramma op tv","Restaurant openen","Barbecue aansteken"],
["🦋🌸🌞","Vlinder op een bloem","Lente in de tuin","Bloemen plukken","Vlindertuin"],
["🚴‍♂️💨🏆","Wielrenner wint de race","Fietstocht maken","Tour de France kijken","Fiets repareren"],
["🎃👻🦇","Halloween met spoken","Pompoen uithollen","Verkleedfeest","Spookhuis bezoeken"],
["🍇🍷🧀","Wijn en kaas proeven","Wijngaard bezoeken","Druiven plukken","Kaasplank maken"],
["🐢🏁🐇","Schildpad verslaat de haas","Hardloopwedstrijd","Dierenrace","Schildpad als huisdier"],
["🏰⚔️🐉","Ridder vecht met een draak","Kasteel belegeren","Draak verslaan","Middeleeuws feest"],
["🍦🚚🔔","IJscowagen komt langs","IJsje halen","Zomerfeest","IJssalon openen"],
["🦁🦓🦒","Dieren van de savanne","Safaripark","Dierentuin","Leeuwen voeren"],
["🎮🕹️👾","Retro-games spelen","Gameavond met vrienden","Arcadehal","Nieuwe game kopen"],
["🌻🐝☀️","Bij bij de zonnebloem","Zonnebloemveld","Honing oogsten","Tuinieren in de zomer"],
["🚢⚓🌊","Schip vaart uit","Haven van Rotterdam","Bootreis maken","Anker lichten"],
["🧁🎉🎈","Cupcakes op een feestje","Verjaardag vieren","Bakken voor vrienden","Feestversiering"],
["🐺🌕🌲","Wolf huilt naar de maan","Boswandeling 's nachts","Volle maan","Wolvenroedel"],
["🍎📚🏫","Appel voor de juf","Eerste schooldag","Huiswerk maken","Schoolreisje"],
["🏄‍♀️🌊🏝️","Surfen bij een eiland","Strandvakantie","Golven trotseren","Surfbord huren"],
["🎻🎼🎭","Vioolconcert in het theater","Orkest speelt","Muziekschool","Opera bezoeken"],
["🦀🏖️🪣","Krab op het strand","Emmertje schelpen","Stranddag met kinderen","Krabben vangen"],
["🍕🚲📦","Pizzabezorger op de fiets","Pizza bestellen","Italiaans eten","Bezorgdienst"],
["🧙‍♂️🪄📖","Tovenaar leest een spreukenboek","Toverles","Magische bibliotheek","Sprookje vertellen"],
["🐳🌊💙","Walvis in de oceaan","Walvissen spotten","Duiken in zee","Aquarium bezoeken"],
["🥞🍯☕","Pannenkoeken met honing","Ontbijt in bed","Pannenkoekenrestaurant","Zondagochtend"]
);
SPREUK.push(
["Wie het laatst lacht,","lacht het best"],
["De aanhouder","wint"],
["Baat het niet,","dan schaadt het niet"],
["Een zwaluw maakt nog geen","zomer"],
["Wie wind zaait,","zal storm oogsten"],
["Het is niet alles goud","wat er blinkt"],
["Beter laat","dan nooit"],
["Stille wateren hebben","diepe gronden"],
["Wie een kuil graaft voor een ander,","valt er zelf in"],
["De tijd heelt","alle wonden"],
["Twee weten meer","dan één"],
["Na regen komt","zonneschijn"],
["Wie boter op zijn hoofd heeft,","moet uit de zon blijven"],
["Een ongeluk komt","zelden alleen"],
["Oude liefde","roest niet"],
["Wie het kleine niet eert,","is het grote niet weerd"],
["De beste stuurlui staan","aan wal"],
["Als de wijn is in de man,","is de wijsheid in de kan"],
["Een ezel stoot zich in het gemeen","geen tweemaal aan dezelfde steen"],
["Wie kaatst,","moet de bal verwachten"],
["Het bloed kruipt","waar het niet gaan kan"],
["De pot verwijt de ketel","dat hij zwart ziet"],
["Wie voor een dubbeltje geboren is,","wordt nooit een kwartje"],
["Liefde maakt","blind"],
["Een goede buur is beter dan","een verre vriend"],
["Wie zijn billen brandt,","moet op de blaren zitten"],
["De kogel is","door de kerk"],
["Oefening baart","kunst"],
["Met onwillige honden is het slecht","hazen vangen"],
["Een vos verliest wel zijn haren,","maar niet zijn streken"],
["Wie hoog klimt,","valt diep"],
["De waarheid komt altijd","aan het licht"],
["Wie zwijgt,","stemt toe"],
["Een gewaarschuwd mens telt","voor twee"],
["Wie het eerst komt,","wie het eerst maalt"],
["Wie schrijft,","die blijft"],
["Wie goed doet,","goed ontmoet"]
);
BLUF.push(
["De oudste universiteit van Nederland staat in ___ .","Leiden"],
["Een groep vissen heet een ___ .","school"],
["Het eerste Nederlandse volkslied heette ___ .","Wilhelmus"],
["Een spin heeft ___ poten.","acht"],
["De langste rivier van Nederland is de ___ .","Waal"],
["In de woestijn kan het 's nachts ___ worden.","vriezen"],
["Een honingbij leeft in de zomer maar ongeveer ___ weken.","zes"],
["Het kleinste botje in je lichaam zit in je ___ .","oor"],
["De eerste maanlanding was in het jaar ___ .","1969"],
["Een giraffe heeft evenveel nekwervels als een ___ .","mens"],
["Het Nederlandse woord voor 'computer' was ooit ___ .","rekenautomaat"],
["Een slak heeft meer tanden dan een ___ .","haai"],
["De hoogste berg van Afrika heet ___ .","Kilimanjaro"],
["In Nederland wonen meer ___ dan mensen.","fietsen"],
["Een krokodil kan zijn ___ niet uitsteken.","tong"],
["Het hart van een garnaal zit in zijn ___ .","kop"]
);
WAARSCHIJNLIJK.push(
"Wie vergeet als eerste waar de auto geparkeerd staat?",
"Wie zou een heel weekend zonder telefoon overleven?",
"Wie bestelt altijd hetzelfde in een restaurant?",
"Wie wint een potje armworstelen van de hele tafel?",
"Wie zou stiekem het laatste stuk taart opeten?",
"Wie danst het eerst op een bruiloft?",
"Wie kan het beste een geheim bewaren voor één dag?",
"Wie zou verdwalen in een eigen straat?",
"Wie raakt als eerste zijn sleutels kwijt op een festival?",
"Wie houdt het langst vol zonder koffie?",
"Wie zou zonder voorbereiding een speech geven?",
"Wie vergeet altijd de verjaardag van de anderen?"
);
GOLF.push(
["Nat","Droog"],["Vroeg","Laat"],["Dichtbij","Ver weg"],["Vol","Leeg"],
["Open","Dicht"],["Binnen","Buiten"],["Boven","Beneden"],["Voor","Achter"],
["Links","Rechts"],["Begin","Einde"],["Droom","Werkelijkheid"],["Stad","Platteland"],
["Zomer","Winter"],["Dag","Nacht"],["Honger","Dorst"],["Lachen","Huilen"],
["Winnen","Verliezen"],["Geven","Nemen"],["Zoeken","Vinden"],["Spreken","Zwijgen"]
);
ZEG.push(
"Een stripfiguur","Een eiland","Een bordspel","Iets wat je met je handen eet",
"Een dier in de dierentuin","Iets wat licht geeft","Een automerk","Iets in je broekzak",
"Een liedje dat iedereen kent","Iets wat nat is","Iets wat je doet voor het slapen",
"Een bekende sporter","Iets wat rond is","Iets wat je meeneemt naar school",
"Een superheld","Iets wat je op een verjaardag krijgt"
);

// ---------- Herhalingsgeheugen voor de zaterdagspellen ----------
// Deck begint bij nog-niet-gespeelde vragen in deze kamer; pas als
// de bank op is, begint de lijst opnieuw (zoals quiz/spreuk al deden).
FeesthalRoom.prototype.zatStart=function(id){
 const bank={bluf:BLUF,waarschijnlijk:WAARSCHIJNLIJK,golf:GOLF,zeg:ZEG,emoji:EMOJI,wie:WIE}[id];
 const rondes=ZAT[id].rounds;
 let gebruikt=(this.data.zatUsed=this.data.zatUsed||{})[id]||[];
 let vers=bank.map((_,i)=>i).filter(i=>!gebruikt.includes(i));
 if(vers.length<rondes){gebruikt=[];vers=bank.map((_,i)=>i)}
 const deck=[...shuffle(vers),...shuffle(gebruikt)];
 this.data.zatUsed[id]=[...gebruikt,...deck.slice(0,rondes)];
 this.zat={deck,fakes:{},votes:{},options:[],words:{},picks:{},times:{},hint:null,target:null,answer:null,identiteiten:{},optiesPerSpeler:{}};
 this.zatRound(id,0);
};

// ---------- Rustige timers: host-instelling, alles ×1,5 ----------
const vbBaseTimer=FeesthalRoom.prototype.timer;
FeesthalRoom.prototype.timer=function(id){
 const t=vbBaseTimer.call(this,id);
 return this.data?.rustig?Math.round(t*1.5):t;
};

// ---------- Volgende ronde (gedeeld door overslaan + auto-doorgaan) ----------
FeesthalRoom.prototype.vbNext=function(){
 const g=this.data.game;
 if(!g||g.id==="podium"||!g.revealed)return false;
 delete g.autoNextAt;
 if(g.id==="higher"){
  if(this.goalDone()||g.round+1>=g.deck.length)this.makePodium();else this.setHigherRound(g.round+1);
 }else if(g.id==="geo"||g.id==="estimate"){
  const n=g.round+1;
  if(this.goalDone()||n>=(g.total||ROUNDS[g.id]))this.makePodium();
  else if(g.id==="geo")this.startGeo(n,g.order);else this.startEstimate(n,g.order);
 }else if(g.id==="draw"){
  const n=g.round+1;
  if(this.goalDone()||n>=(g.total||ROUNDS.draw))this.makePodium();else this.startDraw(n,g);
 }else if(g.id==="pano"){
  if(this.goalDone()||g.round+1>=(g.total||ROUNDS.pano))this.makePodium();else this.panoSetRound(g.round+1);
 }else if(EXTRA_IDS.includes(g.id)){
  if(this.goalDone()||g.round+1>=(g.total||EXTRA[g.id].rounds))this.makePodium();else this.extraRound(g.id,g.round+1);
 }else if(ZAT_IDS.includes(g.id)){
  this.zatNext();
 }else return false;
 return true;
};

// ---------- Onthulling: auto-doorgaan plannen + comeback in de finale ----------
// Bestaande balans blijft: dubbele punten laatste ronde + combo's (meer.js).
// Nieuw: in de laatste ronde van het laatste avondspel krijgt de speler die
// onderaan staat +25% over wat hij die ronde verdiende (max 250), zodat de
// finale tot het einde spannend blijft zonder de koploper te benadelen.
const vbBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return vbBaseReveal.call(this);
 const voor={};
 for(const pid of Object.keys(this.data.players))voor[pid]=this.data.players[pid].score||0;
 const scoresVoor=Object.values(voor);
 const laagste=scoresVoor.length?Math.min(...scoresVoor):0;
 const hoogste=scoresVoor.length?Math.max(...scoresVoor):0;
 await vbBaseReveal.call(this);
 if(!g.revealed)return; // bijv. reflex: eerst het groene signaal
 const av=this.data.avond;
 const laatsteRonde=g.round+1>=meerTotal(g);
 if(av?.active&&av.index+1>=av.queue.length&&laatsteRonde&&hoogste>laagste){
  for(const pid of Object.keys(this.data.players)){
   if(voor[pid]!==laagste)continue;
   const gewonnen=(this.data.players[pid].score||0)-voor[pid];
   if(gewonnen>0){
    const bonus=Math.min(250,Math.round(gewonnen*0.25));
    if(bonus>0){this.addScore(pid,bonus);((g.bonusUitleg=g.bonusUitleg||{})[pid]=g.bonusUitleg[pid]||{}).comeback=bonus;this.meerSay(`🚀 Comeback-bonus voor ${this.data.players[pid].name}: +${bonus}`)}
   }
  }
 }
 if(this.data.game===g&&g.id!=="podium"&&g.round+1<(g.total||meerTotal(g)))g.autoNextAt=Date.now()+25000;
};

// Alarm ook voor auto-doorgaan na de onthulling.
const vbBaseSync=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const g=this.data.game;
 if(g?.revealed&&g.autoNextAt&&!g.pausedAt){await this.ctx.storage.setAlarm(g.autoNextAt);return}
 return vbBaseSync.call(this);
};
const vbBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(g?.revealed&&g.autoNextAt&&!g.pausedAt&&Date.now()>=g.autoNextAt-500){
  if(this.vbNext())return this.commit();
  return;
 }
 return vbBaseAlarm.call(this);
};

// ---------- Status: klaar-teller, wie nog moet, meekijken, streaks ----------
function vbPool(g){
 if(!g||g.id==="podium")return[];
 if(g.id==="draw")return g.guessers||[];
 if(g.id==="golf"&&g.fase==="hint")return[g.zenderId];
 if(g.id==="golf"&&g.fase==="raad")return(g.participants||[]).filter(x=>x!==g.zenderId);
 if(g.id==="golf"&&g.fase==="steal")return g.stealVoor||[];
 return g.participants||[];
}
function vbDone(room,g,pid){
 if(g.id==="higher")return pid in (g.answers||{});
 if(g.id==="geo")return (g.rawPoints?.[pid]>0)||!!g.guesses?.[pid]?.[2];
 if(g.id==="estimate")return pid in (g.guesses||{});
 return !!g.guesses?.[pid];
}
const vbBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=vbBaseState.call(this,viewerId);
 m.rustig=!!this.data.rustig;
 const echt=this.data.game,g=m.game;
 if(echt&&g&&echt.id!=="podium"){
  const pool=vbPool(echt).filter(pid=>this.data.players[pid]?.connected);
  const klaar=pool.filter(pid=>vbDone(this,echt,pid));
  g.doneCount=klaar.length;
  g.doneTotal=pool.length;
  g.wachtOp=pool.filter(pid=>!klaar.includes(pid))
   .map(pid=>this.data.players[pid]?.name).filter(Boolean);
  g.meekijken=!!(viewerId&&echt.phase==="playing"&&!(echt.participants||[]).includes(viewerId));
  g.streaks={...(this.meerStreak||{})};
 }
 return m;
};

// ---------- Host-controls + rustig (server-side host-check) ----------
const vbBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id],g=this.data?.game;
 const VB=["kick","skipRound","plusTijd","hostOverdracht","rustig","autoNextUit"];
 if(p&&me&&VB.includes(p.type)){
  if(!me.host)return;
  if(p.type==="rustig"){
   this.data.rustig=!!p.value;
   this.meerSay(this.data.rustig?"🐢 Rustige timers aan: extra tijd voor iedereen (logisch begrensd, max 1,75× de basistijd).":"⏱️ Rustige timers uit.");
   return this.commit();
  }
  if(p.type==="kick"){
   const doel=String(p.targetId||"");
   if(!doel||doel===id||!this.data.players[doel])return;
   const naam=this.data.players[doel].name;
   (this.data.kicked=this.data.kicked||{})[doel]=Date.now();
   delete this.data.players[doel];
   for(const s of this.ctx.getWebSockets()){
    if(s.deserializeAttachment()?.id===doel){
     try{s.send(JSON.stringify({type:"kicked",message:"Je bent door de partyleider uit de kamer gezet."}))}catch{}
     try{s.close(4001,"kick")}catch{}
    }
   }
   this.meerSay(`🚪 ${naam} is uit de kamer gezet.`);
   await this.autoReveal();
   return this.commit();
  }
  if(p.type==="hostOverdracht"){
   const doel=String(p.targetId||"");
   if(!doel||doel===id||!this.data.players[doel]?.connected)return;
   this.data.hostId=doel;this.data.origHostId=doel;this.data.hostAuto=false;this.data.hostGoneAt=null;
   for(const x of Object.values(this.data.players))x.host=x.id===doel;
   this.meerSay(`👑 ${this.data.players[doel].name} is nu de partyleader.`);
   return this.commit();
  }
  if(p.type==="plusTijd"){
   if(!g||g.phase!=="playing"||g.revealed||!g.endsAt)return;
   g.endsAt+=30000;
   if(g.nextClueAt&&g.nextClueAt>Date.now())g.nextClueAt+=30000;
   if(g.goAt)g.goAt+=0; // reflex-signaal niet verschuiven
   this.meerSay("⏰ +30 seconden erbij!");
   return this.commit();
  }
  if(p.type==="autoNextUit"){
   if(g)delete g.autoNextAt;
   return this.commit();
  }
  if(p.type==="skipRound"){
   if(!g||g.id==="podium")return;
   if(g.id==="mrwhite"){
    // Fase overslaan via Mr White-logica, nooit revealCurrent (corruptie).
    if(g.mrFase==="onthullen")this.mrNaarHints?.(g);
    else if(g.mrFase==="hints")this.mrNaarDiscussie?.(g);
    else if(g.mrFase==="discussie")this.mrNaarStemmen?.(g);
    else if(g.mrFase==="stemmen")this.mrTally?.(g);
    return this.commit();
   }
   // Briefing (Hoger of Lager): host kan starten zonder dat
   // iedereen op "klaar" tikt, anders blokkeert één idle telefoon.
   if(g.phase==="briefing"){this.beginHigher();return this.commit()}
   if(g.revealed){if(this.vbNext())return this.commit();return}
   if(g.phase==="playing"){await this.revealCurrent();return this.commit()}
   return;
  }
 }
 return vbBaseHandle.call(this,ws,raw);
};

// Gekickte spelers komen er niet meteen weer in.
const vbBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 const u=new URL(req.url);
 if((u.pathname==="/ws"||u.pathname==="/check")&&this.data?.kicked){
  const id=u.searchParams.get("id")||"";
  if(id&&this.data.kicked[id]){
   return u.pathname==="/check"
    ?json({error:"Je bent door de partyleider uit deze kamer gezet."},403)
    :new Response("Uit de kamer gezet",{status:403});
  }
 }
 return vbBaseFetch.call(this,req);
};

// ---------- Browserkant: wordt geladen via /verbeter.js (als laatste) ----------
function verbeterClient(){
 const st=document.createElement("style");
 st.textContent=`
 .vb-invite{margin:14px 0;padding:16px;border:1px solid var(--line);border-radius:20px;text-align:center;background:#ffffff10}
 .vb-invite canvas{background:#fff;border-radius:12px;padding:8px;max-width:220px;width:60vw;height:auto}
 .vb-link{word-break:break-all;font-size:13px;color:var(--muted);margin:8px 0}
 .vb-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
 .vb-row button{flex:1;min-width:130px}
 .vb-strip{margin:10px 0;padding:10px 14px;border-radius:14px;background:#ffffff14;border:1px solid var(--line);font-weight:700}
 .vb-meekijk{background:#3a2a10;border-color:#8a6420;color:#ffe1a8}
 .vb-bar{height:10px;border-radius:6px;background:#ffffff22;overflow:hidden;margin:8px 0}
 .vb-bar i{display:block;height:100%;background:linear-gradient(90deg,#ffb703,#ff7a00);border-radius:6px;transition:width .25s linear}
 .vb-bar.vb-laag i{background:linear-gradient(90deg,#ff5a5f,#e63946)}
 .vb-host{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
 .vb-host button{flex:1;min-width:110px}
 .vb-mini{all:unset;cursor:pointer;font-size:15px;padding:4px 6px}
 @keyframes vbOp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
 .vb-stagger>*{animation:vbOp .45s ease both}
 .vb-stagger>*:nth-child(1){animation-delay:.05s}.vb-stagger>*:nth-child(2){animation-delay:.35s}
 .vb-stagger>*:nth-child(3){animation-delay:.65s}.vb-stagger>*:nth-child(4){animation-delay:.95s}
 .vb-stagger>*:nth-child(5){animation-delay:1.25s}.vb-stagger>*:nth-child(6){animation-delay:1.55s}
 .podium-col{animation:vbOp .6s ease both}
 .podium-col:nth-child(3){animation-delay:.1s}
 .podium-col:nth-child(1){animation-delay:.9s}
 .podium-col:nth-child(2){animation-delay:1.7s}
 #vbCount{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:60;font-size:110px;font-weight:900;color:var(--gold);text-shadow:0 6px 30px #000c}
 @media (prefers-reduced-motion:reduce){.vb-stagger>*,.podium-col{animation:none}}
 body[data-effects="off"] .vb-stagger>*,body[data-effects="off"] .podium-col{animation:none}
 `;
 document.head.appendChild(st);

 const trilAan=()=>localStorage.getItem("feesthal-tril")!=="0";
 const tril=patroon=>{try{if(trilAan()&&navigator.vibrate)navigator.vibrate(patroon)}catch(e){}};
 // Trilknop naast de geluidsknop
 const cb=$("codeBar");
 if(cb){
  const b=document.createElement("button");
  b.id="vbTril";b.type="button";b.className="vb-mini";
  b.textContent=trilAan()?"📳":"📴";b.title="Trillen aan/uit";
  b.onclick=()=>{localStorage.setItem("feesthal-tril",trilAan()?"0":"1");b.textContent=trilAan()?"📳":"📴";tril(30)};
  cb.append(b);
 }

 // ---------- Geluid voor alle spellen (ook zaterdag) ----------
 let AC=null;
 const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
 document.addEventListener("pointerdown",()=>{const c=ac();if(c&&c.state!=="running")c.resume()});
 function beep(f,dur,delay,vol,type){
  if(localStorage.getItem("feesthal-mute")==="1")return;
  const c=ac();if(!c)return;
  try{
   const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(delay||0);
   o.type=type||"sine";o.frequency.value=f;
   g.gain.setValueAtTime(vol||.06,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
   o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+0.02);
  }catch(e){}
 }
 const SFX={
  ronde:()=>{beep(660,.1,0);beep(880,.14,.12)},
  goed:()=>{beep(784,.1,0);beep(988,.18,.1)},
  fout:()=>{beep(330,.16,0,.05,"triangle");beep(262,.22,.14,.05,"triangle")},
  onthul:()=>{beep(520,.12,0,.06,"triangle");beep(784,.2,.12,.06,"triangle")},
  tik:()=>beep(1200,.05,0,.035,"square"),
  podium:()=>{[523,659,784,1047,784,1047,1319].forEach((f,i)=>beep(f,.18,i*.13,.07,"triangle"))}
 };

 // ---------- QR-code (eigen encoder, byte-modus, foutcorrectie M) ----------
 function qrMatrix(tekst){
  const TABEL={1:[26,10,1,0,0],2:[44,16,1,18,7],3:[70,26,1,22,7],4:[100,18,2,26,7],5:[134,24,2,30,7],6:[172,16,4,34,7]};
  const bytes=[];const utf8=unescape(encodeURIComponent(tekst));
  for(let i=0;i<utf8.length;i++)bytes.push(utf8.charCodeAt(i));
  let versie=0,dataCw=0;
  for(let v=1;v<=6;v++){const t=TABEL[v];const dc=t[0]-t[1]*t[2];if(bytes.length<=dc-2){versie=v;dataCw=dc;break}}
  if(!versie)return null;
  const [totaal,ecPerBlok,blokken,align,restBits]=TABEL[versie];
  // Bitstroom: modus 0100, lengte, data, terminator, padding
  const bits=[];
  const push=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>i)&1)};
  push(4,4);push(bytes.length,8);bytes.forEach(b=>push(b,8));
  push(0,Math.min(4,dataCw*8-bits.length));
  while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
  for(let i=0;data.length<dataCw;i++)data.push(i%2?0x11:0xec);
  // Reed-Solomon
  const EXP=new Array(512),LOG=new Array(256);
  for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11d}
  for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
  const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  let gen=[1];
  for(let i=0;i<ecPerBlok;i++){const ng=new Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){ng[j]^=mul(gen[j],EXP[i]);ng[j+1]^=gen[j]}gen=ng}
  const ecVan=blok=>{
   const res=new Array(ecPerBlok).fill(0);
   for(const b of blok){
    const factor=b^res.shift();res.push(0);
    for(let i=0;i<ecPerBlok;i++)res[i]^=mul(gen[ecPerBlok-1-i],factor);
   }
   return res;
  };
  const perBlok=dataCw/blokken,blokData=[],blokEc=[];
  for(let i=0;i<blokken;i++){const b=data.slice(i*perBlok,(i+1)*perBlok);blokData.push(b);blokEc.push(ecVan(b))}
  const cw=[];
  for(let i=0;i<perBlok;i++)for(let b=0;b<blokken;b++)cw.push(blokData[b][i]);
  for(let i=0;i<ecPerBlok;i++)for(let b=0;b<blokken;b++)cw.push(blokEc[b][i]);
  // Matrix
  const size=17+4*versie;
  const m=Array.from({length:size},()=>new Array(size).fill(null));
  const zet=(x,y,v)=>{if(x>=0&&x<size&&y>=0&&y<size)m[y][x]=v};
  const finder=(x0,y0)=>{
   for(let dy=-1;dy<8;dy++)for(let dx=-1;dx<8;dx++){
    const x=x0+dx,y=y0+dy;
    if(x<0||x>=size||y<0||y>=size)continue;
    const ring=dx>=0&&dx<7&&(dy===0||dy===6)||dy>=0&&dy<7&&(dx===0||dx===6);
    const kern=dx>=2&&dx<5&&dy>=2&&dy<5;
    m[y][x]=(ring||kern)?1:0;
   }
  };
  finder(0,0);finder(size-7,0);finder(0,size-7);
  for(let i=8;i<size-8;i++){const v=i%2?0:1;if(m[6][i]===null)m[6][i]=v;if(m[i][6]===null)m[i][6]=v}
  if(align){
   for(const cy of[6,align])for(const cx of[6,align]){
    if(m[cy][cx]!==null)continue;
    for(let dy=-2;dy<3;dy++)for(let dx=-2;dx<3;dx++)
     m[cy+dy][cx+dx]=(Math.max(Math.abs(dx),Math.abs(dy))!==1)?1:0;
   }
  }
  // Formaatinfo reserveren (masker 0, niveau M)
  for(let i=0;i<9;i++){if(m[8][i]===null)m[8][i]=0;if(m[i][8]===null)m[i][8]=0}
  for(let i=0;i<8;i++){if(m[8][size-1-i]===null)m[8][size-1-i]=0;if(m[size-1-i][8]===null)m[size-1-i][8]=0}
  m[size-8][8]=1;
  // Data plaatsen (zigzag, masker 0: (rij+kolom) even = omkeren)
  const databits=[];
  cw.forEach(b=>{for(let i=7;i>=0;i--)databits.push((b>>i)&1)});
  for(let i=0;i<restBits;i++)databits.push(0);
  let idx=0,op=true;
  for(let x=size-1;x>0;x-=2){
   if(x===6)x=5;
   for(let i=0;i<size;i++){
    const y=op?size-1-i:i;
    for(const xx of[x,x-1]){
     if(m[y][xx]!==null)continue;
     let bit=idx<databits.length?databits[idx++]:0;
     if((y+xx)%2===0)bit^=1;
     m[y][xx]=bit;
    }
   }
   op=!op;
  }
  // Formaatbits (BCH) plaatsen
  let fmt=0;{let d=0<<10;for(let i=14;i>=10;i--)if((d>>i)&1)d^=0x537<<(i-10);fmt=((0<<10)|d)^0x5412}
  const bit=i=>(fmt>>i)&1;
  for(let i=0;i<6;i++)m[i][8]=bit(i);
  m[7][8]=bit(6);m[8][8]=bit(7);m[8][7]=bit(8);
  for(let i=9;i<15;i++)m[8][14-i]=bit(i);
  for(let i=0;i<8;i++)m[8][size-1-i]=bit(i);
  for(let i=8;i<15;i++)m[size-15+i][8]=bit(i);
  m[size-8][8]=1;
  return m;
 }
 function tekenQr(canvas,tekst){
  const m=qrMatrix(tekst);
  if(!m)return false;
  const n=m.length,schaal=8,rand=4;
  canvas.width=(n+rand*2)*schaal;canvas.height=(n+rand*2)*schaal;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#10121b";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)
   if(m[y][x])ctx.fillRect((x+rand)*schaal,(y+rand)*schaal,schaal,schaal);
  return true;
 }

 // ---------- Join-link, QR en delen in de lobby ----------
 const joinLink=()=>location.origin+location.pathname+"?kamer="+(room||"");
 let inviteEl=null,qrVoor="";
 function toonInvite(){
  const host=$("roomInvite");
  if(!host||!room)return;
  if(!inviteEl){
   inviteEl=document.createElement("div");
   inviteEl.className="vb-invite";inviteEl.id="vbInvite";
   inviteEl.innerHTML=`<div class="eyebrow">📱 Laat vrienden scannen of deel de link</div>
    <canvas id="vbQr" width="264" height="264" aria-label="QR-code om mee te doen"></canvas>
    <div class="vb-link" id="vbLink"></div>
    <div class="vb-row">
     <button type="button" id="vbDeel">🔗 Deel uitnodiging</button>
     <button type="button" id="vbWhats" class="secondary">💬 WhatsApp</button>
     <button type="button" id="vbKopieer" class="secondary">📋 Kopieer link</button>
    </div>`;
   host.appendChild(inviteEl);
   $("vbDeel").onclick=async()=>{
    const tekst=`Doe mee met Feesthal! Kamer ${room}: ${joinLink()}`;
    try{
     if(navigator.share){await navigator.share({title:"Feesthal",text:tekst,url:joinLink()});return}
     throw new Error("geen share");
    }catch(e){
     try{await navigator.clipboard.writeText(joinLink());$("vbDeel").textContent="✓ Link gekopieerd"}catch(e2){}
    }
   };
   $("vbWhats").onclick=()=>{
    const tekst=encodeURIComponent(`Doe mee met Feesthal! Kamer ${room}: ${joinLink()}`);
    window.open("https://wa.me/?text="+tekst,"_blank");
   };
   $("vbKopieer").onclick=async()=>{
    try{await navigator.clipboard.writeText(joinLink());$("vbKopieer").textContent="✓ Gekopieerd"}catch(e){}
   };
  }
  if(qrVoor!==room){
   qrVoor=room;
   $("vbLink").textContent=joinLink();
   tekenQr($("vbQr"),joinLink());
  }
 }

 // ---------- Kleurkeuze bij join respecteren + kamercode onthouden ----------
 const basisProfiel=profileData;
 profileData=function(){
  const p=basisProfiel();
  if(!p)return p;
  try{
   const pref=JSON.parse(localStorage.getItem("feesthal-voorkeuren")||"{}");
   if(/^#[0-9a-fA-F]{6}$/.test(pref.kleur||""))p.color=pref.kleur;
  }catch(e){}
  return p;
 };
 const basisEnter=enterLobby;
 enterLobby=function(){
  basisEnter();
  // Kamercode blijft privé: niet onthouden/voorinvullen op start.
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  toonInvite();
 };
 // Gekickt: niet eindeloos opnieuw verbinden
 const basisConnect=connect;
 connect=function(){
  basisConnect();
  try{
   socket?.addEventListener?.("message",e=>{
    try{
     const d=JSON.parse(e.data);
     if(d.type==="kicked"){
      leaving=true;
      try{socket.close()}catch(err){}
      $("lobby").classList.add("hidden");
      $("setup").classList.remove("hidden");
      $("error").textContent=d.message||"Je bent uit de kamer gezet.";
     }
    }catch(err){}
   });
  }catch(e){}
 };

 // ---------- ?kamer=CODE, onthouden code, auto-submit ----------
 (function joinInit(){
  const params=new URLSearchParams(location.search||"");
  const uitUrl=(params.get("kamer")||params.get("code")||"").toUpperCase();
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  const code=/^[A-HJ-NP-Z]{4}$/.test(uitUrl)?uitUrl:"";
  const veld=$("roomcode");
  if(code&&veld&&!veld.value)veld.value=code;
  if(uitUrl&&code){
   $("joinBox")?.classList.remove("hidden");
   const naam=$("name").value.trim();
   if(naam){
    // Naam/karakter al bekend: direct de lobby in.
    setTimeout(()=>joinRoom(),50);
   }else{
    $("error").textContent="Je bent uitgenodigd. Vul je naam in en je zit er zo in!";
    setTimeout(()=>$("name").focus?.(),50);
   }
  }
  veld?.addEventListener?.("input",()=>{
   veld.value=veld.value.toUpperCase().replace(/[^A-HJ-NP-Z]/g,"").slice(0,4);
   if(/^[A-HJ-NP-Z]{4}$/.test(veld.value)&&$("name").value.trim())joinRoom();
  });
 })();

 // ---------- Rustige timers: host-schakelaar in de instellingen ----------
 (function rustigUi(){
  const card=document.querySelector("#panel-admin .card");
  if(!card||$("vbRustig"))return;
  const sec=document.createElement("div");
  sec.className="setting-section";
  sec.innerHTML=`<h3>🐢 Rustige timers</h3>
   <p class="note">Iedereen extra tijd. Fijn als lezen of tikken wat langer duurt. Samen met de moeilijkheid logisch begrensd: makkelijk + rustig is maximaal 1,75× de basistijd, moeilijk + rustig geeft de normale tijd (het rekenwerk blijft zwaarder).</p>
   <button type="button" id="vbRustig" class="secondary">Rustige timers: uit</button>`;
  card.append(sec);
  $("vbRustig").onclick=()=>{
   const aan=!(state&&state.rustig);
   send("rustig",{value:aan});
  };
 })();

 // ---------- Host-knoppen bij spelers (kick / overdragen) ----------
 function hostSpelerKnoppen(d){
  const me=(d.players||[]).find(p=>p.id===playerId);
  const lijst=$("players");
  if(!lijst||!me?.host)return;
  const rijen=lijst.children||[];
  (d.players||[]).forEach((p,i)=>{
   const rij=rijen[i];
   if(!rij||p.id===playerId||rij.dataset?.vb)return;
   if(rij.dataset)rij.dataset.vb="1";
   const maak=(label,titel,actie)=>{
    const b=document.createElement("button");
    b.type="button";b.className="vb-mini";b.textContent=label;b.title=titel;
    b.onclick=()=>actie();
    rij.appendChild(b);
   };
   maak("👑","Maak partyleader",()=>{if(typeof confirm!=="function"||confirm(`${p.name} partyleader maken? Jij bent het dan niet meer.`))send("hostOverdracht",{targetId:p.id})});
   maak("🚪","Zet uit de kamer",()=>{
    if(typeof confirm!=="function"||confirm(`${p.name} uit de kamer zetten?`))
     send("kick",{targetId:p.id});
   });
  });
 }

 // ---------- Spelscherm versieren: status, balk, ritme, geluid ----------
 let laatsteRonde="",laatsteOnthuld=false,laatstePodium=false,tikVoor=-1,balkTimer=null;
 function telOp(el,doel){
  if(!el)return;
  let stapNr=0;const stappen=18;
  const stap=()=>{
   stapNr++;
   const f=Math.min(1,stapNr/stappen);
   el.textContent=Math.round(doel*(1-Math.pow(1-f,3)));
   if(f<1)setTimeout(stap,50);
  };
  stap();
 }
 function countdown(){
  if($("vbCount"))return;
  const el=document.createElement("div");
  el.id="vbCount";document.body.appendChild(el);
  const stappen=["3","2","1","GO! 🎉"];
  stappen.forEach((s,i)=>setTimeout(()=>{
   el.textContent=s;beep(i===3?1047:660,.12,0,.07,"triangle");
   if(i===3)setTimeout(()=>el.remove(),450);
  },i*450));
 }
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  toonInvite();
  hostSpelerKnoppen(d);
  const rb=$("vbRustig");
  if(rb)rb.textContent="Rustige timers: "+(d.rustig?"aan (extra tijd)":"uit");
  // Streak-vlammetjes in de spelerslijst
  const streaks=d.game?.streaks||{};
  const rijen=$("players")?.children||[];
  (d.players||[]).forEach((p,i)=>{
   const rij=rijen[i],n=streaks[p.id]||0;
   if(rij&&n>=2&&!rij.dataset?.vbStreak){
    if(rij.dataset)rij.dataset.vbStreak="1";
    const s=document.createElement("span");
    s.className="player-meta";s.textContent=`🔥×${n}`;
    rij.appendChild(s);
   }
  });
 };
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  clearInterval(balkTimer);balkTimer=null;
  if(!g)return;
  const box=$("gameContent");
  if(!box)return;
  const me=(state?.players||[]).find(p=>p.id===playerId);
  const host=!!me?.host;

  if(g.id==="podium"){
   if(!laatstePodium){laatstePodium=true;tril([80,60,80,60,160])} // podiumgeluid doet alles.js al
   // Punten tellen op terwijl het podium 3→2→1 opbouwt (CSS-delay)
   box.querySelectorAll?.(".podium-points").forEach(el=>{
    const doel=parseInt(el.textContent,10);
    if(Number.isFinite(doel)&&doel>0){
     const eenheid=el.textContent.replace(/^[0-9]+/,"");
     const span=document.createElement("span");
     el.textContent="";el.appendChild(span);
     const t=document.createElement("span");t.textContent=eenheid;el.appendChild(t);
     telOp(span,doel);
    }
   });
   return;
  }
  laatstePodium=false;

  const rondeSleutel=g.id+":"+(g.round??0)+":"+(g.fase||"")+":"+(g.startedAt||"");
  const nieuweRonde=rondeSleutel!==laatsteRonde;
  if(nieuweRonde){
   laatsteRonde=rondeSleutel;laatsteOnthuld=false;tikVoor=-1;
   if(!g.revealed&&g.phase==="playing"){
    // alles.js speelt rondegeluid voor de andere spellen; de
    // zaterdagspellen sloegen dat over (wrapper-volgorde), die doen wij.
    if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(g.id))SFX.ronde();
    if(g.round===0&&(g.endsAt-g.startedAt)>=20000)countdown();
    if(g.drawerId===playerId||g.zenderId===playerId)tril(120);
   }
  }
  if(g.revealed&&!laatsteOnthuld){
   laatsteOnthuld=true;
   const mijn=g.results?.[playerId];
   if(mijn&&typeof mijn.correct==="boolean"){
    if(mijn.correct){SFX.goed();tril(60)}else{SFX.fout();tril([40,40,40])}
   }else if(mijn&&(mijn.points||0)>0){SFX.goed();tril(60)}
   else if(["bluf","waarschijnlijk","golf","zeg","emoji","wie"].includes(g.id))SFX.onthul();
   // Gefaseerde onthulling: uitslagregels komen één voor één op
   box.classList?.add("vb-stagger");
  }
  if(!g.revealed)box.classList?.remove("vb-stagger");

  const strip=document.createElement("div");
  strip.id="vbStrip";
  strip.setAttribute?.("aria-live","polite");
  let html="";
  if(g.meekijken&&!g.revealed)
   html+=`<div class="vb-strip vb-meekijk">👀 Je kijkt mee met deze ronde. Volgende ronde doe je automatisch mee!</div>`;
  if(!g.revealed&&g.phase==="playing"&&typeof g.doneCount==="number"){
   const wacht=(g.wachtOp||[]).length?` · wacht op: ${g.wachtOp.map(escapeHtml).join(", ")}`:"";
   html+=`<div class="vb-strip">✅ ${g.doneCount}/${g.doneTotal} klaar${wacht}</div>`;
  }
  if(g.revealed){
   const mijn=g.results?.[playerId];
   const uitleg=g.scoreUitleg?.[playerId];
   if(mijn||uitleg){
    const totaal=uitleg?uitleg.totaal:(typeof mijn==="number"?mijn:(mijn?.points||0));
    const icoon=mijn&&typeof mijn.correct==="boolean"?(mijn.correct?"✅ Goed!":"❌ Helaas"):(totaal>0?"✅ Goed!":"🏁 Uitslag");
    let delen="";
    if(uitleg&&(uitleg.dubbel||uitleg.combo||uitleg.comeback||uitleg.steal)){
     const stukken=[`basis ${uitleg.basis}`];
     if(uitleg.dubbel)stukken.push(`⭐ dubbel +${uitleg.dubbel}`);
     if(uitleg.combo)stukken.push(`🔥 combo ×${uitleg.comboN} +${uitleg.combo}`);
     if(uitleg.comeback)stukken.push(`🚀 comeback +${uitleg.comeback}`);
     if(uitleg.steal)stukken.push(`🎯 steal +${uitleg.steal}`);
     delen=`<div style="font-weight:600;font-size:13px;opacity:.9">${stukken.join(" · ")}</div>`;
    }
    html+=`<div class="vb-strip">${icoon} · <span id="vbPunten">0</span> ${escapeHtml(pointUnit())} deze ronde${delen}</div>`;
   }
   if(g.autoNextAt)
    html+=`<div class="vb-strip">⏭️ Volgende ronde over <span id="vbAutoSec">15</span>s<div class="vb-bar"><i id="vbAutoBar" style="width:100%"></i></div></div>`;
  }
  if(g.endsAt&&g.startedAt&&!g.revealed&&g.phase==="playing"&&!g.pausedAt)
   html+=`<div class="vb-bar" id="vbTimerBar"><i id="vbTimerFill" style="width:100%"></i></div>`;
  if(host&&(g.phase==="playing"||g.phase==="briefing")){
   html+=`<div class="vb-host">
    ${!g.revealed?`<button type="button" class="secondary" id="vbPlus">⏰ +30s</button>
    <button type="button" class="secondary" id="vbSkip">⏭️ Ronde overslaan</button>`:""}
    ${g.revealed&&g.autoNextAt?`<button type="button" id="vbVersnel">⏩ Nu door</button>
    <button type="button" class="secondary" id="vbBlijf">⏸️ Blijf hier</button>`:""}
   </div>`;
  }
  strip.innerHTML=html;
  box.querySelector?.("#vbStrip")?.remove();
  box.prepend(strip);
  $("vbPlus")?.addEventListener?.("click",()=>send("plusTijd"));
  $("vbSkip")?.addEventListener?.("click",()=>send("skipRound"));
  $("vbVersnel")?.addEventListener?.("click",()=>send("skipRound"));
  $("vbBlijf")?.addEventListener?.("click",()=>send("autoNextUit"));
  if(g.revealed&&(g.results?.[playerId]||g.scoreUitleg?.[playerId])){
   const mijn=g.results?.[playerId];
   telOp($("vbPunten"),g.scoreUitleg?.[playerId]?.totaal??(typeof mijn==="number"?mijn:(mijn?.points||0)));
  }
  if(g.meekijken&&!g.revealed){
   // Invoer uit voor laatkomers (host-knoppen en chat blijven werken)
   box.querySelectorAll?.("button,input,select,textarea").forEach(el=>{
    if(!["vbPlus","vbSkip"].includes(el.id))el.disabled=true;
   });
  }
  // Timerbalk + laatste-5-seconden-tik + auto-doorgaan-balk
  const werkBij=()=>{
   const nu=Date.now();
   const fill=$("vbTimerFill"),bar=$("vbTimerBar");
   if(fill&&g.endsAt){
    const totaal=Math.max(1,g.endsAt-g.startedAt);
    const rest=Math.max(0,g.endsAt-nu);
    fill.style.width=Math.min(100,rest/totaal*100)+"%";
    bar?.classList?.toggle("vb-laag",rest<=5000);
    const sec=Math.ceil(rest/1000);
    if(sec<=5&&sec>0&&sec!==tikVoor){tikVoor=sec;SFX.tik();if(sec<=3)tril(25)}
   }
   const autoBar=$("vbAutoBar"),autoSec=$("vbAutoSec");
   if(autoBar&&g.autoNextAt){
    const rest=Math.max(0,g.autoNextAt-nu);
    autoBar.style.width=Math.min(100,rest/150)+"%";
    if(autoSec)autoSec.textContent=Math.ceil(rest/1000);
   }
  };
  werkBij();
  balkTimer=setInterval(werkBij,250);
 };
}
const VERBETER_JS="("+verbeterClient.toString()+")();";
// ============================================================
// FEESTHAL selectie & bereikbaarheid (alleen browserkant)
// Laatste client-laag, geladen via /selectie.js. Herstelt wat de
// oranje knopstijl van feesthal-ux.js/feesthal-feest.js kapotmaakt:
// - avatar-/antwoord-/stemtegels waren feloranje met een oranje
//   selectiering (contrast ~1,3:1): keuze was niet te zien.
// - kleur-swatches verloren hun eigen kleur, het reflexspel zijn
//   rood/groen, en correct/fout moest tegen oranje opboksen.
// - het scrollverbod in feesthal-telefoon.js knipte podium- en
//   stemschermen af bij een volle tafel (12 spelers).
// Deze laag zet daar één centrale selectie-stijl tegenover:
// donkere tegels, gekozen = dubbele ring (wit binnen, donker
// buiten) + ✓-badge + schaal 1.04, niet-gekozen dimt zodra er in
// de groep een keuze is. Plus: "Gekozen: …"-tekst, aria-pressed,
// tril/geluid bij kiezen, in-game scrollen, sticky start/join,
// zichtbare foutmelding, grotere timers, tikdoelen ≥44px en de
// volledige podium-ranglijst (niet alleen de top 3).
// ============================================================

function selectieClient(){
 const st=document.createElement("style");
 st.id="selStijl";
 st.textContent=`
 /* ---------- Basis: tegels donker, niet feloranje ---------- */
 html body button.avatar-choice,html body button.choice,html body button.geo-choice,
 html body .meer-grid button,html body button.tab{
  background:linear-gradient(145deg,#241a12,#171009)!important;color:#fff8ee!important;
  border:1px solid #6b4a26!important;box-shadow:none!important;position:relative}
 html body button.avatar-choice{min-height:96px}
 html body button.avatar-choice span{color:#ffe6c7!important;font-size:12px;font-weight:700}
 html body button.choice,html body button.geo-choice{min-height:60px;font-size:17px;font-weight:800}
 html body .meer-grid button{min-height:52px;font-size:14px;font-weight:750}
 html body button.ux-chip{background:#241a12!important;color:#ffe6c7!important;
  border:1px solid #6b4a26!important;box-shadow:none!important;position:relative;min-height:52px}
 html body button.tab{min-height:56px;font-size:14px;font-weight:800}
 html body button.avatar-choice:hover,html body button.choice:hover,html body button.ux-chip:hover,
 html body button.tab:hover,html body .meer-grid button:hover{filter:brightness(1.35)}
 html body button.avatar-choice:focus-visible,html body button.choice:focus-visible,
 html body button.ux-chip:focus-visible,html body button.tab:focus-visible,
 html body button.ux-swatch:focus-visible,html body .meer-grid button:focus-visible,
 html body .game-tile:focus-visible{
  outline:3px solid #fff!important;outline-offset:2px;
  box-shadow:0 0 0 6px #10121b!important}
 html body button.avatar-choice:active,html body button.choice:active,
 html body button.ux-chip:active{transform:scale(.98)}

 /* ---------- Gekozen: dubbele ring + ✓-badge + schaal ---------- */
 html body button.avatar-choice.selected,html body button.choice.picked,
 html body button.geo-choice.picked,html body .meer-grid button.picked,
 html body button[data-vote].picked,html body button.ux-chip.gekozen,
 html body button.ux-swatch.gekozen,html body button.tab.active,
 html body button.selected,html body button.picked,html body button.gekozen{
  background:linear-gradient(145deg,#4a2f14,#2c1c0c)!important;color:#fff!important;
  border-color:#fff!important;opacity:1!important;z-index:2;
  transform:scale(1.04);
  box-shadow:0 0 0 3px #ffffff,0 0 0 6px #10121b,0 12px 26px #000b!important}
 html body button.tab.active{background:#ffffff!important;color:#10121b!important;transform:scale(1.02)}
 html body button.avatar-choice.selected::after,html body button.choice.picked::after,
 html body button.geo-choice.picked::after,html body .meer-grid button.picked::after,
 html body button[data-vote].picked::after,html body button.ux-chip.gekozen::after,
 html body button.ux-swatch.gekozen::after,html body button.tab.active::after,
 html body button.selected::after,html body button.picked::after,html body button.gekozen::after{
  content:"✓";position:absolute;top:-11px;right:-11px;width:27px;height:27px;z-index:3;
  display:grid;place-items:center;border-radius:50%;pointer-events:none;
  background:#ffffff;color:#10121b;font-size:17px;font-weight:900;line-height:1;
  box-shadow:0 0 0 3px #10121b,0 4px 10px #0009}
 html body button.tab.active::after{top:-8px;right:-4px;width:23px;height:23px;font-size:14px}
 /* Ruimte voor badge + schaal, anders knipt overflow-x van #gameContent ze af */
 html body .avatar-grid,html body .geo-choices,html body .versus,
 html body .ux-chips,html body .ux-swatches,html body .meer-grid{padding:9px 7px 5px}
 html body .tabs{overflow:visible!important}
 html body button.ux-swatch.gekozen::after{top:-7px;right:-7px;width:23px;height:23px;font-size:14px}
 /* Correct/fout blijft wint van de gekozen-stijl; badge vertelt mee */
 html body button.choice.correct,html body button.choice[data-result="correct"]{
  background:linear-gradient(145deg,#176442,#0d3524)!important;color:#eafff2!important;
  border-color:#68f0a8!important;opacity:1!important;
  box-shadow:0 0 0 3px #68f0a8,0 0 0 6px #10121b,0 12px 26px #000b!important}
 html body button.choice.correct::after{content:"✓";background:#68f0a8;color:#0d3524}
 html body button.choice.incorrect,html body button.choice[data-result="wrong"]{
  background:linear-gradient(145deg,#702b37,#3b1721)!important;color:#ffecee!important;
  border-color:#ff6f7d!important;opacity:1!important;
  box-shadow:0 0 0 3px #ff6f7d,0 0 0 6px #10121b,0 12px 26px #000b!important}
 html body button.choice.incorrect::after{content:"✗";background:#ff8f91;color:#3b1721}

 /* ---------- Niet-gekozen dimt zodra de groep een keuze heeft ---------- */
 .avatar-grid.sel-heeft-keuze .avatar-choice:not(.selected),
 .avatar-grid:has(.selected) .avatar-choice:not(.selected),
 .geo-choices.sel-heeft-keuze .choice:not(.picked):not(.correct),
 .geo-choices:has(.picked) .choice:not(.picked):not(.correct),
 .geo-choices:has(.correct) .choice:not(.correct),
 .versus.sel-heeft-keuze .choice:not(.picked):not(.correct),
 .versus:has(.picked) .choice:not(.picked):not(.correct),
 .ux-chips.sel-heeft-keuze .ux-chip:not(.gekozen),
 .ux-chips:has(.gekozen) .ux-chip:not(.gekozen),
 .ux-swatches.sel-heeft-keuze .ux-swatch:not(.gekozen),
 .ux-swatches:has(.gekozen) .ux-swatch:not(.gekozen),
 .meer-grid.sel-heeft-keuze button:not(.picked),
 .meer-grid:has(.picked) button:not(.picked){
  opacity:.5!important;filter:saturate(.4) brightness(.8)}
 .tabs.sel-heeft-keuze .tab:not(.active),.tabs:has(.active) .tab:not(.active){opacity:.72}
 html body button.choice:disabled:not(.picked):not(.correct):not(.incorrect){opacity:.5!important}

 /* ---------- Swatches: echte kleur terug (inline verliest van !important) ---------- */
 html body button.ux-swatch{width:52px;height:52px;min-width:52px;min-height:52px;
  border-radius:50%!important;padding:0;position:relative;
  box-shadow:inset 0 0 0 2px #fff6,0 4px 12px #0008!important}
 html body button.ux-swatch[data-kleur="#ff7a00"],html body button.ux-swatch[data-accent="#ff7a00"]{background:#ff7a00!important}
 html body button.ux-swatch[data-kleur="#e63946"],html body button.ux-swatch[data-accent="#e63946"]{background:#e63946!important}
 html body button.ux-swatch[data-kleur="#ffb703"],html body button.ux-swatch[data-accent="#ffb703"]{background:#ffb703!important}
 html body button.ux-swatch[data-kleur="#2a9d8f"],html body button.ux-swatch[data-accent="#2a9d8f"]{background:#2a9d8f!important}
 html body button.ux-swatch[data-kleur="#4361ee"],html body button.ux-swatch[data-accent="#4361ee"]{background:#4361ee!important}
 html body button.ux-swatch[data-kleur="#9b5de5"],html body button.ux-swatch[data-accent="#9b5de5"]{background:#9b5de5!important}
 html body button.ux-swatch[data-kleur="#f15bb5"],html body button.ux-swatch[data-accent="#f15bb5"]{background:#f15bb5!important}
 html body button.ux-swatch[data-kleur="#00bbf9"],html body button.ux-swatch[data-accent="#00bbf9"]{background:#00bbf9!important}
 html body button.ux-swatch[data-kleur="#80b918"],html body button.ux-swatch[data-accent="#80b918"]{background:#80b918!important}
 html body button.ux-swatch[data-kleur="#ffffff"],html body button.ux-swatch[data-accent="#ffffff"]{background:#ffffff!important}
 html body button.ux-swatch.gekozen{transform:scale(1.12)}

 /* ---------- Spel-tegels: hover/focus/active zichtbaar ---------- */
 html body .game-tile{border:1px solid #6b4a26!important;min-height:84px;transition:transform .12s ease,background .12s ease,border-color .12s ease}
 html body .game-tile:hover{background:#2c1e10!important;border-color:#ffb35c!important}
 html body .game-tile:active{transform:scale(.99);background:#3a2812!important}
 html body .game-tile button{min-height:48px;min-width:76px}

 /* ---------- Reflexspel: rood = wachten, groen = NU ---------- */
 html body button#xWait.sel-reflex-wacht,html body button#xWait{
  background:linear-gradient(145deg,#c62828,#7f1d1d)!important;color:#fff!important;
  border:3px solid #ff8f91!important;min-height:200px!important;border-radius:20px;
  box-shadow:0 0 0 3px #10121b,0 14px 30px #000a!important}
 html body button#xWait .hint{color:#ffd9d9!important;font-size:15px}
 html body button#xGo.sel-reflex-nu,html body button#xGo{
  background:linear-gradient(145deg,#22c55e,#15803d)!important;color:#fff!important;
  border:3px solid #bbf7d0!important;min-height:200px!important;border-radius:20px;
  font-size:36px!important;font-weight:900;
  box-shadow:0 0 0 3px #10121b,0 14px 30px #000a!important}
 html body button#xGo:disabled{opacity:.88!important}

 /* ---------- "Gekozen: …" + foutmelding + toast ---------- */
 .sel-gekozen-tekst{margin:12px 0 2px;padding:10px 14px;border-radius:14px;text-align:center;
  background:#ffffff;color:#10121b;font-size:16px;font-weight:900;
  box-shadow:0 0 0 3px #10121b,0 8px 20px #0007}
 .sel-gekozen-tekst:empty{display:none}
 html body #error:not(:empty),html body #gameNotice:not(:empty){
  display:block;margin-top:12px;padding:12px 14px;border-radius:14px;
  background:#5b1a1a!important;border:2px solid #ff8f91;color:#ffe1e1!important;
  font-size:15px;font-weight:800;line-height:1.4}
 #selToast{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:50%;
  transform:translate(-50%,-16px);z-index:90;max-width:92vw;padding:13px 18px;
  border-radius:16px;background:#5b1a1a;border:2px solid #ff8f91;color:#ffe1e1;
  font-size:16px;font-weight:800;text-align:center;box-shadow:0 14px 34px #000b;
  opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease}
 #selToast.sel-toast-zichtbaar{opacity:1;transform:translate(-50%,0)}
 /* Uitnodiging via ?kamer= is info, geen fout */
 html body #error.sel-info:not(:empty){background:#123524!important;border-color:#68f0a8;color:#eafff2!important}
 #selToast.sel-info{background:#123524;border-color:#68f0a8;color:#eafff2}

 /* ---------- Startscherm: sticky start/join altijd bereikbaar ---------- */
 #selCtaBalk{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:35;
  display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px;padding:10px;
  background:#160b03f2;border:1px solid #7a4b1f;border-radius:20px;
  box-shadow:0 16px 36px #000c;backdrop-filter:blur(10px)}
 #selCtaBalk button{min-height:58px;font-size:16px;margin:0}
 #setup #joinBox{scroll-margin-bottom:110px}
 #setup .hero .actions button{width:100%}

 /* ---------- Merkblok-contrast ---------- */
 html body .brand{margin-bottom:12px;padding:20px 12px 16px;border-radius:24px;
  background:linear-gradient(160deg,#2c1c0cee,#140a02f2);border:1px solid #7a4b1f;
  box-shadow:0 14px 34px #0008}
 html body .brand h1{color:#ffffff!important;text-shadow:0 3px 18px #000c!important}
 html body .brand p{color:#ffe6c7!important;font-weight:650}
 html body .brand .eyebrow{color:#ffd9a0!important}
 html body .brand-mark{background:linear-gradient(145deg,#ffffff,#ffb35c)!important;color:#241407!important}

 /* ---------- In-game scrollen: podium/stemmen bereikbaar bij 12 spelers ---------- */
 html body[data-ingame] #gameContent{
  overflow-y:auto!important;overflow-x:hidden!important;
  overscroll-behavior:contain;-webkit-overflow-scrolling:touch;
  scrollbar-gutter:stable;padding:2px 3px 16px}
 html body[data-ingame] #gameContent>*{flex:0 0 auto!important}
 html body[data-ingame] #gameContent>#xBox,html body[data-ingame] #gameContent>#zBox{
  flex:1 1 auto!important;min-height:0;overflow:visible!important}
 html body[data-ingame] #xGo,html body[data-ingame] #xWait{flex:1 0 auto!important}
 html body[data-ingame] .players{overflow:visible!important;max-height:none!important}
 html body[data-ingame] #drawCanvas{height:min(46dvh,360px)!important;flex:none!important}
 html body[data-ingame] #panoView{height:min(44dvh,420px)!important;flex:none!important}
 html body[data-ingame] #panoMap{height:min(38dvh,360px)!important;flex:none!important}
 html body[data-ingame] .podium-name{font-size:14px}
 html body[data-ingame] .podium-points{font-size:13px}

 /* ---------- Volledige podium-ranglijst, scrollbaar ---------- */
 .sel-ranglijst{margin:14px 0 4px;text-align:left}
 .sel-ranglijst h3{margin:0 0 8px;font-size:17px;color:#fff}
 .sel-rang-lijst{display:grid;gap:7px;max-height:46dvh;overflow-y:auto;
  overscroll-behavior:contain;padding:2px}
 .sel-rang-rij{min-height:48px}
 .sel-rang-rij.sel-rang-ik{border-color:#fff!important;
  box-shadow:0 0 0 2px #fff,0 0 0 5px #10121b!important}
 .sel-rang-avatar{display:inline-grid;place-items:center;width:38px;height:38px;flex:none}
 .sel-rang-avatar .portrait{width:38px;height:38px}
 .sel-rang-nr{min-width:38px;text-align:center;font-size:17px;font-weight:900}

 /* ---------- Reactiebalk: niet over tabs/chat heen, tikdoelen ≥44px ---------- */
 html body #reactBar button{min-height:50px!important;font-size:23px;
  background:#241a12!important;color:#fff!important;border:1px solid #6b4a26!important;
  box-shadow:none!important}
 html body[data-inroom]:not([data-ingame]) #reactBar{
  bottom:calc(90px + env(safe-area-inset-bottom,0px))!important;z-index:40}
 html body[data-inroom]:not([data-ingame]) main{padding-bottom:158px!important}
 html body #chatform{scroll-margin-bottom:170px}
 html body .vb-mini{min-width:44px;min-height:44px;display:inline-grid;place-items:center}
 html body #cbCode{min-height:44px;padding:6px 8px;display:inline-flex;align-items:center}
 html body #cbSnd,html body #vbTril{min-width:44px;min-height:44px;display:inline-grid;place-items:center}
 html body #backLobby,html body #pauzeKnop{min-height:44px}
 html body .chatrow button{min-height:52px}

 /* ---------- Grotere timers en tekst in-game ---------- */
 html body[data-ingame] #gameContent .hint,html body[data-ingame] #gameContent .note{
  font-size:14px!important;line-height:1.45;color:#e8e2d4}
 html body[data-ingame] #gameContent .eyebrow{font-size:12px}
 html body[data-ingame] #gameContent h2{font-size:clamp(21px,5.8vw,29px);line-height:1.25}
 html body[data-ingame] #xClock,html body[data-ingame] #zClock,html body[data-ingame] #gameClock,
 html body[data-ingame] #geoClock,html body[data-ingame] #estimateClock,
 html body[data-ingame] #drawClock,html body[data-ingame] #panoClock{
  font-size:21px!important;font-weight:900;letter-spacing:1px;text-align:center;
  color:#ffffff!important;margin:8px 0!important;min-height:26px}
 html body[data-ingame] .vb-bar{height:15px!important;border-radius:8px}
 html body[data-ingame] .live-score{font-size:15px;padding:8px 16px}
 html body[data-ingame] .live-score strong{font-size:23px}
 html body[data-ingame] .player-name{font-size:15px}
 html body[data-ingame] .player-meta{font-size:13px!important}
 html body[data-ingame] .vb-strip{font-size:15px;line-height:1.4}
 html body[data-ingame] input,html body[data-ingame] select{min-height:54px;font-size:17px}
 html body[data-ingame] button.choice,html body[data-ingame] button.geo-choice{
  min-height:58px!important;font-size:17px!important;padding:12px 8px}

 @media (prefers-reduced-motion:reduce){
  html body button.avatar-choice.selected,html body button.choice.picked,
  html body button.ux-chip.gekozen,html body button.tab.active{transform:none}
  #selToast{transition:none}}
 body[data-effects="off"] button.avatar-choice.selected,
 body[data-effects="off"] button.choice.picked,
 body[data-effects="off"] button.ux-chip.gekozen{transform:none}
 `;
 document.head.appendChild(st);

 const qsa=sel=>[...document.querySelectorAll(sel)];
 const zetTekst=(el,tekst)=>{if(el&&el.textContent!==tekst)el.textContent=tekst};
 const zetPressed=(el,aan)=>{
  if(!el||typeof el.setAttribute!=="function")return;
  const waarde=aan?"true":"false";
  if(typeof el.getAttribute!=="function"||el.getAttribute("aria-pressed")!==waarde)
   el.setAttribute("aria-pressed",waarde);
 };
 const zetLabel=(el,tekst)=>{
  if(!el||typeof el.setAttribute!=="function")return;
  if(typeof el.getAttribute!=="function"||el.getAttribute("aria-label")!==tekst)
   el.setAttribute("aria-label",tekst);
 };

 // ---------- Tril + subtiel geluid bij kiezen ----------
 let AC=null;
 function feedback(){
  try{
   if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)navigator.vibrate(15);
  }catch(e){}
  if(localStorage.getItem("feesthal-mute")==="1")return;
  try{
   if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
   if(AC.state!=="running")AC.resume();
   const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;
   o.type="sine";o.frequency.value=880;
   g.gain.setValueAtTime(.035,t);
   g.gain.exponentialRampToValueAtTime(.0001,t+.09);
   o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.11);
  }catch(e){}
 }

 // ---------- "Gekozen: …"-regels en sticky CTA-balk ----------
 function maakGekozenRegel(id,naEl){
  if(!naEl||$(id))return;
  const p=document.createElement("p");
  p.id=id;p.className="sel-gekozen-tekst";
  if(typeof p.setAttribute==="function")p.setAttribute("aria-live","polite");
  naEl.after?.(p);
 }
 maakGekozenRegel("selGekozenStart",$("avatarGrid"));
 maakGekozenRegel("selGekozenLook",$("uxAvatars"));
 maakGekozenRegel("selGekozenThema",$("uxThemas"));

 (function stickyCta(){
  const setup=$("setup"),start=$("create"),join=$("join");
  if(!setup||!start||!join||$("selCtaBalk"))return;
  const balk=document.createElement("div");
  balk.id="selCtaBalk";
  balk.append(start,join); // zelfde knoppen/ids/handlers, nu altijd in beeld
  setup.appendChild(balk);
 })();

 const foutEl=$("error");
 if(foutEl&&typeof foutEl.setAttribute==="function"){
  foutEl.setAttribute("role","alert");
  foutEl.setAttribute("aria-live","assertive");
 }
 let laatsteFout="",toastTimer=null;
 function toonFout(tekst){
  let toast=$("selToast");
  if(!toast){
   toast=document.createElement("div");
   toast.id="selToast";
   if(typeof toast.setAttribute==="function")toast.setAttribute("role","alert");
   document.body.appendChild(toast);
  }
  zetTekst(toast,tekst);
  toast.classList?.toggle("sel-info",tekst.startsWith("Je bent uitgenodigd"));
  toast.classList?.add("sel-toast-zichtbaar");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList?.remove("sel-toast-zichtbaar"),4500);
 }
 function checkFout(){
  const tekst=($("error")?.textContent||"").trim();
  if(!tekst){laatsteFout="";return}
  if(tekst===laatsteFout)return;
  laatsteFout=tekst;
  $("error")?.classList?.toggle("sel-info",tekst.startsWith("Je bent uitgenodigd"));
  toonFout(tekst);
  $("error")?.scrollIntoView?.({behavior:"smooth",block:"center"});
 }

 function avatarNaam(){
  const me=(typeof state!=="undefined"?state?.players:[] )?.find?.(p=>p.id===playerId);
  const id=me?.avatar||(typeof selectedAvatar!=="undefined"?selectedAvatar:null);
  const lijst=typeof AVATARS!=="undefined"?AVATARS:[];
  return lijst.find(a=>a.id===id)?.name||"";
 }

 // ---------- Centrale sync: aria, swatch-kleuren, dim-groepen, teksten ----------
 function sync(){
  // Swatches: echte kleur als inline !important, ook voor toekomstige kleuren
  qsa(".ux-swatch").forEach(b=>{
   const kleur=b.dataset?.kleur||b.dataset?.accent;
   if(kleur&&/^#[0-9a-f]{6}$/i.test(kleur)&&b.dataset.selKleur!==kleur){
    b.dataset.selKleur=kleur;
    try{b.style.setProperty("background",kleur,"important")}catch(e){}
   }
  });
  // Groepen met een keuze markeren (dimmen; :has doet hetzelfde in CSS)
  qsa(".avatar-grid,.geo-choices,.versus,.ux-chips,.ux-swatches,.meer-grid,.tabs")
   .forEach(gr=>{
    const heeft=!!gr.querySelector?.(".selected,.picked,.gekozen,.active");
    if(gr.classList?.contains("sel-heeft-keuze")!==heeft)
     gr.classList?.toggle("sel-heeft-keuze",heeft);
   });
  // aria-pressed op alle selectieknoppen
  qsa(".avatar-choice,.choice,.geo-choice,.ux-chip,.ux-swatch,.tab,[data-vote]")
   .forEach(b=>zetPressed(b,
    b.classList.contains("selected")||b.classList.contains("picked")||
    b.classList.contains("gekozen")||b.classList.contains("active")));
  const rustig=$("vbRustig");
  if(rustig)zetPressed(rustig,
   !!(typeof state!=="undefined"&&state?.rustig)||/:\s*aan/.test(rustig.textContent||""));
  const geluid=$("cbSnd");
  if(geluid){zetPressed(geluid,localStorage.getItem("feesthal-mute")!=="1");zetLabel(geluid,"Geluid aan of uit")}
  const trilKnop=$("vbTril");
  if(trilKnop){zetPressed(trilKnop,localStorage.getItem("feesthal-tril")!=="0");zetLabel(trilKnop,"Trillen aan of uit")}
  // "Gekozen: …" op startscherm en in Uiterlijk
  const naam=avatarNaam();
  zetTekst($("selGekozenStart"),naam?"Gekozen: "+naam:"");
  zetTekst($("selGekozenLook"),naam?"Gekozen karakter: "+naam:"");
  const thema=document.querySelector("[data-lq-thema].gekozen")||document.querySelector("[data-thema].gekozen");
  zetTekst($("selGekozenThema"),
   thema?"Gekozen thema: "+thema.textContent.trim():"");
  // Reflexspel: eigen classes + labels naast de id-stijl
  const wacht=$("xWait"),nu=$("xGo");
  if(wacht){wacht.classList?.add("sel-reflex-wacht");zetLabel(wacht,"Wacht op groen. Niet klikken, dan ben je uit.")}
  if(nu){nu.classList?.add("sel-reflex-nu");zetLabel(nu,"Groen! Klik nu!")}
  // Spel-tegels ook met toetsenbord bedienbaar
  qsa(".game-tile").forEach(t=>{
   if(t.dataset?.selKeys)return;
   if(t.dataset)t.dataset.selKeys="1";
   if(typeof t.setAttribute==="function"){
    t.setAttribute("tabindex","0");
    t.setAttribute("role","button");
    const kop=t.querySelector?.("h3")?.textContent?.trim();
    if(kop)zetLabel(t,"Spel: "+kop);
   }
   t.addEventListener?.("keydown",e=>{
    if(e.key==="Enter"||e.key===" "){e.preventDefault?.();t.click?.()}
   });
  });
  checkFout();
 }

 // ---------- Volledige podium-ranglijst (alle spelers, scrollbaar) ----------
 function podiumRanglijst(g){
  if(!g||g.id!=="podium"||!Array.isArray(g.ranking)||!g.ranking.length)return;
  const box=$("gameContent");
  if(!box)return;
  box.querySelector?.("#selRanglijst")?.remove?.();
  const eenheid=typeof pointUnit==="function"?pointUnit():"punten";
  const lijst=typeof AVATARS!=="undefined"?AVATARS:[];
  const medailles=["🥇","🥈","🥉"];
  const w=document.createElement("div");
  w.id="selRanglijst";w.className="sel-ranglijst";
  w.innerHTML=`<h3>🏆 Volledige ranglijst · ${g.ranking.length} spelers</h3>
   <div class="sel-rang-lijst">`+g.ranking.map((p,i)=>{
    const a=lijst.find(x=>x.id===p.avatar);
    const svg=a&&typeof avatarSvg==="function"?avatarSvg(a):"";
    const ik=p.id===playerId;
    return `<div class="player sel-rang-rij${ik?" sel-rang-ik":""}${p.connected===false?" player-offline":""}">
     <span class="sel-rang-nr">${medailles[i]||(i+1)+"."}</span>
     <span class="sel-rang-avatar">${svg}</span>
     <span class="player-name">${escapeHtml(p.name||"Speler")}${ik?" (jij)":""}</span>${p.connected===false?'<span class="ra-weg">💤 even weg</span>':""}
     <span class="score">${p.score||0} ${escapeHtml(eenheid)}</span></div>`;
   }).join("")+"</div>";
  const anker=box.querySelector?.("#meerVote")||box.querySelector?.("#avondPodium")||
   box.querySelector?.("#allesBadges");
  if(anker&&typeof box.insertBefore==="function")box.insertBefore(w,anker);
  else box.appendChild(w);
 }

 // ---------- Bijwerken na elke render, klik en DOM-wijziging ----------
 let gepland=false;
 function planSync(){
  if(gepland)return;
  gepland=true;
  setTimeout(()=>{gepland=false;try{sync()}catch(e){}},40);
 }
 document.addEventListener("click",e=>{
  const b=e.target?.closest?.(
   ".avatar-choice,.choice,.geo-choice,.ux-chip,.ux-swatch,.tab,[data-vote]");
  if(b&&!b.disabled)feedback();
  planSync();
 });
 if(typeof MutationObserver==="function"&&document.body){
  new MutationObserver(planSync).observe(document.body,
   {childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
 }
 const basisState=renderState;
 renderState=function(d){basisState(d);try{sync()}catch(e){}};
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{podiumRanglijst(g);sync()}catch(e){}
 };
 try{sync()}catch(e){}
}
const SELECTIE_JS="("+selectieClient.toString()+")();";
// ============================================================
// FEESTHAL features (deel B): emoji-reactieregen zonder chat,
// kamer op slot, en eigen vragen voor Zeg hetzelfde /
// Meest waarschijnlijke / Golflengte.
//
// Integratie (parent): bouwvolgorde na feesthal-verbeter.js en
// na het UI-selectie-onderdeel, vóór feesthal-eindblok.js.
// Route: if(u.pathname==="/features.js")return jsResponse(FEATURES_JS);
// Script-tag als laatste vóór </body>:
// <script src="/features.js?v=..."></script> (na verbeter/selectie).
// Features als laatste laag: de wrappers hieronder zien de
// uiteindelijke DOM (reactiebalk, lobby, spelscherm) en de
// zatStart-override moet de laatste zijn om eigen vragen in
// de pools te kunnen mengen.
//
// Protocol (client -> server):
//   {type:"reactie", emoji}                 vluchtig, geen chat/opslag
//   {type:"kamerSlot", value:boolean}       alleen host
//   {type:"eigenToevoegen", spel, tekst}    spel: zeg|waarschijnlijk
//   {type:"eigenToevoegen", spel:"golf", links, rechts}
//   {type:"eigenVerwijderen", spel, itemId} eigen item, of host: alles
// Protocol (server -> client):
//   {type:"reactie", emoji, vanId, vanNaam, at}   broadcast, vluchtig
//   {type:"ack"|"error", action:"eigen"|"kamerSlot", message}
//   state.kamerOpSlot:boolean
//   state.eigenVragen:{zeg:[],waarschijnlijk:[],golf:[]}
//   state.game.eigenVan:"Frank"  (alleen als de ronde een eigen vraag is)
// ============================================================

const FT_REACTIES = ["👏", "🔥", "😂", "😮", "💀", "🎉", "❤️", "👍"];
const FT_EIGEN_BANK = { zeg: ZEG, waarschijnlijk: WAARSCHIJNLIJK, golf: GOLF, bluf: BLUF };
const FT_EIGEN_MAX_PER_SPELER = 5; // per spel
const FT_EIGEN_MAX_PER_KAMER = 30; // per spel
const FT_REACTIE_MAX = 6; // per speler per venster
const FT_REACTIE_VENSTER_MS = 3000;

const ftNorm = v => String(v || "").trim().toLowerCase().replace(/\s+/g, " ");
const ftSchoon = v => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();

function ftEigenLijsten(data) {
  const bron = data?.eigenVragen || {};
  return {
    zeg: Array.isArray(bron.zeg) ? bron.zeg : [],
    waarschijnlijk: Array.isArray(bron.waarschijnlijk) ? bron.waarschijnlijk : [],
    golf: Array.isArray(bron.golf) ? bron.golf : [],
    bluf: Array.isArray(bron.bluf) ? bron.bluf : [],
  };
}

// ---------- Eigen vragen in de pools (met voorrang + herhalingsgeheugen) ----------
// Selectievolgorde: verse eigen vragen, verse bankvragen, gespeelde eigen
// vragen, gespeelde bankvragen. De gekozen rondes worden geschud, dus een
// eigen vraag zit gegarandeerd in het spel maar niet voorspelbaar vooraan.
// Pas als er te weinig verse vragen zijn voor een heel spel begint het
// geheugen opnieuw (zelfde regel als verbeter voor de banken).
const ftBaseZatStart = FeesthalRoom.prototype.zatStart;
FeesthalRoom.prototype.zatStart = function (id) {
  const bank = FT_EIGEN_BANK[id];
  if (!bank) return ftBaseZatStart.call(this, id); // bluf/emoji: ongewijzigd
  const rondes = ZAT[id].rounds;
  const eigen = ftEigenLijsten(this.data)[id].slice();
  let gebruiktBank = ((this.data.zatUsed = this.data.zatUsed || {})[id] || [])
    .filter(i => Number.isInteger(i) && i >= 0 && i < bank.length);
  let gebruiktEigen = ((this.data.eigenGebruikt = this.data.eigenGebruikt || {})[id] || [])
    .filter(x => eigen.some(item => item.id === x));
  let versEigen = eigen.filter(item => !gebruiktEigen.includes(item.id));
  let versBank = bank.map((_, i) => i).filter(i => !gebruiktBank.includes(i));
  if (versEigen.length + versBank.length < rondes) {
    gebruiktBank = []; gebruiktEigen = [];
    versEigen = eigen.slice(); versBank = bank.map((_, i) => i);
  }
  const alsKaart = item => ({ soort: "eigen", item: { ...item } });
  const alles = [
    ...shuffle(versEigen.map(alsKaart)),
    ...shuffle(versBank.map(idx => ({ soort: "bank", idx }))),
    ...shuffle(eigen.filter(item => gebruiktEigen.includes(item.id)).map(alsKaart)),
    ...shuffle(gebruiktBank.map(idx => ({ soort: "bank", idx }))),
  ];
  const gekozen = shuffle(alles.slice(0, rondes));
  this.data.zatUsed[id] = [...gebruiktBank, ...gekozen.filter(k => k.soort === "bank").map(k => k.idx)];
  this.data.eigenGebruikt[id] = [...gebruiktEigen, ...gekozen.filter(k => k.soort === "eigen").map(k => k.item.id)];
  this.zat = {
    deck: [...gekozen, ...alles.slice(rondes)],
    fakes: {}, votes: {}, options: [], words: {}, picks: {}, times: {},
    hint: null, target: null, answer: null,
    steal: {}, stealGedaan: false, eigenAuteurId: null,
    identiteiten: {}, optiesPerSpeler: {},
  };
  this.zatRound(id, 0);
};

const ftBaseZatRound = FeesthalRoom.prototype.zatRound;
FeesthalRoom.prototype.zatRound = function (id, n) {
  const bank = FT_EIGEN_BANK[id];
  const kaart = this.zat?.deck?.length ? this.zat.deck[n % this.zat.deck.length] : null;
  // Oude kamers (deck met kale indices) en bluf/emoji: bestaand gedrag.
  if (!bank || !kaart || typeof kaart !== "object") return ftBaseZatRound.call(this, id, n);
  const z = this.zat;
  const startedAt = Date.now(), endsAt = startedAt + this.timer(id) * 1000;
  const basis = {
    id, phase: "playing", round: n, total: this.roundsFor(id),
    participants: this.connectedIds(), guesses: {}, results: {},
    revealed: false, startedAt, endsAt,
  };
  z.fakes = {}; z.votes = {}; z.options = []; z.words = {}; z.picks = {};
  z.times = {}; z.hint = null; z.target = null; z.answer = null;
  z.steal = {}; z.stealGedaan = false; z.eigenAuteurId = null;
  let prompt, links, rechts, eigenVan = null;
  if (kaart.soort === "eigen") {
    prompt = kaart.item.tekst; links = kaart.item.links; rechts = kaart.item.rechts;
    eigenVan = this.data.players[kaart.item.auteurId]?.name || kaart.item.auteurNaam || null;
    if (id === "bluf") { z.answer = kaart.item.antwoord; z.eigenAuteurId = kaart.item.auteurId; }
  } else if (id === "bluf") {
    prompt = bank[kaart.idx][0]; z.answer = bank[kaart.idx][1];
  } else if (id === "golf") {
    links = bank[kaart.idx][0]; rechts = bank[kaart.idx][1];
  } else {
    prompt = bank[kaart.idx];
  }
  if (id === "golf") {
    const ids = basis.participants;
    z.target = 5 + Math.floor(Math.random() * 91);
    this.data.game = {
      ...basis, fase: "hint",
      prompt: "De zender ziet een geheime plek op de schaal en geeft één hint.",
      links, rechts, zenderId: ids[n % ids.length],
    };
  } else if (id === "zeg" || id === "bluf") {
    this.data.game = { ...basis, fase: "schrijf", prompt };
  } else {
    this.data.game = { ...basis, fase: "stem", prompt };
  }
  if (eigenVan) this.data.game.eigenVan = eigenVan;
};

// ---------- Status: slot + eigen vragen meesturen ----------
const ftBaseState = FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage = function (viewerId) {
  const m = ftBaseState.call(this, viewerId);
  m.kamerOpSlot = !!this.data.kamerOpSlot;
  const lijsten = ftEigenLijsten(this.data);
  m.eigenVragen = {
    zeg: lijsten.zeg.map(x => ({ ...x })),
    waarschijnlijk: lijsten.waarschijnlijk.map(x => ({ ...x })),
    golf: lijsten.golf.map(x => ({ ...x })),
    // Persoonlijke blufvraag: het echte antwoord ziet alleen de
    // auteur, anders is er niets meer te bluffen.
    bluf: lijsten.bluf.map(x => ({ ...x, antwoord: x.auteurId === viewerId ? x.antwoord : null })),
  };
  return m;
};

// ---------- Kamer op slot: nieuwe spelers weigeren, reconnect mag ----------
const ftBaseFetch = FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch = async function (req) {
  await this.ready;
  const u = new URL(req.url);
  if ((u.pathname === "/ws" || u.pathname === "/check") && this.data?.kamerOpSlot) {
    const id = u.searchParams.get("id") || "";
    // Gekickte spelers krijgen de kick-melding van de verbeter-laag.
    if (!(id && this.data.kicked?.[id]) && !this.data.players[id]) {
      const melding = "🔒 Deze kamer is op slot gezet door de partyleider. Vraag de partyleider om de kamer weer te openen.";
      return u.pathname === "/check"
        ? json({ error: melding }, 403)
        : new Response(melding, { status: 403 });
    }
  }
  return ftBaseFetch.call(this, req);
};

// ---------- Berichten: reactie, slot, eigen vragen ----------
const ftBaseHandle = FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle = async function (ws, raw) {
  await this.ready;
  let p = null;
  try { p = JSON.parse(raw); } catch {}
  const FT_TYPES = ["reactie", "kamerSlot", "eigenToevoegen", "eigenVerwijderen"];
  if (!p || !FT_TYPES.includes(p.type)) return ftBaseHandle.call(this, ws, raw);
  const id = ws.deserializeAttachment()?.id, me = this.data?.players?.[id];
  if (!me) return;
  const stuur = o => { try { ws.send(JSON.stringify(o)); } catch {} };
  const fout = (action, message) => stuur({ type: "error", action, message });

  // 1. Emoji-reactie: vluchtige broadcast, nooit in chatlog of opslag.
  if (p.type === "reactie") {
    const emoji = String(p.emoji || "");
    if (!FT_REACTIES.includes(emoji)) return;
    const nu = Date.now();
    this.ftReactieTijden = this.ftReactieTijden || {};
    const tijden = (this.ftReactieTijden[id] || []).filter(t => nu - t < FT_REACTIE_VENSTER_MS);
    if (tijden.length >= FT_REACTIE_MAX) { this.ftReactieTijden[id] = tijden; return; }
    tijden.push(nu);
    this.ftReactieTijden[id] = tijden;
    this.broadcast({ type: "reactie", emoji, vanId: id, vanNaam: me.name, at: nu });
    return;
  }

  // 2. Kamer op slot / weer openen (alleen host, mag ook tijdens een spel).
  if (p.type === "kamerSlot") {
    if (!me.host) return fout("kamerSlot", "Alleen de partyleider kan de kamer op slot zetten.");
    const aan = !!p.value;
    if (aan === !!this.data.kamerOpSlot) return this.commit();
    this.data.kamerOpSlot = aan;
    this.meerSay(aan
      ? "🔒 De kamer is op slot: er kunnen geen nieuwe spelers meer bij."
      : "🔓 De kamer is weer open: nieuwe spelers kunnen meedoen.");
    return this.commit();
  }

  // 3. Eigen vragen: alleen in de lobby (of op het podium, tussen spellen).
  const spel = String(p.spel || "");
  if (!FT_EIGEN_BANK[spel]) return fout("eigen", "Onbekend spel voor een eigen vraag.");
  const g = this.data.game;
  if (g && g.id !== "podium")
    return fout("eigen", "Eigen vragen invoeren of verwijderen kan in de lobby, tussen de spellen door.");
  this.data.eigenVragen = ftEigenLijsten(this.data);
  const lijst = this.data.eigenVragen[spel];

  if (p.type === "eigenVerwijderen") {
    const idx = lijst.findIndex(x => x.id === String(p.itemId || ""));
    if (idx < 0) return fout("eigen", "Deze eigen vraag bestaat niet (meer).");
    if (lijst[idx].auteurId !== id && !me.host)
      return fout("eigen", "Je kunt alleen je eigen vragen verwijderen. De partyleider kan alles verwijderen.");
    lijst.splice(idx, 1);
    stuur({ type: "ack", action: "eigen", status: "accepted", message: "Eigen vraag verwijderd." });
    return this.commit();
  }

  // eigenToevoegen
  if (lijst.length >= FT_EIGEN_MAX_PER_KAMER)
    return fout("eigen", `Deze kamer zit vol met eigen vragen voor dit spel (maximaal ${FT_EIGEN_MAX_PER_KAMER}). Verwijder er eerst eentje.`);
  if (lijst.filter(x => x.auteurId === id).length >= FT_EIGEN_MAX_PER_SPELER)
    return fout("eigen", `Je hebt al ${FT_EIGEN_MAX_PER_SPELER} eigen vragen voor dit spel. Verwijder er eerst eentje.`);
  const item = {
    id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    auteurId: id, auteurNaam: me.name, at: Date.now(),
  };
  if (spel === "bluf") {
    const zin = ftSchoon(p.tekst), antwoord = ftSchoon(p.antwoord);
    if (!zin.includes("___"))
      return fout("eigen", "Zet ___ in je zin waar het antwoord moet komen, bijvoorbeeld: De hond van Frank heet ___ .");
    if (zin.length < 8 || zin.length > 120)
      return fout("eigen", "Je zin moet tussen 8 en 120 tekens zijn.");
    if (antwoord.length < 1 || antwoord.length > 40)
      return fout("eigen", "Vul het echte antwoord in (maximaal 40 tekens). Alleen jij ziet het.");
    if (ftNorm(zin).includes(ftNorm(antwoord)))
      return fout("eigen", "Het antwoord staat al in je zin — dan valt er niets te bluffen!");
    const bestaat = lijst.some(x => ftNorm(x.tekst) === ftNorm(zin))
      || BLUF.some(x => ftNorm(x[0]) === ftNorm(zin));
    if (bestaat) return fout("eigen", "Deze blufzin bestaat al in het spel.");
    item.tekst = zin; item.antwoord = antwoord;
  } else if (spel === "golf") {
    const links = ftSchoon(p.links), rechts = ftSchoon(p.rechts);
    if (links.length < 1 || rechts.length < 1)
      return fout("eigen", "Vul beide kanten van de schaal in, bijvoorbeeld Koud en Heet.");
    if (links.length > 30 || rechts.length > 30)
      return fout("eigen", "Elke kant van de schaal mag maximaal 30 tekens zijn.");
    if (ftNorm(links) === ftNorm(rechts))
      return fout("eigen", "De twee kanten van de schaal moeten verschillend zijn.");
    const paar = (a, b) => ftNorm(a) + "|" + ftNorm(b);
    const bestaat = lijst.some(x => paar(x.links, x.rechts) === paar(links, rechts) || paar(x.rechts, x.links) === paar(links, rechts))
      || GOLF.some(([a, b]) => paar(a, b) === paar(links, rechts) || paar(b, a) === paar(links, rechts));
    if (bestaat) return fout("eigen", "Deze schaal bestaat al in het spel.");
    item.links = links; item.rechts = rechts;
  } else {
    const tekst = ftSchoon(p.tekst);
    const min = spel === "zeg" ? 3 : 5, max = spel === "zeg" ? 60 : 120;
    if (tekst.length < min)
      return fout("eigen", spel === "zeg"
        ? "Vul een categorie in van minstens 3 tekens, bijvoorbeeld: Een snack voor onderweg."
        : "Vul een stelling in van minstens 5 tekens, bijvoorbeeld: Wie valt als eerste in slaap?");
    if (tekst.length > max)
      return fout("eigen", `Dat is te lang: maximaal ${max} tekens.`);
    const bestaat = lijst.some(x => ftNorm(x.tekst) === ftNorm(tekst))
      || FT_EIGEN_BANK[spel].some(x => ftNorm(x) === ftNorm(tekst));
    if (bestaat) return fout("eigen", "Deze vraag bestaat al in het spel.");
    item.tekst = tekst;
  }
  lijst.push(item);
  stuur({ type: "ack", action: "eigen", status: "accepted", message: "✍️ Eigen vraag toegevoegd! Hij komt met voorrang in het spel." });
  return this.commit();
};

// ---------- Browserkant: wordt geladen via /features.js (als laatste) ----------
function featuresClient() {
  const FT_EMO = ["👏", "🔥", "😂", "😮", "💀", "🎉", "❤️", "👍", "🍺", "🙌"];
  const FT_SPEL_NAMEN = {
    zeg: "🗣️ Zeg hetzelfde",
    waarschijnlijk: "👉 Meest waarschijnlijke…",
    golf: "🎚️ Golflengte",
    bluf: "🤥 Blufquiz (persoonlijk)",
  };
  const st = document.createElement("style");
  st.textContent = `
 .ft-regen{position:fixed;bottom:110px;z-index:55;pointer-events:none;animation:ftZweef 2.2s ease-out forwards;text-shadow:0 4px 18px #000a}
 @keyframes ftZweef{0%{transform:translateY(0) scale(.6) rotate(0deg);opacity:0}
  15%{opacity:1}
  100%{transform:translateY(-52vh) translateX(var(--ft-drift,0px)) scale(1.35) rotate(14deg);opacity:0}}
 .ft-regen.ft-stil{animation:none;opacity:.95}
 @media (prefers-reduced-motion:reduce){.ft-regen{animation:none}}
 body[data-effects="off"] .ft-regen{animation:none}
 .ft-badge{margin:8px 0;padding:8px 12px;border-radius:12px;background:#3a2a10;border:1px solid #8a6420;color:#ffe1a8;font-weight:800;text-align:center}
 .ft-slotrij{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
 .ft-slotrij .hint{flex:1;min-width:180px;margin:0}
 .ft-slotrij button{width:auto}
 .ft-eigen-rij{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
 .ft-eigen-rij>*{flex:1;min-width:130px}
 .ft-eigen-item{display:flex;gap:8px;align-items:center;background:#141925;border:1px solid #2b3245;border-radius:12px;padding:8px 10px;margin:6px 0}
 .ft-eigen-item .ft-tekst{flex:1;min-width:0;overflow-wrap:anywhere}
 .ft-van{font-size:11px;color:var(--gold);font-weight:800;white-space:nowrap}
 .ft-weg{all:unset;cursor:pointer;font-size:16px;padding:4px 6px}
 `;
  document.head.appendChild(st);

  // ---------- 1. Reactiebalk overnemen: geen chatbericht meer ----------
  // telefoon.js maakte #reactBar met een chat-handler; die handler
  // vervangen we, zodat een reactie niet meer in de chat belandt en
  // er ook geen dubbele zweef-emoji via addMessage ontstaat.
  let bar = $("reactBar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "reactBar";
    ($("gameView") || document.body).after(bar);
  }
  bar.innerHTML = FT_EMO.map(e =>
    `<button type="button" data-ft-em="${e}" aria-label="Reactie ${e}">${e}</button>`).join("");
  bar.onclick = ev => {
    const b = ev.target.closest?.("[data-ft-em]");
    if (b) send("reactie", { emoji: b.dataset.ftEm });
  };

  let ftZwevend = 0;
  const FT_MAX_ZWEVEND = 24;
  function ftRegen(emoji) {
    if (!FT_EMO.includes(emoji) || ftZwevend >= FT_MAX_ZWEVEND) return;
    const stil = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      || document.body.dataset.effects === "off";
    const s = document.createElement("span");
    s.className = "ft-regen" + (stil ? " ft-stil" : "");
    s.setAttribute("aria-hidden", "true");
    s.textContent = emoji;
    s.style.left = (6 + Math.random() * 84) + "%";
    s.style.fontSize = Math.round(28 + Math.random() * 22) + "px";
    s.style.setProperty("--ft-drift", Math.round(Math.random() * 120 - 60) + "px");
    document.body.appendChild(s);
    ftZwevend++;
    setTimeout(() => { s.remove(); ftZwevend--; }, stil ? 1400 : 2300);
  }

  // ---------- Lobby-kaart: slot + eigen vragen ----------
  const kaart = document.createElement("div");
  kaart.className = "card";
  kaart.id = "ftKaart";
  kaart.innerHTML = `
   <div class="eyebrow">🔐 Kamer &amp; eigen vragen</div>
   <div class="ft-slotrij" style="margin-top:10px">
    <p class="hint" id="ftSlotStatus">🔓 Kamer open: iedereen met de code kan meedoen.</p>
    <button type="button" id="ftSlotKnop" class="secondary hidden">🔒 Kamer op slot zetten</button>
   </div>
   <h2>✍️ Eigen vragen</h2>
   <p class="hint" id="ftEigenHint">Verzin zelf een categorie, stelling of schaal. Eigen vragen komen met voorrang in het spel, met jouw naam erbij. Maximaal 5 per speler per spel.</p>
   <form id="ftEigenForm">
    <div class="ft-eigen-rij">
     <select id="ftSpel" aria-label="Spel voor je eigen vraag">
      <option value="zeg">🗣️ Zeg hetzelfde — categorie</option>
      <option value="waarschijnlijk">👉 Meest waarschijnlijke… — stelling</option>
      <option value="golf">🎚️ Golflengte — schaal</option>
      <option value="bluf">🤥 Blufquiz — persoonlijke zin + geheim antwoord</option>
     </select>
    </div>
    <div class="ft-eigen-rij" id="ftTekstRij">
     <input id="ftTekst" maxlength="120" autocomplete="off" placeholder="Bijvoorbeeld: Een snack voor onderweg">
    </div>
    <div class="ft-eigen-rij hidden" id="ftBlufRij">
     <input id="ftAntwoord" maxlength="40" autocomplete="off" placeholder="Het echte antwoord (alleen jij ziet dit 🙈)" aria-label="Echt antwoord op je blufzin">
    </div>
    <div class="ft-eigen-rij hidden" id="ftGolfRij">
     <input id="ftLinks" maxlength="30" autocomplete="off" placeholder="Linkerkant, bijv. Koud" aria-label="Linkerkant van de schaal">
     <input id="ftRechts" maxlength="30" autocomplete="off" placeholder="Rechterkant, bijv. Heet" aria-label="Rechterkant van de schaal">
    </div>
    <button type="submit" id="ftEigenKnop" style="width:100%">✍️ Eigen vraag toevoegen</button>
    <p class="hint" id="ftEigenMelding" aria-live="polite"></p>
   </form>
   <div id="ftEigenLijst"></div>`;
  ($("panel-home") || document.body).prepend(kaart);

  function ftMelding(tekst) {
    const el = $("ftEigenMelding");
    if (el) el.textContent = tekst || "";
  }
  function ftWisInvoer() {
    for (const id of ["ftTekst", "ftLinks", "ftRechts", "ftAntwoord"]) {
      const el = $(id);
      if (el) el.value = "";
    }
  }
  const ftSpelVeld = $("ftSpel");
  function ftSpelKeuze() {
    const spel = ftSpelVeld.value;
    $("ftTekstRij").classList.toggle("hidden", spel === "golf");
    $("ftGolfRij").classList.toggle("hidden", spel !== "golf");
    $("ftBlufRij").classList.toggle("hidden", spel !== "bluf");
    const veld = $("ftTekst");
    if (spel === "zeg") { veld.maxLength = 60; veld.placeholder = "Bijvoorbeeld: Een snack voor onderweg"; }
    if (spel === "waarschijnlijk") { veld.maxLength = 120; veld.placeholder = "Bijvoorbeeld: Wie valt als eerste in slaap op de bank?"; }
    if (spel === "bluf") { veld.maxLength = 120; veld.placeholder = "Bijvoorbeeld: De hond van Frank heet ___ ."; }
  }
  ftSpelVeld.addEventListener("change", ftSpelKeuze);
  ftSpelKeuze();
  $("ftEigenForm").onsubmit = e => {
    e.preventDefault();
    const spel = ftSpelVeld.value;
    ftMelding("");
    if (spel === "golf") {
      const links = $("ftLinks").value.trim(), rechts = $("ftRechts").value.trim();
      if (!links || !rechts) { ftMelding("Vul beide kanten van de schaal in."); return; }
      send("eigenToevoegen", { spel, links, rechts });
    } else if (spel === "bluf") {
      const tekst = $("ftTekst").value.trim(), antwoord = $("ftAntwoord").value.trim();
      if (!tekst.includes("___")) { ftMelding("Zet ___ in je zin waar het antwoord moet komen."); return; }
      if (!antwoord) { ftMelding("Vul het echte antwoord in — alleen jij ziet het."); return; }
      send("eigenToevoegen", { spel, tekst, antwoord });
    } else {
      const tekst = $("ftTekst").value.trim();
      if (!tekst) { ftMelding("Vul eerst je vraag in."); return; }
      send("eigenToevoegen", { spel, tekst });
    }
  };
  $("ftSlotKnop").onclick = () => send("kamerSlot", { value: !(state && state.kamerOpSlot) });
  $("ftEigenLijst").onclick = ev => {
    const b = ev.target.closest?.("[data-ft-weg]");
    if (!b) return;
    const [spel, itemId] = b.dataset.ftWeg.split(":");
    send("eigenVerwijderen", { spel, itemId });
  };

  function ftUpdateLobby(d) {
    const me = (d.players || []).find(p => p.id === playerId);
    const host = !!me?.host;
    const opSlot = !!d.kamerOpSlot;
    $("ftSlotStatus").textContent = opSlot
      ? "🔒 Kamer op slot: nieuwe spelers kunnen er niet meer bij. Wie al meedoet, kan gewoon opnieuw verbinden."
      : "🔓 Kamer open: iedereen met de code kan meedoen.";
    const knop = $("ftSlotKnop");
    knop.classList.toggle("hidden", !host);
    knop.textContent = opSlot ? "🔓 Kamer weer openen" : "🔒 Kamer op slot zetten";
    const bezig = !!(d.game && d.game.id !== "podium");
    if($("ftEigenKnop"))$("ftEigenKnop").disabled = bezig;
    if($("ftEigenHint"))$("ftEigenHint").textContent = bezig
      ? "Er loopt een spel: eigen vragen invoeren kan weer in de lobby, tussen de spellen door."
      : "Verzin zelf een categorie, stelling, schaal of persoonlijke blufzin. Eigen vragen komen met voorrang in het spel, met jouw naam erbij. Maximaal 5 per speler per spel.";
    const lijsten = d.eigenVragen || {};
    let html = "";
    for (const spel of ["zeg", "waarschijnlijk", "golf", "bluf"]) {
      const items = lijsten[spel] || [];
      if (!items.length) continue;
      html += `<p class="eyebrow" style="margin:12px 0 4px">${FT_SPEL_NAMEN[spel]} · ${items.length} eigen</p>`;
      html += items.map(item => {
        const tekst = spel === "golf" ? `${item.links} ⟷ ${item.rechts}`
          : spel === "bluf" ? item.tekst + (item.antwoord ? ` (antwoord: ${item.antwoord})` : " (antwoord verborgen 🙈)")
          : item.tekst;
        const magWeg = item.auteurId === playerId || host;
        return `<div class="ft-eigen-item"><span class="ft-tekst">${escapeHtml(tekst)}</span>`
          + `<span class="ft-van">van ${escapeHtml(item.auteurNaam || "een speler")}</span>`
          + (magWeg ? `<button type="button" class="ft-weg" data-ft-weg="${spel}:${escapeHtml(item.id)}" title="Verwijderen" aria-label="Eigen vraag verwijderen">🗑️</button>` : "")
          + `</div>`;
      }).join("");
    }
    if($("ftEigenLijst"))$("ftEigenLijst").innerHTML = html || '<p class="hint">Nog geen eigen vragen. Wees de eerste!</p>';
  }

  // ---------- Ontvangst: reacties + eigen/slot-meldingen ----------
  const ftBasisConnect = connect;
  connect = function () {
    ftBasisConnect();
    try {
      socket?.addEventListener?.("message", e => {
        let d;
        try { d = JSON.parse(e.data); } catch { return; }
        if (d.type === "reactie") ftRegen(d.emoji);
        else if (d.type === "ack" && d.action === "eigen") { ftMelding(d.message); ftWisInvoer(); }
        else if (d.type === "error" && (d.action === "eigen" || d.action === "kamerSlot")) ftMelding(d.message);
      });
    } catch (e) {}
  };

  const ftBasisState = renderState;
  renderState = function (d) {
    ftBasisState(d);
    ftUpdateLobby(d);
  };

  // ---------- Auteursbadge bij een eigen vraag in het spel ----------
  const ftBasisGame = renderGame;
  renderGame = function (g) {
    ftBasisGame(g);
    document.querySelectorAll("#ftEigenBadge").forEach(el => el.remove());
    if (!g?.eigenVan) return;
    const box = $("gameContent");
    if (!box) return;
    const badge = document.createElement("div");
    badge.id = "ftEigenBadge";
    badge.className = "ft-badge";
    badge.textContent = "✍️ Eigen vraag van " + g.eigenVan;
    box.prepend(badge);
  };
}
const FEATURES_JS = "(" + featuresClient.toString() + ")();";
// ============================================================
// FEESTHAL één scherm (alleen browserkant, laatste client-laag)
// Frank: "pagina's veel te lang, moet binnen 1 telefoonscherm
// passen zonder scrollen."
//
// Vaste app-shell van 100dvh: compacte kopbalk, flexibel
// contentgebied, reactiebalk + tabbalk onderaan in de flow
// (niet fixed, dus nooit overlappend). De pagina zelf scrollt
// nooit; alleen interne lijsten mogen scrollen als het echt
// niet anders kan: chatgeschiedenis, spelers-/klassementlijst
// (12 spelers), uitslaglijsten, podium-ranglijst, eigen-vragen-
// lijst en teamindeling. Lange schermen zijn heringedeeld met
// segmenten/accordeons en filters in plaats van alleen kleiner
// gemaakt:
// - start: karakterraster (5 kolommen) + naam + code + CTA
// - lobby: uitnodiging compact (QR/deel als overlay), avond +
//   spelknop vast, segmenten Spelers / Stand / Eigen vragen,
//   chat als overlay met ongelezen-teller
// - spellenbibliotheek: raster van 3 kolommen + categoriechips
// - partyleader: accordeon Wedstrijd / Per spel / Klassement /
//   Rustige timers
// - uiterlijk: segmenten Karakter / Thema / Geluid / Voor
//   iedereen (met subsegmenten)
// - spellen: vraag, opties, timer en klaar-teller tegelijk in
//   beeld; uitslaglijst scrollt intern; CTA's onderaan vast
// - podium: top-3 compact, segmenten Ranglijst / Stemmen,
//   doorgaan-knop onderaan vast
// Selectie-zichtbaarheid (dubbele ring, ✓, dimmen, Gekozen-
// tekst) en alle features blijven intact: deze laag laadt als
// laatste en herindeelt alleen de bestaande DOM.
// ============================================================

function eenschermClient(){
 // Echte zichtbare hoogte meten (Opera/Samsung/Chrome balken):
 // visualViewport is de enige betrouwbare maat; zet --app-hoogte
 // en --app-top zodat shell + fixed CTA altijd in beeld staan,
 // ook als het toetsenbord opent of balken in-/uitklappen.
 (function meetAppHoogte(){
  const zet=()=>{
   try{
    const vv=window.visualViewport;
    const h=vv?vv.height:window.innerHeight;
    const top=vv?vv.offsetTop:0;
    if(h>0)document.documentElement.style.setProperty("--app-hoogte",Math.round(h)+"px");
    document.documentElement.style.setProperty("--app-top",Math.round(top||0)+"px");
   }catch(e){}
  };
  zet();
  try{
   window.visualViewport?.addEventListener?.("resize",zet);
   window.visualViewport?.addEventListener?.("scroll",zet);
   window.addEventListener?.("resize",zet);
   window.addEventListener?.("orientationchange",()=>setTimeout(zet,60));
  }catch(e){}
 })();

 // Volledig scherm vragen (Frank, 28-12): op start- en spelscherm.
 // Eén keer vragen, keuze onthouden, daarna alleen een ⛶-knop in
 // merkrij (start) en codebalk (kamer/spel). Meer ruimte = groter spel.
 (function volledigScherm(){
  const sleutel="fh-volledig-scherm";
  const pref=()=>{try{return localStorage.getItem(sleutel)}catch(e){return null}};
  const zetPref=v=>{try{localStorage.setItem(sleutel,v)}catch(e){}};
  const isFs=()=>!!document.fullscreenElement;
  const kan=()=>!!(document.fullscreenEnabled&&document.documentElement.requestFullscreen);
  const stijl=document.createElement("style");stijl.id="esFsStijl";
  stijl.textContent=`
  .es-fs-knop{flex:none;width:48px;height:48px;min-height:48px;padding:0;margin-left:auto;
   border-radius:14px;font-size:20px;background:#10121bcc;color:#fff;border:1px solid #ffffff44;box-shadow:none}
  html body #codeBar .es-fs-knop{margin-left:6px}
  .es-fs-knop.es-fs-pulse{animation:esFsPulse 1.6s ease-in-out infinite}
  @keyframes esFsPulse{50%{box-shadow:0 0 0 5px #ffb70366}}
  #esFsVraag{flex:none;display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:16px;
   background:#10121bd9;color:#fff;border:1px solid #ffffff44;font-size:14px}
  #esFsVraag span{flex:1}
  #esFsVraag button{min-height:48px;padding:8px 14px;border-radius:12px}
  #esFsHint{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--app-hoogte,100svh)*0 + 84px);
   z-index:90;background:#10121bee;color:#fff;padding:10px 14px;border-radius:14px;font-size:14px;
   border:1px solid #ffffff44;display:none;max-width:92vw;text-align:center}
  @media (prefers-reduced-motion:reduce){.es-fs-knop.es-fs-pulse{animation:none}}`;
  document.head.appendChild(stijl);
  const hint=document.createElement("div");hint.id="esFsHint";document.body.appendChild(hint);
  let hintTimer=null;
  const toonHint=t=>{hint.textContent=t;hint.style.display="block";
   clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.style.display="none",4200)};
  async function wissel(){
   try{
    if(isFs())await document.exitFullscreen();
    else{
     try{await document.documentElement.requestFullscreen({navigationUI:"hide"})}
     catch(e){await document.documentElement.requestFullscreen()}
    }
   }catch(e){
    toonHint("Volledig scherm lukt niet in deze browser. Verberg de browserbalk of draai je telefoon voor meer ruimte.");
   }
   werkBij();
  }
  const knoppen=[];
  function maakKnop(ouder){
   if(!ouder||ouder.querySelector(".es-fs-knop"))return;
   const b=document.createElement("button");
   b.type="button";b.className="es-fs-knop";b.textContent="⛶";
   b.title="Volledig scherm";b.setAttribute("aria-label","Volledig scherm aan/uit");
   b.addEventListener("click",wissel);
   ouder.appendChild(b);knoppen.push(b);
  }
  function werkBij(){
   for(const b of knoppen){
    b.textContent=isFs()?"✕":"⛶";
    b.classList.toggle("es-fs-pulse",!isFs()&&pref()==="aan");
   }
   const vraag=document.getElementById("esFsVraag");
   if(vraag&&isFs())vraag.remove();
  }
  maakKnop(document.querySelector(".brand"));
  maakKnop(document.getElementById("codeBar"));
  document.addEventListener("fullscreenchange",()=>{
   if(isFs())zetPref("aan");
   werkBij();
   // Hoogte opnieuw meten na fullscreen-wissel
   try{window.dispatchEvent(new Event("resize"))}catch(e){}
  });
  // Eén keer vragen op het startscherm; keuze wordt onthouden.
  if(kan()&&!isFs()&&pref()===null){
   const setup=document.getElementById("setup");
   if(setup&&!document.getElementById("esFsVraag")){
    const vraag=document.createElement("div");vraag.id="esFsVraag";
    vraag.innerHTML="<span>⛶ <strong>Volledig scherm?</strong> Meer ruimte om te spelen, zonder browserbalken.</span>";
    const ja=document.createElement("button");ja.type="button";ja.textContent="Ja, graag";
    ja.addEventListener("click",()=>{zetPref("aan");vraag.remove();wissel()});
    const nee=document.createElement("button");nee.type="button";nee.className="secondary";nee.textContent="Nee";
    nee.addEventListener("click",()=>{zetPref("nee");vraag.remove();werkBij()});
    vraag.append(ja,nee);
    setup.prepend(vraag);
   }
  }
  werkBij();
 })();
 const st=document.createElement("style");
 st.id="esStijl";
 st.textContent=`
 /* ================= App-shell: nooit paginascroll ================= */
 html,body{height:100%}
 /* svh als eindwaarde, niet dvh: Opera Android rekent ook svh inclusief eigen onderste
    navigatiebalk, dus eenheden alleen zijn onbetrouwbaar (Frank,
    28-12). Daarom meet de JS visualViewport in --app-hoogte;
    svh blijft alleen de fallback vóór de eerste meting. */
 html body{height:100vh;height:100dvh;height:100svh;height:var(--app-hoogte,100svh);
  position:fixed;inset:0;top:var(--app-top,0px);overflow:hidden!important;
  overscroll-behavior:none}
 html body main{height:100%;max-width:640px;margin:0 auto;overflow:hidden;
  display:flex;flex-direction:column;gap:6px;
  padding:calc(6px + env(safe-area-inset-top,0px)) 10px calc(6px + env(safe-area-inset-bottom,0px))}
 html body .card{margin:0;padding:12px;border-radius:18px}
 html body button{min-height:48px}
 html body input,html body select{min-height:48px;padding:10px 12px}
 html body label{margin:6px 0 4px}
 html body .hint,html body .note{font-size:13px;line-height:1.35}
 html body h2{line-height:1.2}

 /* Compacte merkrij op het startscherm, weg in de kamer */
 html body .brand{flex:none;display:flex;align-items:center;gap:10px;text-align:left;
  padding:7px 12px;margin:0;border-radius:18px}
 html body .brand-mark{width:36px;height:36px;font-size:15px;border-radius:12px;flex:none}
 html body .brand h1{font-size:22px;margin:0;letter-spacing:3px}
 html body .brand p,html body .brand .eyebrow{display:none}
 html body[data-inroom] .brand{display:none}
 html body #codeBar{flex:none;margin:0;padding:4px 8px;min-height:48px}

 html body #setup,html body #lobby{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;gap:6px;overflow:hidden}
 html body #setup.hidden,html body #lobby.hidden{display:none!important}
 html body[data-inroom] main,html body[data-inroom]:not([data-ingame]) main{
  padding-bottom:calc(6px + env(safe-area-inset-bottom,0px))!important}
 html body[data-ingame] main{height:100%;max-width:640px;margin:0 auto;
  padding:calc(6px + env(safe-area-inset-top,0px)) 10px calc(6px + env(safe-area-inset-bottom,0px))}

 /* Tabbalk + reactiebalk in de flow onderaan: nooit overlappend */
 html body .tabs{position:static!important;flex:none;order:10;margin:0;
  padding:4px;gap:6px;border-radius:16px}
 html body button.tab{min-height:52px;flex:1;padding:6px 2px;font-size:13px}
 html body #reactBar{position:static!important;flex:none;order:9;margin:0;padding:4px;gap:6px}
 html body[data-inroom]:not([data-ingame]) #reactBar{bottom:auto!important}
 html body #reactBar button{min-height:48px!important}
 html body .panel{flex:1 1 auto;min-height:0;overflow:hidden;order:2}
 html body .panel.active{display:flex;flex-direction:column;gap:6px}
 html body #gameView{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;order:2}
 html body #gameView.hidden{display:none!important}
 html body[data-ingame] #lobby{flex:1 1 auto;min-height:0}
 html body[data-ingame] #gameView>.card{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;margin:0;padding:10px;overflow:hidden}
 html body[data-ingame] #gameView .topbar{flex:none;margin:0 0 2px}
 html body #backLobby,html body #pauzeKnop{min-height:44px;padding:6px 10px}

 /* Segmenten en accordeon-chips */
 .es-segment{display:flex;gap:6px;flex:none}
 .es-segment button{flex:1;min-height:48px;padding:6px 2px;font-size:13px;font-weight:800;
  border-radius:13px;background:#241a12!important;color:#ffe6c7!important;
  border:1px solid #6b4a26!important;box-shadow:none!important;position:relative}
 .es-segment button.es-aan{background:#ffffff!important;color:#10121b!important;
  box-shadow:0 0 0 3px #10121b,0 6px 16px #0009!important}
 .es-pane{flex:1 1 auto;min-height:0;display:none;flex-direction:column;gap:6px;overflow:hidden}
 .es-pane.es-aan{display:flex}

 /* ================= Startscherm ================= */
 html body #setup .hero{display:none} /* start/join staan in de CTA-balk, codeveld is zichtbaar */
 html body #setup .card{flex:none}
 html body #setup .es-karakterkaart{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #setup .es-karakterkaart h2{font-size:17px;margin:0}
 html body #setup .es-karakterkaart .hint{display:none}
 html body #avatarGrid{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
 html body .avatar-grid{grid-template-columns:repeat(5,1fr);gap:6px;margin-top:6px;
  padding:8px 6px 4px;align-content:start}
 html body button.avatar-choice{min-height:62px;padding:5px 2px;border-radius:14px}
 html body .avatar-choice .portrait{width:36px;height:36px}
 html body .avatar-choice span{font-size:10px;margin-top:2px;line-height:1.1}
 html body .sel-gekozen-tekst{margin:6px 0 0;padding:7px 10px;font-size:14px}
 html body #setup #joinBox{display:flex;align-items:center;gap:10px;padding:9px 12px}
 html body #setup #joinBox h2{font-size:15px;margin:0;white-space:nowrap}
 html body #setup #joinBox label{display:none}
 html body #setup #joinBox input{flex:1;min-width:0;text-align:center}
 html body #selCtaBalk{position:static;flex:none;margin:0;padding:8px}
 html body #selCtaBalk button{min-height:56px;font-size:15px;padding:8px 6px}

 /* ================= Lobby ================= */
 html body #lobby>.card.hero{flex:none;order:1;padding:8px 12px;text-align:left}
 html body #lobby>.card.hero .topbar{min-height:0}
 html body #lobby>.card.hero .eyebrow{font-size:11px}
 html body #leave{min-height:44px;padding:6px 10px}
 html body #roomInvite{display:flex;align-items:center;gap:10px}
 html body #roomInvite.hidden{display:none!important}
 html body #roomInvite .roomcode{font-size:26px;letter-spacing:5px;text-align:left}
 html body #roomInvite p{display:none}
 html body #roomInvite #copy{display:none}
 html body #lobby>.card.hero .eyebrow{display:none}
 html body #leave{margin-left:auto}
 html body #lobby .status{justify-content:flex-start;margin:2px 0 0}
 html body #esDeelKnop{width:auto;min-height:48px;padding:8px 12px;font-size:14px}
 html body #panel-home #avondKaart{flex:none;padding:9px 12px}
 html body #avondKaart h2{font-size:16px;margin:2px 0 6px}
 html body #avondKaart .hint{font-size:12px;margin:2px 0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body #avondKaart .actions{display:flex;gap:6px}
 html body #avondKaart .actions button{flex:1;min-height:48px;padding:6px 4px;font-size:14px}
 html body #avondStop{width:100%;min-height:48px}
 html body #uxKiesSpel{flex:none;width:100%;min-height:54px!important;font-size:18px;margin:0!important}
 html body #panel-home .card{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #panel-home .card h2{font-size:16px;margin:0}
 html body #panel-home .card .note{display:none}
 html body #players,html body #scores,html body #lbList{flex:1 1 auto;min-height:0;
  overflow-y:auto;overscroll-behavior:contain;display:grid;
  grid-template-columns:1fr 1fr;gap:6px;align-content:start;margin-top:8px;padding:2px}
 html body.es-host #players{grid-template-columns:1fr}
 html body .player{padding:6px 8px;gap:7px;border-radius:12px;min-height:46px;min-width:0}
 html body .mini-portrait{width:32px;height:32px}
 html body .player-name{font-size:14px;overflow:hidden;text-overflow:ellipsis;
  white-space:nowrap;min-width:0}
 html body .player-meta{font-size:11px;white-space:nowrap}
 html body .score{font-size:12px;white-space:nowrap;margin-left:auto}
 html body .vb-mini{min-width:44px;min-height:44px}
 html body #ftKaart{overflow:hidden}
 html body #ftKaart h2{margin-top:8px}
 html body #ftKaart .hint{font-size:12px}
 html body #ftEigenHint{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body #ftEigenLijst{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
 html body .ft-eigen-rij{margin:6px 0}
 html body #ftEigenKnop{min-height:50px}
 html body #ftSlotKnop{min-height:48px;width:100%}

 /* Chat + QR/deel als overlay over het hele scherm */
 .es-overlay{position:fixed;left:0;right:0;top:var(--app-top,0px);height:100dvh;height:100svh;height:var(--app-hoogte,100svh);z-index:70;display:none;
  flex-direction:column;gap:8px;background:#100a04f5;backdrop-filter:blur(8px);
  padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(10px + env(safe-area-inset-bottom,0px))}
 .es-overlay.es-open{display:flex}
 .es-overlay-kop{display:flex;align-items:center;gap:10px;flex:none}
 .es-overlay-kop h2{font-size:19px;margin:0;flex:1}
 .es-overlay-kop button{width:auto;min-height:48px;padding:8px 14px}
 html body #esChat .card{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #esChat .card>h2{display:none}
 html body #chatlog{flex:1 1 auto;min-height:0;height:auto;overflow-y:auto;
  overscroll-behavior:contain}
 html body #chatform{flex:none;margin-top:8px;scroll-margin-bottom:0}
 html body #chatform button{min-height:52px}
 html body #esInvite .vb-invite{flex:1 1 auto;min-height:0;overflow-y:auto;margin:0;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
 html body #esInvite .vb-invite canvas{max-width:min(62vw,240px);max-height:38dvh;width:auto}
 html body #esInvite .vb-row{width:100%}
 html body #esChatKnop{position:relative}
 html body #esChatBadge{position:absolute;top:-7px;right:-4px;min-width:24px;height:24px;
  padding:0 6px;border-radius:999px;background:#e63946;color:#fff;font-size:13px;
  font-weight:900;display:none;place-items:center;box-shadow:0 0 0 3px #10121b}
 html body #esChatBadge.es-zichtbaar{display:grid}

 /* ================= Spellenbibliotheek ================= */
 html body #panel-games .card{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #panel-games .card>.eyebrow{display:none}
 html body #panel-games .card>h2{font-size:18px;margin:0}
 html body #panel-games .card>.hint{font-size:12px;margin:2px 0 0;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 html body .ux-cat{display:none}
 html body #esSpelRaster{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:grid;grid-template-columns:repeat(3,1fr);
  gap:7px;align-content:stretch;padding:8px 3px 3px}
 html body .game-tile{flex-direction:column;align-items:flex-start;gap:2px;margin:0;
  padding:7px;min-height:0;border-radius:15px;overflow:hidden}
 html body .game-tile.es-verborgen{display:none!important}
 html body .game-art{width:30px;height:30px;min-width:30px;font-size:18px;border-radius:10px}
 html body .game-tile h3{font-size:13px;line-height:1.15;margin:2px 0 0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body .game-tile p{font-size:11px;line-height:1.25;flex:0 1 auto;min-height:0;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 html body .game-tile .eyebrow{display:none}
 /* Hele tegel is de startknop (host); losse Start-knop blijft in de DOM
    voor de bestaande logica maar neemt geen schermruimte meer in. */
 html body .game-tile button{display:none}
 html body #gameNotice{flex:none}
 html body #gameNotice:empty{display:none}
 html body #roomCodeFooter{display:none!important}

 /* ================= Partyleader + Uiterlijk ================= */
 html body #panel-admin .card,html body #panel-look .card{flex:1 1 auto;min-height:0;
  display:flex;flex-direction:column;overflow:hidden}
 html body .ux-terug{display:none}
 html body #panel-admin .card>h2,html body #panel-look .card>h2{font-size:18px;margin:0}
 html body #panel-admin .card>.hint,html body #panel-look .card>.hint,
 html body #panel-admin .card>.eyebrow,html body #panel-look .card>.eyebrow,
 html body #panel-look .card>p.note{display:none}
 html body .es-pane>.setting-section{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;overflow:hidden}
 html body .setting-section{border-top:0;padding:8px 0 2px;margin:0}
 html body .setting-section h3{font-size:16px;margin:0 0 2px}
 html body .setting-section .note{font-size:12px;margin:2px 0}
 html body .setting-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 html body #adminnote{flex:none;min-height:18px}
 html body #teamAssign{min-height:0;display:flex;flex-direction:column}
 html body #teamAssign.hidden{display:none!important}
 html body #teamGrid{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;
  grid-template-columns:1fr 1fr;gap:6px}
 html body .team-box{padding:7px}
 html body .ux-preview{flex:none;padding:8px 12px;gap:10px;border-radius:16px}
 html body .ux-preview .portrait{width:46px;height:46px}
 html body #uxAvatars{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
 html body .ux-chips{gap:7px;margin:6px 0;padding:8px 6px 4px}
 html body button.ux-chip{min-height:50px;flex:1 1 42%;min-width:0;font-size:14px;padding:7px 6px}
 html body .ux-swatches{gap:8px;margin:5px 0;padding:8px 6px 4px}
 html body button.ux-swatch{width:48px;height:48px;min-width:48px;min-height:48px}
 html body #panel-look .es-pane .setting-section{flex:1 1 auto;min-height:0;
  display:flex;flex-direction:column;overflow:hidden}
 html body #uxHostSecties{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body #uxHostSecties .setting-section{overflow-y:auto;overscroll-behavior:contain}

 /* ================= Spelschermen ================= */
 html body[data-ingame] #gameContent{flex:1 1 auto;min-height:0;display:flex;
  flex-direction:column;gap:6px;overflow:hidden!important;padding:0}
 html body[data-ingame] #gameContent>*{flex:none;min-height:0}
 html body[data-ingame] #xBox,html body[data-ingame] #zBox{flex:1 1 auto;min-height:0;
  display:flex;flex-direction:column;gap:6px;overflow:hidden}
 html body[data-ingame] #xBox>*,html body[data-ingame] #zBox>*{flex:none;min-height:0}
 html body[data-ingame] .game-stage{padding:10px;margin:0!important;border-radius:16px;
  min-height:0;overflow:hidden}
 html body[data-ingame] #gameContent>p.eyebrow{display:none}
 html body[data-ingame] .game-stage:has(.question-card)>.hint{display:none}
 html body[data-ingame] h2{margin:3px 0!important}
 html body .es-groot-prompt{font-size:clamp(34px,11vw,48px)!important;margin:4px 0!important;
  line-height:1.15;text-align:center}
 html body[data-ingame] #gameContent>.game-stage:last-of-type{flex:0 1 auto;
  display:flex;flex-direction:column;overflow:hidden;min-height:0}
 html body[data-ingame] h2{font-size:clamp(18px,5.6vw,25px);margin:3px 0;line-height:1.2}
 html body[data-ingame] .live-score{margin:0 auto;padding:4px 13px;font-size:13px}
 html body[data-ingame] .live-score strong{font-size:19px}
 html body[data-ingame] .big-number{font-size:clamp(30px,9vw,42px);margin:0;line-height:1.1}
 html body[data-ingame] .hint,html body[data-ingame] .note{margin:2px 0;font-size:13px;line-height:1.35}
 html body[data-ingame] .eyebrow{font-size:11px;margin:1px 0}
 html body[data-ingame] .question-card{padding:11px;margin-top:8px}
 html body[data-ingame] .versus{flex:1 1 auto;min-height:0;margin:6px 0;gap:8px;
  padding:8px 6px 4px;align-items:stretch}
 html body[data-ingame] .versus .choice{height:100%;font-size:16px}
 html body[data-ingame] .versus .eyebrow{align-self:center}
 html body[data-ingame] button.choice,html body[data-ingame] button.geo-choice{
  min-height:56px!important;font-size:16px!important;padding:9px 7px}
 html body[data-ingame] .geo-choices{margin:2px 0;gap:7px;padding:8px 6px 4px}
 html body[data-ingame] .geo-choices:has(>button:nth-child(5)){
  grid-template-columns:repeat(3,1fr)}
 html body[data-ingame] .geo-choices:has(>button:nth-child(5)) button.geo-choice{
  min-height:52px!important;font-size:14px!important;padding:7px 4px}
 html body[data-ingame] .actions{display:flex;gap:8px;margin:auto 0 0!important}
 html body[data-ingame] .actions button{flex:1;min-height:52px;padding:9px 6px}
 html body[data-ingame] .chatrow{margin-top:4px}
 html body[data-ingame] .chatrow button{min-height:52px}
 html body[data-ingame] #xClock,html body[data-ingame] #zClock,
 html body[data-ingame] #gameClock,html body[data-ingame] #geoClock,
 html body[data-ingame] #estimateClock,html body[data-ingame] #drawClock,
 html body[data-ingame] #panoClock{font-size:19px!important;margin:2px 0!important;min-height:24px}
 html body[data-ingame] .vb-strip{margin:0;padding:7px 11px;font-size:13px;line-height:1.35}
 html body[data-ingame] .vb-bar{margin:5px 0}
 html body[data-ingame] .vb-host{margin:6px 0 0;gap:7px}
 html body[data-ingame] .vb-host button{min-height:48px;min-width:0}
 html body[data-ingame] #vbStrip{display:flex;flex-direction:column;gap:5px}
 html body[data-ingame] #ftEigenBadge{flex:none}
 /* Uitslaglijsten: alleen deze lijsten scrollen intern */
 html body[data-ingame] #gameContent .players{display:grid;grid-template-columns:1fr 1fr;
  gap:6px;align-content:start;overflow-y:auto!important;overscroll-behavior:contain;
  flex:1 1 auto;min-height:0;max-height:none!important;margin:4px 0;padding:2px}
 html body[data-ingame] #gameContent .game-stage .players{flex:1 1 auto}
 html body[data-ingame] #drawCanvas{flex:1 1 auto;min-height:120px;height:auto!important;
  width:100%;margin:0!important}
 html body[data-ingame] #panoView{flex:1.15 1 0;min-height:96px;height:auto!important}
 html body[data-ingame] #panoMap{flex:1 1 0;min-height:96px;height:auto!important}
 html body[data-ingame] #panoResults:empty{display:none}
 html body[data-ingame] #panoCredit{flex:none;font-size:11px;margin:0}
 html body[data-ingame] #xGo,html body[data-ingame] #xWait{flex:1 1 auto!important;
  min-height:150px!important}
 html body[data-ingame] input[type="range"]{min-height:48px;padding:0}
 html body[data-ingame] .setting-row label{display:none}
 html body[data-ingame] #drawColor{padding:4px}
 /* Podium */
 html body[data-ingame] .confetti{display:none}
 html body[data-ingame] #gameContent>.game-stage>p.hint{display:none}
 html body[data-ingame] .podium{margin:8px auto 0;gap:6px;width:100%}
 html body[data-ingame] .podium .portrait{width:42px;height:42px}
 html body[data-ingame] .podium-name{font-size:13px;margin:3px 0 0;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 html body[data-ingame] .podium-points{font-size:12px}
 html body[data-ingame] .podium-col:nth-child(1) .podium-step{height:42px}
 html body[data-ingame] .podium-col:nth-child(2) .podium-step{height:62px}
 html body[data-ingame] .podium-col:nth-child(3) .podium-step{height:32px}
 html body[data-ingame] .podium-step{font-size:19px}
 html body .sel-ranglijst{margin:0;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
 html body .sel-ranglijst h3{font-size:15px;margin:0 0 6px}
 html body .sel-rang-lijst{flex:1 1 auto;min-height:0;max-height:none;overflow-y:auto;
  overscroll-behavior:contain;gap:6px}
 html body .sel-rang-rij{min-height:46px}
 html body #meerVote{margin:0}
 html body .meer-grid{grid-template-columns:repeat(3,1fr);gap:7px;padding:8px 6px 4px}
 html body .meer-grid button{min-height:46px;font-size:13px;padding:6px 4px}
 html body #voteStart{width:100%;min-height:50px;margin-top:7px}
 html body #esPodiumCta{flex:none;display:none;gap:8px;margin-top:auto}
 html body #esPodiumCta:has(>button:not(.hidden)){display:flex}
 html body #esPodiumCta:empty{display:none}
 html body #esPodiumCta button{flex:1;min-height:54px;margin:0!important}
 html body #avondPodium{flex:none}
 html body #avondPodium .players{max-height:24dvh}
 html body #allesBadges{flex:none}
 html body #allesBadges .players{max-height:18dvh}
 .es-pod-pane{flex:1 1 auto;min-height:0;display:none;flex-direction:column;gap:6px;overflow:hidden}
 .es-pod-pane.es-aan{display:flex}
 .es-pod-pane.es-scroll{overflow-y:auto;overscroll-behavior:contain}

 /* --- Ronde 2: gemeten op 360x740, alles krimpt mee --- */
 html body .avatar-grid{grid-template-columns:repeat(5,minmax(0,1fr))}
 html body button.avatar-choice{min-height:56px;min-width:0}
 html body .avatar-choice .portrait{width:32px;height:32px}
 html body .avatar-choice span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 html body #codeBar{padding:2px 6px;min-height:48px}
 html body #cbCode,html body #cbSnd,html body #vbTril{min-height:44px}
 html body #lobby>.card.hero{padding:7px 10px}
 html body #lobby>.card.hero .topbar{display:none}
 html body #leave{margin-left:0}
 html body #lobby .status{font-size:11px;margin:1px 0 0}
 html body #avondKaart .eyebrow{display:none}
 html body #avondKaart h2{margin:0 0 4px}
 html body #avondKaart .hint{-webkit-line-clamp:1;margin:1px 0 5px}
 html body #uxKiesSpel{min-height:50px!important}
 html body .es-segment button{height:48px}
 html body #reactBar{padding:3px}
 html body .tabs{padding:3px}
 html body button.tab{min-height:50px}
 html body #setup #joinBox input{min-height:48px;font-size:24px}
 html body .ux-preview{padding:6px 10px}
 html body .ux-preview .portrait{width:40px;height:40px}
 html body #panel-look .es-pane .setting-section>h3,
 html body #panel-look .es-pane .setting-section>label,
 html body #panel-look .es-pane .setting-section>.note{display:none}
 html body button.ux-swatch{width:46px;height:46px;min-width:46px;min-height:46px}
 /* Eigen vragen compact */
 html body #ftKaart>.eyebrow,html body #ftEigenHint{display:none}
 html body #ftKaart h2{margin:6px 0 2px;font-size:15px}
 html body .ft-slotrij{display:flex;align-items:center;gap:8px}
 html body #ftSlotStatus{flex:1;margin:0}
 html body #ftSlotKnop{width:auto;flex:none}
 html body #ftEigenMelding:empty{display:none}
 html body .ft-eigen-rij{margin:4px 0}
 /* Spel: alles mag krimpen, alleen lijsten scrollen */
 html body[data-ingame] #gameContent>*,html body[data-ingame] #xBox>*,
 html body[data-ingame] #zBox>*{flex:0 1 auto}
 html body .es-spelkop{display:flex;align-items:center;gap:8px;flex:none}
 html body .es-spelkop .eyebrow{flex:1;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 html body .es-spelkop .live-score{margin:0;flex:none}
 html body[data-ingame] .hint{display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden}
 html body[data-ingame] button.choice,html body[data-ingame] button.geo-choice{
  min-height:50px!important}
 html body[data-ingame] .geo-choices:has(>button:nth-child(5)) button.geo-choice{
  min-height:46px!important;font-size:13px!important}
 html body[data-ingame] #gameContent .players{min-height:88px}
 html body[data-ingame] #drawCanvas{flex:1 1 0;min-height:104px}
 html body[data-ingame] .vb-host button{min-height:44px}
 html body[data-ingame] .actions button{min-height:50px}
 html body[data-ingame] #drawColor,html body[data-ingame] #drawWidth{min-height:44px}
 html body[data-es-onthuld="1"] button.choice,
 html body[data-es-onthuld="1"] button.geo-choice{min-height:44px!important;font-size:14px!important}
 html body[data-es-onthuld="1"] #gameContent h2{font-size:clamp(17px,5vw,22px)}
 html body #gameContent:has(#panoResults:not(:empty)) #panoView,
 html body #gameContent:has(#panoResults:not(:empty)) #panoMap{min-height:58px}
 html body #panoCredit{display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden}
 /* Podium-pane vult echt de resterende hoogte */
 html body[data-ingame] #gameContent>.es-pod-pane{flex:1 1 auto;min-height:0}
 html body[data-ingame] #gameContent>.es-segment,
 html body[data-ingame] #gameContent>#esPodiumCta{flex:none}
 html body[data-ingame] .podium svg{width:40px;height:40px}
 html body[data-ingame] #gameContent>.game-stage h2{font-size:23px}

 /* --- Ronde 3: onthullingen en podium echt passend --- */
 html body .es-pane,html body .es-pod-pane{flex:1 1 0}
 html body[data-ingame] #gameContent>.es-pod-pane{flex:1 1 0}
 html body[data-ingame] #gameContent .players{grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  flex:1 1 0}
 html body[data-ingame] .player-meta{overflow:hidden;text-overflow:ellipsis;min-width:0}
 html body #players,html body #scores,html body #lbList{
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);flex:1 1 0}
 html body.es-host #players{grid-template-columns:minmax(0,1fr)}
 html body #avatarGrid,html body #uxAvatars,html body #esSpelRaster{flex:1 1 0}
 html body[data-ingame] #vbStrip{flex-direction:row;flex-wrap:wrap;align-items:center}
 html body[data-ingame] #vbStrip .vb-strip{flex:1 1 auto;min-width:0}
 html body[data-ingame] #vbStrip .vb-bar{flex:1 1 100%;margin:2px 0}
 html body[data-ingame] #vbStrip .vb-host{margin:0;flex:none}
 html body[data-ingame] #vbStrip .vb-host button{padding:6px 10px;font-size:14px}
 html body[data-es-onthuld="1"] .game-stage>p.hint{display:none}
 html body[data-es-onthuld="1"] .game-stage>p{display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden;margin:2px 0}
 html body[data-es-onthuld="1"] .versus{flex:none}
 html body[data-ingame] #drawCanvas{min-height:84px}
 html body[data-es-onthuld="1"] #drawCanvas{min-height:64px}
 html body .es-tekenrij{display:flex;gap:6px;flex:none}
 html body .es-tekenrij>*{flex:1;min-width:0}
 html body .es-tekenrij button{min-height:46px;padding:6px 4px;font-size:14px}
 html body[data-ingame] .game-stage .big-number{font-size:clamp(28px,8vw,38px)}

 /* Selectie zette #gameContent>* op flex:0 0 auto!important; dat moet
    hier echt wijken, anders krimpt er niets in het spelscherm. */
 html body[data-ingame] #gameContent>*,html body[data-ingame] #xBox>*,
 html body[data-ingame] #zBox>*{flex:0 1 auto!important;min-height:0!important}
 html body[data-ingame] #gameContent>.es-pod-pane{flex:1 1 0!important}
 html body[data-ingame] #gameContent .players{flex:1 1 0!important}
 html body[data-ingame] #drawCanvas{flex:1 1 0!important}
 html body[data-ingame] #panoView{flex:1.15 1 0!important}
 html body[data-ingame] #panoMap{flex:1 1 0!important}
 html body[data-ingame] .versus{flex:1 1 0!important}
 html body[data-es-onthuld="1"] .versus{flex:0 1 auto!important}
 html body[data-ingame] #xGo,html body[data-ingame] #xWait{flex:1 1 0!important}
 html body[data-ingame] #gameContent>.game-stage>p{display:none}
 html body[data-ingame] #gameContent>.game-stage h2{font-size:23px!important;margin:2px 0!important}
 html body[data-ingame] .podium-col:nth-child(2) .podium-step{height:54px}
 html body[data-ingame] .podium-col:nth-child(1) .podium-step{height:38px}
 html body[data-ingame] .podium-col:nth-child(3) .podium-step{height:28px}
 html body .es-tekenrij button{font-size:13px;white-space:nowrap;overflow:hidden}

 html body .sel-ranglijst{flex:1 1 0;min-height:0}
 html body .sel-rang-lijst{flex:1 1 0;min-height:0}
 html body #allesBadges .players{max-height:74px}
 html body[data-ingame] #gameContent>.game-stage{padding:8px 10px}
 html body[data-ingame] #gameContent>.game-stage>.eyebrow{display:none}
 html body[data-ingame] .podium{margin-top:4px}
 html body[data-ingame] .podium .portrait{width:38px;height:38px}

 html body #allesBadges .players{max-height:52px}
 html body #avondPodium .eyebrow,html body #avondPodium .hint{display:none}
 html body #avondPodium h3{font-size:15px;margin:2px 0}
 html body #avondPodium .players{max-height:104px;min-height:0}
 html body[data-ingame] #gameContent .game-stage .players{min-height:44px}
 html body[data-ingame] #gameContent p:empty{display:none}

 html body #panel-look .card>h2{display:none}
 html body .ux-preview{padding:4px 10px}
 html body #panel-home .es-pane .card:first-child{flex:1.5 1 0}
 html body #panel-home .es-pane .card:last-child{flex:1 1 0}
 html body #allesBadges .eyebrow{display:none}
 html body #allesBadges .players{max-height:46px;margin-top:4px}
 html body[data-es-onthuld="1"] .game-stage:last-of-type .big-number{display:none}
 html body[data-es-onthuld="1"] .game-stage p{margin:1px 0}
 html body[data-ingame] .game-stage a{font-size:12px}
 /* Visuele ronde: tekst echt zichtbaar binnen tegels en rijen */
 html body .game-tile{flex-direction:row;align-items:center;gap:6px;padding:6px;
  min-height:0!important}
 html body .game-tile>div{min-width:0;flex:1 1 auto}
 html body .game-art{width:32px;height:32px;min-width:32px;font-size:19px;overflow:hidden;flex:none}
 html body .game-tile h3{font-size:11.5px;line-height:1.12;margin:0;max-width:100%;
  hyphens:auto;overflow-wrap:break-word;-webkit-line-clamp:3}
 html body .game-tile p{display:none}
 @media (min-height:800px){
  html body .game-tile p{display:-webkit-box;font-size:10px;line-height:1.2;
   -webkit-line-clamp:2;margin-top:2px}
 }
 html body button.avatar-choice{min-height:64px}
 html body button.avatar-choice span{display:block;width:100%;font-size:9px!important;
  line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  letter-spacing:-.2px;min-height:10px}
 html body #cbCode,html body #cbSnd,html body #vbTril{
  background:transparent!important;box-shadow:none!important;border:0!important;
  color:#ffe6c7!important}
 html body #cbCode{letter-spacing:1px}
 html body #cbNum{margin:0 5px}
 html body #zBox .wie-anderen{min-height:96px!important}
 html body #zBox .wie-hint{-webkit-line-clamp:1!important}
 html body .vb-mini{background:transparent!important;box-shadow:none!important;
  border:0!important;width:44px;height:44px;padding:0;flex:none}
 html body #players .player:has(.vb-mini) .player-meta{display:none}
 html body #players .player-name{flex:1 1 auto}
 html body button.tab{font-size:12px;padding:6px 1px;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
 @media (prefers-reduced-motion:reduce){.es-overlay{backdrop-filter:none}}

 /* --- Ronde 4: echte telefoon met browserbalken (Frank 28-12) ---
    CTA's waren afgesneden door de onderste browserbalk. Naast svh
    hierboven: startscherm compacter, raster vult de hoogte in
    plaats van lege ruimte, en een veilige fallback: als het ooit
    tóch te hoog is, scrollt alleen het middengebied en blijven de
    CTA's sticky onderaan bereikbaar. Bereikbaarheid wint altijd. */
 html body .brand{padding:5px 12px}
 html body .brand-mark{width:32px;height:32px;font-size:14px}
 html body .brand h1{font-size:20px}
 html body #setup{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
 html body #setup::-webkit-scrollbar{display:none}
 html body #setup .es-karakterkaart{padding:10px 12px;min-height:min-content}
 html body #setup .es-karakterkaart label{margin:4px 0 3px}
 html body #setup #name{min-height:46px;padding:8px 12px}
 html body #avatarGrid{overflow-x:hidden;scrollbar-width:none}
 html body #avatarGrid::-webkit-scrollbar{display:none}
 html body .avatar-grid{grid-template-rows:repeat(4,minmax(0,1fr));align-content:stretch}
 html body button.avatar-choice{min-height:54px;height:100%}
 html body .avatar-choice .portrait{width:30px;height:30px}
 html body .sel-gekozen-tekst{padding:5px 10px;font-size:13px;margin-top:5px}
 html body #setup #joinBox{padding:7px 12px}
 html body #setup #joinBox input{min-height:46px;font-size:22px;padding:6px 10px}
 html body #selCtaBalk{position:sticky;bottom:0;padding:6px;z-index:5}
 html body #selCtaBalk button{min-height:52px}
 /* Spelkaarten: emoji-icoon rond en gecentreerd, niet samengedrukt */
 html body .game-art{aspect-ratio:1;display:grid;place-items:center;line-height:1;
  min-width:32px;max-width:32px}
 /* Geluid/tril-knoppen zichtbaar in plaats van vaag grijs */
 html body #cbSnd,html body #vbTril{background:#3a2a16!important;
  border:1px solid #8a6428!important;color:#ffd9a0!important;opacity:1!important;
  font-size:17px;border-radius:12px;padding:4px 8px}
 /* Kleine viewports (browserbalken eraf): alles nog compacter */
 @media (max-height:700px){
  html body main{gap:5px;padding-top:calc(5px + env(safe-area-inset-top,0px));
   padding-bottom:calc(5px + env(safe-area-inset-bottom,0px))}
  html body .brand{padding:4px 10px}
  html body .brand-mark{width:28px;height:28px;font-size:12px;border-radius:9px}
  html body .brand h1{font-size:18px;letter-spacing:2px}
  html body #setup .es-karakterkaart h2{font-size:15px}
  html body #setup .es-karakterkaart label{font-size:11px;margin:2px 0}
  html body #setup #name{min-height:44px}
  html body button.avatar-choice{min-height:48px;padding:3px 2px}
  html body .avatar-choice .portrait{width:25px;height:25px}
  html body .sel-gekozen-tekst{padding:4px 8px;font-size:12px}
  html body #setup #joinBox h2{font-size:13px}
  html body #setup #joinBox input{min-height:44px;font-size:20px}
  html body #selCtaBalk button{min-height:50px;font-size:14px}
  html body button.tab{min-height:46px}
  html body #reactBar button{min-height:44px!important}
  html body .es-segment button{height:44px;min-height:44px}
  html body #uxKiesSpel{min-height:46px!important;font-size:16px}
 }
 @media (max-height:600px){
  html body .brand{display:none}
  html body #setup .es-karakterkaart label{display:none}
  html body button.avatar-choice{min-height:44px}
  html body .avatar-choice .portrait{width:22px;height:22px}
  html body .sel-gekozen-tekst{display:none}
 }

 /* --- Ronde 5: Opera Android (Frank 28-12) ---
    Opera rekent svh/dvh inclusief eigen onderste navigatiebalk,
    dus viewport-eenheden gokken werkt niet. De JS hieronder meet
    de echte zichtbare hoogte (visualViewport) in --app-hoogte en
    de shell is fixed op die maat. CTA-balk is fixed onderaan
    binnen die gemeten hoogte: fysiek nooit onder de vouw. */
 html body #setup{padding-bottom:76px}
 html body #selCtaBalk{position:fixed;left:10px;right:10px;max-width:620px;
  margin:0 auto;bottom:calc(6px + env(safe-area-inset-bottom,0px));z-index:60;
  background:#17100add;backdrop-filter:blur(6px);border-radius:18px;
  box-shadow:0 -6px 24px #000a}
 html body[data-inroom] #selCtaBalk{display:none}
 html body #avatarGrid{min-height:0}
 html body .avatar-grid{height:100%}
 @media (max-height:640px){
  html body #setup{padding-bottom:70px}
  html body #selCtaBalk button{min-height:48px}
  html body .brand{padding:3px 10px}
  html body button.avatar-choice{min-height:44px}
  html body .avatar-choice .portrait{width:23px;height:23px}
 }
 `;
 document.head.appendChild(st);

 // Bestaande bug: Wereldraadsel-onthulling riep geoContinent() aan,
 // maar die functie bestaat alleen server-side -> scherm crashte.
 if(typeof geoContinent!=="function"){
  const CONTINENT={Frankrijk:"Europa",Italië:"Europa",Spanje:"Europa",
   Duitsland:"Europa",Engeland:"Europa","Verenigd Koninkrijk":"Europa",
   Nederland:"Europa",België:"Europa",Griekenland:"Europa",Portugal:"Europa",
   Oostenrijk:"Europa",Zwitserland:"Europa",Noorwegen:"Europa",Zweden:"Europa",
   Denemarken:"Europa",Finland:"Europa",Ierland:"Europa",Polen:"Europa",
   Tsjechië:"Europa",Hongarije:"Europa",Kroatië:"Europa",IJsland:"Europa",
   "Verenigde Staten":"Noord-Amerika",Canada:"Noord-Amerika",Mexico:"Noord-Amerika",
   Brazilië:"Zuid-Amerika",Argentinië:"Zuid-Amerika",Peru:"Zuid-Amerika",
   Chili:"Zuid-Amerika",Japan:"Azië",China:"Azië",India:"Azië",
   Thailand:"Azië",Vietnam:"Azië",Indonesië:"Azië",Turkije:"Azië",
   Egypte:"Afrika","Zuid-Afrika":"Afrika",Marokko:"Afrika",Kenia:"Afrika",
   Australië:"Oceanië","Nieuw-Zeeland":"Oceanië"};
  window.geoContinent=land=>CONTINENT[land]||"de wereld";
 }
 const qsa=(sel,root)=>{try{return [...(root||document).querySelectorAll(sel)]}catch(e){return[]}};
 const el=(tag,cls,tekst)=>{const n=document.createElement(tag);if(cls)n.className=cls;
  if(tekst!=null)n.textContent=tekst;return n};

 // Segmentbalk: knoppen wisselen panes, aria-pressed mee
 function segmentBalk(items,opWissel){
  const balk=el("div","es-segment");
  balk.setAttribute?.("role","tablist");
  items.forEach(([id,label],i)=>{
   const b=el("button",i===0?"es-aan":"",label);
   b.type="button";b.dataset.esSeg=id;
   b.setAttribute?.("aria-pressed",i===0?"true":"false");
   b.onclick=()=>{
    qsa("button",balk).forEach(x=>{
     const aan=x===b;
     x.classList.toggle("es-aan",aan);
     x.setAttribute?.("aria-pressed",aan?"true":"false");
    });
    opWissel(id);
   };
   balk.appendChild(b);
  });
  return balk;
 }
 function toonPane(panes,id){
  Object.entries(panes).forEach(([k,p])=>p?.classList?.toggle("es-aan",k===id));
 }

 // ---------- Startscherm: karakterkaart herkenbaar maken ----------
 try{
  const grid=$("avatarGrid");
  grid?.closest?.(".card")?.classList?.add("es-karakterkaart");
 }catch(e){}

 // ---------- Chat als overlay + knop in de reactiebalk ----------
 let ongelezen=0;
 const chatOverlay=el("div","es-overlay");chatOverlay.id="esChat";
 const chatKop=el("div","es-overlay-kop");
 chatKop.appendChild(el("h2","","💬 Groepschat"));
 const chatSluit=el("button","secondary","Sluiten ✕");chatSluit.type="button";
 chatSluit.onclick=()=>chatOverlay.classList.remove("es-open");
 chatKop.appendChild(chatSluit);
 chatOverlay.appendChild(chatKop);
 document.body.appendChild(chatOverlay);
 try{
  const chatKaart=$("chatlog")?.closest?.(".card");
  if(chatKaart)chatOverlay.appendChild(chatKaart);
 }catch(e){}
 const chatKnop=el("button","","💬");chatKnop.type="button";chatKnop.id="esChatKnop";
 chatKnop.setAttribute?.("aria-label","Groepschat openen");
 const badge=el("span","","");badge.id="esChatBadge";chatKnop.appendChild(badge);
 chatKnop.onclick=()=>{
  ongelezen=0;badge.classList.remove("es-zichtbaar");
  chatOverlay.classList.add("es-open");
  const log=$("chatlog");if(log)log.scrollTop=log.scrollHeight;
 };
 $("reactBar")?.appendChild(chatKnop);
 const basisAdd=addMessage;
 addMessage=function(m){
  basisAdd(m);
  if(!chatOverlay.classList.contains("es-open")&&m?.name!=="Feesthal"){
   ongelezen++;badge.textContent=String(Math.min(ongelezen,99));
   badge.classList.add("es-zichtbaar");
  }
 };

 // ---------- QR/deel als overlay, compacte uitnodigingsrij ----------
 const inviteOverlay=el("div","es-overlay");inviteOverlay.id="esInvite";
 const inviteKop=el("div","es-overlay-kop");
 inviteKop.appendChild(el("h2","","📱 Vrienden uitnodigen"));
 const inviteSluit=el("button","secondary","Sluiten ✕");inviteSluit.type="button";
 inviteSluit.onclick=()=>inviteOverlay.classList.remove("es-open");
 inviteKop.appendChild(inviteSluit);
 inviteOverlay.appendChild(inviteKop);
 document.body.appendChild(inviteOverlay);
 const deelKnop=el("button","secondary","📱 Deel / QR");deelKnop.type="button";
 deelKnop.id="esDeelKnop";
 deelKnop.onclick=()=>inviteOverlay.classList.add("es-open");
 try{$("copy")?.before?.(deelKnop)}catch(e){}
 try{const inv=$("roomInvite"),leave=$("leave");
  if(inv&&leave)inv.appendChild(leave);}catch(e){}
 function verplaatsInvite(){
  const inv=$("vbInvite");
  if(inv&&inv.parentElement!==inviteOverlay)inviteOverlay.appendChild(inv);
 }

 // ---------- Lobby-home: segmenten Spelers / Stand / Eigen vragen ----------
 try{
  const home=$("panel-home");
  const spelersKaart=$("players")?.closest?.(".card");
  const standKaart=$("scores")?.closest?.(".card");
  const lbKaart=$("lbList")?.closest?.(".card");
  const ftKaart=$("ftKaart");
  const avond=$("avondKaart"),kies=$("uxKiesSpel");
  if(home&&spelersKaart&&standKaart){
   const panes={};
   const maakPane=(id,kaarten)=>{
    const p=el("div","es-pane"+(id==="spelers"?" es-aan":""));
    kaarten.forEach(k=>{if(k)p.appendChild(k)});
    panes[id]=p;return p;
   };
   const balk=segmentBalk(
    [["spelers","👥 Spelers"],["stand","🏆 Stand"],["eigen","🔐 Kamer"]],
    id=>toonPane(panes,id));
   // Vaste volgorde: avond, spelknop, segmenten, pane
   [avond,kies,balk,
    maakPane("spelers",[spelersKaart]),
    maakPane("stand",[standKaart,lbKaart]),
    maakPane("eigen",[ftKaart]),
   ].forEach(n=>{if(n)home.appendChild(n)});
  }
 }catch(e){}

 // ---------- Spellenbibliotheek: raster + categoriechips ----------
 try{
  const kaart=document.querySelector("#panel-games .card");
  if(kaart){
   const CATS=[
    ["alles","Alles"],["bluf","🤥 Bluf"],["kennis","🧠 Kennis"],
    ["snelheid","⚡ Snelheid"],["creatief","🎨 Creatief"]];
   const SPEL_CAT={bluf:"bluf",waarschijnlijk:"bluf",zeg:"bluf",wie:"bluf",
    quiz:"kennis",spreuk:"kennis",higher:"kennis",estimate:"kennis",geo:"kennis",
    rekenen:"snelheid",stroop:"snelheid",reflex:"snelheid",emoji:"snelheid",
    draw:"creatief",pano:"creatief",golf:"creatief"};
   const raster=el("div","");raster.id="esSpelRaster";
   const tegels=qsa(".game-tile",kaart);
   tegels.forEach(t=>{
    const knop=t.querySelector?.("button[id]");
    let id=t.dataset?.game||"";
    if(!id&&knop)id=({startHigher:"higher",startGeo:"geo",startDraw:"draw",
     startEstimate:"estimate",startPano:"pano"})[knop.id]
     ||knop.id.replace(/^start_?/,"").toLowerCase();
    t.dataset.esCat=SPEL_CAT[id]||"kennis";
    raster.appendChild(t);
   });
   const zetRijen=()=>{
    const zichtbaar=tegels.filter(t=>!t.classList.contains("es-verborgen")).length;
    const rijen=Math.max(1,Math.ceil(zichtbaar/3));
    if(raster.style)raster.style.gridTemplateRows="repeat("+rijen+",minmax(0,1fr))";
   };
   zetRijen();
   const balk=segmentBalk(CATS,id=>{
    tegels.forEach(t=>t.classList.toggle("es-verborgen",
     id!=="alles"&&t.dataset.esCat!==id));
    zetRijen();
   });
   const hint=kaart.querySelector?.(".hint");
   if(hint)hint.textContent="Tik op een spel om te starten (partyleader) · 2–12 spelers";
   const notice=$("gameNotice");
   kaart.insertBefore?.(balk,notice||null);
   kaart.insertBefore?.(raster,notice||null);
  }
 }catch(e){}

 // ---------- Partyleader: accordeon in plaats van lange lijst ----------
 try{
  const kaart=document.querySelector("#panel-admin .card");
  if(kaart){
   const secties=qsa(".setting-section",kaart).filter(s=>s.id!=="uxHostBlok");
   const namen=secties.map(s=>{
    if(s.querySelector?.("#goal"))return["wedstrijd","🏆 Wedstrijd"];
    if(s.querySelector?.("#adminGame"))return["perspel","🎮 Per spel"];
    if(s.querySelector?.("#resetScores"))return["klassement","🧹 Klassement"];
    if(s.querySelector?.("#vbRustig"))return["rustig","🐢 Rustig"];
    return["sec"+Math.random().toString(36).slice(2,7),
     (s.querySelector?.("h3")?.textContent||"Instellingen").trim()];
   });
   const panes={};
   secties.forEach((s,i)=>{
    const p=el("div","es-pane"+(i===0?" es-aan":""));
    p.appendChild(s);panes[namen[i][0]]=p;
   });
   const balk=segmentBalk(namen,id=>toonPane(panes,id));
   const kop=kaart.querySelector?.("h2");
   if(kop)kop.after?.(balk);else kaart.prepend?.(balk);
   Object.values(panes).forEach(p=>kaart.appendChild(p));
   const note=$("adminnote");if(note)kaart.appendChild(note);
   // Oude snelknoppen-nav (scrollde naar secties) is nu overbodig
   qsa(".ux-chips",kaart).forEach(n=>{if(n.querySelector?.("[data-nav]"))n.remove?.()});
  }
 }catch(e){}

 // ---------- Uiterlijk: segmenten Karakter / Thema / Geluid / Host ----------
 try{
  const kaart=document.querySelector("#panel-look .card");
  if(kaart){
   const secties=qsa(":scope > .setting-section",kaart);
   const labels=[["karakter","🙋 Karakter"],["thema","🌈 Thema"],
    ["geluid","🔊 Geluid"],["host","👑 Iedereen"]];
   const panes={};
   secties.forEach((s,i)=>{
    const id=(labels[i]||["sec"+i,""])[0];
    const p=el("div","es-pane"+(i===0?" es-aan":""));
    p.appendChild(s);panes[id]=p;
   });
   const balk=segmentBalk(labels.slice(0,secties.length),id=>toonPane(panes,id));
   const preview=$("uxPreview");
   if(preview)preview.after?.(balk);
   Object.values(panes).forEach(p=>kaart.appendChild(p));
   // Host-secties (punten/valuta/moeilijkheid) als subsegmenten
   const hostSecties=qsa("#uxHostSecties > .setting-section");
   if(hostSecties.length>1){
    const subPanes={};
    const subLabels=hostSecties.map((s,i)=>{
     const id="host"+i;
     const p=el("div","es-pane"+(i===0?" es-aan":""));
     p.appendChild(s);subPanes[id]=p;
     const kop=(s.querySelector?.("h3")?.textContent||"").replace(/^[^A-Za-zÀ-ÿ]+/,"").trim();
     return[id,kop.split(" ")[0]||("Deel "+(i+1))];
    });
    const subBalk=segmentBalk(subLabels,id=>toonPane(subPanes,id));
    const hostDoos=$("uxHostSecties");
    hostDoos?.prepend?.(subBalk);
    Object.values(subPanes).forEach(p=>hostDoos?.appendChild(p));
   }
  }
 }catch(e){}

 // ---------- Podium: segmenten Ranglijst/Stemmen + CTA onderaan ----------
 function podiumInrichten(){
  const box=$("gameContent");
  if(!box||box.querySelector?.("#esPodiumSegment"))return;
  const rang=$("selRanglijst"),stem=$("meerVote"),
        avond=$("avondPodium"),badges=avond?null:$("allesBadges");
  if(avond)$("allesBadges")?.remove?.();
  if(!rang&&!stem)return;
  const cta=el("div","");cta.id="esPodiumCta";
  ["continueGame","avondNext","avondStop2","avondKlaar"].forEach(id=>{
   const b=$(id);if(b)cta.appendChild(b);
  });
  const panes={};
  const rangPane=el("div","es-pod-pane es-aan");
  [avond,rang,badges].forEach(n=>{if(n)rangPane.appendChild(n)});
  panes.rang=rangPane;
  let balk=null;
  if(stem){
   const stemPane=el("div","es-pod-pane es-scroll");
   stemPane.appendChild(stem);panes.stem=stemPane;
   balk=segmentBalk([["rang","🏆 Ranglijst"],["stem","🗳️ Stemmen"]],
    id=>toonPane(panes,id));
   balk.id="esPodiumSegment";
  }else{
   rangPane.id="esPodiumSegment";
  }
  if(balk)box.appendChild(balk);
  box.appendChild(rangPane);
  if(panes.stem)box.appendChild(panes.stem);
  box.appendChild(cta);
 }

 // ---------- Bijwerken na elke render ----------
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   document.body.classList.toggle("es-host",!!me?.host);
   verplaatsInvite();
  }catch(e){}
 };
 function spelKop(){
  const box=$("xBox")||$("zBox")||$("gameContent");
  const live=box?.querySelector?.(":scope > .live-score");
  if(!live||live.parentElement?.classList?.contains("es-spelkop"))return;
  const kop=el("div","es-spelkop");
  live.before?.(kop);
  const eyebrow=kop.previousElementSibling;
  if(eyebrow?.classList?.contains("eyebrow"))kop.appendChild(eyebrow);
  kop.appendChild(live);
 }
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{
   document.body.dataset.esOnthuld=g?.revealed?"1":"";
   spelKop();
   if(g?.id==="geo"&&g.revealed){
    const box=$("gameContent");
    box?.querySelector?.(".game-stage")?.classList?.add("hidden");
    $("geoChoices")?.classList?.add("hidden");
    $("geoClock")?.classList?.add("hidden");
   }
   if(g?.id==="draw"&&g.revealed){
    const next=$("nextDraw"),acts=document.querySelector("#gameContent .actions");
    if(next&&acts)acts.appendChild(next);
   }
   if(g?.id==="pano"&&g.revealed)$("panoView")?.classList?.add("hidden");
   if(g?.id==="draw"&&!g.revealed){
    const kleur=$("drawColor")?.closest?.(".setting-row");
    const undo=$("drawUndo")?.closest?.(".actions");
    if(kleur&&undo&&!kleur.classList.contains("es-tekenrij")){
     kleur.classList.add("es-tekenrij");
     [...undo.children].forEach(b=>kleur.appendChild(b));
     undo.remove?.();
     const reveal=$("drawRevealHost");
     if(reveal)kleur.appendChild(reveal);
     const kort=(id,tekst)=>{const b=$(id);if(b)b.textContent=tekst};
     kort("drawUndo","↩ Terug");kort("drawClear","🧹 Wis bord");
     kort("drawRevealHost","⏭ Onthul");
    }
   }
   if(g?.id==="podium")podiumInrichten();
   qsa("#gameContent [style]").forEach(n=>{
    if(/font-size:\s*(5[0-9]|4[6-9])px/.test(n.getAttribute?.("style")||""))
     n.classList?.add("es-groot-prompt");
   });
   verplaatsInvite();
   // Pano/kaart en canvas opnieuw laten meten op de flex-hoogte
   if(typeof window!=="undefined"&&window.dispatchEvent&&typeof Event==="function")
    window.dispatchEvent(new Event("resize"));
  }catch(e){}
 };
 try{verplaatsInvite()}catch(e){}
}
const EENSCHERM_JS="("+eenschermClient.toString()+")();";
// ============================================================
// FEESTHAL plezier (alleen browserkant, laatste client-laag)
// De show-laag bovenop de één-scherm-shell:
// - presentator met grappige Nederlandse teksten op de momenten
//   dat het ertoe doet (ronde, onthulling, podium, avondstart)
// - confetti bij goed antwoord, podium en finale (respecteert
//   rustige weergave / reduced motion)
// - complimenten & plagen via de chat (💌), gericht aan tafel
// - tafelkaarten (🎲): trek een lach/proost/bluf/durf/Klazienaveen-
//   kaart, wijs automatisch iemand aan tafel aan en stuur hem naar
//   de groepschat — lach tussen de spellen door, zonder spel te starten
// - rad van de tafel (🎡): draai voor wie begint, welk spel er komt
//   of een taak voor de tafel (drankjes halen, bitterballen, proost)
//   — beslist eerlijk en met tromgeroffel wat de tafel niet kan kiezen
// - eretitels van de avond (🏅): kies iemand aan tafel, onthul met
//   fanfare een eretitel (held/lach/tafelheld) en stuur hem naar de
//   groepschat — kleine ceremonie tussen de spellen door
// De vier plezier-knoppen staan gelabeld in een balk onder de
// chatkop, zodat ze vindbaar zijn zonder de kop vol te proppen.
// - finale-drama: spotlight, tromgeroffel, fanfare, applaus en
//   een deel-knop voor het kampioensmoment
// - lobby-ticker met subtiele Klazienaveen-grapjes
// - score-pop en comeback-alert
// Alles past binnen het ene telefoonscherm: toasts en overlays
// zijn fixed en verlengen de pagina nooit.
// ============================================================

function plezierClient(){
 const st=document.createElement("style");
 st.id="plStijl";
 st.textContent=`
 #plPresentator{position:fixed;left:50%;top:calc(58px + env(safe-area-inset-top,0px));
  transform:translate(-50%,-14px);z-index:85;max-width:92vw;padding:10px 16px;
  border-radius:999px;background:#ffffff;color:#241407;font-size:15px;font-weight:850;
  text-align:center;box-shadow:0 12px 30px #000a;opacity:0;pointer-events:none;
  transition:opacity .22s ease,transform .22s ease}
 #plPresentator.pl-zichtbaar{opacity:1;transform:translate(-50%,0)}
 .pl-confetti{position:fixed;top:-24px;z-index:86;pointer-events:none;
  animation:plVal linear forwards}
 @keyframes plVal{to{transform:translateY(108dvh) rotate(720deg);opacity:.15}}
 body[data-effects="off"] .pl-confetti{display:none}
 #plSpotlight{position:fixed;inset:0;z-index:64;pointer-events:none;opacity:0;
  background:radial-gradient(ellipse 62% 46% at 50% 38%,transparent 0 46%,#000c 78%);
  transition:opacity .8s ease}
 #plSpotlight.pl-aan{opacity:1}
 .pl-score-pop{animation:plPop .45s ease}
 @keyframes plPop{35%{transform:scale(1.14)}}
 body[data-effects="off"] .pl-score-pop{animation:none}
 #plCompliment .pl-lijst{flex:1 1 auto;min-height:0;overflow-y:auto;
  display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}
 #plCompliment .pl-lijst button{min-height:54px;font-size:15px;text-align:left;
  padding:10px 14px}
 #plCompliment .pl-kop{color:#ffe6c7;font-size:14px;font-weight:800;margin:6px 0 0}
 #plTafelkaart .pl-chips{display:flex;flex-wrap:wrap;gap:8px;flex:none}
 #plTafelkaart .pl-chip{min-height:44px;width:auto;padding:8px 13px;
  border-radius:999px;font-size:15px;font-weight:800}
 #plTafelkaart .pl-chip.pl-gekozen{outline:3px solid #ffffff;outline-offset:2px;
  box-shadow:0 0 0 6px #ff7a00;font-weight:950}
 #plTafelkaart .pl-kaart{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:14px;text-align:center;
  background:linear-gradient(160deg,#fff7e8,#ffd9a0);color:#241407;
  border-radius:22px;padding:22px 18px;box-shadow:0 16px 38px #0009}
 #plTafelkaart .pl-kaart-soort{font-size:15px;font-weight:950;
  letter-spacing:.06em;text-transform:uppercase;color:#9a4a00}
 #plTafelkaart .pl-kaart-tekst{font-size:clamp(22px,6.4vw,30px);
  line-height:1.28;font-weight:900}
 #plTafelkaart .pl-kaart-wie{font-size:17px;font-weight:850;
  background:#241407;color:#ffe6c7;border-radius:999px;padding:8px 16px}
 #plTafelkaart .pl-kaart-knoppen{display:flex;gap:10px;flex:none}
 #plTafelkaart .pl-kaart-knoppen button{flex:1;min-height:56px;font-size:17px}
 .pl-kaart-pop{animation:plKaartPop .42s ease}
 @keyframes plKaartPop{0%{transform:scale(.92) rotate(-1.6deg)}
  55%{transform:scale(1.03) rotate(1deg)}}
 body[data-effects="off"] .pl-kaart-pop{animation:none}
 #plRad .pl-chips{display:flex;flex-wrap:wrap;gap:8px;flex:none}
 #plRad .pl-chip{min-height:44px;width:auto;padding:8px 13px;
  border-radius:999px;font-size:15px;font-weight:800}
 #plRad .pl-chip.pl-gekozen{outline:3px solid #ffffff;outline-offset:2px;
  box-shadow:0 0 0 6px #ff7a00;font-weight:950}
 #plRad .pl-rad-vak{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:14px;text-align:center;
  background:radial-gradient(circle at 50% 32%,#fff7e8,#ffd9a0 72%);
  color:#241407;border-radius:22px;padding:22px 18px;
  box-shadow:0 16px 38px #0009}
 #plRad .pl-rad-wiel{font-size:54px;line-height:1}
 #plRad .pl-rad-draait .pl-rad-wiel{animation:plRadDraai .7s linear infinite}
 @keyframes plRadDraai{to{transform:rotate(360deg)}}
 body[data-effects="off"] #plRad .pl-rad-draait .pl-rad-wiel{animation:none}
 #plRad .pl-rad-uitkomst{font-size:clamp(24px,7vw,34px);
  line-height:1.25;font-weight:950}
 #plRad .pl-rad-sub{font-size:16px;font-weight:850;color:#9a4a00}
 #plRad .pl-rad-knoppen{display:flex;gap:10px;flex:none}
 #plRad .pl-rad-knoppen button{flex:1;min-height:56px;font-size:17px}
 #plRad .pl-rad-knoppen button:disabled{opacity:.45}
 #plBalk{display:flex;gap:8px;flex:none}
 #plBalk button{flex:1;min-height:48px;padding:8px 4px;font-size:14px;
  font-weight:850;white-space:nowrap;overflow:hidden}
 #plEretitel .pl-kop{color:#ffe6c7;font-size:14px;font-weight:800;margin:2px 0 0}
 #plEretitel .pl-chips{display:flex;flex-wrap:wrap;gap:8px;flex:none}
 #plEretitel .pl-speler-chips{flex:0 1 auto;min-height:0;max-height:140px;
  overflow-y:auto;overscroll-behavior:contain}
 #plEretitel .pl-chip{min-height:44px;width:auto;padding:8px 13px;
  border-radius:999px;font-size:15px;font-weight:800}
 #plEretitel .pl-chip.pl-gekozen{outline:3px solid #ffffff;outline-offset:2px;
  box-shadow:0 0 0 6px #ff7a00;font-weight:950}
 #plEretitel .pl-ere-vak{flex:1 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:10px;text-align:center;
  background:radial-gradient(circle at 50% 30%,#fff7e8,#ffd9a0 74%);
  color:#241407;border-radius:22px;padding:22px 18px;
  box-shadow:0 16px 38px #0009}
 #plEretitel .pl-ere-medaille{font-size:54px;line-height:1}
 #plEretitel .pl-ere-wie{font-size:17px;font-weight:850;color:#9a4a00}
 #plEretitel .pl-ere-titel{font-size:clamp(24px,7vw,34px);
  line-height:1.25;font-weight:950}
 #plEretitel .pl-ere-knoppen{display:flex;gap:10px;flex:none}
 #plEretitel .pl-ere-knoppen button{flex:1;min-height:56px;font-size:17px}
 #plEretitel .pl-ere-knoppen button:disabled{opacity:.45}
 @media (prefers-reduced-motion:reduce){
  .pl-confetti{display:none}#plPresentator{transition:none}
  .pl-score-pop{animation:none}#plSpotlight{transition:none}
  .pl-kaart-pop{animation:none}
  #plRad .pl-rad-draait .pl-rad-wiel{animation:none}}
 `;
 document.head.appendChild(st);

 const qsa=(sel,root)=>{try{return [...(root||document).querySelectorAll(sel)]}catch(e){return[]}};
 const kies=a=>a[Math.floor(Math.random()*a.length)];
 const rustig=()=>document.body.dataset.effects==="off"
  ||(typeof window!=="undefined"&&window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

 // ---------- Geluid: fanfare, tromgeroffel, applaus ----------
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
  g.gain.setValueAtTime(vol||.06,t);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.03);
 }
 const fanfare=()=>[523,659,784,1047,784,1047,1319,1568]
  .forEach((f,i)=>toon(f,i*.13,.22,.07));
 const tromgeroffel=()=>{
  const c=ac();if(!c)return;
  for(let i=0;i<16;i++)toon(90+Math.random()*40,i*.07,.06,.09,"sine");
 };
 const applaus=()=>{
  const c=ac();if(!c)return;
  const duur=1.1,buf=c.createBuffer(1,c.sampleRate*duur,c.sampleRate);
  const data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++)
   data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,1.6)*.5;
  const src=c.createBufferSource();src.buffer=buf;
  const f=c.createBiquadFilter();f.type="bandpass";f.frequency.value=1400;
  const g=c.createGain();g.gain.value=.16;
  src.connect(f);f.connect(g);g.connect(c.destination);src.start();
 };
 const tril=patroon=>{try{
  if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
   navigator.vibrate(patroon);
 }catch(e){}};

 // ---------- Presentator ----------
 let presTimer=null;
 function presenteer(tekst,ms){
  let el=$("plPresentator");
  if(!el){
   el=document.createElement("div");el.id="plPresentator";
   el.setAttribute?.("aria-live","polite");
   document.body.appendChild(el);
  }
  el.textContent=tekst;
  el.classList.add("pl-zichtbaar");
  clearTimeout(presTimer);
  presTimer=setTimeout(()=>el.classList.remove("pl-zichtbaar"),ms||3200);
 }
 const RONDE_TEKSTEN=[
  "🎙️ Daar gaan we weer!","🎙️ De spanning stijgt aan tafel…",
  "🎙️ Niemand knipperen nu!","🎙️ Dit wordt er eentje voor de boeken.",
  "🎙️ Zet je schrap, sterren van de avond!","🎙️ De Feesthal houdt de adem in…",
  "🎙️ Biertjes neer, ogen op het scherm!","🎙️ Wie durft, die wint!"];
 const GOED_TEKSTEN=[
  "🎉 BAM! Dat is raak!","🎉 Kijk dat eens, pure klasse!",
  "🎉 De tafel ontploft!","🎉 Alsof je het wist! (Wist je het?)",
  "🎉 Klazienaveen is trots op je!","🎉 Dat verdient een bitterbal!",
  "🎉 Bruno blaft van blijdschap! 🐶"];
 const FOUT_TEKSTEN=[
  "😅 Oei. Dat was… creatief.","😅 De jury kijkt even de andere kant op.",
  "😅 Volgende ronde, nieuwe kansen!","😅 Zelfs de beste struikelen wel eens.","😅 Dat antwoord gaat het archief in.",
  "😅 Moedig. Fout, maar moedig."];
 const WACHT_TEKSTEN=[
  "🤔 Iemand denkt nog héél diep na…","⏳ De klok tikt, de tafel wacht…",
  "🍺 Perfect moment voor een slokje.","🤫 Sst… er wordt gebluft.",
  "🎲 De spanning is om te snijden."];

 // ---------- Confetti ----------
 function confetti(aantal){
  if(rustig())return;
  const tekens=["🎉","🎊","✨","🧡","🟠","🇳🇱","⭐","🎈"];
  for(let i=0;i<(aantal||26);i++){
   const s=document.createElement("span");
   s.className="pl-confetti";s.textContent=kies(tekens);
   s.style.left=(Math.random()*92)+"%";
   s.style.fontSize=(14+Math.random()*14)+"px";
   s.style.animationDuration=(1.7+Math.random()*1.5)+"s";
   s.style.animationDelay=(Math.random()*.45)+"s";
   document.body.appendChild(s);
   setTimeout(()=>s.remove(),3800);
  }
 }

 // ---------- Plezier-balk in de chat ----------
 // Gelabelde knoppen onder de chatkop in plaats van losse emoji's
 // in de kop: vindbaar, grote tikdoelen, en de kop blijft rustig
 // op een smal telefoonscherm. Valt terug op de kop als de
 // chat-overlay onverhoopt ontbreekt.
 const plBalk=document.createElement("div");plBalk.id="plBalk";
 let plBalkGeplaatst=false;
 try{
  const chatOverlay=document.querySelector("#esChat");
  if(chatOverlay){
   chatOverlay.insertBefore(plBalk,chatOverlay.children?.[1]||null);
   plBalkGeplaatst=true;
  }
 }catch(e){}
 function plezierKnop(id,label,aria,actie){
  const b=document.createElement("button");
  b.type="button";b.id=id;b.textContent=label;
  b.setAttribute?.("aria-label",aria);
  b.onclick=actie;
  if(plBalkGeplaatst){plBalk.appendChild(b);return b}
  try{
   const chatKop=document.querySelector("#esChat .es-overlay-kop");
   if(chatKop)chatKop.insertBefore?.(b,chatKop.lastElementChild);
  }catch(e){}
  return b;
 }

 // ---------- Complimenten & plagen ----------
 const COMPLIMENTEN=[
  "💌 Je bent echt een aanwinst voor deze tafel!",
  "💌 Die lach van jou maakt de hele avond beter.",
  "💌 Als er een prijs was voor gezelligheid, won jij hem.",
  "💌 Je speelt als een kampioen, dat zie je zo.",
  "💌 Zonder jou was dit maar een halve spelavond.",
  "💌 Je bent officieel de MVP van Klazienaveen.",
  "💌 Jij maakt zelfs verliezen gezellig.",
  "💌 Als gezelligheid punten gaf, stond jij bovenaan."];
 const PLAGEN=[
  "😜 Die vorige ronde… zullen we het er maar niet over hebben?",
  "😜 Je blufgezicht is echt hopeloos, en dat is prachtig.",
  "😜 De bierhaler-trofee heeft je naam er al op staan.",
  "😜 Zelfs Zwartemeer had die vraag goed gehad.",
  "😜 Je speelt alsof de punten optioneel zijn.",
  "😜 Dat was zo fout dat het bijna weer goed was.",
  "😜 Je strategie is… een mysterie voor iedereen.",
  "😜 De comeback van de eeuw begint nu, toch?"];
 const sheet=document.createElement("div");
 sheet.className="es-overlay";sheet.id="plCompliment";
 const kop=document.createElement("div");kop.className="es-overlay-kop";
 const titel=document.createElement("h2");titel.textContent="💌 Compliment of plaag";
 const sluit=document.createElement("button");
 sluit.className="secondary";sluit.type="button";sluit.textContent="Sluiten ✕";
 sluit.onclick=()=>sheet.classList.remove("es-open");
 kop.append(titel,sluit);sheet.appendChild(kop);
 const lijst=document.createElement("div");lijst.className="pl-lijst";
 const voegToe=(kopTekst,teksten)=>{
  const h=document.createElement("p");h.className="pl-kop";h.textContent=kopTekst;
  lijst.appendChild(h);
  teksten.forEach(t=>{
   const b=document.createElement("button");
   b.type="button";b.className="secondary";b.textContent=t;
   b.onclick=()=>{
    const me=(state?.players||[]).find(p=>p.id===playerId);
    send("chat",{text:t});
    sheet.classList.remove("es-open");
    presenteer(t.startsWith("💌")?"💌 Compliment verstuurd!":"😜 Plaag verstuurd!",2200);
    tril(25);
   };
   lijst.appendChild(b);
  });
 };
 voegToe("💌 Geef een compliment",COMPLIMENTEN);
 voegToe("😜 Plaag de tafel",PLAGEN);
 sheet.appendChild(lijst);
 document.body.appendChild(sheet);
 plezierKnop("plComplimentKnop","💌 Compliment",
  "Compliment of plaag sturen",()=>sheet.classList.add("es-open"));

 // ---------- Tafelkaarten: lach tussen de spellen door ----------
 const TAFELKAARTEN={
  "😂 Lach":[
   "Doe je beste imitatie van iemand aan tafel. De tafel raadt wie.",
   "Vertel in 20 seconden je meest gênante moment van dit jaar.",
   "Praat de komende minuut als een sportcommentator over de tafel.",
   "Doe alsof je een weerbericht presenteert over deze kamer.",
   "Zing het refrein van het eerste liedje dat in je opkomt.",
   "Beschrijf je buurman alsof het een natuurdocumentaire is.",
   "Doe je beste dansmove zittend op je stoel. Vol overtuiging.",
   "Vertel een mop. Niemand lacht? Dan vertelt de tafel er één terug.",
   "Imiteer een dier tot iemand het raadt. Geluid verplicht.",
   "Geef iedereen aan tafel een bijnaam en leg er één uit.",
   "Doe alsof je een prijs wint en bedank de tafel overdreven emotioneel.",
   "Spreek de volgende zin uit met een bekakt accent: de bitterballen zijn op."],
  "🍺 Proost":[
   "Proost op de persoon links van je en zeg waarom die geweldig is.",
   "Iedereen heft het glas: op Klazienaveen! 🧡",
   "Proost met je buurman zonder je ellebogen van tafel te halen.",
   "De tafel kiest: wie verdient er nu een proost? Die persoon heft als eerste.",
   "Proost op de verliezer van de vorige ronde. Comeback komt eraan!",
   "Drink (of doe alsof) als een koning/koningin die net is gekroond.",
   "Proost op Bruno! 🐶 Iedereen doet één blaf. Ja, echt.",
   "Verzin een proostspreuk van maximaal vijf woorden. De tafel herhaalt hem.",
   "Proost achterstevoren: glas omhoog, dan pas kijken naar wie je proost.",
   "Iedereen proost op de persoon tegenover zich. Oogcontact verplicht!",
   "Proost op de kok, de gastheer of degene met de lekkerste snacks.",
   "Water telt ook: proost op morgen, dat we ons dit nog herinneren."],
  "🤥 Bluf":[
   "Vertel twee waarheden en één leugen over jezelf. De tafel stemt.",
   "Bluf: hoeveel bitterballen passen er in deze kamer? Grootste bluf wint.",
   "Verzin ter plekke een excuus waarom je te laat zou komen. Overtuig de tafel.",
   "Doe alsof je een expert bent en leg uit hoe een koelkast écht werkt.",
   "Bluf een feit over Klazienaveen. Klinkt het echt, dan telt het.",
   "Verkoop de tafel een denkbeeldig product in 20 seconden.",
   "Vertel een vakantieverhaal dat half waar is. Waar zit de leugen?",
   "Doe alsof je de burgemeester bent en open officieel deze spelavond.",
   "Bluf: wat staat er op de achterkant van je telefoon? Niemand mag kijken.",
   "Verzin een nieuwe spelregel voor vanavond en verdedig hem bloedserieus.",
   "Doe alsof je net een wereldrecord hebt gebroken. Welke? Jij kiest.",
   "Vertel wat je gisteren at, maar maak er één spectaculair detail bij."],
  "💪 Durf":[
   "Kijk iemand 20 seconden aan zonder te lachen. Lukt het?",
   "Doe 10 seconden je beste standbeeld. De tafel maakt een foto in gedachten.",
   "Zeg het alfabet achterstevoren zo ver als je komt. Hardop!",
   "Balanceer een lepel op je neus tot de volgende kaart.",
   "Doe een compliment aan iedereen aan tafel, één voor één, zonder te stoppen.",
   "Praat één minuut zonder de letter e. De tafel telt je fouten.",
   "Doe alsof de vloer lava is tot de volgende ronde begint.",
   "Laat de tafel je kapsel beoordelen met een cijfer. Accepteer het vonnis.",
   "Fluit een liedje tot iemand het raadt. Geen hints!",
   "Doe je beste robotdans, zittend, met geluidseffecten.",
   "Noem in 15 seconden zoveel mogelijk dingen die oranje zijn.",
   "Wissel één minuut van stoel met iemand. Nieuwe plek, nieuw geluk."],
  "🌷 Klazienaveen":[
   "Roep: Klazienaveen is het mooiste dorp van de wereld! De tafel antwoordt: JA!",
   "Verzin een slogan voor Klazienaveen die op een bord langs de weg kan.",
   "Doe alsof de geheime zender live is en kondig het volgende spel aan. 📻",
   "Benoem drie dingen waar Klazienaveen beter in is dan Zwartemeer.",
   "Zing of neurie een zelfverzonnen Klazienaveen-refrein van twee regels.",
   "Vertel je mooiste herinnering aan Klazienaveen of deze streek.",
   "Doe alsof je een toerist rondleidt: wat is dé bezienswaardigheid hier?",
   "Verzin een nieuwe feestdag voor Klazienaveen. Wat vieren we en hoe?",
   "Bruno krijgt een standbeeld: waar komt het te staan en wat staat erop? 🐶",
   "Doe je beste Drentse uitspraak en vertaal hem voor de tafel.",
   "Als Klazienaveen een eigen vlag kreeg: wat staat erop? Beschrijf hem.",
   "Proost op de geheime zender en wie er vanavond allemaal meeluisteren. 📻"]
 };
 const kaartSheet=document.createElement("div");
 kaartSheet.className="es-overlay";kaartSheet.id="plTafelkaart";
 const kaartKop=document.createElement("div");kaartKop.className="es-overlay-kop";
 const kaartTitel=document.createElement("h2");kaartTitel.textContent="🎲 Tafelkaart";
 const kaartSluit=document.createElement("button");
 kaartSluit.className="secondary";kaartSluit.type="button";
 kaartSluit.textContent="Sluiten ✕";
 kaartSluit.onclick=()=>kaartSheet.classList.remove("es-open");
 kaartKop.append(kaartTitel,kaartSluit);kaartSheet.appendChild(kaartKop);
 const chips=document.createElement("div");chips.className="pl-chips";
 let gekozenSoort="Alles",huidigeKaart=null,vorigeKaart="";
 const kaartVak=document.createElement("div");kaartVak.className="pl-kaart";
 const kaartSoort=document.createElement("div");kaartSoort.className="pl-kaart-soort";
 const kaartTekst=document.createElement("div");kaartTekst.className="pl-kaart-tekst";
 const kaartWie=document.createElement("div");kaartWie.className="pl-kaart-wie";
 kaartVak.append(kaartSoort,kaartTekst,kaartWie);
 const trekKaart=(stil)=>{
  const soorten=gekozenSoort==="Alles"?Object.keys(TAFELKAARTEN):[gekozenSoort];
  let soort=kies(soorten),tekst=kies(TAFELKAARTEN[soort]);
  for(let i=0;i<8&&tekst===vorigeKaart;i++){
   soort=kies(soorten);tekst=kies(TAFELKAARTEN[soort]);
  }
  vorigeKaart=tekst;
  const spelers=(typeof state!=="undefined"&&state?.players||[])
   .filter(p=>p&&p.name&&p.connected!==false);
  const wie=spelers.length?kies(spelers).name:"de hele tafel";
  huidigeKaart={soort,tekst,wie};
  kaartSoort.textContent=soort;
  kaartTekst.textContent=tekst;
  kaartWie.textContent="👉 Aan de beurt: "+wie;
  kaartVak.classList.remove("pl-kaart-pop");
  void kaartVak.offsetWidth;
  kaartVak.classList.add("pl-kaart-pop");
  if(!stil){tril(30);toon(660,0,.09,.045);toon(880,.09,.11,.05)}
 };
 const chipKnoppen={};
 ["Alles",...Object.keys(TAFELKAARTEN)].forEach(soort=>{
  const b=document.createElement("button");
  b.type="button";b.className="secondary pl-chip";
  b.onclick=()=>{gekozenSoort=soort;verversChips();trekKaart()};
  chipKnoppen[soort]=b;chips.appendChild(b);
 });
 function verversChips(){
  Object.entries(chipKnoppen).forEach(([soort,b])=>{
   const aan=soort===gekozenSoort;
   b.classList.toggle("pl-gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
   b.textContent=(aan?"✓ Gekozen: ":"")+(soort==="Alles"?"🎲 Alles":soort);
  });
 }
 kaartSheet.appendChild(chips);
 kaartSheet.appendChild(kaartVak);
 const kaartKnoppen=document.createElement("div");
 kaartKnoppen.className="pl-kaart-knoppen";
 const nieuweKnop=document.createElement("button");
 nieuweKnop.type="button";nieuweKnop.className="secondary";
 nieuweKnop.textContent="🎲 Nieuwe kaart";
 nieuweKnop.onclick=()=>trekKaart();
 const stuurKnop=document.createElement("button");
 stuurKnop.type="button";stuurKnop.textContent="📣 Stuur naar tafel";
 stuurKnop.onclick=()=>{
  if(!huidigeKaart)trekKaart();
  const tekst=("🎲 Tafelkaart ("+huidigeKaart.soort+") voor "
   +huidigeKaart.wie+": "+huidigeKaart.tekst).slice(0,240);
  if(typeof send==="function")send("chat",{text:tekst});
  kaartSheet.classList.remove("es-open");
  presenteer("🎲 Kaart naar de tafel gestuurd!",2400);
  confetti(14);tril([35,40,70]);
 };
 kaartKnoppen.append(nieuweKnop,stuurKnop);
 kaartSheet.appendChild(kaartKnoppen);
 document.body.appendChild(kaartSheet);
 verversChips();trekKaart(true);
 plezierKnop("plTafelkaartKnop","🎲 Tafelkaart","Tafelkaart trekken",
  ()=>{trekKaart();kaartSheet.classList.add("es-open")});

 // ---------- Rad van de tafel: het rad beslist ----------
 const RAD_SPELLEN=["🌍 Waar ben ik? (Geo-raadspel)","Teken & Raad","🕵️ Mr White"];
 const RAD_TAKEN=[
  "haalt de volgende ronde drankjes 🍺",
  "zorgt voor bitterballen of iets lekkers 🍟",
  "brengt een proost uit op Klazienaveen 🌷",
  "kiest het volgende spel 🎮",
  "doet de presentatie van het volgende spel 🎙️",
  "haalt water voor de hele tafel 💧 (held!)",
  "zet de muziek een tandje harder 🎶",
  "vertelt een mop aan tafel 😂",
  "is de officiële scheidsrechter van de volgende ronde ⚖️",
  "mag als eerste een tafelkaart trekken 🎲",
  "krijgt een applaus van de hele tafel 👏",
  "kiest wie er na hem/haar aan de beurt is 👉",
  "doet een dansje, zittend mag ook 💃",
  "proost met iedereen aan tafel, één voor één 🍻",
  "bewaakt de snacks tegen Bruno 🐶",
  "roept: Klazienaveen is het mooiste dorp van de wereld! 🌷"];
 const RAD_MODI={
  "👤 Wie begint?":{
   sub:"begint de volgende ronde!",
   opties:()=>{
    const spelers=(typeof state!=="undefined"&&state?.players||[])
     .filter(p=>p&&p.name&&p.connected!==false).map(p=>p.name);
    return spelers.length?spelers:["de hele tafel"];
   }},
  "🎮 Welk spel?":{
   sub:"dat wordt het volgende spel!",
   opties:()=>RAD_SPELLEN},
  "🍺 Taak":{
   sub:"de tafel heeft besloten!",
   opties:()=>{
    const spelers=(typeof state!=="undefined"&&state?.players||[])
     .filter(p=>p&&p.name&&p.connected!==false).map(p=>p.name);
    const wie=spelers.length?spelers:["De hele tafel"];
    return wie.flatMap(naam=>RAD_TAKEN.map(taak=>naam+" "+taak));
   }}
 };
 const radSheet=document.createElement("div");
 radSheet.className="es-overlay";radSheet.id="plRad";
 const radKop=document.createElement("div");radKop.className="es-overlay-kop";
 const radTitel=document.createElement("h2");
 radTitel.textContent="🎡 Rad van de tafel";
 const radSluit=document.createElement("button");
 radSluit.className="secondary";radSluit.type="button";
 radSluit.textContent="Sluiten ✕";
 radSluit.onclick=()=>radSheet.classList.remove("es-open");
 radKop.append(radTitel,radSluit);radSheet.appendChild(radKop);
 const radChips=document.createElement("div");radChips.className="pl-chips";
 let radModus="👤 Wie begint?",radUitkomst="",radVorige="",radDraait=false;
 const radVak=document.createElement("div");radVak.className="pl-rad-vak";
 const radWiel=document.createElement("div");radWiel.className="pl-rad-wiel";
 radWiel.textContent="🎡";
 const radTekst=document.createElement("div");
 radTekst.className="pl-rad-uitkomst";
 radTekst.textContent="Draai aan het rad!";
 const radSub=document.createElement("div");radSub.className="pl-rad-sub";
 radSub.textContent="Het rad beslist, de tafel gehoorzaamt.";
 radVak.append(radWiel,radTekst,radSub);
 const radKnoppen=document.createElement("div");
 radKnoppen.className="pl-rad-knoppen";
 const draaiKnop=document.createElement("button");
 draaiKnop.type="button";draaiKnop.textContent="🎡 Draai!";
 const radStuurKnop=document.createElement("button");
 radStuurKnop.type="button";radStuurKnop.className="secondary";
 radStuurKnop.textContent="📣 Stuur naar tafel";
 radStuurKnop.disabled=true;
 radKnoppen.append(draaiKnop,radStuurKnop);
 function radKlaar(uitkomst){
  radDraait=false;radUitkomst=uitkomst;radVorige=uitkomst;
  radTekst.textContent=uitkomst;
  radSub.textContent=RAD_MODI[radModus].sub;
  radVak.classList.remove("pl-rad-draait");
  draaiKnop.disabled=false;radStuurKnop.disabled=false;
  confetti(16);tril([40,40,90]);
  toon(784,0,.14,.06);toon(1047,.13,.2,.065);
 }
 function draaiRad(){
  if(radDraait)return;
  const opties=RAD_MODI[radModus].opties();
  let uitkomst=kies(opties);
  for(let i=0;i<8&&opties.length>1&&uitkomst===radVorige;i++)
   uitkomst=kies(opties);
  radUitkomst="";radStuurKnop.disabled=true;
  if(rustig()||opties.length<2){radKlaar(uitkomst);return}
  radDraait=true;draaiKnop.disabled=true;
  radVak.classList.add("pl-rad-draait");
  radSub.textContent="Het rad draait… 🎡";
  let stap=0;
  const stappen=16+Math.floor(Math.random()*6);
  const tik=()=>{
   stap++;
   if(stap>=stappen){radKlaar(uitkomst);return}
   radTekst.textContent=kies(opties);
   toon(440+stap*22,0,.05,.035,"square");
   tril(8);
   setTimeout(tik,55+stap*stap*1.15);
  };
  tik();
 }
 draaiKnop.onclick=draaiRad;
 radStuurKnop.onclick=()=>{
  if(!radUitkomst)return;
  const tekst=("🎡 Rad van de tafel ("+radModus+"): "
   +radUitkomst+" — "+RAD_MODI[radModus].sub).slice(0,240);
  if(typeof send==="function")send("chat",{text:tekst});
  radSheet.classList.remove("es-open");
  presenteer("🎡 Het rad heeft gesproken!",2600);
  confetti(14);tril([35,40,70]);
 };
 const radChipKnoppen={};
 Object.keys(RAD_MODI).forEach(modus=>{
  const b=document.createElement("button");
  b.type="button";b.className="secondary pl-chip";
  b.onclick=()=>{
   if(radDraait)return;
   radModus=modus;radVorige="";verversRadChips();
   radTekst.textContent="Draai aan het rad!";
   radSub.textContent="Het rad beslist, de tafel gehoorzaamt.";
   radUitkomst="";radStuurKnop.disabled=true;
  };
  radChipKnoppen[modus]=b;radChips.appendChild(b);
 });
 function verversRadChips(){
  Object.entries(radChipKnoppen).forEach(([modus,b])=>{
   const aan=modus===radModus;
   b.classList.toggle("pl-gekozen",aan);
   b.setAttribute?.("aria-pressed",aan?"true":"false");
   b.textContent=(aan?"✓ Gekozen: ":"")+modus;
  });
 }
 verversRadChips();
 radSheet.append(radChips,radVak,radKnoppen);
 document.body.appendChild(radSheet);
 plezierKnop("plRadKnop","🎡 Rad","Rad van de tafel draaien",
  ()=>radSheet.classList.add("es-open"));

 // ---------- Eretitels van de avond: kleine ceremonie ----------
 const ERETITELS={
  "🏆 Held":[
   "Kampioen van de Feesthal",
   "Legende van Klazienaveen 🌷",
   "MVP van de tafel",
   "Ster van de zaterdagavond ⭐",
   "Meester van de comeback 🚀",
   "Scherpschutter van de avond 🎯",
   "Gouden brein van de tafel 🧠",
   "Trots van de geheime zender 📻",
   "Ereburger van Klazienaveen 🌷",
   "Held van de laatste ronde 🔥"],
  "😂 Lach":[
   "Blufgezicht van het jaar 🤥",
   "Kampioen creatief antwoorden",
   "Officieel snackbewaker tegen Bruno 🐶",
   "Meest verdachte speler aan tafel 👀",
   "Kampioen bijna-goed 😅",
   "Recordhouder net-niet",
   "Grootmeester van de smoes",
   "Levend standbeeld van de avond",
   "Ster in verliezen met stijl",
   "Hoofdverdachte van Zwartemeer 👀"],
  "🍺 Tafelheld":[
   "Bitterballenbaas van de avond 🍟",
   "Proostmeester van Klazienaveen 🍻",
   "Held van de drankronde 🍺",
   "Bewaker van de snacks",
   "Sfeermaker van de tafel 🎉",
   "Beste gast aan tafel",
   "Muziekchef van de avond 🎶",
   "Scheidsrechter met het laatste woord ⚖️",
   "Aanvoerder van de proost 🍻",
   "Redder van de lege glazen"]
 };
 const ereSheet=document.createElement("div");
 ereSheet.className="es-overlay";ereSheet.id="plEretitel";
 const ereKop=document.createElement("div");ereKop.className="es-overlay-kop";
 const ereTitelKop=document.createElement("h2");
 ereTitelKop.textContent="🏅 Eretitel van de avond";
 const ereSluit=document.createElement("button");
 ereSluit.className="secondary";ereSluit.type="button";
 ereSluit.textContent="Sluiten ✕";
 ereSluit.onclick=()=>ereSheet.classList.remove("es-open");
 ereKop.append(ereTitelKop,ereSluit);ereSheet.appendChild(ereKop);
 const ereWieKop=document.createElement("p");ereWieKop.className="pl-kop";
 ereWieKop.textContent="Wie krijgt de eretitel?";
 const ereSpelerChips=document.createElement("div");
 ereSpelerChips.className="pl-chips pl-speler-chips";
 const ereSoortKop=document.createElement("p");ereSoortKop.className="pl-kop";
 ereSoortKop.textContent="Wat voor titel?";
 const ereSoortChips=document.createElement("div");
 ereSoortChips.className="pl-chips";
 let ereWie="",ereSoort="🎲 Verrassing",ereTitel="";
 const ereUitgedeeld=new Set();
 const ereVak=document.createElement("div");ereVak.className="pl-ere-vak";
 const ereMedaille=document.createElement("div");
 ereMedaille.className="pl-ere-medaille";ereMedaille.textContent="🏅";
 const ereWieTekst=document.createElement("div");
 ereWieTekst.className="pl-ere-wie";
 const ereTitelTekst=document.createElement("div");
 ereTitelTekst.className="pl-ere-titel";
 ereVak.append(ereMedaille,ereWieTekst,ereTitelTekst);
 const ereKnoppen=document.createElement("div");
 ereKnoppen.className="pl-ere-knoppen";
 const ereOnthulKnop=document.createElement("button");
 ereOnthulKnop.type="button";ereOnthulKnop.textContent="🏅 Onthul eretitel";
 const ereStuurKnop=document.createElement("button");
 ereStuurKnop.type="button";ereStuurKnop.className="secondary";
 ereStuurKnop.textContent="📣 Stuur naar tafel";
 ereStuurKnop.disabled=true;
 ereKnoppen.append(ereOnthulKnop,ereStuurKnop);
 function ereReset(){
  ereTitel="";ereStuurKnop.disabled=true;
  ereWieTekst.textContent=ereWie?ereWie+" wordt…":"Kies iemand aan tafel";
  ereTitelTekst.textContent="…en de eretitel is?";
 }
 function ereChip(label,aan,actie){
  const b=document.createElement("button");
  b.type="button";b.className="secondary pl-chip";
  b.classList.toggle("pl-gekozen",aan);
  b.setAttribute?.("aria-pressed",aan?"true":"false");
  b.textContent=(aan?"✓ Gekozen: ":"")+label;
  b.onclick=actie;
  return b;
 }
 function verversEreSpelers(){
  const spelers=(typeof state!=="undefined"&&state?.players||[])
   .filter(p=>p&&p.name&&p.connected!==false).map(p=>p.name);
  const namen=spelers.length?spelers:["de hele tafel"];
  if(!namen.includes(ereWie))ereWie=kies(namen);
  if(ereSpelerChips.replaceChildren)ereSpelerChips.replaceChildren();
  else if(Array.isArray(ereSpelerChips.children))
   ereSpelerChips.children.length=0;
  namen.forEach(naam=>{
   ereSpelerChips.appendChild(ereChip(naam,naam===ereWie,()=>{
    ereWie=naam;verversEreSpelers();ereReset();tril(20);
   }));
  });
 }
 function verversEreSoorten(){
  if(ereSoortChips.replaceChildren)ereSoortChips.replaceChildren();
  else if(Array.isArray(ereSoortChips.children))
   ereSoortChips.children.length=0;
  ["🎲 Verrassing",...Object.keys(ERETITELS)].forEach(soort=>{
   ereSoortChips.appendChild(ereChip(soort,soort===ereSoort,()=>{
    ereSoort=soort;verversEreSoorten();ereReset();tril(20);
   }));
  });
 }
 ereOnthulKnop.onclick=()=>{
  if(!ereWie)verversEreSpelers();
  const pool=ereSoort==="🎲 Verrassing"
   ?Object.values(ERETITELS).flat():ERETITELS[ereSoort];
  let beschikbaar=pool.filter(t=>!ereUitgedeeld.has(t));
  if(!beschikbaar.length){
   pool.forEach(t=>ereUitgedeeld.delete(t));
   beschikbaar=pool;
  }
  ereTitel=kies(beschikbaar);
  ereUitgedeeld.add(ereTitel);
  ereWieTekst.textContent=ereWie+" is vanaf nu:";
  ereTitelTekst.textContent=ereTitel;
  ereVak.classList.remove("pl-kaart-pop");
  void ereVak.offsetWidth;
  ereVak.classList.add("pl-kaart-pop");
  ereStuurKnop.disabled=false;
  fanfare();confetti(20);tril([50,50,120]);
 };
 ereStuurKnop.onclick=()=>{
  if(!ereTitel||!ereWie)return;
  const tekst=("🏅 Eretitel van de avond: "+ereWie
   +" is vanaf nu "+ereTitel+"! 👏").slice(0,240);
  if(typeof send==="function")send("chat",{text:tekst});
  ereSheet.classList.remove("es-open");
  presenteer("🏅 Eretitel uitgereikt!",2600);
  confetti(14);tril([35,40,70]);
 };
 verversEreSpelers();verversEreSoorten();ereReset();
 ereSheet.append(ereWieKop,ereSpelerChips,ereSoortKop,ereSoortChips,
  ereVak,ereKnoppen);
 document.body.appendChild(ereSheet);
 plezierKnop("plEretitelKnop","🏅 Eretitel",
  "Eretitel van de avond uitreiken",()=>{
   verversEreSpelers();ereReset();
   ereSheet.classList.add("es-open");
  });

 // ---------- Lobby-ticker met Klazienaveen-grapjes ----------
 const TICKER=[
  "Verbonden ✓ · Groeten uit Klazienaveen, mooiste dorp van de wereld 🌷",
  "Verbonden ✓ · Zwartemeer kijkt jaloers toe 👀",
  "Verbonden ✓ · Tip: bluf met een stalen gezicht 🤥",
  "Verbonden ✓ · De geheime zender draait weer 📻",
  "Verbonden ✓ · Bitterballen pauze mag altijd 🍺",
  "Verbonden ✓ · Wie wordt er vanavond legendarisch? 🏆",
  "Verbonden ✓ · Bruno houdt de stand bij 🐶",
  "Verbonden ✓ · Verliezer haalt de volgende ronde 🍺"];
 let tickerIdx=0;
 setInterval(()=>{
  const status=$("connection");
  const inLobby=!$("lobby")?.classList?.contains("hidden")
   &&$("gameView")?.classList?.contains("hidden");
  if(!status||!inLobby)return;
  if(!/Verbonden|klaar om te spelen|Klazienaveen|Zwartemeer|geheime zender|Bitterballen|legendarisch|stalen gezicht|Bruno|Verliezer haalt/.test(status.textContent))return;
  tickerIdx=(tickerIdx+1)%TICKER.length;
  status.textContent=TICKER[tickerIdx];
 },6000);

 // ---------- Momenten: ronde, onthulling, podium, finale ----------
 let laatsteRonde="",laatsteOnthuld=false,laatstePodium=false,
     laatsteScore=null,avondGezien=false,wachtGetoond="";
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   if(me&&laatsteScore!==null&&me.score!==laatsteScore){
    qsa(".live-score").forEach(el=>{
     el.classList.remove("pl-score-pop");
     void el.offsetWidth;
     el.classList.add("pl-score-pop");
    });
   }
   if(me)laatsteScore=me.score;
   if(d.avond&&!avondGezien){
    avondGezien=true;
    presenteer("🌙 De zaterdagavond begint! "+d.avond.total+" spellen, één kampioen.",4200);
    confetti(20);
   }
   if(!d.avond)avondGezien=false;
  }catch(e){}
 };
 const basisGame=renderGame;
 renderGame=function(g){
  basisGame(g);
  try{
   if(!g){laatstePodium=false;return}
   if(g.id==="podium"){
    if(!laatstePodium){
     laatstePodium=true;
     const kampioen=g.ranking?.[0];
     if(g.avond?.finale){
      presenteer("🏆 DE FINALE! "+(kampioen?kampioen.name+" is kampioen van de avond!":"Wat een avond!"),5200);
      tromgeroffel();
      setTimeout(()=>{fanfare();applaus();confetti(34)},900);
      setTimeout(()=>confetti(22),1900);
      let spot=$("plSpotlight");
      if(!spot){spot=document.createElement("div");spot.id="plSpotlight";
       document.body.appendChild(spot)}
      spot.classList.add("pl-aan");
      setTimeout(()=>spot.classList.remove("pl-aan"),5200);
      tril([80,60,80,60,180]);
      deelKnop(kampioen);
     }else if(g.avond){
      presenteer("🌙 Tussenstand! "+(kampioen?kampioen.name+" leidt de avond.":""),3600);
      confetti(18);
     }else{
      presenteer("🏆 "+(kampioen?kampioen.name+" wint deze spelavond!":"Podium!"),4000);
      fanfare();applaus();confetti(28);
      deelKnop(kampioen);
     }
    }
    return;
   }
   laatstePodium=false;
   const sleutel=g.id+":"+(g.round??0)+":"+(g.fase||"")+":"+(g.startedAt||"");
   if(sleutel!==laatsteRonde&&g.phase==="playing"&&!g.revealed){
    laatsteRonde=sleutel;laatsteOnthuld=false;
    if((g.round??0)===0&&!g.fase)presenteer(kies(RONDE_TEKSTEN),2600);
    else if(g.fase&&["schrijf","hint"].includes(g.fase))presenteer(kies(RONDE_TEKSTEN),2400);
   }
   // Wachten op de rest, met humor (één keer per ronde/fase)
   if(!g.revealed&&g.phase==="playing"&&g.guesses?.[playerId]
      &&typeof g.doneCount==="number"&&g.doneCount<g.doneTotal
      &&wachtGetoond!==sleutel){
    wachtGetoond=sleutel;
    setTimeout(()=>presenteer(kies(WACHT_TEKSTEN),2600),1400);
   }
   if(g.revealed&&!laatsteOnthuld){
    laatsteOnthuld=true;
    const mijn=g.results?.[playerId];
    if(mijn&&typeof mijn.correct==="boolean"){
     if(mijn.correct){
      presenteer(kies(GOED_TEKSTEN),3000);confetti(24);tril([40,40,80]);
     }else presenteer(kies(FOUT_TEKSTEN),3000);
    }else if(mijn&&(mijn.points||0)>=700){
     presenteer("🔥 Wat een score deze ronde!",3000);confetti(20);
    }
    // Comeback-alert: onderste speler pakt de meeste punten
    const spelers=state?.players||[];
    if(spelers.length>2&&g.results){
     const gesorteerd=[...spelers].sort((a,b)=>(a.score||0)-(b.score||0));
     const onderste=gesorteerd[0];
     const beste=Object.entries(g.results)
      .sort((a,b)=>(b[1].points||0)-(a[1].points||0))[0];
     if(beste&&beste[0]===onderste.id&&(beste[1].points||0)>=600
        &&onderste.id!==playerId)
      setTimeout(()=>presenteer("🚀 Comeback-alert! "+onderste.name+" komt eraan!",3400),1600);
    }
   }
   if(!g.revealed)laatsteOnthuld=false;
  }catch(e){}
 };
 function deelKnop(kampioen){
  const cta=$("esPodiumCta");
  if(!cta||$("plDeel")||!kampioen)return;
  const b=document.createElement("button");
  b.type="button";b.id="plDeel";b.className="secondary";
  b.textContent="📸 Deel kampioen";
  b.onclick=async()=>{
   const tekst="🏆 "+kampioen.name+" is kampioen van de Feesthal-avond met "
    +(kampioen.score||0)+" punten! 🇳🇱🎉";
   try{
    if(navigator.share){await navigator.share({title:"Feesthal",text:tekst});return}
    throw new Error("geen share");
   }catch(e){
    try{await navigator.clipboard.writeText(tekst);
     b.textContent="✓ Gekopieerd!"}catch(e2){}
   }
  };
  cta.appendChild(b);
 }
}
const PLEZIER_JS="("+plezierClient.toString()+")();";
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
// instellingen en lijsten scrollen met vaste balken onderaan.
//
// Vervolgfix (scriptversie q, echte-browser controle):
// 1. Reactie- + tabbalk stonden in de scrollende lobby-flex en
//    scrollden mee weg. Ze staan nu fixed onderaan binnen de
//    gemeten app-hoogte (--app-top + --app-hoogte), content
//    scrollt eronder met padding-bottom. Altijd zichtbaar.
// 2. Code/Deel/Verlaten-rij (hero) staat buiten het scroll-
//    gebied, vast onder de codebalk: geen overlap meer.
// 3. Stoel-labels staan buiten het tafelblad (bovenste stoelen
//    label erboven) in een leesbare donkere pill.
// 4. Thema-previewkaarten dragen hun eigen kleuren in
//    --lq-eigen-a/b, onafhankelijk van het actieve thema.
// 5/6. Achtergrond-gloed was ongeldige CSS (var(--lq-a)+hexalpha:
//    hex-alpha achter var() bestaat niet), waardoor de hele
//    background-declaratie wegviel en alles zwart/donkergrijs
//    bleef. Nu rgba-vars per thema: gloed + kaarttint kleuren
//    zichtbaar mee en het glas (blur/transparantie) is te zien.
// 7. Start-CTA's iets hoger boven de onderrand.
//
// Kleine vervolgfixes (scriptversie r, echte-browser controle):
// 1. Uiterlijk-karakterraster stak onder de kaart uit: globale
//    startscherm-regels (.avatar-grid{height:100%}, rijen 1fr,
//    tegels min-height 96px) golden ook in Uiterlijk. Nu scoped
//    gereset: raster op natuurlijke hoogte, kaart omsluit alles.
// 2. Reactiebalk bleef donkerbruin op Uiterlijk: expliciete
//    thema-gradient op balk + knoppen, op elk scherm.
// 3. Hostlabel brak "pt" af: score+pt als één woord (nbsp).
// 4. Lobby-tussenstand bij laden: nette "Verbinden…"-status.
// ============================================================

function liquidClient(){
 const THEMAS=[
  {id:"oranje",naam:"🧡 Oranje feest",a:"#ff8c1a",b:"#e85d04"},
  {id:"paars",naam:"💜 Paars neon",a:"#a855f7",b:"#6d28d9"},
  {id:"ijs",naam:"🧊 Blauw ijs",a:"#38bdf8",b:"#2563eb"},
  {id:"groen",naam:"🌿 Groen",a:"#34d399",b:"#059669"},
  {id:"roze",naam:"🌸 Roze",a:"#f472b6",b:"#db2777"},
  {id:"goud",naam:"👑 Donker goud",a:"#f5c451",b:"#b8860b"},
  {id:"nl",naam:"🇳🇱 Nederland",a:"#ff8c1a",b:"#21468b",groep:"land"},
  {id:"de",naam:"🇩🇪 Duitsland",a:"#ffce00",b:"#dd0000",groep:"land"},
  {id:"il",naam:"🇮🇱 Israël",a:"#4d8dff",b:"#0038b8",groep:"land"},
  {id:"be",naam:"🇧🇪 België",a:"#fdda24",b:"#ef3340",groep:"land"},
  {id:"fr",naam:"🇫🇷 Frankrijk",a:"#4d7cff",b:"#ef4135",groep:"land"},
  {id:"it",naam:"🇮🇹 Italië",a:"#2fbf71",b:"#cd212a",groep:"land"},
  {id:"es",naam:"🇪🇸 Spanje",a:"#ffc400",b:"#c60b1e",groep:"land"},
  {id:"eng",naam:"🏴󐁧󐁢󐁥󐁮󐁧󐁿 Engeland",a:"#ff6b6b",b:"#ce1124",groep:"land"},
  {id:"us",naam:"🇺🇸 Amerika",a:"#5b8cff",b:"#b22234",groep:"land"},
  {id:"br",naam:"🇧🇷 Brazilië",a:"#ffdf00",b:"#009739",groep:"land"},
  {id:"jp",naam:"🇯🇵 Japan",a:"#ff6b81",b:"#bc002d",groep:"land"},
  {id:"gr",naam:"🇬🇷 Griekenland",a:"#4db2ff",b:"#0d5eaf",groep:"land"},
  {id:"se",naam:"🇸🇪 Zweden",a:"#fecc02",b:"#006aa7",groep:"land"},
  {id:"ie",naam:"🇮🇪 Ierland",a:"#169b62",b:"#ff883e",groep:"land"},
  {id:"ua",naam:"🇺🇦 Oekraïne",a:"#ffd700",b:"#0057b7",groep:"land"}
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
 /* ---------- Thema-variabelen: hele UI kleurt mee ----------
    Let op: alpha-vars zijn echte rgba()-waarden. var(--lq-a)+hexalpha
    (hex-alpha achter var) is ongeldig en liet de hele
    achtergrond-declaratie wegvallen (zwart in elk thema). */
 html body{--lq-a:#ff8c1a;--lq-b:#e85d04;--lq-glow:#ffb35c;
  --lq-bg1:#4a2408;--lq-bg2:#1c0d03;--lq-dim:#ffd9ae;--lq-tekst:#fff6ea;
  --lq-gloed-a:rgba(255,140,26,.62);--lq-gloed-b:rgba(232,93,4,.5);
  --lq-gloed-c:rgba(255,179,92,.34);--lq-kaart:rgba(255,140,26,.2);
  --lq-kaart2:rgba(232,93,4,.13);--lq-tafel-a:rgba(255,140,26,.72);
  --lq-tafel-b:rgba(232,93,4,.62)}
 html body[data-liquid-thema="paars"]{--lq-a:#a855f7;--lq-b:#6d28d9;--lq-glow:#e879f9;
  --lq-bg1:#341463;--lq-bg2:#120826;--lq-dim:#e9d5ff;--lq-tekst:#faf5ff;
  --lq-gloed-a:rgba(168,85,247,.62);--lq-gloed-b:rgba(109,40,217,.52);
  --lq-gloed-c:rgba(232,121,249,.36);--lq-kaart:rgba(168,85,247,.22);
  --lq-kaart2:rgba(109,40,217,.15);--lq-tafel-a:rgba(168,85,247,.72);
  --lq-tafel-b:rgba(109,40,217,.62)}
 html body[data-liquid-thema="ijs"]{--lq-a:#38bdf8;--lq-b:#2563eb;--lq-glow:#a5f3fc;
  --lq-bg1:#0a3a5c;--lq-bg2:#051a2c;--lq-dim:#bae6fd;--lq-tekst:#f0f9ff;
  --lq-gloed-a:rgba(56,189,248,.6);--lq-gloed-b:rgba(37,99,235,.52);
  --lq-gloed-c:rgba(165,243,252,.34);--lq-kaart:rgba(56,189,248,.2);
  --lq-kaart2:rgba(37,99,235,.15);--lq-tafel-a:rgba(56,189,248,.7);
  --lq-tafel-b:rgba(37,99,235,.62)}
 html body[data-liquid-thema="groen"]{--lq-a:#34d399;--lq-b:#059669;--lq-glow:#a7f3d0;
  --lq-bg1:#073b2b;--lq-bg2:#041a12;--lq-dim:#a7f3d0;--lq-tekst:#ecfdf5;
  --lq-gloed-a:rgba(52,211,153,.58);--lq-gloed-b:rgba(5,150,105,.52);
  --lq-gloed-c:rgba(167,243,208,.32);--lq-kaart:rgba(52,211,153,.2);
  --lq-kaart2:rgba(5,150,105,.14);--lq-tafel-a:rgba(52,211,153,.7);
  --lq-tafel-b:rgba(5,150,105,.62)}
 html body[data-liquid-thema="roze"]{--lq-a:#f472b6;--lq-b:#db2777;--lq-glow:#fbcfe8;
  --lq-bg1:#4a0e2e;--lq-bg2:#200714;--lq-dim:#fbcfe8;--lq-tekst:#fdf2f8;
  --lq-gloed-a:rgba(244,114,182,.6);--lq-gloed-b:rgba(219,39,119,.52);
  --lq-gloed-c:rgba(251,207,232,.34);--lq-kaart:rgba(244,114,182,.21);
  --lq-kaart2:rgba(219,39,119,.14);--lq-tafel-a:rgba(244,114,182,.72);
  --lq-tafel-b:rgba(219,39,119,.62)}
 html body[data-liquid-thema="goud"]{--lq-a:#f5c451;--lq-b:#b8860b;--lq-glow:#fde68a;
  --lq-bg1:#3d2c07;--lq-bg2:#1a1203;--lq-dim:#fde68a;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(245,196,81,.58);--lq-gloed-b:rgba(184,134,11,.52);
  --lq-gloed-c:rgba(253,230,138,.34);--lq-kaart:rgba(245,196,81,.2);
  --lq-kaart2:rgba(184,134,11,.14);--lq-tafel-a:rgba(245,196,81,.72);
  --lq-tafel-b:rgba(184,134,11,.62)}
 /* Landenthema's: hele UI in vlagkleuren */
 html body[data-liquid-thema="nl"]{--lq-a:#ff8c1a;--lq-b:#21468b;--lq-glow:#ffd9ae;
  --lq-bg1:#12275e;--lq-bg2:#060f2a;--lq-dim:#d7e3ff;--lq-tekst:#fff7ea;
  --lq-gloed-a:rgba(255,140,26,0.6);--lq-gloed-b:rgba(33,70,139,0.52);
  --lq-gloed-c:rgba(255,217,174,0.34);--lq-kaart:rgba(255,140,26,0.2);
  --lq-kaart2:rgba(33,70,139,0.14);--lq-tafel-a:rgba(255,140,26,0.72);
  --lq-tafel-b:rgba(33,70,139,0.62)}
 html body[data-liquid-thema="de"]{--lq-a:#ffce00;--lq-b:#dd0000;--lq-glow:#ffe27a;
  --lq-bg1:#26221a;--lq-bg2:#0a0906;--lq-dim:#f5e6c8;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(255,206,0,0.6);--lq-gloed-b:rgba(221,0,0,0.52);
  --lq-gloed-c:rgba(255,226,122,0.34);--lq-kaart:rgba(255,206,0,0.2);
  --lq-kaart2:rgba(221,0,0,0.14);--lq-tafel-a:rgba(255,206,0,0.72);
  --lq-tafel-b:rgba(221,0,0,0.62)}
 html body[data-liquid-thema="il"]{--lq-a:#4d8dff;--lq-b:#0038b8;--lq-glow:#cfe4ff;
  --lq-bg1:#0d2a5e;--lq-bg2:#04122c;--lq-dim:#dbeafe;--lq-tekst:#eff6ff;
  --lq-gloed-a:rgba(77,141,255,0.6);--lq-gloed-b:rgba(0,56,184,0.52);
  --lq-gloed-c:rgba(207,228,255,0.34);--lq-kaart:rgba(77,141,255,0.2);
  --lq-kaart2:rgba(0,56,184,0.14);--lq-tafel-a:rgba(77,141,255,0.72);
  --lq-tafel-b:rgba(0,56,184,0.62)}
 html body[data-liquid-thema="be"]{--lq-a:#fdda24;--lq-b:#ef3340;--lq-glow:#ffec8a;
  --lq-bg1:#2a2110;--lq-bg2:#0d0903;--lq-dim:#fdeec9;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(253,218,36,0.6);--lq-gloed-b:rgba(239,51,64,0.52);
  --lq-gloed-c:rgba(255,236,138,0.34);--lq-kaart:rgba(253,218,36,0.2);
  --lq-kaart2:rgba(239,51,64,0.14);--lq-tafel-a:rgba(253,218,36,0.72);
  --lq-tafel-b:rgba(239,51,64,0.62)}
 html body[data-liquid-thema="fr"]{--lq-a:#4d7cff;--lq-b:#ef4135;--lq-glow:#c7d6ff;
  --lq-bg1:#101c4a;--lq-bg2:#060b24;--lq-dim:#dbe4ff;--lq-tekst:#f5f7ff;
  --lq-gloed-a:rgba(77,124,255,0.6);--lq-gloed-b:rgba(239,65,53,0.52);
  --lq-gloed-c:rgba(199,214,255,0.34);--lq-kaart:rgba(77,124,255,0.2);
  --lq-kaart2:rgba(239,65,53,0.14);--lq-tafel-a:rgba(77,124,255,0.72);
  --lq-tafel-b:rgba(239,65,53,0.62)}
 html body[data-liquid-thema="it"]{--lq-a:#2fbf71;--lq-b:#cd212a;--lq-glow:#b9f4d2;
  --lq-bg1:#0a3320;--lq-bg2:#04170e;--lq-dim:#d1fae5;--lq-tekst:#ecfdf5;
  --lq-gloed-a:rgba(47,191,113,0.6);--lq-gloed-b:rgba(205,33,42,0.52);
  --lq-gloed-c:rgba(185,244,210,0.34);--lq-kaart:rgba(47,191,113,0.2);
  --lq-kaart2:rgba(205,33,42,0.14);--lq-tafel-a:rgba(47,191,113,0.72);
  --lq-tafel-b:rgba(205,33,42,0.62)}
 html body[data-liquid-thema="es"]{--lq-a:#ffc400;--lq-b:#c60b1e;--lq-glow:#ffe08a;
  --lq-bg1:#3d1503;--lq-bg2:#1a0701;--lq-dim:#fde8c9;--lq-tekst:#fff7ea;
  --lq-gloed-a:rgba(255,196,0,0.6);--lq-gloed-b:rgba(198,11,30,0.52);
  --lq-gloed-c:rgba(255,224,138,0.34);--lq-kaart:rgba(255,196,0,0.2);
  --lq-kaart2:rgba(198,11,30,0.14);--lq-tafel-a:rgba(255,196,0,0.72);
  --lq-tafel-b:rgba(198,11,30,0.62)}
 html body[data-liquid-thema="eng"]{--lq-a:#ff6b6b;--lq-b:#ce1124;--lq-glow:#ffd7d7;
  --lq-bg1:#3d0a12;--lq-bg2:#1a0408;--lq-dim:#ffe1e1;--lq-tekst:#fff5f5;
  --lq-gloed-a:rgba(255,107,107,0.6);--lq-gloed-b:rgba(206,17,36,0.52);
  --lq-gloed-c:rgba(255,215,215,0.34);--lq-kaart:rgba(255,107,107,0.2);
  --lq-kaart2:rgba(206,17,36,0.14);--lq-tafel-a:rgba(255,107,107,0.72);
  --lq-tafel-b:rgba(206,17,36,0.62)}
 html body[data-liquid-thema="us"]{--lq-a:#5b8cff;--lq-b:#b22234;--lq-glow:#c9d9ff;
  --lq-bg1:#131f4d;--lq-bg2:#070d26;--lq-dim:#dbe4ff;--lq-tekst:#f5f7ff;
  --lq-gloed-a:rgba(91,140,255,0.6);--lq-gloed-b:rgba(178,34,52,0.52);
  --lq-gloed-c:rgba(201,217,255,0.34);--lq-kaart:rgba(91,140,255,0.2);
  --lq-kaart2:rgba(178,34,52,0.14);--lq-tafel-a:rgba(91,140,255,0.72);
  --lq-tafel-b:rgba(178,34,52,0.62)}
 html body[data-liquid-thema="br"]{--lq-a:#ffdf00;--lq-b:#009739;--lq-glow:#fff3a3;
  --lq-bg1:#0a3d1e;--lq-bg2:#041a0d;--lq-dim:#fef9c3;--lq-tekst:#fefce8;
  --lq-gloed-a:rgba(255,223,0,0.6);--lq-gloed-b:rgba(0,151,57,0.52);
  --lq-gloed-c:rgba(255,243,163,0.34);--lq-kaart:rgba(255,223,0,0.2);
  --lq-kaart2:rgba(0,151,57,0.14);--lq-tafel-a:rgba(255,223,0,0.72);
  --lq-tafel-b:rgba(0,151,57,0.62)}
 html body[data-liquid-thema="jp"]{--lq-a:#ff6b81;--lq-b:#bc002d;--lq-glow:#ffd0d8;
  --lq-bg1:#3d0a18;--lq-bg2:#1a040b;--lq-dim:#ffe1e6;--lq-tekst:#fff5f7;
  --lq-gloed-a:rgba(255,107,129,0.6);--lq-gloed-b:rgba(188,0,45,0.52);
  --lq-gloed-c:rgba(255,208,216,0.34);--lq-kaart:rgba(255,107,129,0.2);
  --lq-kaart2:rgba(188,0,45,0.14);--lq-tafel-a:rgba(255,107,129,0.72);
  --lq-tafel-b:rgba(188,0,45,0.62)}
 html body[data-liquid-thema="gr"]{--lq-a:#4db2ff;--lq-b:#0d5eaf;--lq-glow:#c9e8ff;
  --lq-bg1:#0a2c52;--lq-bg2:#041426;--lq-dim:#dbeafe;--lq-tekst:#eff6ff;
  --lq-gloed-a:rgba(77,178,255,0.6);--lq-gloed-b:rgba(13,94,175,0.52);
  --lq-gloed-c:rgba(201,232,255,0.34);--lq-kaart:rgba(77,178,255,0.2);
  --lq-kaart2:rgba(13,94,175,0.14);--lq-tafel-a:rgba(77,178,255,0.72);
  --lq-tafel-b:rgba(13,94,175,0.62)}
 html body[data-liquid-thema="se"]{--lq-a:#fecc02;--lq-b:#006aa7;--lq-glow:#ffec8a;
  --lq-bg1:#0a3552;--lq-bg2:#041826;--lq-dim:#fef3c7;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(254,204,2,0.6);--lq-gloed-b:rgba(0,106,167,0.52);
  --lq-gloed-c:rgba(255,236,138,0.34);--lq-kaart:rgba(254,204,2,0.2);
  --lq-kaart2:rgba(0,106,167,0.14);--lq-tafel-a:rgba(254,204,2,0.72);
  --lq-tafel-b:rgba(0,106,167,0.62)}
 html body[data-liquid-thema="ie"]{--lq-a:#169b62;--lq-b:#ff883e;--lq-glow:#b9f4d2;
  --lq-bg1:#0a3320;--lq-bg2:#04170e;--lq-dim:#d1fae5;--lq-tekst:#ecfdf5;
  --lq-gloed-a:rgba(22,155,98,0.6);--lq-gloed-b:rgba(255,136,62,0.52);
  --lq-gloed-c:rgba(185,244,210,0.34);--lq-kaart:rgba(22,155,98,0.2);
  --lq-kaart2:rgba(255,136,62,0.14);--lq-tafel-a:rgba(22,155,98,0.72);
  --lq-tafel-b:rgba(255,136,62,0.62)}
 html body[data-liquid-thema="ua"]{--lq-a:#ffd700;--lq-b:#0057b7;--lq-glow:#fff0a3;
  --lq-bg1:#0a2c52;--lq-bg2:#041426;--lq-dim:#fef3c7;--lq-tekst:#fffbeb;
  --lq-gloed-a:rgba(255,215,0,0.6);--lq-gloed-b:rgba(0,87,183,0.52);
  --lq-gloed-c:rgba(255,240,163,0.34);--lq-kaart:rgba(255,215,0,0.2);
  --lq-kaart2:rgba(0,87,183,0.14);--lq-tafel-a:rgba(255,215,0,0.72);
  --lq-tafel-b:rgba(0,87,183,0.62)}
 html body{background:
  radial-gradient(ellipse 95% 58% at 50% -8%,var(--lq-gloed-a),transparent 66%),
  radial-gradient(ellipse 75% 48% at 112% 106%,var(--lq-gloed-b),transparent 62%),
  radial-gradient(ellipse 65% 42% at -12% 82%,var(--lq-gloed-c),transparent 62%),
  radial-gradient(ellipse 55% 36% at 88% 30%,var(--lq-gloed-c),transparent 64%),
  linear-gradient(180deg,var(--lq-bg1),var(--lq-bg2))!important;
  color:var(--lq-tekst)!important}

 /* ---------- Liquid glass: kaarten, balken, tegels ---------- */
 html body .card,html body .brand,html body #codeBar,html body .tabs,
 html body #reactBar,html body #selCtaBalk{
  background:linear-gradient(150deg,rgba(255,255,255,.2),var(--lq-kaart) 42%,var(--lq-kaart2) 78%,rgba(255,255,255,.07))!important;
  border:1px solid rgba(255,255,255,.34)!important;border-radius:24px!important;
  backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.1),
   inset 1px 0 0 rgba(255,255,255,.16),0 18px 40px rgba(0,0,0,.42)!important}
 html body .player,html body .game-tile,html body .game-stage,
 html body .question-card,html body .ux-preview,html body .vb-strip{
  background:linear-gradient(150deg,rgba(255,255,255,.16),var(--lq-kaart2) 60%,rgba(255,255,255,.05))!important;
  border:1px solid rgba(255,255,255,.26)!important;border-radius:18px!important;
  backdrop-filter:blur(12px) saturate(170%);-webkit-backdrop-filter:blur(12px) saturate(170%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 10px 24px rgba(0,0,0,.34)!important}
 html body input,html body select{
  background:rgba(0,0,0,.32)!important;color:var(--lq-tekst)!important;
  border:1px solid rgba(255,255,255,.3)!important;border-radius:16px!important;
  box-shadow:inset 0 2px 8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.18)!important}
 html body .hint,html body .note,html body .muted{color:var(--lq-dim)!important}
 html body .eyebrow{color:var(--lq-glow)!important}
 /* Primaire knoppen: thema-gradient met glans */
 /* Let op: alle :not() op één regel. Een regeleinde ertussen is
    een descendant-combinator: dan krijgt alles IN een knop
    (zoals de thema-previewbalken) de actieve themagradient. */
 html body button:not(.avatar-choice):not(.choice):not(.geo-choice):not(.tab):not(.ux-chip):not(.ux-swatch):not(.secondary):not(.ghost):not(.lq-thema){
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
 html body button.avatar-choice{
  background:linear-gradient(150deg,rgba(255,255,255,.15),var(--lq-kaart2))!important}
 html body button.avatar-choice.selected{
  background:linear-gradient(150deg,var(--lq-gloed-a),rgba(255,255,255,.14))!important}
 html body #setup button.avatar-choice.selected::after{content:none!important;display:none!important}
 html body #setup button.avatar-choice{min-height:78px;padding:7px 2px;border-radius:18px!important;
  background:linear-gradient(150deg,rgba(255,255,255,.12),rgba(255,255,255,.04))!important;
  border:1px solid rgba(255,255,255,.2)!important}
 html body #setup .avatar-choice .portrait{width:clamp(42px,11.5vw,56px);height:clamp(42px,11.5vw,56px)}
 html body #setup button.avatar-choice span{font-size:11px!important;color:var(--lq-tekst)!important}
 html body #setup button.avatar-choice.selected{
  background:linear-gradient(150deg,var(--lq-gloed-a),rgba(255,255,255,.14))!important;
  box-shadow:0 0 0 3px #fff,0 0 0 6px var(--lq-a),0 14px 30px rgba(0,0,0,.5)!important}
 @media (max-height:700px){
  html body #setup button.avatar-choice{min-height:64px}
  html body #setup .avatar-choice .portrait{width:38px;height:38px}
 }
 @media (max-height:600px){
  html body #setup button.avatar-choice{min-height:52px}
  html body #setup .avatar-choice .portrait{width:30px;height:30px}
 }
 /* Uiterlijk-karakterraster: NIET de startscherm-maten. De globale
    .avatar-grid{height:100%} + grid-template-rows:repeat(4,1fr)
    (één-scherm start) en tegels van 96px (selectie-laag) lieten de
    onderste rij (Drakentemmer t/m Zeemeermin) onder de kaart uit-
    steken; de kaartborder sneed door tegels/labels, ook na scrollen.
    Hier: natuurlijke hoogte, rijen op inhoud, kaart omsluit alles. */
 html body #panel-look #uxAvatars{height:auto!important;flex:none!important;
  min-height:0!important;overflow:visible!important;
  grid-template-rows:none!important;align-content:start!important}
 html body #panel-look #uxAvatars button.avatar-choice{
  min-height:78px;height:auto!important;padding:7px 2px;border-radius:18px!important}
 html body #panel-look #uxAvatars .avatar-choice .portrait{
  width:44px;height:44px}
 html body #panel-look #uxAvatars button.avatar-choice span{
  font-size:11px!important;color:var(--lq-tekst)!important}
 html body #panel-look .card,html body #panel-look .setting-section{
  overflow:visible!important}

 /* ---------- Lobby mag scrollen, balken altijd bereikbaar ---------- */
 html body[data-inroom]:not([data-ingame]) #lobby{
  overflow-y:auto!important;overscroll-behavior:contain;
  -webkit-overflow-scrolling:touch;scrollbar-width:none;
  /* Content scrollt onder de vaste balken door en blijft aan het
     einde volledig bereikbaar: balkhoogte + marge als padding. */
  padding-bottom:calc(var(--lq-balken-hoogte,124px) + 16px);
  scroll-padding-top:10px;scroll-padding-bottom:calc(var(--lq-balken-hoogte,124px) + 16px)}
 html body[data-inroom]:not([data-ingame]) #lobby .panel,
 html body[data-inroom]:not([data-ingame]) #lobby .card{scroll-margin-top:10px}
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
 /* Reactie- en tabbalk: echt fixed onderaan BINNEN de gemeten
    app-hoogte. top = --app-top + --app-hoogte - balkoffset, dus
    ook als Opera-balken bewegen blijven ze volledig zichtbaar en
    tikbaar, bovenaan de lobby en in de spellenbibliotheek.
    (In de scroll-flex scrollden ze mee weg: dat was de bug.)
    Hoogtes vast: tabbalk 58 + 6 marge, reactiebalk 54 + 6 gap. */
 html body{--lq-balken-hoogte:124px}
 html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
  position:fixed!important;left:10px;right:10px;max-width:620px;margin:0 auto;
  z-index:55;box-sizing:border-box}
 html body[data-inroom] .tabs{height:58px;padding:4px;gap:6px;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 64px)}
 html body[data-inroom] button.tab{min-height:0!important;height:100%}
 html body[data-inroom] #reactBar{height:54px;padding:3px;gap:6px;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 124px)}
 html body[data-inroom] #reactBar button{min-height:0!important;height:100%}
 /* Reactiebalk volgt ALTIJD het actieve thema, op elk scherm.
    Hij bleef donkerbruin op Uiterlijk (oude bruine knopstijl uit
    de selectie-laag + zwakke kaarttint): nu expliciete thema-
    gradient op balk én knoppen, dus oranje bij oranje en mee
    omkleurend bij elk thema, ook na terugwisselen. */
 html body #reactBar{
  background:linear-gradient(150deg,var(--lq-gloed-a),var(--lq-kaart) 55%,var(--lq-gloed-b))!important;
  border:1px solid rgba(255,255,255,.4)!important}
 html body #reactBar button{
  background:linear-gradient(150deg,rgba(255,255,255,.34),rgba(255,255,255,.12))!important;
  border:1px solid rgba(255,255,255,.42)!important;color:#fff!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 6px 16px rgba(0,0,0,.32)!important}
 /* In een spel: tabbalk weg, reactiebalk alleen onderaan vast;
    het spelscherm houdt er ruimte voor vrij (één scherm). */
 html body[data-ingame] .tabs{display:none!important}
 html body[data-ingame] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 60px)}
 html body[data-ingame] #lobby{padding-bottom:66px}
 /* Buiten een kamer bestaan de balken niet op het startscherm */
 html body:not([data-inroom]) .tabs{display:none!important}
 /* Code/Deel/Verlaten-rij staat buiten het scrollgebied, vast
    onder de codebalk in de shell: scrollen kan er nooit onder
    schuiven of koppen afsnijden. */
 html body #codeBar{order:0}
 html body #lqLobbyKop{flex:none;order:1;padding:7px 10px;text-align:left}
 html body #lobby,html body #setup{order:2}
 html body #lqLobbyKop .topbar{display:none}
 html body #lqLobbyKop .eyebrow{display:none}
 html body #lqLobbyKop .status{justify-content:flex-start;margin:1px 0 0;font-size:11px}
 html body:not([data-inroom]) #lqLobbyKop{display:none!important}
 html body[data-ingame] #lqLobbyKop{display:none!important}
 /* Terug naar start: huis-knop links in de codebalk, altijd
    bereikbaar (lobby én spel), ruim tikdoel. */
 html body #lqStartKnop{flex:none;width:48px;min-width:48px;height:44px;
  min-height:44px;padding:0;font-size:21px;line-height:1}
 /* Bevestiging bij kamer verlaten: overlay binnen gemeten hoogte */
 #lqStartOverlay{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:var(--app-hoogte,100svh);z-index:80;display:none;
  align-items:center;justify-content:center;padding:18px;
  background:rgba(8,4,1,.66);backdrop-filter:blur(8px);
  -webkit-backdrop-filter:blur(8px)}
 #lqStartOverlay.lq-open{display:flex}
 #lqStartKaart{max-width:380px;width:100%;padding:20px!important;text-align:center}
 #lqStartKaart h2{margin:0 0 8px;font-size:20px}
 #lqStartKaart .actions{display:grid;grid-template-columns:1fr;gap:9px;margin-top:14px}
 #lqStartKaart button{min-height:54px;font-size:16px}
 /* Startscherm-CTA's: iets meer lucht boven de onderrand,
    nog steeds fixed binnen de gemeten hoogte. */
 html body #selCtaBalk{bottom:auto;top:calc(var(--app-top,0px) + var(--app-hoogte,100dvh) - 92px)}
 html body #setup{padding-bottom:90px}
 @media (max-height:640px){html body #setup{padding-bottom:84px}}

 /* ---------- De tafel: samen aan één tafel ---------- */
 #lqTafelKaart{padding:12px!important}
 /* Laadstatus: geen leeg tafelblad als tussenstand, maar een
    rustige "Verbinden…"-melding tot de eerste kamerstate er is. */
 #lqTafelKaart.lq-laden #lqTafel{opacity:.55}
 #lqTafelKaart.lq-laden #lqTafelBlad{animation:lqPuls 1.2s ease-in-out infinite alternate}
 @keyframes lqPuls{from{filter:brightness(.85)}to{filter:brightness(1.12)}}
 @media (prefers-reduced-motion:reduce){
  #lqTafelKaart.lq-laden #lqTafelBlad{animation:none}}
 #lqTafelKaart h2{font-size:17px;margin:0 0 2px}
 #lqTafel{position:relative;height:376px;margin:30px 4px 30px;overflow:hidden}
 /* Blad kleiner dan de stoelenkring: labels vallen erbuiten.
    Glasachtig: transparante thema-gradient + blur + glans,
    geen vlak dekkend oranje meer. */
 #lqTafelBlad{position:absolute;left:22%;right:22%;top:24%;bottom:24%;
  border-radius:50%;
  background:radial-gradient(ellipse at 50% 34%,rgba(255,255,255,.42),rgba(255,255,255,.1) 52%,rgba(0,0,0,.22)),
   linear-gradient(160deg,var(--lq-tafel-a),var(--lq-tafel-b));
  border:2px solid rgba(255,255,255,.55);
  backdrop-filter:blur(10px) saturate(170%);-webkit-backdrop-filter:blur(10px) saturate(170%);
  box-shadow:inset 0 3px 0 rgba(255,255,255,.6),inset 0 -18px 34px rgba(0,0,0,.38),
   0 24px 44px rgba(0,0,0,.5)}
 #lqTafelMidden{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  text-align:center;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.5);width:56%}
 #lqTafelMidden .lq-code{font-size:30px;font-weight:900;letter-spacing:7px}
 #lqTafelMidden .lq-sub{font-size:12px;font-weight:700;opacity:.95}
 #lqTafelDeel{margin-top:7px;min-height:46px;padding:7px 14px;font-size:14px}
 .lq-stoel{position:absolute;transform:translate(-50%,-50%);width:min(88px,25%);
  text-align:center;z-index:2;display:flex;flex-direction:column;
  align-items:center;gap:3px}
 /* Bovenste stoelen: label BOVEN het portret, dus buiten het blad
    in plaats van eroverheen richting tafelmitten. */
 .lq-stoel.lq-boven{flex-direction:column-reverse}
 /* Zijstoelen schuiven iets naar binnen zodat labels niet
    tegen/over de kaartrand vallen */
 .lq-stoel.lq-rechts{transform:translate(-68%,-50%)}
 .lq-stoel.lq-links{transform:translate(-32%,-50%)}
 .lq-label{max-width:100%;padding:3px 7px;border-radius:12px;
  background:rgba(10,6,2,.62);border:1px solid rgba(255,255,255,.28);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  box-shadow:0 6px 16px rgba(0,0,0,.4)}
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
 .lq-naam{font-size:12px;font-weight:850;line-height:1.15;color:#fff;
  text-shadow:0 1px 5px rgba(0,0,0,.7);overflow-wrap:anywhere;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 .lq-punten{font-size:11px;font-weight:750;line-height:1.25;color:var(--lq-glow)}
 .lq-punten .lq-score{white-space:nowrap}
 /* Veel spelers (tot 12): portretten en labels compacter zodat
    niets overlapt, ook niet met lange namen. */
 #lqTafel.lq-veel .lq-stoel{width:76px}
 #lqTafel.lq-veel .lq-portret{width:44px;height:44px}
 #lqTafel.lq-veel .lq-label{max-width:80px;padding:2px 5px}
 #lqTafel.lq-veel .lq-naam{font-size:11px}
 #lqTafel.lq-veel .lq-punten{font-size:10px}
 .lq-stoel.lq-vrij .lq-portret{background:rgba(255,255,255,.06);
  border:2px dashed rgba(255,255,255,.45);box-shadow:none;
  display:grid;place-items:center;font-size:24px;color:rgba(255,255,255,.75)}
 .lq-stoel.lq-vrij .lq-naam{color:var(--lq-dim);font-weight:700}

 /* ---------- Thema-keuze met preview ---------- */
 #uxThemas{display:grid!important;grid-template-columns:1fr 1fr;gap:9px}
 .lq-thema-groep{grid-column:1/-1;font-weight:900;font-size:14px;letter-spacing:.4px;color:var(--lq-glow);margin-top:6px}
 /* Elke previewkaart draagt haar EIGEN themakleuren in
    --lq-eigen-a/b (inline per kaart gezet): kaart én preview-
    balken blijven dus altijd de eigen kleur tonen, ongeacht
    welk thema actief is. */
 html body button.lq-thema{min-height:92px!important;padding:10px!important;text-align:left;
  border-radius:20px!important;position:relative;overflow:hidden;
  background:linear-gradient(150deg,var(--lq-eigen-a),var(--lq-eigen-b))!important;
  border:2px solid rgba(255,255,255,.35)!important;color:#fff!important;
  text-shadow:0 1px 4px rgba(0,0,0,.55);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 12px 26px rgba(0,0,0,.4)!important}
 html body button.lq-thema .lq-thema-naam{display:block;font-size:15px;font-weight:900}
 html body button.lq-thema .lq-mini{display:flex;gap:5px;margin-top:9px}
 html body button.lq-thema .lq-mini i{display:block;height:16px;flex:1;border-radius:7px;
  border:1px solid rgba(255,255,255,.55)}
 html body button.lq-thema .lq-mini i.lq-mini-kaart{
  background:linear-gradient(150deg,rgba(255,255,255,.55),rgba(255,255,255,.18))!important}
 html body button.lq-thema .lq-mini i.lq-mini-knop{flex:1.6;
  background:linear-gradient(90deg,var(--lq-eigen-a),var(--lq-eigen-b))!important}
 html body button.lq-thema .lq-mini i.lq-mini-accent{background:var(--lq-eigen-b)!important}
 html body button.lq-thema.gekozen{
  background:linear-gradient(150deg,var(--lq-eigen-a),var(--lq-eigen-b))!important;border-color:#fff!important;transform:scale(1.03);
  box-shadow:0 0 0 3px #fff,0 0 0 6px rgba(0,0,0,.65),0 16px 32px rgba(0,0,0,.5)!important}
 html body button.lq-thema.gekozen::after{content:"✓";position:absolute;top:7px;right:9px;
  width:25px;height:25px;display:grid;place-items:center;border-radius:50%;
  background:#fff;color:#10121b;font-size:15px;font-weight:900}
 @media (prefers-reduced-motion:reduce){
  html body .card,html body .tabs,html body #reactBar{backdrop-filter:none;-webkit-backdrop-filter:none}
  html body button.lq-thema.gekozen{
  background:linear-gradient(150deg,var(--lq-eigen-a),var(--lq-eigen-b))!important;transform:none}}
 body[data-effects="off"] .card,body[data-effects="off"] .tabs,
 body[data-effects="off"] #reactBar{backdrop-filter:none;-webkit-backdrop-filter:none}

 /* ---------- Herstelronde s: screenshot-bugs Frank+Michelle ---------- */
 /* Spelerskaarten: naam nooit verticaal/afgekapt, meta+score binnen kaart */
 html body #players,html body #scores{grid-template-columns:minmax(0,1fr)!important}
 html body .player{flex-wrap:wrap;overflow:hidden;min-width:0}
 html body .player-name{flex:1 1 90px;min-width:90px;white-space:normal!important;
  overflow-wrap:break-word!important;word-break:normal!important}
 html body .player-meta{flex:0 1 auto;white-space:normal!important;text-align:right}
 html body .player .score{flex:none;white-space:nowrap}
 /* Codebalk: top-2 namen kapt af ("Fr…") -> weg, code+knoppen ruim */
 html body #cbTop{display:none!important}
 html body #codeBar{justify-content:flex-start}
 html body #cbCode{flex:1;text-align:left;font-size:15px}
 /* Tabbalk: 4 gelijke tabs, Leader altijd zichtbaar */
 html body .tabs{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))}
 html body button.tab{font-size:12.5px;padding:6px 2px;white-space:nowrap}
 html body #adminTab{display:block!important}
 html body:not([data-host]) #panel-admin .card{position:relative}
 /* Tekenspel: hulpmiddelen volledig boven reactiebalk, canvas krimpt mee */
 html body[data-ingame] #gameContent{padding-bottom:8px}
 html body #drawCanvas{max-height:34dvh}
 html body .es-tekenrij,html body #gameContent .setting-row{flex:none}
 html body[data-ingame] .live-score{font-size:12px;padding:4px 10px}
 html body .es-spelkop .eyebrow{white-space:normal!important;text-overflow:clip!important}
 /* Bibliotheek: rijke spelkaarten met vaste illustratie, scrollen mag */
 html body #esSpelRaster{grid-template-columns:repeat(2,minmax(0,1fr))!important;
  grid-template-rows:none!important;gap:10px;align-content:start}
 html body .game-tile.lq-spelkaart{flex-direction:column;align-items:stretch;
  padding:0!important;overflow:hidden;min-height:0!important;text-align:left}
 .lq-spelbeeld{display:block;width:100%;height:104px}
 .lq-spelbeeld svg{width:100%;height:100%;display:block}
 .lq-speltekst{padding:9px 11px 11px;display:flex;flex-direction:column;gap:3px}
 .lq-speltekst h3{font-size:16px!important;margin:0!important;line-height:1.15}
 .lq-speltekst p{display:block!important;font-size:12.5px!important;line-height:1.35;
  color:var(--lq-dim)!important;margin:0!important;-webkit-line-clamp:none!important}
 .lq-spelmeta{font-size:11px;font-weight:800;letter-spacing:.4px;color:var(--lq-glow)}
 @media (max-width:380px){.lq-spelbeeld{height:88px}}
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
   const kaart=t=>
    `<button type="button" class="lq-thema" data-lq-thema="${t.id}" `+
    `style="--lq-eigen-a:${t.a};--lq-eigen-b:${t.b}" `+
    `aria-label="Thema ${t.naam}">`+
    `<span class="lq-thema-naam">${t.naam}</span>`+
    `<span class="lq-mini"><i class="lq-mini-kaart"></i>`+
    `<i class="lq-mini-knop"></i><i class="lq-mini-accent"></i></span></button>`;
   doos.innerHTML=
    `<div class="lq-thema-groep">🎨 Kleuren</div>`+
    THEMAS.filter(t=>t.groep!=="land").map(kaart).join("")+
    `<div class="lq-thema-groep">🌍 Landen</div>`+
    THEMAS.filter(t=>t.groep==="land").map(kaart).join("");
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

 // ---------- Vaste balken uit het scrollgebied halen ----------
 // Hero (code/Deel/Verlaten), tabbalk en reactiebalk zaten in de
 // scrollende #lobby: balken scrollden mee weg en koppen schoven
 // onder de bovenbalk. Nu: hero vast in de shell boven het
 // scrollgebied, balken fixed onderaan (zie CSS hierboven).
 try{
  const main=document.querySelector("main");
  const lobby=$("lobby");
  const hero=lobby?.querySelector?.(":scope > .card.hero");
  if(main&&lobby&&hero&&hero.parentNode===lobby){
   hero.id="lqLobbyKop";
   main.insertBefore(hero,lobby);
  }
  const tabs=document.querySelector(".tabs");
  if(main&&tabs&&tabs.parentNode!==main)main.appendChild(tabs);
  const react=$("reactBar");
  if(main&&react&&react.parentNode!==main)main.appendChild(react);
 }catch(e){}

 // ---------- Terug naar de startpagina ----------
 // Huis-knop linksboven in de codebalk. In een kamer eerst
 // bevestigen (je verlaat de kamer echt), buiten een kamer
 // direct naar start. Naam/karakter op het startscherm blijven
 // staan; de kamerstate wordt netjes opgeruimd via Verlaten.
 try{
  const codeBar=$("codeBar");
  const startKnop=el("button","","🏠");
  startKnop.type="button";startKnop.id="lqStartKnop";
  startKnop.setAttribute?.("aria-label","Terug naar de startpagina");
  startKnop.title="Terug naar de startpagina";
  if(codeBar)codeBar.prepend(startKnop);
  const overlay=el("div");overlay.id="lqStartOverlay";
  overlay.innerHTML=`<div class="card" id="lqStartKaart" role="dialog" aria-modal="true">
   <h2>🏠 Terug naar start?</h2>
   <p class="hint">Je verlaat deze kamer. Je naam en karakter blijven bewaard op de startpagina.</p>
   <div class="actions">
    <button type="button" id="lqStartJa">Ja, naar de startpagina</button>
    <button type="button" class="secondary" id="lqStartNee">Blijf in de kamer</button>
   </div></div>`;
  document.body.appendChild(overlay);
  const inKamer=()=>document.body.hasAttribute?.("data-inroom");
  function toonStart(){
   overlay.classList.remove("lq-open");
   qsa(".es-overlay.es-open").forEach(o=>o.classList.remove("es-open"));
   try{if(typeof restoreLobby==="function")restoreLobby()}catch(e){}
   const leave=$("leave");
   if(leave)leave.click();
   else{
    $("lobby")?.classList?.add("hidden");
    $("setup")?.classList?.remove("hidden");
   }
   document.body.removeAttribute?.("data-inroom");
   document.body.removeAttribute?.("data-ingame");
   const lobby=$("lobby");
   if(lobby)lobby.scrollTop=0;
  }
  startKnop.onclick=()=>{
   if(inKamer())overlay.classList.add("lq-open");
   else toonStart();
  };
  $("lqStartJa").onclick=toonStart;
  $("lqStartNee").onclick=()=>overlay.classList.remove("lq-open");
  overlay.onclick=ev=>{if(ev.target===overlay)overlay.classList.remove("lq-open")};
 }catch(e){}

 // ---------- De tafel in de lobby ----------
 const tafelKaart=el("div","card lq-laden");tafelKaart.id="lqTafelKaart";
 tafelKaart.innerHTML=`<h2>🍻 Samen aan tafel</h2>
  <p class="hint" id="lqTafelHint">Verbinden met de kamer…</p>
  <div id="lqTafel"><div id="lqTafelBlad"></div>
   <div id="lqTafelMidden"><div class="lq-code" id="lqTafelCode">····</div>
   <div class="lq-sub" id="lqTafelSub">Verbinden…</div>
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
  // Kring ruim buiten het blad (blad: 22%-78% x 24%-76%):
  // portret + label blijven zo buiten het tafelblad.
  return[50+36.5*Math.cos(hoek),50+34*Math.sin(hoek),Math.sin(hoek),Math.cos(hoek)];
 }
 function tekenTafel(d){
  const tafel=$("lqTafel");
  if(!tafel)return;
  qsa(".lq-stoel",tafel).forEach(n=>n.remove?.());
  const spelers=(d?.players||[]).slice(0,12);
  if(spelers.length){
   tafelKaart.classList.remove("lq-laden");
   const hint=$("lqTafelHint");
   if(hint)hint.textContent="Iedereen die binnenkomt, schuift hier aan.";
  }
  const stoelen=Math.min(12,Math.max(6,spelers.length+2));
  tafel.classList.toggle("lq-veel",stoelen>8);
  const code=(typeof room!=="undefined"&&room)||d?.code||"";
  const codeEl=$("lqTafelCode");
  if(codeEl)codeEl.textContent=code||"····";
  const sub=$("lqTafelSub");
  if(sub)sub.textContent=spelers.length===1
   ?"1 speler aan tafel · nodig vrienden uit"
   :spelers.length+" spelers aan tafel";
  for(let i=0;i<stoelen;i++){
   const[x,y,sin,cos]=stoelPositie(i,stoelen);
   const p=spelers[i];
   const stoel=el("div","lq-stoel");
   // Bovenste helft: label boven het portret (buiten het blad),
   // onderste helft: label eronder (ook buiten het blad).
   if(sin<-0.3)stoel.classList.add("lq-boven");
   if(cos>0.9)stoel.classList.add("lq-rechts");
   if(cos<-0.9)stoel.classList.add("lq-links");
   stoel.style.left=x+"%";stoel.style.top=y+"%";
   if(p){
    const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
     ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
    if(p.id===playerId)stoel.classList.add("lq-ik");
    if(!p.connected)stoel.classList.add("lq-offline");
    stoel.innerHTML=
     `<div class="lq-portret">${p.host?'<span class="lq-kroon">👑</span>':""}`+
     `${a&&typeof avatarSvg==="function"?avatarSvg(a):""}<span class="lq-dot"></span></div>`+
     `<div class="lq-label"><div class="lq-naam">${escapeHtml(p.name||"Speler")}${p.id===playerId?" (jij)":""}</div>`+
     `<div class="lq-punten">${p.host?"Partyleader · ":""}${p.connected?"Aan tafel":"Even weg"} · <span class="lq-score">${p.score||0} punten</span></div></div>`;
   }else{
    stoel.classList.add("lq-vrij");
    stoel.innerHTML=`<div class="lq-portret">+</div><div class="lq-label"><div class="lq-naam">Vrije stoel</div></div>`;
    stoel.setAttribute?.("aria-label","Vrije stoel, nodig een vriend uit");
   }
   tafel.appendChild(stoel);
  }
 }

 // ---------- Herstelronde s ----------
 // Focus + getypte tekst behouden tijdens rerenders (tekenspel:
 // toetsenbord klapte dicht zodra de tekenaar iets deed).
 try{
  const bewaarFocus=fn=>function(...args){
   const actief=document.activeElement;
   const id=actief?.id,waarde=actief?.value;
   const sel=actief?.selectionStart;
   const uit=fn.apply(this,args);
   if(id&&(id==="drawGuessInput"||id==="chatinput"||id==="estimateInput"||id==="xInput"||id==="zInput"||id==="reInput"||id==="rdZinInput"||id==="ftTekst"||id==="ftAntwoord"||id==="ftLinks"||id==="ftRechts"||id==="uxNaam"||id==="riHintInput"||id==="riRaadInput")){
    const nieuw=$(id);
    if(nieuw&&nieuw!==actief){
     if(waarde!=null&&!nieuw.value)nieuw.value=waarde;
     nieuw.focus?.({preventScroll:true});
     try{nieuw.setSelectionRange(sel,sel)}catch(e){}
    }
   }
   return uit;
  };
  renderGame=bewaarFocus(renderGame);
 }catch(e){}
 // Chat niet dupliceren bij reconnect (historie komt opnieuw binnen)
 try{
  const gezien=new Set();
  const basisMsg=addMessage;
  addMessage=function(m){
   const sleutel=(m.at||"")+"|"+(m.name||"")+"|"+(m.text||"");
   if(m.at&&gezien.has(sleutel))return;
   if(m.at)gezien.add(sleutel);
   basisMsg(m);
  };
 }catch(e){}
 // Host-status op body (Leader-tab altijd zichtbaar, inhoud alleen host)
 try{
  const basisHost=renderState;
  renderState=function(d){
   basisHost(d);
   const me=(d.players||[]).find(p=>p.id===playerId);
   document.body.toggleAttribute?.("data-host",!!me?.host);
   const admin=$("adminTab");
   if(admin)admin.classList.remove("hidden");
   let melding=$("lqLeaderMelding");
   const kaart=document.querySelector("#panel-admin .card");
   if(kaart&&!melding){
    melding=el("p","hint","👑 Alleen de partyleader kan hier instellingen wijzigen. Vraag de partyleader, of stem op het podium mee over het volgende spel!");
    melding.id="lqLeaderMelding";kaart.prepend(melding);
   }
   if(melding)melding.style.display=me?.host?"none":"block";
   // Niet-host: alle Leader-controls echt uit (niet alleen melding).
   // Navigatie/terug blijft werken om rond te kijken.
   if(kaart)kaart.querySelectorAll("button,input,select,textarea")
    .forEach(c=>{
     if(c.classList?.contains("ux-terug")||c.classList?.contains("ux-chip")
      ||c.closest?.(".es-segment"))return;
     c.disabled=!me?.host;
     if(!me?.host)c.title="Alleen de partyleader kan dit wijzigen";
     else if(c.title==="Alleen de partyleader kan dit wijzigen")c.title="";
    });
  };
 }catch(e){}
 // Spelkeuze: vaste illustratie (inline SVG, verandert nooit per
 // update, geen externe hotlinks) + herkenbare naam + uitleg + meta.
 try{
  const BEELD={
   higher:'<rect width="200" height="110" fill="#1d4ed8"/><rect x="30" y="55" width="34" height="45" rx="4" fill="#93c5fd"/><rect x="80" y="25" width="34" height="75" rx="4" fill="#fbbf24"/><text x="140" y="45" font-size="30">⬆️</text><text x="140" y="85" font-size="30">⬇️</text>',
   geo:'<rect width="200" height="110" fill="#0e7490"/><circle cx="100" cy="55" r="38" fill="#22d3ee"/><path d="M62 55h76M100 17c14 12 14 64 0 76M100 17c-14 12-14 64 0 76" stroke="#164e63" fill="none" stroke-width="3"/><text x="128" y="38" font-size="26">❓</text>',
   draw:'<rect width="200" height="110" fill="#fef3c7"/><rect x="35" y="15" width="95" height="80" rx="6" fill="#fff" stroke="#d6c48a"/><path d="M50 75c15-30 25 5 40-25" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/><text x="128" y="88" font-size="34">✏️</text>',
   estimate:'<rect width="200" height="110" fill="#065f46"/><circle cx="100" cy="55" r="40" fill="#fff"/><circle cx="100" cy="55" r="28" fill="#f87171"/><circle cx="100" cy="55" r="15" fill="#fff"/><circle cx="100" cy="55" r="6" fill="#dc2626"/><text x="142" y="35" font-size="24">🎯</text>',
   pano:'<rect width="200" height="110" fill="#0369a1"/><path d="M0 78 Q50 45 100 70 T200 62 V110 H0Z" fill="#22c55e"/><circle cx="165" cy="28" r="14" fill="#fde047"/><path d="M100 88c-14-16-20-26-20-36a20 20 0 1 1 40 0c0 10-6 20-20 36Z" fill="#ef4444"/><circle cx="100" cy="52" r="8" fill="#fff"/>',
   rekenen:'<rect width="200" height="110" fill="#7c3aed"/><text x="22" y="72" font-size="44" font-weight="bold" fill="#fff">7×8=</text><text x="150" y="72" font-size="44">⚡</text>',
   stroop:'<rect width="200" height="110" fill="#111827"/><text x="28" y="68" font-size="36" font-weight="bold" fill="#38bdf8">ROOD</text><circle cx="168" cy="55" r="17" fill="#ef4444"/>',
   spreuk:'<rect width="200" height="110" fill="#92400e"/><rect x="30" y="22" width="140" height="66" rx="8" fill="#fef3c7"/><text x="45" y="62" font-size="25" fill="#78350f">Wie het laatst…</text>',
   quiz:'<rect width="200" height="110" fill="#be185d"/><circle cx="100" cy="55" r="36" fill="#fbcfe8"/><text x="84" y="76" font-size="52" font-weight="bold" fill="#9d174d">?</text>',
   reflex:'<rect width="200" height="110" fill="#1f2937"/><rect x="82" y="12" width="36" height="86" rx="12" fill="#374151"/><circle cx="100" cy="32" r="11" fill="#ef4444"/><circle cx="100" cy="58" r="11" fill="#f59e0b"/><circle cx="100" cy="84" r="11" fill="#22c55e"/>',
   bluf:'<rect width="200" height="110" fill="#581c87"/><text x="62" y="82" font-size="64">🎭</text><text x="140" y="45" font-size="26">🤥</text>',
   waarschijnlijk:'<rect width="200" height="110" fill="#9a3412"/><circle cx="55" cy="45" r="17" fill="#fdba74"/><circle cx="100" cy="45" r="17" fill="#fca5a5"/><circle cx="145" cy="45" r="17" fill="#fde68a"/><text x="82" y="98" font-size="30">👉</text>',
   golf:'<rect width="200" height="110" fill="#0f766e"/><path d="M25 78a80 80 0 0 1 150 0" fill="none" stroke="#99f6e4" stroke-width="13"/><path d="M100 78 L138 34" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="78" r="9" fill="#fff"/>',
   zeg:'<rect width="200" height="110" fill="#1e40af"/><rect x="25" y="28" width="70" height="42" rx="14" fill="#fff"/><rect x="105" y="28" width="70" height="42" rx="14" fill="#bfdbfe"/><text x="48" y="60" font-size="24">💬</text><text x="128" y="60" font-size="24">💬</text><text x="88" y="98" font-size="22">🟰</text>',
   emoji:'<rect width="200" height="110" fill="#a16207"/><text x="30" y="72" font-size="42">🦁👑🌅</text>',
   wie:'<rect width="200" height="110" fill="#831843"/><circle cx="100" cy="58" r="34" fill="#f9a8d4"/><rect x="68" y="22" width="64" height="30" rx="6" fill="#fff"/><text x="90" y="47" font-size="26" font-weight="bold" fill="#831843">?</text>'
  };
  const INFO={
   higher:["Hoger of Lager","Welke is groter? Raad welke van de twee het hoogste getal heeft.","8 rondes · ±5 min"],
   geo:["Wereldraadsel","Herken de beroemde plek aan 3 steeds duidelijkere hints.","8 rondes · ±6 min"],
   draw:["Teken & Raad","Eén speler tekent live, de rest typt het woord. Zoals skribbl aan tafel!","5 rondes · ±8 min"],
   estimate:["Schat het!","Hoeveel denk je? Wie het dichtst bij het echte getal zit, wint.","8 rondes · ±5 min"],
   pano:["🌍 Waar ben ik?","Geo-raadspel: kijk rond in een 360°-foto en zet je pin op de wereldkaart. Max 5000 punten per ronde!","5 rondes · ±8 min"],
   rekenen:["Snelrekenen","Reken razendsnel uit. Sneller goed = meer punten.","8 rondes · ±3 min"],
   stroop:["Kleurenkwis","Zeg de kleur van de tekst, niet het woord dat er staat!","8 rondes · ±3 min"],
   spreuk:["Spreekwoorden afmaken","Maak het Nederlandse spreekwoord af voordat de tijd op is.","8 rondes · ±4 min"],
   quiz:["Weetjes-quiz","Vier antwoorden, één goed. Snel antwoorden loont.","8 rondes · ±4 min"],
   reflex:["Wachten op groen","Reactiespel: wacht op groen en klik meteen. Te vroeg = uit!","5 rondes · ±2 min"],
   bluf:["Blufquiz","Verzin een nep-antwoord en stem op het echte. Wie trapt er in jouw bluf?","5 rondes · ±8 min"],
   waarschijnlijk:["Meest waarschijnlijke…","Wie aan tafel past het beste bij de vraag? Stemmen maar!","6 rondes · ±5 min"],
   golf:["Golflengte","Eén hint, één slider: waar zit het geheime doel op de schaal?","6 rondes · ±6 min"],
   zeg:["Zeg hetzelfde","Schrijf één woord bij de categorie. Match met iemand = punten!","6 rondes · ±5 min"],
   emoji:["Emoji-raadsel","Raad de zin of film die deze emoji's uitbeelden.","8 rondes · ±4 min"],
   wie:["Wie ben ik?","Iedereen ziet wie jij bent, behalve jijzelf. Stel ja/nee-vragen!","4 rondes · ±8 min"]
  };
  qsa("#panel-games .game-tile").forEach(t=>{
   const knop=t.querySelector?.("button[id]");
   let id=t.dataset?.game||"";
   if(!id&&knop)id=({startHigher:"higher",startGeo:"geo",startDraw:"draw",
    startEstimate:"estimate",startPano:"pano"})[knop.id]
    ||knop.id.replace(/^start_?/,"").toLowerCase();
   const info=INFO[id];
   if(!info||t.dataset.lqKaart)return;
   t.dataset.lqKaart="1";t.classList.add("lq-spelkaart");
   const beeld=el("span","lq-spelbeeld");
   beeld.innerHTML=`<svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${info[0]}">${BEELD[id]||""}</svg>`;
   const tekst=el("div","lq-speltekst");
   tekst.innerHTML=`<h3>${info[0]}</h3><p>${info[1]}</p><span class="lq-spelmeta">👥 2–12 spelers · ${info[2]}</span>`;
   t.innerHTML="";t.append(beeld,tekst);
   if(knop)t.appendChild(knop);
  });
  // Admin-opties ook herkenbaar
  const admin=$("adminGame");
  if(admin)qsa("option",admin).forEach(o=>{if(INFO[o.value])o.textContent=INFO[o.value][0]});
 }catch(e){}

 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{tekenTafel(d);pasThemaToe()}catch(e){}
 };
 try{if(typeof state!=="undefined"&&state)tekenTafel(state)}catch(e){}
}
const LIQUID_JS="("+liquidClient.toString()+")();";
// ============================================================
// FEESTHAL ronde A: bugjacht-vervolg + onderzoeksideeën.
// Laatste laag vóór het eindblok (na liquid), script /ronde-a.js.
//
// 1. Timer-stapeling moeilijkheid × rustig logisch begrensd.
// 2. Score-uitleg per ronde (basis + dubbel/combo/comeback =
//    totaal), zodat de score-strip klopt met wat er echt bijkwam.
// 3. Niemand blijft hangen op een offline speler: is de hele
//    actieve pool weg (bijv. alleen de tekenaar is nog online,
//    of de golflengte-zender verdwijnt tijdens de hint), dan
//    gaat de fase/onthulling meteen door.
// 4. Verborgen stand tijdens het laatste avondspel: scores
//    geblurd tot het finale-podium, leiding-meldingen onderdrukt.
// 5. Gefaseerde Blufquiz-onthulling (blufs eerst, echt antwoord
//    als laatste) + offline-spelers grijs in ranglijsten.
// 6. Content erbij waar de banken dun waren (NL-humor,
//    Klazienaveen subtiel).
// Golflengte-steal en persoonlijke blufvragen zitten in
// feesthal-zaterdag.js resp. feesthal-features.js.
// ============================================================

// ---------- Content: dunne banken aanvullen ----------
BLUF.push(
["De hoofdstad van Friesland is ___ .","Leeuwarden"],
["Een voetbalwedstrijd duurt normaal ___ minuten.","negentig"],
["Het chemische symbool voor goud is ___ .","Au"],
["De langste dag van het jaar valt in de maand ___ .","juni"],
["Een bakkersdozijn telt ___ stuks.","dertien"],
["In een week zitten ___ uur.","168"],
["Een vlinder proeft met zijn ___ .","poten"],
["Het grootste orgaan van de mens is de ___ .","huid"],
["Een beagle uit Klazienaveen luistert naar de naam ___ .","Bruno"],
["Het mooiste dorp van de wereld heet volgens de Feesthal ___ .","Klazienaveen"],
["De eerste man op de maan heette ___ .","Neil Armstrong"]
);
WAARSCHIJNLIJK.push(
"Wie zou als eerste de karaokemicrofoon pakken?",
"Wie vergeet altijd de boodschappenlijst, maar komt met snacks thuis?",
"Wie wint een staring contest tegen Bruno de beagle?",
"Wie zou verdwalen tussen Klazienaveen en Zwartemeer?",
"Wie bestelt als eerste bitterballen voor de hele tafel?",
"Wie kan het beste een geheim bewaren tot na het toetje?",
"Wie zou per ongeluk de hele avond dezelfde grap herhalen?",
"Wie wordt als eerste herkend door de snackbar om de hoek?"
);
GOLF.push(
["Kattenmens","Hondenmens"],["Vroeg naar bed","Nachtbraker"],
["Bergen","Strand"],["Koffie","Thee"],["Stilte","Feest"],
["Thuisblijven","Op reis"],["Sparen","Uitgeven"],["Slaperig","Wakker"]
);
ZEG.push(
"Iets in de schuur","Een snack uit de frituur","Een plaats in Drenthe",
"Iets wat je in de regen draagt","Iets op een verjaardagstafel",
"Een dier dat in de sloot leeft","Iets wat Bruno zou stelen",
"Een liedje van vroeger"
);
EMOJI.push(
["🐶🌷🏡","Bruno thuis in Klazienaveen","Hond in de tuin","Beagle op vakantie","Tulpen plukken"],
["🍺🎲🃏","Bier en spelletjes aan tafel","Caféavond","Kaarten in de kroeg","Dobbelsteen gooien"],
["🚲🌧️💨","Fietsen door de regen","Storm op zee","Nat pak halen","Wind mee"],
["🧀🍷🕯️","Kaas en wijn bij kaarslicht","Kaasmarkt","Wijnproeverij","Romantisch diner"],
["🎤📻🌙","Geheime zender in de nacht","Radio luisteren","Karaokeavond","Nachtdienst"],
["🐄🌾🚜","Boerderij in het weiland","Koeien melken","Tractor rijden","Hooibalen stapelen"],
["🍟🥤🎉","Patatje op een feestje","Snacks halen","Frituuravond","Kinderfeestje"],
["🦉📚☕","Uil leest met koffie","Avondschool","Boekenclub","Nachtbraker"]
);
SPREUK.push(
["Wie niet waagt,","die niet wint"],
["Als het kalf verdronken is,","dempt men de put"],
["Een man een man,","een woord een woord"],
["Gedane zaken nemen geen","keer"],
["Honger maakt rauwe bonen","zoet"],
["Kleine potjes hebben grote","oren"],
["Na gedane arbeid is het goed","rusten"],
["Wie het onderste uit de kan wil,","krijgt het lid op de neus"]
);
WIE.push(
["🦫","Bever","Dier"],["🐌","Slak","Dier"],["🦥","Luiaard","Dier"],
["🎣","Visser","Beroep"],["🪂","Parachutespringer","Beroep"],
["🧙‍♀️","Heks","Personage"],["🛸","Ufo","Voorwerp"],
["🎠","Draaimolen","Plek"],["🍿","Popcorn","Eten"]
);

// ---------- Timer: moeilijkheid × rustig begrensd ----------
// Vroeger vermenigvuldigde alles: makkelijk (1,4×) + rustig (1,5×)
// maakte tekenen 189 seconden en moeilijk + rustig werd stiekem
// makkelijker dan normaal. Nu één logische tabel op de basistijd:
//   moeilijk 0,7× · normaal 1× · makkelijk 1,4×
//   + rustig: moeilijk 1× (tijdsdruk weg, rekenen blijft zwaarder)
//             normaal 1,5× · makkelijk 1,75× (plafond, geen 2,1×)
const RA_TIMER_FACTOR={
 makkelijk:{uit:1.4,aan:1.75},
 normaal:{uit:1,aan:1.5},
 moeilijk:{uit:0.7,aan:1},
};
FeesthalRoom.prototype.timer=function(id){
 const basis=clamp(this.data?.settings?.games?.[id]?.timer,5,600,DEFAULT_TIMERS[id]||40);
 const rij=RA_TIMER_FACTOR[this.data?.difficulty]||RA_TIMER_FACTOR.normaal;
 const factor=this.data?.rustig?rij.aan:rij.uit;
 return Math.max(5,Math.round(basis*factor));
};

// ---------- Wie moet er nog iets doen? (pool per spel/fase) ----------
function raPool(g){
 if(!g||g.id==="podium")return[];
 if(g.id==="draw")return g.guessers||[];
 if(g.id==="golf"&&g.fase==="hint")return[g.zenderId];
 if(g.id==="golf"&&g.fase==="raad")return(g.participants||[]).filter(x=>x!==g.zenderId);
 if(g.id==="golf"&&g.fase==="steal")return g.stealVoor||[];
 if(g.id==="duel"&&g.fase==="schrijf")return g.duelisten||[];
 if(g.id==="duel")return(g.participants||[]).filter(x=>!(g.duelisten||[]).includes(x));
 return g.participants||[];
}
function raKlaar(g,pid){
 if(g.id==="higher")return pid in (g.answers||{});
 if(g.id==="geo")return (g.rawPoints?.[pid]>0)||!!g.guesses?.[pid]?.[2];
 if(g.id==="estimate")return pid in (g.guesses||{});
 return !!g.guesses?.[pid];
}
// Kan de ronde door? Alleen verbonden spelers tellen; is de hele
// pool offline maar zit er nog iemand aan tafel, dan ook door
// (anders wacht iedereen op een timer van minuten).
function raKanDoor(room,g){
 if(!g||g.phase!=="playing"||g.revealed||g.pausedAt)return false;
 const pool=raPool(g);
 // Lege raadpool (bv. teams allemaal in A) is nooit "klaar":
 // anders onthult de ronde direct met het woord open en bloot.
 if(g.id==="draw"&&!pool.length)return false;
 const live=pool.filter(pid=>room.data.players[pid]?.connected);
 if(!live.length)return room.connectedIds().length>0;
 return live.every(pid=>raKlaar(g,pid));
}

const raBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data.game;
 if(g?.pausedAt)return; // tijdens pauze onthult er niets
 if(raKanDoor(this,g)&&!raPool(g).some(pid=>this.data.players[pid]?.connected)){
  // Hele pool weg (tekenaar alleen online, zender verdwenen, …):
  // meteen fase/onthulling door in plaats van timer uitzitten.
  await this.revealCurrent();
  return;
 }
 return raBaseAuto.call(this);
};

// ---------- Onthulling: score-uitleg + fase-doorcheck ----------
function raStandVerborgen(room){
 const av=room.data?.avond,g=room.data?.game;
 return !!(av?.active&&av.index+1>=av.queue.length&&g&&g.id!=="podium");
}
const raBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data.game;
 if(!g||g.revealed)return raBaseReveal.call(this);
 const voor={};
 for(const pid of Object.keys(this.data.players))voor[pid]=this.data.players[pid].score||0;
 // Verborgen stand: geen "X neemt de leiding over" in de chat
 // tijdens het laatste avondspel, dat verklapt de stand.
 const verberg=raStandVerborgen(this);
 const echteSay=this.meerSay;
 if(verberg)this.meerSay=function(tekst){
  if(/leiding/i.test(String(tekst)))return;
  return echteSay.call(this,tekst);
 };
 try{
  await raBaseReveal.call(this);
 }finally{
  if(verberg)delete this.meerSay;
 }
 if(g.revealed){
  // Score-uitleg: basis + bonussen = totaal. De strip toonde
  // alleen results.points en miste dubbel/combo/comeback,
  // waardoor er "1000 deze ronde" stond terwijl er 2500 bijkwam.
  g.scoreUitleg={};
  for(const pid of Object.keys(this.data.players)){
   const totaal=(this.data.players[pid].score||0)-(voor[pid]||0);
   const b=g.bonusUitleg?.[pid]||{};
   const dubbel=b.dubbel||0,combo=b.combo||0,comeback=b.comeback||0,steal=b.steal||0;
   g.scoreUitleg[pid]={
    basis:Math.max(0,totaal-dubbel-combo-comeback-steal),
    dubbel,combo,comboN:b.comboN||0,comeback,steal,totaal,
   };
  }
  return;
 }
 // Fase-overgang (bluf schrijf→stem, golf hint→raad/steal):
 // kan iedereen die nog moet al klaar zijn (iedereen schreef het
 // echte antwoord, steal-kandidaten zijn offline)? Dan meteen door.
 this._raDiepte=(this._raDiepte||0)+1;
 try{
  if(this._raDiepte<=3&&raKanDoor(this,this.data.game))await this.revealCurrent();
 }finally{
  this._raDiepte--;
 }
};

// Vangnet: na elk bericht (bijv. hervatten na pauze waarin iemand
// offline ging) alsnog door als iedereen die er is klaar is.
const raBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 const uit=await raBaseHandle.call(this,ws,raw);
 const g=this.data?.game;
 if(g&&raKanDoor(this,g)){
  await this.autoReveal();
  if(this.data.game!==g||g.revealed||g.fase)return this.commit();
 }
 return uit;
};

// ---------- Status: verborgen stand meesturen ----------
const raBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=raBaseState.call(this,viewerId);
 m.standVerborgen=raStandVerborgen(this);
 if(m.game&&m.standVerborgen)m.game.standVerborgen=true;
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-a.js ----------
function rondeAClient(){
 const st=document.createElement("style");
 st.textContent=`
 .player-offline{opacity:.55;filter:grayscale(.85)}
 .player-offline .player-name{text-decoration:underline dotted}
 .ra-weg{font-size:11px;font-weight:800;color:var(--muted);white-space:nowrap}
 .ra-banner{margin:8px 0;padding:9px 12px;border-radius:12px;background:#2a1a3a;border:1px solid #7a4a9a;color:#ecd9ff;font-weight:800;text-align:center}
 body[data-stand-verborgen="1"] .score,
 body[data-stand-verborgen="1"] .live-score,
 body[data-stand-verborgen="1"] .lq-score,
 body[data-stand-verborgen="1"] .podium-points{filter:blur(7px)}
 .ra-fase-verborgen{visibility:hidden}
 `;
 document.head.appendChild(st);

 const rustigWeergave=()=>document.body.dataset.effects==="off"
  ||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

 // Gefaseerde Blufquiz-onthulling: eerst de blufs (wie trapte
 // erin?), het echte antwoord als laatste klap. Alleen visueel;
 // de punten staan al vast. Rustige weergave = alles meteen.
 let raBlufSleutel="";
 function blufFase(g){
  if(!g||g.id!=="bluf"||!g.revealed||rustigWeergave())return;
  const sleutel=g.round+":"+(g.startedAt||"");
  if(sleutel===raBlufSleutel)return;
  const box=$("gameContent");
  const lijsten=box?.querySelectorAll?.("#zBox .players");
  if(!lijsten||lijsten.length<1)return;
  const opties=[...(lijsten[0].children||[])];
  if(opties.length<2)return;
  raBlufSleutel=sleutel;
  const echt=opties.find(r=>(r.textContent||"").includes("✅"));
  const blufs=opties.filter(r=>r!==echt);
  const kop=[...(box.querySelectorAll?.("#zBox .eyebrow")||[])]
   .find(e=>(e.textContent||"").startsWith("Het echte antwoord"));
  const uitslag=lijsten[1]||null;
  const strip=$("vbStrip");
  const verberg=el=>el?.classList?.add("ra-fase-verborgen");
  const toon=el=>el?.classList?.remove("ra-fase-verborgen");
  opties.forEach(verberg);verberg(kop);verberg(uitslag);verberg(strip);
  let stap=0;
  const volgorde=[...blufs,...(echt?[echt]:[])];
  const volgende=()=>{
   if(stap<volgorde.length){
    toon(volgorde[stap++]);
    setTimeout(volgende,650);
   }else{
    toon(kop);toon(uitslag);toon(strip);
   }
  };
  setTimeout(volgende,450);
 }

 const raBasisState=renderState;
 renderState=function(d){
  raBasisState(d);
  document.body.dataset.standVerborgen=d?.standVerborgen?"1":"0";
 };
 const raBasisGame=renderGame;
 renderGame=function(g){
  raBasisGame(g);
  if(!g)return;
  document.body.dataset.standVerborgen=g.standVerborgen?"1":"0";
  const box=$("gameContent");
  if(box&&g.standVerborgen&&!box.querySelector?.("#raStandBanner")){
   const b=document.createElement("div");
   b.id="raStandBanner";b.className="ra-banner";
   b.textContent="🙈 Finale! De stand blijft verborgen tot het podium…";
   box.prepend(b);
  }
  try{blufFase(g)}catch(e){}
 };
}
const RONDE_A_JS="("+rondeAClient.toString()+")();";
// ============================================================
// FEESTHAL ronde B: lobby als voorprogramma + UI-showlaag.
// Laatste laag vóór het eindblok (na ronde-a), script /ronde-b.js,
// scriptversie v.
//
// 1. Lobby-voorprogramma: join-pop (animatie + geluid) als er
//    iemand aanschuift, naamgenerator-spin op het startscherm,
//    ready-check per speler (host ziet wie klaar is en wie nog
//    niet), warming-up poll "Wie wint vanavond?" en lege stoelen
//    "nog plek voor X".
// 2. Onboarding in 3 seconden: per spel een voorbeeldkaart in de
//    bibliotheek (ⓘ op de tegel) en een korte voorbeeldstrip vóór
//    de eerste ronde. Geen regelschermen.
// 3. Onthullingschoreografie: spanningspauze, wie koos wat,
//    punten tellen op, rangbeweging (▲/▼/–), top-5 plus het
//    persoonlijke resultaat; superlatieven op het podium op basis
//    van echte stats (accuracy, beste ronde, langste reeks,
//    grootste stijger, publieksfavoriet uit de warming-up poll).
// 4. Instellingen als presets: Kort/Klassiek/Marathon plus tempo,
//    pittigheid, geluid en thema op één scherm; geavanceerd
//    (bestaande accordeon) eronder.
// 5. Toegankelijkheid: selectie onmiskenbaar (vorm + kleur +
//    label, nooit alleen kleur), contrast, focus-ringen en
//    reduced-motion (media query + effecten-uit) overal gerespecteerd.
// Eén-scherm spelschermen, lobby met vaste balken en de gemeten
// hoogte blijven zoals ze waren: deze laag voegt compacte strips
// en overlays toe en laat interne lijsten scrollen.
// ============================================================

// ---------- Server: voorprogramma-state ----------
function rbData(room){
 if(!room.data.rb)room.data.rb={ready:{},poll:{},preset:null,
  tempo:"normaal",pittigheid:"normaal",avondAantal:5,stats:{},pollUitslag:null};
 return room.data.rb;
}
function rbPollTelling(room){
 const telling={};
 for(const doel of Object.values(rbData(room).poll||{}))
  if(room.data.players[doel])telling[doel]=(telling[doel]||0)+1;
 return telling;
}
const RB_PRESETS={
 kort:{naam:"Kort",avond:3,rondes:0.6,minRondes:3},
 klassiek:{naam:"Klassiek",avond:5,rondes:1,minRondes:1},
 marathon:{naam:"Marathon",avond:7,rondes:1.5,minRondes:1},
};
const RB_TEMPO={rustig:"Rustig",normaal:"Normaal",snel:"Snel"};
const RB_PITTIG={mild:"Mild",normaal:"Normaal",pittig:"Pittig"};

function rbPasPresetToe(room,p){
 const rb=rbData(room);
 const preset=RB_PRESETS[p.preset]?p.preset:(rb.preset||"klassiek");
 const tempo=RB_TEMPO[p.tempo]?p.tempo:rb.tempo;
 const pittigheid=RB_PITTIG[p.pittigheid]?p.pittigheid:rb.pittigheid;
 rb.preset=preset;rb.tempo=tempo;rb.pittigheid=pittigheid;
 rb.avondAantal=RB_PRESETS[preset].avond;
 // Pittigheid = bestaande moeilijkheid (tijd + zwaarte rekenwerk).
 room.data.difficulty={mild:"makkelijk",normaal:"normaal",pittig:"moeilijk"}[pittigheid];
 // Tempo rustig loopt via de bestaande rustige timers (logisch
 // begrensd in ronde A); snel kort de basistimers in. Zo stapelt
 // er niets dubbel.
 room.data.rustig=tempo==="rustig";
 const timerFactor=tempo==="snel"?0.75:1;
 for(const id of ALL_GAME_IDS){
  const cfg=room.data.settings.games[id]||{};
  room.data.settings.games[id]={...cfg,
   timer:Math.max(5,Math.round((DEFAULT_TIMERS[id]||40)*timerFactor)),
   rounds:Math.max(RB_PRESETS[preset].minRondes,
    Math.min(20,Math.round((ROUNDS[id]||5)*RB_PRESETS[preset].rondes))),
   mode:cfg.mode==="teams"?"teams":"individual",teams:cfg.teams||{}};
 }
 room.meerSay?.(`⚙️ Preset ${RB_PRESETS[preset].naam} · tempo ${RB_TEMPO[tempo].toLowerCase()} · ${RB_PITTIG[pittigheid].toLowerCase()} · avond van ${rb.avondAantal} spellen.`);
}

const rbBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment?.()?.id;
 const me=id?this.data?.players?.[id]:null;
 if(p&&me&&["rbReady","rbPoll","rbPreset"].includes(p.type)){
  const rb=rbData(this);
  const inLobby=!this.data.game||this.data.game.id==="podium";
  if(p.type==="rbReady"&&inLobby){
   rb.ready[id]=p.value===undefined?!rb.ready[id]:!!p.value;
   return this.commit();
  }
  if(p.type==="rbPoll"&&inLobby&&this.data.players[p.targetId]){
   rb.poll[id]=p.targetId;
   return this.commit();
  }
  if(p.type==="rbPreset"&&me.host){
   rbPasPresetToe(this,p);
   return this.commit();
  }
  return; // niet toegestaan (geen host / spel loopt): stil negeren
 }
 const voorGame=this.data?.game||null;
 const uit=await rbBaseHandle.call(this,ws,raw);
 const g=this.data?.game;
 // Spel start vanuit lobby/podium: ready-check reset, de
 // warming-up poll wordt bewaard als publieksfavoriet-materiaal.
 if(g&&g.id!=="podium"&&g!==voorGame&&(!voorGame||voorGame.id==="podium")){
  const rb=rbData(this);
  if(Object.keys(rb.poll).length)rb.pollUitslag=rbPollTelling(this);
  rb.ready={};rb.poll={};
  return this.commit();
 }
 return uit;
};

// ---------- Server: onthulling (wie koos wat + rangbeweging) ----------
function rbRangen(room){
 const gesorteerd=Object.values(room.data.players)
  .sort((a,b)=>(b.score||0)-(a.score||0)||String(a.name).localeCompare(String(b.name)));
 const rang={};gesorteerd.forEach((p,i)=>{rang[p.id]=i+1});
 return{rang,gesorteerd};
}
function rbKeuzeTekst(g,pid){
 const r=g.results?.[pid];
 if(typeof r==="number")return r>0?"✓ woord geraden":"— niet geraden";
 if(r&&typeof r==="object"){
  if(r.keuze)return String(r.keuze);
  if(r.woord)return "“"+r.woord+"”";
  if(r.value!=null&&r.value!=="")return String(r.value);
  if(r.bluf)return "bluf: “"+r.bluf+"”";
  if(r.guess!=null)return String(r.guess);
  if(r.zender)return "🎚️ gaf de hint";
  if(r.waarde!=null)return "slider op "+r.waarde;
  if(r.early)return "⏰ te vroeg geklikt";
  if(r.ms!=null)return r.ms+" ms";
  if(r.km!=null)return "pin op "+r.km+" km";
 }
 if(g.id==="higher"&&g.answers?.[pid])
  return g.question?.[g.answers[pid]]?.label||g.answers[pid];
 const guess=g.guesses?.[pid];
 if(typeof guess==="string"&&guess)return guess;
 if(typeof guess==="number")return String(guess);
 if(guess&&typeof guess==="object"){
  const stages=Object.values(guess).filter(x=>x&&typeof x==="object"&&x.answer);
  if(stages.length)return String(stages.at(-1).answer);
 }
 return "— geen keuze —";
}

const rbBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 if(!g||g.revealed||g.id==="podium")return rbBaseReveal.call(this);
 const voorScore={},voorRang=rbRangen(this).rang;
 for(const pid of Object.keys(this.data.players))
  voorScore[pid]=this.data.players[pid].score||0;
 await rbBaseReveal.call(this);
 if(!g.revealed||g.rbGeteld)return;
 g.rbGeteld=true;
 const rb=rbData(this);
 const na=rbRangen(this);
 const deelnemers=(g.participants&&g.participants.length)
  ?g.participants:Object.keys(g.results||{});
 const keuzes=deelnemers.filter(pid=>this.data.players[pid]).map(pid=>{
  const punten=(this.data.players[pid].score||0)-(voorScore[pid]||0);
  const r=g.results?.[pid];
  const correct=r&&typeof r==="object"&&typeof r.correct==="boolean"
   ?r.correct:punten>0;
  const van=voorRang[pid]||na.rang[pid],naar=na.rang[pid];
  // Echte stats bijhouden voor de podium-superlatieven.
  const s=rb.stats[pid]||(rb.stats[pid]={rondes:0,goed:0,punten:0,
   besteRonde:0,streak:0,besteStreak:0,stijging:0});
  s.rondes++;if(correct)s.goed++;
  s.punten+=punten;s.besteRonde=Math.max(s.besteRonde,punten);
  s.streak=correct?s.streak+1:0;
  s.besteStreak=Math.max(s.besteStreak,s.streak);
  if(van>naar)s.stijging+=van-naar;
  return{id:pid,naam:this.data.players[pid].name,
   keuze:rbKeuzeTekst(g,pid),correct,punten,van,naar,beweging:van-naar};
 }).sort((a,b)=>b.punten-a.punten);
 g.rbOnthulling={keuzes,
  top5:na.gesorteerd.slice(0,5).map(p=>({id:p.id,naam:p.name,
   score:p.score||0,beweging:(voorRang[p.id]||na.rang[p.id])-na.rang[p.id]}))};
};

// ---------- Server: podium-superlatieven uit echte stats ----------
function rbSuperlatieven(room){
 const rb=rbData(room);
 const naam=pid=>room.data.players[pid]?.name;
 const entries=Object.entries(rb.stats||{})
  .filter(([pid,s])=>naam(pid)&&s.rondes>0);
 const gebruikt=new Set(),uit=[];
 const kies=(icoon,titel,kandidaten)=>{
  const gesorteerd=kandidaten.filter(k=>k.waarde>0)
   .sort((a,b)=>b.waarde-a.waarde);
  // Titels verdelen: niemand twee keer; is er geen ander, dan
  // vervalt de titel liever dan dezelfde naam te herhalen.
  const winnaar=gesorteerd.find(k=>!gebruikt.has(k.id));
  if(!winnaar)return;
  gebruikt.add(winnaar.id);
  uit.push({icoon,titel,naam:naam(winnaar.id),detail:winnaar.detail});
 };
 kies("🎯","Scherpste van de avond",entries
  .filter(([,s])=>s.rondes>=3&&s.goed>0)
  .map(([id,s])=>({id,waarde:s.goed/s.rondes,
   detail:s.goed+" van "+s.rondes+" rondes goed ("+
    Math.round(100*s.goed/s.rondes)+"%)"})));
 kies("💥","Grootste klapper",entries.map(([id,s])=>({id,
  waarde:s.besteRonde,detail:"+"+s.besteRonde+" punten in één ronde"})));
 kies("🔥","Langste reeks",entries
  .filter(([,s])=>s.besteStreak>=2)
  .map(([id,s])=>({id,waarde:s.besteStreak,
   detail:s.besteStreak+" goede rondes op rij"})));
 kies("🚀","Grootste stijger",entries.map(([id,s])=>({id,
  waarde:s.stijging,detail:s.stijging+" plekken gestegen deze avond"})));
 kies("🗳️","Publieksfavoriet",Object.entries(rb.pollUitslag||{})
  .filter(([pid])=>naam(pid))
  .map(([id,n])=>({id,waarde:n,
   detail:n+(n===1?" stem":" stemmen")+" in de warming-up"})));
 return uit;
}
const rbBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 rbBasePodium.call(this);
 const g=this.data.game;
 if(g?.id==="podium"){
  g.rbSuperlatieven=rbSuperlatieven(this);
  g.rbTop5=(g.ranking||[]).slice(0,5);
 }
};

// ---------- Server: voorprogramma meesturen ----------
const rbBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rbBaseState.call(this,viewerId);
 if(this.data){
  const rb=rbData(this);
  m.rb={ready:{...rb.ready},pollTelling:rbPollTelling(this),
   mijnPollStem:rb.poll[viewerId]||null,preset:rb.preset,
   tempo:rb.tempo,pittigheid:rb.pittigheid,avondAantal:rb.avondAantal,
   stats:rb.stats};
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-b.js ----------
function rondeBClient(){
 const st=document.createElement("style");
 st.id="rbStijl";
 st.textContent=`
 /* Voorprogramma-strip in de lobby (vast, pane eronder scrollt) */
 #rbVoor{flex:none;margin:0;padding:9px 12px;border-radius:16px;
  background:linear-gradient(145deg,#2c1c0c,#1d1206);color:#fff8ee;
  border:1px solid #8a5a24}
 #rbVoor .rb-rij{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 #rbVoor .rb-kop{font-weight:900;font-size:15px}
 #rbVoor .rb-sub{font-size:12.5px;color:#ffe6c7}
 #rbVoor button{min-height:48px;padding:8px 12px;font-size:14px;border-radius:13px}
 #rbVoor .rb-groei{flex:1}
 .rb-ready-badge{flex:none;font-size:11.5px;font-weight:900;padding:3px 8px;
  border-radius:999px;background:#123524;color:#a7f3c9;border:1px solid #2f9e63}
 .rb-ready-badge.rb-wacht{background:#33270f;color:#ffd98a;border-color:#8a6a24}
 .lq-stoel .rb-ready-badge{position:absolute;top:0;right:0;z-index:3;max-width:100%}
 /* Join-pop: nieuwe speler springt erin */
 @keyframes rbPop{0%{scale:.6;opacity:0}
  60%{scale:1.12}100%{scale:1;opacity:1}}
 .rb-join-pop{animation:rbPop .55s ease both;outline:3px solid #fff;
  outline-offset:2px}
 #rbToast{position:fixed;left:50%;transform:translateX(-50%);
  top:calc(var(--app-top,0px) + 64px);z-index:95;display:none;
  background:#fff;color:#10121b;font-weight:900;font-size:16px;
  padding:12px 18px;border-radius:999px;box-shadow:0 10px 30px #000a;
  max-width:92vw;text-align:center}
 #rbToast.rb-aan{display:block;animation:rbPop .45s ease both}
 /* Naamgenerator */
 .rb-naamrij{display:flex;gap:8px;align-items:stretch}
 .rb-naamrij input{flex:1;min-width:0}
 #rbNaamSpin{flex:none;width:auto;min-height:52px;padding:8px 14px;
  font-size:15px}
 #rbNaamSpin.rb-draait{outline:3px solid #fff;outline-offset:2px}
 /* Chips: gekozen = ring + ✓ + label, nooit alleen kleur */
 .rb-chips{display:flex;gap:8px;flex-wrap:wrap}
 .rb-chip{flex:1;min-width:92px;min-height:52px;padding:8px 10px;
  border-radius:14px;background:#241a12!important;color:#ffe6c7!important;
  border:2px solid #8a5a24!important;box-shadow:none!important;
  font-weight:800;position:relative;text-align:center}
 .rb-chip .rb-chip-sub{display:block;font-size:11.5px;font-weight:700;
  color:#ffd98a;margin-top:2px}
 .rb-chip.gekozen{background:#ffffff!important;color:#10121b!important;
  border-color:#10121b!important;
  box-shadow:0 0 0 3px #10121b,0 8px 20px #0009!important}
 .rb-chip.gekozen .rb-chip-sub{color:#3d2c10}
 .rb-chip.gekozen::after{content:"✓ Gekozen";display:block;font-size:11px;
  font-weight:900;margin-top:2px}
 .rb-chip:focus-visible,#rbVoor button:focus-visible,
 .rb-info-knop:focus-visible{outline:3px solid #fff!important;
  outline-offset:2px;box-shadow:0 0 0 6px #10121b!important}
 /* Voorbeeldkaart + poll als overlay */
 .rb-overlay{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:100dvh;height:100svh;height:var(--app-hoogte,100svh);z-index:96;
  display:none;align-items:center;justify-content:center;
  background:#0d0803d9;backdrop-filter:blur(6px);padding:16px}
 .rb-overlay.rb-open{display:flex}
 .rb-kaart{background:linear-gradient(160deg,#2c1c0c,#171009);color:#fff8ee;
  border:2px solid #ffb703;border-radius:22px;padding:20px;max-width:440px;
  width:100%;max-height:100%;overflow-y:auto;overscroll-behavior:contain;
  box-shadow:0 24px 60px #000c}
 .rb-kaart h2{margin:4px 0 8px;font-size:24px}
 .rb-kaart .rb-voorbeeld{background:#ffffff14;border:1px dashed #ffb703;
  border-radius:14px;padding:12px;font-size:16px;line-height:1.45}
 .rb-kaart .rb-punten{color:#ffd98a;font-weight:800}
 .rb-kaart>button{width:100%;min-height:56px;font-size:17px;margin-top:14px}
 .rb-poll-rij{display:flex;align-items:center;gap:8px;width:100%;
  min-height:56px;margin:6px 0;padding:8px 12px;border-radius:14px;
  background:#241a12!important;color:#fff8ee!important;
  border:2px solid #8a5a24!important;box-shadow:none!important;
  font-weight:800;text-align:left;position:relative;overflow:hidden}
 .rb-poll-rij .rb-balk{position:absolute;left:0;top:0;bottom:0;
  background:#ffb70355;pointer-events:none}
 .rb-poll-rij.gekozen{border-color:#fff!important;
  box-shadow:0 0 0 3px #10121b,0 0 0 5px #fff!important}
 .rb-poll-rij .rb-stemmen{margin-left:auto;font-weight:900;white-space:nowrap}
 .rb-info-knop{position:absolute;top:6px;right:6px;z-index:4;width:44px;
  height:44px;min-height:44px;padding:0;border-radius:50%;
  background:#10121bcc!important;color:#fff!important;
  border:2px solid #ffb703!important;box-shadow:none!important;
  font-size:17px;font-weight:900}
 .game-tile{position:relative}
 /* Onboarding-strip vóór de eerste ronde */
 #rbOnboard{flex:none;margin:0 0 8px;padding:10px 12px;border-radius:16px;
  background:#123524;color:#eafff2;border:2px solid #2f9e63;
  font-size:15px;line-height:1.4;animation:rbPop .4s ease both}
 #rbOnboard b{color:#a7f3c9}
 /* Onthulling */
 #rbPauze{position:fixed;inset:0;top:var(--app-top,0px);
  height:100dvh;height:var(--app-hoogte,100dvh);z-index:94;display:none;
  place-items:center;background:#0d0803cc;color:#fff;text-align:center;
  font-size:clamp(24px,7vw,36px);font-weight:900;padding:20px}
 #rbPauze.rb-aan{display:grid}
 #rbOnthul{flex:0 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;margin-top:8px;padding:10px 12px;border-radius:16px;
  background:linear-gradient(145deg,#241a12,#171009);color:#fff8ee;
  border:1px solid #8a5a24}
 #rbOnthul .rb-persoonlijk{font-size:16px;font-weight:900}
 #rbOnthul .rb-top5{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
 .rb-top-chip{font-size:12.5px;font-weight:800;padding:5px 9px;
  border-radius:999px;background:#ffffff14;border:1px solid #8a5a24}
 .rb-top-chip.rb-ik{background:#fff;color:#10121b;border-color:#10121b}
 #rbOnthul .rb-keuzes{max-height:18dvh;overflow-y:auto;
  overscroll-behavior:contain;display:grid;gap:5px}
 .rb-keuze-rij{display:flex;align-items:center;gap:8px;font-size:13.5px;
  background:#ffffff0d;border-radius:10px;padding:6px 9px;
  animation:rbPop .4s ease both}
 .rb-keuze-rij .rb-wie{font-weight:900;white-space:nowrap}
 .rb-keuze-rij .rb-wat{flex:1;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap;color:#ffe6c7}
 .rb-keuze-rij .rb-pts{font-weight:900;white-space:nowrap}
 .rb-beweging{font-weight:900;white-space:nowrap}
 .rb-beweging.rb-op{color:#7bf0a8}.rb-beweging.rb-neer{color:#ff9d9d}
 .rb-beweging.rb-gelijk{color:#c9c2b4}
 /* Superlatieven op het podium */
 #rbSuper{flex:0 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;margin-top:10px;padding:12px;border-radius:16px;
  background:linear-gradient(145deg,#2c1c0c,#171009);color:#fff8ee;
  border:1px solid #ffb703}
 #rbSuper h3{margin:0 0 8px;font-size:17px}
 .rb-super-rij{display:flex;gap:8px;align-items:baseline;padding:6px 0;
  border-top:1px solid #ffffff22;font-size:14.5px}
 .rb-super-rij .rb-super-titel{color:#ffd98a;font-weight:800}
 .rb-super-rij .rb-super-wie{font-weight:900}
 .rb-super-rij .rb-super-detail{margin-left:auto;color:#ffe6c7;
  font-size:12.5px;text-align:right}
 /* Presets in de instellingen */
 #rbPresets{flex:0 1 auto;min-height:0;overflow-y:auto;
  overscroll-behavior:contain;margin:0 0 10px;padding:12px;border-radius:16px;
  background:linear-gradient(145deg,#2c1c0c,#171009);color:#fff8ee;
  border:1px solid #8a5a24}
 #rbPresets h3{margin:0 0 4px;font-size:17px}
 #rbPresets .rb-preset-label{font-size:12px;font-weight:900;
  letter-spacing:1px;text-transform:uppercase;color:#ffd98a;
  margin:12px 0 6px}
 #rbPresets .rb-chip{min-height:52px}
 @media (max-height:780px){
  #rbPresets .rb-chip-sub{display:none}
  #rbPresets .rb-preset-label{margin:8px 0 4px}
  #rbPresets>p.hint{display:none}
 }
 /* Reduced motion + effecten uit: geen animatie, alles blijft staan */
 @media (prefers-reduced-motion:reduce){
  .rb-join-pop,#rbToast.rb-aan,#rbOnboard,.rb-keuze-rij{animation:none}
 }
 body[data-effects="off"] .rb-join-pop,
 body[data-effects="off"] #rbToast.rb-aan,
 body[data-effects="off"] #rbOnboard,
 body[data-effects="off"] .rb-keuze-rij{animation:none}
 `;
 document.head.appendChild(st);

 const rustig=()=>document.body.dataset.effects==="off"
  ||!!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const esc=s=>escapeHtml(String(s??""));
 let AC=null;
 const piep=(f,vertraging=0)=>{
  try{
   if(localStorage.getItem("feesthal-mute")==="1")return;
   if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
   const o=AC.createOscillator(),g=AC.createGain();
   o.type="sine";o.frequency.value=f;
   g.gain.value=.05;o.connect(g);g.connect(AC.destination);
   const t=AC.currentTime+vertraging;
   o.start(t);o.stop(t+.14);
  }catch(e){}
 };
 const joinGeluid=()=>{piep(660);piep(880,.1);piep(1175,.2)};
 const tril=p=>{try{
  if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
   navigator.vibrate(p);
 }catch(e){}};

 // ---------- Naamgenerator-spin op het startscherm ----------
 const NAMEN=["Bitterbal Bert","Klazienaveense Kees","Frikandel Fred",
  "Stroopwafel Saar","Bierviltje Bram","Gehaktbal Gerrit","Poffertjes Piet",
  "Kroket Karel","Haringsmaak Henk","Oliebollen Olga","Sjoelbak Sjaak",
  "Veenkoloniale Vera","Bruno de Beagle","Disco Dirk","Karaoke Karin",
  "Bingo Bertha","Schatgraver Sander","Pannekoek Paula","Vuurwerk Vicky",
  "Kermis Klaas","Snertkoning Sjoerd","Tulpenbol Truus","Molenaar Miep",
  "Dartsdonder Daan","Sjoemelende Sjon","Bittergarnituur Bas",
  "Feestneus Femke","Confetti Cor","Polonaise Petra","Rad-van-Fortuin Ria",
  "Kampioen van de Kantine","Tafelheld Theo","Gouden Keel Gert",
  "Dansvloer Dolf","Kroegbaas Koos","Zaterdagavond Zita"];
 try{
  const naamVeld=$("name");
  if(naamVeld&&!$("rbNaamSpin")){
   const rij=document.createElement("div");rij.className="rb-naamrij";
   naamVeld.parentElement?.insertBefore(rij,naamVeld);
   rij.appendChild(naamVeld);
   const knop=document.createElement("button");
   knop.type="button";knop.id="rbNaamSpin";
   knop.textContent="🎲 Naam";
   knop.setAttribute("aria-label","Verzin een grappige spelersnaam");
   rij.appendChild(knop);
   let draait=false;
   knop.onclick=()=>{
    if(draait)return;draait=true;
    knop.classList.add("rb-draait");
    knop.setAttribute("aria-busy","true");
    const eind=NAMEN[Math.floor(Math.random()*NAMEN.length)];
    if(rustig()){
     naamVeld.value=eind;draait=false;
     knop.classList.remove("rb-draait");
     knop.removeAttribute("aria-busy");
     naamVeld.dispatchEvent?.(new Event("input",{bubbles:true}));
     return;
    }
    let stap=0;const stappen=14;
    const tik=()=>{
     naamVeld.value=stap>=stappen?eind
      :NAMEN[Math.floor(Math.random()*NAMEN.length)];
     piep(500+stap*45);
     stap++;
     if(stap<=stappen)setTimeout(tik,45+stap*stap*1.6);
     else{
      draait=false;knop.classList.remove("rb-draait");
      knop.removeAttribute("aria-busy");
      piep(1175);tril(30);
      naamVeld.dispatchEvent?.(new Event("input",{bubbles:true}));
     }
    };
    tik();
   };
  }
 }catch(e){}

 // ---------- Voorbeeldkaarten (onboarding, 3 seconden) ----------
 const VOORBEELD={
  higher:["↕","Hoger of Lager","Kies welke van de twee het hoogste getal heeft.","Eiffeltoren (330 m) of Big Ben (96 m)? → Eiffeltoren!","Goed = 100 punten"],
  geo:["🌍","Wereldraadsel","Herken de beroemde plek aan steeds duidelijkere hints.","Hint: 'Een ijzeren dame in Parijs…' → Eiffeltoren","Sneller goed = meer punten"],
  draw:["✎","Teken & Raad","Eén speler tekent live, de rest typt het woord.","Tekening van een fiets? Typ: fiets","Snel raden = meer punten"],
  estimate:["🎯","Schat het!","Raad het getal zo dicht mogelijk.","Hoeveel toetsen heeft een piano? → 88","Dichtstbij wint de punten"],
  pano:["🧭","Waar ben ik?","Kijk rond in de foto en zet je pin op de kaart.","Grachten en fietsen? Pin op Amsterdam!","Max 5000 punten per ronde"],
  rekenen:["➗","Snelrekenen","Reken razendsnel uit, snelheid loont.","7 × 8 = 56","Sneller goed = meer punten"],
  stroop:["🎨","Kleurenkwis","Kies de kleur van de tekst, niet het woord!","Het woord ROOD in blauwe letters → antwoord: blauw","Snel en goed = punten"],
  spreuk:["📜","Spreekwoorden","Maak het Nederlandse spreekwoord af.","'Wie het laatst lacht…' → 'lacht het best'","Goed = punten, snel = meer"],
  quiz:["🧠","Weetjes-quiz","Vier antwoorden, één is goed.","Hoofdstad van Drenthe? → Assen","Sneller goed = meer punten"],
  reflex:["🚦","Wachten op groen","Wacht… wacht… en klik meteen als het groen wordt!","Te vroeg klikken = je ligt eruit","Snelste klik = 1000 punten"],
  bluf:["🤥","Blufquiz","Verzin een nep-antwoord, stem daarna op het echte.","'De hond van Frank heet ___' → bluf: Fikkie","Wie in jouw bluf trapt: +500 voor jou"],
  waarschijnlijk:["👉","Meest waarschijnlijke…","Stem op wie aan tafel het beste bij de vraag past.","'Wie valt als eerste in slaap?' → stem op de slaapkop","Meeste stemmen winnen"],
  golf:["🎚️","Golflengte","De zender geeft één hint, jij zet de slider op de schaal.","Koud ⟷ Heet, hint 'koffie' → slider ver naar Heet","Dichtbij = tot 1000 punten"],
  zeg:["🗣️","Zeg hetzelfde","Schrijf één woord bij de categorie. Match = punten!","Categorie 'snack': jij 'frikandel', zij ook → match!","Match = 400+ punten"],
  emoji:["😀","Emoji-raadsel","Raad de zin of film achter de emoji's.","🦁👑🌅 → De Leeuwenkoning","Sneller goed = meer punten"],
  wie:["🎭","Wie ben ik?","Iedereen ziet wie jij bent, behalve jij. Stel ja/nee-vragen!","'Ben ik een dier?' — 'Ja!' → 'Ben ik Bruno?'","Goed geraden = 800+ punten"],
  keten:["🔗","Doorfluistertekening","Schrijf een zin, teken de zin van een ander, de volgende schrijft wat hij ziet.","'Een beagle op een bakfiets' → tekening → 'hond op een fiets?!'","Stem op de leukste keten"],
  duel:["⚔️","Duel aan tafel","Twee spelers schrijven een antwoord op dezelfde opdracht, de rest is jury.","'Slechtste smoes om te laat te komen' → jury kiest de winnaar","Winnaar + jury met smaak scoren"],
 };
 const overlay=document.createElement("div");
 overlay.className="rb-overlay";overlay.id="rbOverlay";
 overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");
 document.body.appendChild(overlay);
 const sluitOverlay=()=>{overlay.classList.remove("rb-open");overlay.innerHTML=""};
 overlay.addEventListener("click",e=>{if(e.target===overlay)sluitOverlay()});
 function toonVoorbeeld(id){
  const v=VOORBEELD[id];if(!v)return;
  overlay.innerHTML=`<div class="rb-kaart">
   <div class="eyebrow">Zo werkt het · 3 seconden</div>
   <h2>${v[0]} ${esc(v[1])}</h2>
   <p style="font-size:16px;line-height:1.45">${esc(v[2])}</p>
   <div class="rb-voorbeeld">💡 Voorbeeld<br>${esc(v[3])}</div>
   <p class="rb-punten">🏆 ${esc(v[4])}</p>
   <button type="button" id="rbOverlaySluit">✓ Begrepen, spelen maar!</button>
  </div>`;
  overlay.classList.add("rb-open");
  $("rbOverlaySluit")?.addEventListener("click",sluitOverlay);
  $("rbOverlaySluit")?.focus?.();
 }
 // ⓘ op elke bibliotheektegel (starten blijft de tegel zelf)
 try{
  document.querySelectorAll("#panel-games .game-tile").forEach(t=>{
   const knop=t.querySelector?.("button[id]");
   let id=t.dataset?.game||"";
   if(!id&&knop)id=({startHigher:"higher",startGeo:"geo",
    startDraw:"draw",startEstimate:"estimate",startPano:"pano"})[knop.id]
    ||knop.id.replace(/^start_?/,"").toLowerCase();
   if(!VOORBEELD[id]||t.querySelector?.(".rb-info-knop"))return;
   const info=document.createElement("button");
   info.type="button";info.className="rb-info-knop";info.textContent="ⓘ";
   info.setAttribute("aria-label","Voorbeeld: hoe werkt "+VOORBEELD[id][1]+"?");
   info.addEventListener("click",e=>{
    e.stopPropagation();e.preventDefault();toonVoorbeeld(id);
   });
   t.appendChild(info);
  });
 }catch(e){}

 // ---------- Lobby-voorprogramma ----------
 const toast=document.createElement("div");
 toast.id="rbToast";toast.setAttribute("aria-live","polite");
 document.body.appendChild(toast);
 let toastTimer=null;
 const toonToast=tekst=>{
  toast.textContent=tekst;toast.classList.add("rb-aan");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("rb-aan"),2600);
 };

 const voor=document.createElement("section");
 voor.id="rbVoor";voor.setAttribute("aria-label","Voorprogramma");
 voor.innerHTML=`
  <div class="rb-rij">
   <span class="rb-kop">🎬 Voorprogramma</span>
   <span class="rb-sub" id="rbStoelen"></span>
   <span class="rb-sub" id="rbPresetStand"></span>
  </div>
  <div class="rb-rij" style="margin-top:7px">
   <button type="button" id="rbReadyKnop" class="rb-groei"
    aria-pressed="false">⏳ Ik ben nog niet klaar</button>
   <button type="button" id="rbPollKnop" class="secondary">
    🗳️ Wie wint vanavond?</button>
  </div>
  <div class="rb-sub" id="rbReadyStand" aria-live="polite"
   style="margin-top:6px"></div>`;
 try{
  const home=$("panel-home");
  const kies=$("uxKiesSpel");
  if(home){
   if(kies&&kies.parentElement===home)kies.after(voor);
   else home.prepend(voor);
  }
 }catch(e){}
 $("rbReadyKnop")?.addEventListener("click",()=>{
  const aan=$("rbReadyKnop").getAttribute("aria-pressed")==="true";
  send("rbReady",{value:!aan});tril(20);
 });
 $("rbPollKnop")?.addEventListener("click",()=>toonPoll());

 function toonPoll(){
  const d=state;if(!d)return;
  const spelers=(d.players||[]).filter(p=>p.connected);
  const telling=d.rb?.pollTelling||{};
  const totaal=Object.values(telling).reduce((a,b)=>a+b,0);
  overlay.innerHTML=`<div class="rb-kaart">
   <div class="eyebrow">🎬 Warming-up</div>
   <h2>🗳️ Wie wint vanavond?</h2>
   <p class="hint">Stem op je favoriet — de winnaar wordt straks
    misschien de 🗳️ Publieksfavoriet op het podium. Je mag je stem
    nog veranderen.</p>
   ${spelers.map(p=>{
    const n=telling[p.id]||0;
    const pct=totaal?Math.round(100*n/totaal):0;
    const mijn=d.rb?.mijnPollStem===p.id;
    return `<button type="button" class="rb-poll-rij${mijn?" gekozen":""}"
     data-rb-poll="${esc(p.id)}" aria-pressed="${mijn}">
     <span class="rb-balk" style="width:${pct}%"></span>
     <span>${mijn?"✓ ":""}${esc(p.name)}${p.id===playerId?" (jij)":""}</span>
     <span class="rb-stemmen">${n} ${n===1?"stem":"stemmen"} · ${pct}%</span>
    </button>`;
   }).join("")}
   <button type="button" id="rbOverlaySluit">Sluiten</button>
  </div>`;
  overlay.classList.add("rb-open");
  overlay.querySelectorAll("[data-rb-poll]").forEach(b=>
   b.addEventListener("click",()=>{
    send("rbPoll",{targetId:b.dataset.rbPoll});tril(20);piep(880);
    setTimeout(toonPoll,350);
   }));
  $("rbOverlaySluit")?.addEventListener("click",sluitOverlay);
 }

 // ---------- Presets in de instellingen ----------
 const presets=document.createElement("section");
 presets.id="rbPresets";
 presets.setAttribute("aria-label","Instellingen als presets");
 presets.innerHTML=`
  <h3>⚙️ Avond-preset</h3>
  <p class="hint" style="margin:0">Eén tik zet rondes, tempo en
   pittigheid goed. Geavanceerd staat eronder.</p>
  <div class="rb-preset-label">Lengte van de avond</div>
  <div class="rb-chips" id="rbPresetChips">
   <button type="button" class="rb-chip" data-rb-preset="kort"
    aria-pressed="false">⚡ Kort<span class="rb-chip-sub">3 spellen · korte rondes</span></button>
   <button type="button" class="rb-chip" data-rb-preset="klassiek"
    aria-pressed="false">🍺 Klassiek<span class="rb-chip-sub">5 spellen · zoals altijd</span></button>
   <button type="button" class="rb-chip" data-rb-preset="marathon"
    aria-pressed="false">🌙 Marathon<span class="rb-chip-sub">7 spellen · lange rondes</span></button>
  </div>
  <div class="rb-preset-label">Tempo</div>
  <div class="rb-chips" id="rbTempoChips">
   <button type="button" class="rb-chip" data-rb-tempo="rustig"
    aria-pressed="false">🐢 Rustig<span class="rb-chip-sub">extra tijd</span></button>
   <button type="button" class="rb-chip" data-rb-tempo="normaal"
    aria-pressed="false">🚶 Normaal</button>
   <button type="button" class="rb-chip" data-rb-tempo="snel"
    aria-pressed="false">⚡ Snel<span class="rb-chip-sub">korte timers</span></button>
  </div>
  <div class="rb-preset-label">Pittigheid</div>
  <div class="rb-chips" id="rbPittigChips">
   <button type="button" class="rb-chip" data-rb-pittig="mild"
    aria-pressed="false">🌶️ Mild<span class="rb-chip-sub">meer tijd, lichter</span></button>
   <button type="button" class="rb-chip" data-rb-pittig="normaal"
    aria-pressed="false">🌶️🌶️ Normaal</button>
   <button type="button" class="rb-chip" data-rb-pittig="pittig"
    aria-pressed="false">🌶️🌶️🌶️ Pittig<span class="rb-chip-sub">minder tijd, zwaarder</span></button>
  </div>
  <p class="hint" id="rbPresetHint" style="margin:10px 0 0"></p>`;
 try{
  const kaart=document.querySelector("#panel-admin .card");
  if(kaart){
   const balk=kaart.querySelector(".es-segment");
   if(balk)balk.before(presets);
   else kaart.appendChild(presets);
   const geav=document.createElement("div");
   geav.className="rb-preset-label";geav.id="rbGeavanceerdKop";
   geav.textContent="🔧 Geavanceerd";
   geav.style.cssText="font-size:12px;font-weight:900;letter-spacing:1px;"+
    "text-transform:uppercase;color:#ffd98a;margin:4px 0 6px";
   presets.after(geav);
  }
 }catch(e){}
 const huidigePreset=()=>({
  preset:state?.rb?.preset||"klassiek",
  tempo:state?.rb?.tempo||"normaal",
  pittigheid:state?.rb?.pittigheid||"normaal"});
 const stuurPreset=wijziging=>{
  send("rbPreset",{...huidigePreset(),...wijziging});tril(20);
 };
 presets.querySelectorAll("[data-rb-preset]").forEach(b=>
  b.addEventListener("click",()=>stuurPreset({preset:b.dataset.rbPreset})));
 presets.querySelectorAll("[data-rb-tempo]").forEach(b=>
  b.addEventListener("click",()=>stuurPreset({tempo:b.dataset.rbTempo})));
 presets.querySelectorAll("[data-rb-pittig]").forEach(b=>
  b.addEventListener("click",()=>stuurPreset({pittigheid:b.dataset.rbPittig})));
 function markeerChips(selector,waarde,attr){
  presets.querySelectorAll(selector).forEach(b=>{
   const aan=b.dataset[attr]===waarde;
   b.classList.toggle("gekozen",aan);
   b.setAttribute("aria-pressed",String(aan));
  });
 }

 // ---------- State: voorprogramma + join-pop + ready-badges ----------
 let bekendeSpelers=null;
 const rbBasisState=renderState;
 renderState=function(d){
  rbBasisState(d);
  try{
   const spelers=d.players||[];
   const verbonden=spelers.filter(p=>p.connected);
   const me=spelers.find(p=>p.id===playerId);
   const inLobby=!d.game||d.game.id==="podium";
   voor.style.display=inLobby?"":"none";
   // Join-pop: wie er nieuw bij komt (niet bij de eerste render)
   const ids=new Set(verbonden.map(p=>p.id));
   if(bekendeSpelers&&inLobby){
    const nieuw=verbonden.filter(p=>!bekendeSpelers.has(p.id)
     &&p.id!==playerId);
    if(nieuw.length){
     toonToast("🎉 "+nieuw.map(p=>p.name).join(", ")+
      (nieuw.length===1?" schuift aan!":" schuiven aan!"));
     joinGeluid();tril([25,40,25]);
     nieuw.forEach(p=>{
      const i=spelers.indexOf(p);
      const rij=$("players")?.children?.[i];
      rij?.classList?.add("rb-join-pop");
      const stoel=document.querySelectorAll(".lq-stoel")?.[i];
      stoel?.classList?.add("rb-join-pop");
     });
    }
   }
   bekendeSpelers=ids;
   // Lege stoelen + preset-stand
   const plek=Math.max(0,12-verbonden.length);
   const stoelen=$("rbStoelen");
   if(stoelen)stoelen.textContent=plek>0
    ?"🪑 nog plek voor "+plek+(plek===1?" speler":" spelers")
    :"🪑 tafel vol (12 spelers)";
   const presetStand=$("rbPresetStand");
   if(presetStand)presetStand.textContent=d.rb?.preset
    ?"· ⚙️ "+({kort:"Kort",klassiek:"Klassiek",marathon:"Marathon"}[d.rb.preset]||d.rb.preset)
     +" · tempo "+(d.rb.tempo||"normaal")
     +" · "+(d.rb.pittigheid||"normaal")
    :"";
   // Ready-check
   const ready=d.rb?.ready||{};
   const klaar=verbonden.filter(p=>ready[p.id]);
   const nietKlaar=verbonden.filter(p=>!ready[p.id]);
   const knop=$("rbReadyKnop");
   if(knop){
    const ik=!!ready[playerId];
    knop.setAttribute("aria-pressed",String(ik));
    knop.classList.toggle("gekozen",ik);
    knop.textContent=ik?"✓ Ik ben klaar!":"⏳ Ik ben nog niet klaar";
   }
   const stand=$("rbReadyStand");
   if(stand)stand.textContent=
    "✅ "+klaar.length+"/"+verbonden.length+" klaar"+
    (me?.host&&nietKlaar.length
     ?" · wacht op: "+nietKlaar.map(p=>p.name).join(", ")
     :nietKlaar.length?"":" · iedereen klaar, starten maar! 🎉");
   const pollKnop=$("rbPollKnop");
   const stemmen=Object.values(d.rb?.pollTelling||{})
    .reduce((a,b)=>a+b,0);
   if(pollKnop)pollKnop.textContent="🗳️ Wie wint vanavond?"+
    (stemmen?" ("+stemmen+")":"");
   // Ready-badges op spelersrijen en tafelstoelen (vorm + label)
   const badgeVoor=p=>{
    const b=document.createElement("span");
    const aan=!!ready[p.id];
    b.className="rb-ready-badge"+(aan?"":" rb-wacht");
    b.textContent=aan?"✓ klaar":"… wacht";
    return b;
   };
   spelers.forEach((p,i)=>{
    if(!p.connected)return;
    const rij=$("players")?.children?.[i];
    if(rij&&!rij.querySelector?.(".rb-ready-badge"))
     rij.appendChild(badgeVoor(p));
    const stoel=document.querySelectorAll(".lq-stoel")?.[i];
    if(stoel&&!stoel.querySelector?.(".rb-ready-badge"))
     stoel.appendChild(badgeVoor(p));
   });
   // Preset-chips markeren
   markeerChips("[data-rb-preset]",d.rb?.preset||null,"rbPreset");
   markeerChips("[data-rb-tempo]",d.rb?.tempo||"normaal","rbTempo");
   markeerChips("[data-rb-pittig]",d.rb?.pittigheid||"normaal","rbPittig");
   const hint=$("rbPresetHint");
   if(hint)hint.textContent=me?.host
    ?"Jij bent partyleader: presets gelden voor de hele kamer."
    :"👑 Alleen de partyleader kan presets voor de kamer kiezen. "+
     "Je eigen geluid en thema regel je bij 🎨 Uiterlijk.";
   presets.querySelectorAll("[data-rb-preset],[data-rb-tempo],[data-rb-pittig]")
    .forEach(b=>{b.disabled=!me?.host});
   // Avondknoppen volgen de preset-lengte (Kort 3 / Klassiek 5 / Marathon 7)
   document.querySelectorAll("#avondKaart [data-avond]").forEach(b=>{
    const aan=Number(b.dataset.avond)===(d.rb?.avondAantal||5);
    b.classList.toggle("gekozen",aan);
    b.setAttribute("aria-pressed",String(aan));
   });
  }catch(e){}
 };

 // ---------- Spel: onboarding-strip + onthulling + podium ----------
 let onboardSleutel="",onthulSleutel="",podiumSleutel="";
 function telOp(el,doel){
  if(!el)return;
  if(rustig()||doel<=0){el.textContent="+"+doel;return}
  let stap=0;const stappen=16;
  const tik=()=>{
   stap++;
   const f=Math.min(1,stap/stappen);
   el.textContent="+"+Math.round(doel*(1-Math.pow(1-f,3)));
   if(stap<stappen)setTimeout(tik,45);
  };
  tik();
 }
 const bewegingHtml=b=>b>0
  ?`<span class="rb-beweging rb-op">▲ ${b}</span>`
  :b<0?`<span class="rb-beweging rb-neer">▼ ${-b}</span>`
  :`<span class="rb-beweging rb-gelijk">– gelijk</span>`;

 const rbBasisGame=renderGame;
 renderGame=function(g){
  rbBasisGame(g);
  if(!g)return;
  try{
   const box=$("gameContent");
   if(!box)return;
   // Onboarding: voorbeeldstrip in de eerste ronde, 3 seconden,
   // geen regelscherm en de ronde loopt gewoon door.
   if(g.id!=="podium"&&(g.round??0)===0&&!g.revealed&&VOORBEELD[g.id]){
    const sleutel=g.id+":"+(g.startedAt||"");
    if(sleutel!==onboardSleutel){
     onboardSleutel=sleutel;
     const v=VOORBEELD[g.id];
     const strip=document.createElement("div");
     strip.id="rbOnboard";strip.setAttribute("aria-live","polite");
     strip.innerHTML=`<b>${v[0]} ${esc(v[1])}:</b> ${esc(v[2])}`+
      `<br>💡 ${esc(v[3])}`;
     box.prepend(strip);
     setTimeout(()=>strip.remove(),rustig()?5000:3500);
    }
   }
   // Onthullingschoreografie
   if(g.revealed&&g.rbOnthulling){
    const sleutel=g.id+":"+(g.round??0)+":"+(g.startedAt||"");
    if(sleutel!==onthulSleutel&&!box.querySelector?.("#rbOnthul")){
     onthulSleutel=sleutel;
     const bouw=()=>{
      if(box.querySelector?.("#rbOnthul"))return;
      const o=g.rbOnthulling;
      const mijn=o.keuzes.find(k=>k.id===playerId);
      const paneel=document.createElement("section");
      paneel.id="rbOnthul";
      paneel.setAttribute("aria-label","Uitslag: wie koos wat");
      paneel.innerHTML=`
       <div class="rb-persoonlijk">${mijn
        ?(mijn.correct?"✅ Goed gedaan!":"🏁 Jouw ronde")+": "+
         esc(mijn.keuze)+" · <span class='rb-mijn-pts'>+0</span>"+
         " · plek "+mijn.naar+" "+bewegingHtml(mijn.beweging)
        :"🏁 Uitslag van deze ronde"}</div>
       <div class="rb-top5">${(o.top5||[]).map((t,i)=>
        `<span class="rb-top-chip${t.id===playerId?" rb-ik":""}">`+
        `${["🥇","🥈","🥉","4.","5."][i]||""} ${esc(t.naam)} · ${t.score} `+
        `${bewegingHtml(t.beweging)}</span>`).join("")}</div>
       <div class="rb-keuzes">${o.keuzes.map((k,i)=>`
        <div class="rb-keuze-rij" style="animation-delay:${i*90}ms">
         <span>${k.correct?"✅":"❌"}</span>
         <span class="rb-wie">${esc(k.naam)}${k.id===playerId?" (jij)":""}</span>
         <span class="rb-wat">${esc(k.keuze)}</span>
         <span class="rb-pts" data-rb-pts="${k.punten}">+0</span>
         ${bewegingHtml(k.beweging)}
        </div>`).join("")}</div>`;
      box.appendChild(paneel);
      paneel.querySelectorAll("[data-rb-pts]").forEach(el=>
       telOp(el,Number(el.dataset.rbPts)||0));
      if(mijn)telOp(paneel.querySelector(".rb-mijn-pts"),mijn.punten);
     };
     if(rustig())bouw();
     else{
      // Spanningspauze: tromgeroffel-moment vóór de uitslag
      let pauze=$("rbPauze");
      if(!pauze){
       pauze=document.createElement("div");pauze.id="rbPauze";
       pauze.setAttribute("aria-live","polite");
       document.body.appendChild(pauze);
      }
      pauze.textContent="🥁 …en de uitslag is…";
      pauze.classList.add("rb-aan");
      piep(392);piep(392,.18);piep(392,.36);
      setTimeout(()=>{pauze.classList.remove("rb-aan");bouw()},900);
     }
    }
   }
   // Podium-superlatieven
   if(g.id==="podium"&&(g.rbSuperlatieven||[]).length){
    const sleutel="podium:"+JSON.stringify(g.rbSuperlatieven);
    if(sleutel!==podiumSleutel&&!box.querySelector?.("#rbSuper")){
     podiumSleutel=sleutel;
     const blok=document.createElement("section");
     blok.id="rbSuper";
     blok.setAttribute("aria-label","Superlatieven van de avond");
     blok.innerHTML=`<h3>🏅 Superlatieven van de avond</h3>`+
      g.rbSuperlatieven.map(s=>`<div class="rb-super-rij">
       <span>${esc(s.icoon)}</span>
       <span class="rb-super-titel">${esc(s.titel)}:</span>
       <span class="rb-super-wie">${esc(s.naam)}</span>
       <span class="rb-super-detail">${esc(s.detail)}</span>
      </div>`).join("");
     const pane=box.querySelector?.(".es-pod-pane.es-aan")||box;
     pane.appendChild(blok);
    }
   }
  }catch(e){}
 };
}
const RONDE_B_JS="("+rondeBClient.toString()+")();";
// ============================================================
// FEESTHAL ronde C: geo-modi, avondalbum, tv-modus, hints.
// Laatste laag vóór het eindblok (na ronde-b), script
// /ronde-c.js, scriptversie w.
//
// 1. Geo verder (in feesthal-pano.js): plekken getagd op regio
//    (nl/europa/wereld) en niveau, Nederland-/Europa-/Wereld-
//    modus met eigen puntenschaal en kaartstart, niveau-keuze,
//    sneller laden (1280px starten, 1920px verscherpen,
//    volgende locatie preloaden tijdens de onthulling).
//    Hier zit de host-keuze (rcPanoKeuze) in de lobby.
// 2. Avondalbum: bij elke onthulling wordt het mooiste moment
//    gelogd (beste leugen, tekening, citaat, foto-finish,
//    beste pin...). Op het podium opent de host de slideshow:
//    één moment per scherm, iedereen (ook tv) kijkt mee,
//    deelknop erbij. Album leeft alleen in deze kamer: nieuwe
//    avond of wissen = weg, niets wordt bewaard na de kamer.
// 3. Presentator/tv-modus (?tv=1&kamer=CODE): alleen-lezen
//    scherm voor de tv aan tafel. Neemt geen spelersplek in,
//    kan ook als de kamer vol of op slot zit, en krijgt een
//    server-side geredigeerde status: geen geheime woorden,
//    identiteiten, doelen of antwoorden, en geen scores
//    zolang de stand verborgen is. Lobby met QR + grote code,
//    spel groot in beeld, podium en album gesynchroniseerd.
// 4. Progressieve hints: Teken & Raad onthult letters naarmate
//    de tijd verstrijkt; Wereldraadsel geeft vanaf hint 2 de
//    beginletter en lengte. Laatkomers kijken al mee en doen
//    de volgende ronde mee; de tv is hun publiekscherm.
// ============================================================

// ---------- Server: ronde-C-state ----------
function rcData(room){
 if(!room.data.rc)room.data.rc={album:[],albumOpen:false,albumIndex:0,
  panoModus:"wereld",panoNiveau:"normaal"};
 return room.data.rc;
}
const RC_MODI=["nl","europa","wereld"];
const RC_NIVEAUS=["makkelijk","normaal","moeilijk"];

// ---------- Server: avondalbum-momenten ----------
function rcMoment(room,g){
 const naam=pid=>room.data.players[pid]?.name||"Speler";
 const res=g.results||{};
 const deelnemers=(g.participants||[]).filter(pid=>room.data.players[pid]);
 const beste=(lijst,score)=>lijst.slice().sort((a,b)=>score(b)-score(a))[0];
 if(g.id==="bluf"){
  const leugenaar=beste(deelnemers,pid=>res[pid]?.gevangen||0);
  if(leugenaar&&(res[leugenaar]?.gevangen||0)>=1)return{
   icoon:"🤥",titel:"Beste leugen van de avond",wie:naam(leugenaar),
   tekst:"“"+(res[leugenaar].bluf||"")+"”",
   detail:res[leugenaar].gevangen===1?"1 speler trapte erin":
    res[leugenaar].gevangen+" spelers trapten erin · het echte antwoord was “"+(g.answer||"")+"”"};
  const doorziener=deelnemers.find(pid=>res[pid]?.correct);
  if(doorziener)return{icoon:"🕵️",titel:"Niemand trapte erin",wie:naam(doorziener),
   tekst:"Het echte antwoord was “"+(g.answer||"")+"”",
   detail:"Alle blufs doorzien deze ronde"};
 }
 if(g.id==="draw"){
  const geraden=Object.keys(res).length;
  // Tekening bewaren als verkleinde momentopname (alleen in deze kamer).
  const tekening=(room.strokes||[]).slice(0,60).map(st=>({
   color:st.color,width:st.width,
   points:(st.points||[]).filter((_,i)=>i%Math.ceil((st.points||[]).length/120||1)===0)}));
  return{icoon:"🎨",titel:"Tekening van de avond",wie:naam(g.drawerId),
   tekst:"Het woord was “"+(g.secretWord||"")+"”",
   detail:geraden===0?"Niemand raadde het":geraden===1?"1 speler raadde het":geraden+" spelers raadden het",
   tekening};
 }
 if(g.id==="zeg"){
  const match=beste(deelnemers,pid=>res[pid]?.match||0);
  if(match&&(res[match]?.match||0)>=1)return{
   icoon:"🧠",titel:"Zelfde golflengte",wie:naam(match),
   tekst:"“"+(res[match].woord||"")+"”",
   detail:(res[match].match+1)+" spelers zeiden hetzelfde"};
  const uniek=beste(deelnemers,pid=>(res[pid]?.woord||"").length);
  if(uniek&&res[uniek]?.woord)return{icoon:"💬",titel:"Citaat van de avond",
   wie:naam(uniek),tekst:"“"+res[uniek].woord+"”",
   detail:"Niemand zei hetzelfde bij “"+(g.prompt||"")+"”"};
 }
 if(g.id==="golf"&&g.hint){
  const raders=deelnemers.filter(pid=>pid!==g.zenderId&&res[pid]?.afstand!=null);
  const dichtste=beste(raders,pid=>-(res[pid].afstand));
  return{icoon:"🎚️",titel:"Hint van de avond",wie:naam(g.zenderId),
   tekst:"“"+g.hint+"”",
   detail:(g.links||"")+" ⟷ "+(g.rechts||"")+" · doel op "+g.doel+
    (dichtste?" · "+naam(dichtste)+" zat er "+res[dichtste].afstand+" naast":"")};
 }
 if(g.id==="waarschijnlijk"&&(g.winnaars||[]).length){
  const winnaar=deelnemers.find(pid=>naam(pid)===g.winnaars[0]);
  return{icoon:"👉",titel:"Meest waarschijnlijke…",wie:g.winnaars.join(" & "),
   tekst:g.prompt||"",
   detail:winnaar?(res[winnaar]?.stemmen||0)+" stemmen van de tafel":"De tafel was het eens"};
 }
 if(g.id==="pano"){
  const pinnen=deelnemers.filter(pid=>res[pid]?.km!=null);
  const bestePin=beste(pinnen,pid=>-res[pid].km);
  if(bestePin)return{icoon:"📍",titel:"Beste pin van de avond",wie:naam(bestePin),
   tekst:g.answer?.name||"Onbekende plek",
   detail:"Pin op "+res[bestePin].km.toLocaleString("nl-NL")+" km · "+
    (res[bestePin].geoPoints??res[bestePin].points)+" van 5000 punten"};
 }
 if(g.id==="geo"){
  const snel=deelnemers.find(pid=>res[pid]?.stage===1);
  const goed=deelnemers.find(pid=>res[pid]?.correct);
  const wie=snel||goed;
  if(wie)return{icoon:"🌍",titel:snel?"Geraden bij de eerste hint":"Wereldraadsel gekraakt",
   wie:naam(wie),tekst:g.location?.name||"De plek",
   detail:snel?"Alleen het continent was bekend":"Geraden bij hint "+res[wie].stage};
 }
 if(g.id==="reflex"){
  const tijden=deelnemers.filter(pid=>res[pid]?.ms!=null&&!res[pid]?.early)
   .sort((a,b)=>res[a].ms-res[b].ms);
  if(tijden.length>=2&&res[tijden[1]].ms-res[tijden[0]].ms<60)return{
   icoon:"🏁",titel:"Foto-finish!",wie:naam(tijden[0])+" vs "+naam(tijden[1]),
   tekst:res[tijden[0]].ms+" ms tegen "+res[tijden[1]].ms+" ms",
   detail:"Slechts "+(res[tijden[1]].ms-res[tijden[0]].ms)+" ms verschil"};
  if(tijden.length)return{icoon:"⚡",titel:"Snelste vinger van de avond",
   wie:naam(tijden[0]),tekst:res[tijden[0]].ms+" ms",
   detail:"Reactietijd bij Wachten op groen"};
 }
 if(g.id==="estimate"){
  const schatters=deelnemers.filter(pid=>res[pid]?.errorPercent!=null);
  const dichtste=beste(schatters,pid=>-res[pid].errorPercent);
  if(dichtste&&res[dichtste].errorPercent<=5)return{
   icoon:"🎯",titel:"Bloedlink geschat",wie:naam(dichtste),
   tekst:"Schatting: "+res[dichtste].guess,
   detail:"Maar "+res[dichtste].errorPercent+"% ernaast"};
 }
 if(["emoji","quiz","rekenen","stroop","spreuk","wie","higher"].includes(g.id)){
  const klapper=beste(deelnemers,pid=>
   typeof res[pid]==="number"?res[pid]:(res[pid]?.points||0));
  const punten=klapper?(typeof res[klapper]==="number"?res[klapper]:(res[klapper]?.points||0)):0;
  if(klapper&&punten>=900)return{icoon:"💥",titel:"Klapper van de avond",
   wie:naam(klapper),tekst:"+"+punten+" punten in één ronde",
   detail:"Bij "+(g.id==="wie"?"Wie ben ik?":g.id==="emoji"?"Emoji-raadsel":"de quiz")};
 }
 return null;
}

const rcBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 await rcBaseReveal.call(this);
 if(!g||!g.revealed||g.id==="podium"||g.rcAlbumGeteld)return;
 // Fase-overgangen (bluf schrijven→stemmen, golf hint→raden) zetten
 // revealed niet, dus dit loopt alleen bij de echte onthulling.
 g.rcAlbumGeteld=true;
 try{
  const moment=rcMoment(this,g);
  if(moment){
   const rc=rcData(this);
   rc.album.push({id:g.id+":"+(g.round??0)+":"+(g.startedAt||""),spel:g.id,...moment});
   if(rc.album.length>30)rc.album=rc.album.slice(-30);
  }
 }catch(e){}
};

// ---------- Server: berichten (keuze, album, tv negeren) ----------
const rcBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(raw)}catch{}
 const att=ws.deserializeAttachment?.()||{};
 if(att.tv)return; // tv is alleen-lezen
 const id=att.id,me=id?this.data?.players?.[id]:null;
 if(p&&me&&p.type==="rcPanoKeuze"&&me.host){
  const rc=rcData(this);
  if(RC_MODI.includes(p.modus))rc.panoModus=p.modus;
  if(RC_NIVEAUS.includes(p.niveau))rc.panoNiveau=p.niveau;
  return this.commit();
 }
 if(p&&me&&p.type==="rcAlbum"&&me.host){
  const rc=rcData(this);
  if(p.actie==="open"&&rc.album.length){rc.albumOpen=true;rc.albumIndex=0}
  else if(p.actie==="sluit")rc.albumOpen=false;
  else if(p.actie==="volgende")rc.albumIndex=Math.min(rc.album.length-1,rc.albumIndex+1);
  else if(p.actie==="vorige")rc.albumIndex=Math.max(0,rc.albumIndex-1);
  else if(p.actie==="wis"){rc.album=[];rc.albumOpen=false;rc.albumIndex=0}
  return this.commit();
 }
 // Nieuwe avond = nieuw album (niets bewaren na de kamer/avond).
 if(p&&me&&p.type==="avondStart"&&me.host){
  const rc=rcData(this);rc.album=[];rc.albumOpen=false;rc.albumIndex=0;
 }
 return rcBaseHandle.call(this,ws,raw);
};

// ---------- Server: tv-join (geen spelersplek, ook vol/op slot) ----------
const rcBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 const u=new URL(req.url);
 if(u.pathname==="/ws"&&u.searchParams.get("tv")==="1"){
  if(this.data&&Date.now()-this.data.createdAt>21600000){
   this.data=null;this.strokes=[];await this.ctx.storage.delete("data");
  }
  if(!this.data)return new Response("Kamer bestaat niet",{status:404});
  const pair=new WebSocketPair(),client=pair[0],server=pair[1];
  this.ctx.acceptWebSocket(server);
  const tvId="__tv__"+crypto.randomUUID().slice(0,8);
  server.serializeAttachment({id:tvId,tv:true});
  try{server.send(JSON.stringify(this.stateMessage(tvId)))}catch(e){}
  return new Response(null,{status:101,webSocket:client});
 }
 return rcBaseFetch.call(this,req);
};

// ---------- Server: status (album, hints, tv-redactie) ----------
function rcHintMask(g){
 const woord=String(g.secretWord||"");
 if(!woord||!g.startedAt||!g.endsAt)return null;
 const f=(Date.now()-g.startedAt)/Math.max(1,g.endsAt-g.startedAt);
 const letters=[...woord].filter(c=>c!==" ").length;
 const toon=f<1/3?0:f<2/3?1:Math.ceil(letters/2);
 let gezien=0;
 const mask=[...woord].map(c=>{
  if(c===" ")return " ";
  gezien++;
  return gezien<=toon?c:"_";
 }).join(" ");
 return{mask,letters,volgendeHint:toon===0?"eerste letter op 1/3 van de tijd":
  toon<Math.ceil(letters/2)?"meer letters op 2/3 van de tijd":null};
}
const rcBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rcBaseState.call(this,viewerId);
 if(!this.data)return m;
 const rc=rcData(this);
 m.rc={panoModus:rc.panoModus,panoNiveau:rc.panoNiveau,
  albumAantal:rc.album.length,albumOpen:rc.albumOpen,
  albumIndex:rc.albumIndex,
  // Tekeningen zijn zwaar: album alleen meesturen als het open staat.
  album:rc.albumOpen?rc.album:undefined};
 const g=m.game,echt=this.data.game;
 const isTv=String(viewerId||"").startsWith("__tv__");
 if(g&&echt&&!g.revealed&&echt.phase==="playing"){
  if(g.id==="draw"&&viewerId!==echt.drawerId)g.hintMask=rcHintMask(echt);
  if(g.id==="geo"&&(echt.clueStage||0)>=1&&echt.location?.name){
   const naam=echt.location.name;
   g.letterHint="Begint met een "+naam[0].toUpperCase()+" · "+naam.replace(/\s/g,"").length+" letters";
  }
 }
 if(isTv){
  m.tv=true;
  // Geheimen eruit, ook als een eerdere laag ze voor een speler
  // had klaargezet (wie-identiteiten, golf-doel, tekenwoord).
  if(g){
   delete g.secretWord;delete g.location;delete g.answer;
   delete g.doel;delete g.optiesUitslag;delete g.winnaars;
   if(g.id==="wie"){g.anderen=[];g.opties=[];g.categorie=null}
   if(g.id==="bluf")g.mijnOptie=null;
   if(m.standVerborgen){
    if(g.rbOnthulling){
     g.rbOnthulling={keuzes:(g.rbOnthulling.keuzes||[]).map(k=>({...k,punten:0})),
      top5:(g.rbOnthulling.top5||[]).map(t=>({...t,score:null}))};
    }
   }
  }
  if(m.standVerborgen)
   m.players=(m.players||[]).map(p=>({...p,score:null}));
  if(m.eigenVragen?.bluf)
   m.eigenVragen={...m.eigenVragen,
    bluf:m.eigenVragen.bluf.map(x=>({...x,antwoord:null}))};
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-c.js ----------
function rondeCClient(){
 const esc=s=>escapeHtml(String(s??""));
 const st=document.createElement("style");
 st.id="rcStijl";
 st.textContent=`
 #rcStrip{margin:10px 0;padding:10px 12px;border-radius:16px;
  background:linear-gradient(145deg,#0c2a1e,#071a12);color:#eafff2;
  border:1px solid #2f9e63}
 #rcStrip .rc-kop{font-weight:900;font-size:15px;margin-bottom:6px}
 #rcStrip .rc-sub{font-size:12.5px;color:#b7f0d0;margin:4px 0 8px}
 .rc-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
 .rc-chip{flex:1;min-width:92px;min-height:52px;padding:8px 10px;
  border-radius:14px;background:#0f3d29!important;color:#eafff2!important;
  border:2px solid #2f9e63!important;box-shadow:none!important;
  font-weight:800;text-align:center}
 .rc-chip.gekozen{background:#ffffff!important;color:#10121b!important;
  border-color:#10121b!important;
  box-shadow:0 0 0 3px #10121b,0 8px 20px #0009!important}
 .rc-chip.gekozen::after{content:"✓ Gekozen";display:block;font-size:11px;
  font-weight:900;margin-top:2px}
 .rc-chip:disabled{opacity:.75}
 .rc-chip:focus-visible,#rcStrip button:focus-visible,
 #rcAlbum button:focus-visible{outline:3px solid #fff!important;
  outline-offset:2px;box-shadow:0 0 0 6px #10121b!important}
 #rcHint{flex:none;margin:0 0 8px;padding:9px 12px;border-radius:14px;
  background:#123524;color:#eafff2;border:2px solid #2f9e63;
  font-size:17px;font-weight:800;text-align:center;letter-spacing:2px}
 #rcHint .rc-hint-sub{display:block;font-size:12px;font-weight:700;
  color:#a7f3c9;letter-spacing:0;margin-top:2px}
 #rcAlbumKnop{width:100%;min-height:56px;font-size:17px;margin-top:12px}
 #rcAlbum{position:fixed;left:0;right:0;top:var(--app-top,0px);
  height:100dvh;height:100svh;height:var(--app-hoogte,100svh);z-index:97;
  display:none;align-items:center;justify-content:center;
  background:#071a12e8;backdrop-filter:blur(6px);padding:16px}
 #rcAlbum.rc-open{display:flex}
 .rc-album-kaart{background:linear-gradient(160deg,#0c2a1e,#071a12);
  color:#eafff2;border:2px solid #2f9e63;border-radius:22px;padding:22px;
  max-width:520px;width:100%;max-height:100%;overflow-y:auto;
  overscroll-behavior:contain;text-align:center;box-shadow:0 24px 60px #000c}
 .rc-album-icoon{font-size:64px;line-height:1.1}
 .rc-album-titel{font-size:15px;font-weight:900;letter-spacing:1px;
  text-transform:uppercase;color:#a7f3c9;margin-top:6px}
 .rc-album-wie{font-size:30px;font-weight:900;margin:6px 0}
 .rc-album-tekst{font-size:21px;line-height:1.4;margin:8px 0}
 .rc-album-detail{font-size:15px;color:#b7f0d0;margin:6px 0 12px}
 .rc-album-tekening{width:100%;aspect-ratio:4/3;background:#fff;
  border-radius:14px;margin:10px 0}
 .rc-album-nav{display:flex;gap:8px;margin-top:14px}
 .rc-album-nav button{flex:1;min-height:56px;font-size:16px}
 .rc-album-voortgang{font-size:13px;font-weight:800;color:#a7f3c9;
  margin-top:10px}
 /* TV-modus: groot, rustig, van de bank te lezen */
 #rcTv{position:fixed;inset:0;z-index:200;display:none;overflow:hidden;
  background:radial-gradient(120% 120% at 50% 0%,#3a2408,#120a02 70%);
  color:#fff8ee;font-family:inherit;padding:4vh 5vw;box-sizing:border-box}
 #rcTv.rc-open{display:flex;flex-direction:column}
 #rcTv .rc-tv-kop{display:flex;align-items:center;gap:2vw;flex:none}
 #rcTv .rc-tv-logo{font-size:4.5vh;font-weight:900}
 #rcTv .rc-tv-code{margin-left:auto;font-size:5vh;font-weight:900;
  letter-spacing:.35em;background:#fff;color:#10121b;border-radius:2vh;
  padding:.5vh 2.5vw}
 #rcTv .rc-tv-main{flex:1;display:flex;flex-direction:column;
  align-items:center;justify-content:center;text-align:center;min-height:0}
 #rcTv h1{font-size:8vh;margin:1vh 0;line-height:1.05}
 #rcTv h2{font-size:5.5vh;margin:1vh 0;line-height:1.15}
 #rcTv .rc-tv-sub{font-size:3.2vh;color:#ffe6c7;margin:1vh 0}
 #rcTv .rc-tv-spelers{display:flex;gap:1.2vw;flex-wrap:wrap;
  justify-content:center;margin-top:3vh;max-width:90vw}
 #rcTv .rc-tv-speler{font-size:3.4vh;font-weight:900;border:3px solid;
  border-radius:999px;padding:1vh 2vw;background:#00000055}
 #rcTv .rc-tv-speler.rc-weg{opacity:.45}
 #rcTv .rc-tv-qr{width:34vh;height:34vh;background:#fff;border-radius:2vh;
  padding:1.5vh;box-sizing:border-box}
 #rcTv .rc-tv-timer{font-size:9vh;font-weight:900;font-variant-numeric:tabular-nums}
 #rcTv .rc-tv-opties{display:flex;gap:1.5vw;flex-wrap:wrap;justify-content:center;
  margin-top:2vh;max-width:92vw}
 #rcTv .rc-tv-optie{font-size:3.6vh;font-weight:800;background:#ffffff1c;
  border:2px solid #ffb703;border-radius:2vh;padding:1.6vh 2.2vw}
 #rcTv .rc-tv-pano{width:92vw;height:52vh;object-fit:cover;border-radius:2.5vh;
  animation:rcPan 40s ease-in-out infinite alternate}
 @keyframes rcPan{from{object-position:0% 50%}to{object-position:100% 50%}}
 #rcTv .rc-tv-tekening{width:min(88vw,110vh);aspect-ratio:4/3;background:#fff;
  border-radius:2.5vh}
 #rcTv .rc-tv-rij{display:flex;gap:2vw;align-items:center;justify-content:center;
  width:100%;min-height:0}
 #rcTv .rc-tv-uitslag{font-size:3.4vh;text-align:left;line-height:1.5}
 #rcTv .rc-tv-podium{font-size:4.2vh;line-height:1.6;font-weight:800}
 #rcTv input{font-size:6vh;text-align:center;letter-spacing:.4em;
  text-transform:uppercase;border-radius:2vh;border:3px solid #ffb703;
  padding:1.5vh 2vw;background:#10121b;color:#fff;width:9ch}
 #rcTv button{font-size:3.6vh;min-height:8vh;padding:1vh 3vw;border-radius:2vh}
 @media (prefers-reduced-motion:reduce){#rcTv .rc-tv-pano{animation:none}}
 `;
 document.head.appendChild(st);

 const params=new URLSearchParams(location.search);
 const isTv=params.get("tv")==="1";

 // ---------- Album-slideshow (telefoon + tv delen de render) ----------
 function albumMomentHtml(moment){
  if(!moment)return"";
  let tekening="";
  if(moment.tekening?.length){
   const lijnen=moment.tekening.map(st=>
    `<polyline fill="none" stroke="${esc(st.color||"#202331")}" `+
    `stroke-width="${Math.max(2,(st.width||4)/2)}" stroke-linecap="round" `+
    `points="${(st.points||[]).map(p=>(p[0]*400).toFixed(1)+","+(p[1]*300).toFixed(1)).join(" ")}"/>`).join("");
   tekening=`<svg class="rc-album-tekening" viewBox="0 0 400 300" role="img" `+
    `aria-label="Tekening van ${esc(moment.wie)}">${lijnen}</svg>`;
  }
  return `<div class="rc-album-icoon">${esc(moment.icoon||"📸")}</div>
   <div class="rc-album-titel">${esc(moment.titel||"Moment van de avond")}</div>
   <div class="rc-album-wie">${esc(moment.wie||"")}</div>
   ${tekening}
   <div class="rc-album-tekst">${esc(moment.tekst||"")}</div>
   <div class="rc-album-detail">${esc(moment.detail||"")}</div>`;
 }
 function albumDeelTekst(d){
  const regels=["📸 Avondalbum van de Feesthal"];
  const ranking=d?.game?.id==="podium"?d.game.ranking||[]:[];
  if(ranking.length)regels.push("🏆 "+ranking.slice(0,3)
   .map((p,i)=>["🥇","🥈","🥉"][i]+" "+p.name+" ("+(p.score||0)+")").join(" · "));
  for(const m of d?.rc?.album||[])
   regels.push(`${m.icoon||"📸"} ${m.titel}: ${m.wie} — ${m.tekst} (${m.detail})`);
  return regels.join("\n");
 }

 // QR-encoder (zelfde eigen encoder als in de verbeter-laag,
 // hier herhaald zodat de tv-lobby zelfstandig een QR tekent).
 function qrMatrix(tekst){
  const TABEL={1:[26,10,1,0,0],2:[44,16,1,18,7],3:[70,26,1,22,7],4:[100,18,2,26,7],5:[134,24,2,30,7],6:[172,16,4,34,7]};
  const bytes=[];const utf8=unescape(encodeURIComponent(tekst));
  for(let i=0;i<utf8.length;i++)bytes.push(utf8.charCodeAt(i));
  let versie=0,dataCw=0;
  for(let v=1;v<=6;v++){const t=TABEL[v];const dc=t[0]-t[1]*t[2];if(bytes.length<=dc-2){versie=v;dataCw=dc;break}}
  if(!versie)return null;
  const [totaal,ecPerBlok,blokken,align,restBits]=TABEL[versie];
  // Bitstroom: modus 0100, lengte, data, terminator, padding
  const bits=[];
  const push=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>i)&1)};
  push(4,4);push(bytes.length,8);bytes.forEach(b=>push(b,8));
  push(0,Math.min(4,dataCw*8-bits.length));
  while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
  for(let i=0;data.length<dataCw;i++)data.push(i%2?0x11:0xec);
  // Reed-Solomon
  const EXP=new Array(512),LOG=new Array(256);
  for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11d}
  for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
  const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  let gen=[1];
  for(let i=0;i<ecPerBlok;i++){const ng=new Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){ng[j]^=mul(gen[j],EXP[i]);ng[j+1]^=gen[j]}gen=ng}
  const ecVan=blok=>{
   const res=new Array(ecPerBlok).fill(0);
   for(const b of blok){
    const factor=b^res.shift();res.push(0);
    for(let i=0;i<ecPerBlok;i++)res[i]^=mul(gen[ecPerBlok-1-i],factor);
   }
   return res;
  };
  const perBlok=dataCw/blokken,blokData=[],blokEc=[];
  for(let i=0;i<blokken;i++){const b=data.slice(i*perBlok,(i+1)*perBlok);blokData.push(b);blokEc.push(ecVan(b))}
  const cw=[];
  for(let i=0;i<perBlok;i++)for(let b=0;b<blokken;b++)cw.push(blokData[b][i]);
  for(let i=0;i<ecPerBlok;i++)for(let b=0;b<blokken;b++)cw.push(blokEc[b][i]);
  // Matrix
  const size=17+4*versie;
  const m=Array.from({length:size},()=>new Array(size).fill(null));
  const zet=(x,y,v)=>{if(x>=0&&x<size&&y>=0&&y<size)m[y][x]=v};
  const finder=(x0,y0)=>{
   for(let dy=-1;dy<8;dy++)for(let dx=-1;dx<8;dx++){
    const x=x0+dx,y=y0+dy;
    if(x<0||x>=size||y<0||y>=size)continue;
    const ring=dx>=0&&dx<7&&(dy===0||dy===6)||dy>=0&&dy<7&&(dx===0||dx===6);
    const kern=dx>=2&&dx<5&&dy>=2&&dy<5;
    m[y][x]=(ring||kern)?1:0;
   }
  };
  finder(0,0);finder(size-7,0);finder(0,size-7);
  for(let i=8;i<size-8;i++){const v=i%2?0:1;if(m[6][i]===null)m[6][i]=v;if(m[i][6]===null)m[i][6]=v}
  if(align){
   for(const cy of[6,align])for(const cx of[6,align]){
    if(m[cy][cx]!==null)continue;
    for(let dy=-2;dy<3;dy++)for(let dx=-2;dx<3;dx++)
     m[cy+dy][cx+dx]=(Math.max(Math.abs(dx),Math.abs(dy))!==1)?1:0;
   }
  }
  // Formaatinfo reserveren (masker 0, niveau M)
  for(let i=0;i<9;i++){if(m[8][i]===null)m[8][i]=0;if(m[i][8]===null)m[i][8]=0}
  for(let i=0;i<8;i++){if(m[8][size-1-i]===null)m[8][size-1-i]=0;if(m[size-1-i][8]===null)m[size-1-i][8]=0}
  m[size-8][8]=1;
  // Data plaatsen (zigzag, masker 0: (rij+kolom) even = omkeren)
  const databits=[];
  cw.forEach(b=>{for(let i=7;i>=0;i--)databits.push((b>>i)&1)});
  for(let i=0;i<restBits;i++)databits.push(0);
  let idx=0,op=true;
  for(let x=size-1;x>0;x-=2){
   if(x===6)x=5;
   for(let i=0;i<size;i++){
    const y=op?size-1-i:i;
    for(const xx of[x,x-1]){
     if(m[y][xx]!==null)continue;
     let bit=idx<databits.length?databits[idx++]:0;
     if((y+xx)%2===0)bit^=1;
     m[y][xx]=bit;
    }
   }
   op=!op;
  }
  // Formaatbits (BCH) plaatsen
  let fmt=0;{let d=0<<10;for(let i=14;i>=10;i--)if((d>>i)&1)d^=0x537<<(i-10);fmt=((0<<10)|d)^0x5412}
  const bit=i=>(fmt>>i)&1;
  for(let i=0;i<6;i++)m[i][8]=bit(i);
  m[7][8]=bit(6);m[8][8]=bit(7);m[8][7]=bit(8);
  for(let i=9;i<15;i++)m[8][14-i]=bit(i);
  for(let i=0;i<8;i++)m[8][size-1-i]=bit(i);
  for(let i=8;i<15;i++)m[size-15+i][8]=bit(i);
  m[size-8][8]=1;
  return m;
 }
 function tekenQr(canvas,tekst){
  const m=qrMatrix(tekst);
  if(!m)return false;
  const n=m.length,schaal=8,rand=4;
  canvas.width=(n+rand*2)*schaal;canvas.height=(n+rand*2)*schaal;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#10121b";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)
   if(m[y][x])ctx.fillRect((x+rand)*schaal,(y+rand)*schaal,schaal,schaal);
  return true;
 }

 // ---------- TV-modus: alleen-lezen presentatiescherm ----------
 if(isTv){
  const tv=document.createElement("div");tv.id="rcTv";tv.className="rc-open";
  tv.setAttribute("aria-live","polite");
  document.body.appendChild(tv);
  let tvState=null,tvSocket=null,tvTimer=null,tvStrokes=[];
  const SPEL_NAMEN={higher:"Hoger of Lager",geo:"Wereldraadsel",draw:"Teken & Raad",
   estimate:"Schat het!",pano:"🌍 Waar ben ik?",rekenen:"Snelrekenen",
   stroop:"Kleurenkwis",spreuk:"Spreekwoorden",quiz:"Weetjes-quiz",
   reflex:"Wachten op groen",bluf:"Blufquiz",waarschijnlijk:"Meest waarschijnlijke…",
   golf:"Golflengte",zeg:"Zeg hetzelfde",emoji:"Emoji-raadsel",wie:"Wie ben ik?"};
  const joinUrl=code=>location.origin+location.pathname+"?kamer="+code;
  function tvKop(code){
   return `<div class="rc-tv-kop"><div class="rc-tv-logo">🎉 Feesthal</div>`+
    (code?`<div class="rc-tv-code">${esc(code)}</div>`:"")+`</div>`;
  }
  function tvVraagCode(){
   tv.innerHTML=tvKop("")+`<div class="rc-tv-main">
    <h1>📺 Tv-modus</h1>
    <p class="rc-tv-sub">Vul de kamercode in die op de telefoon van de partyleader staat.</p>
    <p><input id="rcTvCode" maxlength="4" autocomplete="off" aria-label="Kamercode"></p>
    <p><button type="button" id="rcTvStart">Verbinden</button></p></div>`;
   const input=document.getElementById("rcTvCode");
   input.focus();
   const start=()=>{
    const code=input.value.trim().toUpperCase();
    if(/^[A-HJ-NP-Z]{4}$/.test(code))tvVerbind(code);
    else input.focus();
   };
   document.getElementById("rcTvStart").onclick=start;
   input.onkeydown=e=>{if(e.key==="Enter")start()};
  }
  function tvVerbind(code){
   try{tvSocket?.close()}catch(e){}
   const u=new URL("/api/ws/"+code,location.href);
   u.protocol=location.protocol==="https:"?"wss:":"ws:";
   u.searchParams.set("tv","1");
   tvSocket=new WebSocket(u);
   tv.innerHTML=tvKop(code)+`<div class="rc-tv-main"><h2>Verbinden met kamer ${esc(code)}…</h2></div>`;
   tvSocket.onmessage=e=>{
    let d;try{d=JSON.parse(e.data)}catch{return}
    if(d.type==="state"){tvState=d;tvState._code=code;tvRender()}
    else if(d.type==="drawStroke"&&d.stroke){tvStrokes.push(d.stroke);tvRender()}
    else if(d.type==="drawClear"){tvStrokes=[];tvRender()}
   };
   tvSocket.onclose=()=>{setTimeout(()=>tvVerbind(code),2500)};
  }
  function tvSpelers(d){
   return `<div class="rc-tv-spelers">${(d.players||[]).map(p=>
    `<span class="rc-tv-speler${p.connected?"":" rc-weg"}" style="border-color:${esc(p.color||"#ffb703")}">`+
    `${p.host?"👑 ":""}${esc(p.name)}${p.score!=null?" · "+p.score:""}</span>`).join("")}</div>`;
  }
  function tvPrompt(g){
   if(g.id==="pano")return{groot:g.revealed?(g.answer?.name||""):"Waar ligt dit?",
    sub:{nl:"🇳🇱 Nederland-modus",europa:"🇪🇺 Europa-modus",wereld:"🌍 Wereld-modus"}[g.modus]||""};
   if(g.id==="draw")return{groot:"✏️ Teken & Raad",
    sub:g.revealed?"Het woord was: "+(g.secretWord||""):
     "Raad het woord!"+(g.hintMask?"  "+g.hintMask.mask:"")};
   if(g.id==="geo")return{groot:(g.question?.clues||[]).at(-1)||"Wereldraadsel",
    sub:g.revealed?"":(g.letterHint||"")};
   if(g.id==="higher"&&g.question?.a)return{
    groot:g.question.a.label+"  of  "+g.question.b.label,sub:"Welke heeft het hoogste aantal?"};
   if(g.id==="estimate")return{groot:g.question?.prompt||"Schat het!",sub:""};
   if(g.id==="golf")return{groot:(g.links||"")+" ⟷ "+(g.rechts||""),
    sub:g.hint?"Hint: “"+g.hint+"”":"De zender bedenkt een hint…"};
   if(g.id==="bluf")return{groot:g.prompt||"Blufquiz",
    sub:g.fase==="schrijf"?"Schrijf je beste bluf!":"Welke is echt?"};
   return{groot:g.prompt||SPEL_NAMEN[g.id]||"Feesthal",sub:""};
  }
  function tvRender(){
   const d=tvState;if(!d)return;
   const code=d._code||"";
   clearInterval(tvTimer);
   // Album-slideshow heeft voorrang: iedereen kijkt hetzelfde moment.
   if(d.rc?.albumOpen&&(d.rc.album||[]).length){
    const moment=d.rc.album[d.rc.albumIndex||0];
    tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
     <div style="max-width:80vw">${albumMomentHtml(moment)}</div>
     <p class="rc-tv-sub">📸 Avondalbum · ${(d.rc.albumIndex||0)+1} / ${d.rc.album.length}</p></div>`;
    return;
   }
   const g=d.game;
   if(!g){
    tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
     <div class="rc-tv-rij">
      <canvas class="rc-tv-qr" id="rcTvQr" aria-label="QR-code om mee te doen"></canvas>
      <div><h1>Doe mee!</h1>
      <p class="rc-tv-sub">Scan de QR-code of ga naar<br><b>${esc(location.host)}</b> en vul code <b>${esc(code)}</b> in.</p>
      <p class="rc-tv-sub">${(d.players||[]).filter(p=>p.connected).length} spelers aan tafel</p></div>
     </div>${tvSpelers(d)}</div>`;
    tekenQr(document.getElementById("rcTvQr"),joinUrl(code));
    return;
   }
   if(g.id==="podium"){
    const ranking=g.ranking||[];
    tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
     <h1>🏆 ${esc(ranking[0]?.name||"")} wint!</h1>
     <div class="rc-tv-podium">${ranking.map((p,i)=>
      `${["🥇","🥈","🥉"][i]||(i+1)+"."} ${esc(p.name)} · ${p.score||0}`).join("<br>")}</div>
     ${(g.rbSuperlatieven||[]).length?`<p class="rc-tv-sub">`+
      g.rbSuperlatieven.map(s=>`${esc(s.icoon)} ${esc(s.titel)}: <b>${esc(s.naam)}</b>`).join(" · ")+`</p>`:""}
     ${d.rc?.albumAantal?`<p class="rc-tv-sub">📸 Het avondalbum met ${d.rc.albumAantal} momenten staat klaar — de partyleader opent het zo.</p>`:""}
     </div>`;
    return;
   }
   const p=tvPrompt(g);
   let midden="";
   if(g.id==="pano"&&g.current?.imgHoog)
    midden=`<img class="rc-tv-pano" src="${esc(g.current.imgHoog)}" alt="360-graden foto van de te raden plek">`;
   else if(g.id==="draw"){
    const strokes=g.revealed||tvStrokes.length?tvStrokes:(g.strokes||[]);
    const lijnen=(strokes.length?strokes:(g.strokes||[])).map(st=>
     `<polyline fill="none" stroke="${esc(st.color||"#202331")}" stroke-width="${Math.max(2,(st.width||4)/2)}" `+
     `stroke-linecap="round" points="${(st.points||[]).map(pt=>(pt[0]*400).toFixed(1)+","+(pt[1]*300).toFixed(1)).join(" ")}"/>`).join("");
    midden=`<svg class="rc-tv-tekening" viewBox="0 0 400 300" role="img" aria-label="Live tekening">${lijnen}</svg>`;
   }
   const opties=(g.options||[]).length&&!g.revealed
    ?`<div class="rc-tv-opties">${g.options.map(o=>
      `<span class="rc-tv-optie">${esc(typeof o==="string"?o:o.text||o)}</span>`).join("")}</div>`:"";
   const uitslag=g.revealed&&g.rbOnthulling?.keuzes?.length
    ?`<div class="rc-tv-uitslag">${g.rbOnthulling.keuzes.slice(0,8).map(k=>
      `${k.correct?"✅":"❌"} <b>${esc(k.naam)}</b>: ${esc(k.keuze)}${k.punten?" · +"+k.punten:""}`).join("<br>")}</div>`:"";
   tv.innerHTML=tvKop(code)+`<div class="rc-tv-main">
    <p class="rc-tv-sub">${esc(SPEL_NAMEN[g.id]||"")} · ronde ${(g.round??0)+1}${g.total?" / "+g.total:""}</p>
    <h2>${esc(p.groot)}</h2>
    ${p.sub?`<p class="rc-tv-sub">${esc(p.sub)}</p>`:""}
    ${midden}${opties}${uitslag}
    ${!g.revealed&&g.endsAt?`<div class="rc-tv-timer" id="rcTvTimer"></div>
     <p class="rc-tv-sub">${g.doneCount??0} van ${g.doneTotal??(g.participants||[]).length} klaar</p>`:""}
    </div>`;
   if(!g.revealed&&g.endsAt){
    const tick=()=>{
     const el=document.getElementById("rcTvTimer");if(!el)return;
     el.textContent=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
    };
    tick();tvTimer=setInterval(tick,250);
   }
   if(g.id!=="draw")tvStrokes=[];
  }
  const beginCode=(params.get("kamer")||"").toUpperCase();
  if(/^[A-HJ-NP-Z]{4}$/.test(beginCode))tvVerbind(beginCode);
  else tvVraagCode();
  return; // tv doet verder niets: geen lobby, geen knoppen
 }

 // ---------- Telefoon: lobby-strip (geo-modi + tv-link) ----------
 const strip=document.createElement("section");
 strip.id="rcStrip";
 strip.setAttribute("aria-label","Waar ben ik-modus en tv-scherm");
 const MODI=[["nl","🇳🇱 Nederland"],["europa","🇪🇺 Europa"],["wereld","🌍 Wereld"]];
 const NIVEAUS=[["makkelijk","😊 Makkelijk"],["normaal","😐 Normaal"],["moeilijk","🥵 Moeilijk"]];
 strip.innerHTML=`<div class="rc-kop">🌍 Waar ben ik? — modus</div>
  <div class="rc-chips" id="rcModi">${MODI.map(([id,label])=>
   `<button type="button" class="rc-chip" data-rc-modus="${id}" aria-pressed="false">${label}</button>`).join("")}</div>
  <div class="rc-chips" id="rcNiveaus">${NIVEAUS.map(([id,label])=>
   `<button type="button" class="rc-chip" data-rc-niveau="${id}" aria-pressed="false">${label}</button>`).join("")}</div>
  <p class="rc-sub" id="rcModusUitleg"></p>
  <div class="rc-kop">📺 Tv aan tafel?</div>
  <p class="rc-sub">Open de tv-modus op een groot scherm: iedereen ziet het spel, de stand en straks het avondalbum. De tv speelt niet mee en ziet geen geheimen.</p>
  <div class="rc-chips">
   <button type="button" class="rc-chip" id="rcTvLink">📺 Kopieer tv-link</button>
   <button type="button" class="rc-chip" id="rcTvOpen">↗️ Open tv-modus</button>
  </div>`;
 try{$("panel-home")?.appendChild(strip)}catch(e){}
 const tvUrl=()=>location.origin+location.pathname+"?tv=1&kamer="+(room||"");
 strip.querySelectorAll("[data-rc-modus]").forEach(b=>
  b.onclick=()=>send("rcPanoKeuze",{modus:b.dataset.rcModus}));
 strip.querySelectorAll("[data-rc-niveau]").forEach(b=>
  b.onclick=()=>send("rcPanoKeuze",{niveau:b.dataset.rcNiveau}));
 $("rcTvLink").onclick=async()=>{
  try{await navigator.clipboard.writeText(tvUrl());
   $("rcTvLink").textContent="✓ Tv-link gekopieerd";
   setTimeout(()=>$("rcTvLink").textContent="📺 Kopieer tv-link",2500);
  }catch(e){$("rcTvLink").textContent=tvUrl()}
 };
 $("rcTvOpen").onclick=()=>window.open(tvUrl(),"_blank");

 // ---------- Telefoon: album-overlay ----------
 const albumOverlay=document.createElement("div");
 albumOverlay.id="rcAlbum";
 albumOverlay.setAttribute("role","dialog");
 albumOverlay.setAttribute("aria-label","Avondalbum");
 document.body.appendChild(albumOverlay);
 let albumSleutel="";
 function toonAlbum(d){
  const rc=d.rc||{};
  const open=!!rc.albumOpen&&(rc.album||[]).length>0;
  albumOverlay.classList.toggle("rc-open",open);
  if(!open){albumSleutel="";return}
  const sleutel=(rc.albumIndex||0)+":"+rc.album.length+":"+(rc.album[rc.albumIndex]?.id||"");
  if(sleutel===albumSleutel)return;
  albumSleutel=sleutel;
  const me=(d.players||[]).find(p=>p.id===playerId);
  const host=!!me?.host;
  const moment=rc.album[rc.albumIndex||0];
  albumOverlay.innerHTML=`<div class="rc-album-kaart">
   ${albumMomentHtml(moment)}
   <div class="rc-album-voortgang">📸 Avondalbum · ${(rc.albumIndex||0)+1} / ${rc.album.length}</div>
   <div class="rc-album-nav">
    ${host?`<button type="button" class="secondary" id="rcAlbumVorige" ${(rc.albumIndex||0)===0?"disabled":""}>⬅️ Vorige</button>
    <button type="button" id="rcAlbumVolgende" ${(rc.albumIndex||0)>=rc.album.length-1?"disabled":""}>Volgende ➡️</button>`
    :`<span class="rc-album-detail">De partyleader bladert door het album…</span>`}
   </div>
   <div class="rc-album-nav">
    <button type="button" class="secondary" id="rcAlbumDeel">🔗 Deel album</button>
    ${host?`<button type="button" class="secondary" id="rcAlbumSluit">Sluiten ✕</button>`:""}
   </div></div>`;
  $("rcAlbumVorige")?.addEventListener("click",()=>send("rcAlbum",{actie:"vorige"}));
  $("rcAlbumVolgende")?.addEventListener("click",()=>send("rcAlbum",{actie:"volgende"}));
  $("rcAlbumSluit")?.addEventListener("click",()=>send("rcAlbum",{actie:"sluit"}));
  $("rcAlbumDeel")?.addEventListener("click",async()=>{
   const tekst=albumDeelTekst(state);
   try{
    if(navigator.share){await navigator.share({title:"Avondalbum van de Feesthal",text:tekst});return}
    throw new Error("geen share");
   }catch(e){
    try{await navigator.clipboard.writeText(tekst);
     $("rcAlbumDeel").textContent="✓ Album gekopieerd";
    }catch(e2){}
   }
  });
 }

 // ---------- Telefoon: status verwerken ----------
 const rcBaseRenderState=renderState;
 renderState=function(d){
  rcBaseRenderState(d);
  try{
   const rc=d.rc||{};
   const me=(d.players||[]).find(p=>p.id===playerId);
   const host=!!me?.host;
   strip.querySelectorAll("[data-rc-modus]").forEach(b=>{
    const gekozen=b.dataset.rcModus===(rc.panoModus||"wereld");
    b.classList.toggle("gekozen",gekozen);
    b.setAttribute("aria-pressed",String(gekozen));
    b.disabled=!host;
   });
   strip.querySelectorAll("[data-rc-niveau]").forEach(b=>{
    const gekozen=b.dataset.rcNiveau===(rc.panoNiveau||"normaal");
    b.classList.toggle("gekozen",gekozen);
    b.setAttribute("aria-pressed",String(gekozen));
    b.disabled=!host;
   });
   $("rcModusUitleg").textContent={
    nl:"Pins in en rond Nederland, punten op NL-schaal: 90 km ernaast is al flink mis. De kaart start op Nederland.",
    europa:"Alleen Europese plekken, punten op Europa-schaal. De kaart start op Europa.",
    wereld:"Alle plekken wereldwijd, punten op wereldschaal. De kaart start op de wereldbol.",
   }[rc.panoModus||"wereld"]+(host?"":" Alleen de partyleader kiest de modus.");
   toonAlbum(d);
   const g=d.game,box=$("gameContent");
   // Albumknop op het podium
   if(g?.id==="podium"&&box&&!box.querySelector("#rcAlbumKnop")&&(rc.albumAantal||0)>0){
    const knop=document.createElement("button");
    knop.type="button";knop.id="rcAlbumKnop";
    knop.textContent=host
     ?"📸 Open het avondalbum ("+rc.albumAantal+" momenten)"
     :"📸 Avondalbum: "+rc.albumAantal+" momenten (de partyleader opent het)";
    knop.disabled=!host;
    knop.onclick=()=>send("rcAlbum",{actie:"open"});
    box.appendChild(knop);
   }
   // Progressieve hints in Teken & Raad en Wereldraadsel
   if(g&&box&&!g.revealed&&(g.hintMask||g.letterHint)){
    let hint=$("rcHint");
    if(!hint){
     hint=document.createElement("div");hint.id="rcHint";
     hint.setAttribute("aria-live","polite");
     box.prepend(hint);
    }
    hint.innerHTML=g.hintMask
     ?"💡 "+esc(g.hintMask.mask)+
      `<span class="rc-hint-sub">${g.hintMask.letters} letters`+
      (g.hintMask.volgendeHint?" · "+esc(g.hintMask.volgendeHint):"")+"</span>"
     :"💡 "+esc(g.letterHint);
   }else $("rcHint")?.remove();
  }catch(e){}
 };
}
const RONDE_C_JS="("+rondeCClient.toString()+")();";
// ============================================================
// FEESTHAL ronde D: Doorfluistertekening, publiek/geest-stemmen
// en geluidsmix. Laatste laag vóór het eindblok (na ronde-c),
// script /ronde-d.js, scriptversie x.
//
// 1. Nieuw spel Doorfluistertekening (eigen uitvoering van het
//    bekende doorfluister-principe): iedereen start een keten
//    met een absurde zin, tekent de zin van een ander, de
//    volgende schrijft wat hij ziet, enzovoort. Maximaal
//    6 stappen, minimaal 4 spelers, iedereen tegelijk bezig
//    (parallelle ketens, roulatie zodat niemand zijn eigen
//    keten terugziet). Beloning = het album: alle ketens
//    naast elkaar, stem op je favoriet. Tekeningen gebruiken
//    hetzelfde stroke-formaat als Teken & Raad.
// 2. Publiek/jury: de tafel blijft 12 spelers, maar wie
//    daarna binnenkomt (of zelf kiest voor meekijken) wordt
//    publiek: kijkt mee, chat mee en stemt als "geest" mee
//    met begrensd gewicht (halve stem, publiekstotaal per
//    keuze maximaal 2). Geest-stemmen tellen mee bij de
//    podium-stemming, het keten-album en Meest
//    waarschijnlijke…; bij de Blufquiz zijn ze alleen
//    zichtbaar (geen punten te farmen). Laatkomers die nog
//    niet in de ronde zitten stemmen ook als geest mee.
//    Zodra er een stoel vrij is kan publiek speler worden.
// 3. Geluidsmix op het eigen toestel: muziek / effecten /
//    stem apart, lobby-muziek als gegenereerde loop (geen
//    bestanden), presentator-stem optioneel (standaard uit).
// ============================================================

// ---------- Registratie van het nieuwe spel ----------
if(!ALL_GAME_IDS.includes("keten"))ALL_GAME_IDS.push("keten");
DEFAULT_TIMERS.keten=60;
ROUNDS.keten=2;
ALLE_NAMEN.keten="Doorfluistertekening";
MEER_NAMES.keten="Doorfluistertekening";
if(!MEER_IDS.includes("keten"))MEER_IDS.push("keten");
if(!AVOND_POOL.includes("keten"))AVOND_POOL.push("keten");

const RD_KETEN_MIN=4;
const RD_KETEN_MAX_STAPPEN=6;
const RD_PUBLIEK_MAX=24;
const RD_GEEST_GEWICHT=0.5;
const RD_GEEST_CAP=2; // max. totaal geest-gewicht per keuze
const RD_PROMPTS=[
 "Een beagle rijdt op een bakfiets door Klazienaveen",
 "De burgemeester eet bitterballen in een luchtballon",
 "Een pinguïn opent een snackbar op de Noordpool",
 "Oma doet een wheelie op een scootmobiel",
 "Een octopus speelt drums in een fanfare",
 "De maan wordt gestolen door een wasbeer",
 "Een ridder vecht tegen een stofzuiger",
 "Twee eenden trouwen in een kerk van kaas",
 "Een astronaut maait het gras op Mars",
 "De kat van de buren wint de loterij",
 "Een spook doet boodschappen in pyjama",
 "Een krokodil leert balletdansen",
 "De trein naar Zwartemeer wordt getrokken door geiten",
 "Een visser vangt een onderzeeër met een hengel",
 "Sinterklaas surft op een golf van pepernoten",
 "Een robot wordt verliefd op een broodrooster",
 "De tandarts bouwt een kasteel van tanden",
 "Een olifant past in een telefooncel",
 "Een heks bezorgt pizza's op haar bezem",
 "De vuurtoren draagt een zonnebril",
 "Een koe geeft een concert op de accordeon",
 "Een piraat zoekt schat in de koelkast",
 "De kerstman doet aan waterskiën",
 "Een slak wint een race van een raceauto",
 "Een vampier werkt als zonnebrandverkoper",
 "De kapper knipt het haar van een leeuw",
 "Een kikker wordt koning van de sloot",
 "Een boer melkt een wolk boven het weiland",
 "De geheime zender zendt uit vanaf een hooiberg",
 "Een giraffe speelt verstoppertje in de stad",
 "Een bijenkorf wordt verbouwd tot hotel",
 "De postbode bezorgt een brief aan de maan",
 "Een dino doet mee aan een schoonheidswedstrijd",
 "Twee pinguïns bouwen een iglo van ijsjes",
 "Een tovenaar verandert de regen in limonade",
 "Bruno de beagle bewaakt een berg bitterballen",
];

// ---------- Helpers ----------
const rdIsPubliek=(room,pid)=>!!room.data?.players?.[pid]?.publiek;
function rdPubliekIds(room){
 return Object.values(room.data?.players||{})
  .filter(p=>p.connected&&p.publiek).map(p=>p.id);
}
// Publiek telt niet mee als speler: deelnemers, klaar-tellers,
// host-overdracht en "iedereen klaar" kijken alleen naar de tafel.
FeesthalRoom.prototype.connectedIds=function(){
 return Object.values(this.data?.players||{})
  .filter(p=>p.connected&&!p.publiek).map(p=>p.id);
};
function rdRestore(room){
 if(room._rdRestored||!room.data)return;
 room._rdRestored=true;
 const s=room.data.secret||{};
 if(room.keten===undefined)room.keten=s.keten||null;
 if(room.rdGeest===undefined)room.rdGeest=s.rdGeest||null;
}
// Keten/geest-stemmen overleven een Durable-Object-herstart via
// data.secret (zelfde truc als feesthal-fix.js, die de sleutel
// zelf overschrijft; daarom hier ná de basis-save aanvullen en
// nogmaals wegschrijven).
const rdBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 if(this.data&&this._rdRestored){
  this.data.secret={...(this.data.secret||{}),
   keten:this.keten||null,rdGeest:this.rdGeest||null};
 }
 await rdBaseSave.call(this);
};

// ---------- Publiek: joinen als de tafel vol is (of op verzoek) ----------
const rdBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 rdRestore(this);
 const u=new URL(req.url);
 if(this.data&&(u.pathname==="/check"||u.pathname==="/ws")){
  const id=(u.searchParams.get("id")||"").slice(0,64);
  const bestaand=id?this.data.players[id]:null;
  const spelersVol=this.connectedIds().length>=12;
  const wilPubliek=u.searchParams.get("publiek")==="1";
  const wordtPubliek=!!(bestaand?.publiek)||wilPubliek||(!bestaand&&spelersVol);
  if(u.pathname==="/check"&&!bestaand&&spelersVol
     &&!this.data.kamerOpSlot&&!(id&&this.data.kicked?.[id])){
   // Tafel vol is geen weigering meer: je komt als publiek binnen.
   return json({ok:true,publiek:true});
  }
  if(u.pathname==="/ws"&&wordtPubliek&&id&&id!==this.data.hostId){
   const name=(u.searchParams.get("name")||"")
    .replace(/[\u0000-\u001f]/g,"").trim().slice(0,18);
   if(!name)return new Response("Naam ontbreekt",{status:400});
   if(!bestaand){
    if(id&&this.data.kicked?.[id])
     return new Response("Uit de kamer gezet",{status:403});
    if(this.data.kamerOpSlot)
     return new Response("🔒 Deze kamer is op slot gezet door de partyleider. Vraag de partyleider om de kamer weer te openen.",{status:403});
    if(rdPubliekIds(this).length>=RD_PUBLIEK_MAX)
     return new Response("Ook het publiek zit vol",{status:409});
   }
   const avatar=/^[a-z]{3,16}$/.test(u.searchParams.get("avatar")||"")
    ?u.searchParams.get("avatar"):"captain";
   const color=/^#[0-9a-fA-F]{6}$/.test(u.searchParams.get("color")||"")
    ?u.searchParams.get("color"):"#e8ad55";
   const pair=new WebSocketPair(),client=pair[0],server=pair[1];
   this.ctx.acceptWebSocket(server);
   server.serializeAttachment({id});
   const old=bestaand||{};
   this.data.players[id]={...old,id,name,avatar,color,connected:true,
    host:false,publiek:true,score:old.score||0};
   await this.save();
   this.broadcast();
   for(const m of this.data.chat||[])
    server.send(JSON.stringify({type:"chat",message:m}));
   if(!bestaand)this.meerSay(`👻 ${name} kijkt mee als publiek en stemt als geest mee.`);
   return new Response(null,{status:101,webSocket:client});
  }
 }
 return rdBaseFetch.call(this,req);
};

// ---------- Doorfluistertekening: starten ----------
function rdKetenOpdracht(room,pid){
 const g=room.data.game,k=room.keten;
 if(!g||g.id!=="keten"||!k)return null;
 const i=g.participants.indexOf(pid);
 if(i<0)return null;
 const n=g.participants.length;
 const c=((i-g.stap)%n+n)%n;
 const keten=k.ketens[c];
 if(!keten)return null;
 if(g.fase==="teken"){
  const tekst=g.stap===0?keten.prompt:keten.stappen[g.stap-1]?.tekst;
  return{type:"teken",tekst:tekst||keten.prompt,stap:g.stap+1,
   stappen:g.stappenTotaal};
 }
 if(g.fase==="zin"){
  const vorige=keten.stappen[g.stap-1];
  return{type:"zin",tekening:vorige?.strokes||[],stap:g.stap+1,
   stappen:g.stappenTotaal};
 }
 return null;
}
function rdKetenAlbum(room,metStemmen){
 const g=room.data.game,k=room.keten;
 if(!k)return[];
 const naam=pid=>room.data.players[pid]?.name||"Speler";
 const telling=rdKetenTelling(room);
 return k.ketens.map((keten,c)=>({
  starter:naam(keten.starter),starterId:keten.starter,
  prompt:keten.prompt,
  stappen:keten.stappen.map(s=>({
   type:s.type,door:naam(s.door),leeg:!!s.leeg,
   ...(s.type==="zin"?{tekst:s.tekst}:{strokes:s.strokes||[]}),
  })),
  stemmen:metStemmen?telllingRond(telling[c]?.gewicht||0):null,
  geestStemmen:metStemmen?(telling[c]?.geest||0):null,
 }));
}
const telllingRond=v=>Math.round(v*2)/2;
function rdKetenTelling(room){
 const g=room.data.game,k=room.keten;
 const telling=(k?.ketens||[]).map(()=>({gewicht:0,geest:0,geestGewicht:0}));
 if(!k)return telling;
 for(const[pid,idx]of Object.entries(k.stemmen||{})){
  if(!telling[idx])continue;
  if(g.participants.includes(pid)&&!rdIsPubliek(room,pid)){
   telling[idx].gewicht+=1;
  }else{
   telling[idx].geest+=1;
   telling[idx].geestGewicht+=RD_GEEST_GEWICHT;
  }
 }
 for(const t of telling)
  t.gewicht+=Math.min(RD_GEEST_CAP,t.geestGewicht);
 return telling;
}
Object.assign(FeesthalRoom.prototype,{
 rdKetenStart(round){
  const ids=this.connectedIds();
  if(ids.length<RD_KETEN_MIN)return false;
  const stappenTotaal=Math.min(RD_KETEN_MAX_STAPPEN,ids.length);
  const gebruikt=new Set(this.keten?.gebruiktePrompts||[]);
  let vers=RD_PROMPTS.filter(p=>!gebruikt.has(p));
  if(vers.length<ids.length){gebruikt.clear();vers=RD_PROMPTS.slice()}
  const prompts=shuffle(vers).slice(0,ids.length);
  prompts.forEach(p=>gebruikt.add(p));
  this.keten={
   gebruiktePrompts:[...gebruikt],
   ketens:ids.map((pid,i)=>({starter:pid,prompt:prompts[i],stappen:[]})),
   stemmen:{},ingeleverd:{},
  };
  const startedAt=Date.now();
  this.data.game={id:"keten",phase:"playing",round:round||0,
   total:this.roundsFor("keten"),participants:ids,guesses:{},results:{},
   revealed:false,fase:"teken",stap:0,stappenTotaal,
   startedAt,endsAt:startedAt+this.timer("keten")*1000};
  return true;
 },
 rdKetenVolgende(){
  const g=this.data.game;
  if(this.goalDone()||g.round+1>=this.roundsFor("keten")
     ||this.connectedIds().length<RD_KETEN_MIN){
   if(this.connectedIds().length<RD_KETEN_MIN&&g.round+1<this.roundsFor("keten"))
    this.meerSay("👻 Te weinig spelers aan tafel voor een nieuwe keten: naar het podium!");
   this.makePodium();
  }else this.rdKetenStart(g.round+1);
 },
});

// Fase-overgang + eindscoring via extraReveal: zo loopt de hele
// bestaande onthullingsketen mee (dubbele punten, album,
// score-uitleg, auto-doorgaan) en onthult de timer/host-skip
// gewoon via revealCurrent.
const rdBaseExtraReveal=FeesthalRoom.prototype.extraReveal;
FeesthalRoom.prototype.extraReveal=function(){
 const g=this.data.game;
 if(!g||g.id!=="keten")return rdBaseExtraReveal.call(this);
 const k=this.keten;
 if(!k){g.revealed=true;g.results={};return}
 if(g.fase==="teken"||g.fase==="zin"){
  // Ontbrekende schakels opvullen, anders loopt de keten vast.
  const n=g.participants.length;
  for(let c=0;c<k.ketens.length;c++){
   if(k.ketens[c].stappen[g.stap])continue;
   const door=g.participants[(c+g.stap)%n];
   k.ketens[c].stappen[g.stap]=g.fase==="teken"
    ?{type:"tekening",door,strokes:[],leeg:true}
    :{type:"zin",door,tekst:"Iets heel mysterieus gebeurt hier",leeg:true};
  }
  g.stap++;
  g.guesses={};
  g.startedAt=Date.now();
  if(g.stap>=g.stappenTotaal){
   g.fase="stem";
   g.endsAt=g.startedAt+Math.max(30,Math.round(this.timer("keten")*0.75))*1000;
   this.meerSay("📖 Het album gaat open! Blader door de ketens en stem op je favoriet.");
  }else{
   g.fase=g.stap%2===0?"teken":"zin";
   g.endsAt=g.startedAt+this.timer("keten")*1000;
  }
  return;
 }
 // Fase "stem" -> eindonthulling met punten.
 g.revealed=true;
 const telling=rdKetenTelling(this);
 const maxGewicht=Math.max(0,...telling.map(t=>t.gewicht));
 g.favoriet=maxGewicht>0
  ?telling.map((t,c)=>t.gewicht===maxGewicht?c:-1).filter(c=>c>=0):[];
 g.album=rdKetenAlbum(this,true);
 const personal={};
 g.results={};
 const naam=pid=>this.data.players[pid]?.name||"Speler";
 for(const pid of g.participants){
  const ingeleverd=k.ingeleverd[pid]||0;
  let pts=200+ingeleverd*50;
  const eigenKeten=k.ketens.findIndex(keten=>keten.starter===pid);
  const favorietStemmen=eigenKeten>=0?telllingRond(telling[eigenKeten].gewicht):0;
  pts+=Math.round(favorietStemmen*200);
  // Bijdragers aan een geliefde keten delen een beetje mee.
  k.ketens.forEach((keten,c)=>{
   if(telling[c].gewicht>0&&keten.stappen.some(s=>s.door===pid&&!s.leeg))
    pts+=Math.round(telling[c].gewicht*30);
  });
  personal[pid]=pts;
  const mijnStem=k.stemmen[pid];
  g.results[pid]={points:pts,
   correct:ingeleverd>=Math.ceil(g.stappenTotaal/2),
   ingeleverd,favorietStemmen,
   keuze:mijnStem!=null&&k.ketens[mijnStem]
    ?"favoriete keten: die van "+naam(k.ketens[mijnStem].starter)
    :"keten doorgefluisterd"};
 }
 this.award(g,personal,this.data.settings.games.keten);
};

// Iedereen klaar met deze stap? Dan meteen door (publiek blokkeert nooit).
const rdBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data?.game;
 if(g?.id==="keten"&&g.phase==="playing"&&!g.revealed&&!g.pausedAt){
  const live=g.participants.filter(pid=>this.data.players[pid]?.connected);
  if(live.length&&live.every(pid=>g.guesses[pid]))
   await this.revealCurrent();
  return;
 }
 return rdBaseAuto.call(this);
};

// Volgende ronde (auto-doorgaan + host-skip na onthulling).
const rdBaseVbNext=FeesthalRoom.prototype.vbNext;
FeesthalRoom.prototype.vbNext=function(){
 const g=this.data.game;
 if(g?.id==="keten"&&g.revealed){this.rdKetenVolgende();return true}
 return rdBaseVbNext.call(this);
};

// Podium-stemming: publiek stemt als geest mee (begrensd gewicht).
FeesthalRoom.prototype.meerTally=function(){
 const t={},geest={};
 for(const pid of Object.keys(this.votes||{})){
  const v=this.votes[pid];
  if(!v||!this.data.players[pid]?.connected)continue;
  if(rdIsPubliek(this,pid))geest[v]=(geest[v]||0)+RD_GEEST_GEWICHT;
  else t[v]=(t[v]||0)+1;
 }
 for(const[v,w]of Object.entries(geest))
  t[v]=(t[v]||0)+Math.min(RD_GEEST_CAP,w);
 return t;
};
// Winnaar is de keten? Dan starten wij hem (meerStart kent hem niet).
const rdBaseMeerStart=FeesthalRoom.prototype.meerStart;
FeesthalRoom.prototype.meerStart=async function(forceerPick){
 const t=this.meerTally(),vals=Object.values(t);
 const best=vals.length?Math.max(...vals):0;
 const top=best?Object.keys(t).filter(k=>t[k]===best):[this.meerLast||"quiz"];
 const pick=forceerPick&&MEER_IDS.includes(forceerPick)
  ?forceerPick:top[Math.floor(Math.random()*top.length)];
 if(pick!=="keten")return rdBaseMeerStart.call(this,pick);
 if(this.connectedIds().length<RD_KETEN_MIN){
  this.meerSay(`🔗 Doorfluistertekening heeft minimaal ${RD_KETEN_MIN} spelers nodig. Kies een ander spel!`);
  return;
 }
 this.freshStartIfNeeded();
 this.data.gameStarted=true;
 this.rdKetenStart(0);
 this.votes={};
 this.meerSay("Volgend spel: "+MEER_NAMES.keten);
};
// Avondmodus: keten mag meedoen, maar niet met te weinig spelers.
const rdBaseAvondSpeel=FeesthalRoom.prototype.avondSpeel;
FeesthalRoom.prototype.avondSpeel=async function(){
 const av=this.data.avond;
 if(av?.active&&av.queue[av.index]==="keten"){
  if(this.connectedIds().length<RD_KETEN_MIN){
   av.queue[av.index]="zeg";
   this.meerSay("🔗 Te weinig spelers voor Doorfluistertekening: we spelen Zeg hetzelfde.");
  }else{
   av.startScores={};
   for(const pid of Object.keys(this.data.players))
    av.startScores[pid]=this.data.players[pid].score||0;
   this.rdKetenStart(0);
   return;
  }
 }
 return rdBaseAvondSpeel.call(this);
};

// Podium-ranglijst: alleen spelers, publiek staat ernaast.
const rdBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 rdBasePodium.call(this);
 const g=this.data.game;
 if(g?.id==="podium"){
  g.ranking=(g.ranking||[]).filter(p=>!this.data.players[p.id]?.publiek);
  g.publiekAantal=rdPubliekIds(this).length;
 }
};

// ---------- Geest-stemmen bij Blufquiz / Meest waarschijnlijke ----------
function rdGeestKey(g){return g.id+":"+g.round+":"+(g.startedAt||"")}
function rdGeestVotes(room,g){
 if(!room.rdGeest||room.rdGeest.key!==rdGeestKey(g))return{};
 return room.rdGeest.votes||{};
}
const rdBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 await rdBaseReveal.call(this);
 if(!g||!g.revealed)return;
 try{
  // Blufquiz: geest-stemmen alleen zichtbaar, geen punten.
  if(g.id==="bluf"&&g.optiesUitslag){
   const votes=rdGeestVotes(this,g);
   const telling={};
   for(const v of Object.values(votes))telling[v]=(telling[v]||0)+1;
   g.optiesUitslag.forEach((o,i)=>{o.geest=telling[i]||0});
   g.geestTotaal=Object.keys(votes).length;
  }
  // Meest waarschijnlijke…: geest-gewicht telt echt mee.
  if(g.id==="waarschijnlijk"){
   const votes=rdGeestVotes(this,g);
   const geestPer={};
   for(const doel of Object.values(votes))
    geestPer[doel]=(geestPer[doel]||0)+RD_GEEST_GEWICHT;
   g.geestTotaal=Object.keys(votes).length;
   if(g.geestTotaal&&this.data.settings.games.waarschijnlijk?.mode!=="teams"){
    const zat=this.zat||{};
    const telling={};
    for(const pid of g.participants)
     if(zat.picks?.[pid])telling[zat.picks[pid]]=(telling[zat.picks[pid]]||0)+1;
    for(const[doel,w]of Object.entries(geestPer))
     telling[doel]=(telling[doel]||0)+Math.min(RD_GEEST_CAP,w);
    const max=Math.max(0,...Object.values(telling));
    const winnaars=Object.keys(telling).filter(pid=>telling[pid]===max&&max>0);
    const naam=pid=>this.data.players[pid]?.name||"Speler";
    const factor=g.round+1>=g.total?2:1; // dubbele punten laatste ronde
    for(const pid of g.participants){
     const goed=winnaars.includes(zat.picks?.[pid]);
     let pts=goed?600:0;
     if(winnaars.includes(pid))pts+=300;
     const oud=g.results[pid]?.points||0;
     const delta=pts-oud;
     if(delta){
      this.addScore(pid,delta*factor);
      if(g.scoreUitleg?.[pid]){
       g.scoreUitleg[pid].basis=Math.max(0,g.scoreUitleg[pid].basis+delta);
       g.scoreUitleg[pid].totaal+=delta*factor;
       if(factor===2)g.scoreUitleg[pid].dubbel+=delta;
      }
      const rij=g.rbOnthulling?.keuzes?.find(k=>k.id===pid);
      if(rij){rij.punten+=delta*factor;rij.correct=goed}
     }
     g.results[pid]={...g.results[pid],points:pts,correct:goed,
      stemmen:telllingRond(telling[pid]||0),
      geestStemmen:Object.values(votes).filter(v=>v===pid).length};
    }
    g.winnaars=winnaars.map(naam);
   }
  }
  // Keten-album als avondmoment (ronde-c kent dit spel niet).
  if(g.id==="keten"&&!g.rdAlbumGeteld){
   g.rdAlbumGeteld=true;
   const fav=(g.favoriet||[])[0];
   const album=g.album||[];
   if(fav!=null&&album[fav]){
    const rc=rcData(this);
    rc.album.push({id:"keten:"+g.round+":"+(g.startedAt||""),spel:"keten",
     icoon:"🔗",titel:"Favoriete doorfluisterketen",
     wie:album[fav].starter,
     tekst:"“"+album[fav].prompt+"”",
     detail:"Eindigde als: “"+(album[fav].stappen.filter(s=>s.type==="zin").at(-1)?.tekst
       ||"een tekening")+"” · "+album[fav].stemmen+" stemmen"
       +(album[fav].geestStemmen?" (waarvan "+album[fav].geestStemmen+" geest)":"")});
    if(rc.album.length>30)rc.album=rc.album.slice(-30);
   }
  }
 }catch(e){}
};

// ---------- Berichten ----------
const RD_PUBLIEK_TOEGESTAAN=["chat","reactie","profiel","vote","rbReady",
 "rbPoll","rdGeestStem","rdWordSpeler","ketenStem"];
const rdBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 rdRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const att=ws.deserializeAttachment?.()||{};
 if(att.tv)return rdBaseHandle.call(this,ws,raw);
 const id=att.id,me=id?this.data?.players?.[id]:null;
 if(!p||!me)return rdBaseHandle.call(this,ws,raw);
 const g=this.data.game;
 const fout=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};

 if(me.publiek&&!RD_PUBLIEK_TOEGESTAAN.includes(p.type)){
  fout("👻 Je bent publiek: je kijkt mee en stemt als geest mee, maar speelt niet mee. Er is een stoel vrij zodra iemand weggaat!");
  return;
 }
 if(p.type==="hostOverdracht"&&me.host&&this.data.players[p.targetId]?.publiek){
  fout("👻 Publiek kan geen partyleider worden. Kies een speler aan tafel.");
  return;
 }
 if(p.type==="rdWordSpeler"&&me.publiek){
  if(this.connectedIds().length>=12){
   fout("🪑 De tafel zit nog vol (12 spelers). Zodra er een stoel vrij is, kun je aanschuiven!");
   return;
  }
  me.publiek=false;
  this.meerSay(`🪑 ${me.name} schuift aan tafel en speelt vanaf de volgende ronde mee!`);
  return this.commit();
 }
 if(p.type==="rdWordPubliek"&&!me.publiek){
  if(me.host){fout("👑 De partyleider kan geen publiek worden. Draag eerst het leiderschap over.");return}
  me.publiek=true;
  // Niet meer meetellen in de lopende ronde, anders blokkeert
  // publiek de onthulling (mag niet pinnen/raden, telt wel mee).
  if(g?.participants)g.participants=g.participants.filter(x=>x!==id);
  if(g?.guessers)g.guessers=g.guessers.filter(x=>x!==id);
  this.meerSay(`👻 ${me.name} kijkt voortaan mee als publiek.`);
  await this.autoReveal();
  return this.commit();
 }
 if(p.type==="rdGeestStem"){
  if(!g||g.revealed||g.phase!=="playing"||g.pausedAt)return;
  if(g.participants?.includes(id))return; // spelers stemmen gewoon mee
  const geldig=(g.id==="bluf"&&g.fase==="stem"
     &&Number.isInteger(Number(p.value))&&(g.options||[])[Number(p.value)]!==undefined)
   ||(g.id==="waarschijnlijk"&&g.participants.includes(String(p.value)));
  if(!geldig)return;
  const key=rdGeestKey(g);
  if(!this.rdGeest||this.rdGeest.key!==key)this.rdGeest={key,votes:{}};
  this.rdGeest.votes[id]=g.id==="bluf"?Number(p.value):String(p.value);
  return this.commit();
 }
 if(p.type==="startGame"&&p.gameId==="keten"){
  if(!me.host)return;
  if(g&&g.id!=="podium"){fout("Er loopt al een spel. Beëindig het eerst.");return}
  if(this.data.avond?.active&&g?.id==="podium"){
   fout("De avondmodus loopt: gebruik de knop voor het volgende spel.");return;
  }
  if(this.connectedIds().length<RD_KETEN_MIN){
   fout(`🔗 Doorfluistertekening heeft minimaal ${RD_KETEN_MIN} spelers aan tafel nodig (nu ${this.connectedIds().length}). Publiek telt niet mee!`);
   return;
  }
  this.freshStartIfNeeded();
  this.data.gameStarted=true;
  this.rdKetenStart(0);
  return this.commit();
 }
 if(g?.id==="keten"&&g.phase==="playing"&&!g.revealed&&g.pausedAt
    &&["ketenReveal","ketenStem","ketenZin","ketenTekening"].includes(p.type)){
  fout("Even pauze 🍺 De partyleider hervat het spel zo weer.");
  return;
 }
 if(g?.id==="keten"&&g.phase==="playing"&&!g.revealed
    &&["ketenReveal","ketenStem","ketenZin","ketenTekening"].includes(p.type)){
  if(p.type==="ketenReveal"&&me.host){await this.revealCurrent();return this.commit()}
  if(p.type==="ketenStem"&&g.fase==="stem"){
   const idx=Number(p.value);
   if(!Number.isInteger(idx)||!this.keten?.ketens[idx])return;
   if(this.keten.ketens[idx].starter===id){
    fout("🔗 Stem op de keten van een ander, niet op je eigen startzin.");return;
   }
   this.keten.stemmen[id]=idx;
   if(g.participants.includes(id)){
    g.guesses[id]=true;
    await this.autoReveal();
   }
   return this.commit();
  }
  if(!g.participants.includes(id))return rdBaseHandle.call(this,ws,raw);
  if(g.guesses[id])return;
  const opdracht=rdKetenOpdracht(this,id);
  if(!opdracht)return;
  const n=g.participants.length;
  const i=g.participants.indexOf(id);
  const c=((i-g.stap)%n+n)%n;
  if(p.type==="ketenZin"&&g.fase==="zin"){
   const tekst=String(p.value??"").replace(/[\u0000-\u001f]/g,"")
    .trim().slice(0,90);
   if(tekst.length<2){fout("✍️ Schrijf een zin van minstens 2 tekens.");return}
   this.keten.ketens[c].stappen[g.stap]={type:"zin",door:id,tekst};
  }else if(p.type==="ketenTekening"&&g.fase==="teken"){
   const strokes=(Array.isArray(p.strokes)?p.strokes:[]).slice(0,25)
    .map(st=>{
     const pts=(Array.isArray(st?.points)?st.points:[])
      .filter(pt=>Array.isArray(pt)&&pt.length===2
       &&pt.every(v=>Number.isFinite(v)&&v>=0&&v<=1))
      .filter((pt,j,arr)=>j===0||j===arr.length-1
       ||Math.hypot(pt[0]-arr[j-1][0],pt[1]-arr[j-1][1])>0.004)
      .slice(0,60)
      .map(pt=>[Math.round(pt[0]*1000)/1000,Math.round(pt[1]*1000)/1000]);
     return{color:/^#[0-9a-fA-F]{6}$/.test(st?.color||"")?st.color:"#202331",
      width:clamp(st?.width,1,18,5),points:pts};
    }).filter(st=>st.points.length>=2);
   if(!strokes.length){fout("✏️ Teken eerst iets voordat je inlevert.");return}
   this.keten.ketens[c].stappen[g.stap]={type:"tekening",door:id,strokes};
  }else return rdBaseHandle.call(this,ws,raw);
  this.keten.ingeleverd[id]=(this.keten.ingeleverd[id]||0)+1;
  g.guesses[id]=true;
  await this.autoReveal();
  return this.commit();
 }
 if(p.type==="ketenNext"&&me.host&&g?.id==="keten"&&g.revealed){
  this.rdKetenVolgende();
  return this.commit();
 }
 return rdBaseHandle.call(this,ws,raw);
};

// ---------- Status: opdracht/album/geest/publiek meesturen ----------
const rdBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rdBaseState.call(this,viewerId);
 if(!this.data)return m;
 rdRestore(this);
 // Spelers eerst, publiek achteraan (tafel toont de eerste 12).
 m.players=(m.players||[]).slice()
  .sort((a,b)=>(a.publiek?1:0)-(b.publiek?1:0));
 const publiek=rdPubliekIds(this);
 m.rd={
  publiekIds:publiek,
  publiekNamen:publiek.map(pid=>this.data.players[pid]?.name||"Publiek"),
  mijnPubliek:rdIsPubliek(this,viewerId),
  spelersAantal:this.connectedIds().length,
  publiekAantal:publiek.length,
  kanMeedoen:rdIsPubliek(this,viewerId)&&this.connectedIds().length<12,
 };
 const g=m.game,echt=this.data.game;
 if(g&&echt){
  if(echt.id==="keten"){
   if(!echt.revealed&&echt.fase!=="stem"){
    g.mijnOpdracht=rdKetenOpdracht(this,viewerId);
    delete g.album;
   }else{
    g.album=echt.revealed?(echt.album||rdKetenAlbum(this,true))
     :rdKetenAlbum(this,false);
    g.mijnStem=this.keten?.stemmen?.[viewerId]??null;
   }
  }
  if((echt.id==="bluf"&&echt.fase==="stem")||echt.id==="waarschijnlijk"){
   const votes=rdGeestVotes(this,echt);
   g.geest={aantal:Object.keys(votes).length,
    mijn:votes[viewerId]??null,
    magStemmen:!echt.participants?.includes(viewerId)
     &&!!this.data.players[viewerId]};
  }
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-d.js ----------
function rondeDClient(){
 const esc=s=>escapeHtml(String(s??""));
 const rustig=()=>document.body.dataset.effects==="off"
  ||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const st=document.createElement("style");
 st.textContent=`
 .rd-tegelbeeld{width:100%;border-radius:12px;overflow:hidden;line-height:0}
 .rd-tegelbeeld svg{width:100%;height:auto;display:block}
 .rd-publiek-strip{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:#ffffff14;border:1px dashed #ffffff55;font-weight:700}
 .rd-geest{margin:10px 0;padding:12px;border-radius:16px;
  background:#2a1a3a;border:1px solid #7a4a9a;color:#ecd9ff}
 .rd-geest .geo-choices{margin:8px 0 0}
 .rd-geest-knop.gekozen{outline:3px solid #fff;outline-offset:2px;
  box-shadow:0 0 0 5px #b07fe8}
 #rdKeten{display:flex;flex-direction:column;gap:8px;min-height:0}
 html body[data-ingame] #rdKeten{flex:1 1 auto;overflow:hidden}
 #rdKeten>*{flex:none;min-height:0}
 #rdKeten .rd-album{flex:1 1 auto;min-height:0}
 #rdKeten .players{flex:0 1 auto;overflow-y:auto;min-height:0}
 #rdKeten .rd-opdracht{font-size:clamp(18px,5vw,24px);font-weight:900;
  text-align:center;margin:2px 0}
 #rdCanvas{width:100%;height:min(40dvh,340px);min-height:110px;flex:0 1 auto;
  background:#fff;border-radius:16px;border:2px solid #d5d9e2;touch-action:none}
 .rd-kleuren{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
 .rd-kleur{width:38px;height:38px;border-radius:50%;padding:0;flex:none;
  border:2px solid #ffffff66;box-shadow:none}
 .rd-kleur.gekozen{outline:3px solid #fff;outline-offset:2px;
  transform:scale(1.15)}
 .rd-album{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;
  padding:4px 2px 10px;min-height:0}
 .rd-ketenkaart{flex:0 0 min(86vw,340px);scroll-snap-align:center;
  background:#ffffff12;border:1px solid #ffffff33;border-radius:18px;
  padding:12px;display:flex;flex-direction:column;gap:8px;
  overflow-y:auto;max-height:100%;overscroll-behavior:contain}
 .rd-ketenkaart.favoriet{border:2px solid #f5d04a;
  box-shadow:0 0 24px #f5d04a44}
 .rd-stap{animation:rdStapIn .45s ease both}
 .rd-stap .rd-door{font-size:11px;opacity:.75;font-weight:800;
  text-transform:uppercase;letter-spacing:.06em}
 .rd-stap-zin{font-size:17px;font-weight:800;line-height:1.3}
 .rd-tekening{width:100%;aspect-ratio:4/3;background:#fff;border-radius:12px}
 @keyframes rdStapIn{from{opacity:0;transform:translateY(10px)}
  to{opacity:1;transform:none}}
 .rd-stemknop{position:sticky;bottom:0;margin-top:auto}
 .rd-stemknop.gekozen{outline:3px solid #fff;outline-offset:2px;
  box-shadow:0 0 0 5px #f5d04a}
 .rd-mix-rij{display:grid;grid-template-columns:110px 1fr 44px;gap:8px;
  align-items:center;margin:8px 0}
 .rd-mix-rij input[type=range]{min-height:40px}
 @media (prefers-reduced-motion:reduce){
  .rd-stap{animation:none}.rd-kleur.gekozen{transform:none}}
 body[data-effects="off"] .rd-stap{animation:none}
 `;
 document.head.appendChild(st);

 // ---------- Geluidsmix (alleen dit toestel) ----------
 const MIX_KEY="feesthal-geluidmix";
 let mix={muziek:0.5,effecten:0.8,stem:0,lobbyMuziek:false};
 try{mix={...mix,...JSON.parse(localStorage.getItem(MIX_KEY)||"{}")}}catch(e){}
 const bewaarMix=()=>{try{localStorage.setItem(MIX_KEY,JSON.stringify(mix))}catch(e){}};
 const gedempt=()=>localStorage.getItem("feesthal-mute")==="1";
 // Effecten-volume: bestaande geluiden maken hun AudioContext pas
 // bij het eerste geluid aan, dus een wrapper om de constructor
 // kan alle effecten door één master-gain sturen.
 const EchteAC=window.AudioContext||window.webkitAudioContext;
 const effectGains=[];
 if(EchteAC&&!window.__rdMixPatch){
  window.__rdMixPatch=true;
  const Gewikkeld=function(...args){
   const ctx=new EchteAC(...args);
   try{
    const gain=ctx.createGain();
    gain.gain.value=gedempt()?0:mix.effecten;
    gain.connect(ctx.destination);
    Object.defineProperty(ctx,"destination",{value:gain});
    effectGains.push(gain);
   }catch(e){}
   return ctx;
  };
  Gewikkeld.prototype=EchteAC.prototype;
  window.AudioContext=Gewikkeld;
  if(window.webkitAudioContext)window.webkitAudioContext=Gewikkeld;
 }
 const zetEffecten=()=>effectGains.forEach(g=>{
  try{g.gain.value=gedempt()?0:mix.effecten}catch(e){}});
 // Lobby-muziek: zachte gegenereerde loop, geen bestanden.
 let muziekCtx=null,muziekTimer=null,muziekStap=0;
 const AKKOORDEN=[[261.6,329.6,392],[220,261.6,329.6],
  [174.6,220,261.6],[196,246.9,293.7]];
 function muziekNoot(){
  if(!muziekCtx||gedempt()||mix.muziek<=0)return;
  const akkoord=AKKOORDEN[Math.floor(muziekStap/4)%AKKOORDEN.length];
  const freq=akkoord[muziekStap%akkoord.length]*(muziekStap%8>=4?2:1);
  muziekStap++;
  try{
   const o=muziekCtx.createOscillator(),g=muziekCtx.createGain();
   const t=muziekCtx.currentTime;
   o.type="sine";o.frequency.value=freq;
   g.gain.setValueAtTime(0.0001,t);
   g.gain.exponentialRampToValueAtTime(0.05*mix.muziek,t+0.04);
   g.gain.exponentialRampToValueAtTime(0.0001,t+0.85);
   o.connect(g);g.connect(muziekCtx.destination);
   o.start(t);o.stop(t+0.9);
  }catch(e){}
 }
 function zetLobbyMuziek(inLobby){
  const aan=!!(mix.lobbyMuziek&&inLobby&&mix.muziek>0&&!gedempt());
  if(aan&&!muziekTimer){
   try{
    if(!muziekCtx&&EchteAC)muziekCtx=new EchteAC();
    muziekCtx?.resume?.();
   }catch(e){}
   muziekNoot();
   muziekTimer=setInterval(muziekNoot,620);
  }else if(!aan&&muziekTimer){
   clearInterval(muziekTimer);muziekTimer=null;
  }
 }
 document.addEventListener("pointerdown",()=>{
  try{muziekCtx?.resume?.()}catch(e){}
  zetLobbyMuziek(!state?.game||state.game.id==="podium");
 });
 // Presentator-stem (standaard uit: volume 0).
 let laatsteStem="";
 function spreek(tekst,sleutel){
  if(!mix.stem||mix.stem<=0||gedempt()||!window.speechSynthesis)return;
  const dedupe=(sleutel||"")+":"+tekst;
  if(dedupe===laatsteStem)return;
  laatsteStem=dedupe;
  try{
   speechSynthesis.cancel();
   const u=new SpeechSynthesisUtterance(tekst);
   u.lang="nl-NL";u.volume=Math.min(1,mix.stem);u.rate=1.05;
   speechSynthesis.speak(u);
  }catch(e){}
 }
 // Mix-paneel in Uiterlijk & voorkeuren.
 try{
  const kaart=document.querySelector("#panel-look .card");
  if(kaart&&!$("rdMix")){
   const sec=document.createElement("div");
   sec.className="setting-section";sec.id="rdMix";
   sec.innerHTML=`<h3>🎚️ Geluidsmix</h3>
    <p class="note">Alleen voor dit toestel. De algemene geluidsknop blijft de hoofdschakelaar.</p>
    ${[["muziek","🎵 Muziek"],["effecten","💥 Effecten"],["stem","🎙️ Stem"]]
     .map(([k,label])=>`<div class="rd-mix-rij"><label for="rdMix-${k}">${label}</label>
      <input type="range" id="rdMix-${k}" min="0" max="100" value="${Math.round(mix[k]*100)}">
      <span id="rdMix-${k}-waarde">${Math.round(mix[k]*100)}%</span></div>`).join("")}
    <button type="button" id="rdLobbyMuziek" class="secondary" aria-pressed="${!!mix.lobbyMuziek}">
     ${mix.lobbyMuziek?"🎵 Lobby-muziek: aan":"🔇 Lobby-muziek: uit"}</button>
    <p class="note">Stem = de presentator leest spelstart, onthulling en podium voor. Standaard uit.</p>`;
   kaart.appendChild(sec);
   ["muziek","effecten","stem"].forEach(k=>{
    $("rdMix-"+k)?.addEventListener("input",e=>{
     mix[k]=Number(e.target.value)/100;
     const w=$("rdMix-"+k+"-waarde");
     if(w)w.textContent=e.target.value+"%";
     bewaarMix();zetEffecten();
     zetLobbyMuziek(!state?.game||state.game.id==="podium");
    });
   });
   $("rdLobbyMuziek")?.addEventListener("click",()=>{
    mix.lobbyMuziek=!mix.lobbyMuziek;bewaarMix();
    const b=$("rdLobbyMuziek");
    b.textContent=mix.lobbyMuziek?"🎵 Lobby-muziek: aan":"🔇 Lobby-muziek: uit";
    b.setAttribute("aria-pressed",String(!!mix.lobbyMuziek));
    zetLobbyMuziek(!state?.game||state.game.id==="podium");
   });
  }
 }catch(e){}

 // ---------- Publiek kiezen op het startscherm ----------
 let publiekAan=localStorage.getItem("feesthal-publiek")==="1";
 try{
  const joinBox=$("joinBox");
  if(joinBox&&!$("rdPubliekKeuze")){
   const b=document.createElement("button");
   b.type="button";b.id="rdPubliekKeuze";b.className="secondary";
   const zetLabel=()=>{
    b.textContent=publiekAan
     ?"👻 Je komt binnen als publiek (geest-stemmen)"
     :"👻 Alleen meekijken als publiek";
    b.setAttribute("aria-pressed",String(publiekAan));
    b.classList.toggle("gekozen",publiekAan);
   };
   zetLabel();
   b.onclick=()=>{
    publiekAan=!publiekAan;
    localStorage.setItem("feesthal-publiek",publiekAan?"1":"0");
    zetLabel();
   };
   joinBox.appendChild(b);
  }
  if(typeof profileData==="function"){
   const basisProfile=profileData;
   profileData=function(){
    const p=basisProfile();
    if(p&&publiekAan)p.publiek="1";
    return p;
   };
  }
 }catch(e){}

 // ---------- Speltegel + instellingen-optie ----------
 try{
  const raster=$("esSpelRaster");
  const kaart=document.querySelector("#panel-games .card");
  if((raster||kaart)&&!$("start_keten")){
   const t=document.createElement("div");
   t.className="game-tile lq-spelkaart";
   t.dataset.game="keten";t.dataset.esCat="creatief";
   t.innerHTML=`<span class="rd-tegelbeeld"><svg viewBox="0 0 200 110"
     preserveAspectRatio="xMidYMid slice" role="img" aria-label="Doorfluistertekening">
     <rect width="200" height="110" fill="#fef3c7"/>
     <rect x="14" y="18" width="52" height="36" rx="10" fill="#fff"/>
     <text x="24" y="44" font-size="22">💬</text>
     <text x="70" y="48" font-size="20">➡️</text>
     <rect x="92" y="14" width="46" height="46" rx="6" fill="#fff" stroke="#d6c48a"/>
     <path d="M100 48c8-18 14 2 24-14" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
     <text x="142" y="48" font-size="20">➡️</text>
     <rect x="162" y="18" width="34" height="36" rx="10" fill="#bfdbfe"/>
     <text x="168" y="44" font-size="20">❓</text>
     <text x="52" y="94" font-size="17" font-weight="bold" fill="#78350f">zin → tekening → zin…</text>
     </svg></span>
    <div class="lq-speltekst"><h3>Doorfluistertekening</h3>
    <p>Teken de zin van een ander, de volgende raadt wat hij ziet. Het album is de beloning!</p>
    <span class="lq-spelmeta" id="rdKetenMeta">👥 4–12 spelers · 2 albums · ±10 min</span></div>
    <button id="start_keten" class="hidden">Start</button>`;
   if(raster)raster.appendChild(t);
   else $("gameNotice")?.before(t);
   $("start_keten").onclick=()=>send("startGame",{gameId:"keten"});
   t.addEventListener("click",e=>{
    if(e.target.closest("button"))return;
    const me=state?.players?.find(p=>p.id===playerId);
    if(me?.host)$("start_keten").click();
    else{
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Stem straks op het podium mee over het volgende spel!";
    }
   });
   // Categoriechips kennen deze tegel nog niet: zelf meefilteren.
   document.querySelectorAll("#panel-games button").forEach(chip=>{
    chip.addEventListener("click",()=>{
     const label=chip.textContent||"";
     if(/Alles|Bluf|Kennis|Snelheid|Creatief/.test(label))
      t.classList.toggle("es-verborgen",
       !/Alles|Creatief/.test(label));
    });
   });
  }
  const admin=$("adminGame");
  if(admin&&![...admin.options||[]].some(o=>o.value==="keten"))
   admin.add(new Option("Doorfluistertekening","keten"));
 }catch(e){}

 // ---------- Keten-scherm ----------
 let K=null;
 const KLEUREN=["#202331","#e63946","#1d6fb8","#2a9d4a","#f59e0b",
  "#7b2d8b","#ff7a00","#ffffff"];
 function tekeningSvg(strokes){
  const lijnen=(strokes||[]).map(st=>
   `<polyline fill="none" stroke="${esc(st.color||"#202331")}"
     stroke-width="${Math.max(1.5,(st.width||5)*0.9)}"
     stroke-linecap="round" stroke-linejoin="round"
     points="${(st.points||[]).map(p=>Math.round(p[0]*400)+","+
       Math.round(p[1]*300)).join(" ")}"/>`).join("");
  return `<svg class="rd-tekening" viewBox="0 0 400 300" role="img"
   aria-label="Doorfluistertekening">${lijnen||'<text x="200" y="155" text-anchor="middle" font-size="20" fill="#888">leeg vel…</text>'}</svg>`;
 }
 function albumHtml(g){
  const album=g.album||[];
  return `<div class="rd-album" id="rdAlbum">${album.map((keten,c)=>`
   <section class="rd-ketenkaart${(g.favoriet||[]).includes(c)?" favoriet":""}"
    aria-label="Keten van ${esc(keten.starter)}">
    <div class="eyebrow">Keten van ${esc(keten.starter)}
     ${(g.favoriet||[]).includes(c)?"· ⭐ favoriet":""}</div>
    <div class="rd-stap" style="animation-delay:0ms">
     <div class="rd-door">Startzin</div>
     <div class="rd-stap-zin">“${esc(keten.prompt)}”</div></div>
    ${keten.stappen.map((s,i)=>`<div class="rd-stap"
      style="animation-delay:${rustig()?0:(i+1)*140}ms">
      <div class="rd-door">${s.type==="zin"?"✍️ Zin":"✏️ Tekening"} van ${esc(s.door)}${s.leeg?" (tijd om)":""}</div>
      ${s.type==="zin"
       ?`<div class="rd-stap-zin">“${esc(s.tekst)}”</div>`
       :tekeningSvg(s.strokes)}
     </div>`).join("")}
    ${g.revealed
     ?`<p class="hint">🗳️ ${keten.stemmen} stemmen${keten.geestStemmen
        ?` · 👻 ${keten.geestStemmen} geest`:""}</p>`
     :keten.starterId===playerId
       ?'<p class="hint">Dit is jouw startketen — stem op een andere!</p>'
       :`<button type="button" class="rd-stemknop${g.mijnStem===c?" gekozen":""}"
          data-rd-stem="${c}" aria-pressed="${g.mijnStem===c}">
          ${g.mijnStem===c?"✓ Jouw favoriet":"⭐ Dit is mijn favoriet"}</button>`}
   </section>`).join("")}</div>`;
 }
 function ketenHtml(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const host=!!me?.host,doeMee=g.participants.includes(playerId);
  const klaar=!!g.guesses?.[playerId];
  let body="";
  if(g.revealed){
   body=`<h2 style="margin:4px 0;text-align:center">📖 Het album!</h2>`
    +albumHtml(g)
    +`<div class="players">${Object.entries(g.results||{})
      .sort((a,b)=>b[1].points-a[1].points).map(([pid,r])=>{
       const pl=state?.players?.find(x=>x.id===pid);
       return `<div class="player"><span class="player-name">${esc(pl?.name||"Speler")}</span>
        <span class="player-meta">${r.ingeleverd} schakels · ⭐ ${r.favorietStemmen} op eigen keten</span>
        <span class="score">${r.points} ${esc(pointUnit())}</span></div>`;
      }).join("")}</div>`;
  }else if(g.fase==="stem"){
   body=`<h2 style="margin:4px 0;text-align:center">📖 Het album gaat open!</h2>
    <p class="hint" style="text-align:center">Blader door de ketens. Hoe is de startzin veranderd?
    Stem op je favoriet${doeMee?"":" — als geest, met halve stem 👻"}.</p>`
    +albumHtml(g)
    +(klaar?'<p class="hint" style="text-align:center">✓ Gestemd. Wachten op de tafel…</p>':"");
  }else if(!doeMee){
   body=`<div class="game-stage"><h2>👀 Je kijkt mee</h2>
    <p class="hint">De ketens worden doorgefluisterd… Bij het album stem je als geest mee op je favoriet!</p></div>`;
  }else if(klaar){
   body=`<div class="game-stage"><h2>✓ Doorgefluisterd!</h2>
    <p class="hint">Wachten tot iedereen klaar is met stap ${g.stap+1} van ${g.stappenTotaal}…</p></div>`;
  }else if(g.fase==="teken"){
   body=`<p class="hint" style="text-align:center;margin:0">Stap ${g.stap+1}/${g.stappenTotaal} · Teken deze zin — geen woorden of letters!</p>
    <div class="rd-opdracht">“${esc(g.mijnOpdracht?.tekst||"…")}”</div>
    <canvas id="rdCanvas" aria-label="Tekenvel"></canvas>
    <div class="rd-kleuren" role="group" aria-label="Tekenkleur">
     ${KLEUREN.map(k=>`<button type="button" class="rd-kleur${K.kleur===k?" gekozen":""}"
       data-rd-kleur="${k}" style="background:${k}" aria-label="Kleur ${k}"
       aria-pressed="${K.kleur===k}"></button>`).join("")}
     <button type="button" class="secondary" id="rdDikte">Dikte: ${K.dikte}</button>
     <button type="button" class="secondary" id="rdUndo">↩ Lijn terug</button>
     <button type="button" class="secondary" id="rdWis">🧹 Wis</button>
    </div>
    <button type="button" id="rdLeverIn" style="width:100%;min-height:54px;font-size:17px">
     ✏️ Lever tekening in</button>`;
  }else{
   body=`<p class="hint" style="text-align:center;margin:0">Stap ${g.stap+1}/${g.stappenTotaal} · Wat zie je? Schrijf er één zin bij.</p>
    ${tekeningSvg(g.mijnOpdracht?.tekening||[])}
    <form id="rdZinForm" class="chatrow">
     <input id="rdZinInput" maxlength="90" autocomplete="off"
      placeholder="Bijv. Een beagle steelt bitterballen…" value="${esc(K.zin||"")}">
     <button type="submit">Fluister door</button></form>`;
  }
  const btns=host
   ?(g.revealed
     ?`<button id="rdNext">${g.round+1>=g.total?"🏆 Naar het podium":"📖 Volgend album"}</button>
       <button id="rdEnd" class="secondary">Spel beëindigen</button>`
     :`<button id="rdReveal" class="secondary">${g.fase==="stem"?"Onthul de favoriet":"⏭️ Stap overslaan"}</button>`)
   :(g.revealed?'<p class="hint">Wachten op de partyleader…</p>':"");
  return `<div class="eyebrow">🔗 Doorfluistertekening · Album ${g.round+1} / ${g.total}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${esc(pointUnit())}</div>
   ${body}<p id="rdClock" class="eyebrow"></p>
   <div class="actions" style="margin-top:6px">${btns}</div>`;
 }
 function tekenOpCanvas(){
  const canvas=$("rdCanvas");
  if(!canvas)return;
  const ratio=window.devicePixelRatio||1;
  const breedte=canvas.clientWidth||340,hoogte=canvas.clientHeight||300;
  canvas.width=Math.max(1,Math.floor(breedte*ratio));
  canvas.height=Math.max(1,Math.floor(hoogte*ratio));
  const ctx=canvas.getContext("2d");
  const lijn=st=>{
   ctx.strokeStyle=st.color;ctx.lineWidth=st.width*ratio;
   ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();
   st.points.forEach((p,i)=>{
    const x=p[0]*canvas.width,y=p[1]*canvas.height;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   });
   ctx.stroke();
  };
  (K.strokes||[]).forEach(lijn);
  let punten=null;
  const punt=e=>{
   const r=canvas.getBoundingClientRect();
   return[Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),
          Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))];
  };
  canvas.addEventListener("pointerdown",e=>{
   canvas.setPointerCapture?.(e.pointerId);
   punten=[punt(e)];
  });
  canvas.addEventListener("pointermove",e=>{
   if(!punten)return;
   const p=punt(e),vorige=punten[punten.length-1];
   if(Math.hypot(p[0]-vorige[0],p[1]-vorige[1])<0.003)return;
   punten.push(p);
   lijn({color:K.kleur,width:K.dikte,points:[vorige,p]});
  });
  const klaarTekenen=()=>{
   if(!punten)return;
   if(punten.length>1)
    K.strokes.push({color:K.kleur,width:K.dikte,points:punten});
   punten=null;
  };
  canvas.addEventListener("pointerup",klaarTekenen);
  canvas.addEventListener("pointercancel",klaarTekenen);
 }
 function bindKeten(g){
  document.querySelectorAll("[data-rd-kleur]").forEach(b=>{
   b.onclick=()=>{
    K.kleur=b.dataset.rdKleur;
    document.querySelectorAll("[data-rd-kleur]").forEach(x=>{
     x.classList.toggle("gekozen",x===b);
     x.setAttribute("aria-pressed",String(x===b));
    });
   };
  });
  $("rdDikte")?.addEventListener("click",()=>{
   K.dikte=K.dikte>=11?3:K.dikte+4;
   $("rdDikte").textContent="Dikte: "+K.dikte;
  });
  $("rdUndo")?.addEventListener("click",()=>{K.strokes.pop();tekenOpCanvas()});
  $("rdWis")?.addEventListener("click",()=>{K.strokes=[];tekenOpCanvas()});
  $("rdLeverIn")?.addEventListener("click",()=>{
   if(!K.strokes.length){
    $("rdLeverIn").textContent="✏️ Teken eerst iets!";
    return;
   }
   send("ketenTekening",{strokes:K.strokes});
  });
  const form=$("rdZinForm");
  if(form){
   $("rdZinInput")?.addEventListener("input",e=>{K.zin=e.target.value});
   form.onsubmit=e=>{
    e.preventDefault();
    const v=$("rdZinInput").value.trim();
    if(v.length>=2)send("ketenZin",{value:v});
   };
  }
  document.querySelectorAll("[data-rd-stem]").forEach(b=>{
   b.onclick=()=>send("ketenStem",{value:Number(b.dataset.rdStem)});
  });
  $("rdReveal")?.addEventListener("click",()=>send("ketenReveal"));
  $("rdNext")?.addEventListener("click",()=>send("ketenNext"));
  $("rdEnd")?.addEventListener("click",()=>send("endGame"));
  tekenOpCanvas();
 }
 function toonKeten(g){
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin","panel-look"]
   .forEach(i=>$(i)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  const sleutel=g.round+":"+g.stap+":"+g.fase+":"+g.revealed
   +":"+!!g.guesses?.[playerId]+":"+(g.mijnStem??"");
  if(!K||K.sleutel!==sleutel){
   const bewaard=K&&K.ronde===g.round&&K.stap===g.stap?K:null;
   K={sleutel,ronde:g.round,stap:g.stap,
    strokes:bewaard?.strokes||[],kleur:bewaard?.kleur||"#202331",
    dikte:bewaard?.dikte||6,zin:bewaard?.zin||""};
   const box=$("gameContent");
   if(box){
    box.innerHTML='<div id="rdKeten"></div>';
    $("rdKeten").innerHTML=ketenHtml(g);
    bindKeten(g);
   }
  }
  const klok=$("rdClock");
  if(klok&&!g.revealed&&g.endsAt){
   const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
  }
 }

 // ---------- Geest-stem-UI + podium-knop ----------
 function geestUi(g){
  if(!g||g.revealed||!g.geest?.magStemmen)return;
  if($("rdGeest"))return;
  const box=$("gameContent");
  if(!box)return;
  const w=document.createElement("div");
  w.id="rdGeest";w.className="rd-geest";
  let knoppen="";
  if(g.id==="bluf"&&g.fase==="stem"){
   knoppen=(g.options||[]).map((o,i)=>
    `<button type="button" class="choice geo-choice rd-geest-knop${g.geest.mijn===i?" gekozen":""}"
      data-rd-geest="${i}" aria-pressed="${g.geest.mijn===i}">👻 ${esc(o)}</button>`).join("");
  }else if(g.id==="waarschijnlijk"){
   knoppen=(g.participants||[]).map(pid=>{
    const pl=state?.players?.find(x=>x.id===pid);
    return `<button type="button" class="choice geo-choice rd-geest-knop${g.geest.mijn===pid?" gekozen":""}"
     data-rd-geest="${esc(pid)}" aria-pressed="${g.geest.mijn===pid}">👻 ${esc(pl?.name||"Speler")}</button>`;
   }).join("");
  }else return;
  w.innerHTML=`<b>👻 Geest-stem</b> <span class="hint" style="color:#d9c2f5">
   Jij speelt deze ronde niet mee, maar je stem telt half mee
   (publiek samen maximaal 2). ${g.geest.aantal} geest-stemmen tot nu toe.</span>
   <div class="geo-choices">${knoppen}</div>`;
  box.appendChild(w);
  w.querySelectorAll("[data-rd-geest]").forEach(b=>{
   b.onclick=()=>send("rdGeestStem",
    {value:g.id==="bluf"?Number(b.dataset.rdGeest):b.dataset.rdGeest});
  });
 }
 function podiumKetenKnop(g){
  const grid=document.querySelector("#meerVote .meer-grid");
  if(!grid||grid.querySelector?.("[data-vote='keten']"))return;
  const aantal=g.votes?.keten;
  const b=document.createElement("button");
  b.type="button";b.dataset.vote="keten";
  b.textContent="🔗 Doorfluistertekening"
   +(aantal?" · "+String(aantal).replace(".",","):"");
  b.onclick=()=>send("vote",{gameId:"keten"});
  grid.appendChild(b);
 }

 // ---------- State/render wrappers ----------
 let laatsteSpelSleutel="";
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   const rd=d.rd||{};
   // Startknop alleen voor host; meta waarschuwt bij te weinig spelers.
   $("start_keten")?.classList.toggle("hidden",!me?.host);
   const meta=$("rdKetenMeta");
   if(meta)meta.textContent=(rd.spelersAantal||0)>=4
    ?"👥 4–12 spelers · 2 albums · ±10 min"
    :`👥 Nog ${4-(rd.spelersAantal||0)} speler(s) nodig (min. 4)`;
   // Teller: spelers/12 + publiek apart.
   const tel=$("count");
   if(tel)tel.textContent=(rd.spelersAantal??(d.players||[]).length)+"/12"
    +(rd.publiekAantal?" · 👻 "+rd.publiekAantal:"");
   // Publiek-badge in de spelerslijst (rijen lopen gelijk met d.players).
   const rijen=$("players")?.children||[];
   (d.players||[]).forEach((p,i)=>{
    const rij=rijen[i];
    if(rij&&p.publiek&&!rij.dataset?.rdPubliek){
     if(rij.dataset)rij.dataset.rdPubliek="1";
     const badge=document.createElement("span");
     badge.className="player-meta";badge.textContent="👻 publiek";
     rij.appendChild(badge);
    }
   });
   // Publiek-strip in de lobby.
   let strip=$("rdPubliekStrip");
   const home=$("panel-home");
   if(home&&!strip){
    strip=document.createElement("div");
    strip.id="rdPubliekStrip";strip.className="rd-publiek-strip hidden";
    home.appendChild(strip);
   }
   if(strip){
    const namen=rd.publiekNamen||[];
    strip.classList.toggle("hidden",!namen.length&&!rd.mijnPubliek);
    strip.innerHTML=namen.length
     ?`👻 Publiek (${namen.length}): ${namen.map(esc).join(", ")}`
       +(rd.mijnPubliek
         ?(rd.kanMeedoen
           ?' <button type="button" id="rdWordSpeler">🪑 Er is een stoel vrij — speel mee!</button>'
           :' <span class="hint">De tafel zit vol; je stemt als geest mee.</span>')
         :"")
     :"";
    $("rdWordSpeler")?.addEventListener("click",()=>send("rdWordSpeler"));
   }
   zetLobbyMuziek(!d.game||d.game.id==="podium");
   // Presentator-stem bij spelstart/podium (alleen als aangezet).
   const g=d.game;
   if(g){
    const sleutel=g.id+":"+(g.round??0)+":"+(g.startedAt||"");
    if(sleutel!==laatsteSpelSleutel){
     laatsteSpelSleutel=sleutel;
     if(g.id==="podium"){
      const kampioen=g.ranking?.[0];
      if(kampioen)spreek(kampioen.name+" wint deze spelavond!",sleutel);
     }else if(g.round===0&&!g.revealed){
      spreek("We spelen "+({keten:"Doorfluistertekening"}[g.id]||"een nieuw spel")+"!",sleutel);
     }
    }
   }
  }catch(e){}
 };
 const basisGame=renderGame;
 renderGame=function(g){
  if(g?.id==="keten"){
   toonKeten(g);
   basisGame(g); // statusstrip, host-knoppen, onthulling eromheen
   // Basis-lagen kunnen het scherm hebben aangeraakt; zorg dat
   // ons blok vooraan blijft staan zonder canvas te wissen.
   const box=$("gameContent"),blok=$("rdKeten");
   if(box&&blok&&blok.parentElement!==box)box.prepend(blok);
   // Publiek/laatkomers zijn "meekijkers": de verbeter-laag zet dan
   // alle invoer uit, maar hun geest-stem op het album mag juist wel.
   document.querySelectorAll("[data-rd-stem]").forEach(b=>{b.disabled=false});
   return;
  }
  K=null;
  basisGame(g);
  try{
   geestUi(g);
   if(g?.id==="podium")podiumKetenKnop(g);
   if(g?.revealed)spreek("De uitslag is bekend!",g.id+":"+(g.round??0)+":"+(g.startedAt||""));
  }catch(e){}
 };
 // Klok van het keten-scherm bijwerken zonder rerender.
 setInterval(()=>{
  const g=state?.game;
  if(g?.id==="keten"&&!g.revealed){
   const klok=$("rdClock");
   if(klok&&g.endsAt){
    const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
    klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
   }
  }
 },500);
}
const RONDE_D_JS="("+rondeDClient.toString()+")();";
// ============================================================
// FEESTHAL ronde E: Duel aan tafel + bugfixes in eerdere lagen.
// Laatste laag vóór het eindblok (na ronde-d), script
// /ronde-e.js, scriptversie y.
//
// Nieuw spel Duel aan tafel (eigen uitvoering van het
// duel+jury-principe uit het onderzoek: twee spelers tegen
// elkaar, de rest van de tafel is jury):
// - Minimaal 3 spelers (2 duelisten + jury), maximaal 12.
// - Elke ronde een nieuw duelpaar (wachtrij, iedereen komt aan
//   de beurt), één absurde opdracht, beide duelisten schrijven
//   tegelijk een antwoord.
// - Daarna stemt de jury anoniem op antwoord A of B (namen pas
//   bij de onthulling). Publiek/laatkomers stemmen als geest
//   mee: halve stem, publiekstotaal per antwoord maximaal 2.
// - Winnaar 600 + 100 per jury-stem, verliezer 200 + 50 per
//   stem, gelijkspel 400 + 75 per stem. Jury met smaak (stemde
//   op de winnaar) krijgt 300, bij gelijkspel 150.
// Bugfixes van deze ronde zitten in de lagen zelf: golf-steal-
// scherm (zat als dode code in de server), dubbele punten bij
// aangepast rondenaantal (meerTotal/g.total), Wereldraadsel-
// hint meteen door als iedereen hem gebruikte, briefing
// overslaan door de host, keten/duel in voorbeeldkaarten+rad.
// ============================================================

// ---------- Registratie van het nieuwe spel ----------
if(!ALL_GAME_IDS.includes("duel"))ALL_GAME_IDS.push("duel");
DEFAULT_TIMERS.duel=45;
ROUNDS.duel=6;
ALLE_NAMEN.duel="Duel aan tafel";
MEER_NAMES.duel="Duel aan tafel";
if(!MEER_IDS.includes("duel"))MEER_IDS.push("duel");
if(!AVOND_POOL.includes("duel"))AVOND_POOL.push("duel");

const RE_DUEL_MIN=3;
const RE_GEEST_GEWICHT=0.5;
const RE_GEEST_CAP=2;
const RE_PROMPTS=[
 "De slechtste smoes om te laat op je werk te komen",
 "Een nieuwe naam voor de snackbar om de hoek",
 "Wat je zegt als je baas je slapend betrapt",
 "De titel van Bruno de beagle zijn autobiografie",
 "Een waarschuwing die op elk biertje zou moeten staan",
 "Het slechtste cadeau voor een bruiloft",
 "Wat de kat echt denkt als hij je aankijkt",
 "Een slogan voor Klazienaveen als vakantiebestemming",
 "De ergste openingszin op een datingsite",
 "Wat je roept als je de loterij wint, maar het is een grap",
 "Een nieuwe regel voor aan tafel tijdens spelletjesavond",
 "Het geheim ingrediënt van oma's soep",
 "Wat de buurman 's nachts in zijn schuur doet",
 "Een excuus om de afwas niet te doen",
 "De naam van een band die alleen in de badkamer optreedt",
 "Wat je tegen een verkeersagent zegt met een mond vol bitterballen",
 "Een uitvinding waar niemand op zit te wachten",
 "Het slechtste advies voor een eerste date",
 "Wat er echt in de gehaktbal van de kantine zit",
 "Een nieuwe feestdag die Nederland nodig heeft",
 "De tekst op het graf van een kapotte paraplu",
 "Wat je hond zou zeggen als hij kon praten",
 "Een verbod dat in elke kroeg zou moeten gelden",
 "Het ergste wat je kunt zeggen tegen je schoonmoeder",
 "Een naam voor een café dat alleen op maandag open is",
 "Wat de maan over de aarde denkt",
 "Een smoes om niet naar de sportschool te gaan",
 "De slechtste plek om je sleutels te verstoppen",
 "Wat je schrijft op een ansichtkaart uit Zwartemeer",
 "Een nieuwe smaak chips die niemand wil",
 "Het geheim van de geheime zender",
 "Wat je zegt als je per ongeluk de verkeerde bruid kust",
 "Een beroep dat nog niet bestaat maar wel moet",
 "De ergste ringtone aller tijden, beschrijf hem",
 "Wat er gebeurt als Bruno de baas van het dorp wordt",
 "Een excuus voor een gat in je broek op een sollicitatie",
 "De titel van een film over jouw leven",
 "Wat je fluistert tegen je plant om hem te laten groeien",
 "Een nieuwe regel in het verkeer, bedacht om 2 uur 's nachts",
 "Het slechtste moment om te niezen",
 "Wat de frituurpan droomt als hij uit staat",
 "Een slogan voor een tandarts die bang is voor tanden",
 "De naam van je eigen geheime zender",
 "Wat je doet met een miljoen, maar je mag het aan niemand vertellen",
];

// ---------- Content erbij waar de banken dun waren ----------
BLUF.push(
["Een groep kraaien noem je een ___ .","moord"],
["De toren van Pisa helt ongeveer ___ graden over.","vier"],
["Een menselijke neus kan ongeveer ___ geuren onderscheiden.","een biljoen"],
["Het kleinste land ter wereld is ___ .","Vaticaanstad"],
["Een octopus heeft ___ armen.","acht"],
["De eerste frietjes werden verkocht in ___ .","België"]
);
WAARSCHIJNLIJK.push(
"Wie zou als eerste zijn telefoon in de sloot laten vallen?",
"Wie wint een wedstrijd bitterballen eten?",
"Wie zou per ongeluk in slaap vallen tijdens zijn eigen verjaardag?",
"Wie kan het langst een geheim bewaren over een verrassingsfeest?",
"Wie zou Bruno als eerste een extra snack geven?",
"Wie verdwaalt zelfs met navigatie aan?"
);
GOLF.push(
["Zacht","Hard"],["Goedkoop","Duur"],["Saai","Spannend"],
["Klein","Groot"],["Langzaam","Snel"],["Nat","Droog"]
);
ZEG.push(
"Iets in de koelkast","Een geluid in de nacht","Iets wat je verliest",
"Een plek om te verstoppen","Iets met wielen","Een woord dat rijmt op bier"
);
EMOJI.push(
["🐶📻🎶","Bruno bij de geheime zender","Hond luistert radio","Beagle zingt mee","Radio in de tuin"],
["🍺🪑🎲","Biertje aan de spelletjestafel","Kroegavond","Dobbelspel","Stoelendans"],
["🌧️🚲☂️","Fietsen in de regen met paraplu","Stormachtige rit","Nat worden","Paraplu kopen"],
["🎂🎉🐾","Verjaardag van de hond","Taart eten","Pootafdruk","Feestje bouwen"]
);
SPREUK.push(
["Beter een goede buur dan","een verre vriend"],
["Wie het laatst lacht,","lacht het best"],
["Een ezel stoot zich in het gemeen","geen tweemaal aan dezelfde steen"],
["Als de kat van huis is,","dansen de muizen op tafel"],
["Oost west,","thuis best"],
["Wie wind zaait,","zal storm oogsten"]
);
WIE.push(
["🦔","Egel","Dier"],["🦩","Flamingo","Dier"],["🍄","Paddenstoel","Eten"],
["🚁","Helikopterpiloot","Beroep"],["🧲","Magneet","Voorwerp"],["🏰","Kasteel","Plek"]
);

// ---------- Server: duel-state ----------
function reRestore(room){
 if(room._reRestored||!room.data)return;
 room._reRestored=true;
 const s=room.data.secret||{};
 if(room.duel===undefined)room.duel=s.duel||null;
}
const reBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 if(this.data&&this._reRestored){
  this.data.secret={...(this.data.secret||{}),duel:this.duel||null};
 }
 await reBaseSave.call(this);
};

// Paar kiezen uit de wachtrij: iedereen duelleert om de beurt,
// laatkomers sluiten achteraan aan, vertrekkers vallen eruit.
function reKiesPaar(room,ids){
 const d=room.duel;
 d.wachtrij=(d.wachtrij||[]).filter(pid=>ids.includes(pid));
 for(const pid of ids)if(!d.wachtrij.includes(pid))d.wachtrij.push(pid);
 if(d.wachtrij.length<2)d.wachtrij=shuffle(ids);
 const a=d.wachtrij.shift();
 if(!d.wachtrij.length)
  d.wachtrij=shuffle(ids.filter(pid=>pid!==a));
 const b=d.wachtrij.shift();
 return[a,b];
}
function reTelling(room){
 const g=room.data.game,d=room.duel;
 const gewicht={},geest={},stemmers={};
 for(const pid of g.duelisten){gewicht[pid]=0;geest[pid]=0;stemmers[pid]=[]}
 for(const[pid,idx]of Object.entries(d?.stemmen||{})){
  const doel=d.volgorde[idx];
  if(!doel||gewicht[doel]===undefined)continue;
  const naam=room.data.players[pid]?.name||"Speler";
  if(g.participants.includes(pid)&&!room.data.players[pid]?.publiek){
   gewicht[doel]+=1;stemmers[doel].push(naam);
  }else{
   geest[doel]+=1;
   stemmers[doel].push("👻 "+naam);
  }
 }
 for(const pid of g.duelisten)
  gewicht[pid]+=Math.min(RE_GEEST_CAP,geest[pid]*RE_GEEST_GEWICHT);
 return{gewicht,geest,stemmers};
}
Object.assign(FeesthalRoom.prototype,{
 reDuelStart(round){
  const ids=this.connectedIds();
  if(ids.length<RE_DUEL_MIN)return false;
  if(!this.duel)this.duel={wachtrij:[],gebruiktePrompts:[]};
  const gebruikt=new Set(this.duel.gebruiktePrompts||[]);
  let vers=RE_PROMPTS.filter(p=>!gebruikt.has(p));
  if(!vers.length){gebruikt.clear();vers=RE_PROMPTS.slice()}
  const prompt=vers[Math.floor(Math.random()*vers.length)];
  gebruikt.add(prompt);
  const paar=reKiesPaar(this,ids);
  this.duel={...this.duel,gebruiktePrompts:[...gebruikt],
   antwoorden:{},stemmen:{},volgorde:shuffle(paar)};
  const startedAt=Date.now();
  this.data.game={id:"duel",phase:"playing",round:round||0,
   total:this.roundsFor("duel"),participants:ids,guesses:{},results:{},
   revealed:false,fase:"schrijf",prompt,duelisten:paar,
   startedAt,endsAt:startedAt+this.timer("duel")*1000};
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  this.meerSay(`⚔️ Duel: ${naam(paar[0])} tegen ${naam(paar[1])}! De rest is jury.`);
  return true;
 },
 reDuelVolgende(){
  const g=this.data.game;
  if(this.goalDone()||g.round+1>=this.roundsFor("duel")
     ||this.connectedIds().length<RE_DUEL_MIN){
   if(this.connectedIds().length<RE_DUEL_MIN&&g.round+1<this.roundsFor("duel"))
    this.meerSay("⚔️ Te weinig spelers aan tafel voor een nieuw duel: naar het podium!");
   this.makePodium();
  }else this.reDuelStart(g.round+1);
 },
});

// Fase-overgang + scoring via extraReveal, net als keten: zo
// loopt de bestaande onthullingsketen mee (dubbele punten,
// combo, score-uitleg, auto-doorgaan, verborgen stand).
const reBaseExtraReveal=FeesthalRoom.prototype.extraReveal;
FeesthalRoom.prototype.extraReveal=function(){
 const g=this.data.game;
 if(!g||g.id!=="duel")return reBaseExtraReveal.call(this);
 const d=this.duel||(this.duel={antwoorden:{},stemmen:{},volgorde:g.duelisten});
 if(g.fase==="schrijf"){
  for(const pid of g.duelisten)
   if(!d.antwoorden[pid])
    d.antwoorden[pid]="(geen antwoord — te druk met het biertje 🍺)";
  g.fase="stem";g.guesses={};
  g.startedAt=Date.now();
  g.endsAt=g.startedAt+Math.max(20,Math.round(this.timer("duel")*0.75))*1000;
  this.meerSay("⚖️ De jury mag stemmen: antwoord A of B?");
  return;
 }
 g.revealed=true;
 const{gewicht,geest,stemmers}=reTelling(this);
 const[a,b]=g.duelisten;
 const winnaar=gewicht[a]===gewicht[b]?null:(gewicht[a]>gewicht[b]?a:b);
 const naam=pid=>this.data.players[pid]?.name||"Speler";
 g.uitslag={winnaar,
  kanten:d.volgorde.map(pid=>({pid,naam:naam(pid),
   antwoord:d.antwoorden[pid]||"",gewicht:Math.round(gewicht[pid]*2)/2,
   geest:geest[pid],stemmers:stemmers[pid]}))};
 const personal={};
 g.results={};
 for(const pid of g.participants){
  let pts,correct,rol;
  if(g.duelisten.includes(pid)){
   rol="duelist";
   if(winnaar===pid){pts=600+Math.round(100*gewicht[pid]);correct=true}
   else if(winnaar===null){pts=400+Math.round(75*gewicht[pid]);correct=true}
   else{pts=200+Math.round(50*gewicht[pid]);correct=false}
   g.results[pid]={points:pts,correct,rol,
    antwoord:d.antwoorden[pid]||"",
    stemmen:Math.round(gewicht[pid]*2)/2,
    keuze:winnaar===pid?"won het duel 🏆":winnaar===null?"gelijkspel 🤝":"verloor het duel"};
  }else{
   rol="jury";
   const idx=d.stemmen[pid];
   const gekozen=idx!=null?d.volgorde[idx]:null;
   correct=winnaar!==null&&gekozen===winnaar;
   pts=winnaar===null?(gekozen?150:0):(correct?300:0);
   g.results[pid]={points:pts,correct,rol,
    keuze:gekozen?"stemde op "+naam(gekozen):"stemde niet"};
  }
  personal[pid]=pts;
 }
 // Duel is per definitie individueel; teams-modus negeren.
 this.award(g,personal,{});
};

// Iedereen klaar met deze fase? Dan meteen door.
const reBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data?.game;
 if(g?.id==="duel"&&g.phase==="playing"&&!g.revealed&&!g.pausedAt){
  const pool=g.fase==="schrijf"?g.duelisten
   :g.participants.filter(pid=>!g.duelisten.includes(pid));
  const live=pool.filter(pid=>this.data.players[pid]?.connected);
  if(live.length&&live.every(pid=>g.guesses[pid]))
   await this.revealCurrent();
  return;
 }
 return reBaseAuto.call(this);
};

// Volgende ronde (auto-doorgaan + host-skip na onthulling).
const reBaseVbNext=FeesthalRoom.prototype.vbNext;
FeesthalRoom.prototype.vbNext=function(){
 const g=this.data.game;
 if(g?.id==="duel"&&g.revealed){this.reDuelVolgende();return true}
 return reBaseVbNext.call(this);
};

// Podium-stemming: duel starten als het wint.
const reBaseMeerStart=FeesthalRoom.prototype.meerStart;
FeesthalRoom.prototype.meerStart=async function(forceerPick){
 const t=this.meerTally(),vals=Object.values(t);
 const best=vals.length?Math.max(...vals):0;
 const top=best?Object.keys(t).filter(k=>t[k]===best):[this.meerLast||"quiz"];
 const pick=forceerPick&&MEER_IDS.includes(forceerPick)
  ?forceerPick:top[Math.floor(Math.random()*top.length)];
 if(pick!=="duel")return reBaseMeerStart.call(this,pick);
 if(this.connectedIds().length<RE_DUEL_MIN){
  this.meerSay(`⚔️ Duel aan tafel heeft minimaal ${RE_DUEL_MIN} spelers nodig (2 duelisten + jury). Kies een ander spel!`);
  return;
 }
 this.freshStartIfNeeded();
 this.data.gameStarted=true;
 this.reDuelStart(0);
 this.votes={};
 this.meerSay("Volgend spel: "+MEER_NAMES.duel);
};
// Avondmodus: duel mag meedoen, maar niet met te weinig spelers.
const reBaseAvondSpeel=FeesthalRoom.prototype.avondSpeel;
FeesthalRoom.prototype.avondSpeel=async function(){
 const av=this.data.avond;
 if(av?.active&&av.queue[av.index]==="duel"){
  if(this.connectedIds().length<RE_DUEL_MIN){
   av.queue[av.index]="zeg";
   this.meerSay("⚔️ Te weinig spelers voor Duel aan tafel: we spelen Zeg hetzelfde.");
  }else{
   av.startScores={};
   for(const pid of Object.keys(this.data.players))
    av.startScores[pid]=this.data.players[pid].score||0;
   this.reDuelStart(0);
   return;
  }
 }
 return reBaseAvondSpeel.call(this);
};

// Album-moment: het winnende duel-antwoord.
const reBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 const g=this.data?.game;
 await reBaseReveal.call(this);
 if(!g||g.id!=="duel"||!g.revealed||g.reAlbumGeteld)return;
 g.reAlbumGeteld=true;
 try{
  const win=g.uitslag?.kanten?.find(k=>k.pid===g.uitslag.winnaar)
   ||g.uitslag?.kanten?.[0];
  if(win){
   const rc=rcData(this);
   rc.album.push({id:"duel:"+g.round+":"+(g.startedAt||""),spel:"duel",
    icoon:"⚔️",titel:g.uitslag.winnaar?"Winnend duel-antwoord":"Duel eindigde gelijk",
    wie:win.naam,tekst:"“"+win.antwoord+"”",
    detail:"Opdracht: "+g.prompt+" · "+win.gewicht+" jury-stemmen"});
   if(rc.album.length>30)rc.album=rc.album.slice(-30);
  }
 }catch(e){}
};

// ---------- Berichten ----------
const reBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 reRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const att=ws.deserializeAttachment?.()||{};
 if(att.tv)return reBaseHandle.call(this,ws,raw);
 const id=att.id,me=id?this.data?.players?.[id]:null;
 if(!p||!me)return reBaseHandle.call(this,ws,raw);
 const g=this.data.game;
 const fout=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};

 if(p.type==="startGame"&&p.gameId==="duel"){
  if(me.publiek){fout("👻 Publiek kan geen spel starten.");return}
  if(!me.host)return;
  if(g&&g.id!=="podium"){fout("Er loopt al een spel. Beëindig het eerst.");return}
  if(this.data.avond?.active&&g?.id==="podium"){
   fout("De avondmodus loopt: gebruik de knop voor het volgende spel.");return;
  }
  if(this.connectedIds().length<RE_DUEL_MIN){
   fout(`⚔️ Duel aan tafel heeft minimaal ${RE_DUEL_MIN} spelers aan tafel nodig (2 duelisten + jury, nu ${this.connectedIds().length}). Publiek telt niet mee als duelist!`);
   return;
  }
  this.freshStartIfNeeded();
  this.data.gameStarted=true;
  this.reDuelStart(0);
  return this.commit();
 }
 if(g?.id==="duel"&&g.phase==="playing"&&!g.revealed
    &&["duelAntwoord","duelStem","duelReveal"].includes(p.type)){
  if(g.pausedAt){fout("Even pauze 🍺 De partyleider hervat het spel zo weer.");return}
  if(p.type==="duelReveal"){
   if(!me.host)return;
   if(g.fase==="schrijf")await this.extraReveal(g);
   else if(g.fase==="stem")await this.extraReveal(g,true);
   return this.commit();
  }
  if(p.type==="duelAntwoord"&&g.fase==="schrijf"){
   if(!g.duelisten.includes(id)||g.guesses[id])return;
   const tekst=String(p.value??"").replace(/[\u0000-\u001f]/g,"")
    .trim().slice(0,90);
   if(tekst.length<2){fout("✍️ Schrijf een antwoord van minstens 2 tekens.");return}
   this.duel.antwoorden[id]=tekst;
   g.guesses[id]=true;
   await this.autoReveal();
   return this.commit();
  }
  if(p.type==="duelStem"&&g.fase==="stem"){
   if(g.duelisten.includes(id)){
    fout("⚔️ Duelisten stemmen niet op hun eigen duel. De jury beslist!");return;
   }
   const idx=Number(p.value);
   if(idx!==0&&idx!==1)return;
   // Jury én geest (publiek/laatkomer) mogen stemmen; dit loopt
   // bewust vóór de publiek-blokkade van ronde D langs.
   this.duel.stemmen[id]=idx;
   if(g.participants.includes(id)&&!me.publiek){
    g.guesses[id]=true;
    await this.autoReveal();
   }
   return this.commit();
  }
  return;
 }
 if(p.type==="duelNext"&&me.host&&g?.id==="duel"&&g.revealed){
  this.reDuelVolgende();
  return this.commit();
 }
 return reBaseHandle.call(this,ws,raw);
};

// ---------- Status: anonieme antwoorden, eigen rol/stem ----------
const reBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=reBaseState.call(this,viewerId);
 if(!this.data)return m;
 reRestore(this);
 const g=m.game,echt=this.data.game;
 if(g&&echt&&echt.id==="duel"){
  const naam=pid=>this.data.players[pid]?.name||"Speler";
  const d=this.duel||{antwoorden:{},stemmen:{},volgorde:echt.duelisten};
  const jury=echt.participants.filter(pid=>!echt.duelisten.includes(pid));
  g.duel={
   duelisten:echt.duelisten.map(pid=>({id:pid,naam:naam(pid)})),
   mijnRol:echt.duelisten.includes(viewerId)?"duelist"
    :echt.participants.includes(viewerId)?"jury":"geest",
   mijnAntwoord:d.antwoorden[viewerId]||null,
   // Anoniem A/B tijdens het stemmen; namen pas in de uitslag.
   antwoorden:echt.fase==="stem"&&!echt.revealed
    ?d.volgorde.map(pid=>({tekst:d.antwoorden[pid]||""})):null,
   mijnStem:d.stemmen[viewerId]??null,
   stemmenAantal:Object.keys(d.stemmen).length,
   juryKlaar:jury.filter(pid=>echt.guesses[pid]).length,
   juryAantal:jury.length,
   duelistenKlaar:echt.duelisten.filter(pid=>echt.guesses[pid]).length,
  };
  if(!echt.revealed)delete g.uitslag;
 }
 return m;
};

// ---------- Browserkant: wordt geladen via /ronde-e.js ----------
function rondeEClient(){
 const esc=s=>escapeHtml(String(s??""));
 const st=document.createElement("style");
 st.textContent=`
 .re-tegelbeeld{width:100%;border-radius:12px;overflow:hidden;line-height:0}
 .re-tegelbeeld svg{width:100%;height:auto;display:block}
 #reDuel{display:flex;flex-direction:column;gap:8px;min-height:0}
 html body[data-ingame] #reDuel{flex:1 1 auto;overflow:hidden}
 #reDuel>*{flex:none;min-height:0}
 #reDuel .players{flex:0 1 auto;overflow-y:auto;min-height:0}
 .re-vs{display:flex;align-items:center;justify-content:center;gap:10px;
  font-weight:900;font-size:clamp(17px,5vw,23px);text-align:center}
 .re-vs .re-tegen{font-size:26px}
 .re-opdracht{font-size:clamp(19px,5.5vw,26px);font-weight:900;
  text-align:center;line-height:1.25;margin:2px 0}
 .re-antwoorden{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 @media(max-width:420px){.re-antwoorden{grid-template-columns:1fr}}
 .re-antwoord{min-height:96px;font-size:17px;font-weight:800;line-height:1.3;
  display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;
  padding:14px 10px}
 .re-antwoord .re-letter{font-size:12px;letter-spacing:.14em;opacity:.75;
  text-transform:uppercase}
 .re-antwoord.gekozen{outline:3px solid #fff;outline-offset:2px;
  box-shadow:0 0 0 5px #f5d04a;transform:scale(1.02)}
 .re-antwoord.winnaar{border:3px solid #65dfa0!important;
  box-shadow:0 0 22px #46d98a55}
 .re-uitslag-stemmers{font-size:12px;opacity:.85;font-weight:600}
 `;
 document.head.appendChild(st);

 // ---------- Speltegel + instellingen-optie ----------
 try{
  const raster=$("esSpelRaster");
  const kaart=document.querySelector("#panel-games .card");
  if((raster||kaart)&&!$("start_duel")){
   const t=document.createElement("div");
   t.className="game-tile lq-spelkaart";
   t.dataset.game="duel";t.dataset.esCat="bluf";
   t.innerHTML=`<span class="re-tegelbeeld"><svg viewBox="0 0 200 110"
     preserveAspectRatio="xMidYMid slice" role="img" aria-label="Duel aan tafel">
     <rect width="200" height="110" fill="#3b0a2a"/>
     <circle cx="52" cy="46" r="24" fill="#f59e0b"/>
     <circle cx="148" cy="46" r="24" fill="#38bdf8"/>
     <text x="40" y="55" font-size="24">✍️</text>
     <text x="136" y="55" font-size="24">✍️</text>
     <text x="88" y="58" font-size="26">⚔️</text>
     <text x="34" y="96" font-size="17" font-weight="bold" fill="#fde68a">2 schrijven · jury stemt</text>
     </svg></span>
    <div class="lq-speltekst"><h3>Duel aan tafel</h3>
    <p>Twee spelers schrijven een antwoord op dezelfde opdracht, de rest van de tafel is jury!</p>
    <span class="lq-spelmeta" id="reDuelMeta">👥 3–12 spelers · 6 duels · ±8 min</span></div>
    <button id="start_duel" class="hidden">Start</button>`;
   if(raster)raster.appendChild(t);
   else $("gameNotice")?.before(t);
   $("start_duel").onclick=()=>send("startGame",{gameId:"duel"});
   t.addEventListener("click",e=>{
    if(e.target.closest("button"))return;
    const me=state?.players?.find(p=>p.id===playerId);
    if(me?.host)$("start_duel").click();
    else{
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Stem straks op het podium mee over het volgende spel!";
    }
   });
   document.querySelectorAll("#panel-games button").forEach(chip=>{
    chip.addEventListener("click",()=>{
     const label=chip.textContent||"";
     if(/Alles|Bluf|Kennis|Snelheid|Creatief/.test(label))
      t.classList.toggle("es-verborgen",!/Alles|Bluf/.test(label));
    });
   });
  }
  const admin=$("adminGame");
  if(admin&&![...admin.options||[]].some(o=>o.value==="duel"))
   admin.add(new Option("Duel aan tafel","duel"));
 }catch(e){}

 // ---------- Duel-scherm ----------
 let D=null;
 function duelHtml(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const host=!!me?.host;
  const duel=g.duel||{};
  const namen=(duel.duelisten||[]).map(d=>d.naam);
  const kop=`<div class="eyebrow">⚔️ Duel aan tafel · Duel ${g.round+1} / ${g.total}</div>
   <div class="re-vs"><span>${esc(namen[0]||"?")}</span>
   <span class="re-tegen">⚔️</span><span>${esc(namen[1]||"?")}</span></div>
   <p class="re-opdracht">${esc(g.prompt||"")}</p>
   <p class="eyebrow" id="reClock" style="text-align:center"></p>`;
  let body="";
  if(g.revealed&&g.uitslag){
   const win=g.uitslag.kanten.find(k=>k.pid===g.uitslag.winnaar);
   body=`<p class="hint" style="text-align:center;font-size:17px;font-weight:800">${
     win?"🏆 "+esc(win.naam)+" wint het duel!":"🤝 Gelijkspel! De jury kon niet kiezen."}</p>
    <div class="re-antwoorden">${g.uitslag.kanten.map((k,i)=>`
     <div class="choice re-antwoord${g.uitslag.winnaar===k.pid?" winnaar":""}">
      <span class="re-letter">Antwoord ${i===0?"A":"B"} · ${esc(k.naam)}${g.uitslag.winnaar===k.pid?" 🏆":""}</span>
      <span>“${esc(k.antwoord)}”</span>
      <span class="re-uitslag-stemmers">${String(k.gewicht).replace(".",",")} jury-stemmen${
        k.geest?" (waarvan 👻 "+k.geest+")":""}${
        k.stemmers.length?" · "+k.stemmers.map(esc).join(", "):""}</span>
     </div>`).join("")}</div>
    <div class="players">${Object.entries(g.results||{})
      .sort((x,y)=>y[1].points-x[1].points).map(([pid,r])=>{
       const pl=state?.players?.find(x=>x.id===pid);
       return `<div class="player"><span class="player-name">${esc(pl?.name||"Speler")}</span>
        <span class="player-meta">${esc(r.keuze||"")}</span>
        <span class="score">${r.points} ${esc(pointUnit())}</span></div>`;
      }).join("")}</div>`
    +(host?`<div class="actions">
       <button id="reNext">${g.round+1>=g.total?"🏆 Naar het podium":"Volgende duel"}</button>
       <button id="reEnd" class="secondary">Spel beëindigen</button></div>`
      :'<p class="hint" style="text-align:center">Wachten op de partyleader…</p>');
  }else if(g.fase==="schrijf"){
   if(duel.mijnRol==="duelist"&&!g.guesses?.[playerId]){
    body=`<p class="hint" style="text-align:center">Jij duelleert! Schrijf het antwoord waar de jury het hardst om lacht.</p>
     <form id="reForm" class="chatrow">
      <input id="reInput" maxlength="90" autocomplete="off"
       placeholder="Jouw antwoord…" value="${esc(D?.tekst||"")}">
      <button type="submit">Lever in</button></form>`;
   }else if(duel.mijnRol==="duelist"){
    body=`<p class="hint" style="text-align:center;font-size:16px">✓ Ingeleverd: “${esc(duel.mijnAntwoord||"")}”<br>Wachten op je tegenstander…</p>`;
   }else{
    body=`<p class="hint" style="text-align:center">⚖️ Jij bent jury. De duelisten schrijven…<br>
     <span id="reKlaar">${duel.duelistenKlaar||0} van 2 antwoorden binnen</span></p>`;
   }
   if(host)body+=`<button id="reReveal" class="secondary">Door naar het stemmen</button>`;
  }else{ // stem
   const antwoorden=duel.antwoorden||[];
   body=`<div class="re-antwoorden">${antwoorden.map((a,i)=>`
     <button type="button" class="choice re-antwoord${duel.mijnStem===i?" gekozen":""}"
      data-re-stem="${i}" aria-pressed="${duel.mijnStem===i}"
      ${duel.mijnRol==="duelist"?"disabled":""}>
      <span class="re-letter">Antwoord ${i===0?"A":"B"}${duel.mijnStem===i?" · jouw stem ✓":""}</span>
      <span>“${esc(a.tekst)}”</span></button>`).join("")}</div>`
    +(duel.mijnRol==="duelist"
      ?'<p class="hint" style="text-align:center">⚔️ Jij duelleert: de jury beslist. Spannend!</p>'
      :duel.mijnStem!=null
       ?`<p class="hint" style="text-align:center">✓ Gestemd. <span id="reKlaar">Jury: ${duel.juryKlaar||0}/${duel.juryAantal||0} klaar</span></p>`
       :`<p class="hint" style="text-align:center">⚖️ ${duel.mijnRol==="geest"?"Geest-stem: jouw stem telt half mee. ":""}Welk antwoord wint?</p>`)
    +(host?`<button id="reReveal" class="secondary">Onthul nu</button>`:"");
  }
  return kop+body;
 }
 function bindDuel(g){
  $("reInput")?.addEventListener("input",e=>{if(D)D.tekst=e.target.value});
  const form=$("reForm");
  if(form)form.onsubmit=e=>{
   e.preventDefault();
   const v=$("reInput").value.trim();
   if(v.length>=2)send("duelAntwoord",{value:v});
  };
  document.querySelectorAll("[data-re-stem]").forEach(b=>{
   b.onclick=()=>send("duelStem",{value:Number(b.dataset.reStem)});
  });
  $("reReveal")?.addEventListener("click",()=>send("duelReveal"));
  $("reNext")?.addEventListener("click",()=>send("duelNext"));
  $("reEnd")?.addEventListener("click",()=>send("endGame"));
 }
 function toonDuel(g){
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin","panel-look"]
   .forEach(i=>$(i)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  // Sig zonder andermans voortgang: typen verliest nooit focus
  // doordat iemand anders inlevert; tellers werken via de klok bij.
  const sleutel=g.round+":"+g.fase+":"+g.revealed
   +":"+!!g.guesses?.[playerId]+":"+(g.duel?.mijnStem??"");
  if(!D||D.sleutel!==sleutel){
   const bewaard=D&&D.ronde===g.round?D:null;
   D={sleutel,ronde:g.round,tekst:bewaard?.tekst||""};
   const box=$("gameContent");
   if(box){
    box.innerHTML='<div id="reDuel"></div>';
    $("reDuel").innerHTML=duelHtml(g);
    bindDuel(g);
   }
  }
  const klok=$("reClock");
  if(klok&&!g.revealed&&g.endsAt){
   const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
  }
  const klaar=$("reKlaar");
  if(klaar&&g.duel){
   klaar.textContent=g.fase==="schrijf"
    ?(g.duel.duelistenKlaar||0)+" van 2 antwoorden binnen"
    :"Jury: "+(g.duel.juryKlaar||0)+"/"+(g.duel.juryAantal||0)+" klaar";
  }
 }
 function podiumDuelKnop(g){
  const grid=document.querySelector("#meerVote .meer-grid");
  if(!grid||grid.querySelector?.("[data-vote='duel']"))return;
  const aantal=g.votes?.duel;
  const b=document.createElement("button");
  b.type="button";b.dataset.vote="duel";
  b.textContent="⚔️ Duel aan tafel"
   +(aantal?" · "+String(aantal).replace(".",","):"");
  b.onclick=()=>send("vote",{gameId:"duel"});
  grid.appendChild(b);
 }

 // ---------- State/render wrappers ----------
 const basisState=renderState;
 renderState=function(d){
  basisState(d);
  try{
   const me=(d.players||[]).find(p=>p.id===playerId);
   $("start_duel")?.classList.toggle("hidden",!me?.host);
   const meta=$("reDuelMeta");
   const spelers=d.rd?.spelersAantal??(d.players||[]).filter(p=>!p.publiek).length;
   if(meta)meta.textContent=spelers>=3
    ?"👥 3–12 spelers · 6 duels · ±8 min"
    :`👥 Nog ${3-spelers} speler(s) nodig (min. 3)`;
  }catch(e){}
 };
 const basisGame=renderGame;
 renderGame=function(g){
  if(g?.id==="duel"){
   toonDuel(g);
   basisGame(g); // statusstrip, host-knoppen, onthulling eromheen
   const box=$("gameContent"),blok=$("reDuel");
   if(box&&blok&&blok.parentElement!==box)box.prepend(blok);
   // Geest-jury mag stemmen, ook als de meekijk-laag invoer uitzet.
   document.querySelectorAll("[data-re-stem]").forEach(b=>{b.disabled=false});
   return;
  }
  D=null;
  basisGame(g);
  try{if(g?.id==="podium")podiumDuelKnop(g)}catch(e){}
 };
 setInterval(()=>{
  const g=state?.game;
  if(g?.id==="duel"&&!g.revealed){
   const klok=$("reClock");
   if(klok&&g.endsAt){
    const s=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
    klok.textContent=g.pausedAt?"⏸️ Pauze":"⏱️ Nog "+s+" s";
   }
  }
 },500);
}
const RONDE_E_JS="("+rondeEClient.toString()+")();";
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
// ============================================================
// FEESTHAL ronde I (scriptversie ad): Frank stuurt de spellen.
// "Verwijder eerst alle spellen behalve waar ben ik" +
// "O wacht teken en raad moet blijven" + daarna Mr White
// (door Frank aangegeven) + "Ik wil zelf de spellen aangeven".
// Alleen aangegeven spellen zijn zichtbaar/startbaar via UI,
// bibliotheek, avondmodus, rad, podium-stemming en instellingen:
// 🌍 Waar ben ik? · ✎ Teken & Raad · 🕵️ Mr White.
// Oude spelcode blijft slapend in de bundle (nergens bereikbaar)
// zodat Frank een spel later kan laten terugzetten.
//
// Verder: Mr White volledig (geheimen alleen server-side),
// Teken & Raad: zoom/pan, kleurenpalet, gum, vullen, woordkeuze,
// lettervakjes + hints, ieders raadpoging zichtbaar.
// ============================================================

const AANGEGEVEN_SPELLEN=["pano","draw","mrwhite"];
if(!ALL_GAME_IDS.includes("mrwhite"))ALL_GAME_IDS.push("mrwhite");
DEFAULT_TIMERS.mrwhite=90;
ROUNDS.mrwhite=3;
if(typeof ALLE_NAMEN!=="undefined")ALLE_NAMEN.mrwhite="🕵️ Mr White";

// ---------- Mr White: woordparen (eigen Nederlandse bank) ----------
// [woordA, woordB, categorie] — server kiest willekeurig welk woord
// het burgerwoord is. Puur Mr White: iedereen hetzelfde woord,
// Mr White(s) krijgen niets.
const MR_WOORDEN=[
 ["bitterbal","kroket","Borrel"],["pannenkoek","poffertjes","Eten"],
 ["hagelslag","vlokken","Ontbijt"],["haring","kibbeling","Vis"],
 ["stamppot","erwtensoep","Winterkost"],["speculaas","pepernoten","Sinterklaas"],
 ["frikandel","knakworst","Snacks"],["tompouce","millefeuille","Gebak"],
 ["stroopwafel","kniepertje","Koek"],["oliebollen","appelbeignets","Oudjaar"],
 ["vaasje","fluitje","Café"],["darten","biljarten","Café"],
 ["karaoke","dj","Feest"],["bittergarnituur","borrelplank","Borrel"],
 ["schutting","heg","Tuin"],["barbecue","vuurkorf","Tuin"],
 ["kruiwagen","steekwagen","Klus"],["boormachine","schroevendraaier","Klus"],
 ["tuinstoel","hangmat","Tuin"],["schuur","garage","Huis"],
 ["kanaal","sloot","Dorp"],["brug","sluis","Water"],
 ["bushalte","station","Onderweg"],["rotonde","kruispunt","Verkeer"],
 ["dorpshuis","sporthal","Dorp"],["tractor","maaidorser","Boerderij"],
 ["beagle","teckel","Honden"],["hondenmand","bench","Honden"],
 ["brokken","kluif","Honden"],["eend","zwaan","Dieren"],
 ["dierenarts","trimsalon","Dieren"],["voetbal","zaalvoetbal","Sport"],
 ["schaatsen","skeeleren","Sport"],["klaverjassen","bridgen","Kaarten"],
 ["vissen","jagen","Buiten"],["camping","caravan","Vakantie"],
 ["tent","camper","Vakantie"],["regenjas","paraplu","Weer"],
 ["sneeuwbal","ijspegel","Winter"],["agenda","dagboek","Werk"],
 ["vergadering","pauze","Werk"],["schoolplein","sportveld","School"],
 ["fiets","brommer","Verkeer"],["bakfiets","aanhanger","Verkeer"],
 ["windmolen","vuurtoren","Nederland"],["tulp","narcis","Bloemen"],
 ["kaasmarkt","visafslag","Markt"],["kermis","braderie","Dorp"],
 ["geheime zender","piratenradio","Klazienaveen"],
 ["turf","veen","Klazienaveen"],["Bruno","buurhond","Klazienaveen"],
 ["Klazienaveen","Zwartemeer","Klazienaveen"],
 ["kerstboom","kerststal","Kerst"],["vuurwerk","sterretjes","Oudjaar"],
 ["schaatsbaan","ijsbaan","Winter"],["zwembad","strandmeer","Zomer"],
 ["gitaar","accordeon","Muziek"],["trompet","saxofoon","Muziek"],
 ["bioscoop","theater","Uitgaan"],["museum","bibliotheek","Uitgaan"],
 ["supermarkt","bakker","Winkels"],["slager","groenteboer","Winkels"],
 ["kapper","schoonheidssalon","Verzorging"],["tandarts","huisarts","Zorg"],
 ["vliegtuig","helikopter","Vervoer"],["trein","metro","Vervoer"],
 ["boot","kano","Water"],["zeilen","surfen","Water"],
 ["berg","heuvel","Natuur"],["bos","park","Natuur"],
 ["strand","duinen","Natuur"],["meer","rivier","Water"],
 ["kasteel","paleis","Gebouwen"],["kerk","moskee","Gebouwen"],
 ["hotel","bed and breakfast","Vakantie"],["hostel","jeugdherberg","Vakantie"],
 ["pizza","pasta","Eten"],["sushi","poke bowl","Eten"],
 ["hamburger","hotdog","Snacks"],["patat","aardappelschijfjes","Snacks"],
 ["koffie","thee","Drank"],["cappuccino","latte","Drank"],
 ["wijn","champagne","Drank"],["jenever","likeur","Drank"],
 ["voetbalstadion","racecircuit","Sport"],["tennis","padel","Sport"],
 ["hardlopen","wielrennen","Sport"],["zwemmen","waterpolo","Sport"],
];

function mrNormaliseer(v){
 return String(v||"").trim().toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .replace(/^(de|het|een)\s+/,"").replace(/[^a-z0-9 ]/g,"").trim();
}
function mrEditAfstand(a,b){
 const m=a.length,n=b.length;
 if(Math.abs(m-n)>1)return 9;
 const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
 for(let j=0;j<=n;j++)d[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 return d[m][n];
}

// ---------- Server: Mr White + Teken & Raad verbeteringen ----------
Object.assign(FeesthalRoom.prototype,{
 mrStart(){
  const ids=this.connectedIds();
  if(ids.length<4){
   this.meerSay?.("🕵️ Mr White kan vanaf 4 spelers. Nodig nog iemand uit!");
   return false;
  }
  this.freshStartIfNeeded();
  this.data.gameStarted=true;
  this.mr={gebruikt:[],scores:{}};
  this.mrWoord(0);
  return true;
 },
 mrWoord(n){
  const ids=this.connectedIds();
  const vrij=MR_WOORDEN.map((_,i)=>i).filter(i=>!this.mr.gebruikt.includes(i));
  const pool=vrij.length?vrij:MR_WOORDEN.map((_,i)=>i);
  const idx=pool[Math.floor(Math.random()*pool.length)];
  this.mr.gebruikt.push(idx);
  const paar=MR_WOORDEN[idx];
  const woord=Math.random()<.5?paar[0]:paar[1];
  const aantalWhite=ids.length>=8?2:1;
  const geschud=shuffle(ids);
  const whites=geschud.slice(0,aantalWhite);
  const rollen={};
  for(const id of ids)rollen[id]=whites.includes(id)?"mrwhite":"burger";
  // Startspeler is nooit Mr White (huisregel, staat in de uitleg).
  const starters=ids.filter(id=>rollen[id]!=="mrwhite");
  const start=starters[Math.floor(Math.random()*starters.length)];
  const volgorde=[];
  let pos=ids.indexOf(start);
  for(let i=0;i<ids.length;i++){volgorde.push(ids[pos%ids.length]);pos++}
  this.mr.woord=woord;this.mr.rollen=rollen;this.mr.categorie=paar[2];this.mr.paar=paar;
  const nu=Date.now();
  this.data.game={id:"mrwhite",phase:"playing",mrFase:"onthullen",
   round:n,total:this.roundsFor("mrwhite"),participants:ids,
   levend:Object.fromEntries(ids.map(id=>[id,true])),aantalWhites:aantalWhite,
   volgorde,beurt:0,hintRonde:1,hints:[],klaar:{},stemmen:{},
   stemTeller:0,gelijkspel:null,herstemming:false,stemRondesZonderUit:0,
   afgevallen:[],laatsteUit:null,poging:null,winnaar:null,
   guesses:{},results:{},revealed:false,startedAt:nu,endsAt:nu+45000};
 },
 mrLevenden(g){return g.participants.filter(id=>g.levend[id])},
 mrVerbondenLevenden(g){
  return this.mrLevenden(g).filter(id=>this.data.players[id]?.connected);
 },
 mrNaarHints(g){
  g.mrFase="hints";g.beurt=0;g.klaar={};
  // Beurt begint bij eerste levende in de volgorde.
  while(g.beurt<g.volgorde.length&&!g.levend[g.volgorde[g.beurt]])g.beurt++;
  g.endsAt=Date.now()+45000;
 },
 mrNaarDiscussie(g){
  g.mrFase="discussie";g.klaar={};
  g.endsAt=Date.now()+90000;
 },
 mrNaarStemmen(g){
  g.mrFase="stemmen";g.stemmen={};g.stemTeller=0;
  g.endsAt=Date.now()+60000;
 },
 mrWinCheck(g){
  const levend=this.mrLevenden(g);
  const whites=levend.filter(id=>this.mr.rollen[id]==="mrwhite");
  const burgers=levend.filter(id=>this.mr.rollen[id]==="burger");
  if(!whites.length)return "burgers";
  if(burgers.length<=1)return "mrwhite-overleefd";
  return null;
 },
 mrEindePartij(g,winnaar){
  g.winnaar=winnaar;g.mrFase="einde";g.revealed=true;g.endsAt=null;
  g.woord=this.mr.woord;g.categorie=this.mr.categorie;
  g.rollen={...this.mr.rollen};
  const personal={};
  for(const id of g.participants){
   let pts=0;
   if(winnaar==="burgers"&&this.mr.rollen[id]==="burger")pts=200;
   if(winnaar==="mrwhite-overleefd"&&this.mr.rollen[id]==="mrwhite"&&g.levend[id])pts=600;
   if(winnaar==="mrwhite-geraden"&&g.poging?.id===id&&g.poging.correct)pts=600;
   personal[id]=pts;
   g.results[id]={points:pts,rol:this.mr.rollen[id]};
  }
  this.award(g,personal,this.data.settings.games.mrwhite||{});
 },
 mrTally(g){
  const telling={};
  for(const [stemmer,doel] of Object.entries(g.stemmen)){
   if(!g.levend[stemmer]||!g.levend[doel])continue;
   telling[doel]=(telling[doel]||0)+1;
  }
  const max=Math.max(0,...Object.values(telling));
  const top=Object.keys(telling).filter(id=>telling[id]===max&&max>0);
  g.laatsteTelling=telling;
  if(top.length!==1){
   if(!g.herstemming&&top.length>1){
    g.herstemming=true;g.gelijkspel=top;g.stemmen={};g.stemTeller=0;
    g.mrFase="stemmen";g.endsAt=Date.now()+45000;
    return;
   }
   // Tweede gelijkspel: niemand eruit, nieuwe hintronde.
   g.herstemming=false;g.gelijkspel=null;g.laatsteUit=null;
   g.stemRondesZonderUit=(g.stemRondesZonderUit||0)+1;
   if(g.stemRondesZonderUit>=3){this.mrEindePartij(g,"gelijkspel");return}
   g.hintRonde++;this.mrNaarHints(g);return;
  }
  g.herstemming=false;g.gelijkspel=null;g.stemRondesZonderUit=0;
  const uit=top[0];
  g.levend[uit]=false;
  const rol=this.mr.rollen[uit];
  g.afgevallen.push({id:uit,rol,hintRonde:g.hintRonde});
  g.laatsteUit={id:uit,rol};
  if(rol==="mrwhite"){
   g.mrFase="raden";g.poging=null;g.endsAt=Date.now()+30000;
   return;
  }
  g.mrFase="eliminatie";g.endsAt=null;
 },
 async mrMessage(p,id,me,fail){
  const g=this.data.game;
  if(p.type==="startGame"&&p.gameId==="mrwhite"){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   this.mrStart();
   return true;
  }
  if(g?.id!=="mrwhite")return false;
  if(p.type==="mrKlaar"){
   if(!g.participants.includes(id))return true;
   if(g.mrFase==="onthullen"){
    g.klaar[id]=true;
    const live=g.participants.filter(x=>this.data.players[x]?.connected);
    if(live.every(x=>g.klaar[x]))this.mrNaarHints(g);
    return true;
   }
   if(g.mrFase==="discussie"&&g.levend[id]){
    g.klaar[id]=true;
    const levend=this.mrVerbondenLevenden(g);
    const klaar=levend.filter(x=>g.klaar[x]).length;
    if(klaar>levend.length/2)this.mrNaarStemmen(g);
    return true;
   }
   return true;
  }
  if(p.type==="mrHint"){
   if(g.mrFase!=="hints")return true;
   const aanBeurt=g.volgorde[g.beurt];
   if(id!==aanBeurt)return true;
   const hint=String(p.tekst||"").trim().slice(0,24);
   if(!hint||/\s/.test(hint)){fail("Geef precies één hintwoord, zonder spaties.");return true}
   const norm=mrNormaliseer(hint),woordNorm=mrNormaliseer(this.mr.woord);
   if(norm===woordNorm||(norm.length>=4&&(woordNorm.includes(norm)||norm.includes(woordNorm)))){
    fail("Dat is (bijna) het geheime woord zelf. Kies een andere hint.");return true;
   }
   if(g.hints.some(h=>mrNormaliseer(h.tekst)===norm)){
    fail("Die hint is al gegeven. Verzin een nieuwe.");return true;
   }
   g.hints.push({id,tekst:hint,hintRonde:g.hintRonde});
   this.mrVolgendeBeurt(g);
   return true;
  }
  if(p.type==="mrStem"){
   if(g.mrFase!=="stemmen"||!g.levend[id])return true;
   const doel=String(p.doel||"");
   if(!g.levend[doel]||doel===id)return true;
   if(g.herstemming&&g.gelijkspel&&!g.gelijkspel.includes(doel))return true;
   if(g.herstemming&&g.gelijkspel?.includes(id))return true;
   g.stemmen[id]=doel;
   g.stemTeller=Object.keys(g.stemmen).length;
   const stemmers=this.mrVerbondenLevenden(g)
    .filter(x=>!(g.herstemming&&g.gelijkspel?.includes(x)));
   if(stemmers.length&&stemmers.every(x=>g.stemmen[x]))this.mrTally(g);
   return true;
  }
  if(p.type==="mrRaad"){
   if(g.mrFase!=="raden"||g.laatsteUit?.id!==id)return true;
   const poging=String(p.tekst||"").trim().slice(0,40);
   const norm=mrNormaliseer(poging),woordNorm=mrNormaliseer(this.mr.woord);
   const partner=mrNormaliseer(this.mr.paar?.find(w=>mrNormaliseer(w)!==woordNorm)||"");
   const stam=s=>s.replace(/(en|s)$/,"");
   const correct=norm===woordNorm
    ||stam(norm)===stam(woordNorm)
    ||(woordNorm.length>=6&&mrEditAfstand(norm,woordNorm)<=1);
   g.poging={id,tekst:poging,correct};
   if(correct)this.mrEindePartij(g,"mrwhite-geraden");
   else{
    const win=this.mrWinCheck(g);
    if(win)this.mrEindePartij(g,win);
    else{g.mrFase="eliminatie";g.endsAt=null}
   }
   return true;
  }
  if(!me.host)return false;
  if(p.type==="mrVerder"){
   if(g.mrFase==="onthullen"){this.mrNaarHints(g);return true}
   if(g.mrFase==="hints"){this.mrNaarDiscussie(g);return true}
   if(g.mrFase==="discussie"){this.mrNaarStemmen(g);return true}
   if(g.mrFase==="stemmen"){this.mrTally(g);return true}
   if(g.mrFase==="eliminatie"){
    const win=this.mrWinCheck(g);
    if(win)this.mrEindePartij(g,win);
    else{g.hintRonde++;this.mrNaarHints(g)}
    return true;
   }
   return true;
  }
  if(p.type==="mrVolgende"){
   if(g.mrFase!=="einde")return true;
   if(this.goalDone()||g.round+1>=this.roundsFor("mrwhite"))this.makePodium();
   else if(this.connectedIds().length<4){
    // Te weinig spelers over: geen partij met 1-3 man starten.
    this.data.game=null;this.data.gameStarted=false;
    if(this.mrFeesthalSay)this.mrFeesthalSay("🧹 Henk de Hausmeister: Mr White heeft minstens 4 spelers nodig. Nodig nog iemand uit aan tafel!");
   }
   else this.mrWoord(g.round+1);
   return true;
  }
  return false;
 },
 mrVolgendeBeurt(g){
  g.beurt++;
  while(g.beurt<g.volgorde.length&&!g.levend[g.volgorde[g.beurt]])g.beurt++;
  if(g.beurt>=g.volgorde.length){this.mrNaarDiscussie(g);return}
  g.endsAt=Date.now()+45000;
 },
});

// Teken & Raad: woordkeuze voor de tekenaar (3 woorden).
const riBaseStartDraw=FeesthalRoom.prototype.startDraw;
FeesthalRoom.prototype.startDraw=function(round,prev){
 riBaseStartDraw.call(this,round,prev);
 const g=this.data.game;
 if(!g||g.id!=="draw")return;
 const gebruikt=new Set(g.usedWords||[]);
 const opties=[{word:g.secretWord,category:g.category}];
 const rest=shuffle(DRAW_WORDS.filter(w=>!gebruikt.has(w.word)));
 for(const w of rest){if(opties.length>=3)break;opties.push(w)}
 g.keuze=shuffle(opties);
 // Spel start direct (geen wachttijd); tekenaar mag in de eerste
 // 20 seconden, vóór de eerste lijn/poging, nog wisselen van woord.
 g.gekozen=true;
 g.keuzeTot=Date.now()+20000;
 g.guessFeed=[];
};

// State per kijker: Mr White-geheimen + teken-hint/feed redigeren.
const riBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=riBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="mrwhite"&&this.mr){
  const rol=this.mr.rollen?.[viewerId];
  g.benWhite=rol==="mrwhite";
  g.mijnWoord=rol==="burger"?this.mr.woord:null;
  g.doetMee=g.participants.includes(viewerId);
  if(g.mrFase!=="einde"){delete g.woord;delete g.rollen;delete g.categorie}
  g.stemmen=g.stemmen?.[viewerId]?{[viewerId]:g.stemmen[viewerId]}:{};
 }
 if(g?.id==="draw"){
  const echt=this.data.game;
  if(echt&&viewerId!==echt.drawerId){delete g.keuze}
  if(echt?.secretWord&&!g.revealed){
   // Lettervakjes + geleidelijke hints voor raders.
   const woord=echt.secretWord;
   const totaal=Math.max(1,(echt.endsAt||0)-(echt.startedAt||0));
   const deel=Math.min(1,Math.max(0,(Date.now()-(echt.startedAt||Date.now()))/totaal));
   const letters=[...woord];
   g.letterHint=letters.map((ch,i)=>{
    if(ch===" ")return " ";
    if(deel>0.75&&(i===0||i===letters.length-1))return ch;
    if(deel>0.5&&i===0)return ch;
    return "_";
   }).join(" ");
   g.aantalLetters=letters.filter(c=>c!==" ").length;
   g.aantalWoorden=woord.trim().split(/\s+/).length;
  }
  // Ieders raadpoging zichtbaar; het juiste woord alleen voor de
  // tekenaar en na onthulling (anders lekt het antwoord).
  if(Array.isArray(g.guessFeed)&&!g.revealed&&viewerId!==g.drawerId){
   g.guessFeed=g.guessFeed.map(f=>f.correct?{...f,tekst:null}:f);
  }
 }
 return m;
};

// Alarm: Mr White-fasen + teken-keuze timeout.
const riBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 const g=this.data?.game;
 if(g?.id==="mrwhite"&&!g.revealed&&g.endsAt&&Date.now()>=g.endsAt){
  if(g.mrFase==="onthullen")this.mrNaarHints(g);
  else if(g.mrFase==="hints"){
   const aanBeurt=g.volgorde[g.beurt];
   if(aanBeurt&&g.levend[aanBeurt])
    g.hints.push({id:aanBeurt,tekst:"—",hintRonde:g.hintRonde});
   this.mrVolgendeBeurt(g);
  }
  else if(g.mrFase==="discussie")this.mrNaarStemmen(g);
  else if(g.mrFase==="stemmen")this.mrTally(g);
  else if(g.mrFase==="raden"){
   g.poging={id:g.laatsteUit?.id,tekst:"(geen poging)",correct:false};
   const win=this.mrWinCheck(g);
   if(win)this.mrEindePartij(g,win);
   else{g.mrFase="eliminatie";g.endsAt=null}
  }
  return this.commit();
 }
 if(g?.id==="draw"&&!g.gekozen&&g.keuze?.length&&Date.now()>=g.endsAt){
  this.riKiesWoord(g,g.keuze[0]);
  return this.commit();
 }
 return riBaseAlarm.call(this);
};
FeesthalRoom.prototype.riKiesWoord=function(g,keuze){
 g.secretWord=keuze.word;g.category=keuze.category;
 g.gekozen=true;delete g.keuze;delete g.keuzeTot;
 g.usedWords=[...(g.usedWords||[]),keuze.word];
};

// Berichten: Mr White, teken-keuze, vullen, raad-feed.
const riBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 // Pauze geldt ook voor Mr White/tekenen (deze wrapper zit buiten de keten).
 if(p&&me&&this.data?.game?.pausedAt&&!["chat","reactie","profiel","hervat","pause"].includes(p.type)){
  fail("Het spel is gepauzeerd door de partyleader.");return;
 }
 if(p&&me&&typeof this.mrMessage==="function"){
  if(await this.mrMessage(p,id,me,fail))return this.commit();
 }
 if(p&&me&&g?.id==="draw"){
  if(p.type==="drawPick"&&id===g.drawerId&&Array.isArray(g.keuze)
   &&Date.now()<(g.keuzeTot||0)&&!this.strokes.length
   &&!Object.keys(g.guesses||{}).length&&!(g.guessFeed||[]).length){
   const keuze=g.keuze.find(k=>k.word===p.word)||g.keuze[0];
   this.riKiesWoord(g,keuze);
   return this.commit();
  }

  if(p.type==="drawFill"&&id===g.drawerId&&g.phase==="playing"&&!g.revealed&&this.strokes.length<150){
   const kleur=/^#[0-9a-fA-F]{6}$/.test(p.color||"")?p.color:"#ffffff";
   const stroke={playerId:id,fill:kleur,color:kleur,width:1,points:[[0,0],[1,1]]};
   this.strokes.push(stroke);
   this.broadcast({type:"drawStroke",stroke});
   return this.commit();
  }
  if(p.type==="drawGuess"&&g.phase==="playing"&&!g.revealed&&g.guessers.includes(id)&&!g.guesses[id]){
   const word=String(p.word||"").trim().slice(0,50);
   if(!word)return;
   const correct=normalizeWord(word)===normalizeWord(g.secretWord);
   g.guessFeed=[...(g.guessFeed||[]),
    {id,name:me.name,tekst:word,correct,at:Date.now()}].slice(-60);
   if(!correct){
    const bijna=mrEditAfstand(normalizeWord(word),normalizeWord(g.secretWord))<=2;
    try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",status:"rejected",
     message:bijna?"🔥 Bijna! Je zit er heel dichtbij.":"Nog niet goed. Probeer nog eens!"}))}catch{}
    return this.commit();
   }
   const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
   g.guesses[id]=true;g.results[id]=pts;
   g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
   try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",status:"accepted",
    message:"Goed geraden! Je verdient "+pts+" punten."}))}catch{}
   await this.autoReveal();
   return this.commit();
  }
 }
 return riBaseHandle.call(this,ws,raw);
};

// ---------- Browserkant: /ronde-i.js ----------
function rondeIClient(){
 const TOEGESTAAN=["pano","draw","mrwhite"];
 const st=document.createElement("style");
 st.textContent=`
 .ri-feed{flex:none;max-height:118px;overflow-y:auto;margin-top:8px;
  display:flex;flex-direction:column;gap:4px}
 .ri-feed div{padding:6px 10px;border-radius:10px;background:#ffffff14;
  font-size:14px}
 .ri-feed .ri-goed{background:#14532dcc;color:#dcfce7;font-weight:800}
 .ri-letters{font-size:24px;font-weight:900;letter-spacing:3px;
  text-align:center;margin:6px 0;font-variant-numeric:tabular-nums}
 .ri-palet{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
 .ri-palet button{width:40px;height:40px;min-height:40px;padding:0;
  border-radius:12px;border:2px solid #ffffff55}
 .ri-palet button.ri-gekozen{border-color:#fff;box-shadow:0 0 0 3px #0009}
 .ri-canvaswrap{position:relative;overflow:hidden;border-radius:16px;
  flex:1 1 auto;min-height:120px;background:#fff}
 .ri-canvaswrap #drawCanvas{width:100%!important;height:100%!important;
  margin:0!important;transform-origin:0 0}
 .ri-zoom{position:absolute;right:8px;bottom:8px;display:flex;gap:6px;z-index:5}
 .ri-zoom button{width:44px;height:44px;min-height:44px;padding:0;
  border-radius:12px;background:#10121bcc;color:#fff;
  border:1px solid #ffffff55;font-size:18px}
 .ri-keuze{display:grid;gap:10px;margin-top:12px}
 .ri-keuze button{min-height:60px;font-size:19px}
 .ri-kaart{margin:14px 0;padding:26px 16px;border-radius:20px;
  text-align:center;background:linear-gradient(160deg,#1f2937,#111827);
  color:#fff;border:2px solid #ffffff44;user-select:none;
  -webkit-user-select:none;-webkit-touch-callout:none;touch-action:none}
 .ri-kaart .ri-woord{font-size:34px;font-weight:900;min-height:44px}
 .ri-hints{display:flex;flex-direction:column;gap:5px;margin:10px 0;
  max-height:34dvh;overflow-y:auto}
 .ri-hints div{padding:7px 11px;border-radius:11px;background:#ffffff14}
 .ri-hints .ri-beurt{outline:2px solid var(--lq-a,#ff7a00);font-weight:850}
 .ri-stem{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
 .ri-stem button{min-height:56px;font-size:16px}
 `;
 document.head.appendChild(st);

 const spelIdVanTegel=t=>{
  if(t.dataset?.game)return t.dataset.game;
  const knop=t.querySelector?.("button[id]");
  if(!knop)return "";
  return ({startHigher:"higher",startGeo:"geo",startDraw:"draw",
   startEstimate:"estimate",startPano:"pano"})[knop.id]
   ||knop.id.replace(/^start_?/,"").toLowerCase();
 };
 // Bibliotheek: alleen aangegeven spellen + Mr White-tegel.
 try{
  document.querySelectorAll("#panel-games .game-tile").forEach(t=>{
   if(!TOEGESTAAN.includes(spelIdVanTegel(t)))t.remove();
  });
  // Categoriechips zijn overbodig met drie spellen.
  document.querySelectorAll("#panel-games .es-segment").forEach(n=>n.remove());
  const raster=$("esSpelRaster");
  if(raster&&!$("start_mrwhite")){
   const t=document.createElement("div");
   t.className="game-tile lq-spelkaart";t.dataset.game="mrwhite";
   t.innerHTML=`<span class="lq-spelbeeld"><svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mr White"><rect width="200" height="110" fill="#111827"/><circle cx="100" cy="46" r="24" fill="#f8fafc"/><rect x="62" y="72" width="76" height="30" rx="14" fill="#f8fafc"/><rect x="70" y="34" width="60" height="10" rx="5" fill="#111827"/><text x="150" y="40" font-size="30">🕵️</text></svg></span>
    <div class="lq-speltekst"><h3>🕵️ Mr White</h3>
    <p>Iedereen kent het geheime woord, behalve Mr White. Geef hints, discussieer en stem hem eruit — maar pas op dat hij het woord niet raadt!</p>
    <span class="lq-spelmeta">👥 4–12 spelers · hints + stemmen · ±15 min</span></div>
    <button id="start_mrwhite" class="hidden">Start</button>`;
   raster.appendChild(t);
   t.addEventListener("click",()=>{
    const me=state?.players?.find(p=>p.id===playerId);
    if(me?.host)send("startGame",{gameId:"mrwhite"});
    else{
     const n=$("gameNotice");
     if(n)n.textContent="👑 De partyleader start het spel. Vraag hem of haar om Mr White te starten!";
    }
   });
  }
  // Instellingen per spel: alleen aangegeven spellen.
  const admin=$("adminGame");
  if(admin){
   [...admin.options].forEach(o=>{if(!TOEGESTAAN.includes(o.value))o.remove()});
   if(![...admin.options].some(o=>o.value==="mrwhite"))
    admin.add(new Option("🕵️ Mr White","mrwhite"));
   if(!TOEGESTAAN.includes(admin.value))admin.value="pano";
  }
  // Eigen vragen hoorden bij verwijderde spellen; het kamerslot blijft.
  const ft=$("ftKaart");
  if(ft){
   ft.querySelectorAll("h2,#ftEigenHint,#ftEigenForm,#ftEigenLijst")
    .forEach(n=>n.remove());
   const kop=ft.querySelector(".eyebrow");
   if(kop)kop.textContent="🔐 Kamer op slot";
  }
  const hint=document.querySelector("#panel-games .hint");
  if(hint)hint.textContent="Drie spellen, gekozen door Frank. Tik op een spel om te starten (partyleader).";
 }catch(e){}

 // Mr White startknop alleen voor host (tegel zelf is klikbaar).
 const riBaseState=renderState;
 renderState=function(d){
  riBaseState(d);
  const me=(d.players||[]).find(p=>p.id===playerId);
  const b=$("start_mrwhite");
  if(b)b.classList.toggle("hidden",!(me&&me.host));
 };

 // ---------- Teken & Raad: zoom, tools, feed, letters, keuze ----------
 let zoom={s:1,x:0,y:0},zoomRonde=null;
 const pasZoomToe=()=>{
  const c=$("drawCanvas");if(!c)return;
  // Pan begrenzen: bord kan nooit helemaal uit beeld schuiven.
  const w=c.parentElement?.clientWidth||c.clientWidth||0;
  const h=c.parentElement?.clientHeight||c.clientHeight||0;
  if(w&&h){
   zoom.x=Math.min(0,Math.max(w-w*zoom.s,zoom.x));
   zoom.y=Math.min(0,Math.max(h-h*zoom.s,zoom.y));
  }
  c.style.transform=`translate(${zoom.x}px,${zoom.y}px) scale(${zoom.s})`;
 };
 const riBasePaint=typeof paintDrawStroke==="function"?paintDrawStroke:null;
 if(riBasePaint){
  paintDrawStroke=function(stroke){
   const c=$("drawCanvas");if(!c)return;
   if(stroke?.fill){
    const ctx=c.getContext("2d");
    ctx.fillStyle=stroke.fill;ctx.fillRect(0,0,c.width,c.height);
    return;
   }
   riBasePaint(stroke);
  };
 }
 function tekenVerbeter(g){
  const canvas=$("drawCanvas");if(!canvas)return;
  // Nieuwe ronde (of nieuwe tekenaar): zoom altijd terug naar normaal,
  // zodat niemand ingezoomd aan een leeg bord begint.
  const rondeSleutel=(g.round??"")+"|"+(g.drawerId||"");
  if(zoomRonde!==rondeSleutel){zoomRonde=rondeSleutel;zoom={s:1,x:0,y:0}}
  const me=state?.players?.find(p=>p.id===playerId);
  const drawer=playerId===g.drawerId;
  // Canvas in een wrap voor zoom/pan (CSS-transform: coördinaten
  // blijven genormaliseerd, dus iedereen ziet dezelfde lijnen).
  if(!canvas.parentElement?.classList?.contains("ri-canvaswrap")){
   const wrap=document.createElement("div");wrap.className="ri-canvaswrap";
   canvas.parentElement.insertBefore(wrap,canvas);
   wrap.appendChild(canvas);
   const zb=document.createElement("div");zb.className="ri-zoom";
   zb.innerHTML=`<button type="button" id="riZoomUit" aria-label="Uitzoomen">−</button>
    <button type="button" id="riZoomReset" aria-label="Zoom resetten">⌂</button>
    <button type="button" id="riZoomIn" aria-label="Inzoomen">+</button>`;
   wrap.appendChild(zb);
   const zetZoom=s=>{
    const oudS=zoom.s;
    zoom.s=Math.max(1,Math.min(4,s));
    if(zoom.s===1){zoom.x=0;zoom.y=0}
    else{
     // Zoom naar het midden van het bord, niet naar de hoek.
     const w=wrap.clientWidth||0,h=wrap.clientHeight||0;
     zoom.x=w/2-(w/2-zoom.x)*(zoom.s/oudS);
     zoom.y=h/2-(h/2-zoom.y)*(zoom.s/oudS);
    }
    pasZoomToe();
   };
   zb.querySelector("#riZoomIn").onclick=()=>zetZoom(zoom.s*1.4);
   zb.querySelector("#riZoomUit").onclick=()=>zetZoom(zoom.s/1.4);
   zb.querySelector("#riZoomReset").onclick=()=>zetZoom(1);
   // Pinch-zoom + pan met twee vingers; één vinger tekent (tekenaar)
   // of pant als er ingezoomd is (kijkers).
   const pointers=new Map();let pinch=null,pan=null;
   canvas.addEventListener("pointerdown",e=>{
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){
     const [a,b]=[...pointers.values()];
     pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:zoom.s,
      mx:(a.x+b.x)/2,my:(a.y+b.y)/2,x:zoom.x,y:zoom.y};
     pan=null;
    }else if(!drawer&&zoom.s>1){
     pan={x:e.clientX,y:e.clientY,zx:zoom.x,zy:zoom.y};
    }
   },true);
   canvas.addEventListener("pointermove",e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&pointers.size===2){
     const [a,b]=[...pointers.values()];
     const d=Math.hypot(a.x-b.x,a.y-b.y);
     zoom.s=Math.max(1,Math.min(4,pinch.s*d/Math.max(1,pinch.d)));
     zoom.x=pinch.x+((a.x+b.x)/2-pinch.mx);
     zoom.y=pinch.y+((a.y+b.y)/2-pinch.my);
     if(zoom.s===1){zoom.x=0;zoom.y=0}
     pasZoomToe();
    }else if(pan){
     zoom.x=pan.zx+(e.clientX-pan.x);
     zoom.y=pan.zy+(e.clientY-pan.y);
     pasZoomToe();
    }
   },true);
   const los=e=>{pointers.delete(e.pointerId);if(pointers.size<2)pinch=null;pan=null};
   canvas.addEventListener("pointerup",los,true);
   canvas.addEventListener("pointercancel",los,true);
   canvas.addEventListener("wheel",e=>{
    e.preventDefault();
    zetZoom(zoom.s*(e.deltaY<0?1.15:0.87));
   },{passive:false});
  }
  pasZoomToe();
  // Lettervakjes + aantal letters (raders én tekenaar zien de hint).
  if(!g.revealed&&g.letterHint&&!$("riLetters")){
   const d=document.createElement("div");
   d.id="riLetters";d.className="ri-letters";
   d.textContent=g.letterHint;
   d.title=(g.aantalLetters||"")+" letters";
   canvas.parentElement.after(d);
   const sub=document.createElement("p");
   sub.className="hint";sub.style.textAlign="center";sub.style.margin="0";
   sub.textContent=(g.aantalLetters||0)+" letters"
    +((g.aantalWoorden||1)>1?" · "+g.aantalWoorden+" woorden":"")
    +" · categorie: "+(g.category||"");
   d.after(sub);
  }
  // Ieders raadpoging zichtbaar.
  if(Array.isArray(g.guessFeed)&&g.guessFeed.length&&!$("riFeed")){
   const feed=document.createElement("div");
   feed.id="riFeed";feed.className="ri-feed";
   feed.innerHTML=g.guessFeed.slice(-60).map(f=>
    `<div class="${f.correct?"ri-goed":""}">${escapeHtml(f.name||"Speler")}: `
    +(f.correct?(f.tekst?escapeHtml(f.tekst)+" ✓ goed!":"✓ goed geraden!")
      :escapeHtml(f.tekst||""))+"</div>").join("");
   const status=$("drawStatus");
   if(status)status.after(feed);else canvas.parentElement.after(feed);
   feed.scrollTop=feed.scrollHeight;
  }
  // Woordkeuze: tekenaar mag nog wisselen vóór de eerste lijn.
  if(drawer&&!g.revealed&&Array.isArray(g.keuze)&&g.keuze.length>1
   &&!(g.strokes||[]).length&&!$("riKeuzeBalk")){
   const balk=document.createElement("div");
   balk.id="riKeuzeBalk";balk.className="ri-palet";
   balk.innerHTML="<span style=\"align-self:center;font-weight:800\">Woord:</span>"
    +g.keuze.map(k=>`<button type="button" data-wissel="${escapeHtml(k.word)}"
      style="width:auto;padding:0 12px;min-height:44px;background:#ffffff22;color:inherit;font-weight:800">${escapeHtml(k.word)}</button>`).join("");
   canvas.parentElement.before(balk);
   balk.querySelectorAll("[data-wissel]").forEach(b=>
    b.onclick=()=>send("drawPick",{word:b.dataset.wissel}));
  }
  // Tekenaar-tools: palet, gum, vullen.
  if(drawer&&!g.revealed&&g.gekozen!==false&&!$("riPalet")){
   const kleuren=["#202331","#e11d48","#f97316","#facc15","#22c55e",
    "#0ea5e9","#2563eb","#9333ea","#ec4899","#92400e","#ffffff"];
   const palet=document.createElement("div");
   palet.id="riPalet";palet.className="ri-palet";
   palet.innerHTML=kLeurenHtml(kleuren)
    +`<button type="button" id="riGum" title="Gum" style="background:#fff;font-size:19px">🧽</button>
      <button type="button" id="riVul" title="Vul het bord met de gekozen kleur" style="background:#e2e8f0;font-size:19px">🪣</button>`;
   const rij=document.querySelector(".es-tekenrij")||$("drawUndo")?.parentElement;
   if(rij)rij.before(palet);
   const kies=k=>{
    const input=$("drawColor");if(input)input.value=k;
    palet.querySelectorAll("[data-kleur]").forEach(b=>
     b.classList.toggle("ri-gekozen",b.dataset.kleur===k));
   };
   palet.querySelectorAll("[data-kleur]").forEach(b=>
    b.onclick=()=>kies(b.dataset.kleur));
   $("riGum").onclick=()=>{kies("#ffffff");
    const w=$("drawWidth");if(w)w.value="11"};
   $("riVul").onclick=()=>{
    const k=$("drawColor")?.value||"#ffffff";
    send("drawFill",{color:k});
    paintDrawStroke({fill:k});
   };
   kies($("drawColor")?.value||"#202331");
  }
  function kLeurenHtml(kleuren){
   return kleuren.map(k=>
    `<button type="button" data-kleur="${k}" aria-label="Kleur ${k}" style="background:${k}"></button>`).join("");
  }
 }
 function tekenKeuze(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const drawer=playerId===g.drawerId;
  const drawerName=state?.players?.find(p=>p.id===g.drawerId)?.name||"De tekenaar";
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  $("gameContent").innerHTML=`
   <div class="eyebrow">Teken & Raad · Ronde ${g.round+1} / ${g.total||5}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>
   <div class="game-stage">
    <h2>${drawer?"Kies je woord ✎":escapeHtml(drawerName)+" kiest een woord…"}</h2>
    <p class="hint">${drawer?"Kies iets dat je leuk kunt tekenen. De rest ziet alleen de categorie en het aantal letters."
     :"Even geduld, het tekenen begint zo."}</p>
    ${drawer&&Array.isArray(g.keuze)?`<div class="ri-keuze">
     ${g.keuze.map(k=>`<button type="button" data-woord="${escapeHtml(k.word)}">${escapeHtml(k.word)} <small>· ${escapeHtml(k.category||"")}</small></button>`).join("")}
    </div>`:""}
    <p id="riKeuzeKlok" class="eyebrow"></p>
   </div>`;
  document.querySelectorAll("[data-woord]").forEach(b=>
   b.onclick=()=>send("drawPick",{word:b.dataset.woord}));
  const klok=$("riKeuzeKlok");
  if(klok)klok.textContent="Nog "+Math.max(0,Math.ceil(((g.endsAt||Date.now())-Date.now())/1000))+" seconden";
 }

 // ---------- Mr White scherm ----------
 function mrScherm(g){
  const me=state?.players?.find(p=>p.id===playerId);
  const host=!!me?.host;
  const naam=id=>state?.players?.find(p=>p.id===id)?.name||"Speler";
  $("roomInvite")?.classList.add("hidden");
  $("gameView")?.classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id)?.classList.add("hidden"));
  document.querySelector(".tabs")?.classList.add("hidden");
  const hintsHtml=()=>{
   const perSpeler=g.volgorde.map(id=>{
    const eigen=g.hints.filter(h=>h.id===id);
    const beurt=g.mrFase==="hints"&&g.volgorde[g.beurt]===id;
    return `<div class="${beurt?"ri-beurt":""}">${g.levend[id]?"":"💀 "}<strong>${escapeHtml(naam(id))}</strong>${id===playerId?" (jij)":""}: `
     +(eigen.length?eigen.map(h=>escapeHtml(h.tekst)).join(" · "):"<em>nog geen hint</em>")
     +(beurt?" ← aan de beurt":"")+"</div>";
   }).join("");
   return `<div class="ri-hints">${perSpeler}</div>`;
  };
  const kaartHtml=()=>{
   if(!g.doetMee)return `<p class="hint">Je kijkt mee als publiek. Mond houden, niet seinen 😉</p>`;
   const inhoud=g.benWhite
    ?"🕵️ Jij bent Mr White!<br><small>Je hebt geen woord. Luister goed en bluf mee.</small>"
    :"Jouw woord:<br>"+escapeHtml(g.mijnWoord||"");
   return `<div class="ri-kaart" id="riKaart" role="button" aria-label="Houd ingedrukt om je kaart te zien">
     <div class="hint" style="color:#cbd5e1">Houd ingedrukt om je kaart te zien · laat los om te verbergen</div>
     <div class="ri-woord" id="riWoord">🂠 🂠 🂠</div></div>
    <div id="riGeheim" hidden>${inhoud}</div>`;
  };
  let body="";
  const kop=`<div class="eyebrow">🕵️ Mr White · Woord ${g.round+1} / ${g.total||3} · Hintronde ${g.hintRonde}</div>
   <div class="live-score">Jouw score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div>`;
  if(g.mrFase==="onthullen"){
   const klaarAantal=Object.keys(g.klaar||{}).length;
   body=`<div class="game-stage"><h2>Bekijk je kaart 👀</h2>
    <p class="hint">Iedereen kent het geheime woord, behalve Mr White. Mr White begint nooit met hints.</p>
    ${kaartHtml()}
    ${g.doetMee&&!g.klaar?.[playerId]?`<button id="riKlaar" style="width:100%;min-height:56px">Ik heb het gezien ✓</button>`
      :`<p class="hint">Wachten op de anderen… (${klaarAantal}/${g.participants.length} klaar)</p>`}
    ${host?`<button id="riVerder" class="secondary" style="width:100%;margin-top:8px">Start hints nu (partyleader)</button>`:""}
   </div>`;
  }else if(g.mrFase==="hints"){
   const aanBeurt=g.volgorde[g.beurt];
   const ik=aanBeurt===playerId;
   body=`<div class="game-stage"><h2>${ik?"Jouw hint! 💬":escapeHtml(naam(aanBeurt))+" geeft een hint…"}</h2>
    <p class="hint">Zeg één hintwoord hardop aan tafel en typ het hier. Niet het woord zelf!</p>
    ${kaartHtml()}${hintsHtml()}
    ${ik?`<form id="riHintForm" class="chatrow"><input id="riHintInput" maxlength="24" placeholder="Eén hintwoord…" autocomplete="off"><button type="submit">Geef hint</button></form>`:""}
    ${host?`<button id="riVerder" class="secondary" style="width:100%;margin-top:8px">Overslaan naar stemmen (partyleader)</button>`:""}
   </div>`;
  }else if(g.mrFase==="discussie"){
   const levend=g.participants.filter(id=>g.levend[id]);
   const klaar=levend.filter(id=>g.klaar?.[id]).length;
   body=`<div class="game-stage"><h2>💬 Praat erover aan tafel</h2>
    <p class="hint">Wie gaf een vage hint? Wie praat mee zonder echt iets te zeggen?
    Dat is vaak Mr White. Je mag je woord niet hardop zeggen!</p>
    ${hintsHtml()}
    <p class="eyebrow">${klaar} van ${levend.length} klaar · meerderheid klaar = stemmen</p>
    ${g.levend[playerId]&&!g.klaar?.[playerId]
     ?`<button type="button" id="riMrKlaarStem" class="primary">Ik ben klaar om te stemmen</button>`
     :g.levend[playerId]?`<p class="hint">✓ Jij bent klaar. Wacht op de rest.</p>`
     :!g.doetMee?`<p class="hint">👀 Je kijkt mee als publiek. Volgend woord doe je mee!</p>`
     :`<p class="hint">👻 Jij ligt eruit. Kijk mee, maar zeg niets voor!</p>`}
    ${host?`<button type="button" id="riVerder" class="secondary" style="width:100%;margin-top:8px">Direct naar stemmen (partyleader)</button>`:""}</div>`;
  }else if(g.mrFase==="stemmen"){
   const kandidaten=g.herstemming&&g.gelijkspel?g.gelijkspel
    :g.participants.filter(id=>g.levend[id]);
   const magStemmen=g.doetMee&&g.levend[playerId]
    &&!(g.herstemming&&g.gelijkspel?.includes(playerId));
   body=`<div class="game-stage"><h2>${g.herstemming?"Gelijkspel! Herstemming 🗳️":"Wie is Mr White? 🗳️"}</h2>
    <p class="hint">Discussieer aan tafel en stem geheim. ${g.stemTeller||0} stemmen binnen.</p>
    ${hintsHtml()}
    ${magStemmen?`<div class="ri-stem">${kandidaten.filter(id=>id!==playerId).map(id=>
      `<button type="button" data-stem="${id}" aria-pressed="${g.stemmen?.[playerId]===id}" class="${g.stemmen?.[playerId]===id?"":"secondary"}">${g.stemmen?.[playerId]===id?"✓ ":""}${escapeHtml(naam(id))}</button>`).join("")}</div>`
     :`<p class="hint">${!g.doetMee?"👀 Je kijkt mee als publiek. Volgend woord doe je mee!":g.levend[playerId]?"Je stemt niet mee in de herstemming.":"Je ligt eruit — kijk mee, niet seinen 😉"}</p>`}
    ${host?`<button id="riVerder" class="secondary" style="width:100%;margin-top:8px">Stemmen sluiten (partyleader)</button>`:""}
   </div>`;
  }else if(g.mrFase==="raden"){
   const ik=g.laatsteUit?.id===playerId;
   body=`<div class="game-stage"><h2>🕵️ ${escapeHtml(naam(g.laatsteUit?.id))} was Mr White!</h2>
    <p class="hint">${ik?"Laatste kans: raad het geheime woord en win alleen!"
     :"Mr White doet een poging om het woord te raden…"}</p>
    ${hintsHtml()}
    ${ik?`<form id="riRaadForm" class="chatrow"><input id="riRaadInput" maxlength="40" placeholder="Het geheime woord is…" autocomplete="off"><button type="submit">Raad!</button></form>`:""}
   </div>`;
  }else if(g.mrFase==="eliminatie"){
   const uit=g.laatsteUit;
   body=`<div class="game-stage"><h2>${uit?escapeHtml(naam(uit.id))+" was "+(uit.rol==="mrwhite"?"🕵️ Mr White":"een burger")+"!":"Niemand eruit!"}</h2>
    ${g.poging?`<p class="hint">Mr White raadde “${escapeHtml(g.poging.tekst||"")}” — fout! Het spel gaat door.</p>`:""}
    ${hintsHtml()}
    ${host?`<button id="riVerder" style="width:100%;min-height:56px">Volgende hintronde ▶️</button>`
     :`<p class="hint">De partyleader gaat verder…</p>`}
   </div>`;
  }else if(g.mrFase==="einde"){
   const titels={"burgers":"🎉 De burgers winnen!",
    "mrwhite-overleefd":"🕵️ Mr White wint door te overleven!",
    "mrwhite-geraden":"🕵️ Mr White raadde het woord en wint alleen!",
    "gelijkspel":"🤝 Gelijkspel, niemand wint."};
   body=`<div class="game-stage"><h2>${titels[g.winnaar]||"Partij afgelopen"}</h2>
    <p>Het geheime woord was: <strong>${escapeHtml(g.woord||"")}</strong> (${escapeHtml(g.categorie||"")})</p>
    <div class="players">${g.participants.map(id=>
     `<div class="player"><span class="player-name">${escapeHtml(naam(id))}${id===playerId?" (jij)":""}</span>
      <span class="player-meta">${g.rollen?.[id]==="mrwhite"?"🕵️ Mr White":"Burger"}</span>
      <span class="score">${g.results?.[id]?.points||0} ${escapeHtml(pointUnit())}</span></div>`).join("")}</div>
    ${hintsHtml()}
    ${host?`<button id="riVolgende" style="width:100%;min-height:56px">${g.round+1>=(g.total||3)?"Naar het podium 🏆":"Volgend woord ▶️"}</button>`
     :`<p class="hint">De partyleader gaat verder…</p>`}
   </div>`;
  }
  $("gameContent").innerHTML=kop+body
   +`<p id="riKlok" class="eyebrow"></p>`;
  // Druk-en-houd kaart: tonen alleen tijdens vasthouden.
  const kaart=$("riKaart"),woordEl=$("riWoord"),geheim=$("riGeheim");
  if(kaart&&woordEl&&geheim){
   const toon=e=>{e.preventDefault();woordEl.innerHTML=geheim.innerHTML};
   const verberg=()=>{woordEl.textContent="🂠 🂠 🂠"};
   kaart.addEventListener("pointerdown",toon);
   ["pointerup","pointercancel","pointerleave"].forEach(ev=>
    kaart.addEventListener(ev,verberg));
   document.addEventListener("visibilitychange",verberg);
  }
  $("riKlaar")?.addEventListener("click",()=>send("mrKlaar"));
  $("riMrKlaarStem")?.addEventListener("click",()=>send("mrKlaar"));
  $("riVerder")?.addEventListener("click",()=>send("mrVerder"));
  $("riVolgende")?.addEventListener("click",()=>send("mrVolgende"));
  $("riHintForm")?.addEventListener("submit",e=>{
   e.preventDefault();
   const v=$("riHintInput").value.trim();
   if(v)send("mrHint",{tekst:v});
  });
  $("riRaadForm")?.addEventListener("submit",e=>{
   e.preventDefault();
   const v=$("riRaadInput").value.trim();
   if(v)send("mrRaad",{tekst:v});
  });
  document.querySelectorAll("[data-stem]").forEach(b=>
   b.onclick=()=>send("mrStem",{doel:b.dataset.stem}));
  const klok=$("riKlok");
  if(klok&&g.endsAt)
   klok.textContent="Nog "+Math.max(0,Math.ceil((g.endsAt-Date.now())/1000))+" seconden";
 }

 const riBaseGame=renderGame;
 renderGame=function(g){
  if(g?.id==="mrwhite"){mrScherm(g);return}
  if(g?.id==="draw"&&g.gekozen===false){tekenKeuze(g);return}
  riBaseGame(g);
  if(g?.id==="draw"){try{tekenVerbeter(g)}catch(e){}}
 };
}
const RONDE_I_JS="("+rondeIClient.toString()+")();";
// Ronde J: de 3 aangegeven spellen tot in den treure uitgewerkt,
// super duidelijk voor beginners (Frank, 28-12). Alleen:
// 🌍 Waar ben ik? · ✎ Teken & Raad · 🕵️ Mr White.
// Iteratielog: ITERATIES-3-SPELLEN.md (10+ iteraties per spel).
function rondeJClient(){
 const UITLEG={
  pano:{titel:"🌍 Waar ben ik?",min:"1–12 spelers (alleen oefenen kan ook)",
   stappen:["1. Kijk rond in de 360°-foto: sleep met je vinger.",
    "2. Zoek borden, taal, planten, auto's: welk land is dit?",
    "3. Tik op de kaart om je pin te zetten. Je kunt hem blijven verplaatsen.",
    "4. Druk op Bevestig. Hoe dichterbij je pin, hoe meer punten (max 5000)."],
   voorbeeld:"Voorbeeld: je ziet een kanaal, fietsen en een bord met 'gracht'. Dat is Nederland. Pin bij Amsterdam en je scoort hoog als het daar was."},
  draw:{titel:"✎ Teken & Raad",min:"2–12 spelers",
   stappen:["1. Eén speler tekent een geheim woord. Letters tekenen mag niet!",
    "2. De rest typt wat het is. Ieders poging is zichtbaar.",
    "3. De lettervakjes laten zien hoeveel letters het woord heeft.",
    "4. Snel goed raden = meer punten. De tekenaar krijgt ook punten."],
   voorbeeld:"Voorbeeld: het woord is 'bitterbal' (9 letters). Teken een ronde bal met een prikker erin, geen letters!"},
  mrwhite:{titel:"🕵️ Mr White",min:"4–12 spelers",
   stappen:["1. Iedereen ziet hetzelfde geheime woord, behalve Mr White. Die ziet niets!",
    "2. Om de beurt geef je één hintwoord. Niet te duidelijk, niet te vaag.",
    "3. Praat erover: wie blufft? Stem daarna geheim wie Mr White is.",
    "4. Mr White eruit? Dan mag hij nog het woord raden om alleen te winnen."],
   voorbeeld:"Voorbeeld: het woord is 'strand'. Goede hint: 'zand'. Te vaag: 'leuk'. Te duidelijk: 'zee' als iedereen dat al zei."}
 };
 const st=document.createElement("style");
 st.textContent=`
 .rj-banner{flex:none;margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.35);
  font-weight:800;font-size:16px;line-height:1.35}
 .rj-stappen{display:flex;gap:6px;flex:none;margin:6px 0}
 .rj-stap{flex:1;text-align:center;padding:7px 2px;border-radius:10px;
  background:rgba(0,0,0,.28);font-size:12px;font-weight:800;opacity:.65}
 .rj-stap.rj-nu{background:#fff;color:#111;opacity:1}
 .rj-uitleg{margin-top:8px;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.28);font-size:14px;line-height:1.45}
 .rj-uitleg b{font-size:15px}
 .rj-help{position:absolute;top:8px;right:8px;width:44px;height:44px;
  border-radius:50%;font-size:20px;font-weight:900;z-index:5}
 .rj-overlay{position:fixed;inset:0;z-index:60;display:flex;
  align-items:center;justify-content:center;background:rgba(0,0,0,.72);padding:16px}
 .rj-kaart{max-width:480px;width:100%;max-height:92%;overflow-y:auto;
  background:#1c1c22;color:#fff;border-radius:20px;padding:20px;
  box-shadow:0 18px 50px rgba(0,0,0,.5)}
 .rj-kaart h2{margin:0 0 4px}.rj-kaart ol{padding-left:20px;line-height:1.55}
 .rj-kaart button{width:100%;min-height:56px;font-size:18px;font-weight:900}
 .rj-tijd{color:#fbbf24}`;
 document.head.appendChild(st);

 const gezien=()=>{try{return JSON.parse(localStorage.getItem("feesthal-uitleg")||"{}")}catch(e){return{}}};
 const markeer=id=>{try{const g=gezien();g[id]=1;
  localStorage.setItem("feesthal-uitleg",JSON.stringify(g))}catch(e){}};
 function toonUitleg(id){
  document.querySelector(".rj-overlay")?.remove();
  const u=UITLEG[id];if(!u)return;
  const ov=document.createElement("div");ov.className="rj-overlay";
  ov.innerHTML=`<div class="rj-kaart" role="dialog" aria-label="Uitleg ${escapeHtml(u.titel)}">
   <h2>${escapeHtml(u.titel)}</h2><p class="hint">${escapeHtml(u.min)}</p>
   <ol>${u.stappen.map(s=>`<li>${escapeHtml(s.replace(/^\d+\.\s*/,""))}</li>`).join("")}</ol>
   <p>${escapeHtml(u.voorbeeld)}</p>
   <button type="button" class="primary" id="rjBegrepen">Begrepen, spelen! ▶️</button></div>`;
  document.body.appendChild(ov);
  ov.querySelector("#rjBegrepen").onclick=()=>{markeer(id);ov.remove()};
  ov.onclick=e=>{if(e.target===ov){markeer(id);ov.remove()}};
 }
 window.rjToonUitleg=toonUitleg;

 function stappenHtml(labels,nu){
  return `<div class="rj-stappen">${labels.map((l,i)=>
   `<div class="rj-stap${i===nu?" rj-nu":""}">${escapeHtml(l)}</div>`).join("")}</div>`;
 }
 function zetBanner(html,stappen){
  const inhoud=$("gameContent");if(!inhoud)return;
  let b=$("rjBanner");
  if(!b){b=document.createElement("div");b.id="rjBanner";
   inhoud.prepend(b);}
  b.innerHTML=(stappen||"")+`<div class="rj-banner">${html}</div>`;
 }

 const rjBaseState=renderState;
 renderState=function(d){
  rjBaseState(d);
  try{
   const g=d.game,me=(d.players||[]).find(p=>p.id===playerId);
   // Bibliotheek: per spel een "Zo werkt het"-knop voor beginners.
   document.querySelectorAll("#panel-games .game-tile").forEach(tegel=>{
    const id=tegel.dataset.game||tegel.id?.replace("tile-","")||(tegel.querySelector("#startPano")?"pano":tegel.querySelector("#startDraw")?"draw":"");
    if(!UITLEG[id]||tegel.querySelector(".rj-hoe"))return;
    const knop=document.createElement("button");
    knop.type="button";knop.className="rj-hoe secondary";
    knop.textContent="❓ Zo werkt het";
    knop.style.cssText="min-height:44px;margin-top:6px;width:100%";
    knop.onclick=e=>{e.stopPropagation();toonUitleg(id)};
    tegel.appendChild(knop);
   });
   if(!g||!UITLEG[g.id])return;
   if(!gezien()[g.id]){toonUitleg(g.id);}
   const rest=g.endsAt?Math.max(0,Math.ceil((g.endsAt-Date.now())/1000)):null;
   const tijd=rest!==null&&rest<=10&&!g.revealed
    ?` <span class="rj-tijd">⏰ Nog ${rest} seconden!</span>`:"";
   if(g.id==="pano"){
    const pin=!!g.guesses?.[playerId];
    zetBanner(g.revealed
     ?"🎯 Dit was de plek! Hoe dichterbij je pin stond, hoe meer punten."
     :pin?"✅ Je pin staat. Wachten op de anderen…"+tijd
     :(!g.klokGestart&&g.laadTot&&Date.now()<g.laadTot)?"⏳ De foto laadt. De klok start pas als het beeld er is."
     :"👀 Kijk rond in de foto, zet dan je pin op de kaart en druk op Bevestig."+tijd,
     stappenHtml(["1 Kijk rond","2 Zet pin","3 Bevestig","4 Uitslag"],
      g.revealed?3:pin?2:(g.endsAt&&g.startedAt&&Date.now()>g.startedAt+(g.endsAt-g.startedAt)/3?1:0)));
   }else if(g.id==="draw"){
    const tekenaar=playerId===g.drawerId;
    const naam=(d.players||[]).find(p=>p.id===g.drawerId)?.name||"De tekenaar";
    zetBanner(g.revealed?"🎉 Het woord was: "+escapeHtml(g.secretWord||"")
     :tekenaar?"✎ Jij tekent: <strong>"+escapeHtml(g.secretWord||"")+"</strong>. Geen letters tekenen! Pinch om te zoomen."
     :"🔎 "+escapeHtml(naam)+" tekent. Typ wat je denkt dat het is. Foute pogingen van iedereen zie je onder de tekening."+tijd,
     stappenHtml(["1 Tekenen","2 Raden","3 Hints","4 Uitslag"],
      g.revealed?3:tekenaar?0:1));
   }else if(g.id==="mrwhite"){
    const fasen={onthullen:0,hints:1,discussie:2,stemmen:3,raden:3,eliminatie:3,einde:3};
    const beurtNaam=(d.players||[]).find(p=>p.id===g.volgorde?.[g.beurt])?.name;
    const teksten={
     onthullen:g.doetMee===false?"👀 Je kijkt mee. Iedereen ziet een woord, behalve Mr White."
      :"👀 Houd je kaart ingedrukt en onthoud wat erop staat. Laat niemand meekijken!",
     hints:g.volgorde?.[g.beurt]===playerId?"💬 Jij bent aan de beurt: geef één hintwoord."
      :"💬 "+escapeHtml(beurtNaam||"Iemand")+" geeft een hint. Eén woord per persoon.",
     discussie:"🗣️ Praat aan tafel: wie blufft? Druk op klaar als je wilt stemmen.",
     stemmen:g.stemmen?.[playerId]?"🗳️ Je stem staat ✓ — tik een ander om te wijzigen."
      :"🗳️ Stem geheim op wie jij denkt dat Mr White is.",
     raden:"🕵️ Mr White is gevonden! Hij mag nog het woord raden om alleen te winnen.",
     eliminatie:"👋 Die speler ligt eruit. Het spel gaat door met een nieuwe hintronde.",
     einde:"🏆 Partij afgelopen. Burgers 200 punten, Mr White 600 als hij wint."};
    zetBanner((teksten[g.mrFase]||"")+tijd,
     stappenHtml(["1 Kaart","2 Hints","3 Praten","4 Stemmen"],fasen[g.mrFase]??0));
   }
   // ?-knop om uitleg opnieuw te openen.
   const inhoud=$("gameContent");
   if(inhoud&&!$("rjHelp")){
    const h=document.createElement("button");
    h.id="rjHelp";h.className="rj-help secondary";h.type="button";
    h.textContent="?";h.setAttribute("aria-label","Uitleg opnieuw bekijken");
    h.onclick=()=>toonUitleg(g.id);
    inhoud.style.position="relative";inhoud.appendChild(h);
   }
  }catch(e){/* beginnerslaag mag het spel nooit breken */}
 };
}
const RONDE_J_JS="("+rondeJClient.toString()+")();";
// ============================================================
// FEESTHAL ronde K (scriptversie af): dooritereren aan de 3
// aangegeven spellen. Alleen: 🌍 Waar ben ik? · ✎ Teken & Raad
// · 🕵️ Mr White. Geen nieuwe spellen, geen Undercover-modus.
// Iteraties 11+ per spel, zie ITERATIES-3-SPELLEN.md.
// ============================================================

// Teken & Raad: extra Nederlandse tafelwoorden (eigen bank).
const RK_TEKEN_EXTRA=[
 ["bitterbal","Borrel"],["oliebollen","Oudjaar"],["frikandel speciaal","Snacks"],
 ["kroket","Snacks"],["tompouce","Gebak"],["hagelslag","Ontbijt"],
 ["klompen","Nederland"],["tulp","Bloemen"],["kaas","Eten"],
 ["drop","Snoep"],["pepernoten","Sinterklaas"],["kerstbal","Kerst"],
 ["vuurwerk","Oudjaar"],["schaatsen","Winter"],["paraplu","Weer"],
 ["fietsbel","Verkeer"],["bushalte","Straat"],["rotonde","Verkeer"],
 ["kanaal","Dorp"],["brug","Water"],["sluis","Water"],
 ["windmolen","Nederland"],["beagle","Dieren"],["hondenmand","Dieren"],
 ["tractor","Boerderij"],["kruiwagen","Tuin"],["barbecue","Tuin"],
 ["karaoke","Feest"],["dj","Feest"],["discobal","Feest"],
 ["dartbord","Café"],["biljart","Café"],["accordeon","Muziek"],
 ["geheime zender","Klazienaveen"],["turf","Klazienaveen"],
 ["kampvuur","Buiten"],["tent","Vakantie"],["caravan","Vakantie"],
 ["strandbal","Zomer"],["zonnebril","Zomer"],["sneeuwbal","Winter"],
];
for(const [word,category] of RK_TEKEN_EXTRA)
 if(!DRAW_WORDS.some(w=>w.word===word))DRAW_WORDS.push({word,category});

// Mr White: extra woordparen (eigen bank, puur Mr White).
const RK_MR_EXTRA=[
 ["bitterbal","eierbal","Borrel"],["oliebollen","appelflappen","Oudjaar"],
 ["klompen","sneakers","Schoenen"],["fietsbel","toeter","Verkeer"],
 ["kanaal","rivier","Water"],["brug","tunnel","Verkeer"],
 ["karaoke","playbackshow","Feest"],["dartbord","sjoelbak","Café"],
 ["accordeon","harmonica","Muziek"],["kampvuur","vuurkorf","Buiten"],
 ["strandbal","voetbal","Sport"],["zonnebril","pet","Zomer"],
 ["sneeuwbal","sneeuwpop","Winter"],["kerstbal","piek","Kerst"],
 ["drop","lolly","Snoep"],["kaas","worst","Borrel"],
 ["hagelslag","jam","Ontbijt"],["tulp","roos","Bloemen"],
 ["beagle","labrador","Honden"],["tractor","vrachtwagen","Boerderij"],
 ["barbecue","gourmetstel","Eten"],["tent","bungalow","Vakantie"],
 ["schaatsen","skiën","Winter"],["paraplu","regenpak","Weer"],
 ["geheime zender","radio","Klazienaveen"],["turfsteker","veenarbeider","Klazienaveen"],
 ["discobal","stroboscoop","Feest"],["biljart","poolen","Café"],
 ["frikandel","kroket","Snacks"],["tompouce","gebakje","Gebak"],
];
for(const paar of RK_MR_EXTRA)
 if(!MR_WOORDEN.some(p=>p[0]===paar[0]&&p[1]===paar[1]))MR_WOORDEN.push(paar);

// Mr White: alle deelnemers zien de categorie. Dat geeft
// Mr White een anker en maakt het voor beginners eerlijker.
const rkBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rkBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="mrwhite"&&this.mr&&g.participants?.includes(viewerId)
    &&g.mrFase!=="einde")
  g.categorieHint=this.mr.categorie;
 return m;
};

// ---------- Browserkant: /ronde-k.js ----------
function rondeKClient(){
 const st=document.createElement("style");
 st.textContent=`
 .rk-chip{display:inline-block;margin:6px 0;padding:7px 12px;border-radius:999px;
  background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.35);
  font-weight:850;font-size:15px}
 .rk-tip{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.28);font-size:15px;line-height:1.4}`;
 document.head.appendChild(st);

 const GEO_TIPS=[
  "💡 Tip: lees de borden. Welke taal zie je?",
  "💡 Tip: kijk naar auto's en kentekenplaten.",
  "💡 Tip: planten en bomen verraden het klimaat.",
  "💡 Tip: rijdt het verkeer links of rechts?",
  "💡 Tip: zoek een vlag, kerk of bekend gebouw.",
 ];
 let tipNr=0;

 const rkBaseGame=renderGame;
 renderGame=function(g){
  rkBaseGame(g);
  try{
   const inhoud=$("gameContent");if(!inhoud||!g)return;
   // Waar ben ik?: roulerende beginners-tip onder de hint.
   if(g.id==="pano"&&!g.revealed&&!$("rkGeoTip")){
    const d=document.createElement("div");
    d.id="rkGeoTip";d.className="rk-tip";
    d.innerHTML=GEO_TIPS[tipNr%GEO_TIPS.length]
     +' <button type="button" id="rkTipVolgende" class="secondary" '
     +'style="min-height:44px;margin-left:6px">Nieuwe tip</button>';
    inhoud.appendChild(d);
    d.querySelector("#rkTipVolgende").onclick=()=>{
     tipNr++;d.firstChild.textContent=GEO_TIPS[tipNr%GEO_TIPS.length]+" ";
    };
   }
   // Mr White: categorie-chip alleen als server hem meegeeft
   // (alleen burgers krijgen categorieHint).
   if(g.id==="mrwhite"&&g.categorieHint&&!$("rkCategorie")){
    const c=document.createElement("div");
    c.id="rkCategorie";c.className="rk-chip";
    c.textContent="Categorie: "+g.categorieHint+" — hint hierbij, zeg het woord niet!";
    inhoud.prepend(c);
   }
   // Teken & Raad: teller bij de raad-feed voor beginners.
   if(g.id==="draw"&&Array.isArray(g.guessFeed)&&g.guessFeed.length
      &&!$("rkFeedTeller")){
    const feed=$("riFeed");
    if(feed){
     const t=document.createElement("p");
     t.id="rkFeedTeller";t.className="hint";t.style.margin="6px 0 0";
     const goed=g.guessFeed.filter(f=>f.correct).length;
     t.textContent="Raadpogingen: "+g.guessFeed.length
      +(goed?" · "+goed+" goed geraden ✓":" · nog niemand goed, blijf proberen!");
     feed.before(t);
    }
   }
  }catch(e){/* ronde K mag het spel nooit breken */}
 };
}
const RONDE_K_JS="("+rondeKClient.toString()+")();";
// ============================================================
// FEESTHAL ronde L (scriptversie ag): audit-fixes aan de 3
// aangegeven spellen. Mr White-tekst zichtbaar, klok tikt,
// aantal Whites bekend, teken-tools overleven raadpogingen.
// ============================================================
function rondeLClient(){
 const st=document.createElement("style");
 st.textContent=`
 /* Mr White zet instructies in <p> in de game-stage; de
    één-scherm-CSS verbergt die. Uitzondering voor Mr White. */
 html body[data-ingame] #gameContent>.game-stage:has(#riKaart)>p,
 html body[data-ingame] #gameContent>.game-stage:has(.ri-hints)>p,
 html body[data-ingame] #gameContent>.game-stage:has(.ri-stem)>p{
  display:block!important}
 html body[data-ingame] #riKlok{display:block!important;
  font-size:15px;font-weight:850;text-align:center}
 .rl-chip{display:inline-block;margin:6px 4px 6px 0;padding:7px 12px;
  border-radius:999px;background:rgba(255,255,255,.16);
  border:2px solid rgba(255,255,255,.35);font-weight:850;font-size:15px}`;
 document.head.appendChild(st);

 // Klokken echt laten tikken (Mr White + teken), alleen tekst.
 setInterval(()=>{
  try{
   const g=state?.game;if(!g||!g.endsAt||g.revealed)return;
   const rest=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   const tekst="⏰ Nog "+rest+" seconden";
   const a=$("riKlok");if(a)a.textContent=tekst;
   const b=$("drawClock");if(b)b.textContent=tekst;
  }catch(e){}
 },1000);

 // Teken-tools + feedback bewaren over rerenders heen: een
 // raadpoging van iemand anders mag kleur/dikte/feedback van
 // de tekenaar/rader niet resetten.
 let bewaard={kleur:null,dikte:null,status:"",statusTot:0};
 const rlBaseGame=renderGame;
 renderGame=function(g){
  const kleurVoor=$("drawColor")?.value;
  const dikteVoor=$("drawWidth")?.value;
  const statusVoor=$("drawStatus")?.textContent||"";
  if(kleurVoor)bewaard.kleur=kleurVoor;
  if(dikteVoor)bewaard.dikte=dikteVoor;
  if(statusVoor){bewaard.status=statusVoor;bewaard.statusTot=Date.now()+6000}
  rlBaseGame(g);
  try{
   if(g?.id==="draw"){
    const c=$("drawColor"),w=$("drawWidth");
    if(c&&bewaard.kleur)c.value=bewaard.kleur;
    if(w&&bewaard.dikte)w.value=bewaard.dikte;
    document.querySelectorAll("#riPalet [data-kleur]").forEach(b=>
     b.classList.toggle("ri-gekozen",b.dataset.kleur===bewaard.kleur));
    const s=$("drawStatus");
    if(s&&!s.textContent&&bewaard.status&&Date.now()<bewaard.statusTot)
     s.textContent=bewaard.status;
   }
   if(g?.id==="mrwhite"&&g.aantalWhites>1&&!$("rlWhites")){
    const inhoud=$("gameContent");
    if(inhoud){
     const d=document.createElement("div");
     d.id="rlWhites";d.className="rl-chip";
     const levendWhite=g.mrFase==="einde"?""
      :" — er is meer dan één Mr White aan tafel!";
     d.textContent="🕵️🕵️ Let op: er zijn "+g.aantalWhites
      +" Mr Whites in dit spel"+levendWhite;
     inhoud.prepend(d);
    }
   }
   if(g?.id==="mrwhite"&&g.mrFase==="eliminatie"
      &&g.laatsteUit?.rol==="mrwhite"&&g.aantalWhites>1&&!$("rlNogEen")){
    const inhoud=$("gameContent");
    if(inhoud){
     const d=document.createElement("div");
     d.id="rlNogEen";d.className="rl-chip";
     d.textContent="⚠️ Eén Mr White eruit, maar er zit er nog een aan tafel!";
     inhoud.prepend(d);
    }
   }
  }catch(e){/* ronde L mag het spel nooit breken */}
 };
}
const RONDE_L_JS="("+rondeLClient.toString()+")();";
// ============================================================
// FEESTHAL ronde N: automatische feestdag-aanpassingen.
// Traditioneel in Nederland gevierde christelijke feestdagen
// (+ Sinterklaas als Nederlandse traditie, oudjaar bestaat al
// in ronde H). Niet alleen de dag zelf: ook de aanloopdagen
// ernaartoe leven mee (Advent -> Kerst, 27-30 dec -> Oudjaar,
// intocht -> 5 dec, week voor Pasen, dagen voor Hemelvaart/
// Pinksteren). Na de dag schakelt het direct door naar de
// volgende aanloop als die dichtbij is: na Kerst dus geen
// kerst meer, maar aftellen naar Oud en Nieuw (Frank).
// Banner/groet in de lobby, decoratie, chat-vragen,
// punt-eenheid-suggestie volgen de fase (aanloop vs dag).
// Aan/uit in Uiterlijk. Testen: ?feestdag=kerst|pasen|
// pinksteren|hemelvaart|goedvrijdag|driekoningen|advent|
// sinterklaas|oudennieuw (dag zelf), met -aanloop erachter
// voor de aanloop, of ?datum=2026-12-28 voor een echte datum.
// Pasen via computus (Anonymous Gregorian), Pinksteren
// +49/+50, Hemelvaart +39, Goede Vrijdag -2.
// Alleen browserkant, respectvol en niet opdringerig.
// ============================================================

function rondeNClient(){
 const params=new URLSearchParams(location.search);
 const sim=(params.get("feestdag")||"").toLowerCase();
 const aan=()=>localStorage.getItem("feesthal-feestdagen")!=="0";
 const tril=p=>{try{if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
 const praat=t=>{try{if(typeof send==="function")send("chat",{text:t})}catch(e){}};

 // Computus: Paaszondag voor jaar j
 const pasen=j=>{
  const a=j%19,b=Math.floor(j/100),c=j%100,d=Math.floor(b/4),e=b%4,
   f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
   h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
   l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
   maand=Math.floor((h+l-7*m+114)/31),
   dag=((h+l-7*m+114)%31)+1;
  return new Date(j,maand-1,dag);
 };
 const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
 const zelfde=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
 // Advent: vier zondagen voor Kerst; start = zondag 22-28 nov
 const adventStart=j=>{
  const kerst=new Date(j,11,25);
  const terug=kerst.getDay()===0?28:kerst.getDay()+21;
  return plus(kerst,-terug);
 };

 const FEESTEN={
  kerst:{naam:"Kerst",icoon:"🎄",kop:"Fijne kerstdagen aan tafel!",
   aanloopKop:"Op weg naar Kerst",
   aanloopSub:"De lichtjes gaan aan en de boom staat klaar. Aan tafel leven we alvast naar Kerst toe.",
   sub:"Kerst in Klazienaveen: lichtjes aan, Bruno bij de boom, en punten tellen dubbel zo gezellig.",
   decor:["❄️","🎄","⭐","🕯️"],eenheid:"kerstkransjes",
   vragen:["🎄 Kerstvraag: wat is jouw mooiste kerstherinnering?",
    "🎄 Kerstvraag: kerststol met of zonder spijs?",
    "🎄 Kerstvraag: wie aan tafel is het beste in cadeaus uitzoeken?"]},
  advent:{naam:"Kerst",icoon:"🕯️",kop:"Advent: de kaarsjes gaan aan",
   aanloopKop:"Advent: op weg naar Kerst",
   aanloopSub:"Elke zondag een kaarsje erbij. Aan tafel telt de gezelligheid alvast mee.",
   sub:"Op weg naar Kerst. Elke zondag een kaarsje erbij — aan tafel telt de gezelligheid alvast mee.",
   decor:["🕯️","⭐","❄️"],eenheid:"kerstkransjes",
   vragen:["🕯️ Adventsvraag: wanneer gaat bij jou de kerstboom staan?",
    "🕯️ Adventsvraag: mooiste kerstlied ooit?"]},
  sinterklaas:{naam:"Sinterklaas",icoon:"🎁",kop:"Sinterklaas aan tafel!",
   aanloopKop:"Sinterklaas is in het land!",
   aanloopSub:"Schoen zetten, pepernoten proeven en rijmen oefenen: pakjesavond komt eraan.",
   sub:"Pakjesavond: pepernoten in de schaal, rijmen mag, en wie braaf was krijgt punten.",
   decor:["🎁","🍬","⭐"],eenheid:"pepernoten",
   vragen:["🎁 Sinterklaasvraag: mooiste surprise die je ooit kreeg?",
    "🎁 Sinterklaasvraag: pepernoten of kruidnoten — en ja, er is verschil!"]},
  driekoningen:{naam:"Driekoningen",icoon:"👑",kop:"Driekoningen: wie vindt de boon?",
   aanloopKop:"Op weg naar Driekoningen",
   aanloopSub:"Het brood met de boon wordt gebakken. Wie wordt straks koning of koningin van de avond?",
   sub:"6 januari: wie de boon in het brood vindt, is koning of koningin van de avond.",
   decor:["👑","⭐","🐪"],eenheid:"koningskronen",
   vragen:["👑 Driekoningenvraag: wie aan tafel zou de beste koning zijn?"]},
  goedvrijdag:{naam:"Goede Vrijdag",icoon:"🕯️",kop:"Goede Vrijdag",
   aanloopKop:"Op weg naar Goede Vrijdag",
   aanloopSub:"Een rustige aanloop naar Pasen. Vanavond spelen we het kalm en gezellig.",
   sub:"Een rustige dag in de aanloop naar Pasen. Vanavond spelen we het kalm en gezellig.",
   decor:["🕯️"],eenheid:"paaseitjes",
   vragen:["🕯️ Vraag aan tafel: waar ben je deze week dankbaar voor?"]},
  pasen:{naam:"Pasen",icoon:"🐣",kop:"Vrolijk Pasen aan tafel!",
   aanloopKop:"Op weg naar Pasen",
   aanloopSub:"Paaseieren verven, brunch plannen en Bruno snuffelt alvast mee. Pasen komt eraan!",
   sub:"Paaseieren zoeken, brunch aan tafel en Bruno snuffelt mee. Wie vindt de meeste punten?",
   decor:["🐣","🥚","🌷","🐰"],eenheid:"paaseitjes",
   vragen:["🐣 Paasvraag: paaseieren zoeken — wie aan tafel is er het beste in?",
    "🐣 Paasvraag: wat hoort er echt op de paasbrunchtafel?",
    "🐣 Paasvraag: mooiste lenteplek in Klazienaveen?"]},
  hemelvaart:{naam:"Hemelvaartsdag",icoon:"☁️",kop:"Hemelvaartsdag",
   aanloopKop:"Op weg naar Hemelvaartsdag",
   aanloopSub:"Een vrije dag in het voorjaar komt eraan: dauwtrappen of uitslapen, en spelletjes aan tafel.",
   sub:"Vrije dag in het voorjaar — dauwtrappen in de ochtend, spelletjes aan tafel in de avond.",
   decor:["☁️","🌤️","🌷"],eenheid:"paaseitjes",
   vragen:["☁️ Hemelvaartvraag: vroeg op voor dauwtrappen, of uitslapen?"]},
  pinksteren:{naam:"Pinksteren",icoon:"🕊️",kop:"Fijne Pinksterdagen!",
   aanloopKop:"Op weg naar Pinksteren",
   aanloopSub:"Een lang weekend komt eraan. Groen overal en tijd voor een lange spelavond aan tafel.",
   sub:"Pinksteren: lang weekend, groen overal en tijd voor een lange spelavond aan tafel.",
   decor:["🕊️","🌿","☀️"],eenheid:"pinksterbloemen",
   vragen:["🕊️ Pinkstervraag: wat doe jij het liefst met een lang weekend?"]},
  oudennieuw:{naam:"Oudjaar",icoon:"🎆",kop:"Oud en Nieuw aan tafel!",
   aanloopKop:"Aftellen naar Oud en Nieuw!",
   aanloopSub:"Kerst is geweest, nu leven we naar oudjaar toe: oliebollen bakken, finale plannen en proosten op het nieuwe jaar.",
   sub:"Oliebollen in de schaal, finale vóór middernacht. De aftelbanner staat hierboven.",
   decor:["🎆","🥂","✨"],eenheid:"oliebollen",
   vragen:["🎆 Oudjaar-vraag: oliebollen met of zonder krenten?",
    "🎆 Oudjaar-vraag: wat was jouw hoogtepunt van dit jaar?",
    "🎆 Oudjaar-vraag: goede voornemens — en hoe lang houd je ze vol?"]},
 };

 // Fase bepalen: {sleutel,fase:"aanloop"|"dag",dagenTot}
 // dagenTot telt naar de feestdag zelf (0 = vandaag).
 const bepaal=()=>{
  const simAanloop=sim.endsWith("-aanloop");
  const simBasis=simAanloop?sim.slice(0,-8):sim;
  if(simBasis&&FEESTEN[simBasis])
   return {sleutel:simBasis,fase:simAanloop?"aanloop":"dag",
    dagenTot:simAanloop?3:0};
  const datumParam=params.get("datum")||"";
  const dm=datumParam.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const nu=dm?new Date(Number(dm[1]),Number(dm[2])-1,Number(dm[3]),12)
   :new Date();
  const j=nu.getFullYear();
  const dag0=new Date(j,nu.getMonth(),nu.getDate());
  const tot=d=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-dag0)/864e5);
  const inAanloop=(doel,dagen,sleutel)=>{
   const t=tot(doel);
   return t>0&&t<=dagen?{sleutel,fase:"aanloop",dagenTot:t}:null;
  };
  const opDag=(sleutel)=>({sleutel,fase:"dag",dagenTot:0});
  const p=pasen(j);
  const md=(m,d)=>nu.getMonth()===m-1&&nu.getDate()===d;
  // Dagen zelf eerst (vol), daarna pas aanlopen.
  if(md(12,24)||md(12,25)||md(12,26))return opDag("kerst");
  if(md(12,31)||md(1,1))return opDag("oudennieuw");
  if(md(12,5))return opDag("sinterklaas");
  if(md(1,6))return opDag("driekoningen");
  if(zelfde(nu,plus(p,-2)))return opDag("goedvrijdag");
  if(zelfde(nu,p)||zelfde(nu,plus(p,1)))return opDag("pasen");
  if(zelfde(nu,plus(p,39)))return opDag("hemelvaart");
  if(zelfde(nu,plus(p,49))||zelfde(nu,plus(p,50)))return opDag("pinksteren");
  // Aanlopen, in volgorde van dichtstbijzijnde feest.
  // Na Kerst (27-30 dec): direct oud en nieuw, geen kerst meer.
  let r;
  if(r=inAanloop(new Date(j,11,31),4,"oudennieuw"))return r;
  if(r=inAanloop(new Date(j,0,6),2,"driekoningen"))return r;
  if(r=inAanloop(new Date(j+1,0,6),2,"driekoningen"))return r;
  // Sinterklaas: vanaf de intochtperiode, maar maximaal twee
  // weken banner (niet 20+ dagen). Gaat
  // vóór Advent, zodat december eerst Sint viert en daarna
  // pas naar Kerst toeleeft.
  if(r=inAanloop(new Date(j,11,5),7,"sinterklaas"))return r;
  // Advent/Kerst-aanloop: vanaf eerste Adventszondag (maar
  // pas na 5 december) tot kerstavond.
  const adv=adventStart(j);
  if(nu>=adv&&nu<new Date(j,11,24)&&tot(new Date(j,11,25))<=9){
   const t=tot(new Date(j,11,25));
   return {sleutel:"advent",fase:"aanloop",dagenTot:t};
  }
  // Pasen: alleen de laatste dagen ervoor (Goede Vrijdag zelf
  // is hierboven al dag). Geen banner weken van tevoren (Frank).
  if(r=inAanloop(p,2,"pasen"))return r;
  if(r=inAanloop(plus(p,39),2,"hemelvaart"))return r;
  if(r=inAanloop(plus(p,49),2,"pinksteren"))return r;
  return null;
 };
 const st=document.createElement("style");
 st.textContent=`
 #rnFeest{margin:0 0 10px;padding:12px 14px;border-radius:16px;text-align:center;
  color:#fff;background:linear-gradient(135deg,#14532d,#7c2d12 60%,#92400e);
  border:1px solid #fbbf2466;box-shadow:0 10px 28px #0006}
 #rnFeest .rn-kop{font-weight:900;font-size:17px}
 #rnFeest .rn-sub{font-size:13px;opacity:.94;margin-top:2px}
 #rnFeest .rn-eenheid{font-size:12px;opacity:.85;margin-top:5px}
 #rnFeest .rn-knoppen{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:9px}
 #rnFeest .rn-knoppen button{min-height:44px}
 #rnDecor{position:fixed;inset:0;z-index:3;pointer-events:none;overflow:hidden}
 .rn-vlok{position:absolute;top:-40px;font-size:20px;opacity:.75;
  animation:rnVal linear forwards}
 @keyframes rnVal{to{transform:translateY(108vh) rotate(160deg);opacity:.1}}
 body[data-effects="off"] #rnDecor{display:none}
 @media (prefers-reduced-motion:reduce){#rnDecor{display:none}}
 #rnSchakel{margin:10px 0;padding:12px 14px;border-radius:14px;
  border:1px solid var(--line,#444);display:flex;gap:10px;align-items:center;
  justify-content:space-between}
 #rnSchakel button{min-height:44px;white-space:nowrap}`;
 document.head.appendChild(st);

 // Schakelaar in Uiterlijk (altijd zichtbaar, ook buiten feestdagen)
 try{
  const look=$("panel-look");
  const kaart=look?.querySelector(".card")||look;
  if(kaart&&!$("rnSchakel")){
   const rij=document.createElement("div");
   rij.id="rnSchakel";
   const werkBij=()=>{
    rij.innerHTML=`<span>🎄 <b>Feestdagen automatisch</b><br>
      <span class="hint">Kerst, Pasen, Pinksteren en meer: banner,
      decoratie en vragen leven mee met de aanloop en de dag zelf.</span></span>
     <button type="button" id="rnKnop" aria-pressed="${aan()}">
      ${aan()?"Aan ✓":"Uit"}</button>`;
    $("rnKnop").onclick=()=>{
     localStorage.setItem("feesthal-feestdagen",aan()?"0":"1");
     tril(20);werkBij();
     const b=$("rnFeest");if(b)b.style.display=aan()?"":"none";
     const d=$("rnDecor");if(d)d.style.display=aan()?"":"none";
    };
   };
   werkBij();kaart.appendChild(rij);
  }
 }catch(e){}

 if(!aan()&&!sim&&!params.get("datum"))return;
 const stand=bepaal();
 if(!stand)return;
 const sleutel=stand.sleutel;
 const f=FEESTEN[sleutel];
 const aanloop=stand.fase==="aanloop";
 const kopTekst=aanloop?(f.aanloopKop||f.kop):f.kop;
 const subTekst=aanloop?(f.aanloopSub||f.sub):f.sub;
 const aftelTekst=aanloop
  ?"Nog "+stand.dagenTot+(stand.dagenTot===1?" dag":" dagen")
   +" tot "+(f.naam||sleutel)+"."
  :"";
 document.body.dataset.feestdag=sleutel;
 document.body.dataset.feestfase=stand.fase;

 // Banner in de lobby. Op oudjaar zelf blijft de aftelbanner
 // van ronde H leidend; in de aanloop (27-30 dec) toont deze
 // banner juist het aftellen in dagen.
 if(sleutel!=="oudennieuw"||aanloop||sim){
  const banner=document.createElement("section");
  banner.id="rnFeest";
  banner.setAttribute("aria-label","Feestdag: "+kopTekst+(aftelTekst?" "+aftelTekst:""));
  banner.innerHTML=`
   <div class="rn-kop">${f.icoon} ${kopTekst}</div>
   ${aftelTekst?`<div class="rn-kop" style="font-size:15px">⏳ ${aftelTekst}</div>`:""}
   <div class="rn-sub">${subTekst}</div>
   <div class="rn-eenheid">Tip voor de partyleader: zet de punt-eenheid
    ${aanloop?"in de aanloop":"vandaag"} op <b>${f.eenheid}</b> (in Uiterlijk).</div>
   <div class="rn-eenheid">Henk de Hausmeister gooit af en toe een gespreksstarter in de chat.</div>`;
  try{
   const home=$("panel-home");
   if(home)home.prepend(banner);
   else document.querySelector("main")?.prepend(banner);
  }catch(e){}
 }

 // Zachte decoratie (sneeuw/eieren/blaadjes), spaarzaam
 if(document.body.dataset.effects!=="off"){
  const decor=document.createElement("div");
  decor.id="rnDecor";decor.setAttribute("aria-hidden","true");
  document.body.appendChild(decor);
  let gemaakt=0;
  const maak=()=>{
   if(gemaakt>=(aanloop?14:26)||!aan())return;
   gemaakt++;
   const s=document.createElement("span");
   s.className="rn-vlok";
   s.textContent=f.decor[Math.floor(Math.random()*f.decor.length)];
   s.style.left=(Math.random()*96)+"vw";
   s.style.animationDuration=(9+Math.random()*8)+"s";
   decor.appendChild(s);
   setTimeout(()=>s.remove(),18000);
  };
  maak();const iv=setInterval(maak,aanloop?2200:1400);
  setTimeout(()=>clearInterval(iv),42000);
 }
}
const RONDE_N_JS="("+rondeNClient.toString()+")();";
// ============================================================
// FEESTHAL ronde O: audit-open punten (Frank: "Ga door").
//
// Server:
// 1. Mr White-geheim (woord/rollen) en de tekening (strokes)
//    overleven een Durable Object-herstart. Ze stonden alleen
//    in het geheugen (this.mr / this.strokes), terwijl de
//    kamerstand wel bewaard werd: na een herstart was het
//    Mr White-woord weg en het tekenbord leeg. Nu meegeschreven
//    in data.secret (zelfde truc als fix/ronde-d/ronde-e;
//    die sleutel gaat nooit mee in de status naar spelers)
//    en hersteld bij fetch/bericht/alarm. Tekenlijnen worden
//    ook bewaard als er geen commit volgt (stroke/clear/undo).
// 2. Klaar-strip klopt voor Mr White: de generieke teller keek
//    naar g.guesses (leeg bij Mr White), dus hij bleef op
//    "0/N klaar · wacht op: iedereen" staan. Nu per fase:
//    onthullen/discussie = klaar-knop, hints = gegeven hints,
//    stemmen = stemmen binnen, raden = Mr White aan zet.
//
// Browser:
// 3. Foutmeldingen altijd zichtbaar: server-fouten gingen
//    alleen naar elementen die in Mr White/Teken vaak niet
//    bestaan, dus een afgekeurde hint was onzichtbaar. Nu een
//    duidelijke toast (role=alert) boven alles.
// 4. Reactiebalk-knoppen groter: balk 54 -> 62px, emoji
//    groter, ruimer tikdoel; balken-hoogte mee aangepast
//    zodat lobby/spel niets afsnijdt.
// 5. Dubbele instellingen opgeruimd: dode accentkeuze uit de
//    DOM, geluid/trillen op codebalk en in Uiterlijk blijven
//    gesynchroniseerd, dubbele sectiekoppen verborgen.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- Server: geheimen + tekening bewaren ----------
function roRestore(room){
 if(room._roRestored||!room.data)return;
 room._roRestored=true;
 const s=room.data.secret||{};
 if(room.mr===undefined&&s.mr)room.mr=s.mr;
 if((!room.strokes||!room.strokes.length)&&Array.isArray(s.strokes))
  room.strokes=s.strokes;
}
const roBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 if(this.data&&this._roRestored){
  const g=this.data.game;
  this.data.secret={...(this.data.secret||{}),
   mr:g?.id==="mrwhite"?(this.mr||null):null,
   strokes:g?.id==="draw"?(this.strokes||[]):[]};
 }
 await roBaseSave.call(this);
};
const roBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 await this.ready;
 roRestore(this);
 return roBaseFetch.call(this,req);
};
const roBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 roRestore(this);
 return roBaseAlarm.call(this);
};
const roBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 roRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const uitslag=await roBaseHandle.call(this,ws,raw);
 // Tekenlijnen volgen geen commit (alleen broadcast), dus hier
 // alsnog bewaren: anders is de tekening na herstart leeg.
 if(p&&["drawStroke","drawClear","drawUndo","drawFill"].includes(p.type)
  &&this.data?.game?.id==="draw"){
  try{await this.save()}catch(e){}
 }
 return uitslag;
};

// ---------- Server: klaar-strip per Mr White-fase ----------
const roBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=roBaseState.call(this,viewerId);
 const echt=this.data?.game,g=m.game;
 if(echt?.id==="mrwhite"&&g){
  const naam=id=>this.data.players[id]?.name;
  const verbonden=id=>!!this.data.players[id]?.connected;
  const levend=(echt.participants||[]).filter(id=>echt.levend?.[id]);
  let pool=[],klaar=[];
  if(echt.mrFase==="onthullen"){
   pool=(echt.participants||[]).filter(verbonden);
   klaar=pool.filter(id=>echt.klaar?.[id]);
  }else if(echt.mrFase==="hints"){
   pool=levend.filter(verbonden);
   const gegeven=new Set((echt.hints||[])
    .filter(h=>h.hintRonde===echt.hintRonde).map(h=>h.id));
   klaar=pool.filter(id=>gegeven.has(id));
  }else if(echt.mrFase==="discussie"){
   pool=levend.filter(verbonden);
   klaar=pool.filter(id=>echt.klaar?.[id]);
  }else if(echt.mrFase==="stemmen"){
   pool=levend.filter(verbonden)
    .filter(id=>!(echt.herstemming&&echt.gelijkspel?.includes(id)));
   klaar=pool.filter(id=>echt.stemmen?.[id]);
  }else if(echt.mrFase==="raden"){
   pool=echt.laatsteUit?.id?[echt.laatsteUit.id]:[];
   klaar=echt.poging?pool:[];
  }
  if(pool.length){
   g.doneCount=klaar.length;
   g.doneTotal=pool.length;
   g.wachtOp=pool.filter(id=>!klaar.includes(id)).map(naam).filter(Boolean);
  }else{
   // Eliminatie/einde: geen klaar-strip (niets te wachten).
   delete g.doneCount;delete g.doneTotal;g.wachtOp=[];
  }
 }
 return m;
};

// ---------- Browserkant: /ronde-o.js ----------
function rondeOClient(){
 const st=document.createElement("style");
 st.textContent=`
 /* Foutmelding altijd zichtbaar, boven balken en spel */
 #roFout{position:fixed;left:50%;transform:translate(-50%,-16px);
  top:calc(var(--app-top,0px) + 10px);z-index:120;max-width:min(92vw,520px);
  padding:13px 16px;border-radius:15px;background:#7f1d1dee;color:#fff;
  border:1px solid #fca5a5;font-weight:800;font-size:15px;text-align:center;
  box-shadow:0 14px 36px #000a;opacity:0;pointer-events:none;
  transition:opacity .2s,transform .2s}
 #roFout.ro-aan{opacity:1;transform:translate(-50%,0)}
 /* Reactiebalk groter: ruimer tikdoel, grotere emoji.
    Hoogtes: tabbalk 58 + 6, reactiebalk 62 + 6 = 132. */
 html body{--lq-balken-hoogte:132px!important}
 html body[data-inroom] #reactBar{height:62px!important;padding:4px!important;
  gap:7px!important;
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 132px)!important}
 html body[data-inroom] #reactBar button{font-size:25px!important;
  min-width:44px!important;border-radius:14px!important}
 html body[data-ingame] #reactBar{
  top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 68px)!important}
 html body[data-ingame] #lobby{padding-bottom:74px!important}
 @media (prefers-reduced-motion:reduce){#roFout{transition:none}}`;
 document.head.appendChild(st);

 // ---------- Foutmeldingen zichtbaar ----------
 const fout=document.createElement("div");
 fout.id="roFout";
 fout.setAttribute("role","alert");
 fout.setAttribute("aria-live","assertive");
 document.body.appendChild(fout);
 let foutTimer=null,laatsteFout="",laatsteFoutAt=0;
 const toonFout=tekst=>{
  const t=String(tekst||"").trim();
  if(!t)return;
  const nu=Date.now();
  if(t===laatsteFout&&nu-laatsteFoutAt<2500)return;
  laatsteFout=t;laatsteFoutAt=nu;
  fout.textContent="⚠️ "+t;
  fout.classList.add("ro-aan");
  try{
   if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)
    navigator.vibrate([40,40,40]);
  }catch(e){}
  clearTimeout(foutTimer);
  foutTimer=setTimeout(()=>fout.classList.remove("ro-aan"),4500);
 };
 try{
  const roBasisConnect=connect;
  connect=function(){
   roBasisConnect();
   try{
    socket?.addEventListener?.("message",e=>{
     let d;try{d=JSON.parse(e.data)}catch{return}
     if(d.type==="error")toonFout(d.message);
     else if(d.type==="ack"&&d.status==="rejected")toonFout(d.message);
    });
   }catch(e){}
  };
 }catch(e){}

 // ---------- Dubbele instellingen opruimen ----------
 try{
  // Dode accentkeuze (alleen knopkleur, verborgen door liquid)
  // helemaal uit de DOM: thema kleurt de hele app om.
  const accenten=$("uxAccenten");
  if(accenten){
   const noot=accenten.previousElementSibling;
   accenten.remove();
   if(noot&&/Accentkleur/.test(noot.textContent||""))noot.remove();
  }
  // Dubbele sectiekoppen in Uiterlijk/Leader: eerste blijft.
  for(const paneel of ["panel-look","panel-admin"]){
   const gezien=new Set();
   document.querySelectorAll("#"+paneel+" .setting-section").forEach(sec=>{
    const kop=(sec.querySelector("h3")?.textContent||"").trim().toLowerCase();
    if(!kop)return;
    if(gezien.has(kop))sec.style.display="none";
    else gezien.add(kop);
   });
  }
  // Geluid: codebalk-knop en Uiterlijk-chip gesynchroniseerd.
  const syncGeluid=()=>{
   const muted=localStorage.getItem("feesthal-mute")==="1";
   const cb=$("cbSnd");if(cb)cb.textContent=muted?"🔇":"🔊";
   const chip=$("uxGeluid");
   if(chip){
    chip.textContent=muted?"🔇 Geluid uit":"🔊 Geluid aan";
    chip.classList.toggle("gekozen",!muted);
   }
  };
  $("cbSnd")?.addEventListener("click",()=>setTimeout(syncGeluid,0));
  $("uxGeluid")?.addEventListener("click",()=>setTimeout(syncGeluid,0));
  syncGeluid();
  // Trillen ook in Uiterlijk, gesynchroniseerd met codebalk.
  const geluidSectie=$("uxGeluid")?.closest(".setting-section");
  const chips=geluidSectie?.querySelector(".ux-chips");
  if(chips&&!$("roTril")){
   const b=document.createElement("button");
   b.type="button";b.className="ux-chip";b.id="roTril";
   const zet=()=>{
    const aan=localStorage.getItem("feesthal-tril")!=="0";
    b.textContent=aan?"📳 Trillen aan":"📴 Trillen uit";
    b.classList.toggle("gekozen",aan);
    b.setAttribute("aria-pressed",String(aan));
    const vb=$("vbTril");if(vb)vb.textContent=aan?"📳":"📴";
   };
   b.onclick=()=>{
    const aan=localStorage.getItem("feesthal-tril")!=="0";
    localStorage.setItem("feesthal-tril",aan?"0":"1");
    zet();
    try{if(!aan&&navigator.vibrate)navigator.vibrate(30)}catch(e){}
   };
   chips.appendChild(b);zet();
   $("vbTril")?.addEventListener("click",()=>setTimeout(zet,0));
  }
 }catch(e){}
}
const RONDE_O_JS="("+rondeOClient.toString()+")();";
// ============================================================
// FEESTHAL ronde P (scriptversie ak): dooritereren aan de 3
// aangegeven spellen. Alleen: Waar ben ik? · Teken & Raad ·
// Mr White. Geen nieuwe spellen, geen Undercover-modus.
// ============================================================

// Teken & Raad: nog meer Nederlandse tafelwoorden.
const RP_TEKEN_EXTRA=[
 ["appelflap","Oudjaar"],["champagne","Feest"],["sterretje","Oudjaar"],
 ["sneeuwpop","Winter"],["ijsbaan","Winter"],["erwtensoep","Winter"],
 ["stamppot","Eten"],["gehaktbal","Eten"],["pannenkoek","Eten"],
 ["stroopwafel","Gebak"],["speculaas","Sinterklaas"],["chocoladeletter","Sinterklaas"],
 ["paasei","Pasen"],["kerstboom","Kerst"],["sneeuwvlok","Winter"],
 ["regenboog","Weer"],["vuurtoren","Water"],["molensteen","Nederland"],
 ["hondenhok","Dieren"],["kattenluik","Dieren"],["vogelhuisje","Tuin"],
 ["gieter","Tuin"],["sneeuwschep","Winter"],["ijskrabber","Winter"],
];
for(const [word,category] of RP_TEKEN_EXTRA)
 if(!DRAW_WORDS.some(w=>w.word===word))DRAW_WORDS.push({word,category});

// Mr White: extra woordparen, dicht bij elkaar maar te onderscheiden.
const RP_MR_EXTRA=[
 ["appelflap","oliebol","Oudjaar"],["champagne","bier","Feest"],
 ["sneeuwpop","sneeuwbal","Winter"],["erwtensoep","tomatensoep","Eten"],
 ["stamppot","hutspot","Eten"],["pannenkoek","poffertjes","Eten"],
 ["stroopwafel","speculaas","Gebak"],["paasei","chocoladeletter","Feestdagen"],
 ["kerstboom","kerstkrans","Kerst"],["regenboog","onweer","Weer"],
 ["vuurtoren","kerktoren","Gebouwen"],["hondenhok","hondenmand","Dieren"],
 ["vogelhuisje","nestkastje","Tuin"],["gieter","tuinslang","Tuin"],
 ["sneeuwschep","bezem","Winter"],["ijskrabber","ruitenwisser","Auto"],
 ["sterretje","vuurpijl","Oudjaar"],["ijsbaan","schaatsbaan","Winter"],
 ["gehaktbal","hamburger","Eten"],["kattenluik","hondenluik","Dieren"],
];
for(const paar of RP_MR_EXTRA)
 if(!MR_WOORDEN.some(p=>p[0]===paar[0]&&p[1]===paar[1]))MR_WOORDEN.push(paar);

// ---------- Browserkant: /ronde-p.js ----------
function rondePClient(){
 const st=document.createElement("style");
 st.textContent=`
 .rp-hulp{margin:8px 0;padding:10px 12px;border-radius:14px;
  background:rgba(0,0,0,.30);border:2px dashed rgba(255,255,255,.45);
  font-size:15px;font-weight:800;line-height:1.4;text-align:center}`;
 document.head.appendChild(st);
 const rpBaseGame=renderGame;
 renderGame=function(g){
  rpBaseGame(g);
  try{
   const inhoud=$("gameContent");if(!inhoud||!g)return;
   // Waar ben ik?: beginners zien waarom bevestigen nog uit staat.
   if(g.id==="pano"&&!g.revealed&&!$("rpPinHulp")){
    const knop=$("panoSubmit");
    if(knop&&knop.disabled){
     const d=document.createElement("div");
     d.id="rpPinHulp";d.className="rp-hulp";
     d.textContent="📍 Zet eerst je pin op de kaart. Tik op de kaart, die wordt dan groot.";
     knop.before(d);
    }
   }
   // Teken & Raad: herinnering dat ieders poging zichtbaar is.
   if(g.id==="draw"&&!g.revealed&&!$("rpRaadHulp")){
    const feed=$("riFeed");
    if(feed){
     const d=document.createElement("p");
     d.id="rpRaadHulp";d.className="hint";d.style.margin="6px 0 0";
     d.textContent="👀 Iedereen ziet elkaars raadpogingen hieronder.";
     feed.before(d);
    }
   }
   // Mr White: één zinnetje dat de hintregel scherp houdt.
   if(g.id==="mrwhite"&&g.mrFase==="hints"&&!$("rpHintHulp")){
    const d=document.createElement("div");
    d.id="rpHintHulp";d.className="rp-hulp";
    d.textContent="🤫 Eén hintwoord per beurt. Niet te duidelijk, anders snapt Mr White het!";
    inhoud.prepend(d);
   }
  }catch(e){/* ronde P mag het spel nooit breken */}
 };
}
const RONDE_P_JS="("+rondePClient.toString()+")();";
// ============================================================
// FEESTHAL ronde Q (scriptversie al): layoutbugs uit Franks
// screenshot ("Hier gaat iets fout").
//
// 1. Deel/QR-overlay schoof rechts half buiten beeld. Alle
//    overlays (QR, chat, uitleg, instellingen-sheets, album,
//    pauze, start-bevestiging) worden nu begrensd op de echt
//    gemeten zichtbare breedte/links/hoogte/top van
//    visualViewport (Opera), gecentreerd, met sluitknop altijd
//    bereikbaar en inhoud die nooit breder wordt dan het scherm.
// 2. Lobby-codekaart was een enorm leeg vlak: compact gemaakt,
//    code/Deel/Verlaten in één rij, geen flex-groei.
// 3. Reactiebalk overlapte de feestdagbanner: lobby krijgt
//    gegarandeerde onder-padding boven de vaste balken en de
//    banner scroll-marge, zodat tekst nooit onder de balk valt.
// 4. Feestdag-decoratie zweefde rommelig los: kleiner, zachter,
//    alleen langs de randen, onder overlays en balken.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeQClient(){
 // Gemeten zichtbare maat, ook breedte en linker offset.
 const meet=()=>{
  try{
   const vv=window.visualViewport;
   const breedte=vv?vv.width:window.innerWidth;
   const links=vv?vv.offsetLeft:0;
   const hoogte=vv?vv.height:window.innerHeight;
   const top=vv?vv.offsetTop:0;
   const wortel=document.documentElement.style;
   if(breedte>0)wortel.setProperty("--app-breedte",Math.round(breedte)+"px");
   wortel.setProperty("--app-links",Math.round(links||0)+"px");
   if(hoogte>0)wortel.setProperty("--app-hoogte",Math.round(hoogte)+"px");
   wortel.setProperty("--app-top",Math.round(top||0)+"px");
  }catch(e){}
 };
 meet();
 try{
  window.visualViewport?.addEventListener?.("resize",meet);
  window.visualViewport?.addEventListener?.("scroll",meet);
  window.addEventListener?.("resize",meet);
  window.addEventListener?.("orientationchange",()=>setTimeout(meet,60));
  document.addEventListener?.("fullscreenchange",()=>setTimeout(meet,60));
 }catch(e){}

 const st=document.createElement("style");
 st.id="rqLayoutStijl";
 st.textContent=`
 /* ---------- Alle overlays binnen het gemeten scherm ---------- */
 html body .es-overlay,html body .rb-overlay,html body #rcAlbum,
 html body #rbPauze,html body #lqStartOverlay,html body .rj-overlay{
  position:fixed!important;
  left:var(--app-links,0px)!important;right:auto!important;
  top:var(--app-top,0px)!important;
  width:var(--app-breedte,100vw)!important;max-width:100vw!important;
  height:var(--app-hoogte,100svh)!important;max-height:var(--app-hoogte,100svh)!important;
  box-sizing:border-box!important;overflow:hidden!important;
  margin:0!important;transform:none!important}
 html body .es-overlay{padding:calc(10px + env(safe-area-inset-top,0px)) 12px
  calc(10px + env(safe-area-inset-bottom,0px))!important}
 html body .es-overlay-kop{width:100%;max-width:620px;margin:0 auto;
  box-sizing:border-box;min-width:0}
 html body .es-overlay-kop h2{min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 html body .es-overlay-kop button{flex:none}
 html body .es-overlay>*{min-width:0;max-width:100%}
 html body .rb-kaart,html body .rj-kaart,html body #lqStartKaart{
  width:min(560px,calc(var(--app-breedte,100vw) - 24px))!important;
  max-width:calc(var(--app-breedte,100vw) - 24px)!important;
  max-height:calc(var(--app-hoogte,100svh) - 24px)!important;
  margin:auto!important;box-sizing:border-box!important;overflow-y:auto}
 /* QR/deel: inhoud gecentreerd en nooit breder dan het scherm */
 html body #esInvite{align-items:center}
 html body #esInvite .vb-invite{
  width:min(560px,calc(var(--app-breedte,100vw) - 24px))!important;
  max-width:calc(var(--app-breedte,100vw) - 24px)!important;
  margin:0 auto!important;box-sizing:border-box!important;
  overflow-y:auto!important;overflow-x:hidden!important;
  justify-content:flex-start!important;padding:14px!important}
 html body #esInvite .vb-invite canvas{
  width:min(240px,68vw,36vh)!important;height:auto!important;
  max-width:100%!important;flex:none}
 html body #esInvite .vb-link{max-width:100%;overflow-wrap:anywhere;
  word-break:break-word;text-align:center}
 html body #esInvite .vb-row{display:grid!important;
  grid-template-columns:1fr;width:100%;max-width:100%;gap:8px}
 @media (min-width:480px){
  html body #esInvite .vb-row{grid-template-columns:1fr 1fr 1fr}}
 html body #esInvite .vb-row button{min-width:0!important;width:100%;
  white-space:normal;overflow-wrap:anywhere}
 /* Chat-overlay: kaart en invoer binnen beeld */
 html body #esChat .card{width:min(620px,calc(var(--app-breedte,100vw) - 24px));
  margin:0 auto;box-sizing:border-box;min-width:0}
 html body #chatform{min-width:0}
 html body #chatform input{min-width:0}
 /* ---------- Lobby-codekaart compact ---------- */
 html body #lqLobbyKop,html body #lobby>.card.hero{
  flex:none!important;height:auto!important;min-height:0!important;
  max-height:none!important;padding:7px 10px!important;margin:0!important;
  justify-content:flex-start!important;overflow:hidden!important}
 html body #roomInvite{display:grid!important;
  grid-template-columns:auto minmax(0,1fr) auto;align-items:center;
  gap:8px;width:100%;min-width:0}
 html body #roomInvite .roomcode{font-size:24px!important;
  letter-spacing:4px!important;white-space:nowrap}
 html body #roomInvite #esDeelKnop{justify-self:start;white-space:nowrap}
 html body #roomInvite #leave{justify-self:end;white-space:nowrap;
  margin-left:0!important}
 html body #lqLobbyKop .status{margin:2px 0 0!important}
 /* QR-inhoud hoort nooit in de codekaart te blijven staan */
 html body #roomInvite #vbInvite{display:none!important}
 /* ---------- Lobby: niets onder de vaste balken ---------- */
 html body[data-inroom]:not([data-ingame]) #lobby{
  padding-bottom:calc(var(--lq-balken-hoogte,132px) + 28px)!important;
  scroll-padding-bottom:calc(var(--lq-balken-hoogte,132px) + 28px)!important}
 html body #rnFeest,html body #rhOudjaar{
  scroll-margin-bottom:calc(var(--lq-balken-hoogte,132px) + 20px);
  margin-bottom:12px!important;max-width:100%;box-sizing:border-box}
 /* Vaste balken ook op gemeten breedte, gecentreerd */
 html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
  left:calc(var(--app-links,0px) + 10px)!important;right:auto!important;
  width:calc(var(--app-breedte,100vw) - 20px)!important;
  max-width:620px!important;margin:0 auto!important;box-sizing:border-box}
 @media (min-width:660px){
  html body[data-inroom] .tabs,html body[data-inroom] #reactBar{
   left:calc(var(--app-links,0px) + (var(--app-breedte,100vw) - 620px)/2)!important}}
 /* ---------- Feestdag-decoratie: zacht en langs de randen ---------- */
 html body #rnDecor{left:var(--app-links,0px)!important;
  top:var(--app-top,0px)!important;
  width:var(--app-breedte,100vw)!important;
  height:var(--app-hoogte,100svh)!important;z-index:2!important}
 html body .rn-vlok{font-size:14px!important;opacity:.38!important;
  filter:saturate(.85)}
 html body .rn-vlok:nth-child(odd){left:2%!important}
 html body .rn-vlok:nth-child(even){left:93%!important}
 html body .rn-vlok:nth-child(3n){left:6%!important}
 html body .rn-vlok:nth-child(4n){left:89%!important}
 /* Geo-pin-hulp als volle regel, niet in de knoppenrij gepropt */
 html body #rpPinHulp{flex:1 1 100%;order:-1}
 html body #panoActions{flex-wrap:wrap}`;
 document.head.appendChild(st);

 // QR-inhoud altijd naar de overlay verplaatsen, ook als hij
 // pas na het openen wordt aangemaakt.
 const verplaatsQr=()=>{
  try{
   const inv=document.getElementById("vbInvite");
   const overlay=document.getElementById("esInvite");
   if(inv&&overlay&&inv.parentElement!==overlay)overlay.appendChild(inv);
  }catch(e){}
 };
 verplaatsQr();
 try{
  const waarnemer=new MutationObserver(()=>verplaatsQr());
  waarnemer.observe(document.body,{childList:true,subtree:true});
 }catch(e){}
 document.addEventListener("click",e=>{
  const knop=e.target?.closest?.("#esDeelKnop,#lqTafelDeel");
  if(knop){meet();verplaatsQr()}
 },true);

 // Overlays sluiten met Escape en tik op de achtergrond.
 document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  document.querySelectorAll(".es-overlay.es-open,.rb-overlay.rb-open")
   .forEach(o=>o.classList.remove("es-open","rb-open"));
  document.querySelector(".rj-overlay")?.remove();
 });
 document.addEventListener("click",e=>{
  if(e.target?.classList?.contains("es-overlay"))
   e.target.classList.remove("es-open");
 });
}
const RONDE_Q_JS="("+rondeQClient.toString()+")();";
// ============================================================
// FEESTHAL ronde R (scriptversie am): audit-P0's aan Franks
// 3 spellen. Mr White-geheim lekt niet meer via hintvalidatie,
// herstemming loopt niet vast, stemtelling blijft geheim,
// typen behoudt focus, teken-hints verschijnen vanzelf en
// lettervakjes passen op het scherm, woordkeuze-balk verdwijnt
// op tijd, invoer zonder autocorrect, geo-score uitgelegd.
// ============================================================

// ---------- Server ----------
const rrBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 // Mr White-hint: geen geheime-woord-controle meer. Die gaf
 // Mr White een orakel om het woord af te tasten (geblokkeerd =
 // raak, beurt bleef staan). Nu telt elke één-woord-hint, zoals
 // aan tafel: wie het woord zelf zegt, verraadt zichzelf zichtbaar.
 if(p?.type==="mrHint"&&me&&g?.id==="mrwhite"&&g.mrFase==="hints"){
  if(this.data?.game?.pausedAt){fail("Het spel is gepauzeerd door de partyleader.");return}
  if(id!==g.volgorde[g.beurt])return;
  const hint=String(p.tekst||"").trim().slice(0,24);
  if(!hint||/\s/.test(hint)){fail("Geef precies één hintwoord, zonder spaties.");return}
  if(g.hints.some(h=>mrNormaliseer(h.tekst)===mrNormaliseer(hint))){
   fail("Die hint is al gegeven. Verzin een nieuwe.");return;
  }
  g.hints.push({id,tekst:hint,hintRonde:g.hintRonde});
  this.mrVolgendeBeurt(g);
  return this.commit();
 }
 return rrBaseHandle.call(this,ws,raw);
};

// Herstemming: als alle levenden kandidaat zijn, kan niemand
// stemmen. Dan direct niemand eruit + nieuwe hintronde, in
// plaats van 45 seconden vastlopen.
const rrBaseTally=FeesthalRoom.prototype.mrTally;
FeesthalRoom.prototype.mrTally=function(g){
 const telling={};
 for(const [stemmer,doel] of Object.entries(g.stemmen||{})){
  if(!g.levend[stemmer]||!g.levend[doel])continue;
  telling[doel]=(telling[doel]||0)+1;
 }
 const max=Math.max(0,...Object.values(telling));
 const top=Object.keys(telling).filter(x=>telling[x]===max&&max>0);
 const levend=this.mrLevenden(g);
 if(top.length>1&&top.length>=levend.length){
  g.herstemming=false;g.gelijkspel=null;g.laatsteUit=null;
  g.stemRondesZonderUit=(g.stemRondesZonderUit||0)+1;
  if(g.stemRondesZonderUit>=3){this.mrEindePartij(g,"gelijkspel");return}
  g.hintRonde++;this.mrNaarHints(g);return;
 }
 return rrBaseTally.call(this,g);
};

// Stemtelling nooit in de payload; korte tekenwoorden niet
// weggeven via letterhints.
const rrBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rrBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="mrwhite")delete g.laatsteTelling;
 if(g?.id==="draw"&&g.letterHint&&!g.revealed){
  const n=g.aantalLetters||0;
  if(n<=3)g.letterHint=g.letterHint.replace(/[^\s_]/g,"_");
  else if(n<=5){
   const delen=g.letterHint.split(" ");
   let gezien=0;
   g.letterHint=delen.map(d=>{
    if(d==="_"||d==="")return d;
    gezien++;return gezien===1?d:"_";
   }).join(" ");
  }
 }
 return m;
};

// Teken-hints vanzelf: alarm ook op 50% en 75% van de ronde,
// zodat de eerste/laatste letter verschijnt zonder dat iemand
// eerst een poging hoeft te doen.
const rrHintMoment=g=>{
 if(!g||g.id!=="draw"||g.revealed||!g.endsAt||!g.startedAt)return null;
 const duur=g.endsAt-g.startedAt,nu=Date.now();
 for(const deel of [0.5,0.75]){
  const moment=g.startedAt+duur*deel;
  if(nu<moment)return moment;
 }
 return null;
};
const rrBaseSyncAlarm=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const g=this.data?.game;
 const moment=rrHintMoment(g);
 if(moment&&g.phase==="playing"){
  await this.ctx.storage.setAlarm(Math.min(moment,g.endsAt));
  return;
 }
 return rrBaseSyncAlarm.call(this);
};
const rrBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(g?.id==="draw"&&!g.revealed&&g.endsAt&&g.startedAt
  &&Date.now()<g.endsAt
  &&Date.now()>=g.startedAt+(g.endsAt-g.startedAt)*0.5){
  // Hintmoment: alleen opnieuw broadcasten, ronde loopt door.
  return this.commit();
 }
 return rrBaseAlarm.call(this);
};

// ---------- Browserkant: /ronde-r.js ----------
function rondeRClient(){
 const st=document.createElement("style");
 st.textContent=`
 html body .ri-letters{font-size:clamp(14px,6vw,24px)!important;
  letter-spacing:.12em!important;max-width:100%;overflow-wrap:anywhere;
  line-height:1.3}
 html body #riKeuzeBalk button.rr-actief{outline:3px solid #fff;
  outline-offset:1px;font-weight:900}
 .rr-uitleg{margin:8px 0;padding:9px 12px;border-radius:13px;
  background:rgba(0,0,0,.30);border:1px dashed rgba(255,255,255,.4);
  font-size:14px;font-weight:750;text-align:center}`;
 document.head.appendChild(st);

 const rrBaseGame=renderGame;
 renderGame=function(g){
  // Focus + getypte tekst behouden, ook bij Mr White (die de
  // oude focus-wrapper omzeilde) en Teken & Raad.
  const actief=document.activeElement;
  const id=actief?.id,waarde=actief?.value,sel=actief?.selectionStart;
  rrBaseGame(g);
  try{
   if(id&&["riHintInput","riRaadInput","drawGuessInput"].includes(id)){
    const nieuw=$(id);
    if(nieuw&&nieuw!==actief){
     if(waarde!=null&&!nieuw.value)nieuw.value=waarde;
     nieuw.focus?.({preventScroll:true});
     try{nieuw.setSelectionRange(sel,sel)}catch(e){}
    }
   }
   // Invoer zonder autocorrect: raadwoorden blijven heel.
   document.querySelectorAll("#drawGuessInput,#riHintInput,#riRaadInput")
    .forEach(inp=>{
     inp.setAttribute("autocomplete","off");
     inp.setAttribute("autocorrect","off");
     inp.setAttribute("autocapitalize","off");
     inp.setAttribute("spellcheck","false");
     inp.setAttribute("enterkeyhint","send");
    });
   // Na goed raden: formulier weg, duidelijke wachtekst.
   if(g?.id==="draw"&&g.guesses?.[playerId]&&!g.revealed){
    const form=$("drawGuessInput")?.closest("form")
     ||$("drawGuessInput")?.parentElement;
    if(form&&!$("rrGoed")){
     const d=document.createElement("div");
     d.id="rrGoed";d.className="rr-uitleg";
     d.textContent="✓ Goed geraden! Wachten op de rest…";
     form.replaceWith(d);
    }
   }
   // Woordkeuze-balk: actief woord markeren, verbergen zodra
   // er getekend wordt of de wisseltijd voorbij is.
   const balk=$("riKeuzeBalk");
   if(balk&&g?.id==="draw"){
    balk.querySelectorAll("[data-wissel]").forEach(b=>
     b.classList.toggle("rr-actief",b.dataset.wissel===g.secretWord));
    const canvas=$("drawCanvas");
    canvas?.addEventListener?.("pointerdown",
     ()=>balk.remove(),{once:true});
    if(g.keuzeTot&&Date.now()>g.keuzeTot)balk.remove();
   }
   // Geo-score uitleggen: 5000-schaal telt als /5 in de stand.
   if(g?.id==="pano"&&g.revealed&&!$("rrGeoScore")){
    const inhoud=$("gameContent");
    if(inhoud){
     const d=document.createElement("div");
     d.id="rrGeoScore";d.className="rr-uitleg";
     d.textContent="🎯 Geo-punten tellen als vijfde in de avondstand: 5000 geo-punten = 1000 punten erbij.";
     inhoud.appendChild(d);
    }
   }
  }catch(e){/* ronde R mag het spel nooit breken */}
 };
}
const RONDE_R_JS="("+rondeRClient.toString()+")();";
// ============================================================
// FEESTHAL ronde S (scriptversie an): instellingen herontwerp.
// Frank: "informatie overload... emoji zijn leuk, maar hoeft
// niet bij instellingen... chaotisch" + "Wees creatief ermee."
//
// Instellingen worden een rustig menu: één onderwerp tegelijk.
// - Jij: kleedkamer met spiegel (zo zien anderen jou)
// - Thema: verfpalet met live mini-lobby als preview
// - Geluid: mengpaneel (mix verhuist hierheen, was altijd
//   zichtbaar onder elk segment = overload)
// - Feestdagen: kalender met de feestdagen + schakelaar
// - Kamer: host-instellingen apart en duidelijk
// Geen emoji-reactiebalk bij instellingen (alleen lobby/spel),
// geen emoji in instellingen-koppen, niets onder de tabbalk:
// scrollruimte houdt alleen rekening met de tabbalk.
// Leader-instellingen krijgen hetzelfde rustige menu.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeSClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>[...r.querySelectorAll(s)];

 const st=document.createElement("style");
 st.id="rsInstellingenStijl";
 st.textContent=`
 /* Geen reactiebalk bij instellingen */
 html body.rs-instellingen #reactBar{display:none!important}
 html body.rs-instellingen #lobby{
  padding-bottom:calc(70px + 16px)!important;
  scroll-padding-bottom:calc(70px + 16px)!important}
 /* Rustig menu: grote rijen, witruimte, één onderwerp */
 .rs-menu{display:flex;flex-direction:column;gap:10px;margin-top:6px}
 .rs-menu button{display:flex;align-items:center;gap:12px;text-align:left;
  min-height:64px;padding:14px 16px;border-radius:18px;width:100%}
 .rs-menu .rs-titel{font-size:17px;font-weight:850;display:block}
 .rs-menu .rs-sub{font-size:13px;opacity:.75;display:block;margin-top:2px;font-weight:600}
 .rs-menu .rs-pijl{margin-left:auto;font-size:20px;opacity:.6}
 .rs-terug{display:flex;align-items:center;gap:10px;margin:2px 0 12px}
 .rs-terug button{min-height:48px;padding:8px 16px;border-radius:14px}
 .rs-terug .rs-kop{font-size:19px;font-weight:900}
 .rs-uitleg{font-size:14px;opacity:.8;margin:0 2px 12px;line-height:1.45}
 /* Kleedkamer-spiegel */
 .rs-spiegel{display:flex;align-items:center;gap:16px;padding:16px;
  border-radius:20px;margin-bottom:14px;
  background:linear-gradient(150deg,var(--lq-gloed-a,rgba(255,255,255,.14)),
   var(--lq-kaart,rgba(255,255,255,.06)) 60%,var(--lq-gloed-b,rgba(255,255,255,.1)));
  border:1px solid rgba(255,255,255,.35)}
 .rs-spiegel .portrait{width:76px;height:76px;flex:none}
 .rs-spiegel .rs-naam{font-size:22px;font-weight:900;overflow-wrap:anywhere}
 .rs-spiegel .rs-sub{font-size:13px;opacity:.8;margin-top:3px}
 /* Verfpalet: live mini-lobby */
 .rs-preview{border-radius:20px;padding:14px;margin-bottom:14px;
  background:linear-gradient(150deg,var(--lq-gloed-a,rgba(255,255,255,.14)),
   var(--lq-kaart,rgba(255,255,255,.06)) 60%,var(--lq-gloed-b,rgba(255,255,255,.1)));
  border:1px solid rgba(255,255,255,.35)}
 .rs-preview .rs-tafel{border-radius:50%;width:150px;height:96px;margin:6px auto;
  display:grid;place-items:center;font-weight:900;letter-spacing:3px;
  background:linear-gradient(150deg,var(--lq-a,#f59e0b),var(--lq-b,#ea580c));
  color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.35)}
 .rs-preview .rs-knoppen{display:flex;gap:8px}
 .rs-preview .rs-knoppen span{flex:1;text-align:center;padding:11px 4px;
  border-radius:14px;font-weight:850;font-size:14px;
  background:linear-gradient(150deg,var(--lq-a,#f59e0b),var(--lq-b,#ea580c));color:#fff}
 .rs-preview .rs-knoppen span:last-child{background:rgba(255,255,255,.16)}
 /* Feestdag-kalender */
 .rs-kalender{display:flex;flex-direction:column;gap:8px;margin-top:12px}
 .rs-kalender div{display:flex;justify-content:space-between;gap:10px;
  padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.08);
  font-size:14px}
 .rs-kalender b{font-weight:850}
 .rs-kalender span{opacity:.8;text-align:right}
 /* Rust in de panelen zelf */
 html body #panel-look .card,html body #panel-admin .card{padding:18px 16px}
 html body #panel-look .setting-section,
 html body #panel-admin .setting-section{margin:0 0 14px;padding:16px}
 html body #panel-look h2,html body #panel-admin h2{margin-bottom:4px}
 /* Info-knoppen in bibliotheek weer zichtbaar (audit) */
 html body .game-tile button.rb-info-knop,
 html body .game-tile button.rj-hoe{display:grid!important}`;
 document.head.appendChild(st);

 // Emoji uit instellingen-koppen en labels halen (rustig).
 const stripEmoji=tekst=>tekst
  .replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D#*0-9️⃣]+/u,"").trim();
 const schoonKoppen=wortel=>{
  qsa("h2,h3,label",wortel).forEach(el=>{
   if(el.children.length)return;
   const schoon=stripEmoji(el.textContent||"");
   if(schoon&&schoon!==el.textContent)el.textContent=schoon;
  });
 };

 // Menu bouwen boven bestaande segment-panes.
 function maakMenu(panelId,items){
  const kaart=document.querySelector("#"+panelId+" .card");
  if(!kaart||kaart.querySelector(".rs-menu"))return null;
  const panes=qsa(":scope > .es-pane",kaart);
  if(!panes.length)return null;
  // Oude chip-balk weg: menu vervangt hem.
  qsa(":scope > .es-segment",kaart).forEach(b=>b.style.display="none");
  const menu=document.createElement("div");
  menu.className="rs-menu";
  const terug=document.createElement("div");
  terug.className="rs-terug";terug.style.display="none";
  terug.innerHTML=`<button type="button" class="secondary">← Terug</button>
   <span class="rs-kop"></span>`;
  const toonMenu=()=>{
   menu.style.display="";terug.style.display="none";
   panes.forEach(p=>p.classList.remove("es-aan"));
   kaart.scrollIntoView?.({block:"start"});
  };
  const openPane=(pane,titel)=>{
   menu.style.display="none";terug.style.display="";
   terug.querySelector(".rs-kop").textContent=titel;
   panes.forEach(p=>p.classList.toggle("es-aan",p===pane));
  };
  terug.querySelector("button").onclick=toonMenu;
  items.forEach(item=>{
   const pane=item.pane||panes[item.index];
   if(!pane)return;
   if(!panes.includes(pane))panes.push(pane);
   const b=document.createElement("button");
   b.type="button";b.className="secondary";
   b.innerHTML=`<span><span class="rs-titel"></span>
    <span class="rs-sub"></span></span><span class="rs-pijl">›</span>`;
   b.querySelector(".rs-titel").textContent=item.titel;
   b.querySelector(".rs-sub").textContent=item.sub;
   b.onclick=()=>openPane(pane,item.titel);
   menu.appendChild(b);
  });
  const kop=kaart.querySelector("h2");
  if(kop){kop.after(menu);menu.after(terug);}
  else{kaart.prepend(terug);kaart.prepend(menu);}
  toonMenu();
  return{kaart,panes,menu,openPane,toonMenu};
 }

 try{
  const lookKaart=document.querySelector("#panel-look .card");
  const panes=lookKaart?qsa(":scope > .es-pane",lookKaart):[];
  // Verdwaalde blokken naar hun onderwerp verhuizen:
  // geluidsmix -> Geluid, scherm-wakker -> Jij.
  const mix=$("rdMix");if(mix&&panes[2])panes[2].appendChild(mix);
  const wakker=$("rhWakker");if(wakker&&panes[0])panes[0].appendChild(wakker);
  // Feestdagen: eigen onderwerp met kalender.
  const feestPane=document.createElement("div");
  feestPane.className="es-pane";
  const feestSec=document.createElement("div");
  feestSec.className="setting-section";
  feestSec.innerHTML=`<h3>Feestdagen</h3>
   <p class="rs-uitleg">Feesthal leeft mee met de Nederlandse
   feestdagen: alleen de dagen zelf en de korte aanloop ernaartoe,
   nooit weken van tevoren.</p>
   <div class="rs-kalender">
    <div><b>Sinterklaas</b><span>intocht t/m 5 december</span></div>
    <div><b>Advent en Kerst</b><span>kaarsjes, 24 t/m 26 december</span></div>
    <div><b>Oud en Nieuw</b><span>vanaf 27 december, aftellen</span></div>
    <div><b>Driekoningen</b><span>6 januari</span></div>
    <div><b>Goede Vrijdag en Pasen</b><span>voorjaar</span></div>
    <div><b>Hemelvaart</b><span>39 dagen na Pasen</span></div>
    <div><b>Pinksteren</b><span>49 en 50 dagen na Pasen</span></div>
   </div>`;
  feestPane.appendChild(feestSec);
  const schakel=$("rnSchakel");
  if(schakel)feestSec.insertBefore(schakel,feestSec.querySelector(".rs-kalender"));
  if(lookKaart)lookKaart.appendChild(feestPane);

  // Kleedkamer-spiegel boven in Jij.
  if(panes[0]&&!$("rsSpiegel")){
   const spiegel=document.createElement("div");
   spiegel.id="rsSpiegel";spiegel.className="rs-spiegel";
   spiegel.innerHTML=`<div class="rs-portret"></div>
    <div><div class="rs-naam">Jij</div>
    <div class="rs-sub">Zo zien de anderen jou aan tafel.</div></div>`;
   panes[0].prepend(spiegel);
   const werkBij=()=>{
    const gekozen=document.querySelector(
     "#panel-look .avatar-choice.selected .portrait, "+
     "#panel-look .avatar-choice[aria-pressed='true'] .portrait");
    const plek=spiegel.querySelector(".rs-portret");
    if(gekozen&&plek)plek.innerHTML=gekozen.outerHTML;
    const naamVeld=document.querySelector(
     "#panel-look input[type='text'],#panel-look input:not([type])");
    const naam=naamVeld?.value?.trim();
    if(naam)spiegel.querySelector(".rs-naam").textContent=naam;
   };
   panes[0].addEventListener("click",()=>setTimeout(werkBij,30));
   panes[0].addEventListener("input",werkBij);
   setTimeout(werkBij,300);
  }
  // Verfpalet-preview boven in Thema.
  if(panes[1]&&!$("rsPreview")){
   const preview=document.createElement("div");
   preview.id="rsPreview";preview.className="rs-preview";
   preview.innerHTML=`<div class="rs-tafel">TAFEL</div>
    <div class="rs-knoppen"><span>Spel starten</span><span>Deel / QR</span></div>
    <p class="rs-uitleg" style="margin:10px 2px 0">Zo ziet de lobby
    eruit met dit thema. Kies hieronder een kleur of land.</p>`;
   panes[1].prepend(preview);
  }

  maakMenu("panel-look",[
   {index:0,titel:"Jij",sub:"Naam en karakter, als in de kleedkamer"},
   {index:1,titel:"Thema",sub:"Kleuren en landen voor de hele lobby"},
   {index:2,titel:"Geluid en trillen",sub:"Mengpaneel voor dit toestel"},
   {pane:feestPane,titel:"Feestdagen",sub:"Kalender: banner en decoratie leven mee"},
   {index:3,titel:"Kamer",sub:"Voor iedereen: punten en moeilijkheid"},
  ]);
  maakMenu("panel-admin",[
   {index:0,titel:"Wedstrijd",sub:"Doel en hoe de avond eindigt"},
   {index:1,titel:"Per spel",sub:"Rondes en speeltijd per spel"},
   {index:2,titel:"Klassement",sub:"Punten bekijken en wissen"},
   {index:3,titel:"Rustig spelen",sub:"Langzamere timers, grotere knoppen"},
  ]);
  schoonKoppen($("panel-look"));
  schoonKoppen($("panel-admin"));
 }catch(e){/* instellingen-herontwerp mag het spel nooit breken */}

 // Reactiebalk alleen in lobby/spel, niet bij instellingen.
 const werkBalkBij=()=>{
  const instellingen=
   $("panel-look")?.classList.contains("active")||
   $("panel-admin")?.classList.contains("active");
  document.body.classList.toggle("rs-instellingen",!!instellingen);
 };
 document.addEventListener("click",()=>setTimeout(werkBalkBij,30));
 try{
  const obs=new MutationObserver(werkBalkBij);
  ["panel-look","panel-admin","panel-home","panel-games"].forEach(id=>{
   const el=$(id);if(el)obs.observe(el,{attributes:true,attributeFilter:["class"]});
  });
 }catch(e){}
 werkBalkBij();
}
const RONDE_S_JS="("+rondeSClient.toString()+")();";
// ============================================================
// FEESTHAL ronde T (scriptversie ao): audit-P0's geo/teken.
// 1. Panorama/kaart waren maar ~96px hoog (CSS-specificiteit
//    eenscherm won van pano): stage vult nu echt het scherm.
// 2. Antwoord lekte via Wikimedia-bestandsnaam in de foto-URL
//    (ook volgende ronde): foto's gaan nu via een ondoorzichtige
//    eigen route /pano-foto/<token>, geen pleknaam meer zichtbaar.
// 3. Laadbuffer elke geo-ronde (niet alleen ronde 1).
// 4. Woord wisselen na onthulling/tijd-om/tekenen geblokkeerd.
// 5. Raadpogingen begrensd (max 10/sec/speler) tegen spam/jank.
// 6. Dubbel hintsysteem: rcHintMask eruit, één letterHint.
// 7. Reveal: foto weer bereikbaar (hidden-regel opgeheven).
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- Server: ondoorzichtige foto-route ----------
globalThis.__panoFoto=globalThis.__panoFoto||new Map();
function rtFotoToken(url){
 let h=5381;const s=String(url);
 for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
 const token=h.toString(36)+s.length.toString(36);
 globalThis.__panoFoto.set(token,s);
 return "/pano-foto/"+token;
}
const rtBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rtBaseState.call(this,viewerId);
 const g=m.game;
 if(g?.id==="draw"&&!String(viewerId||"").startsWith("__tv__"))delete g.hintMask;
 if(g?.id==="pano"){
  if(g.current?.img)g.current.img=rtFotoToken(g.current.img);
  if(g.current?.imgHoog)g.current.imgHoog=rtFotoToken(g.current.imgHoog);
  if(g.volgendeImg)g.volgendeImg=rtFotoToken(g.volgendeImg);
 }
 return m;
};

// Laadbuffer elke ronde + herstel na herstart vóór volgende ronde.
const rtBaseSetRound=FeesthalRoom.prototype.panoSetRound;
if(rtBaseSetRound)FeesthalRoom.prototype.panoSetRound=function(n){
 try{this.fixRestore?.()}catch(e){}
 const uit=rtBaseSetRound.call(this,n);
 const g=this.data?.game;
 if(g?.id==="pano"&&n>0&&g.endsAt)g.endsAt+=8000;
 return uit;
};

// Woord wisselen alleen vóór tekenen, onthulling en tijd-om.
// Raadpogingen begrenzen tegen spam en broadcast-jank.
const rtBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id;
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 if(p?.type==="drawPick"&&g?.id==="draw"){
  if(g.revealed||(g.endsAt&&Date.now()>g.endsAt)
   ||(this.strokes&&this.strokes.length)){
   fail("Wisselen kan niet meer: er is al getekend of de ronde is voorbij.");
   return;
  }
 }
 if(p?.type==="drawGuess"&&g?.id==="draw"&&id){
  this._rtGuess=this._rtGuess||{};
  const nu=Date.now();
  const venster=(this._rtGuess[id]||[]).filter(t=>nu-t<1000);
  if(venster.length>=10){fail("Rustig aan: even wachten met raden.");return;}
  venster.push(nu);this._rtGuess[id]=venster;
 }
 return rtBaseHandle.call(this,ws,raw);
};

function rondeTClient(){
 const st=document.createElement("style");
 st.id="rtAuditStijl";
 st.textContent=`
 /* Panorama en kaart vullen de stage echt (was ~96px) */
 html body[data-ingame] #panoStage #panoView,
 html body[data-ingame] #panoStage #panoMap{
  height:100%!important;min-height:0!important}
 html body[data-ingame] #panoStage{min-height:240px}
 /* Reveal: foto-thumbnail nooit zwart/hidden */
 html body[data-ingame] #panoStage #panoView[hidden]{
  display:block!important}
 /* Eén hintsysteem: oude dubbele letterrij weg */
 html body #rcHint{display:none!important}
 /* Codebalk: alle knoppen volledig binnen gemeten breedte.
    Het kruisje (fullscreen) stond half buiten beeld rechts. */
 html body #codeBar{box-sizing:border-box!important;
  width:100%!important;max-width:calc(var(--app-breedte,100vw) - 16px)!important;
  margin-left:auto!important;margin-right:auto!important;
  overflow:hidden!important;display:flex!important;align-items:center;
  gap:6px;padding:4px 6px!important}
 html body #codeBar>*{flex:none;min-width:0}
 html body #codeBar #cbCode{flex:1 1 auto;min-width:0;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
 html body #codeBar .es-fs-knop{margin-left:0!important;flex:none}
 html body #codeBar button{max-width:52px}
 /* Alle vaste balken binnen gemeten breedte */
 html body .tabs,html body #reactBar{box-sizing:border-box!important;
  max-width:calc(var(--app-breedte,100vw) - 20px)!important;
  left:calc(var(--app-links,0px) + 10px)!important;right:auto!important;
  width:calc(var(--app-breedte,100vw) - 20px)!important}`;
 document.head.appendChild(st);
 // Kompas is geen echte noordrichting: eerlijk label.
 const hernoem=()=>{
  document.querySelectorAll("button").forEach(b=>{
   if(b.title&&/noorden/i.test(b.title))b.title="Terug naar startbeeld";
   if(b.getAttribute?.("aria-label")&&/noorden/i.test(b.getAttribute("aria-label")))
    b.setAttribute("aria-label","Terug naar startbeeld");
  });
 };
 document.addEventListener("click",()=>setTimeout(hernoem,60));
 setTimeout(hernoem,600);
}
const RONDE_T_JS="("+rondeTClient.toString()+")();";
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
// ============================================================
// FEESTHAL ronde V (scriptversie aq): audit-P0's.
// 1. Geo-foto stateless: tokenmap wordt in de worker-route
//    opnieuw opgebouwd uit PANO_PLEKKEN (DO en worker zijn
//    andere isolates; de oude Map was daar leeg -> 404).
//    Breedte-fallback server-side in de proxy.
// 2. Reveal-foto zichtbaar (hidden-class), wisselknop in
//    thumbnail weg (dode knop), pin na tijd-om telt niet.
// 3. Deck: minimumafstand tussen plekken, geen cluster.
// 4. Herstart: Mr White-geheim/tekening/pano herstellen vóór
//    elk pad (handle/fetch/alarm/leave/save), secret mergen.
// 5. Woord wisselen na ooit getekend geblokkeerd (everDrew).
// 6. Raadmatching menselijker: lidwoord/meervoud/kernwoord.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- 4. Herstel vóór alles ----------
function rvRestore(room){
 if(!room?.data)return;
 const s=room.data.secret||{};
 if(room.mr===undefined&&s.mr)room.mr=s.mr;
 if((!room.strokes||!room.strokes.length)&&Array.isArray(s.strokes)&&s.strokes.length)
  room.strokes=s.strokes;
 if(!room.pano&&s.pano)room.pano=s.pano;
 room._roRestored=true;room._fixRestored=true;
}
const rvBaseSave=FeesthalRoom.prototype.save;
FeesthalRoom.prototype.save=async function(){
 rvRestore(this);
 if(this.data){
  const g=this.data.game;
  this.data.secret={...(this.data.secret||{}),
   mr:g?.id==="mrwhite"?(this.mr||this.data.secret?.mr||null):(this.data.secret?.mr||null),
   strokes:g?.id==="draw"?(this.strokes||[]):(this.data.secret?.strokes||[]),
   pano:this.pano||this.data.secret?.pano||null};
 }
 return rvBaseSave.call(this);
};
for(const naam of ["fetch","onAlarm","leave"]){
 const basis=FeesthalRoom.prototype[naam];
 if(typeof basis==="function")FeesthalRoom.prototype[naam]=async function(...args){
  await this.ready;rvRestore(this);
  return basis.apply(this,args);
 };
}

// ---------- 3. Deck zonder cluster ----------
const rvBaseDeck=fetchPanoDeck;
fetchPanoDeck=async function(n,modus="wereld",niveau="normaal"){
 const pool=panoPool(modus,niveau);
 const minKm=modus==="nl"?18:modus==="europa"?120:250;
 const gekozen=[];
 for(const plek of pool){
  if(gekozen.length>=n)break;
  if(gekozen.every(p=>distKm(p,plek)>=minKm))gekozen.push(plek);
 }
 if(gekozen.length<n)
  for(const plek of pool){
   if(gekozen.length>=n)break;
   if(!gekozen.includes(plek))gekozen.push(plek);
  }
 return gekozen.slice(0,Math.max(1,n));
};

// ---------- 2/5/6. Deadlines, everDrew, matching ----------
function rvNorm(w){
 return normalizeWord(String(w||""))
  .replace(/^(de|het|een)\s+/,"").trim();
}
function rvGoed(guess,secret){
 const g=rvNorm(guess),s=rvNorm(secret);
 if(!g||!s)return false;
 if(g===s)return true;
 if(g+"s"===s||g+"en"===s||s+"s"===g||s+"en"===g)return true;
 const kern=s.split(/\s+/).at(-1);
 if(s.includes(" ")&&g===kern&&kern.length>=4)return true;
 if(s.length>=7&&typeof mrEditAfstand==="function"
  &&mrEditAfstand(g,s)<=1)return true;
 return false;
}
const rvBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;rvRestore(this);
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 if(p&&g&&g.endsAt&&Date.now()>g.endsAt+1500
  &&["panoGuess","drawGuess","mrHint","mrStem","mrRaad"].includes(p.type)){
  fail("De tijd is om voor deze ronde.");return;
 }
 if(p&&g?.id==="draw"){
  if(["drawStroke","drawFill"].includes(p.type))g.everDrew=true;
  if(p.type==="drawPick"&&g.everDrew){
   fail("Wisselen kan niet meer: er is al getekend.");return;
  }
  if(p.type==="drawGuess"&&me&&g.phase==="playing"&&!g.revealed
   &&g.guessers?.includes(id)&&!g.guesses?.[id]){
   const word=String(p.word||"").trim().slice(0,50);
   if(word&&rvGoed(word,g.secretWord)
    &&normalizeWord(word)!==normalizeWord(g.secretWord)){
    const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
    g.guessFeed=[...(g.guessFeed||[]),
     {id,name:me.name,tekst:word,correct:true,at:Date.now()}].slice(-60);
    g.guesses[id]=true;g.results[id]=pts;
    g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
    try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",
     status:"accepted",message:"Goed geraden! Je verdient "+pts+" punten."}))}catch{}
    await this.autoReveal();
    return this.commit();
   }
  }
 }
 return rvBaseHandle.call(this,ws,raw);
};

function rondeVClient(){
 const st=document.createElement("style");st.id="rvStijl";
 st.textContent=`
 /* Reveal-foto: hidden-class opheffen, nooit zwart vlak */
 html body[data-ingame] #panoStage #panoView.hidden{display:block!important}
 /* Wisselknop in thumbnail was dood: verbergen in klein vak */
 html body #panoStage[data-modus="kaart"] #panoViewWrap .pano-wissel,
 html body #panoStage[data-modus="pano"] #panoMapWrap .pano-wissel{display:none!important}
 html body #panoStage[data-modus="kaart"] #panoViewWrap .pano-bediening{display:none!important}
 /* Mr White stemgrid + hints passen op telefoon */
 html body .ri-stemgrid{max-height:38dvh;overflow-y:auto!important;
  overscroll-behavior:contain}
 html body .ri-hints{flex:1 1 auto!important;min-height:0!important;
  max-height:none!important;overflow-y:auto!important}
 /* Tekenpalet één rij scrollbaar, feed gereserveerd */
 html body .ri-palet{flex-wrap:nowrap!important;overflow-x:auto!important;
  scrollbar-width:none;padding-bottom:2px}
 html body .ri-feed{min-height:52px!important}
 `;
 document.head.appendChild(st);
}
const RONDE_V_JS="("+rondeVClient.toString()+")();";
// ============================================================
// FEESTHAL ronde W (scriptversie ar): audit-P0's.
// 1. Mr White corrumpeerde bij alarm/disconnect (setAlarm(null),
//    generieke reveal/autoReveal). Nu guards + fase-herrekening
//    bij vertrek, zodat de partij nooit vastloopt of onthult.
// 2. Geo: pin over de datumgrens normaliseren, volgende foto
//    lekt niet meer tijdens onthulling, TV ziet antwoord na
//    onthulling, disconnect onthult niet direct (respijt).
// 3. Matching menselijk mét spaties (lidwoord/kernwoord/
//    meervoud), lege Mr White-raad verbruikt geen kans.
// 4. Lobby/instellingen: geen reactiebalk op start/instellingen,
//    presets ingeklapt, tafel past, tegels zonder knip/vink.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

// ---------- 1. Alarm/reveal-guards ----------
const rwBaseSyncAlarm=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const g=this.data?.game;
 const moment=g?.id==="geo"?g.nextClueAt:g?.endsAt;
 if(g&&g.phase==="playing"&&!g.revealed&&!Number.isFinite(moment)){
  try{await this.ctx.storage.deleteAlarm()}catch(e){}
  return;
 }
 return rwBaseSyncAlarm.call(this);
};
const rwBaseReveal=FeesthalRoom.prototype.revealCurrent;
FeesthalRoom.prototype.revealCurrent=async function(){
 if(this.data?.game?.id==="mrwhite")return; // eigen fase-logica
 return rwBaseReveal.call(this);
};
const rwBaseAuto=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 if(this.data?.game?.id==="mrwhite")return;
 return rwBaseAuto.call(this);
};
const rwBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(g?.id==="mrwhite"&&g.phase==="playing"&&!g.revealed
  &&Number.isFinite(g.endsAt)&&Date.now()<g.endsAt){
  // Te vroeg alarm bij Mr White: alleen herplannen, nooit
  // generiek onthullen (corrumpeerde de partij).
  await this.syncAlarm();
  return;
 }
 if(g?.id==="mrwhite"&&!Number.isFinite(g.endsAt))return;
 return rwBaseAlarm.call(this);
};

// Mr White: bij vertrek de fase herrekenen met alleen verbonden
// levenden, zodat niemand op een weg-speler blijft wachten.
function rwMrHerreken(room){
 const g=room.data?.game;
 if(g?.id!=="mrwhite"||g.revealed||!room.mr)return false;
 const live=room.mrVerbondenLevenden(g);
 if(!live.length)return false;
 if(g.mrFase==="onthullen"){
  const liveDeel=g.participants.filter(x=>room.data.players[x]?.connected);
  if(liveDeel.length&&liveDeel.every(x=>g.klaar[x])){room.mrNaarHints(g);return true}
 }
 if(g.mrFase==="hints"){
  let veranderd=false;
  while(g.beurt<g.volgorde.length){
   const aan=g.volgorde[g.beurt];
   if(g.levend[aan]&&room.data.players[aan]?.connected)break;
   g.beurt++;veranderd=true;
  }
  if(g.beurt>=g.volgorde.length){room.mrNaarDiscussie(g);return true}
  if(veranderd)g.endsAt=Date.now()+45000;
  return veranderd;
 }
 if(g.mrFase==="discussie"){
  const klaar=live.filter(x=>g.klaar[x]).length;
  if(klaar>live.length/2){room.mrNaarStemmen(g);return true}
 }
 if(g.mrFase==="stemmen"){
  const stemmers=live.filter(x=>!(g.herstemming&&g.gelijkspel?.includes(x)));
  if(stemmers.length&&stemmers.every(x=>g.stemmen[x])){room.mrTally(g);return true}
 }
 return false;
}
const rwBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 const gVoor=this.data?.game;
 // Geo-respijt: een disconnect onthult de ronde niet direct als
 // de vertrekker de enige zonder pin was; de timer/alarm of de
 // rest beslist. Alleen als iedereen weg is, niets te doen.
 const uit=await rwBaseLeave.call(this,ws);
 if(rwMrHerreken(this))return this.commit();
 return uit;
};
// Geo: autoReveal niet laten vuren door alleen een vertrek.
// leave() roept autoReveal aan; markeer dat pad kort.
const rwBaseAuto2=FeesthalRoom.prototype.autoReveal;
FeesthalRoom.prototype.autoReveal=async function(){
 const g=this.data?.game;
 if(g?.id==="pano"&&this._rwVertrek){
  const live=g.participants.filter(x=>this.data.players[x]?.connected);
  const zonderPin=live.filter(x=>!g.guesses[x]);
  // Alle verbonden spelers hebben een pin: dan wél onthullen.
  if(zonderPin.length)return;
 }
 return rwBaseAuto2.call(this);
};
const rwBaseLeave2=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 this._rwVertrek=true;
 try{return await rwBaseLeave2.call(this,ws)}
 finally{this._rwVertrek=false}
};

// ---------- 2/3. Handle: pin normaliseren, matching ----------
function rwNorm(w){
 return String(w||"").trim().normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"").toLowerCase()
  .replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()
  .replace(/^(de|het|een) /,"");
}
function rwStam(s){
 return s.replace(/(en|s)$/,"").replace(/([^aeiou])\1$/,"$1");
}
function rwGoed(guess,secret){
 const g=rwNorm(guess),s=rwNorm(secret);
 if(!g||!s)return false;
 if(g===s)return true;
 if(rwStam(g)===rwStam(s)&&rwStam(s).length>=3)return true;
 const kern=s.split(" ").at(-1);
 if(s.includes(" ")&&g===kern&&kern.length>=4)return true;
 if(s.length>=7&&typeof mrEditAfstand==="function"
  &&mrEditAfstand(g.replace(/ /g,""),s.replace(/ /g,""))<=1)return true;
 return false;
}
const rwBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 if(p?.type==="panoGuess"&&g?.id==="pano"){
  // Lengtegraad over de datumgrens netjes terugvouwen.
  const lon=Number(p.lng);
  if(Number.isFinite(lon)){p.lng=((lon+540)%360)-180;raw=JSON.stringify(p)}
  if(!g.participants.includes(id)){
   fail("Je kijkt mee: alleen spelers aan tafel zetten een pin.");
   return;
  }
  if(g.guesses[id]){fail("Je pin staat al vast.");return}
 }
 if(p?.type==="mrRaad"&&g?.id==="mrwhite"&&g.mrFase==="raden"
  &&g.laatsteUit?.id===id){
  const poging=String(p.tekst||"").trim();
  if(!poging){fail("Typ eerst het woord dat je raadt.");return}
  if(this.mr?.woord&&rwGoed(poging,this.mr.woord)
   &&rwNorm(poging)!==rwNorm(this.mr.woord)){
   g.poging={id,tekst:poging.slice(0,40),correct:true};
   this.mrEindePartij(g,"mrwhite-geraden");
   return this.commit();
  }
 }
 if(p?.type==="drawGuess"&&g?.id==="draw"&&me&&g.phase==="playing"
  &&!g.revealed&&g.guessers?.includes(id)&&!g.guesses?.[id]){
  const word=String(p.word||"").trim().slice(0,50);
  if(word&&rwGoed(word,g.secretWord)
   &&normalizeWord(word)!==normalizeWord(g.secretWord)){
   const pts=Math.max(300,1000-Object.keys(g.guesses).length*200);
   g.guessFeed=[...(g.guessFeed||[]),
    {id,name:me.name,tekst:word,correct:true,at:Date.now()}].slice(-60);
   g.guesses[id]=true;g.results[id]=pts;
   g.drawerBonus=Math.min(1000,(g.drawerBonus||0)+200);
   try{ws.send(JSON.stringify({type:"ack",action:"drawGuess",
    status:"accepted",message:"Goed geraden! Je verdient "+pts+" punten."}))}catch{}
   await this.autoReveal();
   return this.commit();
  }
 }
 return rwBaseHandle.call(this,ws,raw);
};

// ---------- State: volgende foto niet lekken, TV-antwoord ----------
const rwBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rwBaseState.call(this,viewerId);
 const g=m?.game,echt=this.data?.game;
 if(g?.id==="pano"){
  delete g.volgendeImg; // pas laden bij ronde-start
  if(String(viewerId||"").startsWith("__tv__")&&echt?.revealed&&echt.answer)
   g.answer=echt.answer;
 }
 return m;
};

function rondeWClient(){
 const st=document.createElement("style");st.id="rwStijl";
 st.textContent=`
 /* Waar ben ik-instellingen niet op start/lobby-home:
    modus/niveau/tv horen bij spelkeuze (panel-games) */
 html body:not([data-inroom]) #rcStrip{display:none!important}
 /* Geen reactiebalk op startscherm of bij instellingen */
 html body:not([data-inroom]) #reactBar,
 html body.rs-instellingen #reactBar{display:none!important}
 /* Lobby-tafel past in het scherm, acties bereikbaar */
 html body.ru-lobby #lqTafelKaart{
  min-height:0!important}
 html body.ru-lobby #lqTafel{min-height:0!important;
  margin:10px 4px 6px!important}
 html body.ru-lobby #panel-home>*{scroll-snap-align:none}
 html body.ru-lobby #panel-home>#avondKaart,
 html body.ru-lobby #panel-home>#lqTafelKaart{scroll-snap-align:start}
 .ru-acties button{min-height:44px!important}
 /* Karaktertegels: geen knip, geen vink, zachter dimmen */
 html body #setup .avatar-choice .portrait,
 html body .avatar-choice .portrait{
  width:min(44px,9vw)!important;height:min(44px,9vw)!important}
 html body button.avatar-choice span{overflow-wrap:normal!important;
  word-break:normal!important;font-size:10px!important}
 html body button.avatar-choice .sel-badge,
 html body button.avatar-choice .badge{display:none!important}
 html body button.avatar-choice:not(.selected){opacity:.85!important;
  filter:none!important}
 /* Feed volledig terug te lezen */
 html body .ri-feed{max-height:30dvh!important;overflow-y:auto!important;
  overscroll-behavior:contain}
 /* Presets ingeklapt: rustig menu */
 #rwPresetsDetails{margin:8px 0}
 #rwPresetsDetails>summary{cursor:pointer;font-weight:900;
  padding:12px;border-radius:14px;list-style:none}
 #rwPresetsDetails>summary::-webkit-details-marker{display:none}
 @media (max-width:380px){
  html body #codeBar #cbCode{font-size:14px!important;letter-spacing:0!important}
  html body #codeBar #cbNum{letter-spacing:2px!important}
 }
 `;
 document.head.appendChild(st);
 // Presets achter één rustige inklapknop, emoji uit chips.
 function klapPresets(){
  const presets=document.getElementById("rbPresets");
  if(!presets||document.getElementById("rwPresetsDetails"))return;
  const det=document.createElement("details");
  det.id="rwPresetsDetails";
  const sum=document.createElement("summary");
  sum.textContent="Avond-preset kiezen";
  det.appendChild(sum);
  presets.parentNode.insertBefore(det,presets);
  det.appendChild(presets);
  presets.querySelectorAll("button,h3").forEach(el=>{
   el.textContent=(el.textContent||"")
    .replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,"");
  });
 }
 klapPresets();setTimeout(klapPresets,600);setTimeout(klapPresets,1600);
 // Geo-strip verhuizen van lobby-home naar spelkeuze.
 function verplaatsStrip(){
  const strip=document.getElementById("rcStrip");
  const doel=document.getElementById("panel-games");
  if(strip&&doel&&strip.parentNode!==doel)doel.appendChild(strip);
 }
 verplaatsStrip();setTimeout(verplaatsStrip,600);
 setTimeout(verplaatsStrip,1600);
}
const RONDE_W_JS="("+rondeWClient.toString()+")();";
// ============================================================
// FEESTHAL ronde X (scriptversie as): totale sanity check.
// Oude spellen uit stemgrid, avond loopt niet vast bij te
// weinig spelers, startscherm logisch, dubbele/dode knoppen
// weg, bevestigingen op gevaarlijke acties, eerlijke labels.
// Alleen Franks 3 spellen.
// ============================================================

// Oude spellen definitief uit namen/stemming.
delete MEER_NAMES.keten;delete MEER_NAMES.duel;
if(typeof AVOND_POOL!=="undefined")AVOND_POOL.splice(0,AVOND_POOL.length,"pano","draw","mrwhite");
if(typeof ALLE_NAMEN!=="undefined"){
 delete ALLE_NAMEN.keten;delete ALLE_NAMEN.duel;
}

// Avondmodus: minimum herchecken bij elk spel in de reeks.
const rxBaseAvondSpeel=FeesthalRoom.prototype.avondSpeel;
if(rxBaseAvondSpeel)FeesthalRoom.prototype.avondSpeel=async function(){
 const av=this.data.avond;
 if(av){
  const verbonden=this.connectedIds().length;
  let id=av.queue[av.index];
  if(id==="mrwhite"&&verbonden<4){
   av.queue[av.index]="pano";
   this.meerSay("🕵️ Mr White heeft minstens 4 spelers nodig. We spelen Waar ben ik? in plaats daarvan.");
  }else if(id==="draw"&&verbonden<2){
   av.queue[av.index]="pano";
   this.meerSay("✎ Teken & Raad heeft minstens 2 spelers nodig. We spelen Waar ben ik? in plaats daarvan.");
  }else if(!["pano","draw","mrwhite"].includes(id)){
   av.queue[av.index]="pano";
  }
 }
 return rxBaseAvondSpeel.call(this);
};

// Podium-stemmen alleen op de 3 spellen, ook na herstart.
const rxBaseMeerStart=FeesthalRoom.prototype.meerStart;
if(rxBaseMeerStart)FeesthalRoom.prototype.meerStart=async function(forceerPick){
 if(forceerPick&&!["pano","draw","mrwhite"].includes(forceerPick))
  forceerPick="pano";
 if(this.meerLast&&!["pano","draw","mrwhite"].includes(this.meerLast))
  this.meerLast="pano";
 if(this.votes)for(const pid of Object.keys(this.votes))
  if(!["pano","draw","mrwhite"].includes(this.votes[pid]))
   delete this.votes[pid];
 return rxBaseMeerStart.call(this,forceerPick);
};

function rondeXClient(){
 const st=document.createElement("style");st.id="rxStijl";
 st.textContent=`
 /* Start: joinrij als kolom, codeveld volle breedte */
 html body #setup #joinBox{flex-direction:column!important;
  align-items:stretch!important;gap:8px!important}
 html body #setup #joinBox h2{white-space:normal!important}
 html body #setup #joinBox input{width:100%!important;
  box-sizing:border-box!important}
 html body #setup #joinBox button{width:100%!important}
 /* Dubbele uitlegknop weg, alleen Zo werkt het blijft */
 .rx-verberg{display:none!important}
 /* Tegels compacter */
 html body .lq-spelbeeld{height:72px!important}
 `;
 document.head.appendChild(st);

 // Offline-feedback bij elke knop.
 try{
  const rxBaseSend=send;
  send=function(type,data){
   const ok=rxBaseSend(type,data);
   if(!ok){
    let t=document.getElementById("rxOffline");
    if(!t){
     t=document.createElement("div");t.id="rxOffline";
     t.setAttribute("role","alert");
     t.style.cssText="position:fixed;left:16px;right:16px;bottom:150px;z-index:99;background:#7f1d1d;color:#fff;padding:12px;border-radius:14px;text-align:center;font-weight:900";
     document.body.appendChild(t);
    }
    t.textContent="Geen verbinding. Probeer het zo nog eens.";
    t.style.display="block";
    setTimeout(()=>{t.style.display="none"},2600);
   }
   return ok;
  };
 }catch(e){}

 function knoppen(){
  return [...document.querySelectorAll("button")];
 }
 function sanity(){
  // Oude spellen uit podium-stemgrid.
  knoppen().forEach(b=>{
   const tekst=(b.textContent||"").trim();
   if(/Doorfluistertekening|Duel aan tafel/.test(tekst))
    b.classList.add("rx-verberg");
   // Dubbele uitleg: ⓘ weg, ❓ blijft.
   if(tekst==="ⓘ"||tekst==="i")b.classList.add("rx-verberg");
   // Verlaten in lobby-codekaart weg: 🏠 is de ene uitgang.
   if(tekst==="Verlaten"&&b.closest("#panel-home"))
    b.classList.add("rx-verberg");
   // Eerlijke labels.
   if(tekst.includes("Nog één ronde (zelfde spel)"))
    b.textContent="🔁 Nog een keer: zelfde spel";
   if(tekst.includes("Overslaan naar stemmen"))
    b.textContent="Naar discussie";
   if(tekst==="Verder spelen")b.textContent="Terug naar lobby";
   // Stemkeuze onmiskenbaar.
   if(b.getAttribute("aria-pressed")==="true"
    &&/stem/i.test(b.className+" "+(b.dataset.game||""))
    &&!tekst.startsWith("✓"))b.textContent="✓ "+tekst;
  });
  // Publiek-label eerlijk.
  document.querySelectorAll("button,p,span,div").forEach(el=>{
   if(el.children.length===0&&/geest-stemmen/.test(el.textContent||""))
    el.textContent=el.textContent.replace(/\(geest-stemmen\)/g,"(alleen meekijken)")
     .replace(/geest-stemmen/g,"alleen meekijken");
  });
  // Avondlabels: potjes, geen spellen.
  knoppen().forEach(b=>{
   if(/Klassiek · 5 spellen/.test(b.textContent||""))
    b.textContent=b.textContent.replace("5 spellen","5 potjes");
   if(/Marathon · 7 spellen/.test(b.textContent||""))
    b.textContent=b.textContent.replace("7 spellen","7 potjes");
  });
  // Kies een spel boven de tafel, niet eronder.
  const kies=document.getElementById("uxKiesSpel");
  const tafel=document.getElementById("lqTafelKaart");
  if(kies&&tafel&&kies.parentNode===tafel.parentNode
   &&kies.compareDocumentPosition(tafel)&Node.DOCUMENT_POSITION_PRECEDING)
   tafel.parentNode.insertBefore(kies,tafel);
  // Teams/Mr White-timer: instellingen die niets doen verbergen.
  const admin=document.getElementById("adminGame");
  if(admin){
   const teams=document.getElementById("gameMode")?.closest(".setting-row,div");
   const teamBlok=document.getElementById("teamAssign");
   const timer=document.getElementById("gameTimer")?.closest("div");
   const mr=admin.value==="mrwhite";
   if(teamBlok)teamBlok.classList.add("rx-verberg");
   document.querySelectorAll("label").forEach(l=>{
    if(/Teams indelen|Spelvorm/.test(l.textContent||""))
     l.classList.add("rx-verberg");
   });
   const mode=document.getElementById("gameMode");
   if(mode)mode.classList.add("rx-verberg");
   if(timer)timer.style.display=mr?"none":"";
  }
  // Album: niet-host kan lokaal sluiten.
  const album=document.getElementById("rcAlbum");
  if(album&&album.classList.contains("rc-open")
   &&!document.getElementById("rcAlbumSluit")
   &&!document.getElementById("rxAlbumSluit")){
   const b=document.createElement("button");
   b.type="button";b.id="rxAlbumSluit";b.className="secondary";
   b.textContent="Sluiten ✕";
   b.onclick=()=>{album.classList.remove("rc-open");b.remove()};
   album.appendChild(b);
  }
  // Spelhal-knop: host label + bevestiging, niet-host verbergen.
  knoppen().forEach(b=>{
   const tekst=(b.textContent||"").trim();
   if(tekst.includes("Spelhal")){
    if(document.body.hasAttribute("data-host")){
     if(!b.dataset.rxBevestig){
      b.dataset.rxBevestig="1";
      b.textContent="Spel beëindigen";
      b.addEventListener("click",ev=>{
       if(!confirm("Spel voor iedereen beëindigen?")){
        ev.preventDefault();ev.stopImmediatePropagation();
       }
      },true);
     }
    }else b.classList.add("rx-verberg");
   }
   if(tekst==="Onthul nu"&&!b.dataset.rxBevestig){
    b.dataset.rxBevestig="1";
    b.addEventListener("click",ev=>{
     if(!confirm("Nu onthullen voor iedereen? Pins die nog niet vaststaan tellen niet mee.")){
      ev.preventDefault();ev.stopImmediatePropagation();
     }
    },true);
   }
  });
 }
 sanity();setInterval(()=>{if(!document.hidden)sanity()},2000);
 // Rondes-autosave zoals de hint belooft.
 const rondes=document.getElementById("gameRounds");
 if(rondes&&!rondes.dataset.rxSave){
  rondes.dataset.rxSave="1";
  rondes.addEventListener("change",()=>{
   document.getElementById("saveGame")?.click();
  });
 }
}
const RONDE_X_JS="("+rondeXClient.toString()+")();";
// ============================================================
// FEESTHAL ronde Y (scriptversie at): open sanity-punten.
// Thema dekt overlays, koppenstapeling spelscherm korter,
// tellers eenduidig, host-instellingen op één plek (Leader).
// Geo-klok/banner zitten in pano.js + ronde-j.js.
// Alleen Franks 3 spellen.
// ============================================================
function rondeYClient(){
 const st=document.createElement("style");st.id="ryStijl";
 st.textContent=`
 /* Thema dekt elke overlay: kaarten volgen de themavariabelen
    in plaats van vaste donkere vlakken. */
 html body .es-overlay,html body .rj-overlay,html body #lqStartOverlay{
  background:color-mix(in srgb,var(--lq-b,#1c1c22) 55%,rgba(0,0,0,.72))!important}
 html body .es-overlay>.card,html body .rj-kaart,html body #lqStartKaart{
  background:var(--lq-kaart,rgba(28,28,34,.92))!important;
  color:var(--lq-tekst,#fff)!important;
  border:1px solid var(--lq-dim,rgba(255,255,255,.25))!important;
  backdrop-filter:blur(18px) saturate(160%)}
 /* Koppenstapeling spelscherm: banner + stappen compacter,
    zodat foto/tekening de ruimte krijgt. */
 html body #rjBanner .rj-banner{margin:4px 0!important;
  padding:7px 10px!important;font-size:15px!important}
 html body #rjBanner .rj-stappen{margin:4px 0!important}
 html body #rjBanner .rj-stap{padding:5px 2px!important}
 html body .es-spelkop{margin:2px 0!important}
 .ry-verberg{display:none!important}
 `;
 document.head.appendChild(st);

 function sanityY(){
  // Tellers eenduidig: altijd "X van Y", nooit "X/Y klaar"
  // naast "X van Y" door elkaar.
  document.querySelectorAll("p,span,div,button").forEach(el=>{
   if(el.children.length)return;
   const t=el.textContent||"";
   if(/^\s*[✅⏳]?\s*\d+\/\d+\s+klaar/.test(t))
    el.textContent=t.replace(/(\d+)\/(\d+)\s+klaar/,"$1 van $2 klaar");
  });
  // Host-instellingen op één plek: in Uiterlijk alleen een
  // verwijzing naar Leader, geen tweede set hostknoppen.
  document.querySelectorAll("#panel-look button")
   .forEach(b=>{
    const t=(b.textContent||"").trim();
    if(/^(Kamer vergrendelen|Kamer ontgrendelen|Spel beëindigen)$/.test(t))
     b.classList.add("ry-verberg");
   });
 }
 sanityY();setInterval(()=>{if(!document.hidden)sanityY()},2000);
}
const RONDE_Y_JS="("+rondeYClient.toString()+")();";
// ============================================================
// FEESTHAL ronde Z (scriptversie au): Franks feedback.
// - Geen code in de topbalk: die staat al groot in de lobby.
// - Startscherm privé: geen onthouden/vooraf ingevulde code.
// - Feestdagbanner zonder vraag/groet-knoppen.
// - Henk de Hausmeister: presentator-bot met af en toe een
//   gespreksstarter in de chat, feestdag-bewust, niet spammen,
//   door de partyleader uit te zetten in Leader.
// - Lobby: geen lege balk/tafelkaart met "Verbinden..." als
//   iedereen al verbonden is.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

const RZ_STARTERS=[
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie aan tafel heeft de sterkste blufpokerface?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wat is jullie beste zaterdagavond-herinnering?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: bitterballen, oliebollen of frikandellen — kies één kampioen.",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie zou in Klazienaveen het beste de weg weten zonder kaart?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: welke geheime-zender-plaat moet vanavond zeker voorbij komen?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie tekent het slechtst, maar met het meeste zelfvertrouwen?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: als Bruno aan tafel zat, welk spel zou hij winnen?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wat is de meest nutteloze superkracht aan deze tafel?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: wie heeft het beste excuus als hij of zij verliest?",
 "🧹 Henk de Hausmeister hier. Even tussen het vegen door: proost even op degene links van je — waarom verdient die het?",
];
const RZ_FEEST_STARTERS={
 oudennieuw:[
  "🎆 Henk de Hausmeister, droogjes: oliebollen met of zonder krenten?",
  "🎆 Henk de Hausmeister, droogjes: wat was jullie hoogtepunt van dit jaar?",
  "🎆 Henk de Hausmeister, droogjes: welk goede voornemen sneuvelt als eerste?",
 ],
 kerst:[
  "🎄 Henk de Hausmeister, droogjes: kerststol met of zonder spijs?",
  "🎄 Henk de Hausmeister, droogjes: wie aan tafel kiest de beste cadeaus?",
 ],
 advent:[
  "🕯️ Henk de Hausmeister, droogjes: wanneer gaat bij jullie de kerstboom staan?",
 ],
 sinterklaas:[
  "🎁 Henk de Hausmeister, droogjes: pepernoten of kruidnoten — en ja, er is verschil!",
  "🎁 Henk de Hausmeister, droogjes: mooiste surprise die je ooit kreeg?",
 ],
 pasen:[
  "🐣 Henk de Hausmeister, droogjes: wie vindt de paaseieren het snelst?",
  "🐣 Henk de Hausmeister, droogjes: wat hoort echt op de paasbrunchtafel?",
 ],
 pinksteren:[
  "🕊️ Henk de Hausmeister, droogjes: wat doe je het liefst met een lang weekend?",
 ],
 hemelvaart:[
  "☁️ Henk de Hausmeister, droogjes: dauwtrappen of uitslapen?",
 ],
 driekoningen:[
  "👑 Henk de Hausmeister, droogjes: wie aan tafel zou de beste koning zijn?",
 ],
 goedvrijdag:[
  "🕯️ Henk de Hausmeister, droogjes: waar ben je deze week dankbaar voor?",
 ],
};

function rzFeestSleutel(nu=new Date()){
 // Nederlandse datum, korte aanloop zoals in ronde N/S.
 let dag,maand,jaar;
 try{
  const delen=new Intl.DateTimeFormat("en-CA",{
   timeZone:"Europe/Amsterdam",year:"numeric",month:"2-digit",day:"2-digit",
  }).formatToParts(nu);
  const v=t=>Number(delen.find(d=>d.type===t)?.value);
  jaar=v("year");maand=v("month");dag=v("day");
 }catch(e){
  jaar=nu.getFullYear();maand=nu.getMonth()+1;dag=nu.getDate();
 }
 const md=(m,d)=>maand===m&&dag===d;
 if(md(12,27)||md(12,28)||md(12,29)||md(12,30)||md(12,31)||md(1,1))return"oudennieuw";
 if(md(12,24)||md(12,25)||md(12,26))return"kerst";
 if(maand===12&&dag>=16&&dag<=23)return"advent";
 if((maand===11&&dag>=28)||(maand===12&&dag<=5))return"sinterklaas";
 if(md(1,4)||md(1,5)||md(1,6))return"driekoningen";
 // Pasen (computus), alleen korte aanloop/dagen zelf.
 const a=jaar%19,b=Math.floor(jaar/100),c=jaar%100,d=Math.floor(b/4),e=b%4,
  f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
  h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
  l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
  pm=Math.floor((h+l-7*m+114)/31),pd=((h+l-7*m+114)%31)+1;
 const vandaag=Date.UTC(jaar,maand-1,dag);
 const pasen=Date.UTC(jaar,pm-1,pd);
 const verschil=Math.round((vandaag-pasen)/864e5);
 if(verschil===-2)return"goedvrijdag";
 if(verschil>=-1&&verschil<=1)return"pasen";
 if(verschil>=37&&verschil<=39)return"hemelvaart";
 if(verschil>=47&&verschil<=50)return"pinksteren";
 return null;
}

FeesthalRoom.prototype.mrFeesthalSay=function(text){
 const m={id:"henk-hausmeister",name:"Henk de Hausmeister",text,at:Date.now()};
 this.data.chat=[...(this.data.chat||[]),m].slice(-40);
 this.broadcast({type:"chat",message:m});
 return m;
};

FeesthalRoom.prototype.mrFeesthalCheck=async function(nu=Date.now()){
 const d=this.data;
 if(!d||d.mrFeesthal===false)return false;
 if(d.game&&d.game.id!=="podium")return false;
 if(this.connectedIds().length<2)return false;
 const laatsteBot=d.mrFeesthalLaatste||0;
 const chat=d.chat||[];
 const laatsteChat=chat.length?chat[chat.length-1].at||0:0;
 // Niet spammen: eerste starter pas als de lobby even staat,
 // daarna hooguit elke 5 minuten en alleen als de chat stil is.
 if(!laatsteBot&&nu-(d.createdAt||nu)<45000)return false;
 if(laatsteBot&&nu-laatsteBot<5*60*1000)return false;
 if(laatsteChat&&nu-laatsteChat<90*1000)return false;
 const sleutel=rzFeestSleutel(new Date(nu));
 const pool=[...(RZ_FEEST_STARTERS[sleutel]||[]),...RZ_STARTERS];
 let idx=Number.isInteger(d.mrFeesthalIndex)?d.mrFeesthalIndex:0;
 const tekst=pool[idx%pool.length];
 d.mrFeesthalIndex=idx+1;
 d.mrFeesthalLaatste=nu;
 this.mrFeesthalSay(tekst);
 await this.save();
 return true;
};

const rzBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 if(p&&(p.type==="mrFeesthalCheck"||p.type==="mrFeesthalToggle")){
  await this.ready;
  const id=ws.deserializeAttachment()?.id;
  const me=this.data?.players?.[id];
  if(!me)return;
  if(p.type==="mrFeesthalToggle"){
   if(!me.host)return;
   this.data.mrFeesthal=p.value!==false;
   if(this.data.mrFeesthal)this.data.mrFeesthalLaatste=Date.now()-4*60*1000;
   await this.commit();
   return;
  }
  // Alleen de host-client tikt de bot aan; de server bewaakt
  // cooldown, spelstand en schakelaar.
  if(me.host)await this.mrFeesthalCheck();
  return;
 }
 return rzBaseHandle.call(this,ws,raw);
};

const rzBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=rzBaseState.call(this,viewerId);
 m.mrFeesthal=this.data?.mrFeesthal!==false;
 return m;
};

function rondeZClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 const st=document.createElement("style");st.id="rzStijl";
 st.textContent=`
 /* Topbalk zonder code: alleen home/geluid/trillen/fullscreen/kruisje.
    De code staat al groot in de lobbykaart eronder. */
 html body #codeBar #cbCode{display:none!important}
 html body #codeBar{justify-content:flex-end!important;gap:6px!important}
 html body #codeBar #lqStartKnop{margin-right:auto!important}
 /* Warm welkom + echt 2 schermen: scherm 1 alleen welkom,
    code/Deel/QR, spelkeuze/avond en compacte banner.
    Spelers/scores staan aan tafel/podium; instellingen in Leader. */
 #rzWelkom{padding:14px 16px 4px;text-align:center}
 #rzWelkom h2{margin:0;font-size:clamp(24px,7vw,34px);line-height:1.08}
 #rzWelkom p{margin:6px 0 0;opacity:.92}
 html body.ru-lobby #panel-home>.es-segment,
 html body.ru-lobby #panel-home>.es-pane,
 html body.ru-lobby #panel-home>#rbVoor{display:none!important}
 html body.ru-lobby #rnFeest{padding:8px 12px!important}
 /* Code één keer: groot op scherm 1, niet nog eens in tafelblad. */
 html body.ru-lobby #lqTafelBlad .lq-tafelcode,
 html body.ru-lobby #lqTafelBlad #lqTafelCode{display:none!important}
 /* Feestdagbanner zonder vraag/groet-knoppen */
 html body #rnFeest .rn-knoppen{display:none!important}
 /* Startscherm privé: join alleen na tik op kamercode-knop
    of via een echte join-link. */
 html body:not(.rz-join-open) #setup #joinBox{display:none!important}
 .rz-verberg{display:none!important}
 /* Henk de Hausmeister-schakelaar in Leader */
 #rzBot{display:flex;gap:10px;align-items:center;justify-content:space-between;
  padding:12px 14px;border-radius:14px;margin:10px 0;
  border:1px solid rgba(255,255,255,.22)}
 #rzBot button{min-height:44px;white-space:nowrap}
 /* Echte visuele tafel terug als hart van het lobby-onder-scherm:
    ovaal blad, stoelen rondom, code in het midden. */
 html body.ru-lobby #lqTafelKaart{display:flex!important;flex-direction:column!important;
  min-height:calc(var(--app-hoogte,100svh) - 245px)!important}
 html body.ru-lobby #lqTafel{flex:1 1 auto!important;
  height:auto!important;min-height:430px!important;
  margin:34px 2px 18px!important;overflow:visible!important}
 html body.ru-lobby #lqTafelBlad{left:20%!important;right:20%!important;
  top:23%!important;bottom:23%!important;border-radius:50%!important}
 html body.ru-lobby .lq-stoel{width:min(92px,26%)!important;z-index:3!important}
 html body.ru-lobby .lq-label{max-width:92px!important}
 html body.ru-lobby #lqTafel.lq-veel .lq-stoel{width:76px!important}
 html body.ru-lobby #lqTafel.lq-veel .lq-label{max-width:78px!important}
 @media (max-height:700px){
  html body.ru-lobby #lqTafel{min-height:390px!important;margin-top:28px!important}
 }
 `;
 document.head.appendChild(st);

 // Privé start: onthouden code wissen en veld leeg houden,
 // tenzij de speler via een join-link binnenkomt.
 function priveStart(){
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  const params=new URLSearchParams(location.search||"");
  const viaLink=/^[A-HJ-NP-Z]{4}$/.test((params.get("kamer")||params.get("code")||"").toUpperCase());
  const veld=$("roomcode");
  if(veld&&!viaLink&&document.body.hasAttribute("data-inroom")===false){
   // Alleen wissen zolang de gebruiker zelf nog niets typte.
   if(!veld.dataset.rzGetypt)veld.value="";
  }
  if(viaLink)document.body.classList.add("rz-join-open");
  const kop=document.querySelector("#joinBox h2");
  if(kop)kop.textContent="Kamercode invoeren";
  const join=$("join");
  if(join)join.textContent="Meedoen";
 }
 const veld=$("roomcode");
 veld?.addEventListener?.("input",()=>{veld.dataset.rzGetypt="1"});
 const toon=$("showJoin");
 if(toon&&!toon.dataset.rz){
  toon.dataset.rz="1";
  toon.addEventListener("click",()=>{
   document.body.classList.add("rz-join-open");
   $("joinBox")?.classList.remove("hidden");
   setTimeout(()=>$("roomcode")?.focus?.(),80);
  });
 }
 priveStart();

 // Lobby opruimen: geen lege balk boven Kies een spel en geen
 // tafelkaart die "Verbinden..." zegt terwijl we verbonden zijn.
 function lobbySchoon(){
  const home=$("panel-home");
  if(home&&!$("rzWelkom")){
   const w=document.createElement("div");w.id="rzWelkom";
   w.innerHTML=`<h2>Welkom aan tafel 🍺</h2>
    <p>Schuif aan, deel de code en kies samen een spel.</p>`;
   home.prepend(w);
  }
  if(home){
   qsa(":scope > .card,:scope > section,:scope > div",home).forEach(el=>{
    if(el.id==="lqTafelKaart"||el.id==="rnFeest"||el.id==="uxKiesSpel")return;
    const tekst=(el.textContent||"").trim();
    const heeftKnop=!!el.querySelector("button,input,select");
    if(!tekst&&!heeftKnop)el.classList.add("rz-verberg");
    else if(el.classList.contains("rz-verberg")&&tekst)
     el.classList.remove("rz-verberg");
   });
  }
  const hint=$("lqTafelHint");
  const verbonden=document.body.hasAttribute("data-inroom");
  if(hint&&verbonden&&/Verbinden met de kamer/.test(hint.textContent||"")){
   hint.textContent="Iedereen die binnenkomt, schuift hier aan.";
   $("lqTafelKaart")?.classList.remove("lq-laden");
   const sub=$("lqTafelSub");
   if(sub&&/Verbinden/.test(sub.textContent||""))
    sub.textContent="Aan tafel";
  }
  // Bannerknoppen ook echt uit de DOM halen als ze nog bestaan.
  qsa("#rnVraag,#rnGroet").forEach(b=>b.remove());
  // Tafelkaart altijd zichtbaar in lobby-home, onder join/spelkeuze.
  const tafelKaart=$("lqTafelKaart");
  if(home&&tafelKaart&&tafelKaart.parentElement===home){
   tafelKaart.classList.remove("rz-verberg","hidden");
   const anker=$("rbVoor")||$("avondKaart")||$("uxKiesSpel");
   if(anker&&anker.parentElement===home&&
      tafelKaart.compareDocumentPosition(anker)&Node.DOCUMENT_POSITION_FOLLOWING)
    anker.after(tafelKaart);
  }
 }
 lobbySchoon();

 // Henk de Hausmeister-schakelaar in Leader (alleen host kan wijzigen;
 // niet-hosts zien de stand, knop uitgeschakeld).
 function botSchakelaar(){
  const kaart=document.querySelector("#panel-admin .card");
  if(!kaart)return;
  let rij=$("rzBot");
  if(!rij){
   rij=document.createElement("div");rij.id="rzBot";
   rij.innerHTML=`<span><b>Henk de Hausmeister</b><br>
    <span class="hint">Huisbaas-bot die droogjes af en toe een
    gespreksstarter in de chat zet. Niet tijdens een spel.</span></span>
    <button type="button" id="rzBotKnop" aria-pressed="true">Aan</button>`;
   kaart.appendChild(rij);
   $("rzBotKnop").onclick=()=>{
    const aan=$("rzBotKnop").getAttribute("aria-pressed")!=="true";
    if(typeof send==="function")send("mrFeesthalToggle",{value:aan});
   };
  }
  const aan=typeof state==="undefined"||!state||state.mrFeesthal!==false;
  const knop=$("rzBotKnop");
  if(knop){
   knop.textContent=aan?"Aan ✓":"Uit";
   knop.setAttribute("aria-pressed",aan?"true":"false");
   knop.disabled=!document.body.hasAttribute("data-host");
   knop.title=knop.disabled?"Alleen de partyleader kan dit wijzigen":"";
  }
 }
 botSchakelaar();

 // Host-client tikt periodiek; server beslist of Henk de Hausmeister
 // iets zegt (cooldown, alleen lobby/podium, chat stil).
 setInterval(()=>{
  priveStart();lobbySchoon();botSchakelaar();
  if(document.hidden)return;
  if(!document.body.hasAttribute("data-host"))return;
  if(!document.body.hasAttribute("data-inroom"))return;
  if(document.body.hasAttribute("data-ingame"))return;
  if(typeof send==="function")send("mrFeesthalCheck");
 },30000);
}
const RONDE_Z_JS="("+rondeZClient.toString()+")();";
// ============================================================
// FEESTHAL ronde AA (scriptversie av): scherp dooritereren.
// Audit-fixes: hostovername in buitenste laag (elk bericht,
// alarm en leave telt), timerloze fases lopen door als host
// weg is, tekenaar-respijt, live lijnsegmenten tijdens het
// tekenen, uitleg-overlay waarschuwt dat de klok doorloopt.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

FeesthalRoom.prototype.aaHostCheck=async function(senderId){
 const d=this.data;if(!d?.players)return false;
 const host=d.players[d.hostId];
 if(host?.connected){if(d.hostGoneAt)d.hostGoneAt=null;return false}
 if(!d.hostGoneAt){d.hostGoneAt=Date.now();if(!d.origHostId)d.origHostId=d.hostId}
 if(Date.now()-d.hostGoneAt<=90000)return false;
 const next=this.connectedIds().find(x=>x!==d.hostId);
 if(!next)return false;
 if(!d.origHostId)d.origHostId=d.hostId;
 d.hostId=next;d.hostAuto=true;d.hostGoneAt=null;
 for(const p of Object.values(d.players))p.host=p.id===next;
 this.meerSay?.(`${d.players[next].name} is nu partyleider (de vorige was weg).`);
 await this.commit();
 return true;
};

FeesthalRoom.prototype.aaTimerloos=async function(){
 const d=this.data,g=d?.game;if(!g)return false;
 const hostWeg=!d.players[d.hostId]?.connected;
 // Laatste ronde onthuld + host weg: toch naar podium.
 if(hostWeg&&g.revealed&&(g.id==="pano"||g.id==="draw")&&!g.autoNextAt){
  g.autoNextAt=Date.now()+10000;await this.commit();return true;
 }
 // Mr White eliminatie/einde zonder host: plan auto-doorgaan.
 if(hostWeg&&g.id==="mrwhite"&&(g.mrFase==="eliminatie"||g.mrFase==="einde")&&!g.aaVerderAt){
  g.aaVerderAt=Date.now()+8000;
  await this.ctx.storage.setAlarm(g.aaVerderAt);
  await this.save();this.broadcast();
  return true;
 }
 return false;
};

FeesthalRoom.prototype.aaMrVerder=function(){
 const g=this.data?.game;if(!g||g.id!=="mrwhite")return false;
 delete g.aaVerderAt;
 if(g.mrFase==="eliminatie"){
  const win=this.mrWinCheck?.(g);
  if(win)this.mrEindePartij(g,win);
  else{g.hintRonde++;this.mrNaarHints(g)}
  return true;
 }
 if(g.mrFase==="einde"){
  if(this.goalDone()||g.round+1>=this.roundsFor("mrwhite"))this.makePodium();
  else if(this.connectedIds().length<4){
   this.data.game=null;this.data.gameStarted=false;
   this.mrFeesthalSay?.("🧹 Henk de Hausmeister: Mr White heeft minstens 4 spelers nodig. Nodig nog iemand uit aan tafel!");
  }else this.mrWoord(g.round+1);
  return true;
 }
 return false;
};

const aaBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 const id=ws.deserializeAttachment()?.id;
 // Tekenaar terug binnen respijt: verloren tijd teruggeven.
 const g0=this.data?.game;
 if(id&&g0?.id==="draw"&&g0.drawerId===id&&g0.drawerGoneAt){
  const delta=Date.now()-g0.drawerGoneAt;
  if(g0.endsAt)g0.endsAt+=delta;
  if(g0.keuzeTot)g0.keuzeTot+=delta;
  delete g0.drawerGoneAt;
  this.meerSay?.("✎ De tekenaar is terug, de klok loopt weer.");
  await this.commit();
 }
 await this.aaHostCheck(id);
 // Live lijnsegmenten: alleen broadcast, niet opslaan.
 if(p?.type==="drawSegment"){
  const g=this.data?.game,me=this.data?.players?.[id];
  if(!me||g?.id!=="draw"||g.phase!=="playing"||g.revealed||id!==g.drawerId||g.pausedAt)return;
  const now=Date.now();
  this.aaSeg=this.aaSeg||{};
  if(now-(this.aaSeg[id]||0)<60)return;
  this.aaSeg[id]=now;
  const pts=(Array.isArray(p.stroke?.points)?p.stroke.points.slice(0,12):[])
   .filter(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(n=>Number.isFinite(n)&&n>=0&&n<=1))
   .map(pt=>[Math.round(pt[0]*1000)/1000,Math.round(pt[1]*1000)/1000]);
  if(pts.length<2)return;
  const stroke={playerId:id,live:true,
   color:/^#[0-9a-fA-F]{6}$/.test(p.stroke?.color||"")?p.stroke.color:"#202331",
   width:clamp(p.stroke?.width,1,18,4),points:pts};
  this.broadcast({type:"drawStroke",stroke,exceptId:id});
  return;
 }
 const uit=await aaBaseHandle.call(this,ws,raw);
 await this.aaTimerloos();
 return uit;
};

const aaBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 await this.ready;
 const id=ws.deserializeAttachment()?.id;
 await aaBaseLeave.call(this,ws);
 const g=this.data?.game;
 if(g?.id==="draw"&&g.phase==="playing"&&!g.revealed&&g.drawerId===id
    &&!this.data.players[id]?.connected&&!g.drawerGoneAt){
  g.drawerGoneAt=Date.now();
  this.meerSay?.("✎ De tekenaar is even weg. We wachten 25 seconden…");
  await this.ctx.storage.setAlarm(Math.min(g.endsAt||Infinity,g.drawerGoneAt+25000));
  await this.save();this.broadcast();
 }
 await this.aaHostCheck(id);
 await this.aaTimerloos();
};

const aaBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game,now=Date.now();
 if(g?.id==="draw"&&g.drawerGoneAt&&!g.revealed){
  if(this.data.players[g.drawerId]?.connected){
   const delta=now-g.drawerGoneAt;
   if(g.endsAt)g.endsAt+=delta;
   if(g.keuzeTot)g.keuzeTot+=delta;
   delete g.drawerGoneAt;
   await this.commit();return;
  }
  if(now>=g.drawerGoneAt+25000){
   delete g.drawerGoneAt;
   this.meerSay?.("✎ De tekenaar bleef weg, dus deze ronde wordt onthuld.");
   await this.revealCurrent();
   if(g.revealed&&!g.autoNextAt)g.autoNextAt=now+10000;
   await this.commit();return;
  }
  await this.ctx.storage.setAlarm(g.drawerGoneAt+25000);
  return;
 }
 if(g?.id==="mrwhite"&&g.aaVerderAt&&now>=g.aaVerderAt-500){
  if(this.aaMrVerder()){await this.commit();return}
 }
 await this.aaHostCheck(null);
 return aaBaseAlarm.call(this);
};

function rondeAAClient(){
 const $=id=>document.getElementById(id);
 // Live lijnsegmenten: punten bundelen tot één polyline per
 // ~80 ms (max 12), afgerond op 3 decimalen. Scheelt ~2/3
 // van de berichten en maakt de live lijn vloeiender.
 let actiefId=null,buffer=[],laatsteFlush=0,flushTimer=null;
 const rond=p=>[Math.round(p[0]*1000)/1000,Math.round(p[1]*1000)/1000];
 const flushSegment=()=>{
  flushTimer=null;
  if(buffer.length<2){buffer=[];return}
  laatsteFlush=Date.now();
  if(typeof send==="function")send("drawSegment",{stroke:{
   points:buffer.slice(0,12),color:$("drawColor")?.value||"#202331",
   width:Number($("drawWidth")?.value||4)}});
  buffer=[buffer[buffer.length-1]];
 };
 document.addEventListener("pointerdown",e=>{
  if(e.target?.id!=="drawCanvas"||actiefId!==null)return;
  actiefId=e.pointerId;
  const r=e.target.getBoundingClientRect();
  buffer=[rond([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height])];
 },true);
 document.addEventListener("pointermove",e=>{
  if(e.pointerId!==actiefId||e.target?.id!=="drawCanvas")return;
  const r=e.target.getBoundingClientRect();
  const p=rond([Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),
           Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]);
  const vorig=buffer[buffer.length-1];
  if(vorig&&Math.hypot(p[0]-vorig[0],p[1]-vorig[1])<.004)return;
  buffer.push(p);
  const nu=Date.now();
  if(buffer.length>=12||nu-laatsteFlush>=80)flushSegment();
  else if(!flushTimer)flushTimer=setTimeout(flushSegment,80-(nu-laatsteFlush));
 },true);
 const stop=e=>{
  if(e.pointerId!==actiefId)return;
  if(flushTimer){clearTimeout(flushTimer);flushTimer=null}
  flushSegment();
  actiefId=null;buffer=[];
 };
 document.addEventListener("pointerup",stop,true);
 document.addEventListener("pointercancel",stop,true);

 // Uitleg-overlay: eerlijk melden dat de klok doorloopt.
 setInterval(()=>{
  if(document.hidden)return;
  const ov=document.querySelector(".rj-overlay .rj-kaart");
  if(!ov||ov.querySelector(".aa-klok"))return;
  const g=typeof state!=="undefined"?state?.game:null;
  if(!g?.endsAt||g.revealed)return;
  const d=document.createElement("p");
  d.className="aa-klok";d.style.cssText="font-weight:900;color:#fbbf24";
  const tick=()=>{
   const rest=Math.max(0,Math.ceil((g.endsAt-Date.now())/1000));
   d.textContent="⏰ Let op: de klok loopt door — nog "+rest+" seconden.";
  };
  tick();
  const knop=ov.querySelector("button");
  if(knop)knop.before(d);else ov.appendChild(d);
  const iv=setInterval(()=>{
   if(!document.body.contains(d)){clearInterval(iv);return}
   tick();
  },500);
 },1000);
}
const RONDE_AA_JS="("+rondeAAClient.toString()+")();";
// ============================================================
// FEESTHAL ronde AB (scriptversie aw): scherp dooritereren.
// - Teken-bandbreedte: volledige tekening gaat alleen mee in
//   state als de strokes-versie voor die socket nieuw is.
//   Foute gokken sturen dus geen hele tekening meer rond.
// - Opslag: save-keten schrijft nog één keer per save
//   (was 5x; secret-merges gebeuren vóór de basis-save).
// - Henk de Hausmeister is de botnaam (ronde Z hernoemd).
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function abStrokesSignatuur(strokes){
 let h=2166136261>>>0;
 const meng=n=>{h^=(n|0);h=Math.imul(h,16777619)>>>0};
 meng((strokes||[]).length);
 for(const st of strokes||[]){
  meng(st.fill?7:3);meng(Math.round((st.width||4)*10));
  const kleur=String(st.color||st.fill||"");
  for(let i=0;i<kleur.length;i++)meng(kleur.charCodeAt(i));
  const pts=st.points||[];meng(pts.length);
  for(const pt of pts){meng(Math.round(pt[0]*1000));meng(Math.round(pt[1]*1000))}
 }
 return h;
}

const abBaseBroadcast=FeesthalRoom.prototype.broadcast;
FeesthalRoom.prototype.broadcast=function(extra){
 if(extra?.exceptId){
  const {exceptId,...bericht}=extra;
  for(const ws of this.ctx.getWebSockets()){
   if(ws.deserializeAttachment()?.id===exceptId)continue;
   try{ws.send(JSON.stringify(bericht))}catch(e){}
  }
  return;
 }
 if(extra)return abBaseBroadcast.call(this,extra);
 const g=this.data?.game;
 const versie=g?.id==="draw"?abStrokesSignatuur(this.strokes):null;
 this._abVerstuurd=this._abVerstuurd||new WeakMap();
 for(const ws of this.ctx.getWebSockets()){
  try{
   const m=this.stateMessage(ws.deserializeAttachment()?.id);
   if(m.game?.id==="draw"){
    m.game.strokesVersie=versie;
    if(this._abVerstuurd.get(ws)===versie){
     delete m.game.strokes;
     m.game.strokesOngewijzigd=true;
    }else this._abVerstuurd.set(ws,versie);
   }
   ws.send(JSON.stringify(m));
  }catch(e){}
 }
};


function rondeABClient(){
 // Strokes-merge: server laat de tekening weg als ze voor
 // deze socket ongewijzigd is; zet de vorige terug vóór de
 // rest van de render-keten ermee aan de slag gaat.
 let vorigeStrokes=null,vorigeSleutel=null;
 const basis=typeof renderState==="function"?renderState:null;
 if(basis){
  renderState=function(d){
   try{
    const g=d?.game;
    if(g?.id==="draw"){
     const sleutel=(g.round??"")+"|"+(g.drawerId||"");
     if(Array.isArray(g.strokes)){
      vorigeStrokes=g.strokes;vorigeSleutel=sleutel;
     }else if(g.strokesOngewijzigd&&vorigeStrokes&&vorigeSleutel===sleutel){
      g.strokes=vorigeStrokes;
     }else if(!Array.isArray(g.strokes)){
      g.strokes=[];
     }
    }else{vorigeStrokes=null;vorigeSleutel=null}
   }catch(e){}
   return basis(d);
  };
 }
 // Street View-status in Leader: eerlijk tonen of echte
 // Street View actief is of dat er nog een sleutel nodig is.
 let svStatus=null;
 const svInfo=()=>{
  const kaart=document.querySelector("#panel-admin .card");
  if(!kaart||document.getElementById("abStreetview"))return;
  const rij=document.createElement("div");rij.id="abStreetview";
  rij.innerHTML="<span><b>Echte Street View</b><br>"+
   '<span class="hint" id="abStreetviewTekst">Controleren…</span></span>';
  kaart.appendChild(rij);
  const zet=tekst=>{const el=document.getElementById("abStreetviewTekst");if(el)el.textContent=tekst};
  if(svStatus!==null){zet(svStatus);return}
  fetch("/api/streetview-config").then(r=>r.json()).then(d=>{
   svStatus=d.route==="js"?
    "Actief via Maps JavaScript API: dekking wordt per plek gecontroleerd, zonder dekking valt het spel terug op de 360°-foto.":
    d.route==="embed"?
    "Actief via Google Street View (Embed): je kunt door straten lopen waar Google dekking heeft.":
    "Nog niet actief: Frank kan een Google Maps API-sleutel in de Worker zetten (GOOGLE_MAPS_API_KEY, eventueel STREETVIEW_ROUTE=js). Tot dan spelen we met 360°-foto's.";
   zet(svStatus);
  }).catch(()=>zet("Status onbekend; 360°-foto's blijven werken."));
 };
 const svKlok=setInterval(()=>{
  if(document.hidden)return;
  svInfo();
  if(document.getElementById("abStreetview")&&svStatus!==null)clearInterval(svKlok);
 },1500);svInfo();
}
const RONDE_AB_JS="("+rondeABClient.toString()+")();";
// ============================================================
// RONDE AC — alarmen centraal (nooit meer wissen door een volgende
// commit), timerloze fases door via onAlarm, verborgen lobby-
// functies terug in Leader "Kamer & spelers", ready compact,
// Henk als lobby-toast, startfouten als toast, lobby rustiger,
// één uitgang, code kopieerbaar, panoGeladen alleen bij klokstart.
// Alleen Franks 3 spellen: Waar ben ik? / Teken & Raad / Mr White.
// ============================================================

// ---------- SERVER: één centrale alarmplanning ----------
function acAlarmMomenten(room,nu=Date.now()){
 const d=room.data||{},g=d.game;
 if(!g||g.pausedAt)return[];
 const uit=[];
 const voeg=t=>{if(Number.isFinite(t)&&t>0)uit.push(t)};
 // Timerloze fases die al ingepland staan (ronde-aa): deze werden
 // vroeger door de eerstvolgende commit gewist omdat syncAlarm ze
 // niet kende. Nu staan ze centraal in de planning.
 voeg(g.aaVerderAt);
 if(g.drawerGoneAt)voeg(g.drawerGoneAt+25000);
 if(g.revealed)voeg(g.autoNextAt);
 if(g.phase==="playing"&&!g.revealed){
  // Waar ben ik?: klok start uiterlijk als de laadbuffer om is,
  // ook als niemand panoGeladen stuurt.
  if(g.id==="pano"&&!g.klokGestart)voeg(g.laadTot);
  voeg(g.endsAt);
  voeg(g.nextClueAt);
  if(g.id==="draw"&&Number.isFinite(g.endsAt)&&Number.isFinite(g.startedAt)){
   for(const deel of [0.5,0.75]){
    const moment=g.startedAt+(g.endsAt-g.startedAt)*deel;
    if(moment>nu+250)voeg(moment);
   }
  }
 }
 // Hostovername na respijt hoort ook in de planning, anders wacht
 // een timerloze fase eeuwig op een host die weg is.
 if(d.hostGoneAt)voeg(d.hostGoneAt+90001);
 return uit;
}
function acHostWeg(room){
 const d=room.data||{};
 const host=Object.values(d.players||{}).find(p=>p.host);
 return !host||!host.connected;
}
const acSyncAlarmVorig=FeesthalRoom.prototype.syncAlarm;
FeesthalRoom.prototype.syncAlarm=async function(){
 const momenten=acAlarmMomenten(this);
 if(!momenten.length){
  try{await this.ctx.storage.deleteAlarm()}catch(e){}
  return;
 }
 const eerst=Math.min(...momenten);
 try{await this.ctx.storage.setAlarm(Math.max(eerst,Date.now()+100))}catch(e){}
};
// Pano-klok starten als iedereen geladen is of de buffer om is.
// Retourneert true alleen bij de overgang klokGestart false->true.
function acPanoKlokStart(room,nu=Date.now()){
 const g=room.data?.game;
 if(!g||g.id!=="pano"||g.phase!=="playing"||g.revealed||g.klokGestart)return false;
 const deelnemers=Object.values(room.data.players||{}).filter(p=>p.connected&&
  !(g.participants&&!g.participants.includes(p.id)));
 const iedereen=deelnemers.length>0&&deelnemers.every(p=>g.geladen?.[p.id]);
 if(!iedereen&&nu<(g.laadTot||0))return false;
 const resterend=Math.max(5000,(g.endsAt||nu)-Math.max(nu,g.laadTot||nu));
 g.klokGestart=true;
 g.endsAt=nu+resterend;
 return true;
}
const acOnAlarmVorig=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 const g=this.data?.game;
 if(!g||g.pausedAt){await this.syncAlarm();return}
 const nu=Date.now();
 // Laadbuffer om: klok start via het alarm, niet pas bij een melding.
 if(acPanoKlokStart(this,nu)){await this.commit();return}
 // Timerloze fase met ingepland moment (Mr White eliminatie/einde).
 if(g.aaVerderAt&&nu>=g.aaVerderAt-250&&typeof this.aaMrVerder==="function"){
  if(this.aaMrVerder()){await this.commit();return}
 }
 // Timerloze fase zonder planning en host weg: plan hem alsnog in
 // (ronde-aa) en laat het alarm hem doorlopen.
 const timerloos=(g.id==="mrwhite"&&["eliminatie","einde"].includes(g.mrFase)&&!g.aaVerderAt)||
  (g.revealed&&["pano","draw"].includes(g.id)&&!g.autoNextAt);
 if(timerloos&&acHostWeg(this)&&typeof this.aaTimerloos==="function"){
  await this.aaTimerloos();await this.syncAlarm();return;
 }
 // Hostovername als enige vervallen moment.
 if(this.data.hostGoneAt&&nu>this.data.hostGoneAt+90000&&
    typeof this.aaHostCheck==="function"){
  if(await this.aaHostCheck(null)){await this.syncAlarm();return}
 }
 // Het alarm vuurt alleen op het vroegste geplande moment;
 // de onderliggende keten handelt hint/tekenaar/autoNext/einde af.
 await acOnAlarmVorig.call(this);
 // Na afhandeling opnieuw plannen: hintmomenten e.d. mogen de
 // echte eindtijd niet kwijtraken.
 await this.syncAlarm();
};
// panoGeladen: alleen commit/broadcast als de klok echt start.
// Elke melding was vroeger een volledige save+broadcast naar
// iedereen; bij 12 spelers 144 berichten voor één zichtbare start.
const acHandleVorig=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 let msg=null;try{msg=JSON.parse(raw)}catch(e){}
 if(msg?.type==="panoGeladen"){
  await this.ready;
  const id=ws.deserializeAttachment?.()?.id;
  const g=this.data?.game;
  if(id&&g&&g.id==="pano"&&g.phase==="playing"&&!g.revealed){
   g.geladen=g.geladen||{};
   g.geladen[id]=true;
   if(acPanoKlokStart(this))await this.commit();
  }
  return;
 }
 await acHandleVorig.call(this,ws,raw);
 // Vertrekt de laatste niet-geladen speler, dan start de klok.
 if(msg?.type==="leave"&&acPanoKlokStart(this))await this.commit();
};
const acCloseVorig=FeesthalRoom.prototype.webSocketClose;
if(acCloseVorig)FeesthalRoom.prototype.webSocketClose=async function(ws,code,reason,wasClean){
 await acCloseVorig.call(this,ws,code,reason,wasClean);
 if(acPanoKlokStart(this))await this.commit();
};

// ---------- CLIENT ----------
function rondeAcClient(){
 const acStartTijd=Date.now();
 if(!document.getElementById("acStijl")){
  const st=document.createElement("style");st.id="acStijl";
  st.textContent=`
  /* Eén uitgang: het huisje. Verlaten blijft in de DOM voor de
     bevestigingsroute, maar is niet meer zichtbaar. */
  #leave{display:none!important}
  .hero{grid-template-columns:1fr auto!important}
  #code{cursor:pointer;text-decoration:underline dotted;text-underline-offset:4px}
  /* Lobby scherm 1 rustiger en passend */
  #rzWelkom h2{font-size:clamp(22px,6vw,30px)!important;margin:2px 0 4px!important}
  #rzWelkom p{margin:0 0 8px!important;font-size:14px!important}
  #panel-home .hero{padding:10px 12px!important;margin-bottom:8px!important}
  #panel-home #rnFeest{padding:8px 12px!important;margin:0 0 8px!important}
  #panel-home .rz-kieskop{margin:10px 0 6px!important}
  #panel-home .rz-spelkeuze{gap:8px!important}
  #panel-home #avondKaart{margin-top:8px!important;padding:10px 12px!important}
  /* Scherm 2: tafel vult het scherm, acties bereikbaar */
  html body.ru-lobby #lqTafelKaart{min-height:calc(var(--app-hoogte,100svh) - 215px)!important}
  /* Ready compact: één rij, geen pre-show-blok meer */
  #rbVoor{display:none!important}
  #acReady{display:flex;align-items:center;gap:10px;margin:10px 0 0;
   padding:8px 12px;border-radius:16px;background:var(--lq-kaart,rgba(255,255,255,.08));
   border:1px solid var(--lq-rand,rgba(255,255,255,.18))}
  #acReady button{min-height:44px;padding:8px 16px;border-radius:999px;font-weight:800}
  #acReady .ac-ready-stand{flex:1;font-weight:700;font-size:14px}
  /* Toasts: Henk en startfouten, binnen gemeten breedte */
  #acToast{position:fixed;left:50%;transform:translate(-50%,16px);z-index:95;
   bottom:calc(var(--app-top,0px) + 84px);width:min(92vw,420px);
   max-width:calc(var(--app-breedte,100vw) - 24px);padding:12px 16px;border-radius:18px;
   background:var(--lq-kaart-sterk,rgba(20,16,12,.94));color:#fff;
   border:1px solid var(--lq-rand,rgba(255,255,255,.25));
   box-shadow:0 16px 40px rgba(0,0,0,.45);opacity:0;pointer-events:none;
   transition:opacity .25s ease,transform .25s ease;font-size:15px;line-height:1.35}
  #acToast.zichtbaar{opacity:1;transform:translate(-50%,0);pointer-events:auto}
  #acToast.fout{border-color:#ff8f91}
  #acToast .ac-toast-kop{font-weight:900;display:block;margin-bottom:2px}
  /* Leader: Kamer & spelers */
  #acKamerPane .card{margin:0 0 10px}
  #acKamerPane .ac-kamer-uitleg{opacity:.85;font-size:14px;margin:0 0 10px}
  @media (prefers-reduced-motion:reduce){#acToast{transition:none}}
  `;
  document.head.appendChild(st);
 }
 // --- Toast (Henk + startfouten + code gekopieerd) ---
 let acToastKlok=null,acLaatsteToast={tekst:"",tijd:0};
 function acToast(kop,tekst,opties={}){
  const sleutel=kop+"|"+tekst;
  if(acLaatsteToast.tekst===sleutel&&Date.now()-acLaatsteToast.tijd<2500)return;
  acLaatsteToast={tekst:sleutel,tijd:Date.now()};
  let el=document.getElementById("acToast");
  if(!el){el=document.createElement("div");el.id="acToast";el.setAttribute("role","status");
   document.body.appendChild(el)}
  el.className="zichtbaar"+(opties.fout?" fout":"");
  el.innerHTML="";
  const k=document.createElement("span");k.className="ac-toast-kop";k.textContent=kop;
  const t=document.createElement("span");t.textContent=tekst;
  el.append(k,t);
  el.onclick=opties.klik||null;
  el.style.cursor=opties.klik?"pointer":"default";
  clearTimeout(acToastKlok);
  acToastKlok=setTimeout(()=>{el.classList.remove("zichtbaar")},opties.duur||6000);
 }
 window.__fhToast=acToast;
 // Henk zichtbaar in de lobby, niet alleen verstopt in de chat.
 const acAddMessageVorig=addMessage;
 addMessage=function(m){
  acAddMessageVorig(m);
  const isHenk=m&&(m.id==="henk-hausmeister"||m.name==="Henk de Hausmeister");
  if(isHenk&&!document.body.dataset.ingame&&
     (!m.at||m.at>acStartTijd-5000)){
   acToast("🧹 Henk de Hausmeister",String(m.text||"").replace(/^Henk de Hausmeister hier\.\s*/,""),
    {duur:9000,klik:()=>{try{document.getElementById("esChatKnop")?.click()}catch(e){}}});
  }
 };
 // Startfouten als toast: lokale meldingen in gameNotice (bijv.
 // niet-host tikt een spel) waren in de lobby onzichtbaar.
 const acNotice=document.getElementById("gameNotice");
 if(acNotice&&window.MutationObserver){
  let vorige="";
  new MutationObserver(()=>{
   const tekst=(acNotice.textContent||"").trim();
   if(tekst&&tekst!==vorige&&!document.body.dataset.ingame){
    acToast("Dat kan nog niet",tekst,{fout:true});
   }
   vorige=tekst;
  }).observe(acNotice,{childList:true,characterData:true,subtree:true});
 }
 // Server-startfouten komen als error; ronde-o toast ze al, maar
 // als die ontbreekt of verborgen is, vangen wij ze hier op.
 const acConnectVorig=connect;
 connect=function(...args){
  const uit=acConnectVorig(...args);
  try{
   if(window.__fhPanoMeldingen)window.__fhPanoMeldingen.clear();
   socket?.addEventListener?.("message",ev=>{
    try{
     const m=JSON.parse(ev.data);
     if(m.type==="error"&&m.message){
      const ro=document.getElementById("roFout");
      if(!ro||!ro.classList.contains("zichtbaar"))
       acToast("Dat kan nog niet",String(m.message),{fout:true});
     }
    }catch(e){}
   });
  }catch(e){}
  return uit;
 };
 // --- Code kopieerbaar ---
 function acKopieerCode(){
  const code=(document.getElementById("code")?.textContent||"").trim();
  if(!code||code==="----")return;
  const klaar=()=>acToast("Kamercode gekopieerd",code+" staat op je klembord.",{duur:3500});
  if(navigator.clipboard?.writeText){
   navigator.clipboard.writeText(code).then(klaar).catch(()=>acKopieerFallback(code,klaar));
  }else acKopieerFallback(code,klaar);
 }
 function acKopieerFallback(tekst,klaar){
  try{
   const ta=document.createElement("textarea");ta.value=tekst;
   ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);
   ta.select();document.execCommand("copy");ta.remove();klaar();
  }catch(e){acToast("Kopiëren lukte niet","De code is "+tekst+".",{fout:true})}
 }
 const acCodeEl=document.getElementById("code");
 if(acCodeEl){
  acCodeEl.title="Tik om de kamercode te kopiëren";
  acCodeEl.setAttribute("role","button");acCodeEl.tabIndex=0;
  acCodeEl.addEventListener("click",acKopieerCode);
  acCodeEl.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();acKopieerCode()}});
 }
 const acCopyKnop=document.getElementById("copy");
 if(acCopyKnop){acCopyKnop.textContent="Kopieer code";
  acCopyKnop.addEventListener("click",e=>{e.stopPropagation();acKopieerCode()})}
 // --- Ready compact in lobby scherm 1 ---
 function acReadyBalk(){
  const home=document.getElementById("panel-home");
  if(!home||document.getElementById("acReady"))return;
  const balk=document.createElement("div");balk.id="acReady";
  balk.innerHTML='<span class="ac-ready-stand">Klaar om te beginnen?</span>'+
   '<button type="button" id="acReadyKnop">Ik ben klaar</button>';
  const avond=document.getElementById("avondKaart")||document.getElementById("uxKiesSpel");
  if(avond)avond.after(balk);else home.appendChild(balk);
  balk.querySelector("#acReadyKnop").onclick=()=>{
   const ik=(state?.players||[]).find(p=>p.id===playerId);
   send("rbReady",{value:!state?.rb?.ready?.[playerId]});
  };
 }
 // --- Leader: Kamer & spelers ---
 function acKamerPane(){
  const admin=document.getElementById("panel-admin");
  if(!admin||document.getElementById("acKamerPane"))return;
  const menu=admin.querySelector(".rs-menu");
  if(!menu)return;
  const knop=document.createElement("button");
  knop.type="button";knop.className="rs-menu-knop";knop.id="acKamerKnop";
  knop.innerHTML="<strong>Kamer &amp; spelers</strong><span>Wie er aan tafel zit, kamer op slot, Henk en Street View</span>";
  menu.appendChild(knop);
  const pane=document.createElement("div");
  pane.id="acKamerPane";pane.className="es-pane hidden";
  pane.innerHTML='<p class="ac-kamer-uitleg">Alles van de kamer op één plek: spelers beheren, de kamer op slot zetten en de extra\'s aan of uit.</p>'+
   '<div id="acKamerInhoud"></div>';
  admin.appendChild(pane);
  const inhoud=pane.querySelector("#acKamerInhoud");
  // Verborgen lobbykaarten hierheen verhuizen (ids blijven werken):
  // spelers met kick/overdragen, stand, alltime en kamer-op-slot.
  for(const id of ["players","scores","lbList","ftKaart"]){
   const el=document.getElementById(id);
   const kaart=el?.closest?.(".card")||el;
   if(kaart&&kaart!==admin)inhoud.appendChild(kaart);
  }
  const verhuisExtra=()=>{
   for(const id of ["rzBot","abStreetview"]){
    const el=document.getElementById(id);
    if(el&&el.parentElement!==inhoud)inhoud.appendChild(el);
   }
  };
  verhuisExtra();
  if(window.MutationObserver){
   let wacht=null;
   new MutationObserver(()=>{
    clearTimeout(wacht);wacht=setTimeout(verhuisExtra,300);
   }).observe(admin,{childList:true});
  }
  knop.onclick=()=>{
   menu.classList.add("hidden");
   admin.querySelectorAll(".es-pane").forEach(p=>p.classList.add("hidden"));
   pane.classList.remove("hidden");
   const terug=admin.querySelector(".rs-terug");
   if(terug)terug.classList.remove("hidden");
   const kop=admin.querySelector(".rs-kop");
   if(kop)kop.textContent="Kamer & spelers";
   verhuisExtra();
  };
  menu.querySelectorAll(".rs-menu-knop:not(#acKamerKnop)").forEach(b=>
   b.addEventListener("click",()=>pane.classList.add("hidden")));
  admin.querySelector(".rs-terug")?.addEventListener("click",()=>
   pane.classList.add("hidden"));
 }
 // Ready-stand + balk bijwerken vanuit state.
 const acRenderStateVorig=renderState;
 renderState=function(d){
  acRenderStateVorig(d);
  try{
   acReadyBalk();acKamerPane();
   const balk=document.getElementById("acReady");
   if(balk){
    const spelers=(d.players||[]).filter(p=>!p.publiek);
    const ready=d.rb?.ready||{};
    const klaar=spelers.filter(p=>ready[p.id]);
    const ik=spelers.find(p=>p.id===playerId);
    const stand=balk.querySelector(".ac-ready-stand");
    const knop=balk.querySelector("#acReadyKnop");
    if(stand)stand.textContent=klaar.length
     ?"✅ "+klaar.length+" van "+spelers.length+" klaar"+
       (klaar.length<spelers.length?" · wacht op "+
        spelers.filter(p=>!ready[p.id]).map(p=>p.name).join(", "):" · iedereen klaar!")
     :"Klaar om te beginnen?";
    if(knop)knop.textContent=ready[playerId]?"Toch niet klaar":"Ik ben klaar";
    balk.style.display=d.game?"none":"";
   }
  }catch(e){}
 };
 acReadyBalk();acKamerPane();
}

const RONDE_AC_JS="("+rondeAcClient.toString()+")();";
// ============================================================
// RONDE AD — P0-herstel na Franks screenshots (28-12 avond):
// 1. Spelweergave liep vast: één throw in de lange render-
//    wrapperketen stopte alles (ook de lobbytafel). Nu vangt
//    de buitenste laag fouten op, herstelt automatisch en
//    toont nooit meer het vastloop-scherm als eerste reactie.
// 2. Lobby: spelers altijd zichtbaar (eigen strip + stoelen),
//    tab-state klopt met het zichtbare paneel, één uitgang.
// 3. Teken & Raad: koppen/hostknoppen/score zonder overlap,
//    canvas groot, zoomknoppen compact.
// Alleen Franks 3 spellen.
// ============================================================
function rondeAdClient(){
 const $=id=>document.getElementById(id);
 if(!$("adStijl")){
  const st=document.createElement("style");st.id="adStijl";
  st.textContent=`
  #leave{display:none!important}
  /* Lobby: wie zit er in de kamer, altijd zichtbaar */
  #adSpelers{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;padding:10px 12px;
   border-radius:16px;background:var(--lq-kaart,rgba(255,255,255,.08));
   border:1px solid var(--lq-rand,rgba(255,255,255,.18))}
  #adSpelers .ad-kop{flex:1 1 100%;font-weight:900;font-size:14px}
  #adSpelers .ad-speler{display:flex;align-items:center;gap:7px;padding:5px 10px 5px 5px;
   border-radius:999px;background:rgba(0,0,0,.28);font-weight:750;font-size:14px}
  #adSpelers .ad-speler svg{width:30px;height:30px}
  #adSpelers .ad-weg{opacity:.55}
  #adSpelers .ad-dot{width:9px;height:9px;border-radius:50%;background:#4ade80;flex:none}
  #adSpelers .ad-weg .ad-dot{background:#f87171}
  /* Teken & Raad: geen overlap, canvas is de baas */
  html body[data-ingame] #gameContent{display:flex;flex-direction:column;min-height:0}
  html body[data-ingame] #vbStrip{flex:none!important;display:flex!important;
   flex-direction:column!important;gap:4px;margin:0 0 4px}
  html body[data-ingame] #vbStrip .vb-host{display:flex;gap:6px;margin:0}
  html body[data-ingame] #vbStrip .vb-host button{flex:1;min-height:40px!important;
   padding:5px 8px;font-size:13px;white-space:nowrap}
  html body[data-ingame] .es-spelkop{flex:none!important;min-height:26px;
   display:flex;align-items:center;gap:8px;margin:0 0 4px}
  html body[data-ingame] .es-spelkop .eyebrow{flex:1;min-width:0;overflow:hidden;
   text-overflow:ellipsis;white-space:nowrap}
  html body[data-ingame] .es-spelkop .live-score{flex:none;margin:0}
  html body[data-ingame] #gameContent>*{flex:none!important}
  html body[data-ingame] .ri-canvaswrap{flex:1 1 0!important;
   min-height:180px!important}
  html body[data-ingame] #drawCanvas{max-height:none!important;height:100%!important}
  html body[data-ingame] .rj-banner,html body[data-ingame] .rj-stappen{display:none!important}
  html body[data-ingame] .ri-feed{min-height:0!important}
  html body[data-ingame] .ri-zoom button{width:36px!important;height:36px!important;
   min-height:36px!important;font-size:16px;opacity:.92}
  html body[data-ingame] .ri-feed{max-height:72px!important;flex:none}
  html body[data-ingame] .ri-palet{margin:4px 0;gap:5px}
  html body[data-ingame] .ri-palet button{width:36px;height:36px;min-height:36px}
  html body[data-ingame] #drawCanvas{touch-action:none}
  `;
  document.head.appendChild(st);
 }
 // ---------- Lobby-spelers + stoelen + tab ----------
 function adLobby(d){
  const home=$("panel-home");
  const spelers=(d?.players||[]).slice(0,12);
  if(home&&spelers.length&&!d.game){
   let strip=$("adSpelers");
   if(!strip){
    strip=document.createElement("div");strip.id="adSpelers";
    const welkom=$("rzWelkom");
    if(welkom&&welkom.parentElement===home)welkom.after(strip);
    else home.prepend(strip);
   }
   strip.innerHTML='<span class="ad-kop">👥 Aan tafel ('+spelers.length+')</span>'+
    spelers.map(p=>{
     const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
      ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
     return '<span class="ad-speler'+(p.connected?"":" ad-weg")+'">'+
      (a&&typeof avatarSvg==="function"?avatarSvg(a):"")+
      '<span class="ad-dot"></span>'+escapeHtml(p.name||"Speler")+
      (p.host?" 👑":"")+(p.id===playerId?" (jij)":"")+
      (p.connected?"":" · even weg")+"</span>";
    }).join("");
   strip.style.display="";
  }else{
   const strip=$("adSpelers");if(strip)strip.style.display="none";
  }
  // Stoelen alsnog tekenen als de tafel leeg bleef (renderketen
  // was ergens gestopt): spelers mogen nooit onzichtbaar zijn.
  const tafel=$("lqTafel");
  if(tafel&&spelers.length&&!tafel.querySelector(".lq-stoel")){
   const stoelen=Math.min(12,Math.max(6,spelers.length+2));
   for(let i=0;i<stoelen;i++){
    const hoek=(-90+(360/stoelen)*i)*Math.PI/180;
    const x=50+36.5*Math.cos(hoek),y=50+34*Math.sin(hoek);
    const p=spelers[i];
    const stoel=document.createElement("div");
    stoel.className="lq-stoel"+(p?"":" lq-vrij");
    stoel.style.left=x+"%";stoel.style.top=y+"%";
    if(p){
     const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
      ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
     stoel.innerHTML='<div class="lq-portret">'+(p.host?'<span class="lq-kroon">👑</span>':"")+
      (a&&typeof avatarSvg==="function"?avatarSvg(a):"")+'<span class="lq-dot"></span></div>'+
      '<div class="lq-label"><div class="lq-naam">'+escapeHtml(p.name||"Speler")+
      (p.id===playerId?" (jij)":"")+'</div><div class="lq-punten">'+
      (p.host?"Partyleader · ":"")+(p.connected?"Aan tafel":"Even weg")+"</div></div>";
    }else{
     stoel.innerHTML='<div class="lq-portret">+</div><div class="lq-label"><div class="lq-naam">Vrije stoel</div></div>';
    }
    tafel.appendChild(stoel);
   }
   const sub=$("lqTafelSub");
   if(sub)sub.textContent=spelers.length===1
    ?"1 speler aan tafel · nodig vrienden uit"
    :spelers.length+" spelers aan tafel";
   const codeEl=$("lqTafelCode");
   const code=(typeof room!=="undefined"&&room)||d?.code||"";
   if(codeEl&&code)codeEl.textContent=code;
  }
  // Tab-state volgt het zichtbare paneel.
  if(!d?.game){
   const actief=document.querySelector(".panel.active")?.id||"panel-home";
   document.querySelectorAll("[data-tab]").forEach(b=>
    b.classList.toggle("active","panel-"+b.dataset.tab===actief));
  }
 }
 // ---------- Foutgrens met auto-herstel ----------
 let adLaatsteState=null,adHerstelBezig=false;
 function adHerstel(fout){
  console.error("Feesthal renderfout (hersteld)",fout);
  if(adHerstelBezig)return;
  adHerstelBezig=true;
  try{window.__fhToast?.("Even hapering","Het scherm wordt automatisch hersteld…",{duur:3500})}catch(e){}
  setTimeout(()=>{
   adHerstelBezig=false;
   try{
    if(adLaatsteState)adRenderStateBinnen(adLaatsteState);
   }catch(e2){
    // Laatste redmiddel: minimaal scherm met spelers + opnieuw-knop,
    // geen dood vastloop-scherm.
    try{
     const box=$("gameContent");
     if(box&&adLaatsteState?.game){
      box.innerHTML='<div class="game-stage"><h2>Even opnieuw laden</h2>'+
       '<p>De verbinding met de kamer is er nog.</p>'+
       '<button type="button" id="adOpnieuw">Scherm opnieuw openen</button></div>';
      $("adOpnieuw")?.addEventListener("click",()=>{
       try{adRenderStateBinnen(adLaatsteState)}catch(e3){location.reload()}
      });
     }
    }catch(e3){}
   }
   try{if(adLaatsteState)adLobby(adLaatsteState)}catch(e){}
  },350);
 }
 const adRenderStateBinnen=renderState;
 renderState=function(d){
  adLaatsteState=d;
  try{adRenderStateBinnen(d)}
  catch(e){adHerstel(e);return}
  try{adLobby(d)}catch(e){console.error("adLobby",e)}
 };
 const adRenderGameBinnen=renderGame;
 renderGame=function(g){
  try{adRenderGameBinnen(g)}
  catch(e){adHerstel(e)}
 };
 const adAddMessageBinnen=addMessage;
 addMessage=function(m){
  try{adAddMessageBinnen(m)}catch(e){console.error("addMessage",e)}
 };
}
const RONDE_AD_JS="("+rondeAdClient.toString()+")();";
// ============================================================
// RONDE AE — Lobby/tafel-borging na Franks screenshots:
// 1. Spelers ALTIJD zichtbaar aan de echte visuele tafel:
//    stoelen worden herbouwd als namen ontbreken/verouderd zijn
//    (niet alleen als de tafel helemaal leeg is).
// 2. Geen dubbele info: de spelersstrip is alleen fallback
//    als de tafel faalt; werkt de tafel, dan is de strip weg
//    (warm, 2 schermhoogtes, geen overload).
// 3. Tab-state klopt direct bij klik/paneelwissel, niet pas
//    bij de volgende state-update.
// 4. Eén uitgang: elke "Verlaten"-knop in de lobby weg,
//    het huisje blijft.
// Alleen Franks 3 spellen.
// ============================================================
function rondeAeClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};
 if(!$("aeStijl")){
  const st=document.createElement("style");st.id="aeStijl";
  st.textContent=`
  .ae-verberg{display:none!important}
  /* Tafelstoelen nooit onder het blad of buiten de kaart */
  html body.ru-lobby .lq-stoel{transform:translate(-50%,-50%)}
  html body.ru-lobby .lq-stoel .lq-naam{white-space:nowrap;overflow:hidden;
   text-overflow:ellipsis;max-width:92px}
  `;
  document.head.appendChild(st);
 }
 function aeTabSync(){
  const actief=document.querySelector(".panel.active")?.id;
  if(!actief)return;
  qsa("[data-tab]").forEach(b=>
   b.classList.toggle("active","panel-"+b.dataset.tab===actief));
 }
 // Direct syncen bij klik en bij paneelwissel (class-mutatie).
 document.addEventListener("click",ev=>{
  if(ev.target?.closest?.("[data-tab]"))setTimeout(aeTabSync,0);
 },true);
 try{
  const obs=new MutationObserver(()=>aeTabSync());
  qsa(".panel").forEach(p=>obs.observe(p,{attributes:true,attributeFilter:["class"]}));
 }catch(e){}
 function aeVerlatenWeg(){
  qsa("button").forEach(b=>{
   if((b.textContent||"").trim()==="Verlaten"&&
      (b.id==="leave"||b.closest("#panel-home")||b.closest(".hero")))
    b.classList.add("ae-verberg");
  });
 }
 function aeStoel(p,i,aantal){
  const hoek=(-90+(360/aantal)*i)*Math.PI/180;
  const stoel=document.createElement("div");
  stoel.className="lq-stoel"+(p?"":" lq-vrij")+
   (p&&p.id===playerId?" lq-ik":"")+(p&&!p.connected?" lq-offline":"");
  if(Math.sin(hoek)<-0.3)stoel.classList.add("lq-boven");
  if(Math.cos(hoek)>0.9)stoel.classList.add("lq-rechts");
  if(Math.cos(hoek)<-0.9)stoel.classList.add("lq-links");
  stoel.style.left=(50+36.5*Math.cos(hoek))+"%";
  stoel.style.top=(50+34*Math.sin(hoek))+"%";
  if(p){
   const a=(typeof AVATARS!=="undefined"?AVATARS:[]).find(v=>v.id===p.avatar)
    ||(typeof AVATARS!=="undefined"?AVATARS[0]:null);
   stoel.innerHTML='<div class="lq-portret">'+(p.host?'<span class="lq-kroon">👑</span>':"")+
    (a&&typeof avatarSvg==="function"?avatarSvg(a):"")+'<span class="lq-dot"></span></div>'+
    '<div class="lq-label"><div class="lq-naam">'+escapeHtml(p.name||"Speler")+
    (p.id===playerId?" (jij)":"")+'</div><div class="lq-punten">'+
    (p.host?"Partyleader · ":"")+(p.connected?"Aan tafel":"Even weg")+
    ' · <span class="lq-score">'+(p.score||0)+' punten</span></div></div>';
  }else{
   stoel.innerHTML='<div class="lq-portret">+</div>'+
    '<div class="lq-label"><div class="lq-naam">Vrije stoel</div></div>';
   stoel.setAttribute?.("aria-label","Vrije stoel, nodig een vriend uit");
  }
  return stoel;
 }
 function aeLobby(d){
  aeVerlatenWeg();aeTabSync();
  const spelers=(d?.players||[]).slice(0,12);
  const tafel=$("lqTafel");
  if(!tafel||!spelers.length||d?.game)return;
  // Namen op stoelen controleren: ontbreekt er één, herbouw alles.
  const namen=qsa(".lq-stoel .lq-naam",tafel).map(n=>n.textContent||"");
  const compleet=spelers.every(p=>namen.some(n=>n.includes(p.name||"Speler")));
  if(!compleet){
   qsa(".lq-stoel",tafel).forEach(n=>n.remove?.());
   const aantal=Math.min(12,Math.max(6,spelers.length+2));
   tafel.classList.toggle("lq-veel",aantal>8);
   for(let i=0;i<aantal;i++)tafel.appendChild(aeStoel(spelers[i],i,aantal));
   const sub=$("lqTafelSub");
   if(sub)sub.textContent=spelers.length===1
    ?"1 speler aan tafel · nodig vrienden uit"
    :spelers.length+" spelers aan tafel";
   $("lqTafelKaart")?.classList.remove("lq-laden");
   const hint=$("lqTafelHint");
   if(hint)hint.textContent="Iedereen die binnenkomt, schuift hier aan.";
  }
  // Strip alleen als fallback; tafel compleet = geen dubbele info.
  const strip=$("adSpelers");
  if(strip){
   const nu=qsa(".lq-stoel .lq-naam",tafel).map(n=>n.textContent||"");
   const tafelOk=spelers.every(p=>nu.some(n=>n.includes(p.name||"Speler")));
   strip.style.display=tafelOk?"none":"";
  }
 }
 const aeRenderStateBinnen=renderState;
 renderState=function(d){
  aeRenderStateBinnen(d);
  try{aeLobby(d)}catch(e){console.error("aeLobby",e)}
 };
 aeVerlatenWeg();aeTabSync();
}
const RONDE_AE_JS="("+rondeAeClient.toString()+")();";
// ============================================================
// RONDE AF — Teken & Raad diepfix (Franks screenshots 28-12):
// 1. Geen overlap: koppen/hostknoppen/score in eigen rijen,
//    alleen het canvas krimpt/groeit (flex), de rest nooit
//    onder zijn eigen inhoud (dat was de overlap-oorzaak:
//    flex-kinderen met min-height:0 + flex-shrink).
// 2. Canvas groot + scherp: bitmap volgt de echte CSS-maat
//    (was vast 330px hoog terwijl CSS ~180px toonde, dus
//    vervormde lijnen), opnieuw tekenen bij resize/toetsenbord.
// 3. Tekenen stabiel: canvas-knoop, raadformulier (focus +
//    getypte tekst) en kleur/dikte overleven broadcasts.
//    Vroeger bouwde elke state-update het scherm opnieuw:
//    lijn halverwege weg, toetsenbord dicht, kleur gereset.
// 4. Zoom compact (34px), palet één scrollrij.
// Alleen Teken & Raad; andere spellen onaangeraakt.
// ============================================================
function rondeAfClient(){
 const $=id=>document.getElementById(id);
 if(!$("afStijl")){
  const st=document.createElement("style");st.id="afStijl";
  st.textContent=`
  /* Alleen op het tekenscherm, nooit in andere spellen. */
  html body[data-af-spel="draw"][data-ingame] #gameContent{
   display:flex;flex-direction:column;min-height:0;overflow:hidden;gap:4px}
  html body[data-af-spel="draw"][data-ingame] #gameContent>*{
   flex:none!important;min-height:auto!important}
  html body[data-af-spel="draw"][data-ingame] #gameContent>.ri-canvaswrap{
   flex:1 1 0!important;min-height:170px!important}
  /* Kop: spelnaam + ronde links, score rechts, één rij. */
  html body[data-af-spel="draw"] .es-spelkop{
   display:flex;align-items:center;gap:8px;margin:0;min-height:28px}
  html body[data-af-spel="draw"] .es-spelkop .eyebrow{
   flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  html body[data-af-spel="draw"] .es-spelkop .live-score{
   flex:none;margin:0;padding:3px 10px;font-size:13px}
  html body[data-af-spel="draw"] .es-spelkop .live-score strong{font-size:16px}
  /* Statusstrip + hostknoppen compact, nooit over de kop heen. */
  html body[data-af-spel="draw"] #vbStrip{
   display:flex!important;flex-direction:column!important;gap:4px;margin:0}
  html body[data-af-spel="draw"] #vbStrip .vb-strip{
   padding:5px 10px;font-size:13px;white-space:nowrap;overflow:hidden;
   text-overflow:ellipsis}
  html body[data-af-spel="draw"] #vbStrip .vb-bar{margin:0}
  html body[data-af-spel="draw"] #vbStrip .vb-host{
   display:flex;gap:6px;margin:0}
  html body[data-af-spel="draw"] #vbStrip .vb-host button{
   flex:1;min-width:0;min-height:38px!important;padding:4px 6px;
   font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* Titelkaart compact; categorie staat al bij de letters. */
  html body[data-af-spel="draw"] #gameContent>.game-stage{
   padding:6px 10px;margin:0}
  html body[data-af-spel="draw"] #gameContent>.game-stage>.eyebrow,
  html body[data-af-spel="draw"] #gameContent>.game-stage>p.hint{
   display:none!important}
  html body[data-af-spel="draw"] #gameContent>.game-stage h2{
   font-size:20px!important;margin:0!important;line-height:1.2;
   white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* Canvas vult wat overblijft, zoom klein in de hoek. */
  html body[data-af-spel="draw"] .ri-canvaswrap{
   position:relative;border-radius:16px;background:#fff}
  html body[data-af-spel="draw"] #drawCanvas{
   width:100%!important;height:100%!important;max-height:none!important;
   margin:0!important;touch-action:none;display:block}
  html body[data-af-spel="draw"] .ri-zoom{
   right:6px;bottom:6px;gap:4px}
  html body[data-af-spel="draw"] .ri-zoom button{
   width:34px!important;height:34px!important;min-height:34px!important;
   font-size:15px;opacity:.88;border-radius:10px}
  /* Letters + feed + formulier compact onder het canvas. */
  html body[data-af-spel="draw"] .ri-letters{
   font-size:clamp(15px,5.5vw,22px)!important;margin:2px 0 0;line-height:1.25}
  html body[data-af-spel="draw"] .ri-feed{
   max-height:62px!important;margin-top:2px}
  html body[data-af-spel="draw"] .ri-feed div{padding:4px 9px;font-size:13px}
  html body[data-af-spel="draw"] #drawGuessForm{margin-top:2px}
  html body[data-af-spel="draw"] #drawGuessInput{min-height:48px;font-size:16px}
  html body[data-af-spel="draw"] #drawGuessForm button{
   min-height:48px;flex:none}
  html body[data-af-spel="draw"] #drawStatus{margin:0;min-height:0}
  html body[data-af-spel="draw"] #drawStatus:empty{display:none}
  html body[data-af-spel="draw"] #drawClock{
   font-size:14px!important;margin:0!important;min-height:18px}
  /* Tekenaar: palet één scrollrij, tools compact. */
  html body[data-af-spel="draw"] .ri-palet{
   flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;margin:2px 0;
   padding-bottom:2px;scrollbar-width:none}
  html body[data-af-spel="draw"] .ri-palet::-webkit-scrollbar{display:none}
  html body[data-af-spel="draw"] .ri-palet button{
   width:34px;height:34px;min-height:34px;flex:none}
  html body[data-af-spel="draw"] .es-tekenrij{gap:6px}
  html body[data-af-spel="draw"] .es-tekenrij button{
   min-height:40px;font-size:13px;white-space:nowrap;overflow:hidden;
   text-overflow:ellipsis}
  html body[data-af-spel="draw"] #drawColor,
  html body[data-af-spel="draw"] #drawWidth{min-height:40px}
  html body[data-af-spel="draw"] #gameContent>.actions button{
   min-height:42px;padding:6px}
  html body[data-af-spel="draw"] #gameContent>.actions:has(>button.hidden:only-child){
   display:none}
  `;
  document.head.appendChild(st);
 }

 // ---- Staat die broadcasts moet overleven ----
 let afSleutel=null;        // ronde|tekenaar van het bewaarde canvas
 let afTekent=false;        // vinger/pen nu op het canvas
 let afLaatsteSpel=null;    // laatste draw-game (voor repaint)
 let afResizeTimer=null;

 document.addEventListener("pointerdown",e=>{
  if(e.target?.id==="drawCanvas")afTekent=true;
 },true);
 const afLos=()=>{afTekent=false;afPlanMaat()};
 document.addEventListener("pointerup",afLos,true);
 document.addEventListener("pointercancel",afLos,true);

 // Bitmap = CSS-maat × dpr (max 2), daarna alle lijnen opnieuw.
 // Tijdens het tekenen nooit: dat wist de lopende lijn.
 function afCanvasMaat(){
  const c=$("drawCanvas"),g=afLaatsteSpel;
  if(!c||afTekent)return;
  const w=c.clientWidth||0,h=c.clientHeight||0;
  if(w<40||h<40)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const bw=Math.round(w*dpr),bh=Math.round(h*dpr);
  if(Math.abs(c.width-bw)<=2&&Math.abs(c.height-bh)<=2)return;
  c.width=bw;c.height=bh;
  if(g&&typeof paintDrawStroke==="function")
   (g.strokes||[]).forEach(s=>{try{paintDrawStroke(s)}catch(e){}});
 }
 function afPlanMaat(){
  const raf=typeof requestAnimationFrame==="function"
   ?requestAnimationFrame:fn=>setTimeout(fn,16);
  raf(()=>afCanvasMaat());
 }
 // Toetsenbord/fullscreen verandert de canvas-hoogte: meebewegen.
 if(typeof ResizeObserver==="function"){
  const ro=new ResizeObserver(()=>{
   clearTimeout(afResizeTimer);
   afResizeTimer=setTimeout(afCanvasMaat,120);
  });
  const afObserveer=()=>{
   const wrap=document.querySelector(".ri-canvaswrap");
   if(wrap&&wrap.dataset&&wrap.dataset.afRo!=="1"){
    wrap.dataset.afRo="1";ro.observe(wrap)}
  };
  setInterval(()=>{if(document.body?.dataset?.afSpel==="draw")afObserveer()},1500);
 }

 const afBaseState=renderState;
 renderState=function(d){
  const g=d?.game;
  const isDraw=g?.id==="draw";
  try{document.body.dataset.afSpel=isDraw?"draw":""}catch(e){}
  if(!isDraw){afSleutel=null;afLaatsteSpel=null;return afBaseState(d)}
  afLaatsteSpel=g;
  const sleutel=(g.round??"")+"|"+(g.drawerId||"");
  const zelfdeRonde=sleutel===afSleutel;
  // Bewaar vóór de herbouw: canvas (lopende lijn + listeners),
  // raadformulier (focus/toetsenbord/tekst), kleur en dikte.
  const oudCanvas=zelfdeRonde?$("drawCanvas"):null;
  const oudForm=zelfdeRonde&&!g.revealed&&!g.guesses?.[playerId]
   ?$("drawGuessForm"):null;
  const kleur=$("drawColor")?.value,dikte=$("drawWidth")?.value;
  const hadFocus=oudForm&&document.activeElement?.id==="drawGuessInput";
  afBaseState(d);
  afSleutel=sleutel;
  try{
   // Canvas terugzetten in de nieuwe wrap (zoomknoppen blijven).
   const nieuwCanvas=$("drawCanvas");
   if(oudCanvas&&nieuwCanvas&&oudCanvas!==nieuwCanvas
    &&typeof nieuwCanvas.replaceWith==="function"){
    nieuwCanvas.replaceWith(oudCanvas);
   }
   // Raadformulier terug: typen gaat gewoon door.
   const nieuwForm=$("drawGuessForm");
   if(oudForm&&nieuwForm&&oudForm!==nieuwForm
    &&typeof nieuwForm.replaceWith==="function"){
    nieuwForm.replaceWith(oudForm);
    if(hadFocus){
     const inp=$("drawGuessInput");
     if(inp&&document.activeElement!==inp)
      inp.focus?.({preventScroll:true});
    }
   }
   // Kleur/dikte van de tekenaar niet resetten bij een gok.
   if(kleur&&$("drawColor"))$("drawColor").value=kleur;
   if(dikte&&$("drawWidth"))$("drawWidth").value=dikte;
   if(kleur){
    document.querySelectorAll("#riPalet [data-kleur]").forEach(b=>
     b.classList.toggle("ri-gekozen",b.dataset.kleur===kleur));
   }
  }catch(e){/* AF mag het spel nooit breken */}
  afPlanMaat();
 };
}
const RONDE_AF_JS="("+rondeAfClient.toString()+")();";
// ============================================================
// RONDE AG — Startscherm + join-flow (parallelle bugjacht):
// 1. Code privé na verlaten: veld leeg, ?kamer= uit de URL,
//    joinvak dicht. Vroeger bleef een getypte/link-code staan.
// 2. Handmatig typen joint niet meer vanzelf bij de 4e letter
//    (typfout = verkeerde kamer); Meedoen is de bewuste tik.
//    QR/link met bekende naam blijft direct joinen.
// 3. Naam leeg bij host/join: focus + scroll naar naamveld,
//    fout zichtbaar in plaats van dode knop.
// 4. Karakterkeuze onmiskenbaar: aria-pressed, dikke ring,
//    labels wrappen in plaats van afkappen/glitchen.
// 5. Opera-maten: CTA-balk binnen gemeten hoogte, tegels
//    min 48px, geen horizontale overflow.
// Alleen start/join; geen nieuwe spellen.
// ============================================================
function rondeAgClient(){
 const $=id=>document.getElementById(id);
 if(!$("agStijl")){
  const st=document.createElement("style");st.id="agStijl";
  st.textContent=`
  html body #setup{overflow-x:hidden!important}
  html body #avatarGrid{gap:8px!important}
  html body #setup button.avatar-choice{min-height:56px!important;
   min-width:0!important;overflow:hidden}
  html body #setup button.avatar-choice span{white-space:normal!important;
   overflow:visible!important;text-overflow:clip!important;
   overflow-wrap:anywhere;line-height:1.1}
  html body #setup button.avatar-choice.selected{
   outline:3px solid var(--gold,#f0c77e)!important;outline-offset:-3px;
   box-shadow:0 0 0 2px #0008,0 0 18px #f0c77e66!important}
  html body #setup button.avatar-choice:not(.selected){opacity:.72}
  html body #selCtaBalk{max-width:min(620px,calc(100vw - 16px))!important;
   box-sizing:border-box}
  html body #selCtaBalk button{min-width:0;overflow-wrap:anywhere}
  html body #setup #joinBox input{min-width:0}
  html body #setup #error{min-height:18px;font-weight:700}
  @media (max-height:640px){
   html body #setup button.avatar-choice{min-height:48px!important}
  }`;
  document.head.appendChild(st);
 }

 // Karakterkeuze: aria-pressed altijd gelijk aan .selected.
 function agSyncAvatars(){
  document.querySelectorAll("#avatarGrid .avatar-choice").forEach(b=>{
   const aan=b.classList.contains("selected");
   b.setAttribute("aria-pressed",aan?"true":"false");
   b.setAttribute("aria-label",(b.textContent||"").trim()+(aan?" (gekozen)":""));
  });
 }
 $("avatarGrid")?.addEventListener?.("click",()=>setTimeout(agSyncAvatars,0));
 agSyncAvatars();

 // Naam leeg: geen dode knop, maar focus + uitleg.
 function agNaamCheck(e){
  const naam=$("name");
  if(naam&&!naam.value.trim()){
   e?.preventDefault?.();e?.stopImmediatePropagation?.();
   const fout=$("error");
   if(fout)fout.textContent="Vul eerst je spelersnaam in.";
   naam.scrollIntoView?.({behavior:"smooth",block:"center"});
   setTimeout(()=>naam.focus?.({preventScroll:true}),120);
   return false;
  }
  return true;
 }
 ["create","join"].forEach(id=>{
  $(id)?.addEventListener?.("click",agNaamCheck,true);
 });

 // Handmatig typen: sanitizen, maar niet auto-joinen.
 // Capture op joinBox stopt de oude auto-submit-listener op
 // het veld zelf; de Meedoen-knop blijft werken.
 $("joinBox")?.addEventListener?.("input",e=>{
  if(e.target?.id!=="roomcode")return;
  e.stopPropagation();
  e.target.value=(e.target.value||"").toUpperCase()
   .replace(/[^A-HJ-NP-Z]/g,"").slice(0,4);
  e.target.dataset.rzGetypt="1";
 },true);
 // Enter in codeveld = bewust meedoen.
 $("roomcode")?.addEventListener?.("keydown",e=>{
  if(e.key==="Enter"){e.preventDefault();$("join")?.click?.();}
 });

 // Code privé na verlaten / terug op startscherm.
 function agPriveStart(){
  const veld=$("roomcode");
  if(veld){veld.value="";delete veld.dataset.rzGetypt;}
  document.body.classList.remove("rz-join-open");
  $("joinBox")?.classList.add("hidden");
  try{localStorage.removeItem("feesthal-kamer")}catch(e){}
  try{
   const u=new URL(location.href);
   if(u.searchParams.has("kamer")||u.searchParams.has("code")){
    u.searchParams.delete("kamer");u.searchParams.delete("code");
    history.replaceState(null,"",u.pathname+(u.search||"")+(u.hash||""));
   }
  }catch(e){}
 }
 // Verlaten-knoppen (home/verlaten) wissen de code direct.
 document.addEventListener?.("click",e=>{
  const b=e.target?.closest?.("#leave,#lqStartKnop,[data-ag-verlaat]");
  if(b)setTimeout(agPriveStart,60);
 },true);
 // Vangnet: setup weer zichtbaar terwijl we niet in een kamer
 // zitten en er geen verse join-link is -> code weg.
 let agWasInRoom=document.body.hasAttribute("data-inroom");
 setInterval(()=>{
  const inRoom=document.body.hasAttribute("data-inroom");
  const setupZichtbaar=$("setup")&&!$("setup").classList.contains("hidden");
  if(agWasInRoom&&!inRoom&&setupZichtbaar)agPriveStart();
  agWasInRoom=inRoom;
 },800);
}
const RONDE_AG_JS="("+rondeAgClient.toString()+")();";
// ============================================================
// RONDE AH — chat/reacties/Henk de Hausmeister bugjacht.
// 1. Reactiebalk: ronde-o zette min-width:44px met hogere
//    specificiteit (body[data-inroom]) dan ronde-u's min-width:0,
//    dus 7 knoppen (6 emoji incl. bier + chat) pasten niet op
//    smalle telefoons: duimpje/chat vielen buiten beeld.
// 2. Henk-toast stond op bottom:84px en overlappte de vaste
//    reactie-/tabbalk (132px). Nu erboven, binnen gemeten scherm.
// 3. Henk telde mee als ongelezen chatbadge én toast; nu alleen
//    toast, en geen toast als de chat al open staat.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeAhClient(){
 const $=id=>document.getElementById(id);
 if(!document.getElementById("ahStijl")){
  const st=document.createElement("style");st.id="ahStijl";
  st.textContent=`
  /* Reactiebalk: alle 7 knoppen altijd binnen beeld */
  html body[data-inroom] #reactBar{gap:5px!important;overflow:hidden!important}
  html body[data-inroom] #reactBar button{flex:1 1 0!important;
   min-width:0!important;width:auto!important;padding:4px 0!important;
   font-size:clamp(19px,6vw,25px)!important}
  html body[data-inroom] #reactBar #esChatKnop{position:relative}
  html body[data-inroom] #reactBar #esChatBadge{position:absolute;
   top:2px;right:4px;min-width:18px;height:18px;border-radius:999px;
   font-size:11px;line-height:18px;text-align:center;padding:0 4px;
   pointer-events:none}
  /* Henk/startfout-toast boven de vaste balken, nooit eroverheen.
     Lobby: reactie+tab = --lq-balken-hoogte; spel: alleen reactie. */
  html body #acToast{bottom:auto!important;
   left:calc(var(--app-links,0px) + var(--app-breedte,100vw)/2)!important;
   top:calc(var(--app-top,0px) + var(--app-hoogte,100svh)
     - var(--lq-balken-hoogte,132px) - 12px)!important;
   transform:translate(-50%,-100%)!important}
  html body #acToast.zichtbaar{transform:translate(-50%,-100%)!important}
  html body[data-ingame] #acToast{
   top:calc(var(--app-top,0px) + var(--app-hoogte,100svh) - 80px)!important}
  /* Chat-overlay boven balken en toast */
  html body #esChat{z-index:96!important}
  html body #esChat .card{max-height:calc(var(--app-hoogte,100svh) - 110px)!important;
   overflow:hidden!important;display:flex!important;flex-direction:column!important}
  html body #esChat #chatlog{flex:1 1 auto!important;min-height:0!important;
   overflow-y:auto!important}
  html body #esChat #chatform{flex:none!important}
  `;
  document.head.appendChild(st);
 }

 // --- Henk: alleen toast, geen ongelezen-badge, geen toast
 //     als de chat al open staat (dan zie je hem daar al). ---
 const ahAddMessageVorig=addMessage;
 addMessage=function(m){
  const isHenk=m&&(m.id==="henk-hausmeister"||m.name==="Henk de Hausmeister");
  const badge=$("esChatBadge");
  const badgeTekst=badge?.textContent,badgeAan=badge?.classList?.contains("es-zichtbaar");
  ahAddMessageVorig(m);
  if(isHenk&&badge){
   badge.textContent=badgeTekst||"";
   badge.classList.toggle("es-zichtbaar",!!badgeAan);
  }
  if(isHenk&&$("esChat")?.classList?.contains("es-open")){
   $("acToast")?.classList?.remove("zichtbaar");
  }
 };

 // --- Chat openen/sluiten: aria-expanded synchroon, toast weg
 //     zodra chat opent, badge leeg bij openen. ---
 const chatKnop=$("esChatKnop"),chatOverlay=$("esChat");
 function ahChatSync(){
  const open=!!chatOverlay?.classList?.contains("es-open");
  chatKnop?.setAttribute?.("aria-expanded",open?"true":"false");
  if(open){
   $("acToast")?.classList?.remove("zichtbaar");
   const badge=$("esChatBadge");
   if(badge){badge.textContent="";badge.classList.remove("es-zichtbaar")}
   const log=$("chatlog");if(log)log.scrollTop=log.scrollHeight;
  }
 }
 if(chatOverlay&&window.MutationObserver){
  new MutationObserver(ahChatSync).observe(chatOverlay,
   {attributes:true,attributeFilter:["class"]});
 }
 ahChatSync();

 // --- Reacties: client-throttle tegen dubbeltik-spam; server
 //     begrenst ook al. Bier blijft gewoon meedoen. ---
 let ahLaatsteReactie=0;
 document.addEventListener("click",e=>{
  const b=e.target?.closest?.("#reactBar [data-ft-em]");
  if(!b)return;
  const nu=Date.now();
  if(nu-ahLaatsteReactie<250){e.stopImmediatePropagation();e.preventDefault();return}
  ahLaatsteReactie=nu;
 },true);
}
const RONDE_AH_JS="("+rondeAhClient.toString()+")();";
// ============================================================
// FEESTHAL ronde AI: instellingen/Leader/Uiterlijk sanity.
// - Hostkeuzes op één plek: Leader > Kamer & spelers.
//   Punt-eenheid, presentatie en moeilijkheid stonden nog in
//   Uiterlijk > Kamer, Henk en spelersbeheer in Leader.
// - Kamer & spelers gebruikt nu hetzelfde rustige menu als de
//   rest (één onderwerp, Terug-knop echt zichtbaar). Ronde AC
//   zette de pane buiten de kaart en schakelde met .hidden,
//   terwijl ronde S met .es-aan en inline display werkt: de
//   Terug-knop bleef daardoor onzichtbaar.
// - Geen dode Kamer-ingang meer in Uiterlijk (ook niet voor
//   niet-hosts), geen emoji-reactiebalk bij instellingen,
//   geen emoji in instellingen-koppen.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

function rondeAiClient(){
 const $=id=>document.getElementById(id);
 const qsa=(s,r=document)=>{try{return[...r.querySelectorAll(s)]}catch(e){return[]}};

 if(!$("aiStijl")){
  const st=document.createElement("style");st.id="aiStijl";
  st.textContent=`
  /* Instellingen blijven rustig, ook als een spel loopt:
     ronde U zette de reactiebalk dan weer aan. */
  html body.rs-instellingen #reactBar,
  html body.rs-instellingen[data-ingame] #reactBar{display:none!important}
  /* Kamer & spelers als gewone menu-pane in de Leader-kaart */
  #acKamerPane .setting-section{margin:0 0 12px}
  #acKamerPane #rzBot,#acKamerPane #abStreetview{margin:0 0 12px}
  #aiHostKeuzes{display:flex;flex-direction:column}
  #panel-look .ai-weg{display:none!important}
  `;
  document.head.appendChild(st);
 }

 const stripEmoji=tekst=>(tekst||"")
  .replace(/^[\s\p{Extended_Pictographic}️‍#*0-9️⃣]+/u,"").trim();
 function koppenSchoon(){
  qsa("#panel-look h2,#panel-look h3,#panel-admin h2,#panel-admin h3,"+
      "#panel-look .lq-thema-groep,#panel-admin .lq-thema-groep")
   .forEach(el=>{
    if(el.children.length)return;
    const schoon=stripEmoji(el.textContent);
    if(schoon&&schoon!==el.textContent)el.textContent=schoon;
   });
  // Feestdag-tip wees naar de oude plek van de punt-eenheid.
  qsa(".rn-eenheid").forEach(el=>{
   if(/punt-eenheid/.test(el.textContent||"")&&/Uiterlijk/.test(el.textContent||""))
    el.textContent=el.textContent.replace("(in Uiterlijk)",
     "(bij Leader > Kamer & spelers)");
  });
 }

 function kamerPane(){
  const admin=$("panel-admin");
  const kaart=admin?.querySelector(".card");
  const menu=kaart?.querySelector(".rs-menu");
  const pane=$("acKamerPane");
  const knop=$("acKamerKnop");
  if(!admin||!kaart||!menu||!pane||!knop)return null;
  // Pane in de kaart, bij de andere panes; .hidden eraf,
  // zichtbaarheid alleen via .es-aan zoals ronde S.
  if(pane.parentElement!==kaart)kaart.appendChild(pane);
  pane.classList.remove("hidden");
  if(!pane.dataset.aiOpen)pane.classList.remove("es-aan");
  // Menu-knop in dezelfde vorm als de andere menu-rijen.
  if(!knop.dataset.aiVorm){
   knop.dataset.aiVorm="1";
   knop.className="secondary";
   knop.innerHTML=`<span><span class="rs-titel">Kamer &amp; spelers</span>
    <span class="rs-sub">Punt-eenheid, Henk, spelers en kamer op slot</span></span>
    <span class="rs-pijl">›</span>`;
  }
  const terug=kaart.querySelector(".rs-terug");
  const sluitKamer=()=>{
   pane.dataset.aiOpen="";
   pane.classList.remove("es-aan");
  };
  if(!knop.dataset.aiBedraad){
   knop.dataset.aiBedraad="1";
   knop.onclick=()=>{
    menu.style.display="none";
    if(terug){
     terug.style.display="";
     terug.classList.remove("hidden");
     const kop=terug.querySelector(".rs-kop");
     if(kop)kop.textContent="Kamer & spelers";
    }
    qsa(":scope > .es-pane",kaart).forEach(p=>
     p.classList.toggle("es-aan",p===pane));
    pane.dataset.aiOpen="1";
    kaart.scrollIntoView?.({block:"start"});
   };
   // Ander onderwerp kiezen of Terug: Kamer-pane dicht.
   qsa(":scope > button",menu).forEach(b=>{
    if(b!==knop)b.addEventListener("click",sluitKamer);
   });
   terug?.querySelector("button")?.addEventListener("click",()=>{
    sluitKamer();
    menu.style.display="";
    if(terug)terug.style.display="none";
   });
  }
  return{kaart,menu,pane,knop};
 }

 function hostKeuzesNaarLeader(){
  const ctx=kamerPane();
  if(!ctx)return;
  const inhoud=$("acKamerInhoud")||ctx.pane;
  let doos=$("aiHostKeuzes");
  if(!doos){
   doos=document.createElement("div");doos.id="aiHostKeuzes";
   inhoud.prepend(doos);
  }
  // Eén plek voor hostkeuzes: punt-eenheid eerst, daarna
  // presentatie en moeilijkheid. Secties verhuizen als geheel,
  // dus bestaande handlers en ids blijven werken.
  for(const id of["curSel","celebrations","diffSel"]){
   const veld=$(id);
   const sectie=veld?.closest?.(".setting-section");
   if(sectie&&sectie.parentElement!==doos)doos.appendChild(sectie);
  }
  const sel=$("curSel");
  if(sel){
   sel.setAttribute("aria-label","Punt-eenheid voor de hele kamer");
   // Nooit twee punt-eenheid-kiezers tegelijk.
   qsa("#curSel").slice(1).forEach(extra=>
    extra.closest?.(".setting-section")?.remove());
  }
  // Henk en Street View horen in dezelfde Kamer-pane,
  // niet los onder het Leader-menu.
  for(const id of["rzBot","abStreetview"]){
   const el=$(id);
   if(el&&el.parentElement!==inhoud)doos.after(el);
  }
  const henkKnop=$("rzBotKnop");
  if(henkKnop){
   const host=document.body.hasAttribute("data-host");
   henkKnop.disabled=!host;
   henkKnop.title=host?"":"Alleen de partyleader kan dit wijzigen";
  }
  // Uiterlijk is alleen voor jezelf: dode Kamer-ingang en het
  // lege hostblok daar weg, voor host en niet-host.
  qsa("#panel-look .rs-menu button").forEach(b=>{
   const titel=(b.querySelector(".rs-titel")?.textContent||b.textContent||"").trim();
   if(titel==="Kamer")b.classList.add("ai-weg");
  });
  $("uxHostBlok")?.classList.add("ai-weg");
 }

 function menuBedienbaar(){
  // Rondkijken mag voor iedereen; alleen de controls in de
  // panes blijven host-only (liquid schakelt die uit).
  qsa("#panel-admin .rs-menu button,#panel-admin .rs-terug button,"+
      "#panel-look .rs-menu button,#panel-look .rs-terug button")
   .forEach(b=>{b.disabled=false;b.removeAttribute("disabled")});
 }

 function sanityAi(){
  try{hostKeuzesNaarLeader()}catch(e){}
  try{koppenSchoon()}catch(e){}
  try{menuBedienbaar()}catch(e){}
 }
 sanityAi();
 setTimeout(sanityAi,400);
 setInterval(()=>{if(!document.hidden)sanityAi()},2000);
}
const RONDE_AI_JS="("+rondeAiClient.toString()+")();";
// ============================================================
// RONDE AJ — Mr White stabiliteit (parallelle bugjacht).
// 1. Sanity-vangnet: ontbrekende/corrupte velden of een
//    verdwenen geheim (herstart zonder secret) crasht nooit
//    meer de kamer en lekt niets; partij stopt dan netjes.
// 2. Fase-voortgang zonder host/weg-speler: onthullen, hints,
//    discussie en stemmen rekenen opnieuw met alleen de
//    verbonden levenden; raden krijgt kort respijt als de
//    geëlimineerde Mr White wegvalt; eliminatie/einde plant
//    auto-doorgaan ook als het alarm die fase net maakte.
// 3. Laatste redactie-laag op elke state-payload: woord,
//    rollen, categorie en stemtelling alleen aan het einde,
//    stemmen alleen de eigen stem, mijnWoord alleen voor
//    burgers die meedoen. Client rendert Mr White met
//    genormaliseerde velden + vangnet in plaats van crash.
// Alleen Mr White; geen nieuwe spellen.
// ============================================================

function ajMrHerstel(room){
 const g=room.data?.game;
 if(!g||g.id!=="mrwhite")return false;
 if(!room.mr&&room.data.secret?.mr)room.mr=room.data.secret.mr;
 if(!Array.isArray(g.participants))g.participants=[];
 if(!Array.isArray(g.volgorde)||!g.volgorde.length)g.volgorde=[...g.participants];
 if(!g.levend||typeof g.levend!=="object")g.levend={};
 for(const id of g.participants)if(g.levend[id]===undefined)g.levend[id]=true;
 if(!Array.isArray(g.hints))g.hints=[];
 if(!g.klaar||typeof g.klaar!=="object")g.klaar={};
 if(!g.stemmen||typeof g.stemmen!=="object")g.stemmen={};
 if(!Array.isArray(g.afgevallen))g.afgevallen=[];
 if(!g.results||typeof g.results!=="object")g.results={};
 if(!Number.isFinite(g.beurt)||g.beurt<0)g.beurt=0;
 if(!Number.isFinite(g.hintRonde)||g.hintRonde<1)g.hintRonde=1;
 if(!["onthullen","hints","discussie","stemmen","raden","eliminatie","einde"].includes(g.mrFase))
  g.mrFase="onthullen";
 for(const id of g.participants)
  if(!room.data.players?.[id])g.levend[id]=false;
 const mrOk=room.mr&&typeof room.mr.woord==="string"&&room.mr.woord
  &&room.mr.rollen&&typeof room.mr.rollen==="object";
 if(!mrOk&&g.mrFase!=="einde"){
  room.data.game=null;room.data.gameStarted=false;
  room.meerSay?.("🧹 Henk de Hausmeister: de Mr White-partij is gestopt (geheim kwijt na herstart). Start gerust een nieuwe!");
  return true;
 }
 return false;
}

function ajMrVoortgang(room){
 const g=room.data?.game;
 if(!g||g.id!=="mrwhite"||g.pausedAt||!room.mr)return false;
 const verbonden=id=>!!room.data.players?.[id]?.connected;
 const levend=g.participants.filter(id=>g.levend[id]);
 const live=levend.filter(verbonden);
 if(g.mrFase==="onthullen"){
  const deel=g.participants.filter(verbonden);
  if(deel.length&&deel.every(id=>g.klaar[id])){room.mrNaarHints(g);return true}
  return false;
 }
 if(g.mrFase==="hints"){
  let veranderd=false;
  while(g.beurt<g.volgorde.length){
   const aan=g.volgorde[g.beurt];
   if(g.levend[aan]&&verbonden(aan))break;
   if(g.levend[aan]&&!g.hints.some(h=>h.id===aan&&h.hintRonde===g.hintRonde))
    g.hints.push({id:aan,tekst:"—",hintRonde:g.hintRonde});
   g.beurt++;veranderd=true;
  }
  if(g.beurt>=g.volgorde.length){room.mrNaarDiscussie(g);return true}
  if(veranderd)g.endsAt=Date.now()+45000;
  return veranderd;
 }
 if(g.mrFase==="discussie"){
  if(live.length&&live.filter(id=>g.klaar[id]).length>live.length/2){
   room.mrNaarStemmen(g);return true;
  }
  return false;
 }
 if(g.mrFase==="stemmen"){
  const stemmers=live.filter(id=>!(g.herstemming&&g.gelijkspel?.includes(id)));
  if(stemmers.length&&stemmers.every(id=>g.stemmen[id])){
   room.mrTally(g);return true;
  }
  return false;
 }
 if(g.mrFase==="raden"){
  const uit=g.laatsteUit?.id;
  if(uit&&!verbonden(uit)&&Number.isFinite(g.endsAt)
     &&g.endsAt>Date.now()+10000){
   g.endsAt=Date.now()+10000;return true;
  }
  return false;
 }
 if(g.mrFase==="eliminatie"||g.mrFase==="einde"){
  const hostWeg=!room.data.players?.[room.data.hostId]?.connected;
  if(hostWeg&&!g.aaVerderAt){
   g.aaVerderAt=Date.now()+8000;return true;
  }
 }
 return false;
}

const ajBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 if(ajMrHerstel(this)){await this.commit();return}
 const uit=await ajBaseHandle.call(this,ws,raw);
 if(ajMrVoortgang(this))await this.commit();
 return uit;
};
const ajBaseAlarm=FeesthalRoom.prototype.onAlarm;
FeesthalRoom.prototype.onAlarm=async function(){
 await this.ready;
 if(ajMrHerstel(this)){await this.commit();return}
 await ajBaseAlarm.call(this);
 if(ajMrVoortgang(this)){await this.commit();return}
 await this.syncAlarm?.();
};
const ajBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 await this.ready;
 const uit=await ajBaseLeave.call(this,ws);
 if(ajMrHerstel(this)||ajMrVoortgang(this))await this.commit();
 return uit;
};

const ajBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=ajBaseState.call(this,viewerId);
 const g=m?.game;
 if(g?.id==="mrwhite"){
  const doetMee=Array.isArray(g.participants)&&g.participants.includes(viewerId);
  const rol=this.mr?.rollen?.[viewerId];
  g.doetMee=doetMee;
  g.benWhite=doetMee&&rol==="mrwhite";
  g.mijnWoord=doetMee&&rol==="burger"?(this.mr?.woord||null):null;
  if(g.mrFase!=="einde"){
   delete g.woord;delete g.rollen;delete g.categorie;
   delete g.laatsteTelling;
  }
  if(!doetMee)delete g.categorieHint;
  g.stemmen=g.stemmen?.[viewerId]?{[viewerId]:g.stemmen[viewerId]}:{};
  delete g.secret;delete g.mr;
 }
 return m;
};

// ---------- Browserkant: /ronde-aj.js ----------
function rondeAjClient(){
 const ajBaseRender=renderGame;
 renderGame=function(g){
  if(g?.id!=="mrwhite")return ajBaseRender(g);
  g.participants=Array.isArray(g.participants)?g.participants:[];
  g.volgorde=Array.isArray(g.volgorde)&&g.volgorde.length
   ?g.volgorde:[...g.participants];
  g.levend=g.levend&&typeof g.levend==="object"?g.levend:{};
  g.hints=Array.isArray(g.hints)?g.hints:[];
  g.klaar=g.klaar&&typeof g.klaar==="object"?g.klaar:{};
  g.stemmen=g.stemmen&&typeof g.stemmen==="object"?g.stemmen:{};
  g.beurt=Number.isFinite(g.beurt)?g.beurt:0;
  g.hintRonde=Number.isFinite(g.hintRonde)?g.hintRonde:1;
  try{return ajBaseRender(g)}
  catch(e){
   const el=document.getElementById("gameContent");
   if(el)el.innerHTML="<div class=\"game-stage\"><h2>🕵️ Mr White</h2>"
    +"<p class=\"hint\">Even geduld, het scherm herstelt zich bij de volgende update…</p></div>";
  }
 };
}
const RONDE_AJ_JS="("+rondeAjClient.toString()+")();";
// ============================================================
// RONDE AK — podium / avondmodus / terug-naar-lobby bugjacht.
// Bevestigde vastlopers (protocol-reproductie 28-12):
// 1. Host tikt home (endGame) op een avond-podium: game werd
//    null terwijl avond actief bleef. avondNext deed daarna
//    niets en een los spel kon door de avond heen starten.
// 2. rematch op een avond-podium startte een los spel buiten
//    de avondreeks om (vote/voteStart waren al geblokkeerd).
// 3. Podium-stemmen: vertrok de laatste niet-stemmer, dan
//    startte het winnende spel nooit vanzelf.
// 4. Finale-gelijkspel: nummer 2 met evenveel punten kreeg
//    toch "Net niet" en alleen nummer 1 werd kampioen.
// Alleen Franks 3 spellen; geen nieuwe spellen.
// ============================================================

const akBasePodium=FeesthalRoom.prototype.makePodium;
FeesthalRoom.prototype.makePodium=function(){
 akBasePodium.call(this);
 const g=this.data.game;
 if(!g||g.id!=="podium"||!Array.isArray(g.ranking)||!g.ranking.length)return;
 const top=g.ranking[0].score||0;
 const kampioenen=g.ranking.filter(x=>(x.score||0)===top);
 g.gelijkspel=kampioenen.length>1?kampioenen.map(x=>x.name):null;
 if(kampioenen.length>1&&Array.isArray(g.titels)){
  g.titels=g.titels.filter(t=>{
   if(/Kampioen van de avond/.test(t.titel))return false;
   // "Net niet"/bierhaler klopt niet voor wie bovenaan staat.
   if(/Net niet|Bierhaler/.test(t.titel)
      &&kampioenen.some(x=>x.name===t.naam))return false;
   return true;
  });
  g.titels.unshift({naam:kampioenen.map(x=>x.name).join(" & "),
   titel:"👑 Gedeelde Kampioenen van de avond"});
 }
};

// Stemmen afronden zodra iedereen die nog verbonden is gestemd
// heeft. meerMessage doet dit bij een stem; vertrek deed het niet.
FeesthalRoom.prototype.akStemAfronden=async function(){
 const g=this.data?.game;
 if(!g||g.id!=="podium"||this.data.avond?.active)return false;
 const live=this.connectedIds();
 if(!live.length||!live.every(id=>this.votes?.[id]))return false;
 await this.meerStart();
 await this.commit();
 return this.data.game?.id!=="podium";
};

const akBaseLeave=FeesthalRoom.prototype.leave;
FeesthalRoom.prototype.leave=async function(ws){
 const uit=await akBaseLeave.call(this,ws);
 await this.akStemAfronden();
 return uit;
};

const akBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(String(raw))}catch(e){}
 const type=p?.type;
 const bewaakt=["endGame","continue","rematch","vote","voteStart",
  "startGame","avondStart","avondNext","avondStop"].includes(type);
 if(!bewaakt)return akBaseHandle.call(this,ws,raw);
 const id=ws.deserializeAttachment?.()?.id;
 // Hostovername eerst, net als ronde-aa in de keten hieronder:
 // anders blokkeert deze laag de nieuwe partyleader.
 if(typeof this.aaHostCheck==="function")await this.aaHostCheck(id);
 const me=this.data?.players?.[id];
 const g=this.data?.game;
 const avond=this.data?.avond?.active?this.data.avond:null;
 const fout=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch(e){}};

 if(avond){
  // Herstel van een oude corrupte stand (avond actief, geen spel):
  // doorgaan hervat de reeks, stoppen sluit netjes af.
  if(!g){
   if(!me?.host)return;
   if(type==="avondNext"){
    if(avond.index>=avond.queue.length)return this.avondStop(true);
    await this.avondSpeel();return this.commit();
   }
   if(["endGame","continue","avondStop"].includes(type))
    return this.avondStop(false);
   fout("De avondmodus loopt nog: ga door met de avond of stop hem eerst.");
   return;
  }
  if(g.id==="podium"){
   // Home/endGame op het avond-podium = avond netjes stoppen
   // en terug naar de lobby, nooit game=null met avond actief.
   if(type==="endGame"&&me?.host)
    return this.avondStop(!!g.avond?.finale);
   if(["rematch","vote","voteStart","startGame","avondStart"].includes(type)){
    fout("De avondmodus loopt: gebruik de knop voor het volgende spel.");
    return;
   }
  }else if(["rematch","vote","voteStart","startGame","avondStart"].includes(type)){
   fout("De avondmodus loopt: dit spel eerst afmaken.");
   return;
  }
 }else if(g?.id==="podium"&&type==="endGame"&&me?.host){
  // Podium zonder avond: home = terug naar de lobby. Niet
  // opnieuw een podium maken als het doel al bereikt was.
  this.data.game=null;this.votes={};
  return this.commit();
 }
 return akBaseHandle.call(this,ws,raw);
};

function rondeAkClient(){
 // Tijdens de avond geen stemblok op het podium (server blokkeert
 // het ook); terug-knop eerlijk labelen.
 setInterval(()=>{
  if(document.hidden)return;
  if(document.getElementById("avondPodium"))
   document.getElementById("meerVote")?.remove();
  const terug=document.getElementById("continueGame");
  if(terug&&terug.textContent.trim()==="Verder spelen")
   terug.textContent="Terug naar lobby";
 },700);
}
const RONDE_AK_JS="("+rondeAkClient.toString()+")();";
// ============================================================
// RONDE AL — Finale foutgrens (root cause "spelweergave liep
// vast", Franks screenshots 28-12):
//
// De client is een keten van 40+ lagen die renderState /
// renderGame / addMessage om elkaar heen wikkelen. Eén throw
// in één laag (of één message-type) sloeg alle latere lagen
// over én de kop-handler verving daarna het hele spelscherm
// door "De spelweergave liep vast". Omdat dezelfde state elke
// broadcast terugkwam, leek het constant vast te lopen, en
// de lobbytafel bleef leeg omdat die laag nooit aan de beurt
// kwam. De foutgrens van ronde AD zat midden in de keten;
// elke nieuwe ronde wikkelde er weer buiten omheen.
//
// Fix: deze laag is de LAATSTE clientlaag. Hij vangt elke
// renderfout op, bewaart het laatst goede scherm (snapshot),
// herstelt dat in plaats van een vastloop-scherm te tonen,
// en zorgt dat spelers in de lobby altijd zichtbaar blijven.
// De kop-handler wist gameContent bovendien nooit meer.
// Alleen Franks 3 spellen; geen spelwijzigingen.
// ============================================================
function rondeAlClient(){
 const $=id=>document.getElementById(id);
 let alLaatsteState=null,alGoedeHtml="",alFouten=0,alToastTijd=0;

 function alMeld(fout,waar){
  alFouten++;
  try{window.__fhLaatsteRenderfout=String(fout?.stack||fout?.message||fout)}catch(e){}
  console.error("Feesthal renderfout opgevangen ("+waar+")",fout);
  const nu=Date.now();
  if(nu-alToastTijd>8000){
   alToastTijd=nu;
   try{window.__fhToast?.("Even hapering",
    "Het scherm is automatisch hersteld; je spel loopt door.",{duur:3500})}catch(e){}
  }
 }
 function alSnapshot(){
  try{
   const gc=$("gameContent");
   if(gc&&gc.innerHTML&&!gc.innerHTML.includes("spelweergave liep vast"))
    alGoedeHtml=gc.innerHTML;
  }catch(e){}
 }
 function alHerstelScherm(){
  try{
   const gc=$("gameContent");
   if(!gc)return;
   const kapot=!gc.innerHTML||gc.innerHTML.includes("spelweergave liep vast");
   if(kapot&&alGoedeHtml){gc.innerHTML=alGoedeHtml;return}
   if(kapot&&alLaatsteState?.game){
    const namen=(alLaatsteState.players||[])
     .map(p=>escapeHtml(p.name||"Speler")).join(", ");
    gc.innerHTML='<div class="game-stage"><h2>Even opnieuw laden</h2>'+
     '<p>De verbinding met de kamer is er nog. Aan tafel: '+namen+'</p>'+
     '<button type="button" id="alOpnieuw">Scherm opnieuw openen</button></div>';
    $("alOpnieuw")?.addEventListener("click",()=>{
     try{alBinnenState(alLaatsteState);alSnapshot()}
     catch(e){try{location.reload()}catch(e2){}}
    });
   }
  }catch(e){}
 }
 function alSpelersZichtbaar(d){
  // Lobby zonder spel: spelers mogen nooit onzichtbaar zijn,
  // ook niet als een eerdere laag halverwege stopte.
  try{
   if(!d||d.game)return;
   const spelers=d.players||[];
   if(!spelers.length)return;
   const tafel=$("lqTafel");
   const strip=$("adSpelers");
   const tafelOk=tafel&&tafel.querySelector(".lq-stoel .lq-naam");
   if(tafelOk||(strip&&strip.style.display!=="none"&&strip.innerHTML))return;
   const home=$("panel-home");
   if(!home)return;
   let nood=$("alSpelers");
   if(!nood){
    nood=document.createElement("div");nood.id="alSpelers";
    nood.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;"+
     "padding:10px 12px;border-radius:16px;background:rgba(0,0,0,.28);font-weight:750";
    home.prepend(nood);
   }
   nood.innerHTML="<span>👥 Aan tafel ("+spelers.length+"):</span>"+
    spelers.map(p=>"<span>"+escapeHtml(p.name||"Speler")+
     (p.host?" 👑":"")+(p.connected?"":" · even weg")+"</span>").join("");
  }catch(e){}
 }

 const alBinnenState=renderState;
 renderState=function(d){
  alLaatsteState=d;
  try{alBinnenState(d)}
  catch(e){alMeld(e,"renderState");alHerstelScherm()}
  alSnapshot();
  alSpelersZichtbaar(d);
 };
 const alBinnenGame=renderGame;
 renderGame=function(g){
  try{alBinnenGame(g)}
  catch(e){alMeld(e,"renderGame");alHerstelScherm()}
  alSnapshot();
 };
 const alBinnenMsg=addMessage;
 addMessage=function(m){
  try{alBinnenMsg(m)}catch(e){alMeld(e,"addMessage")}
 };
 if(typeof paintDrawStroke==="function"){
  const alBinnenStroke=paintDrawStroke;
  paintDrawStroke=function(st){
   try{alBinnenStroke(st)}catch(e){alMeld(e,"drawStroke")}
  };
 }
 if(typeof clearDrawCanvas==="function"){
  const alBinnenClear=clearDrawCanvas;
  clearDrawCanvas=function(){
   try{alBinnenClear()}catch(e){alMeld(e,"drawClear")}
  };
 }
 window.__fhRenderFouten=()=>alFouten;
}
const RONDE_AL_JS="("+rondeAlClient.toString()+")();";
// ============================================================
// FEESTHAL eindblok: routes en pagina. Dit is het LAATSTE onderdeel van src/index.js.
// Geen andere `export default` in het bestand.
// ============================================================

// Cloudflare/esbuild (keepNames) zet __name(...)-aanroepen in de client-functies,
// maar de helper zelf staat alleen in de worker-bundle. Zonder deze regel crasht
// elk client-script direct met "ReferenceError: __name is not defined" en ziet de
// speler alleen de oude pagina. Daarom de helper voor elk script meegeven.
const CLIENT_HELPER="var __name=typeof __name==='function'?__name:function(fn){return fn};\n";
const SCRIPT_VERSIE="20261228bg";
// Scripts zijn versie-gestempeld in de URL; alleen de huidige
// versie mag immutable gecached worden. HTML blijft no-store,
// dus een versie-bump invalideert alles netjes.
function jsResponse(src,u){
 const huidig=u&&u.searchParams.get("v")===SCRIPT_VERSIE;
 return new Response(CLIENT_HELPER+src,{headers:{"content-type":"text/javascript; charset=utf-8",
  "cache-control":huidig?"public, max-age=31536000, immutable":"no-store"}})}

export default{
 async fetch(request,env){
  const u=new URL(request.url);

  // Pagina met alle client-scripts, in deze volgorde
  if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HTML.replace('<script src="/feest.js"></script>','').replace("</body>",'<script src="/pano.js?v=20261228bg"></script><script src="/extras.js?v=20261228bg"></script><script src="/telefoon.js?v=20261228bg"></script><script src="/meer.js?v=20261228bg"></script><script src="/alles.js?v=20261228bg"></script><script src="/feest.js?v=20261228bg"></script><script src="/zaterdag.js?v=20261228bg"></script><script src="/ux.js?v=20261228bg"></script><script src="/verbeter.js?v=20261228bg"></script><script src="/selectie.js?v=20261228bg"></script><script src="/features.js?v=20261228bg"></script><script src="/eenscherm.js?v=20261228bg"></script><script src="/plezier.js?v=20261228bg"></script><script src="/liquid.js?v=20261228bg"></script><script src="/ronde-a.js?v=20261228bg"></script><script src="/ronde-b.js?v=20261228bg"></script><script src="/ronde-c.js?v=20261228bg"></script><script src="/ronde-d.js?v=20261228bg"></script><script src="/ronde-e.js?v=20261228bg"></script><script src="/ronde-h.js?v=20261228bg"></script><script src="/ronde-i.js?v=20261228bg"></script><script src="/ronde-j.js?v=20261228bg"></script><script src="/ronde-k.js?v=20261228bg"></script><script src="/ronde-l.js?v=20261228bg"></script><script src="/ronde-n.js?v=20261228bg"></script><script src="/ronde-o.js?v=20261228bg"></script><script src="/ronde-p.js?v=20261228bg"></script><script src="/ronde-q.js?v=20261228bg"></script><script src="/ronde-r.js?v=20261228bg"></script><script src="/ronde-s.js?v=20261228bg"></script><script src="/ronde-t.js?v=20261228bg"></script><script src="/ronde-u.js?v=20261228bg"></script><script src="/ronde-v.js?v=20261228bg"></script><script src="/ronde-w.js?v=20261228bg"></script><script src="/ronde-x.js?v=20261228bg"></script><script src="/ronde-y.js?v=20261228bg"></script><script src="/ronde-z.js?v=20261228bg"></script><script src="/ronde-aa.js?v=20261228bg"></script><script src="/ronde-ab.js?v=20261228bg"></script><script src="/ronde-ac.js?v=20261228bg"></script><script src="/ronde-ad.js?v=20261228bg"></script><script src="/ronde-ae.js?v=20261228bg"></script><script src="/ronde-af.js?v=20261228bg"></script><script src="/ronde-ag.js?v=20261228bg"></script><script src="/ronde-ah.js?v=20261228bg"></script><script src="/ronde-ai.js?v=20261228bg"></script><script src="/ronde-aj.js?v=20261228bg"></script><script src="/ronde-ak.js?v=20261228bg"></script><script src="/ronde-al.js?v=20261228bg"></script></body>'),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});

  if(u.pathname==="/pano.js")return jsResponse(PANO_JS,u);
  if(u.pathname==="/extras.js")return jsResponse(EXTRA_JS,u);
  if(u.pathname==="/telefoon.js")return jsResponse(TELEFOON_JS,u);
  if(u.pathname==="/meer.js")return jsResponse(MEER_JS,u);
  if(u.pathname==="/alles.js")return jsResponse(ALLES_JS,u);
  if(u.pathname==="/feest.js")return jsResponse(FEEST_JS,u);
  if(u.pathname==="/zaterdag.js")return jsResponse(ZATERDAG_JS,u);
  if(u.pathname==="/ux.js")return jsResponse(UX_JS,u);
  if(u.pathname==="/verbeter.js")return jsResponse(VERBETER_JS,u);
  if(u.pathname==="/selectie.js")return jsResponse(SELECTIE_JS,u);
  if(u.pathname==="/features.js")return jsResponse(FEATURES_JS,u);
  if(u.pathname==="/eenscherm.js")return jsResponse(EENSCHERM_JS,u);
  if(u.pathname==="/plezier.js")return jsResponse(PLEZIER_JS,u);
  if(u.pathname==="/liquid.js")return jsResponse(LIQUID_JS,u);
  if(u.pathname==="/ronde-a.js")return jsResponse(RONDE_A_JS,u);
  if(u.pathname==="/ronde-b.js")return jsResponse(RONDE_B_JS,u);
  if(u.pathname==="/ronde-c.js")return jsResponse(RONDE_C_JS,u);
  if(u.pathname==="/ronde-d.js")return jsResponse(RONDE_D_JS,u);
  if(u.pathname==="/ronde-e.js")return jsResponse(RONDE_E_JS,u);
  if(u.pathname==="/ronde-h.js")return jsResponse(RONDE_H_JS,u);
  if(u.pathname==="/ronde-i.js")return jsResponse(RONDE_I_JS,u);
  if(u.pathname==="/ronde-j.js")return jsResponse(RONDE_J_JS,u);
  if(u.pathname==="/ronde-k.js")return jsResponse(RONDE_K_JS,u);
  if(u.pathname==="/ronde-l.js")return jsResponse(RONDE_L_JS,u);
  if(u.pathname==="/ronde-n.js")return jsResponse(RONDE_N_JS,u);
  if(u.pathname==="/ronde-o.js")return jsResponse(RONDE_O_JS,u);
  if(u.pathname==="/ronde-p.js")return jsResponse(RONDE_P_JS,u);
  if(u.pathname==="/ronde-q.js")return jsResponse(RONDE_Q_JS,u);
  if(u.pathname==="/ronde-r.js")return jsResponse(RONDE_R_JS,u);
  if(u.pathname==="/ronde-s.js")return jsResponse(RONDE_S_JS,u);
  if(u.pathname==="/ronde-t.js")return jsResponse(RONDE_T_JS,u);
  if(u.pathname==="/ronde-u.js")return jsResponse(RONDE_U_JS,u);
  if(u.pathname==="/ronde-v.js")return jsResponse(RONDE_V_JS,u);
  if(u.pathname==="/ronde-w.js")return jsResponse(RONDE_W_JS,u);
  if(u.pathname==="/ronde-x.js")return jsResponse(RONDE_X_JS,u);
  if(u.pathname==="/ronde-y.js")return jsResponse(RONDE_Y_JS,u);
  if(u.pathname==="/ronde-z.js")return jsResponse(RONDE_Z_JS,u);
  if(u.pathname==="/ronde-aa.js")return jsResponse(RONDE_AA_JS,u);
  if(u.pathname==="/ronde-ab.js")return jsResponse(RONDE_AB_JS,u);
  if(u.pathname==="/ronde-ac.js")return jsResponse(RONDE_AC_JS,u);
  if(u.pathname==="/ronde-ad.js")return jsResponse(RONDE_AD_JS,u);
  if(u.pathname==="/ronde-ae.js")return jsResponse(RONDE_AE_JS,u);
  if(u.pathname==="/ronde-af.js")return jsResponse(RONDE_AF_JS,u);
  if(u.pathname==="/ronde-ag.js")return jsResponse(RONDE_AG_JS,u);
  if(u.pathname==="/ronde-ah.js")return jsResponse(RONDE_AH_JS,u);
  if(u.pathname==="/ronde-ai.js")return jsResponse(RONDE_AI_JS,u);
  if(u.pathname==="/ronde-aj.js")return jsResponse(RONDE_AJ_JS,u);
  if(u.pathname==="/ronde-ak.js")return jsResponse(RONDE_AK_JS,u);
  if(u.pathname==="/ronde-al.js")return jsResponse(RONDE_AL_JS,u);
  if(u.pathname==="/api/streetview-config"){
   // Nooit de sleutel zelf in config/state: alleen of hij er is
   // en welke route actief is. Zonder sleutel: 360-foto's.
   const sleutel=!!env?.GOOGLE_MAPS_API_KEY;
   const route=!sleutel?"foto":(env?.STREETVIEW_ROUTE==="js"?"js":"embed");
   return new Response(JSON.stringify({beschikbaar:sleutel,route,fallback:"360-foto"}),
    {headers:{"content-type":"application/json","cache-control":"no-store"}});
  }
  if(u.pathname==="/api/maps-js-loader.js"){
   // Maps JavaScript API-route (voorbereid, inert zonder sleutel):
   // laadt Google Maps JS pas als Frank een sleutel in de Worker
   // zet én STREETVIEW_ROUTE=js. Sleutel hoort in Google Cloud
   // beperkt te worden op HTTP-referrer + API.
   if(!env?.GOOGLE_MAPS_API_KEY||env?.STREETVIEW_ROUTE!=="js")
    return new Response("// Street View JS-route niet actief\n",
     {status:404,headers:{"content-type":"text/javascript","cache-control":"no-store"}});
   const js="window.__fhMapsKlaar=new Promise(function(res,rej){"
    +"window.__fhMapsCb=function(){res(window.google)};"
    +"window.gm_authFailure=function(){rej(new Error('gm_authFailure'))};"
    +"var s=document.createElement('script');s.async=true;"
    +"s.src='https://maps.googleapis.com/maps/api/js?key="
    +encodeURIComponent(env.GOOGLE_MAPS_API_KEY)
    +"&v=weekly&callback=__fhMapsCb';"
    +"s.onerror=function(){rej(new Error('maps-js laden mislukt'))};"
    +"document.head.appendChild(s);});\n";
   return new Response(js,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
  }
  if(u.pathname.startsWith("/pano-foto/")){
   // Stateless: DO en worker zijn andere isolates, dus bouw de
   // tokenmap hier opnieuw op uit de gecureerde plekken.
   const token=u.pathname.slice(11);
   let bron=globalThis.__panoFoto?.get(token);
   if(!bron){
    for(const plek of PANO_PLEKKEN){
     for(const kandidaat of [plek.img,String(plek.img).replace("/1920px-","/1280px-")]){
      let h=5381;const s=String(kandidaat);
      for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
      if(h.toString(36)+s.length.toString(36)===token){bron=kandidaat;break}
     }
     if(bron)break;
    }
   }
   if(!bron)return new Response("Not found",{status:404});
   const varianten=[bron,bron.replace("/1280px-","/800px-"),
    bron.replace("/1280px-","/1920px-"),bron.replace("/1920px-","/1280px-")];
   for(const v of [...new Set(varianten)]){
    try{
     const foto=await fetch(v);
     if(foto.ok)return new Response(foto.body,{status:200,headers:{
      "content-type":foto.headers.get("content-type")||"image/jpeg",
      "cache-control":"public, max-age=86400"}});
    }catch(e){}
   }
   return new Response("Foto niet bereikbaar",{status:502});
  }

  // Alltime-klassement (aparte opslag)
  if(u.pathname==="/api/lb")return env.ROOMS.get(env.ROOMS.idFromName("GLOBAL")).fetch("https://room/lb-get");

  if(u.pathname==="/api/rooms"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const hostId=String(b.hostId||"").slice(0,64);
   if(!hostId)return json({error:"Ontbrekende speler-id."},400);
   for(let i=0;i<8;i++){
    const code=randomCode();
    const r=await env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({hostId,code})});
    if(r.status===201)return r;
   }
   return json({error:"Kon geen vrije kamer maken."},503);
  }
  if(u.pathname==="/api/join"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const code=String(b.code||"").toUpperCase();
   if(!ROOM_CODE.test(code))return json({error:"Ongeldige kamercode."},400);
   return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/check?id="+encodeURIComponent(String(b.id||"").slice(0,64)));
  }
  const m=u.pathname.match(/^\/api\/ws\/([A-HJ-NP-Z]{4})$/);
  if(m&&request.headers.get("Upgrade")?.toLowerCase()==="websocket")return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(new Request(new URL("https://room/ws"+u.search),request));

  return new Response("Not found",{status:404});
 }
};
