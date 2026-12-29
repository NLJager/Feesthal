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
  if(document.hidden)return;
  try{
   const g=state?.game;if(!g||!g.endsAt||g.revealed)return;
   const rest=Math.max(0,Math.ceil((g.endsAt-(window.__fhServerNu?window.__fhServerNu():Date.now()))/1000));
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
