// ============================================================
// FEESTHAL ronde AT: Teken & Raad professioneler.
// Onderzoek skribbl/Gartic/Drawful, toegepast op het bestaande
// spel dat Frank aangaf (geen nieuw spel, geen telefoonketen):
// 1. Woordkeuze moeilijkheid makkelijk/normaal/pittig,
//    pittig = meer punten voor raders én tekenaar.
// 2. Score op snelheid + volgorde; tekenaar per rader + bonus.
// 3. Tempo: helft geraden -> max 20s; op één na -> max 10s.
// 4. Anti-lek chat + dubbele gok geen feed-spam.
// 5. Privé "bijna" alleen bij 1 letter verschil.
// 6. Duimpje voor de tekening, kleine tekenaarbonus.
// 7. Overslaan stemmen bij vastgelopen tekenaar.
// 8. Letterhints gespreid, nooit alles open.
// ============================================================
function atNorm(w){
 return String(w||"").trim().toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()
  .replace(/^(de|het|een) /,"");
}
function atGoed(guess,secret){
 const g=atNorm(guess),s=atNorm(secret);
 if(!g||!s)return false;
 if(g===s)return true;
 if(g+"s"===s||g+"en"===s||s+"s"===g||s+"en"===g)return true;
 const kern=s.split(/\s+/).at(-1);
 if(s.includes(" ")&&g===kern&&kern.length>=4)return true;
 if(s.replace(/ /g,"").length>=7&&typeof mrEditAfstand==="function"
  &&mrEditAfstand(g.replace(/ /g,""),s.replace(/ /g,""))<=1)return true;
 return false;
}
function atMoeilijkheid(woord){
 const n=String(woord||"").replace(/\s/g,"").length;
 const woorden=String(woord||"").trim().split(/\s+/).length;
 if(woorden>1||n>=10)return{label:"pittig",factor:1.5};
 if(n>=7)return{label:"normaal",factor:1.25};
 return{label:"makkelijk",factor:1};
}
const atBaseStartDraw=FeesthalRoom.prototype.startDraw;
FeesthalRoom.prototype.startDraw=function(round,prev){
 atBaseStartDraw.call(this,round,prev);
 const g=this.data.game;
 if(!g||g.id!=="draw")return;
 const gebruikt=new Set(g.usedWords||[]);
 const pool=shuffle(DRAW_WORDS.filter(w=>!gebruikt.has(w.word)));
 const keuze=[];
 for(const label of["makkelijk","normaal","pittig"]){
  const w=pool.find(x=>atMoeilijkheid(x.word).label===label
   &&!keuze.some(k=>k.word===x.word));
  if(w)keuze.push({...w,...atMoeilijkheid(w.word)});
 }
 for(const w of pool){
  if(keuze.length>=3)break;
  if(!keuze.some(k=>k.word===w.word))
   keuze.push({...w,...atMoeilijkheid(w.word)});
 }
 if(keuze.length){
  g.keuze=keuze;
  const start=keuze[0];
  g.secretWord=start.word;g.category=start.category;
  g.moeilijkheid=start.label;g.puntenFactor=start.factor;
  g.usedWords=[...(prev?.usedWords||[]),start.word];
 }
 g.likes={};g.skipStemmen={};g.raadPogingen={};
 g.eersteRaadAt=null;g.tempoIngekort=false;
};
const atBaseHandle=FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle=async function(ws,raw){
 await this.ready;
 let p=null;try{p=JSON.parse(raw)}catch{}
 const id=ws.deserializeAttachment()?.id,me=this.data?.players?.[id];
 const g=this.data?.game;
 const fail=m=>{try{ws.send(JSON.stringify({type:"error",message:m}))}catch{}};
 const ack=(status,message)=>{try{ws.send(JSON.stringify(
  {type:"ack",action:"drawGuess",status,message}))}catch{}};
 if(!p||!me||g?.id!=="draw"||g.phase!=="playing"||g.revealed)
  return atBaseHandle.call(this,ws,raw);
 if(p.type==="drawPick"&&id===g.drawerId&&Array.isArray(g.keuze)){
  const keuze=g.keuze.find(k=>k.word===p.word);
  if(keuze&&!this.strokes?.length&&!Object.keys(g.guesses||{}).length){
   const uit=await atBaseHandle.call(this,ws,raw);
   if(this.data.game?.secretWord===keuze.word){
    this.data.game.moeilijkheid=keuze.label;
    this.data.game.puntenFactor=keuze.factor;
    return this.commit();
   }
   return uit;
  }
  return atBaseHandle.call(this,ws,raw);
 }
 if(p.type==="chat"){
  const tekst=atNorm(p.text),geheim=atNorm(g.secretWord);
  if(geheim&&tekst&&(tekst===geheim
   ||new RegExp("(^| )"+geheim.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"( |$)").test(tekst))){
   if(id===g.drawerId||g.guesses?.[id])
    fail("🤫 Het woord blijft geheim tot de onthulling.");
   else
    fail("✎ Typ je antwoord in het raadveld, niet in de chat — dan telt het mee!");
   return;
  }
  return atBaseHandle.call(this,ws,raw);
 }
 if(p.type==="drawLike"){
  if(id===g.drawerId||!g.participants?.includes(id))return;
  g.likes=g.likes||{};
  if(g.likes[id]){fail("👍 Je duimpje staat al.");return}
  g.likes[id]=true;
  g.drawerBonus=Math.min(1200,(g.drawerBonus||0)+25);
  this.meerSay?.("👍 "+me.name+" vindt de tekening leuk!");
  return this.commit();
 }
 if(p.type==="drawSkipVote"){
  if(id===g.drawerId||!g.guessers?.includes(id)||g.guesses?.[id])return;
  const leeftijd=Date.now()-(g.startedAt||Date.now());
  const geenLijn=!(this.strokes&&this.strokes.length);
  if(leeftijd<15000||(!geenLijn&&leeftijd<25000)){
   fail("⏳ Geef de tekenaar nog even de kans.");return;
  }
  g.skipStemmen=g.skipStemmen||{};
  g.skipStemmen[id]=true;
  const nodig=Math.max(1,Math.ceil(
   g.guessers.filter(x=>this.data.players[x]?.connected&&!g.guesses[x]).length/2));
  const stemmen=Object.keys(g.skipStemmen).length;
  if(stemmen>=nodig){
   this.meerSay?.("⏭️ De tafel slaat deze ronde over.");
   await this.revealCurrent();
  }else this.meerSay?.("⏭️ Overslaan: "+stemmen+" van "+nodig+" stemmen.");
  return this.commit();
 }
 if(p.type!=="drawGuess")return atBaseHandle.call(this,ws,raw);
 if(!g.guessers?.includes(id)||g.guesses?.[id])return;
 if(g.endsAt&&Date.now()>g.endsAt+1500){fail("De tijd is om voor deze ronde.");return}
 const word=String(p.word||"").trim().slice(0,50);
 if(!word)return;
 g.raadPogingen=g.raadPogingen||{};
 const pogingen=g.raadPogingen[id]=g.raadPogingen[id]||[];
 if(pogingen.includes(atNorm(word))){
  ack("rejected","Die had je al geprobeerd.");return;
 }
 pogingen.push(atNorm(word));
 if(!atGoed(word,g.secretWord)){
  g.guessFeed=[...(g.guessFeed||[]),
   {id,name:me.name,tekst:word,correct:false,at:Date.now()}].slice(-60);
  const dichtbij=atNorm(g.secretWord).length>=5
   &&typeof mrEditAfstand==="function"
   &&mrEditAfstand(atNorm(word),atNorm(g.secretWord))<=1;
  ack("rejected",dichtbij?"🔥 Bijna! Je zit er heel dichtbij."
   :"Nog niet goed. Probeer nog eens!");
  return this.commit();
 }
 const nu=Date.now();
 const totaal=Math.max(1000,(g.endsAt||nu)-(g.startedAt||nu));
 const resterend=Math.max(0,Math.min(1,((g.endsAt||nu)-nu)/totaal));
 const volgorde=Object.keys(g.guesses||{}).length;
 const factor=g.puntenFactor||atMoeilijkheid(g.secretWord).factor;
 const pts=Math.max(250,Math.min(1500,
  Math.round((400+600*resterend-volgorde*75)*factor/10)*10));
 g.guessFeed=[...(g.guessFeed||[]),
  {id,name:me.name,tekst:word,correct:true,at:nu}].slice(-60);
 g.guesses[id]=true;g.results[id]=pts;
 if(!g.eersteRaadAt)g.eersteRaadAt=nu;
 const snelBonus=volgorde===0?Math.round(180*resterend):0;
 g.drawerBonus=Math.min(1200,(g.drawerBonus||0)
  +Math.round(120*factor)+snelBonus);
 ack("accepted","Goed geraden! Je verdient "+pts+" punten.");
 const levend=g.guessers.filter(x=>this.data.players[x]?.connected);
 const goed=levend.filter(x=>g.guesses[x]).length;
 if(levend.length>1&&goed<levend.length){
  const maxRest=goed>=levend.length-1?10000
   :goed>=Math.ceil(levend.length/2)?20000:null;
  if(maxRest&&g.endsAt-nu>maxRest){
   g.endsAt=nu+maxRest;g.tempoIngekort=true;
   this.meerSay?.("⏱️ De helft heeft het al — nog "
    +Math.round(maxRest/1000)+" seconden voor de rest!");
  }
 }
 await this.autoReveal();
 return this.commit();
};
const atBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=atBaseState.call(this,viewerId);
 const g=m?.game,echt=this.data?.game;
 if(g?.id==="draw"&&echt?.secretWord&&!g.revealed){
  const woord=echt.secretWord;
  const totaal=Math.max(1,(echt.endsAt||0)-(echt.startedAt||0));
  const deel=Math.min(1,Math.max(0,
   (Date.now()-(echt.startedAt||Date.now()))/totaal));
  const letters=[...woord];
  const posities=letters.map((c,i)=>c===" "?null:i).filter(i=>i!==null);
  const maxOpen=Math.max(0,Math.floor((posities.length-1)/3));
  const aantalOpen=deel>0.85?Math.min(3,maxOpen)
   :deel>0.65?Math.min(2,maxOpen)
   :deel>0.4?Math.min(1,maxOpen):0;
  const volgorde=[posities[0],posities.at(-1),
   posities[Math.floor(posities.length/2)]];
  const open=new Set(volgorde.slice(0,aantalOpen));
  g.letterHint=letters.map((c,i)=>c===" "?" ":open.has(i)?c:"_").join(" ");
  g.aantalLetters=posities.length;
  g.aantalWoorden=woord.trim().split(/\s+/).length;
  g.moeilijkheid=echt.moeilijkheid||atMoeilijkheid(woord).label;
  g.likesAantal=Object.keys(echt.likes||{}).length;
  g.skipStemmenAantal=Object.keys(echt.skipStemmen||{}).length;
  delete g.likes;delete g.skipStemmen;delete g.raadPogingen;
 }
 return m;
};
function rondeAtClient(){
 const st=document.createElement("style");st.id="atStijl";
 st.textContent=`
 .at-rij{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
 .at-rij button{min-height:44px;padding:0 14px;font-weight:800}
 .at-tip{flex:none;text-align:center;font-size:13px;opacity:.85;margin-top:6px}
 `;
 document.head.appendChild(st);
 const TIPS_TEKENAAR=[
  "✎ Tip: teken eerst de vorm, dan het kenmerk dat het woord verraadt.",
  "✎ Tip: geen letters of cijfers tekenen — dat is vals spelen.",
  "✎ Tip: slecht tekenen mag. Sterker: het helpt vaak. 😄",
 ];
 const TIPS_RADER=[
  "🔎 Tip: kijk naar de lettervakjes én de categorie.",
  "🔎 Tip: typ wat je ziet, verfijn daarna met de bijna-hint.",
  "🔎 Tip: snel raden = meer punten. Pittig woord = extra punten.",
 ];
 const verbeter=()=>{
  const g=typeof state!=="undefined"?state?.game:null;
  if(!g||g.id!=="draw")return;
  const drawer=typeof playerId!=="undefined"&&playerId===g.drawerId;
  if(drawer&&Array.isArray(g.keuze)){
   document.querySelectorAll("[data-wissel],[data-woord]").forEach(b=>{
    const k=g.keuze.find(x=>x.word===(b.dataset.wissel||b.dataset.woord));
    if(k&&k.label&&!b.dataset.at){
     b.dataset.at="1";
     b.textContent=k.word+" · "+k.label+" ×"+k.factor;
    }
   });
  }
  if(g.revealed||document.getElementById("atRij"))return;
  const anker=document.getElementById("drawGuessForm")
   ||document.getElementById("drawStatus");
  if(!anker)return;
  const rij=document.createElement("div");
  rij.id="atRij";rij.className="at-rij";
  if(!drawer){
   rij.innerHTML=`<button type="button" id="atLike">👍 Leuke tekening${g.likesAantal?" ("+g.likesAantal+")":""}</button>
    <button type="button" id="atSkip" class="secondary">⏭️ Overslaan stemmen${g.skipStemmenAantal?" ("+g.skipStemmenAantal+")":""}</button>`;
  }
  const tip=document.createElement("p");
  tip.className="at-tip";
  const tips=drawer?TIPS_TEKENAAR:TIPS_RADER;
  tip.textContent=tips[(g.round||0)%tips.length]
   +(g.moeilijkheid?" · woord: "+g.moeilijkheid:"");
  anker.after(rij);rij.after(tip);
  document.getElementById("atLike")?.addEventListener("click",e=>{
   send("drawLike");e.currentTarget.disabled=true;
  });
  document.getElementById("atSkip")?.addEventListener("click",e=>{
   send("drawSkipVote");e.currentTarget.disabled=true;
  });
 };
 setInterval(verbeter,700);
 document.addEventListener("click",()=>setTimeout(verbeter,80));
}
const RONDE_AT_JS="("+rondeAtClient.toString()+")();";
