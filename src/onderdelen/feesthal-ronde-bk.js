// RONDE BK — pixel-perfect, Apple-clean maar Feesthal-
// feestelijk: oranje identiteit, liquid glass, SF-achtige
// typografie, zachte schaduwen, grote radii, subtiele blur.
// Kruisknop symmetrische rand + centrisch, karakterlabels
// breken op lettergreep, CTA een regel, spacing uniform.
function rondeBkClient(){
 const css=document.createElement("style");css.id="bkCss";
 css.textContent=`
 :root{--bk-r:24px;--bk-r2:18px;--bk-gap:8px;
  --bk-glas:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.05));
  --bk-rand:rgba(255,255,255,.32);
  --bk-schaduw:0 10px 30px rgba(0,0,0,.32),0 2px 8px rgba(0,0,0,.18)}
 html body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",system-ui,sans-serif!important;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;letter-spacing:-.01em}
 html body h1,html body h2,html body h3{letter-spacing:-.02em}
 html body .card,html body .brand{border-radius:var(--bk-r)!important;
  box-shadow:var(--bk-schaduw),inset 0 0 0 1px rgba(255,255,255,.12)!important;
  backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4)}
 html body .brand{padding:6px 6px 6px 10px!important;min-height:62px;
  display:flex;align-items:center;gap:10px}
 html body .brand-mark{width:38px!important;height:38px!important;border-radius:14px!important;
  display:grid!important;place-items:center;font-size:15px!important;line-height:1}
 html body .brand .es-fs-knop,html body #codeBar .es-fs-knop{
  display:grid!important;place-items:center;line-height:1!important;padding:0!important;
  background:var(--bk-glas)!important;border:1px solid var(--bk-rand)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 6px 16px rgba(0,0,0,.32)!important;
  text-shadow:none!important;color:#fff!important}
 html body .brand .es-fs-knop{width:48px!important;height:48px!important;min-height:48px!important;border-radius:18px!important;margin-left:auto}
 html body #codeBar .es-fs-knop{border-radius:14px!important}
 html body button{border-radius:var(--bk-r2)}
 html body button:active{transform:scale(.98)}
 html body #setup{gap:var(--bk-gap)!important}
 html body #apStappen{margin:0!important}
 html body #setup #avatarGrid{padding:2px 0 0!important;gap:7px!important;margin-top:8px!important}
 html body #setup button.avatar-choice{display:flex!important;flex-direction:column;align-items:center;
  justify-content:center;padding:8px 2px 6px!important;border-radius:16px!important}
 html body #setup button.avatar-choice .portrait{width:38px!important;height:38px!important}
 html body #setup button.avatar-choice span{display:flex!important;align-items:center;justify-content:center;
  text-align:center;min-height:calc(2*1.15em)!important;hyphens:auto;
  overflow-wrap:break-word!important;word-break:normal!important;line-height:1.15}
 html body #setup button.avatar-choice.selected{outline-offset:-2px!important}
 html body #setup button.avatar-choice:not(.selected){opacity:.82!important}
 html body #setup #error:empty{min-height:0!important;margin:0!important}
 html body #selCtaBalk{grid-template-columns:1.3fr 1fr!important;margin-top:0!important;
  border-radius:var(--bk-r)!important;box-shadow:var(--bk-schaduw)!important;
  backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4)}
 html body #selCtaBalk button{display:flex!important;align-items:center;justify-content:center;gap:6px;
  line-height:1.15;padding:10px!important;min-height:56px;border-radius:18px!important}
 html body input,html body select{border-radius:14px!important}
 html body .tab,html body .bj-chip,html body [class*="chip"]{border-radius:999px}
 html body [class*="overlay"],html body [class*="modal"],html body [class*="sheet"]{
  border-radius:28px;box-shadow:var(--bk-schaduw)}
 html body button:focus-visible,html body input:focus-visible{
  outline:3px solid rgba(255,255,255,.9)!important;outline-offset:2px}
 @media (prefers-reduced-motion:reduce){html body button:active{transform:none}}`;
 document.head.appendChild(css);
 // Soft hyphens: labels breken op lettergreep, niet midden woord
 const breek={"Drakentemmer":"Draken\u00adtemmer","Ruimtewezen":"Ruimte\u00adwezen",
  "Avonturier":"Avontu\u00adrier","Kunstenaar":"Kunste\u00adnaar","Zeemeermin":"Zee\u00admeermin",
  "Professor":"Pro\u00adfessor"};
 const fix=()=>{document.querySelectorAll("#avatarGrid .avatar-choice span").forEach(s=>{
   const t=s.textContent.trim();if(breek[t])s.textContent=breek[t]});
  const c=document.getElementById("create");
  if(c&&/Start een nieuwe spelavond/.test(c.textContent))c.textContent="✦ Nieuwe spelavond";};
 fix();const bkGrid=document.getElementById("avatarGrid");
 if(bkGrid)new MutationObserver(fix).observe(bkGrid,{childList:true,subtree:true});
}
const RONDE_BK_JS=`(${rondeBkClient.toString()})();`;
