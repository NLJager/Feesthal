// RONDE BL — pixel-audit lobby/instellingen/spelschermen:
// tablabel past, geen dode ruimte, tafel liggend ovaal,
// iconen centrisch, banner-budget in spel, pano-status vrij,
// tekenwoord niet afgeknipt, Mr White hints scrollen.
function rondeBlClient(){
 const css=document.createElement("style");css.id="blCss";
 css.textContent=`
 html body .tabs{grid-template-columns:.8fr .95fr .8fr 1.45fr!important}
 html body button.tab{font-size:clamp(11px,3.3vw,12.5px)!important;letter-spacing:-.2px;
  padding:6px 1px!important;display:grid;place-items:center;line-height:1.1}
 html body.rs-instellingen[data-inroom]:not([data-ingame]) #lobby{
  padding-bottom:86px!important;scroll-padding-bottom:86px!important}
 html body #panel-look .setting-section,html body #panel-admin .setting-section{
  border:1px solid rgba(255,255,255,.22)!important;border-radius:18px!important;
  background:linear-gradient(150deg,rgba(255,255,255,.10),rgba(255,255,255,.04))!important}
 html body #panel-look #uxAvatars{padding:8px 2px 4px!important;gap:6px!important}
 html body #panel-look #uxAvatars .avatar-choice .portrait{width:38px!important;height:38px!important}
 html body.ru-lobby #lqTafelBlad{left:14%!important;right:14%!important;top:27%!important;bottom:27%!important}
 html body #panel-home>*{margin-top:0!important;margin-bottom:0!important}
 html body #esSpelRaster{padding:8px 0 2px!important}
 html body #players,html body #scores{padding:2px 0!important}
 html body #roomInvite{grid-template-columns:auto 1fr!important}
 html body #codeBar button,html body #reactBar button,.rb-info-knop,.ru-switch button{
  display:grid!important;place-items:center;line-height:1!important}
 html body[data-ingame] #apNu{margin:0!important;padding:7px 10px!important;font-size:13.5px!important;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 html body[data-ingame] #bjOpdracht,html body[data-ingame] #biWhite{display:none!important}
 html body[data-ingame] #gameContent .bi-banner,html body[data-ingame] #gameContent .bj-banner{
  margin:0!important;padding:7px 10px!important;font-size:13px!important;line-height:1.3}
 html body[data-ingame] #gameContent .bi-balk,html body[data-ingame] #gameContent .bj-balk{padding:3px 2px!important;gap:6px!important}
 html body[data-ingame] #gameContent .bi-chip,html body[data-ingame] #gameContent .bj-chip{min-height:44px!important;padding:6px 12px!important}
 html body[data-ingame] #panoStatus{bottom:60px!important;max-width:calc(72% - 16px)!important;max-height:none;overflow:visible;white-space:normal;overflow-wrap:anywhere}
 html body[data-ingame] #panoClock{max-width:calc(100% - 132px)!important;font-size:14px!important;line-height:1.25}
 html body[data-ingame] #panoActions{display:grid!important;grid-template-columns:1.1fr 1fr .9fr;gap:6px}
 html body[data-ingame] .ri-letters{letter-spacing:clamp(1px,.8vw,3px)!important;overflow-wrap:anywhere;
  font-size:clamp(14px,4.8vw,22px)!important}
 html body[data-ingame] #gameContent>.game-stage:has(.ri-hints),
 html body[data-ingame] #gameContent>.game-stage:has(.ri-stem){
  flex:1 1 0!important;min-height:0;display:flex;flex-direction:column;overflow:hidden}
 html body[data-ingame] .ri-hints{max-height:calc(var(--app-hoogte,100svh)*.26)!important;
  overflow-y:auto!important;min-height:0}
 html body[data-ingame] .ri-stem:has(>button:nth-child(7)){grid-template-columns:repeat(3,1fr)!important;gap:6px}
 html body #reactBar button:focus-visible,html body button.tab:focus-visible{outline-offset:-3px!important}
 body.bj-rustig .tabs button,body.bj-rustig #reactBar button{min-height:0!important}
 @media (orientation:landscape) and (max-height:500px){
  html body[data-ingame] #codeBar{display:none!important}
  html body[data-ingame] #lobby{padding-bottom:8px!important}}`;
 document.head.appendChild(css);
 const meet=()=>{const h=window.visualViewport?.height||innerHeight;
  document.body.classList.toggle("fh-kort",h<=700);
  document.body.classList.toggle("fh-heelkort",h<=560)};
 meet();window.visualViewport?.addEventListener("resize",meet);
}
const RONDE_BL_JS=`(${rondeBlClient.toString()})();`;
