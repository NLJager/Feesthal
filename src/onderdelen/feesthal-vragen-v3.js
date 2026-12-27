// ============================================================
// FEESTHAL vragenbanken v3
// In feesthal-backend-v2.js vervang je twee blokken:
//   1. het blok `const HIGHER_ITEMS=[ ... ];`   -> door het blok hieronder
//   2. het blok `const ESTIMATE_ITEMS=[ ... ];` -> door het blok hieronder
// De regel `const ESTIMATE_QUESTIONS=...` blijft staan.
// De vorm is gelijk aan v2, dus er is geen andere code-aanpassing nodig.
// ============================================================

// Hoger of Lager: [label A, waarde A, label B, waarde B, uitleg]
// Welke kant links staat, wordt per ronde willekeurig gekozen.
// Het juiste antwoord is altijd de hogere waarde.
const HIGHER_ITEMS=[
["Eiffeltoren: hoogte (m)",330,"Big Ben-toren: hoogte (m)",96,"De Eiffeltoren is inclusief antenne 330 meter hoog. De toren van Big Ben is ongeveer 96 meter."],
["Mount Everest: hoogte (m)",8849,"K2: hoogte (m)",8611,"Everest is de hoogste berg ter wereld. K2 is de op één na hoogste, maar nog altijd bijna 8.600 meter."],
["Aconcagua (Andes): hoogte (m)",6961,"Mont Blanc (Alpen): hoogte (m)",4806,"De Aconcagua is de hoogste berg buiten Azië. De Mont Blanc is de hoogste van de Alpen."],
["Diepste punt van de oceaan (m)",10935,"Hoogte van de Everest (m)",8849,"Het diepste punt van de oceaan, de Challengerdiep, ligt dieper dan de Everest hoog is."],
["Angel Falls (Venezuela): hoogte (m)",979,"Niagara-watervallen: hoogte (m)",51,"De Angel Falls zijn de hoogste waterval ter wereld. De Niagara-watervallen zijn ongeveer 51 meter hoog, maar wel erg breed."],
["Oppervlakte Monaco (km²)",2.02,"Oppervlakte Vaticaanstad (km²)",0.44,"Vaticaanstad is het kleinste land ter wereld. Monaco is bijna vijf keer zo groot."],
["Hoogste punt van Nederland (m)",322,"Hoogste punt van België (m)",694,"Het Vaalserberg is 322 meter. De Signal de Botrange in België is 694 meter."],
["Domtoren Utrecht: hoogte (m)",112,"Martinitoren Groningen: hoogte (m)",97,"De Dom is ruim 112 meter hoog. De Martinitoren is ongeveer 97 meter."],
["Afsluitdijk: lengte (km)",32,"Zeelandbrug: lengte (km)",5,"De Afsluitdijk is ongeveer 32 kilometer lang. De Zeelandbrug is ruim 5 kilometer."],
["Oppervlakte Nederland (km²)",41543,"Oppervlakte België (km²)",30688,"Nederland is ruim een derde groter dan België."],
["Tanden van een volwassene",32,"Melktanden van een kind",20,"Volwassenen hebben 32 tanden. Kinderen hebben 20 melktanden."],
["Botten van een pasgeboren baby (ongeveer)",270,"Botten van een volwassene",206,"Een baby heeft er ongeveer 270. Een deel van die botjes groeit later samen."],
["Burj Khalifa: hoogte (m)",828,"Empire State Building: hoogte tot het dak (m)",381,"De Burj Khalifa in Dubai is 828 meter hoog. Het Empire State Building is 381 meter tot het dak."],
["Landen in Afrika",54,"Landen in Zuid-Amerika",12,"Afrika telt 54 erkende landen. Zuid-Amerika telt er 12."],
["Buurlanden van Duitsland",9,"Buurlanden van Nederland (over land)",2,"Duitsland grenst aan negen landen. Nederland grenst over land alleen aan Duitsland en België."],
["Spelers per ijshockeyploeg op het ijs",6,"Spelers per basketbalploeg op het veld",5,"Ijshockey: zes spelers inclusief keeper. Basketbal: vijf spelers."],
["Lengte officieel hockeyveld (m)",91.4,"Lengte tennisbaan (enkelspel, m)",23.8,"Een hockeyveld is ruim 91 meter lang. Een tennisbaan voor enkelspel is 23,77 meter."],
["Hoogte van een basketbalring (cm)",305,"Hoogte van het volleybalnet voor mannen (cm)",243,"De basketbalring hangt op 3,05 meter. Het volleybalnet voor mannen hangt op 2,43 meter."],
["Speelduur voetbalwedstrijd (min, zonder blessuretijd)",90,"Speelduur NBA-wedstrijd (min)",48,"Een voetbalwedstrijd duurt 90 minuten. Een NBA-wedstrijd duurt 48 minuten, verdeeld over vier quarters."],
["Lengte van A4-papier (mm)",297,"Lengte van een creditcard (mm)",85.6,"Een A4 is 297 millimeter lang. Een creditcard is 85,6 millimeter."],
["Topsnelheid Shinkansen (km/u)",320,"Topsnelheid Nederlandse intercity (km/u)",140,"De Japanse Shinkansen rijdt tot 320 kilometer per uur. Nederlandse intercity's rijden maximaal 140."],
["Lengte blauwe vinvis (m, maximaal)",30,"Lengte Tyrannosaurus rex (m)",12,"Blauwe vinvissen worden tot ongeveer 30 meter lang. Een T. rex werd ongeveer 12 meter."],
["Hartslag van een muis (slagen per minuut)",600,"Hartslag van een olifant (slagen per minuut)",30,"Een muis heeft een extreem snelle hartslag. Een olifant heeft er maar een paar tientallen per minuut."],
["Lengte van de dunne darm (m)",6.5,"Lengte van de dikke darm (m)",1.5,"De dunne darm is veel langer dan de dikke darm, ook al is die breder."],
["Snelheid van geluid in water (m/s)",1480,"Snelheid van geluid in lucht (m/s)",343,"Geluid reist in water ruim vier keer zo snel als in lucht."],
["Smeltpunt ijzer (°C)",1538,"Kookpunt water op zeeniveau (°C)",100,"IJzer smelt bij ongeveer 1538 graden. Water kookt op zeeniveau bij 100 graden."],
["Lengte van de Rijn (km)",1230,"Lengte van de Maas (km)",925,"De Rijn is ongeveer 1230 kilometer lang. De Maas is ongeveer 925 kilometer."],
["Diameter van de aarde (km)",12742,"Diameter van Mars (km)",6779,"De aarde is bijna twee keer zo breed als Mars."],
["Topsnelheid cheetah (km/u)",110,"Duikvlucht slechtvalk (km/u)",390,"Een slechtvalk haalt in een duik ruim 380 kilometer per uur."],
["Mount Kilimanjaro: hoogte (m)",5895,"Elbroes: hoogte (m)",5642,"De Kilimanjaro is de hoogste berg van Afrika. De Elbroes in Rusland is de hoogste van Europa."],
["Giraf: hoogte van een mannetje (m, tot de kop)",5.5,"Afrikaanse olifant: schouderhoogte (m)",3.5,"Mannelijke giraffen worden tot ongeveer 5,5 meter hoog. Olifanten worden tot ongeveer 3,5 meter aan de schouder."],
["Afstand van Mars tot de zon (miljoen km, gemiddeld)",228,"Afstand van Venus tot de zon (miljoen km, gemiddeld)",108,"Mars staat gemiddeld ruim twee keer zo ver van de zon als Venus."]
];

// Schat het!: [vraag, antwoord, eenheid, uitleg]
const ESTIMATE_ITEMS=[
["Hoeveel toetsen heeft een standaard piano?",88,"toetsen","52 witte en 36 zwarte toetsen."],
["Hoeveel kilometer is een officiële marathon?",42.195,"km","42 kilometer en 195 meter, al sinds 1921 de officiële afstand."],
["Hoeveel stukken heeft elke speler aan het begin van een schaakpartij?",16,"stukken","Acht pionnen en acht stukken."],
["Hoeveel botten heeft een volwassen mens?",206,"botten","Een volwassen skelet telt meestal 206 botten."],
["Hoeveel stippen staan er samen op alle zes zijden van een dobbelsteen?",21,"stippen","1 + 2 + 3 + 4 + 5 + 6 = 21. Tegenoverliggende zijden tellen altijd op tot zeven."],
["Hoeveel stickers heeft een standaard Rubik's kubus in totaal?",54,"stickers","Zes vlakken van negen stickers."],
["Hoeveel landen zijn er in de Verenigde Naties?",193,"landen","Ook Kosovo, Taiwan en de Vaticaanstad tellen niet mee als VN-lidstaat. Er zijn 193 lidstaten."],
["Hoeveel kilometer is de omtrek van de aarde langs de evenaar?",40075,"km","Ongeveer 40.075 kilometer."],
["Hoeveel kilometer is de aarde gemiddeld van de maan?",384400,"km","Gemiddeld ongeveer 384.400 kilometer."],
["Hoeveel meter breed is een officieel voetbaldoel tussen de palen?",7.32,"meter","7,32 meter."],
["Hoeveel spelers staan er per rugbyploeg op het veld?",15,"spelers","Rugby union: vijftien spelers per team."],
["Hoeveel vlakken heeft een dodecaëder?",12,"vlakken","Twaalf vijfhoekige vlakken."],
["Hoeveel liter bloed heeft een volwassene ongeveer?",5,"liter","Rond de vijf liter, afhankelijk van lichaamsgewicht."],
["Hoeveel procent van het aardoppervlak is bedekt met water?",71,"procent","Ongeveer 71 procent van de aarde is water, vooral oceaan."],
["Hoeveel dagen duurt één omloop van Mars om de zon?",687,"dagen","Een Marsjaar duurt ruim 687 aardse dagen."],
["Hoeveel minuten doet het zonlicht over de reis naar de aarde?",8.3,"minuten","Ongeveer acht minuten en twintig seconden."],
["Hoeveel kilometer per uur gaat het geluid in de lucht (bij 20 graden)?",1235,"km/u","Ongeveer 343 meter per seconde, dat is circa 1235 kilometer per uur."],
["Hoeveel kilometer is de vlieglijn Amsterdam - New York?",5860,"km","Ongeveer 5.860 kilometer in een rechte lijn over de aarde."],
["Hoeveel kilometer is de vlieglijn Amsterdam - Tokio?",9340,"km","Ongeveer 9.340 kilometer in een rechte lijn over de aarde."],
["Hoeveel graden Celsius is het oppervlak van de zon ongeveer?",5500,"°C","Het zichtbare oppervlak van de zon is ongeveer 5.500 graden."],
["Bij welke temperatuur kookt water op de top van de Mount Everest (°C)?",70,"°C","Door de lage luchtdruk kookt water daar al rond de 70 graden."],
["Hoeveel procent van een volwassen lichaam bestaat ongeveer uit water?",60,"procent","Ongeveer zestig procent van het lichaamsgewicht is water."],
["Hoeveel km² is de Sahara ongeveer?",9200000,"km²","De Sahara is ongeveer 9,2 miljoen vierkante kilometer groot."],
["Hoeveel uur per dag slaapt een koala ongeveer?",20,"uur","Koala's slapen meestal achttien tot twintig uur per dag."],
["Hoeveel harten heeft een octopus?",3,"harten","Drie harten: twee voor de kieuwen en één voor de rest van het lichaam."],
["Hoeveel tijdzones heeft Rusland?",11,"tijdzones","Rusland is het grootste land ter wereld en telt elf tijdzones."]
];
