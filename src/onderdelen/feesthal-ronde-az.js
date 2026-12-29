// ============================================================
// RONDE AZ — klokoffset + tekst-deelkaart (script bv).
// Onderzoek performance/betrouwbaarheid: countdowns liepen
// op de telefoonklok (Date.now), dus telefoons met een
// scheve klok zagen andere seconden dan de server beslist.
// Server stuurt nu serverNow mee op elk state-bericht
// (piggyback, geen extra DO-verkeer); client schat het
// verschil (mediaan van laatste samples, begrensd) en
// klokken van de 3 spellen rekenen daarmee. Server blijft
// leidend voor tijd-om. Plus Wordle-les: deelkaart als
// platte tekst (emoji, geen spoilers, geen kamercode),
// werkt in WhatsApp/chat waar een PNG soms niet plakt.
// Geo-hint-ladder zit server-side in feesthal-pano.js.
// Client-only hier, geen TV-modus, alleen Franks 3 spellen.
// ============================================================
function rondeAzClient(){
 const $=id=>document.getElementById(id);

 // ---------- Klokoffset ----------
 let offset=0;const samples=[];
 window.__fhKlokOffset=()=>offset;
 window.__fhServerNu=()=>Date.now()+offset;
 const verwerkServerNu=serverNow=>{
  if(!Number.isFinite(serverNow))return;
  const verschil=serverNow-Date.now();
  // Scheve telefoonklok corrigeren mag, onzin niet:
  // meer dan 5 minuten verschil is geen klok maar een bug.
  if(Math.abs(verschil)>5*60*1000)return;
  samples.push(verschil);
  if(samples.length>7)samples.shift();
  const gesorteerd=[...samples].sort((a,b)=>a-b);
  offset=gesorteerd[Math.floor(gesorteerd.length/2)];
 };
 let aangehaakt=null;
 const haakAan=()=>{
  try{
   if(typeof socket==="undefined"||!socket||socket===aangehaakt)return;
   aangehaakt=socket;
   socket.addEventListener("message",e=>{
    try{const d=JSON.parse(e.data);
     if(d&&d.type==="state")verwerkServerNu(d.serverNow);
    }catch(err){}
   });
  }catch(e){}
 };
 haakAan();setInterval(()=>{if(!document.hidden)haakAan()},1500);

 // ---------- Tekst-deelkaart ----------
 const deelTekst=async tekst=>{
  try{if(navigator.share){await navigator.share({text:tekst});return}}
  catch(e){if(e?.name==="AbortError")return}
  try{await navigator.clipboard.writeText(tekst);
   window.__fhToast?.("Gekopieerd","Plak de kaart waar je wilt delen.",{duur:3000})}
  catch(e){window.__fhToast?.("Delen lukt niet",tekst,{duur:6000})}};
 const tekstKaart=()=>{
  const ps=[...(((typeof state!=="undefined"&&state?.players)||[]))]
   .sort((a,b)=>(b.score||0)-(a.score||0));
  const medaille=i=>i===0?"🥇":i===1?"🥈":i===2?"🥉":"🍺";
  const regels=["🍺 Feesthal — avondstand"];
  if(ps.length)ps.slice(0,8).forEach((p,i)=>
   regels.push(medaille(i)+" "+(p.name||"Speler")+" · "+(p.score||0)+" punten"));
  else regels.push("Nog geen stand — eerst spelen!");
  regels.push("🌍 Waar ben ik? · ✎ Teken & Raad · 🕵️ Mr White");
  regels.push("🧹 Henk: Klazienaveen wint altijd.");
  // Algemene link zonder kamercode: geen actieve kamer lekken.
  regels.push("Speel mee op je telefoon: "+location.origin+location.pathname);
  return regels.join("\n");
 };
 const zetKnop=()=>{
  if($("azTekstKaart"))return;
  const doel=$("ayMijnKaart")||$("axAlbumFoto")||$("asAlbum");
  if(!doel)return;
  const b=document.createElement("button");
  b.id="azTekstKaart";
  b.textContent="💬 Deel als tekst";
  b.onclick=()=>deelTekst(tekstKaart());
  doel.after(b);
 };
 zetKnop();setInterval(()=>{if(!document.hidden)zetKnop()},2000);
}
const RONDE_AZ_JS="("+rondeAzClient.toString()+")();";
