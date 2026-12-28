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
