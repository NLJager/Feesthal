// ============================================================
// RONDE BF — locatiegeheugen wissen in Instellingen
// (script cb). Laatste nachtelijke ronde voor de stop.
// - Waar ben ik? onthoudt op deze telefoon welke foto's al
//   gezien zijn (ronde BE, alleen sleutels, max 30, verval
//   60 dagen) zodat nieuwe kamers verse plekken geven.
// - Nu transparant en wisbaar: in Instellingen staat hoeveel
//   plekken onthouden zijn en een wisknop met dubbele
//   bevestiging (twee tikken, geen popup die het spel
//   onderbreekt). Alleen lokaal, geen serververkeer, geen
//   DO-verbruik. Na wissen kunnen oude plekken weer
//   langskomen — dat staat er eerlijk bij.
// Alleen Franks 3 spellen, telefoon-only, geen TV-modus.
// ============================================================
function rondeBfClient(){
 const SLEUTEL="fhGeoGezienV1";
 const aantal=()=>{
  try{
   const rauw=JSON.parse(localStorage.getItem(SLEUTEL)||"[]");
   return Array.isArray(rauw)?rauw.length:0;
  }catch(e){return 0}
 };
 const plaats=()=>{
  try{
   if(document.getElementById("bfGeheugen"))return true;
   const paneel=document.getElementById("panel-look");
   if(!paneel)return false;
   const kaart=paneel.querySelector(".card")||paneel;
   const blok=document.createElement("div");
   blok.className="setting-section";
   blok.id="bfGeheugen";
   blok.innerHTML="<h3>🧹 Op deze telefoon</h3>"
    +"<p class=\"note\" id=\"bfTekst\"></p>"
    +"<button class=\"ux-chip\" id=\"bfWis\" type=\"button\">"
    +"Locatiegeheugen wissen</button>";
   kaart.appendChild(blok);
   const tekst=blok.querySelector("#bfTekst");
   const knop=blok.querySelector("#bfWis");
   let zeker=false,zekerTimer=null;
   const toon=()=>{
    const n=aantal();
    tekst.textContent=n===0
     ?"Waar ben ik? onthoudt op deze telefoon welke plekken "
      +"je al gezien hebt, zodat je verse plekken krijgt. "
      +"Er is nu niets onthouden."
     :"Waar ben ik? onthoudt op deze telefoon "+n
      +(n===1?" plek":" plekken")
      +" die je al gezien hebt, zodat je verse plekken "
      +"krijgt. Wissen kan altijd; oude plekken kunnen "
      +"daarna weer langskomen.";
    knop.disabled=n===0;
    knop.style.opacity=n===0?".45":"1";
   };
   knop.addEventListener("click",()=>{
    if(!zeker){
     zeker=true;
     knop.textContent="Zeker weten? Tik nog eens om te wissen";
     clearTimeout(zekerTimer);
     zekerTimer=setTimeout(()=>{
      zeker=false;
      knop.textContent="Locatiegeheugen wissen";
     },4000);
     return;
    }
    clearTimeout(zekerTimer);
    zeker=false;
    try{localStorage.removeItem(SLEUTEL)}catch(e){}
    knop.textContent="Gewist ✓";
    toon();
    setTimeout(()=>{
     knop.textContent="Locatiegeheugen wissen";
    },2500);
   });
   toon();
   // Teller vers houden als er ondertussen gespeeld is.
   setInterval(()=>{if(!document.hidden&&!zeker)toon()},3000);
   return true;
  }catch(e){return false}
 };
 if(!plaats()){
  let pogingen=0;
  const iv=setInterval(()=>{
   if(plaats()||++pogingen>40)clearInterval(iv);
  },500);
 }
}
const RONDE_BF_JS="("+rondeBfClient.toString()+")();";
