// ============================================================
// RONDE AY — ready-check als sociaal signaal + persoonlijke
// deelkaart (script bu).
// Onderzoek Jackbox/Kahoot/Gartic/skribbl: geen harde
// ready-poort; de host start soeverein, maar een bevestiging
// die bij naam noemt wie nog niet klaar is voorkomt
// per-ongeluk-starten zonder de tafel te blokkeren.
// Geo-kant (server, feesthal-pano.js): shuffle-bag-
// herhalingsgeheugen per kamer + nooit 2x dezelfde stad in
// een potje (GeoGuessr/WorldGuessr-les).
// Client-only hier, geen extra DO-verkeer. Alleen Franks
// 3 spellen, geen TV-modus.
// ============================================================
function rondeAyClient(){
 const $=id=>document.getElementById(id);

 // ---------- "Toch starten (x/y klaar)?" ----------
 // Alleen als de ready-knop echt gebruikt wordt (minstens
 // 1 klaar) maar niet iedereen klaar is. Niemand klaar =
 // ready wordt niet gebruikt, host start gewoon (Jackbox).
 try{
  const ayBaseSend=send;
  send=function(type,data){
   if(type==="startGame"||type==="avondStart"){
    try{
     const spelers=((typeof state!=="undefined"&&state?.players)||[])
      .filter(p=>p.connected!==false);
     const ready=(typeof state!=="undefined"&&state?.rb?.ready)||{};
     const klaar=spelers.filter(p=>ready[p.id]);
     const niet=spelers.filter(p=>!ready[p.id]);
     if(spelers.length>1&&klaar.length>=1&&niet.length){
      const namen=niet.map(p=>p.name||"iemand").join(", ");
      if(!confirm("🧹 Henk: "+namen+(niet.length===1?" is":" zijn")+
       " nog niet klaar ("+klaar.length+"/"+spelers.length+
       " klaar). Toch starten?"))return false;
     }
    }catch(e){}
   }
   return ayBaseSend(type,data);
  };
 }catch(e){}

 // ---------- Persoonlijke deelkaart ----------
 // Jackbox/Kahoot-les: naast het groepsalbum een eigen
 // kaart met je plek, punten en een Henk-regel om te delen.
 const spelersGesorteerd=()=>{try{
  return [...((typeof state!=="undefined"&&state?.players)||[])]
   .sort((a,b)=>(b.score||0)-(a.score||0))}catch(e){return[]}};
 function mijnKaartCanvas(){
  const ps=spelersGesorteerd();
  const ik=ps.find(p=>p.id===(typeof playerId!=="undefined"?playerId:null))
   ||ps[0]||{name:"Speler",score:0};
  const plek=ps.indexOf(ik)+1;
  const c=document.createElement("canvas");
  c.width=1080;c.height=1350;
  const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,1350);
  g.addColorStop(0,"#3a1c07");g.addColorStop(1,"#160a01");
  x.fillStyle=g;x.fillRect(0,0,1080,1350);
  x.fillStyle="#f59e0b";x.fillRect(0,0,1080,18);
  x.textAlign="center";
  x.fillStyle="#ffe6c7";
  x.font="900 76px system-ui,sans-serif";
  x.fillText("🍺 Feesthal",540,150);
  x.font="160px system-ui,sans-serif";
  x.fillText(String(ik.avatar||"🎭"),540,400);
  x.fillStyle="#ffe6c7";
  x.font="900 88px system-ui,sans-serif";
  x.fillText(String(ik.name||"Speler").slice(0,16),540,540);
  const medaille=plek===1?"🥇":plek===2?"🥈":plek===3?"🥉":"#"+plek;
  x.fillStyle="#fbbf24";
  x.font="900 110px system-ui,sans-serif";
  x.fillText(medaille+"  "+(ik.score||0)+" punten",540,700);
  x.fillStyle="#ffe6c7";
  x.font="700 42px system-ui,sans-serif";
  const henk=plek===1?"🧹 Henk: kampioen. Ik veeg de confetti wel op.":
   plek===ps.length&&ps.length>1?"🧹 Henk: laatste, maar wel aanwezig. Telt ook.":
   "🧹 Henk: netjes gespeeld. Volgende keer hoger.";
  x.fillText(henk,540,830);
  if(ps[0]&&ps[0]!==ik){
   x.font="600 38px system-ui,sans-serif";
   x.fillStyle="#fbbf24";
   x.fillText("Winnaar: "+String(ps[0].name||"").slice(0,16)+
    " ("+(ps[0].score||0)+")",540,930);
  }
  x.fillStyle="#fbbf24";x.font="700 36px system-ui,sans-serif";
  x.fillText("Waar ben ik? · Teken & Raad · Mr White",540,1240);
  x.fillStyle="#ffe6c7";x.font="600 32px system-ui,sans-serif";
  x.fillText("Klazienaveen wint altijd.",540,1300);
  return c;
 }
 async function deelMijnKaart(){
  const c=mijnKaartCanvas();
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));
  if(!blob)return;
  const bestand=new File([blob],"feesthal-mijn-kaart.png",
   {type:"image/png"});
  try{
   if(navigator.canShare&&navigator.canShare({files:[bestand]})){
    await navigator.share({files:[bestand],
     title:"Mijn Feesthal-kaart"});
    return;
   }
  }catch(e){if(e?.name==="AbortError")return}
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="feesthal-mijn-kaart.png";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  window.__fhToast?.("Kaart bewaard",
   "De afbeelding staat in je downloads.",{duur:3000});
 }
 const zetKnop=()=>{
  if($("ayMijnKaart"))return;
  const doel=$("axAlbumFoto")||$("asAlbum");if(!doel)return;
  const b=document.createElement("button");
  b.id="ayMijnKaart";
  b.textContent="📸 Deel mijn kaart";
  b.onclick=deelMijnKaart;
  doel.after(b);
 };
 zetKnop();
 setInterval(()=>{if(!document.hidden)zetKnop()},2000);
}
const RONDE_AY_JS="("+rondeAyClient.toString()+")();";
