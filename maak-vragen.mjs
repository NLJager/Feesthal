// maak-vragen.mjs
// Vult de Feesthal-vragenbank met Nederlandse Wikidata-feiten.
import { writeFileSync } from "node:fs";
const OUT=process.argv[2]||"src/vragen.json";
const UA={"User-Agent":"FeesthalVragen/1.0 (Wikidata question bank)","Accept":"application/sparql-results+json"};
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rand=mulberry32(20261227),shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const good=s=>!!s&&s.length<=60&&!/^Q\d+$/.test(s),uniq=(a,k)=>[...new Map(a.map(x=>[k(x),x])).values()],sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function sparql(query){for(let i=1;i<=4;i++){try{const res=await fetch("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(query),{headers:UA,signal:AbortSignal.timeout(60000)});if(res.ok){const j=await res.json();return j.results.bindings.map(b=>Object.fromEntries(Object.entries(b).map(([k,v])=>[k,v.value]))).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))}if(res.status!==429&&res.status<500)throw new Error("Wikidata HTTP "+res.status)}catch(e){if(i===4)throw e}await sleep(i*8000)}throw new Error("Wikidata niet bereikbaar")}
const [cap,val,paint,mount,river]=await Promise.all([
 sparql('SELECT ?landL ?hoofdL WHERE {?land wdt:P31 wd:Q6256;wdt:P36 ?h. ?land rdfs:label ?landL. FILTER(LANG(?landL)="nl") ?h rdfs:label ?hoofdL. FILTER(LANG(?hoofdL)="nl")} LIMIT 800'),
 sparql('SELECT ?landL ?valL WHERE {?land wdt:P31 wd:Q6256;wdt:P38 ?v. ?land rdfs:label ?landL. FILTER(LANG(?landL)="nl") ?v rdfs:label ?valL. FILTER(LANG(?valL)="nl")} LIMIT 800'),
 sparql('SELECT ?wL ?mL WHERE {?w wdt:P31 wd:Q3305213;wdt:P170 ?m. ?w rdfs:label ?wL. FILTER(LANG(?wL)="nl") ?m rdfs:label ?mL. FILTER(LANG(?mL)="nl")} LIMIT 1500'),
 sparql('SELECT ?bL ?h WHERE {?b wdt:P31/wdt:P279* wd:Q8502;wdt:P2044 ?h. ?b rdfs:label ?bL. FILTER(LANG(?bL)="nl")} LIMIT 1500'),
 sparql('SELECT ?rL ?l WHERE {?r wdt:P31/wdt:P279* wd:Q4022;wdt:P2043 ?l. ?r rdfs:label ?rL. FILTER(LANG(?rL)="nl")} LIMIT 1500')
]);
const quiz=[],estimate=[],higher=[],seen=new Set(),add=(list,key,x)=>{if(!seen.has(key)){seen.add(key);list.push(x)}};
const caps=uniq(cap.filter(x=>good(x.landL)&&good(x.hoofdL)),x=>x.landL);for(const x of caps){const w=shuffle(caps.filter(y=>y.hoofdL!==x.hoofdL)).slice(0,3).map(y=>y.hoofdL);if(new Set(w).size===3)add(quiz,"capital:"+x.landL,{q:"Wat is de hoofdstad van "+x.landL+"?",a:x.hoofdL,w})}
const vals=uniq(val.filter(x=>good(x.landL)&&good(x.valL)),x=>x.landL),valNames=[...new Set(vals.map(x=>x.valL))];for(const x of vals){const w=shuffle(valNames.filter(y=>y!==x.valL)).slice(0,3);if(new Set(w).size===3)add(quiz,"currency:"+x.landL,{q:"Welke valuta gebruikt "+x.landL+"?",a:x.valL,w})}
const works=uniq(paint.filter(x=>good(x.wL)&&good(x.mL)),x=>x.wL),artists=[...new Set(works.map(x=>x.mL))];for(const x of works){const w=shuffle(artists.filter(y=>y!==x.mL)).slice(0,3);if(new Set(w).size===3)add(quiz,"painting:"+x.wL,{q:'Wie schilderde "'+x.wL+'"?',a:x.mL,w})}
const mountains=uniq(mount.map(x=>({n:x.bL,h:Math.round(Number(x.h))})).filter(x=>good(x.n)&&x.h>=500&&x.h<=9000),x=>x.n);for(const x of mountains)add(estimate,"mountain:"+x.n,{prompt:"Hoe hoog is "+x.n+"? (in meter, afgerond)",answer:x.h,unit:"meter",explanation:x.n+" is ongeveer "+x.h+" meter hoog."});for(let i=0;i<Math.min(10000,mountains.length*8)&&higher.length<400;i++){const x=mountains[Math.floor(rand()*mountains.length)],y=mountains[Math.floor(rand()*mountains.length)];if(!x||!y||x.n===y.n)continue;const ratio=Math.max(x.h,y.h)/Math.min(x.h,y.h);if(ratio<1.1||ratio>3)continue;add(higher,"mountains:"+[x.n,y.n].sort().join("|"),{la:x.n+": hoogte (m)",va:x.h,lb:y.n+": hoogte (m)",vb:y.h,exp:x.n+" is ongeveer "+x.h+" meter hoog. "+y.n+" is ongeveer "+y.h+" meter hoog."})}
const rivers=uniq(river.map(x=>({n:x.rL,km:Math.round(Number(x.l)/1000)})).filter(x=>good(x.n)&&x.km>=20&&x.km<=7000),x=>x.n);for(const x of rivers)add(estimate,"river:"+x.n,{prompt:"Hoe lang is de "+x.n+"? (in km, afgerond)",answer:x.km,unit:"km",explanation:"De "+x.n+" is ongeveer "+x.km+" kilometer lang."});
if(quiz.length<20||estimate.length<10||higher.length<10)throw new Error("Wikidata leverde te weinig bruikbare vragen op: quiz="+quiz.length+", schat="+estimate.length+", hoger="+higher.length);
writeFileSync(OUT,JSON.stringify({quiz,estimate,higher},null,2)+"\n");
console.log("Klaar: "+quiz.length+" quizvragen, "+estimate.length+" schatvragen, "+higher.length+" vergelijkingen. Bestand: "+OUT);
