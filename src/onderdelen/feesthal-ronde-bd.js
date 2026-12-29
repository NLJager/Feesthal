// ============================================================
// RONDE BD — Franks screenshot-feedback Waar ben ik? (29-12):
// foto laadde niet, 3-2-1 te snel, kaart/panorama mag bijna
// het hele beeld innemen, balken boven de 360-view en
// hulptekst onderin zijn overbodig. Henk zegt direct iets
// zodra de 2e speler joint. (Foto-proxy-User-Agent,
// countdown-tempo en pano-HTML zijn in de brononderdelen
// zelf gefixt; deze laag doet layout + Henk-join.)
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================

// ---------- Henk groet direct bij de 2e join ----------
const bdBaseFetch=FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch=async function(req){
 const u=new URL(req.url);
 const isWs=u.pathname==="/ws";
 const voor=isWs&&this.data?this.connectedIds().length:0;
 const uit=await bdBaseFetch.call(this,req);
 try{
  if(isWs&&this.data&&!this.data.henkBegroet
   &&voor<2&&this.connectedIds().length>=2
   &&this.data.mrFeesthal!==false
   &&!(this.data.game&&this.data.game.id!=="podium")){
   this.data.henkBegroet=true;
   this.data.mrFeesthalLaatste=Date.now();
   const id=(u.searchParams.get("id")||"").slice(0,64);
   const naam=this.data.players?.[id]?.name||"daar";
   const regels=[
    "🧹 Henk de Hausmeister: "+naam+" is binnen. Mooi, dan kan het beginnen. Wie pakt de eerste ronde?",
    "🧹 Henk de Hausmeister: kijk, "+naam+" schuift aan. Tafel compleet genoeg — kies een spel, partyleader.",
    "🧹 Henk de Hausmeister: "+naam+" erbij. Ik heb de vloer al geveegd, nu jullie nog winnen.",
   ];
   const tekst=regels[Math.floor(Math.random()*regels.length)];
   if(this.mrFeesthalSay)this.mrFeesthalSay(tekst);
   else if(this.meerSay)this.meerSay(tekst);
   if(this.commit)await this.commit();
   else if(this.save)await this.save();
  }
 }catch(e){}
 return uit;
};

function rondeBdClient(){
 const $=id=>document.getElementById(id);
 if(!$("bdStijl")){
  const st=document.createElement("style");st.id="bdStijl";
  st.textContent=`
  /* Waar ben ik?: beeld is de baas. Alles boven de 360-view
     tot de bovenste balk is overbodig (Frank 29-12): Nu-doen-
     balk weg, klaar-strip en spelkop tot één dunne regel,
     hulptekst onderin bestaat niet meer (pano-HTML). */
  html body[data-ingame] #gameView:has(#panoStage) #apNu{display:none!important}
  html body[data-ingame] #gameContent:has(#panoStage){padding:6px!important;gap:4px!important}
  html body[data-ingame] #gameContent:has(#panoStage) #vbStrip{
   flex:none!important;flex-direction:row!important;flex-wrap:nowrap!important;
   align-items:center!important;gap:6px!important;margin:0!important}
  html body[data-ingame] #gameContent:has(#panoStage) #vbStrip .vb-strip{
   flex:1 1 auto!important;min-width:0!important;white-space:nowrap!important;
   overflow:hidden!important;text-overflow:ellipsis!important;
   padding:5px 10px!important;font-size:12.5px!important}
  html body[data-ingame] #gameContent:has(#panoStage) #vbStrip .vb-bar{display:none!important}
  html body[data-ingame] #gameContent:has(#panoStage) #vbStrip .vb-host{
   flex:none!important;display:flex!important;gap:5px!important;margin:0!important}
  html body[data-ingame] #gameContent:has(#panoStage) #vbStrip .vb-host button{
   min-height:36px!important;padding:4px 9px!important;font-size:12.5px!important}
  html body[data-ingame] #gameContent:has(#panoStage) .es-spelkop{
   flex:none!important;min-height:0!important;margin:0!important;gap:6px!important}
  html body[data-ingame] #gameContent:has(#panoStage) .es-spelkop .eyebrow{
   font-size:12px!important;white-space:nowrap!important;overflow:hidden!important;
   text-overflow:ellipsis!important}
  html body[data-ingame] #gameContent:has(#panoStage) .live-score{
   padding:2px 10px!important;font-size:12.5px!important}
  html body[data-ingame] #gameContent:has(#panoStage) .live-score strong{font-size:15px!important}
  html body[data-ingame] #gameContent:has(#panoStage) #panoStage{
   flex:1 1 0!important;min-height:0!important;margin-top:2px!important}
  html body[data-ingame] #gameContent:has(#panoStage) #panoActions{
   flex:none!important;margin-top:4px!important}
  html body[data-ingame] #gameContent:has(#panoStage) #panoActions button{
   min-height:50px!important;font-size:15.5px!important;padding:8px 6px!important;
   white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
  html body[data-ingame] #gameContent:has(#panoStage) .pano-hint{display:none!important}
  /* Onthulling: resultaten mogen scrollen, kaart blijft groot */
  html body[data-ingame] #gameContent:has(#panoResults:not(:empty)) #panoStage{
   flex:1.4 1 0!important}
  `;
  document.head.appendChild(st);
 }
}
const RONDE_BD_JS="("+rondeBdClient.toString()+")();";
