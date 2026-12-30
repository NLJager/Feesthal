// ============================================================
// RONDE DB — codevak blokkeerde alles eronder (Frank, 30-12):
// "Het vak is bovenaan, maar ik kan dan niks meer met wat
// daaronder staat."
// DA zette het hele codevak (kop + veld) vast bovenaan; dat
// dekte de merkrij/karakterkaart af en er was geen weg terug
// behalve joinen. Nu: compacte balk bovenaan (alleen veld +
// sluitknop, geen kop), foutmelding eronder in dezelfde balk,
// en een ✕ die het vak sluit, het toetsenbord weghaalt en
// alles eronder weer bereikbaar maakt. Code blijft staan,
// dus opnieuw Meedoen opent/joint direct. Boven het
// toetsenbord blijft de code leesbaar (vast bovenaan).
// ============================================================
function rondeDbClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="dbCss";
 css.textContent=`
 html body.cn-join-open:not([data-inroom]) #setup #joinBox{
  flex-direction:row!important;flex-wrap:wrap!important;
  align-items:center!important;gap:8px!important;
  padding:8px!important}
 html body.cn-join-open:not([data-inroom]) #setup #joinBox h2{
  display:none!important}
 html body.cn-join-open:not([data-inroom]) #setup #joinBox #roomcode{
  flex:1 1 auto!important;width:auto!important;min-width:0!important;
  min-height:48px!important;font-size:24px!important}
 html body.cn-join-open:not([data-inroom]) #setup #joinBox #cwCodeFout{
  flex:1 1 100%!important}
 #dbSluit{flex:0 0 48px;width:48px;height:48px;min-height:48px;
  border-radius:14px;font-size:20px;font-weight:900;line-height:1;
  display:none;align-items:center;justify-content:center;cursor:pointer}
 html body.cn-join-open:not([data-inroom]) #dbSluit{display:flex}`;
 document.head.appendChild(css);
 const box=$("joinBox");
 if(!box||$("dbSluit"))return;
 const sluit=document.createElement("button");
 sluit.id="dbSluit";sluit.type="button";sluit.textContent="✕";
 sluit.setAttribute?.("aria-label","Codevak sluiten");
 sluit.title="Sluiten";
 box.appendChild(sluit);
 const sluitVak=()=>{
  document.body.classList.remove(
   "rz-join-open","cm-join-open","cn-join-open","cv-join-fout");
  box.classList.add("hidden");
  $("cwCodeFout")?.classList?.remove("cw-aan");
  const veld=$("roomcode");
  if(veld&&document.activeElement===veld)veld.blur?.();
 };
 sluit.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();
  e.stopImmediatePropagation?.();
  sluitVak();
 });
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"
   &&document.body.classList.contains("cn-join-open")
   &&!document.body.hasAttribute("data-inroom"))sluitVak();
 });
}
const RONDE_DB_JS="("+rondeDbClient.toString()+")();";
