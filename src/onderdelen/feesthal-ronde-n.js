// ============================================================
// FEESTHAL ronde N: automatische feestdag-aanpassingen.
// Traditioneel in Nederland gevierde christelijke feestdagen
// (+ Sinterklaas als Nederlandse traditie, oudjaar bestaat al
// in ronde H). Banner/groet in de lobby, decoratie, chat-
// vragen, punt-eenheid-suggestie. Aan/uit in Uiterlijk.
// Testen: ?feestdag=kerst|pasen|pinksteren|hemelvaart|
// goedvrijdag|driekoningen|advent|sinterklaas|oudennieuw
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
  kerst:{icoon:"🎄",kop:"Fijne kerstdagen aan tafel!",
   sub:"Kerst in Klazienaveen: lichtjes aan, Bruno bij de boom, en punten tellen dubbel zo gezellig.",
   decor:["❄️","🎄","⭐","🕯️"],eenheid:"kerstkransjes",
   vragen:["🎄 Kerstvraag: wat is jouw mooiste kerstherinnering?",
    "🎄 Kerstvraag: kerststol met of zonder spijs?",
    "🎄 Kerstvraag: wie aan tafel is het beste in cadeaus uitzoeken?"]},
  advent:{icoon:"🕯️",kop:"Advent: de kaarsjes gaan aan",
   sub:"Op weg naar Kerst. Elke zondag een kaarsje erbij — aan tafel telt de gezelligheid alvast mee.",
   decor:["🕯️","⭐","❄️"],eenheid:"kerstkransjes",
   vragen:["🕯️ Adventsvraag: wanneer gaat bij jou de kerstboom staan?",
    "🕯️ Adventsvraag: mooiste kerstlied ooit?"]},
  sinterklaas:{icoon:"🎁",kop:"Sinterklaas aan tafel!",
   sub:"Pakjesavond: pepernoten in de schaal, rijmen mag, en wie braaf was krijgt punten.",
   decor:["🎁","🍬","⭐"],eenheid:"pepernoten",
   vragen:["🎁 Sinterklaasvraag: mooiste surprise die je ooit kreeg?",
    "🎁 Sinterklaasvraag: pepernoten of kruidnoten — en ja, er is verschil!"]},
  driekoningen:{icoon:"👑",kop:"Driekoningen: wie vindt de boon?",
   sub:"6 januari: wie de boon in het brood vindt, is koning of koningin van de avond.",
   decor:["👑","⭐","🐪"],eenheid:"koningskronen",
   vragen:["👑 Driekoningenvraag: wie aan tafel zou de beste koning zijn?"]},
  goedvrijdag:{icoon:"🕯️",kop:"Goede Vrijdag",
   sub:"Een rustige dag in de aanloop naar Pasen. Vanavond spelen we het kalm en gezellig.",
   decor:["🕯️"],eenheid:"paaseitjes",
   vragen:["🕯️ Vraag aan tafel: waar ben je deze week dankbaar voor?"]},
  pasen:{icoon:"🐣",kop:"Vrolijk Pasen aan tafel!",
   sub:"Paaseieren zoeken, brunch aan tafel en Bruno snuffelt mee. Wie vindt de meeste punten?",
   decor:["🐣","🥚","🌷","🐰"],eenheid:"paaseitjes",
   vragen:["🐣 Paasvraag: paaseieren zoeken — wie aan tafel is er het beste in?",
    "🐣 Paasvraag: wat hoort er echt op de paasbrunchtafel?",
    "🐣 Paasvraag: mooiste lenteplek in Klazienaveen?"]},
  hemelvaart:{icoon:"☁️",kop:"Hemelvaartsdag",
   sub:"Vrije dag in het voorjaar — dauwtrappen in de ochtend, spelletjes aan tafel in de avond.",
   decor:["☁️","🌤️","🌷"],eenheid:"paaseitjes",
   vragen:["☁️ Hemelvaartvraag: vroeg op voor dauwtrappen, of uitslapen?"]},
  pinksteren:{icoon:"🕊️",kop:"Fijne Pinksterdagen!",
   sub:"Pinksteren: lang weekend, groen overal en tijd voor een lange spelavond aan tafel.",
   decor:["🕊️","🌿","☀️"],eenheid:"pinksterbloemen",
   vragen:["🕊️ Pinkstervraag: wat doe jij het liefst met een lang weekend?"]},
  oudennieuw:{icoon:"🎆",kop:"Oud en Nieuw aan tafel!",
   sub:"Oliebollen in de schaal, finale vóór middernacht. De aftelbanner staat hierboven.",
   decor:["🎆","🥂","✨"],eenheid:"oliebollen",
   vragen:["🎆 Oudjaar-vraag: oliebollen met of zonder krenten?"]},
 };

 const bepaal=()=>{
  if(sim&&FEESTEN[sim])return sim;
  const nu=new Date(),j=nu.getFullYear();
  const p=pasen(j);
  const md=(m,d)=>nu.getMonth()===m-1&&nu.getDate()===d;
  if(md(12,24)||md(12,25)||md(12,26))return "kerst";
  if(md(12,31)||md(1,1))return "oudennieuw";
  if(md(12,5))return "sinterklaas";
  if(md(1,6))return "driekoningen";
  if(zelfde(nu,plus(p,-2)))return "goedvrijdag";
  if(zelfde(nu,p)||zelfde(nu,plus(p,1)))return "pasen";
  if(zelfde(nu,plus(p,39)))return "hemelvaart";
  if(zelfde(nu,plus(p,49))||zelfde(nu,plus(p,50)))return "pinksteren";
  const adv=adventStart(j);
  if(nu>=adv&&nu<new Date(j,11,24))return "advent";
  // Sinterklaasperiode: intocht half november t/m 5 december (licht)
  if((nu.getMonth()===10&&nu.getDate()>=15)||(nu.getMonth()===11&&nu.getDate()<5))
   return "sinterklaas";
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
      decoratie en vragen passen zich aan de datum aan.</span></span>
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

 if(!aan()&&!sim)return;
 const sleutel=bepaal();
 if(!sleutel)return;
 const f=FEESTEN[sleutel];
 document.body.dataset.feestdag=sleutel;

 // Banner in de lobby (niet dubbel met oudjaar-afteller: die blijft leidend)
 if(sleutel!=="oudennieuw"||sim){
  const banner=document.createElement("section");
  banner.id="rnFeest";
  banner.setAttribute("aria-label","Feestdag: "+f.kop);
  banner.innerHTML=`
   <div class="rn-kop">${f.icoon} ${f.kop}</div>
   <div class="rn-sub">${f.sub}</div>
   <div class="rn-eenheid">Tip voor de partyleader: zet de punt-eenheid
    vandaag op <b>${f.eenheid}</b> (in Uiterlijk).</div>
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
   praat(f.icoon+" "+f.kop);
  });
 }

 // Zachte decoratie (sneeuw/eieren/blaadjes), spaarzaam
 if(document.body.dataset.effects!=="off"){
  const decor=document.createElement("div");
  decor.id="rnDecor";decor.setAttribute("aria-hidden","true");
  document.body.appendChild(decor);
  let gemaakt=0;
  const maak=()=>{
   if(gemaakt>=26||!aan())return;
   gemaakt++;
   const s=document.createElement("span");
   s.className="rn-vlok";
   s.textContent=f.decor[Math.floor(Math.random()*f.decor.length)];
   s.style.left=(Math.random()*96)+"vw";
   s.style.animationDuration=(9+Math.random()*8)+"s";
   decor.appendChild(s);
   setTimeout(()=>s.remove(),18000);
  };
  maak();const iv=setInterval(maak,1400);
  setTimeout(()=>clearInterval(iv),42000);
 }
}
const RONDE_N_JS="("+rondeNClient.toString()+")();";
