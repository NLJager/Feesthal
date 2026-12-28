// ============================================================
// FEESTHAL ronde N: automatische feestdag-aanpassingen.
// Traditioneel in Nederland gevierde christelijke feestdagen
// (+ Sinterklaas als Nederlandse traditie, oudjaar bestaat al
// in ronde H). Niet alleen de dag zelf: ook de aanloopdagen
// ernaartoe leven mee (Advent -> Kerst, 27-30 dec -> Oudjaar,
// intocht -> 5 dec, week voor Pasen, dagen voor Hemelvaart/
// Pinksteren). Na de dag schakelt het direct door naar de
// volgende aanloop als die dichtbij is: na Kerst dus geen
// kerst meer, maar aftellen naar Oud en Nieuw (Frank).
// Banner/groet in de lobby, decoratie, chat-vragen,
// punt-eenheid-suggestie volgen de fase (aanloop vs dag).
// Aan/uit in Uiterlijk. Testen: ?feestdag=kerst|pasen|
// pinksteren|hemelvaart|goedvrijdag|driekoningen|advent|
// sinterklaas|oudennieuw (dag zelf), met -aanloop erachter
// voor de aanloop, of ?datum=2026-12-28 voor een echte datum.
// Pasen via computus (Anonymous Gregorian), Pinksteren
// +49/+50, Hemelvaart +39, Goede Vrijdag -2.
// Alleen browserkant, respectvol en niet opdringerig.
// ============================================================

function rondeNClient(){
 const params=new URLSearchParams(location.search);
 const sim=(params.get("feestdag")||"").toLowerCase();
 const aan=()=>localStorage.getItem("feesthal-feestdagen")!=="0";
 const tril=p=>{try{if(localStorage.getItem("feesthal-tril")!=="0"&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
 const praat=t=>{try{if(typeof send==="function")send("chat",{text:t})}catch(e){}};

 // Computus: Paaszondag voor jaar j
 const pasen=j=>{
  const a=j%19,b=Math.floor(j/100),c=j%100,d=Math.floor(b/4),e=b%4,
   f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
   h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
   l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
   maand=Math.floor((h+l-7*m+114)/31),
   dag=((h+l-7*m+114)%31)+1;
  return new Date(j,maand-1,dag);
 };
 const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
 const zelfde=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
 // Advent: vier zondagen voor Kerst; start = zondag 22-28 nov
 const adventStart=j=>{
  const kerst=new Date(j,11,25);
  const terug=kerst.getDay()===0?28:kerst.getDay()+21;
  return plus(kerst,-terug);
 };

 const FEESTEN={
  kerst:{naam:"Kerst",icoon:"🎄",kop:"Fijne kerstdagen aan tafel!",
   aanloopKop:"Op weg naar Kerst",
   aanloopSub:"De lichtjes gaan aan en de boom staat klaar. Aan tafel leven we alvast naar Kerst toe.",
   sub:"Kerst in Klazienaveen: lichtjes aan, Bruno bij de boom, en punten tellen dubbel zo gezellig.",
   decor:["❄️","🎄","⭐","🕯️"],eenheid:"kerstkransjes",
   vragen:["🎄 Kerstvraag: wat is jouw mooiste kerstherinnering?",
    "🎄 Kerstvraag: kerststol met of zonder spijs?",
    "🎄 Kerstvraag: wie aan tafel is het beste in cadeaus uitzoeken?"]},
  advent:{naam:"Kerst",icoon:"🕯️",kop:"Advent: de kaarsjes gaan aan",
   aanloopKop:"Advent: op weg naar Kerst",
   aanloopSub:"Elke zondag een kaarsje erbij. Aan tafel telt de gezelligheid alvast mee.",
   sub:"Op weg naar Kerst. Elke zondag een kaarsje erbij — aan tafel telt de gezelligheid alvast mee.",
   decor:["🕯️","⭐","❄️"],eenheid:"kerstkransjes",
   vragen:["🕯️ Adventsvraag: wanneer gaat bij jou de kerstboom staan?",
    "🕯️ Adventsvraag: mooiste kerstlied ooit?"]},
  sinterklaas:{naam:"Sinterklaas",icoon:"🎁",kop:"Sinterklaas aan tafel!",
   aanloopKop:"Sinterklaas is in het land!",
   aanloopSub:"Schoen zetten, pepernoten proeven en rijmen oefenen: pakjesavond komt eraan.",
   sub:"Pakjesavond: pepernoten in de schaal, rijmen mag, en wie braaf was krijgt punten.",
   decor:["🎁","🍬","⭐"],eenheid:"pepernoten",
   vragen:["🎁 Sinterklaasvraag: mooiste surprise die je ooit kreeg?",
    "🎁 Sinterklaasvraag: pepernoten of kruidnoten — en ja, er is verschil!"]},
  driekoningen:{naam:"Driekoningen",icoon:"👑",kop:"Driekoningen: wie vindt de boon?",
   aanloopKop:"Op weg naar Driekoningen",
   aanloopSub:"Het brood met de boon wordt gebakken. Wie wordt straks koning of koningin van de avond?",
   sub:"6 januari: wie de boon in het brood vindt, is koning of koningin van de avond.",
   decor:["👑","⭐","🐪"],eenheid:"koningskronen",
   vragen:["👑 Driekoningenvraag: wie aan tafel zou de beste koning zijn?"]},
  goedvrijdag:{naam:"Goede Vrijdag",icoon:"🕯️",kop:"Goede Vrijdag",
   aanloopKop:"Op weg naar Goede Vrijdag",
   aanloopSub:"Een rustige aanloop naar Pasen. Vanavond spelen we het kalm en gezellig.",
   sub:"Een rustige dag in de aanloop naar Pasen. Vanavond spelen we het kalm en gezellig.",
   decor:["🕯️"],eenheid:"paaseitjes",
   vragen:["🕯️ Vraag aan tafel: waar ben je deze week dankbaar voor?"]},
  pasen:{naam:"Pasen",icoon:"🐣",kop:"Vrolijk Pasen aan tafel!",
   aanloopKop:"Op weg naar Pasen",
   aanloopSub:"Paaseieren verven, brunch plannen en Bruno snuffelt alvast mee. Pasen komt eraan!",
   sub:"Paaseieren zoeken, brunch aan tafel en Bruno snuffelt mee. Wie vindt de meeste punten?",
   decor:["🐣","🥚","🌷","🐰"],eenheid:"paaseitjes",
   vragen:["🐣 Paasvraag: paaseieren zoeken — wie aan tafel is er het beste in?",
    "🐣 Paasvraag: wat hoort er echt op de paasbrunchtafel?",
    "🐣 Paasvraag: mooiste lenteplek in Klazienaveen?"]},
  hemelvaart:{naam:"Hemelvaartsdag",icoon:"☁️",kop:"Hemelvaartsdag",
   aanloopKop:"Op weg naar Hemelvaartsdag",
   aanloopSub:"Een vrije dag in het voorjaar komt eraan: dauwtrappen of uitslapen, en spelletjes aan tafel.",
   sub:"Vrije dag in het voorjaar — dauwtrappen in de ochtend, spelletjes aan tafel in de avond.",
   decor:["☁️","🌤️","🌷"],eenheid:"paaseitjes",
   vragen:["☁️ Hemelvaartvraag: vroeg op voor dauwtrappen, of uitslapen?"]},
  pinksteren:{naam:"Pinksteren",icoon:"🕊️",kop:"Fijne Pinksterdagen!",
   aanloopKop:"Op weg naar Pinksteren",
   aanloopSub:"Een lang weekend komt eraan. Groen overal en tijd voor een lange spelavond aan tafel.",
   sub:"Pinksteren: lang weekend, groen overal en tijd voor een lange spelavond aan tafel.",
   decor:["🕊️","🌿","☀️"],eenheid:"pinksterbloemen",
   vragen:["🕊️ Pinkstervraag: wat doe jij het liefst met een lang weekend?"]},
  oudennieuw:{naam:"Oudjaar",icoon:"🎆",kop:"Oud en Nieuw aan tafel!",
   aanloopKop:"Aftellen naar Oud en Nieuw!",
   aanloopSub:"Kerst is geweest, nu leven we naar oudjaar toe: oliebollen bakken, finale plannen en proosten op het nieuwe jaar.",
   sub:"Oliebollen in de schaal, finale vóór middernacht. De aftelbanner staat hierboven.",
   decor:["🎆","🥂","✨"],eenheid:"oliebollen",
   vragen:["🎆 Oudjaar-vraag: oliebollen met of zonder krenten?",
    "🎆 Oudjaar-vraag: wat was jouw hoogtepunt van dit jaar?",
    "🎆 Oudjaar-vraag: goede voornemens — en hoe lang houd je ze vol?"]},
 };

 // Fase bepalen: {sleutel,fase:"aanloop"|"dag",dagenTot}
 // dagenTot telt naar de feestdag zelf (0 = vandaag).
 const bepaal=()=>{
  const simAanloop=sim.endsWith("-aanloop");
  const simBasis=simAanloop?sim.slice(0,-8):sim;
  if(simBasis&&FEESTEN[simBasis])
   return {sleutel:simBasis,fase:simAanloop?"aanloop":"dag",
    dagenTot:simAanloop?3:0};
  const datumParam=params.get("datum")||"";
  const dm=datumParam.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const nu=dm?new Date(Number(dm[1]),Number(dm[2])-1,Number(dm[3]),12)
   :new Date();
  const j=nu.getFullYear();
  const dag0=new Date(j,nu.getMonth(),nu.getDate());
  const tot=d=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-dag0)/864e5);
  const inAanloop=(doel,dagen,sleutel)=>{
   const t=tot(doel);
   return t>0&&t<=dagen?{sleutel,fase:"aanloop",dagenTot:t}:null;
  };
  const opDag=(sleutel)=>({sleutel,fase:"dag",dagenTot:0});
  const p=pasen(j);
  const md=(m,d)=>nu.getMonth()===m-1&&nu.getDate()===d;
  // Dagen zelf eerst (vol), daarna pas aanlopen.
  if(md(12,24)||md(12,25)||md(12,26))return opDag("kerst");
  if(md(12,31)||md(1,1))return opDag("oudennieuw");
  if(md(12,5))return opDag("sinterklaas");
  if(md(1,6))return opDag("driekoningen");
  if(zelfde(nu,plus(p,-2)))return opDag("goedvrijdag");
  if(zelfde(nu,p)||zelfde(nu,plus(p,1)))return opDag("pasen");
  if(zelfde(nu,plus(p,39)))return opDag("hemelvaart");
  if(zelfde(nu,plus(p,49))||zelfde(nu,plus(p,50)))return opDag("pinksteren");
  // Aanlopen, in volgorde van dichtstbijzijnde feest.
  // Na Kerst (27-30 dec): direct oud en nieuw, geen kerst meer.
  let r;
  if(r=inAanloop(new Date(j,11,31),4,"oudennieuw"))return r;
  if(r=inAanloop(new Date(j,0,6),2,"driekoningen"))return r;
  if(r=inAanloop(new Date(j+1,0,6),2,"driekoningen"))return r;
  // Sinterklaas: vanaf de intochtperiode, maar maximaal twee
  // weken banner (niet 20+ dagen). Gaat
  // vóór Advent, zodat december eerst Sint viert en daarna
  // pas naar Kerst toeleeft.
  if(r=inAanloop(new Date(j,11,5),7,"sinterklaas"))return r;
  // Advent/Kerst-aanloop: vanaf eerste Adventszondag (maar
  // pas na 5 december) tot kerstavond.
  const adv=adventStart(j);
  if(nu>=adv&&nu<new Date(j,11,24)&&tot(new Date(j,11,25))<=9){
   const t=tot(new Date(j,11,25));
   return {sleutel:"advent",fase:"aanloop",dagenTot:t};
  }
  // Pasen: alleen de laatste dagen ervoor (Goede Vrijdag zelf
  // is hierboven al dag). Geen banner weken van tevoren (Frank).
  if(r=inAanloop(p,2,"pasen"))return r;
  if(r=inAanloop(plus(p,39),2,"hemelvaart"))return r;
  if(r=inAanloop(plus(p,49),2,"pinksteren"))return r;
  return null;
 };
 const st=document.createElement("style");
 st.textContent=`
 #rnFeest{margin:0 0 10px;padding:12px 14px;border-radius:16px;text-align:center;
  color:#fff;background:linear-gradient(135deg,#14532d,#7c2d12 60%,#92400e);
  border:1px solid #fbbf2466;box-shadow:0 10px 28px #0006}
 #rnFeest .rn-kop{font-weight:900;font-size:17px}
 #rnFeest .rn-sub{font-size:13px;opacity:.94;margin-top:2px}
 #rnFeest .rn-eenheid{font-size:12px;opacity:.85;margin-top:5px}
 #rnFeest .rn-knoppen{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:9px}
 #rnFeest .rn-knoppen button{min-height:44px}
 #rnDecor{position:fixed;inset:0;z-index:3;pointer-events:none;overflow:hidden}
 .rn-vlok{position:absolute;top:-40px;font-size:20px;opacity:.75;
  animation:rnVal linear forwards}
 @keyframes rnVal{to{transform:translateY(108vh) rotate(160deg);opacity:.1}}
 body[data-effects="off"] #rnDecor{display:none}
 @media (prefers-reduced-motion:reduce){#rnDecor{display:none}}
 #rnSchakel{margin:10px 0;padding:12px 14px;border-radius:14px;
  border:1px solid var(--line,#444);display:flex;gap:10px;align-items:center;
  justify-content:space-between}
 #rnSchakel button{min-height:44px;white-space:nowrap}`;
 document.head.appendChild(st);

 // Schakelaar in Uiterlijk (altijd zichtbaar, ook buiten feestdagen)
 try{
  const look=$("panel-look");
  const kaart=look?.querySelector(".card")||look;
  if(kaart&&!$("rnSchakel")){
   const rij=document.createElement("div");
   rij.id="rnSchakel";
   const werkBij=()=>{
    rij.innerHTML=`<span>🎄 <b>Feestdagen automatisch</b><br>
      <span class="hint">Kerst, Pasen, Pinksteren en meer: banner,
      decoratie en vragen leven mee met de aanloop en de dag zelf.</span></span>
     <button type="button" id="rnKnop" aria-pressed="${aan()}">
      ${aan()?"Aan ✓":"Uit"}</button>`;
    $("rnKnop").onclick=()=>{
     localStorage.setItem("feesthal-feestdagen",aan()?"0":"1");
     tril(20);werkBij();
     const b=$("rnFeest");if(b)b.style.display=aan()?"":"none";
     const d=$("rnDecor");if(d)d.style.display=aan()?"":"none";
    };
   };
   werkBij();kaart.appendChild(rij);
  }
 }catch(e){}

 if(!aan()&&!sim&&!params.get("datum"))return;
 const stand=bepaal();
 if(!stand)return;
 const sleutel=stand.sleutel;
 const f=FEESTEN[sleutel];
 const aanloop=stand.fase==="aanloop";
 const kopTekst=aanloop?(f.aanloopKop||f.kop):f.kop;
 const subTekst=aanloop?(f.aanloopSub||f.sub):f.sub;
 const aftelTekst=aanloop
  ?"Nog "+stand.dagenTot+(stand.dagenTot===1?" dag":" dagen")
   +" tot "+(f.naam||sleutel)+"."
  :"";
 document.body.dataset.feestdag=sleutel;
 document.body.dataset.feestfase=stand.fase;

 // Banner in de lobby. Op oudjaar zelf blijft de aftelbanner
 // van ronde H leidend; in de aanloop (27-30 dec) toont deze
 // banner juist het aftellen in dagen.
 if(sleutel!=="oudennieuw"||aanloop||sim){
  const banner=document.createElement("section");
  banner.id="rnFeest";
  banner.setAttribute("aria-label","Feestdag: "+kopTekst+(aftelTekst?" "+aftelTekst:""));
  banner.innerHTML=`
   <div class="rn-kop">${f.icoon} ${kopTekst}</div>
   ${aftelTekst?`<div class="rn-kop" style="font-size:15px">⏳ ${aftelTekst}</div>`:""}
   <div class="rn-sub">${subTekst}</div>
   <div class="rn-eenheid">Tip voor de partyleader: zet de punt-eenheid
    ${aanloop?"in de aanloop":"vandaag"} op <b>${f.eenheid}</b> (in Uiterlijk).</div>
   <div class="rn-knoppen">
    <button type="button" id="rnVraag" class="secondary">${f.icoon} Feestdag-vraag</button>
    <button type="button" id="rnGroet">👋 Groet aan tafel</button>
   </div>`;
  try{
   const home=$("panel-home");
   if(home)home.prepend(banner);
   else document.querySelector("main")?.prepend(banner);
  }catch(e){}
  let idx=Math.floor(Math.random()*f.vragen.length),laatste=0;
  $("rnVraag")?.addEventListener("click",()=>{
   praat(f.vragen[idx%f.vragen.length]);idx++;tril(20);
  });
  $("rnGroet")?.addEventListener("click",()=>{
   const t=Date.now();if(t-laatste<5000)return;laatste=t;tril([30,40,30]);
   praat(f.icoon+" "+kopTekst+(aftelTekst?" "+aftelTekst:""));
  });
 }

 // Zachte decoratie (sneeuw/eieren/blaadjes), spaarzaam
 if(document.body.dataset.effects!=="off"){
  const decor=document.createElement("div");
  decor.id="rnDecor";decor.setAttribute("aria-hidden","true");
  document.body.appendChild(decor);
  let gemaakt=0;
  const maak=()=>{
   if(gemaakt>=(aanloop?14:26)||!aan())return;
   gemaakt++;
   const s=document.createElement("span");
   s.className="rn-vlok";
   s.textContent=f.decor[Math.floor(Math.random()*f.decor.length)];
   s.style.left=(Math.random()*96)+"vw";
   s.style.animationDuration=(9+Math.random()*8)+"s";
   decor.appendChild(s);
   setTimeout(()=>s.remove(),18000);
  };
  maak();const iv=setInterval(maak,aanloop?2200:1400);
  setTimeout(()=>clearInterval(iv),42000);
 }
}
const RONDE_N_JS="("+rondeNClient.toString()+")();";
