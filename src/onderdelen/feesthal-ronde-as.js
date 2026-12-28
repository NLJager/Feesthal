// ============================================================
// RONDE AS — functies alles, telefoon-only (Frank 28-12:
// "Voeg functies alles toe" + correctie "geen TV-modus,
// puur op 1 of ieders telefoon").
// TV-ingangen verdwijnen, tv-parameter wordt gestript. Extra's
// draaien op de telefoon zelf (geen extra DO-verbruik):
// statistieken, avondalbum delen, eigen woorden bewaren/
// delen, toegankelijkheid, Henk-presentatorzin, uitnodiging
// delen. Alleen Franks 3 spellen, geen nieuwe spellen.
// ============================================================
function rondeAsClient(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

 // Geen TV-modus: parameter strippen, TV-knoppen/links weg.
 try{const u=new URL(location.href);
  if(u.searchParams.has("tv")){u.searchParams.delete("tv");
   history.replaceState(null,"",u.pathname+u.search+u.hash)}}catch(e){}
 const geenTv=()=>document.querySelectorAll(
  "#rcTvOpen,#rcTvLink,[data-tv],a[href*='tv=1']").forEach(el=>{
   const rij=el.closest?.(".rc-rij,.inst-rij,li")||el;rij.remove()});
 geenTv();setInterval(()=>{if(!document.hidden)geenTv()},2000);

 const st=document.createElement("style");st.id="asStijl";
 st.textContent=`
 #asKnop{width:100%;margin:8px 0;padding:13px;border-radius:16px;
  font-weight:800;font-size:16px}
 #asPaneel{position:fixed;inset:0;z-index:90;display:none;
  align-items:flex-end;justify-content:center;
  background:rgba(0,0,0,.55)}
 #asPaneel.open{display:flex}
 #asKaart{width:min(560px,100%);max-height:92dvh;overflow:auto;
  border-radius:22px 22px 0 0;padding:16px;
  background:var(--kaart,#3a1c07);color:inherit;
  padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}
 #asKaart h2{margin:0 0 4px;font-size:22px}
 #asKaart h3{margin:16px 0 6px;font-size:16px}
 #asKaart button{padding:11px 14px;border-radius:13px;
  font-weight:700;margin:4px 4px 4px 0}
 #asKaart input{width:100%;padding:12px;border-radius:12px;
  margin:4px 0;font-size:16px;box-sizing:border-box}
 .as-rij{display:flex;justify-content:space-between;gap:10px;
  padding:7px 0;border-bottom:1px solid rgba(255,255,255,.14)}
 body.as-grote-tekst{font-size:118%}
 /* AW: geen body-filter (breekt position:fixed-balken in de
    scrollende lobby); contrast via donkere kaart + randen. */
 body.as-contrast{--kaart:#160a01}
 body.as-contrast button{outline:2px solid rgba(255,255,255,.55);
  outline-offset:1px}
 body.as-contrast a{text-decoration:underline}
 body.as-rustig *,body.as-rustig *::before,body.as-rustig *::after{
  animation:none!important;transition:none!important}
 @media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;
   transition:none!important}}`;
 document.head.appendChild(st);

 const prefs=ls.get("fh-as-prefs",{});
 const pasPrefsToe=()=>{
  document.body.classList.toggle("as-grote-tekst",!!prefs.groot);
  document.body.classList.toggle("as-contrast",!!prefs.contrast);
  document.body.classList.toggle("as-rustig",!!prefs.rustig)};
 pasPrefsToe();

 const paneel=document.createElement("div");paneel.id="asPaneel";
 paneel.setAttribute("role","dialog");paneel.setAttribute("aria-modal","true");
 paneel.setAttribute("aria-label","Extra functies");
 paneel.innerHTML=`<div id="asKaart">
  <h2>✨ Extra aan tafel</h2>
  <div>Alles op je telefoon, geen tv nodig.</div>
  <h3>📊 Statistieken van deze avond</h3><div id="asStats"></div>
  <h3>🏆 Avondalbum</h3>
  <button id="asAlbum">Deel avondalbum</button>
  <button id="asUitnodig">Deel uitnodiging</button>
  <h3>✏️ Eigen woorden</h3>
  <input id="asTeken" placeholder="Eigen tekenwoord, bijv. bitterbal" maxlength="40">
  <input id="asWhite" placeholder="Mr White-paar, bijv. oliebol / appelbol" maxlength="80">
  <button id="asBewaar">Bewaar op mijn telefoon</button>
  <button id="asStuur">Stuur voorstel naar chat</button>
  <div id="asEigen"></div>
  <h3>♿ Toegankelijkheid</h3>
  <button id="asGroot">Grote tekst</button>
  <button id="asContrast">Meer contrast</button>
  <button id="asRustig">Minder beweging</button>
  <h3>🧹 Henk de Hausmeister</h3>
  <button id="asHenk">Henk zegt iets</button>
  <button id="asTril">Test trillen</button>
  <div style="margin-top:14px"><button id="asSluit">Sluiten</button></div>
 </div>`;
 document.body.appendChild(paneel);

 const spelers=()=>{try{return (typeof state!=="undefined"&&state?.players)||[]}catch(e){return[]}};
 const tekenStats=()=>{
  const ps=[...spelers()].sort((a,b)=>(b.score||0)-(a.score||0));
  $("asStats").innerHTML=ps.length?ps.map((p,i)=>
   `<div class="as-rij"><span>${i+1}. ${esc(p.name)}${p.host?" 👑":""}</span><b>${p.score||0}</b></div>`).join("")
   :"<div>Nog geen spelers in beeld. Start eerst een lobby.</div>"};
 const eigen=()=>ls.get("fh-as-eigen",{teken:[],white:[]});
 const tekenEigen=()=>{const e=eigen();
  $("asEigen").innerHTML=
   (e.teken.length?`<div>Tekenen: ${e.teken.map(esc).join(", ")}</div>`:"")+
   (e.white.length?`<div>Mr White: ${e.white.map(esc).join(" · ")}</div>`:"")};
 const deel=async(tekst)=>{
  try{if(navigator.share){await navigator.share({text:tekst});return}}
  catch(e){if(e?.name==="AbortError")return}
  try{await navigator.clipboard.writeText(tekst);
   window.__fhToast?.("Gekopieerd","Plak het waar je wilt delen.",{duur:3000})}
  catch(e){window.__fhToast?.("Delen lukt niet",tekst,{duur:6000})}};

 $("asAlbum").onclick=()=>{const ps=[...spelers()]
   .sort((a,b)=>(b.score||0)-(a.score||0));
  deel("🏆 Feesthal-avondalbum\n"+(ps.length?ps.map((p,i)=>
   `${i+1}. ${p.name} — ${p.score||0} punten`).join("\n")
   :"Nog geen stand.")+"\nGespeeld: Waar ben ik? · Teken & Raad · Mr White")};
 $("asUitnodig").onclick=()=>{
  // AW-fix: deel de echte join-link met kamercode, niet de
  // kale URL (daar landt een gast zonder code op start).
  let link=location.href;
  try{const code=(typeof room!=="undefined"&&room)||
    new URL(location.href).searchParams.get("kamer");
   if(code)link=location.origin+location.pathname+
    "?kamer="+encodeURIComponent(code)}catch(e){}
  deel("🍺 Doe mee aan Feesthal! Open de link op je telefoon en join de lobby: "+link)};
 $("asBewaar").onclick=()=>{const e=eigen();
  const t=$("asTeken").value.trim(),w=$("asWhite").value.trim();
  if(t&&!e.teken.includes(t))e.teken.push(t);
  if(w&&!e.white.includes(w))e.white.push(w);
  ls.set("fh-as-eigen",e);tekenEigen();
  window.__fhToast?.("Bewaard","Eigen woorden staan op je telefoon.",{duur:3000})};
 $("asStuur").onclick=()=>{const e=eigen();
  const delen=[...e.teken.map(x=>"tekenwoord: "+x),
   ...e.white.map(x=>"Mr White-paar: "+x)];
  if(!delen.length){window.__fhToast?.("Nog leeg",
   "Bewaar eerst een eigen woord.",{duur:3000});return}
  try{send("chat",{text:"✏️ Eigen voorstel — "+delen.join(" · ")})}catch(err){}};
 const wissel=(k)=>{prefs[k]=!prefs[k];ls.set("fh-as-prefs",prefs);pasPrefsToe()};
 $("asGroot").onclick=()=>wissel("groot");
 $("asContrast").onclick=()=>wissel("contrast");
 $("asRustig").onclick=()=>wissel("rustig");
 $("asTril").onclick=()=>{try{navigator.vibrate?.([60,40,60])}catch(e){}};
 $("asHenk").onclick=()=>{
  const zinnen=["Henk hier. Even tussen het vegen door: wie wint er vanavond?",
   "Henk hier. Bitterballen zijn geen strategie, maar het helpt wel.",
   "Henk hier. Klazienaveen kijkt mee. Zwartemeer ook, jaloers.",
   "Henk hier. Telefoons aan tafel, tv blijft uit. Zo hoort het."];
  const zin=zinnen[Math.floor(Math.random()*zinnen.length)];
  window.__fhToast?.("🧹 Henk de Hausmeister",zin,{duur:5000});
  try{const u=new SpeechSynthesisUtterance(zin);u.lang="nl-NL";
   speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
 const sluit=()=>paneel.classList.remove("open");
 $("asSluit").onclick=sluit;
 paneel.addEventListener("click",e=>{if(e.target===paneel)sluit()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")sluit()});

 const zetKnop=()=>{
  if($("asKnop"))return;
  const doel=$("panel-home")||$("lobby");if(!doel)return;
  const b=document.createElement("button");b.id="asKnop";
  b.textContent="✨ Extra: stats, album, eigen woorden";
  b.onclick=()=>{tekenStats();tekenEigen();paneel.classList.add("open")};
  doel.append(b)};
 zetKnop();setInterval(()=>{if(!document.hidden)zetKnop()},2000);
}
const RONDE_AS_JS="("+rondeAsClient.toString()+")();";
