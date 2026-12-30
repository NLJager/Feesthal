// RONDE CN — bugfix Frank 30-12: Meedoen onderin is de echte
// #join-knop (selectie verplaatste hem naar de CTA-balk), dus
// tikken joinde direct met lege code -> foutmelding, geen
// codeveld, scherm liep vast op scroll/toast. Nu: eerste tik
// opent het codeveld zichtbaar boven de CTA-balk en focust het;
// pas met geldige 4-lettercode doet Meedoen echt mee.
function rondeCnClient(){
 const $=id=>document.getElementById(id);
 const css=document.createElement("style");css.id="cnCss";
 css.textContent=`
 html body.cn-join-open #setup #joinBox{display:flex!important;
  flex-direction:column!important;align-items:stretch!important;
  gap:8px;padding:12px;flex:none;position:relative;z-index:6;
  scroll-margin-bottom:110px}
 html body.cn-join-open #setup #joinBox h2{margin:0;font-size:16px}
 html body.cn-join-open #setup #joinBox label{display:none!important}
 html body.cn-join-open #setup #joinBox input{width:100%!important;
  min-height:56px;font-size:26px;letter-spacing:10px;text-align:center;
  text-transform:uppercase;box-sizing:border-box}
 html body.cn-join-open #setup #joinBox #join{display:none!important}`;
 document.head.appendChild(css);
 const geldig=()=>/^[A-HJ-NP-Z]{4}$/.test(
  ($("roomcode")?.value||"").trim().toUpperCase());
 const openCodeveld=()=>{
  const box=$("joinBox"),balk=$("selCtaBalk");
  if(!box)return;
  document.body.classList.add("rz-join-open","cm-join-open","cn-join-open");
  box.classList.remove("hidden");
  const kop=box.querySelector("h2");
  if(kop)kop.textContent="Vul de kamercode in";
  // Direct boven de CTA-balk: altijd in beeld, niet eronder.
  if(balk&&box.nextElementSibling!==balk)balk.before(box);
  const fout=$("error");if(fout)fout.textContent="";
  box.scrollIntoView?.({behavior:"auto",block:"center"});
  setTimeout(()=>{try{$("roomcode")?.focus?.({preventScroll:true})}
   catch(e){$("roomcode")?.focus?.()}},60);
 };
 document.addEventListener("click",e=>{
  const knop=e.target?.closest?.("#join,#showJoin");
  if(!knop||document.body.hasAttribute("data-inroom"))return;
  if(knop.id==="join"&&geldig())return; // echte join mag door
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation?.();
  openCodeveld();
 },true);
 // Join-link met code: veld open tonen, niet auto-vastlopen.
 const params=new URLSearchParams(location.search||"");
 if(/^[A-HJ-NP-Z]{4}$/.test((params.get("kamer")||params.get("code")||"").toUpperCase()))
  setTimeout(openCodeveld,120);
}
const RONDE_CN_JS="("+rondeCnClient.toString()+")();";
