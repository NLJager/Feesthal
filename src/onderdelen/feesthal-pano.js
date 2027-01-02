// ============================================================
// FEESTHAL – modus "Waar ligt dit?" (360° foto + wereldkaart)
// Plak dit blok in feesthal-backend-v2.js DIRECT NA de sluitende } van
// `export class FeesthalRoom{...}` en vóór `export default{`.
// ============================================================

function cleanText(s){return String(s||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().slice(0,120)}

// Gecureerde 360°-beelden. De standaard deck-whitelist hieronder bevat
// alleen openbare straatbeelden: wegen, straten, bruggen en stedelijke
// doorgangen. Parken, stranden, tuinen en binnenplaatsen blijven uit het spel.
// Elke foto is handmatig gekozen uit Wikimedia Commons spherical panoramas en
// visueel gecontroleerd op een contactvel: grondniveau, buiten,
// geen interieurs, geen luchtfoto's/drone, geen kerken van binnen.
// De oude willekeurige zoekopdracht leverde o.a. een kamer met ramen op.
const PANO_PLEKKEN=[
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/e940ff96-715b-4a0d-a0b4-de994b679e89/sd.jpg",
  "lat": 52.090665,
  "lon": 5.121369,
  "name": "Domplein bij de Domtoren, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/e940ff96-715b-4a0d-a0b4-de994b679e89/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/f1008c51-ab6b-4f76-bc48-7ec95f7347df/sd.jpg",
  "lat": 52.093184,
  "lon": 5.118965,
  "name": "Neude, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/f1008c51-ab6b-4f76-bc48-7ec95f7347df/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/66452f88-6ec7-4665-ba3d-1a83536e1101/sd.jpg",
  "lat": 52.093256,
  "lon": 5.122986,
  "name": "Janskerkhof, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/66452f88-6ec7-4665-ba3d-1a83536e1101/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/f224bafb-9db2-46a5-99b2-7aa708a0bfaa/sd.jpg",
  "lat": 52.083499,
  "lon": 5.122674,
  "name": "Oudegracht bij Ledig Erf, Utrecht",
  "credit": "AlvarJL via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/f224bafb-9db2-46a5-99b2-7aa708a0bfaa/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/a2/2d/65/88/c166-4a4d-8330-f4e21592d5fb/sd.jpg",
  "lat": 51.441879,
  "lon": 5.478236,
  "name": "18 Septemberplein, Eindhoven",
  "credit": "Peter Bremer via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/a2/2d/65/88/c166-4a4d-8330-f4e21592d5fb/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/6a/d4/1f/fd/007b-46ce-887d-5d04718bc63c/sd.jpg",
  "lat": 51.440903,
  "lon": 5.480194,
  "name": "Dommelstraat, Eindhoven",
  "credit": "Peter Bremer via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/6a/d4/1f/fd/007b-46ce-887d-5d04718bc63c/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 3
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/66/d3/bd/40/1b98-4012-a152-3fb9c9358ede/sd.jpg",
  "lat": 51.449075,
  "lon": 5.454807,
  "name": "Beukenlaan, Strijp-S, Eindhoven",
  "credit": "Peter Bremer via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/66/d3/bd/40/1b98-4012-a152-3fb9c9358ede/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 3
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/76/54/12/c5/fa1c-4685-916d-5cdcbee27cb3/sd.jpg",
  "lat": 52.157577,
  "lon": 4.485496,
  "name": "Rapenburg, Leiden",
  "credit": "GrassWarrior via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/76/54/12/c5/fa1c-4685-916d-5cdcbee27cb3/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.openstreetmap.fr/derivates/6f/4f/b8/83/9030-4a8f-afd2-461a314ff81f/sd.jpg",
  "lat": 52.154726,
  "lon": 5.392397,
  "name": "Zuidsingel, Amersfoort",
  "credit": "AlbaireN via Panoramax",
  "creditUrl": "https://panoramax.openstreetmap.fr/derivates/6f/4f/b8/83/9030-4a8f-afd2-461a314ff81f/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://panoramax.koenhabets.nl/api/pictures/639ea555-589c-41f1-9820-fb17f65ee320/sd.jpg",
  "lat": 50.838776,
  "lon": 5.686785,
  "name": "Mergelweg, Maastricht",
  "credit": "Eebie via Panoramax",
  "creditUrl": "https://panoramax.koenhabets.nl/api/pictures/639ea555-589c-41f1-9820-fb17f65ee320/sd.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg/1920px-20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg",
  "lat": 52.686931,
  "lon": 7.021569,
  "name": "Schaapskooi Bargerveen bij Klazienaveen",
  "credit": "Wutsje (Commons)",
  "creditUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg/1920px-20120814_Schaapskooi_Bargerveen_Emmen_Dr_NL_%281%29.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "nl",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg/1920px-20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg",
  "lat": 53.203469,
  "lon": 5.792453,
  "name": "Groeneweg bij Coulonhûs, Leeuwarden",
  "credit": "Wutsje (Commons)",
  "creditUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg/1920px-20130608_Coulonh%C3%BBs_%28Fryske_Akademy%29_Leeuwarden_NL.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg/1920px-Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg",
  "lat": 51.904588,
  "lon": 4.486158,
  "name": "Wilhelminapier, Rotterdam",
  "credit": "tumblecow (Commons/Mapillary)",
  "creditUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg/1920px-Mapillary_%281003098144595180%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H45M24S110.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2023_Timi%C8%99oara_-_Bulevardul_Regele_Ferdinand_%26_Pia%C8%9Ba_Victoriei_01.jpg/1920px-2023_Timi%C8%99oara_-_Bulevardul_Regele_Ferdinand_%26_Pia%C8%9Ba_Victoriei_01.jpg",
  "lat": 45.751092,
  "lon": 21.224417,
  "name": "Piața Victoriei, Timișoara (Roemenië)",
  "credit": "Chainwit.",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:2023_Timi%C8%99oara_-_Bulevardul_Regele_Ferdinand_%26_Pia%C8%9Ba_Victoriei_01.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Spherical_panorama_Blue_Bridge_St_James_Park_20250522.jpg/1920px-Spherical_panorama_Blue_Bridge_St_James_Park_20250522.jpg",
  "lat": 51.502354,
  "lon": -0.135223,
  "name": "Blue Bridge, St James's Park, Londen",
  "credit": "Domob",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Spherical_panorama_Blue_Bridge_St_James_Park_20250522.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Adliswil_Hauptplatz_panosphere_20200205.jpg/1920px-Adliswil_Hauptplatz_panosphere_20200205.jpg",
  "lat": 47.312584,
  "lon": 8.525112,
  "name": "Hauptplatz, Adliswil (Zwitserland)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Adliswil_Hauptplatz_panosphere_20200205.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Square_du_Vert-Galant_panosphere.jpg/1920px-Square_du_Vert-Galant_panosphere.jpg",
  "lat": 48.857503,
  "lon": 2.339925,
  "name": "Square du Vert-Galant, Parijs",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Square_du_Vert-Galant_panosphere.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Panoramic_Parliament_Square_Tbilisi.jpg/1920px-Panoramic_Parliament_Square_Tbilisi.jpg",
  "lat": 41.69706,
  "lon": 44.79886,
  "name": "Parlementsplein, Tbilisi (Georgië)",
  "credit": "Unrecognizablepineapple",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panoramic_Parliament_Square_Tbilisi.jpg",
  "license": "CC0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Oppeln-Rathaus-Aussen-vNorden-IMG_6080-5x5B-360x180G-PanoS-06-08-2024.jpg/1920px-Oppeln-Rathaus-Aussen-vNorden-IMG_6080-5x5B-360x180G-PanoS-06-08-2024.jpg",
  "lat": 50.6681,
  "lon": 17.9222,
  "name": "Marktplein bij het raadhuis, Opole (Polen)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Oppeln-Rathaus-Aussen-vNorden-IMG_6080-5x5B-360x180G-PanoS-06-08-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Bunzlau-Rathaus-Aussen-vOsten-IMG_6260-5x5B-360x180G-PanoS-07-08-2024.jpg/1920px-Bunzlau-Rathaus-Aussen-vOsten-IMG_6260-5x5B-360x180G-PanoS-07-08-2024.jpg",
  "lat": 51.26294,
  "lon": 15.56567,
  "name": "Marktplein bij het raadhuis, Bolesławiec (Polen)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bunzlau-Rathaus-Aussen-vOsten-IMG_6260-5x5B-360x180G-PanoS-07-08-2024.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Wurzen-Marktplatz-mRathaus-uBrunnen-IMG_8646-10x5B-360x180G-PanoS-31-08-2024.jpg/1920px-Wurzen-Marktplatz-mRathaus-uBrunnen-IMG_8646-10x5B-360x180G-PanoS-31-08-2024.jpg",
  "lat": 51.36982,
  "lon": 12.73555,
  "name": "Marktplatz, Wurzen (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Wurzen-Marktplatz-mRathaus-uBrunnen-IMG_8646-10x5B-360x180G-PanoS-31-08-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Leipzig-Nikolaikirchhof-vNordWest-IMG_2740-11x3B-360x180G-PanoS-10-10-2022.jpg/1920px-Leipzig-Nikolaikirchhof-vNordWest-IMG_2740-11x3B-360x180G-PanoS-10-10-2022.jpg",
  "lat": 51.34063,
  "lon": 12.37824,
  "name": "Nikolaikirchhof, Leipzig",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Leipzig-Nikolaikirchhof-vNordWest-IMG_2740-11x3B-360x180G-PanoS-10-10-2022.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Panor%C3%A1mica_360_-_2026_-_Balderas_-_06.jpg/1920px-Panor%C3%A1mica_360_-_2026_-_Balderas_-_06.jpg",
  "lat": 19.427654,
  "lon": -99.149387,
  "name": "Balderas, Mexico-Stad",
  "credit": "ProtoplasmaKid",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_360_-_2026_-_Balderas_-_06.jpg",
  "license": "CC BY 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Borna-Marktplatz-mit-Rathaus-IMG_0271-8x5B-360x180G-PanoS-22-09-2024.jpg/1920px-Borna-Marktplatz-mit-Rathaus-IMG_0271-8x5B-360x180G-PanoS-22-09-2024.jpg",
  "lat": 51.12347,
  "lon": 12.49745,
  "name": "Marktplatz, Borna (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Borna-Marktplatz-mit-Rathaus-IMG_0271-8x5B-360x180G-PanoS-22-09-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Leipzig-Nikischplatz-S%C3%BCd-Ecke-nSkulptur-IMG_2229-8x5B-360x180G-PanoS-26-10-2024.jpg/1920px-Leipzig-Nikischplatz-S%C3%BCd-Ecke-nSkulptur-IMG_2229-8x5B-360x180G-PanoS-26-10-2024.jpg",
  "lat": 51.33975,
  "lon": 12.36796,
  "name": "Nikischplatz, Leipzig",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Leipzig-Nikischplatz-S%C3%BCd-Ecke-nSkulptur-IMG_2229-8x5B-360x180G-PanoS-26-10-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Andernach-historisches_Rathaus-vOsten-IMG_6598-8x3B-360x180G-PanoS-18-06-2025.jpg/1920px-Andernach-historisches_Rathaus-vOsten-IMG_6598-8x3B-360x180G-PanoS-18-06-2025.jpg",
  "lat": 50.43977,
  "lon": 7.40038,
  "name": "Bij het historische raadhuis, Andernach (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Andernach-historisches_Rathaus-vOsten-IMG_6598-8x3B-360x180G-PanoS-18-06-2025.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Geringswalde-Markt-und-Rathaus-IMG_2947-14x3B-360x180G-PanoS-19-06-2021.jpg/1920px-Geringswalde-Markt-und-Rathaus-IMG_2947-14x3B-360x180G-PanoS-19-06-2021.jpg",
  "lat": 51.07673,
  "lon": 12.90332,
  "name": "Markt, Geringswalde (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Geringswalde-Markt-und-Rathaus-IMG_2947-14x3B-360x180G-PanoS-19-06-2021.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Panor%C3%A1mica_360_-_2026_-_Plaza_La_Conchita.jpg/1920px-Panor%C3%A1mica_360_-_2026_-_Plaza_La_Conchita.jpg",
  "lat": 19.347089,
  "lon": -99.158964,
  "name": "Plaza La Conchita, Mexico-Stad",
  "credit": "ProtoplasmaKid",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_360_-_2026_-_Plaza_La_Conchita.jpg",
  "license": "CC BY 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/360_panorama_Fountain_of_the_Fallen_Angel_Madrid_2026-08-15_05-06-50_1.jpg/1920px-360_panorama_Fountain_of_the_Fallen_Angel_Madrid_2026-08-15_05-06-50_1.jpg",
  "lat": 40.411042,
  "lon": -3.682441,
  "name": "Fontein van de Gevallen Engel, Madrid",
  "credit": "G. Edward Johnson",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360_panorama_Fountain_of_the_Fallen_Angel_Madrid_2026-08-15_05-06-50_1.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Ludwigslust-Schloss-und-Park-von-S%C3%BCden-IMG_6328%2B-8x3B-360x180G-PanoS-22-05-2022.jpg/1920px-Ludwigslust-Schloss-und-Park-von-S%C3%BCden-IMG_6328%2B-8x3B-360x180G-PanoS-22-05-2022.jpg",
  "lat": 53.32273,
  "lon": 11.48913,
  "name": "Slotpark, Ludwigslust (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Ludwigslust-Schloss-und-Park-von-S%C3%BCden-IMG_6328%2B-8x3B-360x180G-PanoS-22-05-2022.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Belfort_Castle_Spherical_Panorama.jpg/1920px-Belfort_Castle_Spherical_Panorama.jpg",
  "lat": 46.671131,
  "lon": 9.610307,
  "name": "Burcht Belfort (Zwitserland)",
  "credit": "Capricorn4049",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Belfort_Castle_Spherical_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Markkleeberg-Z%C3%B6bigker-Schloss-vOsten-IMG_3277-5x5B-360x180G-PanoS-25-06-2024.jpg/1920px-Markkleeberg-Z%C3%B6bigker-Schloss-vOsten-IMG_3277-5x5B-360x180G-PanoS-25-06-2024.jpg",
  "lat": 51.2671,
  "lon": 12.34972,
  "name": "Slot Zöbigker, Markkleeberg (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Markkleeberg-Z%C3%B6bigker-Schloss-vOsten-IMG_3277-5x5B-360x180G-PanoS-25-06-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Wien-Schloss-Sch%C3%B6nbrunn-Gro%C3%9Fes-Parterre-IMG_4005-5x5B-360x180G-PanoS-14-07-2024.jpg/1920px-Wien-Schloss-Sch%C3%B6nbrunn-Gro%C3%9Fes-Parterre-IMG_4005-5x5B-360x180G-PanoS-14-07-2024.jpg",
  "lat": 48.184,
  "lon": 16.31164,
  "name": "Schönbrunn, Wenen",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Wien-Schloss-Sch%C3%B6nbrunn-Gro%C3%9Fes-Parterre-IMG_4005-5x5B-360x180G-PanoS-14-07-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Waldenburg-Schloss-F%C3%BCrstenstein-Aussen-vNordOst-IMG_5570-5x5B-360x180G-PanoS-05-08-2024.jpg/1920px-Waldenburg-Schloss-F%C3%BCrstenstein-Aussen-vNordOst-IMG_5570-5x5B-360x180G-PanoS-05-08-2024.jpg",
  "lat": 50.84261,
  "lon": 16.29303,
  "name": "Slot Fürstenstein, Wałbrzych (Polen)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Waldenburg-Schloss-F%C3%BCrstenstein-Aussen-vNordOst-IMG_5570-5x5B-360x180G-PanoS-05-08-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Ahorntal-Rabenstein-Burg-Rabenstein-vNordWest-IMG_0881-8x5B-360x180G-PanoS-28-09-2024.jpg/1920px-Ahorntal-Rabenstein-Burg-Rabenstein-vNordWest-IMG_0881-8x5B-360x180G-PanoS-28-09-2024.jpg",
  "lat": 49.82253,
  "lon": 11.36997,
  "name": "Burcht Rabenstein, Ahorntal (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Ahorntal-Rabenstein-Burg-Rabenstein-vNordWest-IMG_0881-8x5B-360x180G-PanoS-28-09-2024.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Tire_tracks_in_beach_in_the_early_morning%2C_Praia_D%27El_Rey%2C_Amoreira%2C_Portugal_julesvernex2.jpg/1920px-Tire_tracks_in_beach_in_the_early_morning%2C_Praia_D%27El_Rey%2C_Amoreira%2C_Portugal_julesvernex2.jpg",
  "lat": 39.380888,
  "lon": -9.310308,
  "name": "Strand Praia D'El Rey, Portugal",
  "credit": "Jules Verne Times Two",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Tire_tracks_in_beach_in_the_early_morning,_Praia_D%27El_Rey,_Amoreira,_Portugal_julesvernex2.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg/1920px-Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg",
  "lat": 51.32217,
  "lon": 12.39564,
  "name": "Bij de Nationale Bibliotheek, Leipzig",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Machern-Schloss-vom-Vorplatz-IMG_6695-7x3B-360x180G-PanoS-04-07-2023.jpg/1920px-Machern-Schloss-vom-Vorplatz-IMG_6695-7x3B-360x180G-PanoS-04-07-2023.jpg",
  "lat": 51.36085,
  "lon": 12.63068,
  "name": "Slotplein, Machern (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Machern-Schloss-vom-Vorplatz-IMG_6695-7x3B-360x180G-PanoS-04-07-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Wermsdorf-Schloss-Hubertusburg-Schlosshof-IMG_6896-9x3B-360x180G-PanoS-14-07-2023.jpg/1920px-Wermsdorf-Schloss-Hubertusburg-Schlosshof-IMG_6896-9x3B-360x180G-PanoS-14-07-2023.jpg",
  "lat": 51.27721,
  "lon": 12.94049,
  "name": "Slot Hubertusburg, Wermsdorf (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Wermsdorf-Schloss-Hubertusburg-Schlosshof-IMG_6896-9x3B-360x180G-PanoS-14-07-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Trebsen-Mulde-Schloss-und-Rittergut-IMG_7211-8x3B-360x180G-PanoS-22-07-2023.jpg/1920px-Trebsen-Mulde-Schloss-und-Rittergut-IMG_7211-8x3B-360x180G-PanoS-22-07-2023.jpg",
  "lat": 51.29042,
  "lon": 12.75687,
  "name": "Slot Trebsen aan de Mulde (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Trebsen-Mulde-Schloss-und-Rittergut-IMG_7211-8x3B-360x180G-PanoS-22-07-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Bad-Liebenstein-Schloss-Altenstein-vS%C3%BCdOst-IMG_8615-9x3B-360x180G-PanoS-20-08-2023.jpg/1920px-Bad-Liebenstein-Schloss-Altenstein-vS%C3%BCdOst-IMG_8615-9x3B-360x180G-PanoS-20-08-2023.jpg",
  "lat": 50.83484,
  "lon": 10.34963,
  "name": "Slot Altenstein, Bad Liebenstein (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bad-Liebenstein-Schloss-Altenstein-vS%C3%BCdOst-IMG_8615-9x3B-360x180G-PanoS-20-08-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Bad-Muskau-Neues-Schloss-von-der-Schlosswiese-IMG_4247-11x3B-360x180G-PanoS-07-05-2023.jpg/1920px-Bad-Muskau-Neues-Schloss-von-der-Schlosswiese-IMG_4247-11x3B-360x180G-PanoS-07-05-2023.jpg",
  "lat": 51.54751,
  "lon": 14.72417,
  "name": "Slotpark, Bad Muskau (Duitsland)",
  "credit": "Joachim Köhler",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bad-Muskau-Neues-Schloss-von-der-Schlosswiese-IMG_4247-11x3B-360x180G-PanoS-07-05-2023.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/T%C3%BCrlersee_panosphere_20200730.jpg/1920px-T%C3%BCrlersee_panosphere_20200730.jpg",
  "lat": 47.272613,
  "lon": 8.500982,
  "name": "Türlersee (Zwitserland)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:T%C3%BCrlersee_panosphere_20200730.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Grossm%C3%BCnster_Zwingliplatz_panosphere_20210709.jpg/1920px-Grossm%C3%BCnster_Zwingliplatz_panosphere_20210709.jpg",
  "lat": 47.37047,
  "lon": 8.544144,
  "name": "Zwingliplatz, Zürich",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Grossm%C3%BCnster_Zwingliplatz_panosphere_20210709.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Loipersdorf_Krafth%C3%BCgel_panosphere_20210721.jpg/1920px-Loipersdorf_Krafth%C3%BCgel_panosphere_20210721.jpg",
  "lat": 46.986215,
  "lon": 16.112365,
  "name": "Krafthügel, Loipersdorf (Oostenrijk)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Loipersdorf_Krafth%C3%BCgel_panosphere_20210721.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Eisenerz_Bergmannsplatz_panosphere_20210723.jpg/1920px-Eisenerz_Bergmannsplatz_panosphere_20210723.jpg",
  "lat": 47.541486,
  "lon": 14.888244,
  "name": "Bergmannsplatz, Eisenerz (Oostenrijk)",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Eisenerz_Bergmannsplatz_panosphere_20210723.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Inverlochy_Castle_panosphere_20211023.jpg/1920px-Inverlochy_Castle_panosphere_20211023.jpg",
  "lat": 56.832277,
  "lon": -5.082364,
  "name": "Inverlochy Castle, Schotland",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Inverlochy_Castle_panosphere_20211023.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Z%C3%BCrich_Schanzengraben_Sihl_panosphere_20220503.jpg/1920px-Z%C3%BCrich_Schanzengraben_Sihl_panosphere_20220503.jpg",
  "lat": 47.376574,
  "lon": 8.536055,
  "name": "Schanzengraben, Zürich",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Z%C3%BCrich_Schanzengraben_Sihl_panosphere_20220503.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Paros_New_Golden_Beach_South_Panosphere_20250830.jpg/1920px-Paros_New_Golden_Beach_South_Panosphere_20250830.jpg",
  "lat": 37.012548,
  "lon": 25.24845,
  "name": "New Golden Beach, Paros (Griekenland)",
  "credit": "Domob",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Paros_New_Golden_Beach_South_Panosphere_20250830.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Bern_Bundesplatz_panosphere_20211007.jpg/1920px-Bern_Bundesplatz_panosphere_20211007.jpg",
  "lat": 46.946988,
  "lon": 7.443977,
  "name": "Bundesplatz, Bern",
  "credit": "Daniel Kraft",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bern_Bundesplatz_panosphere_20211007.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Scheveningen_Pier_panorama_-_2013-11-18.jpg/1920px-Scheveningen_Pier_panorama_-_2013-11-18.jpg",
  "lat": 52.116944,
  "lon": 4.281389,
  "name": "Strand en Pier, Scheveningen",
  "credit": "Wvdp",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Scheveningen_Pier_panorama_-_2013-11-18.jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Harderwijk_harbour_2018_-_360_panorama.jpg/1920px-Harderwijk_harbour_2018_-_360_panorama.jpg",
  "lat": 52.351461,
  "lon": 5.614181,
  "name": "Nieuwe haven, Harderwijk",
  "credit": "Wvdp",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Harderwijk_harbour_2018_-_360_panorama.jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Buikslotermeerplein_-_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Buikslotermeerplein_-_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.40011,
  "lon": 4.93352,
  "name": "Buikslotermeerplein, Amsterdam-Noord",
  "credit": "Greg Zaal via Poly Haven",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Buikslotermeerplein_-_Panorama_(Greg_Zaal_via_Poly_Haven).jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Museumplein_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Museumplein_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.35733,
  "lon": 4.88068,
  "name": "Museumplein, Amsterdam",
  "credit": "Greg Zaal via Poly Haven",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Museumplein_%E2%80%93_Panorama_(Greg_Zaal_via_Poly_Haven).jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Tears_of_steel_bridge_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Tears_of_steel_bridge_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.36178,
  "lon": 4.89606,
  "name": "Grachtenbrug, Amsterdam",
  "credit": "Greg Zaal via Poly Haven",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Tears_of_steel_bridge_%E2%80%93_Panorama_(Greg_Zaal_via_Poly_Haven).jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Hermesplantsoen_Photosphere.jpg/1920px-Hermesplantsoen_Photosphere.jpg",
  "lat": 51.917182,
  "lon": 4.472695,
  "name": "Hermesplantsoen, Rotterdam",
  "credit": "Vera de Kok",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Hermesplantsoen_Photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Oudekerkplein_%2839618702055%29.jpg/1920px-Oudekerkplein_%2839618702055%29.jpg",
  "lat": 52.37393,
  "lon": 4.89827,
  "name": "Oudekerksplein, Amsterdam",
  "credit": "Jam Willem Doormembal from Amsterdam Haarlem Nederland",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Oudekerkplein_%2839618702055%29.jpg",
  "license": "CC BY 2.0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Sunny_vondelpark_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg/1920px-Sunny_vondelpark_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "lat": 52.356555,
  "lon": 4.857156,
  "name": "Vondelpark, Amsterdam",
  "credit": "Greg Zaal",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Sunny_vondelpark_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg",
  "license": "CC0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Van_Hallbrug_360_-_Mapillary_%28j5Tc0x-g8YqAchlnMx6ucQ%29.jpg/1920px-Van_Hallbrug_360_-_Mapillary_%28j5Tc0x-g8YqAchlnMx6ucQ%29.jpg",
  "lat": 52.378995,
  "lon": 4.872962,
  "name": "Van Hallbrug, Amsterdam",
  "credit": "amsterdam @ Mapillary.com",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Van_Hallbrug_360_-_Mapillary_%28j5Tc0x-g8YqAchlnMx6ucQ%29.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Buyskade_360_-_Mapillary_%28-b2-wA40WV6hlgaLwDbn4w%29.jpg/1920px-Buyskade_360_-_Mapillary_%28-b2-wA40WV6hlgaLwDbn4w%29.jpg",
  "lat": 52.376899,
  "lon": 4.870695,
  "name": "Buyskade, Amsterdam",
  "credit": "amsterdam @ Mapillary.com",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Buyskade_360_-_Mapillary_%28-b2-wA40WV6hlgaLwDbn4w%29.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Groen_van_Prinstererstraat_360_-_Mapillary_%282D8lQX5bLleRenYuVgXw2Q%29.jpg/1920px-Groen_van_Prinstererstraat_360_-_Mapillary_%282D8lQX5bLleRenYuVgXw2Q%29.jpg",
  "lat": 52.383287,
  "lon": 4.872227,
  "name": "Groen van Prinstererstraat, Amsterdam",
  "credit": "amsterdam @ Mapillary.com",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Groen_van_Prinstererstraat_360_-_Mapillary_%282D8lQX5bLleRenYuVgXw2Q%29.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Mapillary_%281182281332807743%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H44M37S630.jpg/1920px-Mapillary_%281182281332807743%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H44M37S630.jpg",
  "lat": 51.905477,
  "lon": 4.486786,
  "name": "Kop van Zuid, Rotterdam",
  "credit": "tumblecow",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Mapillary_%281182281332807743%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H44M37S630.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Mapillary_%28958328602646936%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H43M25S858.jpg/1920px-Mapillary_%28958328602646936%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H43M25S858.jpg",
  "lat": 51.907182,
  "lon": 4.491628,
  "name": "Bij de Erasmusbrug, Rotterdam",
  "credit": "tumblecow",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Mapillary_%28958328602646936%2C_2xLVDRJEoAHer831c5Ffzi%29_%28tumblecow%29_2024-07-18_15H43M25S858.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "nl",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Parc_de_Belleville%2C_Paris_June_2007.jpg/1920px-Parc_de_Belleville%2C_Paris_June_2007.jpg",
  "lat": 48.871578,
  "lon": 2.384017,
  "name": "Parc de Belleville, Parijs",
  "credit": "Alexandre Duret-Lutz from Paris, France",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Parc_de_Belleville%2C_Paris_June_2007.jpg",
  "license": "CC BY-SA 2.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Alte_Nationalgalerie%2C_Berlin-Mitte%2C_360_Grad_Panorama%2C_160101%2C_ako.jpg/1920px-Alte_Nationalgalerie%2C_Berlin-Mitte%2C_360_Grad_Panorama%2C_160101%2C_ako.jpg",
  "lat": 52.520433,
  "lon": 13.399413,
  "name": "Alte Nationalgalerie, Berlijn",
  "credit": "Ansgar Koreng",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie%2C_Berlin-Mitte%2C_360_Grad_Panorama%2C_160101%2C_ako.jpg",
  "license": "CC BY-SA 3.0 de",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Amphiteater_im_Mauerpark%2C_Berlin%2C_360x180%2C_1705280617%2C_ako.jpg/1920px-Amphiteater_im_Mauerpark%2C_Berlin%2C_360x180%2C_1705280617%2C_ako.jpg",
  "lat": 52.54288,
  "lon": 13.403272,
  "name": "Mauerpark, Berlijn",
  "credit": "Ansgar Koreng",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Amphiteater_im_Mauerpark%2C_Berlin%2C_360x180%2C_1705280617%2C_ako.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Bielefeld_Jahnplatz_Panorama.jpg/1920px-Bielefeld_Jahnplatz_Panorama.jpg",
  "lat": 52.02295,
  "lon": 8.532992,
  "name": "Jahnplatz, Bielefeld (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Bielefeld_Jahnplatz_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Braunschweig_Burgplatz_Panorama.jpg/1920px-Braunschweig_Burgplatz_Panorama.jpg",
  "lat": 52.264646,
  "lon": 10.523707,
  "name": "Burgplatz, Braunschweig (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Braunschweig_Burgplatz_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Museumshafen_Leer_Panorama.jpg/1920px-Museumshafen_Leer_Panorama.jpg",
  "lat": 53.226014,
  "lon": 7.451172,
  "name": "Haven van Leer (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Museumshafen_Leer_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Mercatorbrunnen_Duisburg_Panorama.jpg/1920px-Mercatorbrunnen_Duisburg_Panorama.jpg",
  "lat": 51.435304,
  "lon": 6.761548,
  "name": "Mercatorfontein, Duisburg (Duitsland)",
  "credit": "DerMische",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Mercatorbrunnen_Duisburg_Panorama.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/360_photos_of_upper_Malm%C3%B6_-_Stortorget.jpg/1920px-360_photos_of_upper_Malm%C3%B6_-_Stortorget.jpg",
  "lat": 55.606264,
  "lon": 13.000884,
  "name": "Stortorget, Malmö (Zweden)",
  "credit": "Rose Abrams",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360_photos_of_upper_Malm%C3%B6_-_Stortorget.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/360_photos_of_upper_Malm%C3%B6_-_Lilla_Torg_1.jpg/1920px-360_photos_of_upper_Malm%C3%B6_-_Lilla_Torg_1.jpg",
  "lat": 55.60519,
  "lon": 12.99883,
  "name": "Lilla Torg, Malmö (Zweden)",
  "credit": "Rose Abrams",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360_photos_of_upper_Malm%C3%B6_-_Lilla_Torg_1.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Riksbron_panorama_i_novemberregn.jpg/1920px-Riksbron_panorama_i_novemberregn.jpg",
  "lat": 59.328096,
  "lon": 18.070129,
  "name": "Riksbron, Stockholm",
  "credit": "LA2",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Riksbron_panorama_i_novemberregn.jpg",
  "license": "CC BY 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Main_Square_in_Bratislava.jpg/1920px-Main_Square_in_Bratislava.jpg",
  "lat": 48.1435,
  "lon": 17.108194,
  "name": "Hoofdplein, Bratislava (Slowakije)",
  "credit": "Georgy Palpurin ShareBulgaria team",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Main_Square_in_Bratislava.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 1
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Aldara_parks.jpg/1920px-Aldara_parks.jpg",
  "lat": 57.004167,
  "lon": 24.123333,
  "name": "Aldara-park, Riga (Letland)",
  "credit": "U.Bardins",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Aldara_parks.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Jelgava_Palace.jpg/1920px-Jelgava_Palace.jpg",
  "lat": 56.655556,
  "lon": 23.732778,
  "name": "Paleis van Jelgava (Letland)",
  "credit": "U. Bardins",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Jelgava_Palace.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Lademoen_park_A_Buen_360.jpg/1920px-Lademoen_park_A_Buen_360.jpg",
  "lat": 63.43667,
  "lon": 10.42629,
  "name": "Lademoenpark, Trondheim (Noorwegen)",
  "credit": "Asbjørn",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Lademoen_park_A_Buen_360.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/360%C2%B0_Krizisce_Areh_-_Ruse_-_Sumik_-_panoramio.jpg/1920px-360%C2%B0_Krizisce_Areh_-_Ruse_-_Sumik_-_panoramio.jpg",
  "lat": 46.483078,
  "lon": 15.445477,
  "name": "Boskruising bij Areh (Slovenië)",
  "credit": "Miha Kukovec",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:360%C2%B0_Krizisce_Areh_-_Ruse_-_Sumik_-_panoramio.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Biebricher_Rheinufer%2C_Wiesbaden%2C_360x180%2C_160409%2C_ako.jpg/1920px-Biebricher_Rheinufer%2C_Wiesbaden%2C_360x180%2C_160409%2C_ako.jpg",
  "lat": 50.037383,
  "lon": 8.231227,
  "name": "Rijnoever bij Biebrich, Wiesbaden (Duitsland)",
  "credit": "Ansgar Koreng",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Biebricher_Rheinufer%2C_Wiesbaden%2C_360x180%2C_160409%2C_ako.jpg",
  "license": "CC BY-SA 3.0 de",
  "regio": "europa",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/2017-03-24_164625_Flemendorf_St.-Marien-Kirche_mit_Friedhof.jpg/1920px-2017-03-24_164625_Flemendorf_St.-Marien-Kirche_mit_Friedhof.jpg",
  "lat": 54.332659,
  "lon": 12.797908,
  "name": "Kerk van Flemendorf (Duitsland)",
  "credit": "Tim Rademacher",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:2017-03-24_164625_Flemendorf_St.-Marien-Kirche_mit_Friedhof.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "europa",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Boston_Public_Library_courtyard_photosphere.jpg/1920px-Boston_Public_Library_courtyard_photosphere.jpg",
  "lat": 42.349514,
  "lon": -71.077447,
  "name": "Binnenhof openbare bibliotheek, Boston (VS)",
  "credit": "Sdkb",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Boston_Public_Library_courtyard_photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Entrance_of_Page_Museum_-_panoramio.jpg/1920px-Entrance_of_Page_Museum_-_panoramio.jpg",
  "lat": 34.063643,
  "lon": -118.355437,
  "name": "Ingang Page Museum, Los Angeles (VS)",
  "credit": "Greg Gebhardt",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Entrance_of_Page_Museum_-_panoramio.jpg",
  "license": "CC BY-SA 3.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Spherical_panorama_of_a_snowbound_street_in_Limoilou.jpg/1920px-Spherical_panorama_of_a_snowbound_street_in_Limoilou.jpg",
  "lat": 46.826,
  "lon": -71.229,
  "name": "Besneeuwde straat in Limoilou, Québec (Canada)",
  "credit": "Wilfredo Rodríguez (Wilfredor)",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Spherical_panorama_of_a_snowbound_street_in_Limoilou.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Panorama_view_near_the_animal_nursery%2C_at_Bestbrook_Mountain_Resort_in_July_2018.jpg/1920px-Panorama_view_near_the_animal_nursery%2C_at_Bestbrook_Mountain_Resort_in_July_2018.jpg",
  "lat": -28.059213,
  "lon": 152.299723,
  "name": "Bestbrook-boerderij, Queensland (Australië)",
  "credit": "JasonHK",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Panorama_view_near_the_animal_nursery%2C_at_Bestbrook_Mountain_Resort_in_July_2018.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/-arya-_Ci_Manuk_river_Kali_Cimanuk_PANO.jpg/1920px--arya-_Ci_Manuk_river_Kali_Cimanuk_PANO.jpg",
  "lat": -6.504008,
  "lon": 108.320605,
  "name": "Oever van de Ci Manuk, West-Java (Indonesië)",
  "credit": "Aris riyanto",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:-arya-_Ci_Manuk_river_Kali_Cimanuk_PANO.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Endicott_College_Mingo_Beach_photosphere.jpg/1920px-Endicott_College_Mingo_Beach_photosphere.jpg",
  "lat": 42.550467,
  "lon": -70.840567,
  "name": "Mingo Beach, Beverly (VS)",
  "credit": "Sdkb",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Endicott_College_Mingo_Beach_photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 3
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Gallaudet_Mall_photosphere.jpg/1920px-Gallaudet_Mall_photosphere.jpg",
  "lat": 38.906342,
  "lon": -76.994264,
  "name": "Gallaudet-campus, Washington DC (VS)",
  "credit": "Sdkb",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Gallaudet_Mall_photosphere.jpg",
  "license": "CC BY-SA 4.0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Soldiers_and_Sailors_Memorial_Arch_Panorama_-_North_Face.jpg/1920px-Soldiers_and_Sailors_Memorial_Arch_Panorama_-_North_Face.jpg",
  "lat": 41.765775,
  "lon": -72.680022,
  "name": "Soldiers and Sailors Memorial Arch, Hartford (VS)",
  "credit": "0x0077BE",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Soldiers_and_Sailors_Memorial_Arch_Panorama_-_North_Face.jpg",
  "license": "CC0",
  "regio": "wereld",
  "niveau": 2
 },
 {
  "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Cloudland_Canyon_Photosphere_-_panoramio.jpg/1920px-Cloudland_Canyon_Photosphere_-_panoramio.jpg",
  "lat": 34.835335,
  "lon": -85.480464,
  "name": "Cloudland Canyon, Georgia (VS)",
  "credit": "Allen Lyons",
  "creditUrl": "https://commons.wikimedia.org/wiki/File:Cloudland_Canyon_Photosphere_-_panoramio.jpg",
  "license": "CC BY 3.0",
  "regio": "wereld",
  "niveau": 3
 }
];

// Straatbeelden zijn bewust expliciet gewhitelist. Alleen buiten zijn is
// niet genoeg: de oude pool bevatte ook stranden, parken en kasteeltuinen,
// waardoor de Street View-ronde zelden als een echte straatronde voelde.
// Nieuwe plekken komen pas in het spel nadat hun straatcontext is bevestigd.
const PANO_STRAAT_NAMEN=new Set([
 // DM (Frank): fallback alleen echte wegen/straten. Pleinen,
 // marktpleinen en centrale locaties eruit: geen Domplein/Neude/
 // Museumplein/Marktplatz meer als startpunt.
 "Dommelstraat, Eindhoven","Beukenlaan, Strijp-S, Eindhoven",
 "Rapenburg, Leiden","Zuidsingel, Amersfoort","Mergelweg, Maastricht",
 "Groeneweg bij Coulonhûs, Leeuwarden","Wilhelminapier, Rotterdam",
 "Balderas, Mexico-Stad","Grachtenbrug, Amsterdam",
 "Van Hallbrug, Amsterdam","Buyskade, Amsterdam",
 "Groen van Prinstererstraat, Amsterdam","Kop van Zuid, Rotterdam",
 "Bij de Erasmusbrug, Rotterdam","Boskruising bij Areh (Slovenië)",
 "Besneeuwde straat in Limoilou, Québec (Canada)"
]);

// Modi (ronde C): Nederland / Europa / Wereld + niveau.
// Nederland heeft nog weinig echte 360°-buitenfoto's op Commons,
// dus de NL-modus vult aan met de dichtstbijzijnde plekken over de
// grens (eerst België/Duitsland-kant), gescoord op NL-schaal en
// met de kaart startend op Nederland. Zodra er meer NL-plekken
// gecureerd zijn, schuiven die vanzelf vooraan.
const PANO_MODI={
 nl:{label:"🇳🇱 Nederland",schaalKm:60,hintKm:25,kaart:[[52.15,5.3],7]},
 europa:{label:"🇪🇺 Europa",schaalKm:700,hintKm:250,kaart:[[50.5,10],4]},
 wereld:{label:"🌍 Wereld",schaalKm:2500,hintKm:750,kaart:[[20,0],2]},
};
const PANO_NL_CENTRUM={lat:52.15,lon:5.3};
function panoPool(modus,niveau){
 const niveaus={makkelijk:[1,2],normaal:[1,2,3],moeilijk:[2,3]}[niveau]||[1,2,3];
 let pool=PANO_PLEKKEN.filter(x=>PANO_STRAAT_NAMEN.has(x.name)
  &&niveaus.includes(x.niveau||2));
 if(modus==="nl"){
  const nl=shuffle(pool.filter(x=>x.regio==="nl"));
  const grens=pool.filter(x=>x.regio!=="nl")
   .sort((a,b)=>distKm(a,PANO_NL_CENTRUM)-distKm(b,PANO_NL_CENTRUM));
  // NL-plekken vooraan (geschud), daarna dichtstbijzijnde grensplekken
  // in een geschudde kopgroep zodat het niet elke avond dezelfde is.
  return [...nl,...shuffle(grens.slice(0,14)),...grens.slice(14)];
 }
 if(modus==="europa")return shuffle(pool.filter(x=>x.regio!=="wereld"));
 // Wereld gestratificeerd: echt wereldwijd, niet 88% Europa.
 // Niveau verbreden binnen regio wereld (makkelijk had 0 wereld).
 const wereld=shuffle(pool.filter(x=>x.regio==="wereld"));
 const europa=shuffle(pool.filter(x=>x.regio==="europa"));
 const nl=shuffle(pool.filter(x=>x.regio==="nl"));
 const patroon=[wereld,europa,wereld,nl,europa];
 const uit=[];let i=0;
 while(uit.length<PANO_STRAAT_NAMEN.size){
  const rij=patroon[i%patroon.length];i++;
  if(rij.length)uit.push(rij.shift());
  if(!wereld.length&&!europa.length&&!nl.length)break;
 }
 return uit;
}
function panoStad(x){
 // "Domplein bij de Domtoren, Utrecht" -> "utrecht".
 const delen=String(x?.name||"").split(",");
 return delen[delen.length-1].trim().toLowerCase();
}
// ---------- DN: sterke locatie-cooldown (Frank: vaak dezelfde
// plekken, tussen spellen precies dezelfde, nooit herhalen) ----------
// Oorzaak: alleen de gecureerde fallback-foto werd onthouden;
// de echte Mapillary-plek (beeld/sequence/coördinaten) niet, en
// de sequence-keuze negeerde de vermijdlijst volledig (zelfde
// dominante sequence won telkens). Nu compacte sleutels:
//  m:<beeld-id>  s:<sequence-id>  c:<lat3>,<lon3>  a:<anker>
// plus legacy foto-URL's. Eén lijst, alleen mee in het bestaande
// start-bericht (host) en de bestaande kamer-commit (server):
// geen polling, geen extra berichten.
const PANO_COOLDOWN_KM=1.5; // zelfde straat/buurt = herhaling
function panoCoordSleutel(lat,lon){
 return "c:"+Number(lat).toFixed(3)+","+Number(lon).toFixed(3);
}
function panoSleutels(item){
 const uit=[];
 if(!item)return uit;
 if(item.img)uit.push(String(item.img));
 if(item.mapillaryId)uit.push("m:"+item.mapillaryId);
 if(item.mapillarySequenceId)uit.push("s:"+item.mapillarySequenceId);
 if(Number.isFinite(item.lat)&&Number.isFinite(item.lon))
  uit.push(panoCoordSleutel(item.lat,item.lon));
 if(item.ankerNaam)uit.push("a:"+String(item.ankerNaam).toLowerCase());
 return uit;
}
function panoVermijdParse(vermijd){
 const sleutels=new Set(),punten=[],ankers=new Set();
 const lijst=Array.isArray(vermijd)?vermijd:[];
 lijst.forEach((k,i)=>{
  if(typeof k!=="string"||!k)return;
  sleutels.add(k);
  if(k.startsWith("c:")){
   const [lat,lon]=k.slice(2).split(",").map(Number);
   if(Number.isFinite(lat)&&Number.isFinite(lon))punten.push({lat,lon});
  }
  // Anker (stad) alleen zacht blokkeren: laatste ~3 potjes
  // (40 sleutels), anders raakt de ankerlijst ooit op.
  // Beeld/sequence/coördinaten blijven hard voor de hele lijst.
  if(k.startsWith("a:")&&i>=lijst.length-40)ankers.add(k.slice(2));
 });
 return {sleutels,punten,ankers};
}
function panoTeDichtbij(lat,lon,punten,minKm=PANO_COOLDOWN_KM){
 return (punten||[]).some(p=>distKm({lat,lon},p)<minKm);
}
function panoCtxVoegToe(ctx,item){
 for(const k of panoSleutels(item)){
  ctx.sleutels.add(k);
  if(k.startsWith("a:"))ctx.ankers.add(k.slice(2));
 }
 if(Number.isFinite(item?.lat)&&Number.isFinite(item?.lon))
  ctx.punten.push({lat:item.lat,lon:item.lon});
}
async function fetchPanoDeck(n,modus="wereld",niveau="normaal",vermijd=[]){
 // Alleen expliciet gecureerde straatplekken, nooit twee keer dezelfde.
 // Ronde AY (shuffle-bag-les GeoGuessr/WorldGuessr): plekken
 // uit recente potjes in deze kamer (vermijd) komen pas weer
 // als de verse pool op is, en nooit twee keer dezelfde stad
 // in één potje (Utrecht/Amsterdam hebben meerdere foto's).
 const doel=Math.max(1,n);
 const ctx=panoVermijdParse(vermijd);
 const gezien=ctx.sleutels;
 const pool=panoPool(modus,niveau);
 const straatPlekken=PANO_PLEKKEN.filter(x=>PANO_STRAAT_NAMEN.has(x.name));
 const deck=[],steden=new Set();
 const neem=(lijst,skipGezien,skipStad)=>{
  for(const x of lijst){
   if(deck.length>=doel)return;
   if(deck.includes(x))continue;
   if(skipGezien&&(gezien.has(x.img)
    ||panoTeDichtbij(x.lat,x.lon,ctx.punten)))continue;
   if(skipStad&&steden.has(panoStad(x)))continue;
   deck.push(x);steden.add(panoStad(x));
  }
 };
 neem(pool,true,true);
 neem(pool,false,true); // verse pool op: herhaling mag, stad niet
 neem(shuffle(straatPlekken),false,true); // niveau te smal: verbreed, straat blijft verplicht
 neem(pool,false,false);
  neem(shuffle(straatPlekken),false,false);
 return deck.slice(0,doel);
}
const panoImgKlein=img=>String(img).replace("/1920px-","/1280px-"); // Wikimedia staat alleen standaard thumb-breedtes toe (2048/1024 geven 400)

// ---------- Gratis echte Street View: Mapillary (hoofdroute) ----------
// Beste gratis keuze (Frank, 28-12): Mapillary heeft geen
// betaalmethode nodig, alleen een gratis client-token uit het
// developer-dashboard. De server zoekt per gecureerde buitenplek
// (wegen/pleinen, visueel gecontroleerd) het dichtstbijzijnde
// 360-beeld; spelers kunnen daarna echt door de straat bewegen
// met MapillaryJS. Geen dekking/fout/token ontbreekt -> terugval
// op Panoramax/Wikimedia-360-foto. Google JS API blijft klaar
// als er ooit een sleutel + STREETVIEW_ROUTE=js komt (labels uit).
// Token staat alleen als Worker-secret (MAPILLARY_CLIENT_TOKEN),
// nooit in GitHub of chat. MapillaryJS heeft het client-token in
// de browser nodig; dat is een alleen-lezen client-token, geen
// client-secret. Zet dus nooit het secret in de Worker.
function mapillaryToken(env){
 return env?.MAPILLARY_CLIENT_TOKEN||env?.MAPILLARY_ACCESS_TOKEN||null;
}
function streetviewRoute(env){
 if(env?.GOOGLE_MAPS_API_KEY&&env?.STREETVIEW_ROUTE==="js")return "js";
 if(mapillaryToken(env))return "mapillary";
 if(env?.GOOGLE_MAPS_API_KEY)return "embed";
 return "foto";
}
// DM (Frank): geen centrale pleinen meer en echt kunnen lopen.
// Oude route zocht binnen 80 m van een gecureerd plein: startpunt
// bleef het plein en vaak was er geen sequence-buur, dus geen
// pijlen/lopen. Nu: willekeurig anker (stad + 0,8-3,5 km offset,
// of willekeurige plaats uit de modus-lijst), zoekbox ~900 m,
// alleen pano-sequences met >=10 beelden, >=120 m spreiding en
// buren aan beide kanten van het startbeeld (middelpunt van de
// reeks). Een voertuig/fiets-sequence langs een weg voldoet;
// een losse 360 op een plein niet.
const PANO_ANKERS={
 nl:[["Zwolle",52.516,6.083],["Groningen",53.219,6.567],["Leeuwarden",53.201,5.799],
  ["Assen",52.992,6.565],["Emmen",52.785,6.897],["Deventer",52.255,6.160],
  ["Apeldoorn",52.211,5.969],["Arnhem",51.985,5.898],["Nijmegen",51.842,5.852],
  ["'s-Hertogenbosch",51.697,5.303],["Tilburg",51.555,5.091],["Breda",51.571,4.768],
  ["Middelburg",51.498,3.610],["Alkmaar",52.632,4.753],["Haarlem",52.387,4.646],
  ["Hilversum",52.230,5.166],["Gouda",52.011,4.710],["Delft",52.011,4.357],
  ["Dordrecht",51.813,4.690],["Venlo",51.370,6.172],["Heerlen",50.888,5.979],
  ["Roermond",51.194,5.987],["Lelystad",52.518,5.475],["Sneek",53.033,5.660],
  ["Hoogeveen",52.722,6.476],["Coevorden",52.660,6.741],["Klazienaveen",52.725,6.988],
  ["Enschede",52.221,6.894],["Maastricht",50.851,5.691],["Amersfoort",52.156,5.388],
  ["Almere",52.350,5.264],["Ede",52.041,5.666],["Oss",51.765,5.518],
  ["Helmond",51.481,5.655],["Roosendaal",51.530,4.465],["Vlaardingen",51.912,4.341],
  ["Kampen",52.555,5.911],["Drachten",53.112,6.098],["Heerenveen",52.960,5.925],
  ["Bergen op Zoom",51.495,4.287],["Zaanstad",52.439,4.829],["Hengelo",52.266,6.793]],
 europa:[["Kassel",51.312,9.479],["Hannover",52.375,9.732],["Bremen",53.079,8.801],
  ["Dortmund",51.514,7.468],["Essen",51.456,7.012],["Bonn",50.737,7.098],
  ["Mainz",49.992,8.247],["Freiburg",47.999,7.842],["Augsburg",48.370,10.897],
  ["Regensburg",49.020,12.097],["Linz",48.306,14.286],["Graz",47.071,15.439],
  ["Brno",49.195,16.608],["Ostrava",49.820,18.262],["Poznań",52.406,16.925],
  ["Wrocław",51.108,17.039],["Gdańsk",54.352,18.646],["Lille",50.629,3.057],
  ["Reims",49.258,4.031],["Dijon",47.322,5.041],["Lyon",45.764,4.836],
  ["Nantes",47.218,-1.554],["Bordeaux",44.837,-0.579],["Zaragoza",41.648,-0.889],
  ["Valencia",39.470,-0.376],["Porto",41.158,-8.629],["Coimbra",40.203,-8.410],
  ["Bologna",44.494,11.343],["Verona",45.438,10.992],["Turijn",45.070,7.687],
  ["Gent",51.054,3.717],["Antwerpen",51.219,4.402],["Luik",50.633,5.567],
  ["Luxemburg",49.612,6.130],["Basel",47.560,7.588],
  ["Münster",51.961,7.626],["Bielefeld",52.021,8.535],["Göttingen",51.541,9.915],
  ["Erfurt",50.978,11.032],["Dresden",51.050,13.738],["Leipzig",51.340,12.375],
  ["Nürnberg",49.452,11.077],["Stuttgart",48.776,9.182],["Mannheim",49.488,8.469],
  ["Metz",49.120,6.177],["Nancy",48.693,6.184],["Amiens",49.894,2.296],
  ["Rouen",49.444,1.099],["Charleroi",50.411,4.444],["Brugge",51.209,3.225],
  ["Hasselt",50.931,5.338],["Innsbruck",47.269,11.404],["Salzburg",47.809,13.055],
  ["Katowice",50.265,19.023],["Łódź",51.759,19.456],["Bilbao",43.263,-2.935],
  ["Alicante",38.346,-0.491],["Genua",44.406,8.933]],
 wereld:[["Toronto",43.653,-79.383],["Montréal",45.502,-73.567],["Chicago",41.878,-87.630],
  ["Denver",39.739,-104.990],["Phoenix",33.448,-112.074],["Dallas",32.777,-96.797],
  ["Atlanta",33.749,-84.388],["Nashville",36.163,-86.781],["Columbus",39.961,-82.999],
  ["Kansas City",39.100,-94.579],["Salt Lake City",40.761,-111.891],["Portland",45.515,-122.679],
  ["Sacramento",38.582,-121.494],["Mexico-Stad",19.432,-99.133],["Guadalajara",20.660,-103.350],
  ["São Paulo",-23.551,-46.633],["Buenos Aires",-34.604,-58.382],["Santiago",-33.449,-70.669],
  ["Kaapstad",-33.925,18.424],["Johannesburg",-26.204,28.047],["Tokio",35.677,139.770],
  ["Osaka",34.694,135.502],["Seoul",37.567,126.978],["Taipei",25.033,121.565],
  ["Bangkok",13.756,100.502],["Jakarta",-6.208,106.846],["Sydney",-33.869,151.209],
  ["Melbourne",-37.814,144.963],["Perth",-31.952,115.857],["Auckland",-36.849,174.763],
  ["Istanboel",41.008,28.978],["Ankara",39.933,32.860],
  ["Minneapolis",44.978,-93.265],["St. Louis",38.627,-90.199],["Cleveland",41.499,-81.694],
  ["Pittsburgh",40.441,-79.991],["Charlotte",35.227,-80.843],["San Antonio",29.424,-98.494],
  ["Austin",30.267,-97.743],["Oklahoma City",35.468,-97.516],["Tulsa",36.154,-95.993],
  ["Wichita",37.688,-97.337],["Omaha",41.257,-95.935],["Des Moines",41.587,-93.620],
  ["Curitiba",-25.429,-49.267],["Córdoba",-31.420,-64.189],["Lima",-12.046,-77.043],
  ["Bogotá",4.711,-74.072],["Durban",-29.858,31.022],["Pretoria",-25.748,28.188],
  ["Nagoya",35.181,136.906],["Busan",35.180,129.076],["Kaohsiung",22.620,120.312],
  ["Kuala Lumpur",3.139,101.687],["Hanoi",21.028,105.854],["Brisbane",-27.470,153.026],
  ["Adelaide",-34.929,138.601],["Christchurch",-43.532,172.637],["Izmir",38.419,27.129]]
};
function panoAnker(modus,item,vermijdAnkers){
 const lijst=PANO_ANKERS[modus]||PANO_ANKERS.wereld;
 const vrij=lijst.filter(a=>!vermijdAnkers?.has(a[0].toLowerCase()));
 const delen=String(item?.name||"").split(",");
 const stadNaam=delen[delen.length-1].trim();
 // DN: bijna altijd een willekeurig anker (de gecureerde stad
 // herhaalde zich: Amsterdam/Utrecht/Leipzig), en nooit een
 // anker uit dit deck of de laatste potjes in deze kamer.
 if(Math.random()<0.9||!item||!Number.isFinite(item.lat)
  ||vermijdAnkers?.has(stadNaam.toLowerCase())){
  const bron=vrij.length?vrij:lijst;
  const a=bron[Math.floor(Math.random()*bron.length)];
  return {naam:a[0],lat:a[1],lon:a[2]};
 }
 return {naam:stadNaam||"een stad",lat:item.lat,lon:item.lon};
}
function panoOffset(punt,minM,maxM){
 const hoek=Math.random()*Math.PI*2;
 // Voorkeur buiten het centrum: pow<1 skewt naar maxM.
 const afstand=minM+Math.pow(Math.random(),0.65)*(maxM-minM);
 const dLat=afstand*Math.cos(hoek)/111320;
 const dLon=afstand*Math.sin(hoek)/(111320*Math.max(0.25,Math.cos(punt.lat*Math.PI/180)));
 return {lat:punt.lat+dLat,lon:punt.lon+dLon};
}
const PANO_OFFSET={nl:[1200,6000],europa:[1500,9000],wereld:[2000,12000]};
function panoGewogenKeuze(kandidaten,rand){
 // Gewicht groeit met afstand tot het ankercentrum: centrum
 // mag (op straat), een willekeurige weg erbuiten wint vaker.
 let totaal=0;
 for(const k of kandidaten)totaal+=k.gewicht;
 let r=(rand??Math.random())*totaal;
 for(const k of kandidaten){r-=k.gewicht;if(r<=0)return k}
 return kandidaten[kandidaten.length-1];
}
async function mapillaryWegBeeld(anker,token,ctx,modus){
 const [minM,maxM]=PANO_OFFSET[modus]||PANO_OFFSET.wereld;
 const centrum=panoOffset(anker,minM,maxM);
 const deltaLat=0.0042;
 const deltaLon=Math.min(0.009,deltaLat/Math.max(0.25,Math.cos(centrum.lat*Math.PI/180)));
 const bbox=[centrum.lon-deltaLon,centrum.lat-deltaLat,centrum.lon+deltaLon,centrum.lat+deltaLat]
  .map(n=>n.toFixed(6)).join(",");
 const url="https://graph.mapillary.com/images?fields="+
  encodeURIComponent("id,computed_geometry,geometry,is_pano,sequence_id,creator,captured_at")+
  "&bbox="+encodeURIComponent(bbox)+"&is_pano=true&limit=500";
 let data=null;
 try{
  const ctrl=typeof AbortController!=="undefined"?new AbortController():null;
  const klok=ctrl?setTimeout(()=>ctrl.abort(),6000):null;
  const res=await fetch(url,{headers:{Authorization:"OAuth "+token},
   ...(ctrl?{signal:ctrl.signal}:{})});
  if(klok)clearTimeout(klok);
  if(!res.ok)return null;
  data=await res.json();
 }catch(e){return null}
 const perSequence=new Map();
 for(const b of (data?.data||[])){
  const c=b.computed_geometry?.coordinates||b.geometry?.coordinates;
  if(!b.id||b.is_pano===false||!b.sequence_id||!Array.isArray(c))continue;
  const beeld={id:String(b.id),sequenceId:String(b.sequence_id),
   lon:Number(c[0]),lat:Number(c[1]),t:Number(b.captured_at)||0,
   credit:b.creator?.username?b.creator.username+" via Mapillary":"Mapillary"};
  if(!Number.isFinite(beeld.lat)||!Number.isFinite(beeld.lon))continue;
  if(!perSequence.has(beeld.sequenceId))perSequence.set(beeld.sequenceId,[]);
  perSequence.get(beeld.sequenceId).push(beeld);
 }
 const kandidaten=[];
 for(const reeks of perSequence.values()){
  if(reeks.length<10)continue;
  // DN: hele sequence in cooldown = overslaan, ook als alleen
  // het beeld-id of de buurt recent was (filter hieronder).
  if(ctx?.sleutels.has("s:"+reeks[0].sequenceId))continue;
  reeks.sort((a,b)=>a.t-b.t);
  const lats=reeks.map(b=>b.lat),lons=reeks.map(b=>b.lon);
  const diagonaalM=distKm({lat:Math.min(...lats),lon:Math.min(...lons)},
   {lat:Math.max(...lats),lon:Math.max(...lons)})*1000;
  if(diagonaalM<120)continue;
  // Startpunt willekeurig in het middelste deel van de reeks
  // (niet altijd exact het midden: dat was "precies dezelfde
  // plek"), met loopbare buren aan beide kanten.
  const van=Math.floor(reeks.length*0.25),tot=Math.ceil(reeks.length*0.75);
  const posities=[];
  for(let i=Math.max(1,van);i<Math.min(reeks.length-1,tot);i++)posities.push(i);
  let beeld=null;
  const startI=posities.length?Math.floor(Math.random()*posities.length):0;
  for(let n=0;n<posities.length&&!beeld;n++){
   const i=posities[(startI+n)%posities.length];
   const b=reeks[i];
   if(ctx?.sleutels.has("m:"+b.id))continue;
   if(ctx&&panoTeDichtbij(b.lat,b.lon,ctx.punten))continue;
   if(distKm(b,reeks[i-1])>0.06||distKm(b,reeks[i+1])>0.06)continue;
   beeld=b;break;
  }
  if(!beeld)continue;
  const centrumKm=distKm(beeld,anker);
  kandidaten.push({beeld,
   gewicht:0.25+Math.min(centrumKm,8)
    +Math.min(diagonaalM,2000)/2000*0.5});
 }
 if(!kandidaten.length)return null;
 return panoGewogenKeuze(kandidaten).beeld;
}
async function mapillaryDeck(deck,env,modus="wereld",vermijd=[]){
 const token=mapillaryToken(env);
 const uit=(deck||[]).map(x=>({...x}));
 if(!token||streetviewRoute(env)!=="mapillary")return uit;
 // DN: sequentieel i.p.v. parallel, met één gedeelde cooldown-
 // context. Elke gekozen plek blokkeert meteen beeld, sequence,
 // buurt (1,5 km) en anker voor de volgende rondes: herhaling
 // binnen het deck is daarmee onmogelijk, en met de vermijd-
 // lijst uit kamer + host ook tussen spellen. Zelfde aantal
 // Mapillary-verzoeken als voorheen (filteren gebeurt binnen
 // het antwoord; alleen een volledig geblokkeerde bbox kost
 // een nieuwe poging, begrensd op 6 per ronde).
 const ctx=panoVermijdParse(vermijd);
 for(const item of uit){
  let beeld=null,anker=null;
  for(let poging=0;poging<6&&!beeld;poging++){
   anker=panoAnker(modus,item,ctx.ankers);
   beeld=await mapillaryWegBeeld(anker,token,ctx,modus);
  }
  if(beeld){
   item.mapillaryId=beeld.id;
   item.mapillarySequenceId=beeld.sequenceId;
   item.mapillaryCredit=beeld.credit;
   item.lat=beeld.lat;item.lon=beeld.lon;
   item.ankerNaam=anker.naam;
   item.name="Willekeurige weg bij "+anker.naam;
  }
  // Ook de fallback-foto blokkeert haar buurt voor latere rondes.
  panoCtxVoegToe(ctx,item);
 }
 return uit;
}


// Ronde AZ: hint-ladder (onderzoek GeoGuess/WorldGuessr/
// OpenGuessr). Goedkoop beginnen, duur eindigen, cumulatief
// maximumpercentage i.p.v. meteen halveren:
// wereld halfrond 90% -> werelddeel 80% -> land 50% ->
// cirkel 35%; europa richting 80% -> land 50% -> cirkel
// 35%; nl alleen cirkel 50% (land/richting zegt daar
// niets). Teksthints elke ronde (de puntenkap is de
// prijs, beginner zit nooit vast), cirkel max 2 per spel.
// Alles server-only en privé per aanvrager; land/continent
// staan nooit in het client-object van de locatie.
function panoLand(a){
 const m=String(a?.name||"").match(/\(([^)]+)\)\s*$/);
 if(m)return m[1];
 if(a?.regio==="nl")return "Nederland";
 const stad=[["Londen","Engeland"],["Parijs","Frankrijk"],
  ["Leipzig","Duitsland"],["Mexico-Stad","Mexico"],
  ["Madrid","Spanje"],["Wenen","Oostenrijk"],
  ["Zürich","Zwitserland"],["Bern","Zwitserland"],
  ["Schotland","Schotland"],["Portugal","Portugal"],
  ["Berlijn","Duitsland"],["Stockholm","Zweden"]]; // BA: land-hint ontbrak hier
 for(const [zoek,land] of stad)
  if(String(a?.name||"").includes(zoek))return land;
 return null;
}
function panoWerelddeel(a){
 if(a.lon<-30)return a.lat>12?"Noord-Amerika":"Zuid-Amerika";
 if(a.lon>=-30&&a.lon<60&&a.lat>35)return "Europa";
 if(a.lon>=-20&&a.lon<55&&a.lat<=35)return "Afrika";
 if(a.lon>=110&&a.lat<-10)return "Oceanië";
 return "Azië";
}
function panoHintStappen(modus,a){
 const land=panoLand(a);
 const cirkelNaTekst={stap:"cirkel",label:"zoekcirkel op de kaart",maxPct:35};
 if(modus==="nl")
  return [{stap:"cirkel",label:"zoekcirkel op de kaart",maxPct:50}];
 if(modus==="europa"){
  const richting=a.lat>=54?"Noord-Europa":a.lat<=44?"Zuid-Europa"
   :a.lon<=5?"West-Europa":a.lon>=20?"Oost-Europa":"Midden-Europa";
  const stappen=[{stap:"richting",label:"welk deel van Europa",
   tekst:"💡 Deze plek ligt in "+richting+".",maxPct:80}];
  if(land)stappen.push({stap:"land",label:"het land",
   tekst:"💡 Het land is "+land+".",maxPct:50});
  stappen.push(cirkelNaTekst);
  return stappen;
 }
 const halfrond=Math.abs(a.lat)<5?"rond de evenaar"
  :a.lat>0?"op het noordelijk halfrond":"op het zuidelijk halfrond";
 const stappen=[
  {stap:"halfrond",label:"welk halfrond",
   tekst:"💡 Deze plek ligt "+halfrond+".",maxPct:90},
  {stap:"werelddeel",label:"het werelddeel",
   tekst:"💡 Het werelddeel is "+panoWerelddeel(a)+".",maxPct:80}];
 if(land)stappen.push({stap:"land",label:"het land",
  tekst:"💡 Het land is "+land+".",maxPct:50});
 stappen.push(cirkelNaTekst);
 return stappen;
}

// Server-methoden voor de nieuwe modus. Geheime antwoorden blijven in geheugen, niet in de opslag.
Object.assign(FeesthalRoom.prototype,{
 async panoMessage(p,id,me,fail){
  const g=this.data.game;
  if(!this.pano)this.pano={deck:[],answer:null,guesses:{}};
  if(p.type==="startGame"&&p.gameId==="pano"){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   // Alleen oefenen mag ook (GeoGuessr kan solo); met meer spelers is het een wedstrijd.
   if(this.connectedIds().length<1){fail("Er is nog niemand verbonden.");return true}
   const rcKeuze=this.data.rc||{};
   const modus=PANO_MODI[rcKeuze.panoModus]?rcKeuze.panoModus:"wereld";
   // Ronde BE: host-telefoon stuurt lokaal bewaarde foto-
   // sleutels mee (cooldown over kamers heen). Alleen
   // strings, begrensd; verse pool eerst, herhaling mag
   // pas als de pool op is (fetchPanoDeck regelt dat).
   // DN: compacte sleutels (m:/s:/c:/a:) + legacy foto-URL's;
   // tot 240 stuks (~80 plekken) in dit ene start-bericht.
   const hostVermijd=(Array.isArray(p.geoVermijd)?p.geoVermijd:[])
    .filter(x=>typeof x==="string"&&x.length<=300).slice(0,240);
   const vermijd=[...new Set([...(this.data.geoGezien||[]),...hostVermijd])];
   const deck=await mapillaryDeck(await fetchPanoDeck(this.roundsFor("pano"),modus,rcKeuze.panoNiveau,vermijd),this.env,modus,vermijd);
   if(deck.length<this.roundsFor("pano")){fail("Er konden geen geschikte 360°-foto's worden geladen. Probeer het zo nog eens.");return true}
   // Herhalingsgeheugen per kamer: beeld/sequence/coördinaat-
   // /anker-sleutels van de échte plekken, max 400 (~100
   // rondes). Lift mee op de bestaande commit, geen extra
   // dataverkeer. Volgorde = oud->nieuw (anker-blokkade leest
   // alleen de staart, zie panoVermijdParse).
   this.data.geoGezien=[...vermijd,
    ...deck.flatMap(x=>panoSleutels(x))].slice(-400);
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.pano={deck,answer:null,guesses:{},modus,beweging:rcKeuze.panoBeweging==="vast"?"vast":"bewegen",hints:{},hintRonde:{}};
   this.panoSetRound(0);
   return true;
  }
  if(p.type==="panoGuess"){
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const lat=Number(p.lat),lon=Number(p.lng);
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return true;
   this.pano.guesses[id]={lat,lon};
   g.guesses[id]=true;
   // Ronde AW (GeoGuessr-duel-les): eerste pin kapt de klok
   // op nog 20s, zodat de tafel niet wacht tot endsAt als
   // bijna iedereen vaststaat. Eén keer per ronde, geen
   // extra berichten: lift mee op deze commit/broadcast.
   if(!g.pinTimer&&g.klokGestart&&g.endsAt>Date.now()+20000
    &&Object.keys(g.guesses).length<g.participants.length){
    g.pinTimer=true;g.endsAt=Date.now()+20000;
    this.meerSay?.("📍 Eerste pin staat vast — nog 20 seconden voor de rest!");
   }
   await this.autoReveal();
   return true;
  }
  if(p.type==="panoHint"){
   // Ronde AZ hint-ladder: volgende stap kopen. Tekststappen
   // mogen elke ronde, de cirkel max 2 per spel. Server kiest
   // een verschoven cirkelmiddelpunt zodat het antwoord niet
   // exact lekt. Puntenkap is cumulatief (maxPct).
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const a=this.pano.answer;if(!a)return true;
   this.pano.hints=this.pano.hints||{};this.pano.hintRonde=this.pano.hintRonde||{};
   this.pano.hintLadder=this.pano.hintLadder||{};
   let ladder=this.pano.hintLadder[id];
   if(!ladder||ladder.round!==g.round)
    ladder=this.pano.hintLadder[id]={round:g.round,stap:0,maxPct:100,teksten:[]};
   const stappen=panoHintStappen(g.modus,a);
   const volgende=stappen[ladder.stap];
   if(!volgende)return true;
   if(volgende.stap==="cirkel"){
    if(this.pano.hintRonde[id]===g.round)return true;
    if((this.pano.hints[id]||0)>=2){fail("Je cirkelhints zijn op (2 per spel).");return true}
    const radiusKm=(PANO_MODI[g.modus]||PANO_MODI.wereld).hintKm;
    const hoek=Math.random()*Math.PI*2,afstand=radiusKm*(0.25+Math.random()*0.45);
    const dLat=afstand*Math.cos(hoek)/111;
    const dLon=afstand*Math.sin(hoek)/(111*Math.max(0.25,Math.cos(a.lat*Math.PI/180)));
    this.pano.hints[id]=(this.pano.hints[id]||0)+1;
    this.pano.hintRonde[id]=g.round;
    this.pano.hintCirkel=this.pano.hintCirkel||{};
    this.pano.hintCirkel[id]={lat:a.lat+dLat,lon:a.lon+dLon,radiusKm,round:g.round};
   }else{
    ladder.teksten.push(volgende.tekst);
   }
   ladder.stap+=1;ladder.maxPct=Math.min(ladder.maxPct,volgende.maxPct); // kap daalt alleen (landfase 85% + hint 90% mag nooit omhoog)
   return true;
  }
  if(p.type==="panoGeladen"){
   // Klok start als alle verbonden deelnemers beeld hebben
   // (of de laadbuffer op is): trage telefoon/beginner verliest
   // geen speeltijd aan laden of uitleg lezen.
   if(g?.id==="pano"&&g.phase==="playing"&&!g.revealed&&!g.klokGestart&&g.participants.includes(id)){
    g.geladen=g.geladen||{};g.geladen[id]=true;
    const nu=Date.now();
    const live=g.participants.filter(x=>this.data.players[x]?.connected);
    if(nu>=g.laadTot||live.every(x=>g.geladen[x])){
     g.klokGestart=true;
     // Plus-tijd van de host blijft staan.
     g.endsAt=Math.max(g.endsAt||0,nu+this.timer("pano")*1000);
     if(nu<g.laadTot&&live.every(x=>g.geladen[x]))
      g.endsAt=Math.max(nu+this.timer("pano")*1000,
       (g.endsAt||0)-Math.max(0,g.laadTot-nu));
    }
   }
   return true;
  }
  if(!me.host)return false;
  if(p.type==="panoFotoKapot"){
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed)return true;
   if(Object.keys(g.guesses||{}).length){fail("Er staat al een pin vast, deze foto kan niet meer worden overgeslagen.");return true}
   const gebruikt=new Set(this.pano.deck.map(x=>x.img));
   const vermijd=[...new Set([...(this.data.geoGezien||[]),
    ...this.pano.deck.flatMap(x=>panoSleutels(x))])];
   const ctx=panoVermijdParse(vermijd);
   const kandidaat=panoPool(this.pano.modus||"wereld",this.data.rc?.panoNiveau)
    .find(x=>!gebruikt.has(x.img)&&!ctx.sleutels.has(x.img)
     &&!panoTeDichtbij(x.lat,x.lon,ctx.punten))
    ||panoPool(this.pano.modus||"wereld",this.data.rc?.panoNiveau)
    .find(x=>!gebruikt.has(x.img));
   if(!kandidaat){fail("Geen vervangende foto gevonden.");return true}
   const [vervanger]=await mapillaryDeck([kandidaat],this.env,this.pano?.modus||"wereld",vermijd);
   this.data.geoGezien=[...vermijd,...panoSleutels(vervanger)].slice(-400);
   this.pano.deck[g.round]=vervanger;
   // Nieuwe foto = nieuwe ronde-inhoud: hints, landfase en
   // puntenkap van de kapotte foto gelden niet meer.
   this.pano.hintLadder={};this.pano.landFase={};
   this.pano.hintCirkel={};
   if(this.pano.hintRonde)for(const k of Object.keys(this.pano.hintRonde))
    if(this.pano.hintRonde[k]===g.round)delete this.pano.hintRonde[k];
   this.meerSay?.("📷 Kapotte foto overgeslagen, nieuwe locatie geladen.");
   this.panoSetRound(g.round);
   return true;
  }
  if(p.type==="panoReveal"){
   if(g?.id==="pano"&&g.phase==="playing"&&!g.revealed)await this.revealCurrent();
   return true;
  }
  if(p.type==="nextPano"){
   if(g?.id==="pano"&&g.revealed){
    if(this.goalDone()||g.round+1>=this.roundsFor("pano"))this.makePodium();
    else this.panoSetRound(g.round+1);
   }
   return true;
  }
  return false;
 },
 panoSetRound(n){
  const item=this.pano.deck[n];
  this.pano.answer=item;this.pano.guesses={};
  const startedAt=Date.now();
  this.data.game={id:"pano",phase:"playing",round:n,total:this.roundsFor("pano"),modus:this.pano.modus||"wereld",beweging:this.pano.beweging||"bewegen",
   current:{img:panoImgKlein(item.img),imgHoog:item.img,niveau:item.niveau||2,
    // Mapillary-hoofdroute: alleen het beeld-id naar spelers,
    // geen coördinaten/adreslabels die de plek verraden.
    mapillaryId:streetviewRoute(this.env)==="mapillary"?(item.mapillaryId||null):null,
    // Google-routes alleen als ze echt gekozen zijn (JS expliciet,
    // embed als er geen Mapillary-token is); anders foto-fallback.
    streetviewUrl:["js","embed"].includes(streetviewRoute(this.env))?
     "https://www.google.com/maps/embed/v1/streetview?key="+
     encodeURIComponent(this.env.GOOGLE_MAPS_API_KEY)+
     "&location="+item.lat+","+item.lon+"&heading=0&pitch=0&fov=90":null},guesses:{},results:{},revealed:false,participants:this.connectedIds(),startedAt,klokGestart:false,laadTot:startedAt+15000,endsAt:startedAt+15000+this.timer("pano")*1000/*laadbuffer: klok start pas als foto er is (panoGeladen), max 15s wachten*/};
 },
 revealPano(){
  const g=this.data.game,a=this.pano?.answer;
  g.revealed=true;g.results={};
  // Volgende locatie alvast laten preloaden tijdens de onthulling
  // (alleen de foto, geen coördinaten).
  const volgende=this.pano.deck[g.round+1];
  if(volgende)g.volgendeImg=panoImgKlein(volgende.img);
  if(!a)return;
  g.answer={lat:a.lat,lon:a.lon,name:a.name,mapillarySequenceId:a.mapillarySequenceId||null,credit:a.mapillaryId?(a.mapillaryCredit||"Mapillary"):a.credit,creditUrl:a.mapillaryId?("https://www.mapillary.com/app/?pKey="+encodeURIComponent(a.mapillaryId)):a.creditUrl,license:a.mapillaryId?"CC BY-SA 4.0":a.license};
  const personal={};
  for(const pid of g.participants){
   const gs=this.pano.guesses[pid],km=gs?distKm(gs,a):null;
   const schaal=(PANO_MODI[g.modus]||PANO_MODI.wereld).schaalKm;
   let geoPts=gs?(km<=0.025?5000:Math.round(5000*Math.exp(-km/schaal))):0;
   const oordeelGeo=geoPts;
   const ladder=this.pano.hintLadder?.[pid];
   const hintMaxPct=ladder&&ladder.round===g.round?ladder.maxPct:100;
   const hintGebruikt=hintMaxPct<100;
   if(hintGebruikt)geoPts=Math.floor(geoPts*hintMaxPct/100);
   const pts=Math.round(geoPts/5);
   personal[pid]=pts;
   g.results[pid]={km:km==null?null:Math.round(km*10)/10,lat:gs?gs.lat:null,lon:gs?gs.lon:null,points:pts,geoPoints:geoPts,hint:hintGebruikt,
    hintMaxPct,oordeel:km==null?"Geen pin":km<=0.025?"🎯 Voltreffer!":oordeelGeo>=4500?"🔥 Bijna exact":oordeelGeo>=3500?"👏 Sterk":oordeelGeo>=2000?"🙂 Goede regio":oordeelGeo>=800?"🌍 Ver weg":"🧭 Andere kant van de wereld"};
  }
  this.award(g,personal,this.data.settings.games.pano);
 }
});

// Hintcirkel is privé: alleen de aanvrager ziet hem, tv/publiek niet.
const panoBaseState=FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage=function(viewerId){
 const m=panoBaseState.call(this,viewerId);
 const g=m?.game;
 if(g?.id==="pano"){
  const doetMee=Array.isArray(g.participants)&&g.participants.includes(viewerId);
  g.hintsOver=doetMee?Math.max(0,2-(this.pano?.hints?.[viewerId]||0)):0;
  const cirkel=this.pano?.hintCirkel?.[viewerId];
  g.mijnHint=doetMee&&cirkel&&cirkel.round===g.round&&!g.revealed?cirkel:null;
  const ladder=this.pano?.hintLadder?.[viewerId];
  const mijnLadder=doetMee&&ladder&&ladder.round===g.round?ladder:null;
  g.hintGebruikt=!!mijnLadder&&mijnLadder.maxPct<100;
  g.hintMaxPct=mijnLadder?mijnLadder.maxPct:100;
  g.mijnHintTeksten=mijnLadder&&!g.revealed?[...mijnLadder.teksten]:[];
  // Alleen de volgende stap tonen (label + puntenkap), nooit
  // de inhoud van toekomstige hints.
  g.hintVolgende=null;
  if(doetMee&&!g.revealed&&!g.guesses?.[viewerId]&&this.pano?.answer){
   const stappen=panoHintStappen(g.modus,this.pano.answer);
   const volgende=stappen[mijnLadder?mijnLadder.stap:0];
   if(volgende&&!(volgende.stap==="cirkel"&&g.hintsOver<=0))
    g.hintVolgende={label:volgende.label,maxPct:volgende.maxPct,
     cirkel:volgende.stap==="cirkel"};
  }
 }
 return m;
};

// ---------- Browserkant: draait in de pagina via /pano.js ----------
function panoClient(){
 // Eén melding per ronde; server commit alleen bij klokstart.
 const meldingen=new Set();window.__fhPanoMeldingen=meldingen;
 function meldGeladen(){
  const sleutel=P?P.key:"?";
  if(meldingen.has(sleutel))return;
  meldingen.add(sleutel);
  try{send("panoGeladen")}catch(e){meldingen.delete(sleutel)}
 }
 // DN: host-cooldown versterkt. Eigen sleutel V2 (ronde BE
 // kapt V1 op 30 af bij elke markering) met compacte sleutels
 // van de échte plek: m:<beeld> tijdens de ronde, s:<sequence>
 // + c:<lat3>,<lon3> na de onthulling, plus de foto-URL.
 // Max 240 sleutels (~80 plekken), verval 180 dagen. Alleen
 // mee in het bestaande start-bericht; geen polling (markeren
 // gebeurt in renderGame, schrijven alleen bij nieuwe sleutel).
 const DN_SLEUTEL="fhGeoGezienV2",DN_MAX=240,DN_VERVAL=180*24*3600*1000;
 const dnGemarkeerd=new Set();
 const dnLees=()=>{
  try{
   let rauw=JSON.parse(localStorage.getItem(DN_SLEUTEL)||"null");
   if(!Array.isArray(rauw)){
    // Eenmalige migratie van de oude BE-lijst (foto-URL's).
    rauw=JSON.parse(localStorage.getItem("fhGeoGezienV1")||"[]");
    if(!Array.isArray(rauw))rauw=[];
   }
   const nu=Date.now();
   return rauw.filter(x=>x&&typeof x.k==="string"&&x.k.length<=300
    &&Number.isFinite(x.t)&&nu-x.t<DN_VERVAL).slice(-DN_MAX);
  }catch(e){return[]}
 };
 const dnMarkeer=sleutels=>{
  const nieuw=(sleutels||[]).filter(k=>k&&!dnGemarkeerd.has(k));
  if(!nieuw.length)return;
  nieuw.forEach(k=>dnGemarkeerd.add(k));
  try{
   const lijst=dnLees().filter(x=>!nieuw.includes(x.k));
   const nu=Date.now();
   nieuw.forEach(k=>lijst.push({k,t:nu}));
   localStorage.setItem(DN_SLEUTEL,
    JSON.stringify(lijst.slice(-DN_MAX)));
  }catch(e){}
 };
 // Start-bericht krijgt de volledige lijst mee. Deze wrapper
 // zit binnen die van ronde BE (PANO_JS laadt eerst), dus hij
 // vervangt BE's korte lijst door de lange, samengevoegd.
 try{
  if(typeof send==="function"&&!window.__fhDnSend){
   const origineel=send;
   window.__fhDnSend=true;
   window.send=function(type,data){
    try{
     if(type==="startGame"&&data&&data.gameId==="pano"){
      const vermijd=[...new Set([...(data.geoVermijd||[]),
       ...dnLees().map(x=>x.k)])].slice(-DN_MAX);
      if(vermijd.length)data={...data,geoVermijd:vermijd};
     }
    }catch(e){}
    return origineel(type,data);
   };
  }
 }catch(e){}
 // CDN-fallbacks (Frank, 28-12: zwart beeld op Opera). Eén CDN die
 // 403 geeft mag nooit meer panorama én kaart tegelijk slopen:
 // elke bibliotheek probeert meerdere bronnen en kaart/panorama
 // laden onafhankelijk van elkaar.
 const LIBS={
  leafletCss:["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
   "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
   "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"],
  leafletJs:["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
   "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
   "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"],
  pannellumCss:["https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/pannellum.css",
   "https://unpkg.com/pannellum@2.5.6/build/pannellum.css",
   "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"],
  pannellumJs:["https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/pannellum.js",
   "https://unpkg.com/pannellum@2.5.6/build/pannellum.js",
   "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"],
  mapillaryCss:["https://unpkg.com/mapillary-js@4.1.1/dist/mapillary.css",
   "https://cdn.jsdelivr.net/npm/mapillary-js@4.1.1/dist/mapillary.css"],
  mapillaryJs:["https://unpkg.com/mapillary-js@4.1.1/dist/mapillary.js",
   "https://cdn.jsdelivr.net/npm/mapillary-js@4.1.1/dist/mapillary.js"]
 };

 // Om-en-om groot (Frank, 28-12): wat je bedient wordt groot, de
 // andere wordt een thumbnail rechtsonder. Tik op de thumbnail of
 // op de wisselknop om te wisselen. Zoals GeoGuessr op mobiel.
 if(!document.getElementById("panoStijl")){
  const pst=document.createElement("style");pst.id="panoStijl";
  pst.textContent=`
  html body[data-ingame] #gameContent>#panoStage{flex:1 1 0!important;min-height:0!important;position:relative;margin-top:4px}
  .pano-vak{position:absolute;top:0;left:0;width:100%;height:100%;border-radius:16px;overflow:hidden;background:#0c0e15;
   transition:top .38s ease,left .38s ease,width .38s ease,height .38s ease,box-shadow .38s ease}
  .pano-vak{border:1px solid #ffffff24;box-shadow:0 12px 30px #0005}
  .pano-bediening button{backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid #ffffff55;box-shadow:0 5px 16px #0005;transition:transform .16s ease,background .16s ease}
  .pano-bediening button:hover{transform:translateY(-2px);background:#ffffff30}
  .pano-bediening button:focus-visible{outline:3px solid #ffd166;outline-offset:3px}
  @media(prefers-reduced-motion:reduce){.pano-vak,.pano-bediening button{transition:none!important}}
  #panoView,#panoMap{width:100%!important;height:100%!important;flex:none!important;min-height:0!important}
  #panoView .mapillary-js{width:100%;height:100%}
  #panoView .mapillary-attribution{font-size:10px;opacity:.85}
  #panoStage[data-modus="pano"] #panoViewWrap{z-index:1}
  #panoStage[data-modus="kaart"] #panoMapWrap{z-index:1}
  #panoStage[data-modus="pano"] #panoMapWrap,#panoStage[data-modus="kaart"] #panoViewWrap{
   top:calc(100% - 132px);left:calc(100% - 46% - 8px);width:46%;height:124px;z-index:6;cursor:pointer;
   border:2px solid #ffffffaa;box-shadow:0 10px 28px #000a}
  .pano-bediening{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:7}
  .pano-bediening button{width:44px;height:44px;min-height:44px;padding:0;font-size:19px;border-radius:12px;
   background:#10121bcc;color:#fff;border:1px solid #ffffff55;box-shadow:none}
  .pano-wissel{position:absolute;left:8px;bottom:8px;z-index:7;min-height:44px;padding:8px 13px;border-radius:999px;
   background:#10121bd9;color:#fff;border:1px solid #ffffff66;font-weight:800;box-shadow:none}
  #panoStage[data-modus="kaart"] .pano-bediening{display:none}
  #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-zoom{display:none}
  #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-attribution{font-size:8px;padding:0 3px}
  #panoStage .leaflet-bar a{width:36px;height:36px;line-height:36px}
  .pano-hint{flex:none;margin:6px 0 0;font-size:12px}
  #panoClock{position:absolute;left:8px;top:8px;z-index:7;display:block;
   font-weight:900;font-size:15px;margin:0;padding:6px 11px;border-radius:999px;
   background:#10121bd9;color:#fff;border:1px solid #ffffff55;pointer-events:none}
  #panoStatus{position:absolute;left:8px;bottom:8px;z-index:7;max-width:62%;
   margin:0;padding:6px 10px;border-radius:12px;background:#10121bd9;color:#fff;
   font-size:12.5px;line-height:1.3;pointer-events:none}
  #panoStatus:empty{display:none}
  #panoLaad{position:absolute;inset:0;z-index:8;display:grid;place-items:center;
   background:linear-gradient(160deg,#123,#0c0e15);color:#fff;text-align:center;padding:18px}
  #panoLaad .pano-spin{font-size:44px;animation:panoDraai 1.4s linear infinite}
  @keyframes panoDraai{to{transform:rotate(360deg)}}
  #panoLaad p{margin:8px 0;font-weight:750}
  #panoLaad button{min-height:48px;padding:10px 18px}
  #panoPlat{position:absolute;inset:0;background-repeat:repeat-x;background-size:auto 100%;
   background-position:50% 50%;cursor:grab;touch-action:none}
  #panoKaartLaad{position:absolute;inset:0;z-index:8;display:grid;place-items:center;
   background:#16202e;color:#fff;text-align:center;padding:14px;font-weight:750}
  @media (prefers-reduced-motion:reduce){.pano-vak{transition:none}}
  `;
  document.head.appendChild(pst);
 }
 let panoResizeKlok=null;
 const panoResize=()=>{clearTimeout(panoResizeKlok);panoResizeKlok=setTimeout(()=>{
  try{P&&P.map&&P.map.invalidateSize()}catch(e){}
  try{P&&P.viewer&&P.viewer.resize()}catch(e){}
  try{P&&P.mly&&P.mly.resize()}catch(e){}
  // Onthulling: na een echte maatwijziging (Safari-/Opera-balk,
  // draaien) opnieuw fitten op de nieuwe stage-maat, tenzij de
  // speler de kaart zelf al heeft bewogen/gezoomd.
  try{if(P&&P.g?.revealed&&P.revealDrawn&&!P.revealUserMoved
   &&P.modus==="kaart")fitReveal()}catch(e){}},180)};
 window.addEventListener?.("resize",panoResize);
 window.visualViewport?.addEventListener("resize",panoResize);
 function zetModus(m){
  if(!P||P.modus===m)return;
  P.modus=m;
  const stage=$("panoStage");if(stage)stage.dataset.modus=m;
  [60,200,420].forEach(ms=>setTimeout(()=>{if(!P)return;
   try{P.map&&P.map.invalidateSize()}catch(e){}
   try{P.viewer&&P.viewer.resize()}catch(e){}
   try{P.mly&&P.mly.resize()}catch(e){}},ms));
 }
 const loads={};
 const loadLib=(kind,src)=>loads[src]||(loads[src]=new Promise((res,rej)=>{
  const el=document.createElement(kind==="css"?"link":"script");
  if(kind==="css"){el.rel="stylesheet";el.href=src}else el.src=src;
  const klok=setTimeout(()=>{delete loads[src];rej(new Error("Timeout: "+src))},9000);
  el.onload=()=>{clearTimeout(klok);res()};
  el.onerror=()=>{clearTimeout(klok);delete loads[src];rej(new Error("Kon niet laden: "+src))};
  document.head.appendChild(el);
 }));
 async function loadMetFallback(kind,bronnen){
  let laatste=null;
  for(const src of bronnen){
   try{await loadLib(kind,src);return src}catch(e){laatste=e}
  }
  throw laatste||new Error("Laden mislukt");
 }
 // Afbeelding vooraf laden met breedte-fallbacks (1280 -> 800 -> 1920).
 function laadAfbeelding(urls){
  // Elke URL krijgt een tweede kans met cache-bust.
  urls=urls.flatMap(u=>[u,u+(u.includes("?")?"&":"?")+"r=2"]);
  return new Promise((res,rej)=>{
   let i=0;
   const probeer=()=>{
    if(i>=urls.length)return rej(new Error("Foto kon niet laden"));
    const im=new Image();im.crossOrigin="anonymous";
    let beslist=false;
    const volgende=()=>{if(beslist)return;beslist=true;clearTimeout(klok);
     im.onload=im.onerror=null;i++;probeer()};
    const klok=setTimeout(()=>{try{im.src=""}catch(e){}volgende()},8000);
    im.onload=()=>{if(beslist)return;beslist=true;clearTimeout(klok);res(urls[i])};
    im.onerror=volgende;
    im.src=urls[i];
   };
   probeer();
  });
 }
 const breedtes=url=>[url,
  String(url).replace("/1280px-","/800px-").replace("/1920px-","/800px-"),
  String(url).replace("/1280px-","/1920px-")].filter((v,i,a)=>a.indexOf(v)===i);
 let P=null;

 // Knop in de spellenlijst en optie in het admin-paneel
 const tile=document.createElement("div");
 tile.className="game-tile";tile.dataset.game="pano";
 tile.innerHTML=`<div class="game-art">🌐</div><div><h3>🌍 Waar ben ik?</h3><p>Geo-raadspel: loop door de straat of kijk rond in 360° en zet je pin op de wereldkaart. Hoe dichterbij, hoe meer punten (max 5000).</p><span class="eyebrow">5 rondes · 360° + wereldkaart</span></div><button id="startPano" class="hidden">Start</button>`;
 $("gameNotice").before(tile);
 $("startPano").onclick=()=>send("startGame",{gameId:"pano"});
 $("adminGame").add(new Option("🌍 Waar ben ik? (Geo-raadspel)","pano"));

 // Bestaande render-functies uitbreiden (de HTML roept ze op naam aan)
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  if(!d.game)panoStop();
  const me=(d.players||[]).find(p=>p.id===playerId);
  $("startPano")?.classList.toggle("hidden",!(me&&me.host));
 };
 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&g.id==="pano"){
   // DN: echte plek lokaal onthouden (zie dnMarkeer hierboven).
   const sleutels=[];
   if(g.current?.mapillaryId)sleutels.push("m:"+g.current.mapillaryId);
   if(g.current?.imgHoog)sleutels.push(g.current.imgHoog);
   if(g.revealed&&g.answer){
    if(g.answer.mapillarySequenceId)
     sleutels.push("s:"+g.answer.mapillarySequenceId);
    if(Number.isFinite(g.answer.lat)&&Number.isFinite(g.answer.lon))
     sleutels.push("c:"+g.answer.lat.toFixed(3)+","+g.answer.lon.toFixed(3));
   }
   dnMarkeer(sleutels);
   showPano(g);
  }
  else{panoStop();baseGame(g)}
 };

 function panoStop(){
  if(!P)return;
  clearInterval(P.clock);
  try{P.viewer&&P.viewer.destroy()}catch(e){}
  try{P.mly&&P.mly.remove()}catch(e){}
  try{P.map&&P.map.remove()}catch(e){}
  P=null;
 }

 function showPano(g){
  const me=state?.players?.find(p=>p.id===playerId);
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter")?.classList.remove("hidden");if($("codeFooter"))$("codeFooter").textContent=room;
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id).classList.add("hidden"));
  document.querySelector(".tabs").classList.add("hidden");
  const key=g.startedAt+":"+g.round;
  if(!P||P.key!==key||!$("panoStage")){
   panoStop();
   P={key,g,viewer:null,map:null,marker:null,pin:null,layers:[],clock:null,revealDrawn:false,modus:"pano",kaartTikOnderdruk:0};
   $("gameContent").innerHTML=`
    <div class="es-spelkop"><div class="eyebrow">${{nl:"🇳🇱 Nederland",europa:"🇪🇺 Europa",wereld:"🌍 Wereld"}[g.modus]||"🌍 Waar ben ik?"} · Ronde ${g.round+1} / ${g.total||5}</div>
    <div class="live-score">Score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div></div>
    <div id="panoStage" data-modus="pano">
     <div id="panoViewWrap" class="pano-vak">
      <div id="panoView"></div>
      <div id="panoLaad"><div><div class="pano-spin">🌍</div>
       <p id="panoLaadTekst">360°-foto laden…</p>
       <button type="button" id="panoRetry" class="hidden">Opnieuw proberen</button></div></div>
      <div class="pano-bediening">
       <button type="button" id="panoZoomIn" aria-label="Inzoomen">+</button>
       <button type="button" id="panoZoomUit" aria-label="Uitzoomen">−</button>
       <button type="button" id="panoNoord" aria-label="Naar het noorden" title="Naar het noorden">🧭</button>
       <button type="button" id="panoStart" class="hidden" aria-label="Terug naar startpunt" title="Terug naar startpunt">🏁</button>
      </div>
     </div>
     <div id="panoMapWrap" class="pano-vak">
      <div id="panoMap"></div>
      <div id="panoKaartLaad">🗺️ Kaart laden…</div>
     </div>
     <p id="panoClock" class="pano-klok"></p>
     <div id="panoStatus" class="hint"></div>
    </div>
    <div id="panoActions" class="actions" style="margin-top:6px"></div>
    <div id="panoResults" class="players"></div>
    <div id="panoCredit" class="note"></div>`;
   const k=key;
   const klokTik=()=>{
    const el=$("panoClock");if(!el||!P||P.g.revealed)return;
    const cur=P.g;
    const rest=Math.ceil((cur.endsAt-(window.__fhServerNu?window.__fhServerNu():Date.now()))/1000);
    // Ronde AW: geplaatste pin telt altijd. Op T-2s automatisch
    // bevestigen, zodat een goede pin nooit 0 scoort omdat je
    // vergat op Bevestig te tikken.
    if(cur.klokGestart&&rest<=2&&rest>=-5&&P.pin
     &&!cur.guesses?.[playerId]&&!P.autoPin){
     P.autoPin=true;
     send("panoGuess",{lat:P.pin.lat,lng:P.pin.lng});
    }
    el.textContent=(!cur.klokGestart&&Date.now()<(cur.laadTot||0)?"⏳ Beeld laden…":(cur.pinTimer?"📍 ":"⏱️ ")+Math.max(0,rest)+"s");
   };
   klokTik();P.clock=setInterval(klokTik,500);
   initRound(k);
  }
  P.g=g;
  paint(g,me);
 }

 function laadTekst(t){const el=$("panoLaadTekst");if(el)el.textContent=t}
 function laadKlaar(){const el=$("panoLaad");if(el)el.style.display="none"}
 function laadFout(t){
  laadTekst(t);
  const b=$("panoRetry");
  if(b){b.classList.remove("hidden");b.onclick=()=>{if(!P)return;b.classList.add("hidden");initViewer(P.key,true)}}
  // Host kan een echt kapotte foto overslaan (server vervangt hem).
  const me=state?.players?.find(p=>p.id===playerId);
  let kapot=$("panoKapot");
  if(me?.host&&!kapot){
   kapot=document.createElement("button");kapot.type="button";kapot.id="panoKapot";
   kapot.textContent="📷 Foto kapot? Sla over";
   kapot.style.cssText="display:block;margin:10px auto 0;min-height:48px";
   kapot.onclick=()=>send("panoFotoKapot");
   b?.parentElement?.appendChild(kapot);
  }
 }
 // Kaart en panorama laden ONAFHANKELIJK: valt één CDN of de foto
 // uit, dan werkt de andere helft nog en zie je een nette melding
 // met herstelknop in plaats van een zwart vlak.
 function initRound(k){
  const zoom=stap=>{
   if(P.mly){P.mly.getZoom().then(z=>P.mly.setZoom(Math.max(0,Math.min(3,z+(stap<0?0.5:-0.5))))).catch(()=>{});return}
   if(P.sv){try{P.sv.setZoom(Math.max(0,Math.min(4,(P.sv.getZoom()||1)+(stap<0?0.5:-0.5))))}catch(e){}return}
   if(P.plat){P.platZoom=Math.max(1,Math.min(2.6,(P.platZoom||1)*(stap<0?1.25:0.8)));platPasToe();return}
   try{const v=P.viewer;v.setHfov(Math.max(35,Math.min(120,v.getHfov()+stap)))}catch(e){}
  };
  $("panoZoomIn")?.addEventListener("click",e=>{e.stopPropagation();zoom(-18)});
  $("panoZoomUit")?.addEventListener("click",e=>{e.stopPropagation();zoom(18)});
  $("panoNoord")?.addEventListener("click",e=>{e.stopPropagation();
   if(P.mly){try{P.mly.setCenter([0.5,0.5]);P.mly.setZoom(0)}catch(err){}return}
   if(P.sv){try{P.sv.setPov({heading:0,pitch:0})}catch(e){}return}
   if(P.plat){P.platX=50;P.platY=50;platPasToe();return}
   try{P.viewer.setYaw(0);P.viewer.setPitch(0)}catch(err){}});
  $("panoViewWrap")?.addEventListener("pointerdown",()=>{if(P.modus!=="pano")zetModus("pano")});
  $("panoMapWrap")?.addEventListener("pointerdown",()=>{
   if(P.modus!=="kaart"){P.kaartTikOnderdruk=Date.now();zetModus("kaart")}
  },true);
  initKaart(k);
  initViewer(k);
 }
 async function initKaart(k){
  try{
   await Promise.all([loadMetFallback("css",LIBS.leafletCss),
    loadMetFallback("js",LIBS.leafletJs)]);
  }catch(e){
   const el=$("panoKaartLaad");
   if(el)el.innerHTML="🗺️ Kaart kon niet laden.<br><button type=\"button\" id=\"panoKaartRetry\" style=\"min-height:48px;margin-top:10px\">Opnieuw proberen</button>";
   $("panoKaartRetry")?.addEventListener("click",()=>initKaart(k));
   return;
  }

  // iOS/Safari kan de pagina uit de back-forward cache hervatten met een
  // verouderde Mapillary input-handler. Bouw de viewer opnieuw op bij terugkeer.
  window.addEventListener("pageshow",e=>{
   if(!e.persisted||!P||!$("panoStage"))return;
   const k=P.key;
   try{P.mly?.remove()}catch(err){}P.mly=null;
   try{P.viewer?.destroy()}catch(err){}P.viewer=null;
   P.fotoVooruit=null;
   initViewer(k,true);
   try{P.map?.invalidateSize()}catch(err){}
  });
  if(!P||P.key!==k||P.map)return;
  if(typeof L==="undefined"||!L.map){
   const el=$("panoKaartLaad");
   if(el)el.innerHTML="🗺️ Kaart kon niet laden.<br><button type=\"button\" id=\"panoKaartRetry\" style=\"min-height:48px;margin-top:10px\">Opnieuw proberen</button>";
   $("panoKaartRetry")?.addEventListener("click",()=>initKaart(k));
   return;
  }
  const g=P.g;
  const kaartStart={nl:[[52.15,5.3],7],europa:[[50.5,10],4],wereld:[[20,0],2]}[g.modus]||[[20,0],2];
  try{P.map=L.map("panoMap",{minZoom:1,worldCopyJump:true}).setView(kaartStart[0],kaartStart[1])}
  catch(e){P.map=null;const el=$("panoKaartLaad");
   if(el)el.innerHTML="🗺️ Kaart kon niet laden.<br><button type=\"button\" id=\"panoKaartRetry\" style=\"min-height:48px;margin-top:10px\">Opnieuw proberen</button>";
   $("panoKaartRetry")?.addEventListener("click",()=>initKaart(k));return}
  // DC: CARTO gaf HTTP 200 met "API KEY REQUIRED" in de tegel,
  // dus tileerror vuurde nooit en de kaart bleef wit (Frank).
  // OSM primair, OSM.de als fallback bij echte tegelfouten.
  const OSM_ATTR='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>-bijdragers';
  const tegels=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
   {maxZoom:19,attribution:OSM_ATTR});
  let tegelFouten=0,tegelGeladen=false;
  tegels.on("tileload",()=>{tegelGeladen=true;
   const kl=$("panoKaartLaad");if(kl)kl.style.display="none"});
  tegels.on("tileerror",()=>{
   tegelFouten++;
   if(tegelFouten>=3&&!tegelGeladen&&P&&P.map&&!P.tegelFallback){
    P.tegelFallback=true;P.map.removeLayer(tegels);
    L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png",
     {maxZoom:19,attribution:OSM_ATTR}).addTo(P.map);
   }
  });
  tegels.addTo(P.map);
  // Eigen beweging na de onthulling wint van automatisch
  // opnieuw fitten bij resize. Alleen echte gebruikersinput
  // telt: fitBounds zelf vuurt ook zoom/movestart.
  try{
   const markeer=()=>{if(P&&P.g?.revealed)P.revealUserMoved=true};
   P.map.getContainer().addEventListener("pointerdown",markeer);
   P.map.getContainer().addEventListener("wheel",markeer,{passive:true});
  }catch(e){}
  setTimeout(()=>{if(P&&P.key===k){const kl=$("panoKaartLaad");
   if(kl)kl.style.display="none"}},5000);
  P.map.on("click",e=>{
   if(Date.now()-P.kaartTikOnderdruk<900)return;
   if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(e.latlng);
  });
  [60,300,900].forEach(ms=>setTimeout(()=>{if(P&&P.map)P.map.invalidateSize()},ms));
  if(P.g.revealed){zetModus("kaart");drawReveal(P.g)}
 }
 let svConfig=null;
 async function streetviewJs(k,g){
  // Maps JavaScript API-route: alleen als de server route "js"
  // meldt (sleutel + STREETVIEW_ROUTE=js). Eerst dekking checken
  // met kleine radius; geen dekking of fout -> 360-foto.
  if(!svConfig){
   try{svConfig=await(await fetch("/api/streetview-config")).json()}
   catch(e){svConfig={route:"embed"}}
  }
  if(svConfig.route!=="js")return false;
  laadTekst("Street View laden…");
  try{
   if(!window.__fhMapsKlaar){
    await loadLib("js","/api/maps-js-loader.js");
   }
   const google=await Promise.race([window.__fhMapsKlaar,
    new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),9000))]);
   if(!P||P.key!==k)return true;
   const m=String(g.current.streetviewUrl).match(/location=([\-0-9.]+),([\-0-9.]+)/);
   if(!m)return false;
   const plek={lat:Number(m[1]),lng:Number(m[2])};
   const svc=new google.maps.StreetViewService();
   const uit=await new Promise(res=>{
    svc.getPanorama({location:plek,radius:50,source:"outdoor"},
     (data,status)=>res({data,status}));
   });
   if(!P||P.key!==k)return true;
   if(uit.status!=="OK"||!uit.data?.location?.pano)return "foto";
   const vak=$("panoView");if(!vak)return false;
   vak.innerHTML="";
   P.sv=new google.maps.StreetViewPanorama(vak,{
    pano:uit.data.location.pano,
    pov:{heading:0,pitch:0},zoom:1,
    addressControl:false,showRoadLabels:false,linksControl:true,
    panControl:false,zoomControl:false,fullscreenControl:false,
    motionTracking:false,clickToGo:true});
   let klaar=false;
   // DM: horizon gelockt zoals Street View: alleen yaw.
   P.sv.addListener("pov_changed",()=>{
    const pov=P.sv?.getPov?.();
    if(pov&&Math.abs(pov.pitch||0)>0.5&&!P.svLock){
     P.svLock=true;try{P.sv.setPov({heading:pov.heading,pitch:0})}catch(e){}
     setTimeout(()=>{P.svLock=false},50);
    }
   });
   const meld=()=>{if(klaar)return;klaar=true;laadKlaar();meldGeladen()};
   P.sv.addListener("tilesloaded",meld);
   P.sv.addListener("status_changed",()=>{
    if(P.sv.getStatus&&P.sv.getStatus()!=="OK"&&!klaar){
     P.sv=null;initFotoViewer(k);
    }else meld();
   });
   setTimeout(meld,6000);
   const st=$("panoStatus");
   
   return true;
  }catch(e){return false}
 }
 async function mapillaryViewer(k,g){
  // Gratis hoofdroute: MapillaryJS, echt bewegen met pijlen/
  // sequence. Config levert alleen het alleen-lezen client-token
  // als de route actief is; geen adreslabels in beeld.
  if(!g.current?.mapillaryId)return false;
  const deadline=Date.now()+10000;
  laadTekst("Street View laden…");
  try{
   if(!svConfig){
    try{svConfig=await(await fetch("/api/streetview-config")).json()}
    catch(e){svConfig={route:"foto"}}
   }
   if(svConfig.route!=="mapillary"||!svConfig.mapillaryToken)return false;
   await Promise.all([loadMetFallback("css",LIBS.mapillaryCss),
    loadMetFallback("js",LIBS.mapillaryJs)]);
   if(!P||P.key!==k)return true;
   if(Date.now()>=deadline)return false;
   const Viewer=window.mapillary?.Viewer;
   if(!Viewer)return false;
   const vak=$("panoView");if(!vak)return false;
   vak.innerHTML="";
   let klaar=false;
   const meld=()=>{if(klaar)return;
    // DC: geen canvas = Mapillary fallback-modus (stilstaand
    // beeld, geen pan/beweging). Sleepbare foto-viewer neemt over.
    if(!vak.querySelector("canvas")){
     klaar=true;
     try{P.mly&&P.mly.remove()}catch(e){}P.mly=null;
     initFotoViewer(k);return;
    }
    klaar=true;laadKlaar();meldGeladen()};
   P.mly=new Viewer({
    accessToken:svConfig.mapillaryToken,
    container:vak,
    imageId:String(g.current.mapillaryId),
    trackResize:true,combinedPanning:false,imageTiling:true,
    component:{
     attribution:true,cover:false,
     direction:g.beweging!=="vast"?{distinguishSequence:true,minWidth:60,maxWidth:170}:false,
     sequence:{visible:false,playing:false},
     cache:g.beweging!=="vast"?{depth:{sequence:2,spherical:1,step:1,turn:1}}:false,
     keyboard:{keyPlay:false,keySequenceNavigation:false,
      keySequenceNavigation:g.beweging!=="vast",keySpatialNavigation:g.beweging!=="vast",keyZoom:true},
     pointer:{dragPan:true,touchZoom:true},
     fallback:{image:true,navigation:g.beweging!=="vast"},
     marker:false,popup:false,slider:false,spatial:g.beweging!=="vast",tag:false,
     zoom:false,bearing:false
    }});
   // Ronde AW: terug-naar-start (GeoGuessr-vlag). Je pin telt
   // vanaf het startpunt, ook als je de straat uit liep.
   const startKnop=$("panoStart");
   if(startKnop&&g.beweging!=="vast"){
    startKnop.classList.remove("hidden");
    startKnop.onclick=()=>{try{P.mly?.moveTo(String(g.current.mapillaryId))}catch(e){}};
   }
   // DM (Frank): horizon gelockt (pitch vast op 0, alleen yaw
   // zoals Street View) + rondkijken gevoeliger: ~1,8x rotatie
   // per swipe. MapillaryJS heeft geen pitch-lock/snelheid-
   // optie, dus center-y wordt op 0.5 gehouden en delta-x
   // versterkt, met wrap en eigen-set-guard tegen jitter.
   if(P.mlyLock)clearInterval(P.mlyLock);
   let laatsteX=null,eigenTot=0;
   P.mlyLock=setInterval(async()=>{
    if(!P?.mly){clearInterval(P.mlyLock);return}
    if(Date.now()<eigenTot)return;
    try{
     const c=await P.mly.getCenter();
     if(!Array.isArray(c))return;
     let x=c[0];const y=c[1];
     if(laatsteX!==null){
      let dx=x-laatsteX;
      if(dx>0.5)dx-=1;if(dx<-0.5)dx+=1;
      if(Math.abs(dx)>0.0005&&Math.abs(dx)<0.2)x=x+dx*0.8;
     }
     x=((x%1)+1)%1;
     if(Math.abs(y-0.5)>0.005||x!==c[0]){
      eigenTot=Date.now()+90;
      P.mly.setCenter([x,0.5]);
      laatsteX=x;
     }else laatsteX=c[0];
    }catch(e){}
   },50);
   // DM: eigen loopknoppen (pijlen in beeld kunnen onder
   // lagen verdwijnen): stap vooruit/achteruit in de sequence.
   if(g.beweging!=="vast"){
    const wrap=$("panoViewWrap");
    if(wrap&&!$("panoLoop")){
     const loop=document.createElement("div");loop.id="panoLoop";
     loop.style.cssText="position:absolute;left:50%;transform:translateX(-50%);bottom:74px;z-index:30;display:flex;gap:10px";
     const maak=(label,dir,fallback)=>{
      const b=document.createElement("button");b.type="button";
      b.textContent=label;b.setAttribute("aria-label",label==="⬆"?"Loop vooruit":"Loop terug");
      b.style.cssText="width:52px;height:52px;border-radius:50%;font-size:22px;background:rgba(20,14,8,.72);color:#fff;border:1px solid rgba(255,255,255,.45);backdrop-filter:blur(6px)";
      b.onclick=e=>{e.stopPropagation();
       const ND=window.mapillary?.NavigationDirection;
       const d=ND?(dir==="voor"?ND.StepForward:ND.StepBackward):(dir==="voor"?4:5);
       const f=ND?(dir==="voor"?ND.Next:ND.Prev):(dir==="voor"?0:1);
       Promise.resolve(P.mly?.moveDir(d)).catch(()=>P.mly?.moveDir(f)).catch(()=>{});
      };
      return b;
     };
     loop.append(maak("⬇","terug"),maak("⬆","voor"));
     wrap.appendChild(loop);
    }
   }
   P.mly.on("image",meld);
   // Als Mapillary traag/fout is: foto-fallback in plaats van zwart.
   // Frank 29-12: niet 12s naar een foutmelding kijken; 7s max,
   // en de foto wordt alvast parallel voorgeladen (initViewer).
   setTimeout(()=>{if(P&&P.key===k&&!klaar){
    try{P.mly&&P.mly.remove()}catch(e){}P.mly=null;initFotoViewer(k);
   }},Math.max(1000,deadline-Date.now()));
   return true;
  }catch(e){
   try{P&&P.mly&&P.mly.remove()}catch(err){}
   if(P)P.mly=null;
   return false;
  }
 }
 async function initViewer(k,opnieuw){
  const g=P.g;
  // Foto-fallback alvast laden terwijl Mapillary probeert:
  // valt Mapillary uit, dan staat het beeld er meteen.
  if(!P.fotoVooruit)P.fotoVooruit=laadAfbeelding(
   g.current?.mapillaryId?[String(g.current.img).replace("/1280px-","/800px-").replace("/1920px-","/800px-")]
   :breedtes(g.current.img)).catch(()=>null);
  if(g.current?.mapillaryId){
   const mlyUit=await mapillaryViewer(k,g);
   if(mlyUit===true)return;
   if(!P||P.key!==k)return;
   return initFotoViewer(k);
  }
  if(g.current?.streetviewUrl){
   const jsUit=await streetviewJs(k,g);
   if(jsUit===true)return;
   if(jsUit==="foto")return initFotoViewer(k);
   if(!P||P.key!==k)return;
   laadTekst("Street View laden…");
   const vak=$("panoView");
   if(vak){
    vak.innerHTML='<iframe title="Google Street View" src="'+g.current.streetviewUrl+
     '" style="width:100%;height:100%;border:0" loading="lazy" '+
     'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    const frame=vak.querySelector("iframe");
    let klaar=false;
    const meld=()=>{if(klaar)return;klaar=true;laadKlaar();meldGeladen()};
    frame?.addEventListener("load",meld);
    setTimeout(meld,4000);
   }
   const st=$("panoStatus");
   
   return;
  }
  return initFotoViewer(k);
 }
 async function initFotoViewer(k){
  const g=P.g;
  laadTekst("360°-foto laden…");
  let img;
  try{img=(P.fotoVooruit?await P.fotoVooruit:null)||await laadAfbeelding(breedtes(g.current.img))}
  catch(e){laadFout("De foto kon niet laden. Controleer je verbinding.");return}
  if(!P||P.key!==k)return;
  laadTekst("Foto klaar, 360°-beeld starten…");
  try{
   await Promise.all([loadMetFallback("css",LIBS.pannellumCss),
    loadMetFallback("js",LIBS.pannellumJs)]);
   if(typeof pannellum==="undefined")throw new Error("pannellum ontbreekt");
  }catch(e){platteViewer(img,k);return}
  if(!P||P.key!==k)return;
  try{P.viewer&&P.viewer.destroy()}catch(e){}
  P.plat=false;
  const vak=$("panoView");if(vak)vak.innerHTML="";
  const sceneCfg=u=>({type:"equirectangular",panorama:u,autoLoad:true,hfov:110,
   minHfov:35,maxHfov:120,minPitch:0,maxPitch:0,pitch:0,compass:false,showZoomCtrl:false,
   showFullscreenCtrl:false,mouseZoom:true,crossOrigin:"anonymous"});
  try{P.viewer=pannellum.viewer("panoView",{default:{firstScene:"laag",sceneFadeDuration:0},
   scenes:{laag:sceneCfg(img),hoog:sceneCfg(g.current.imgHoog||img)}})}
  catch(e){platteViewer(img,k);return}
  let geladen=false;
  P.viewer.on("load",()=>{geladen=true;laadKlaar();meldGeladen()
   // Verscherpen naar 1920 zodra die binnen is, kijkrichting blijft.
   const hoog=g.current.imgHoog;
   const traag=navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||""));
   if(hoog&&hoog!==img&&!traag)laadAfbeelding([hoog]).then(u=>{
    try{if(P&&P.viewer&&!P.verscherpt){P.verscherpt=true;
     P.viewer.loadScene("hoog",P.viewer.getPitch(),P.viewer.getYaw(),P.viewer.getHfov())}}catch(e){}
   }).catch(()=>{});
  });
  P.viewer.on("error",()=>{if(!geladen&&P&&P.key===k)platteViewer(img,k)});
  setTimeout(()=>{if(P&&P.key===k&&!geladen&&!P.plat)platteViewer(img,k)},12000);
 }
 // Fallback zonder WebGL/Pannellum: sleepbare platte 360°-foto.
 // Minder mooi, maar altijd beeld in plaats van zwart.
 function platteViewer(img,k){
  if(!P||(k&&P.key!==k))return;
  P.plat=true;P.platX=50;P.platY=50;P.platZoom=1;
  const vak=$("panoView");if(!vak)return;
  vak.innerHTML='<div id="panoPlat" role="img" aria-label="360 graden foto, sleep om rond te kijken"></div>';
  const el=$("panoPlat");
  el.style.backgroundImage='url("'+img+'")';
  let sleep=null;
  el.addEventListener("pointerdown",e=>{sleep={x:e.clientX,y:e.clientY,px:P.platX,py:P.platY};
   try{el.setPointerCapture(e.pointerId)}catch(err){}});
  el.addEventListener("pointermove",e=>{
   if(!sleep)return;
   const r=el.getBoundingClientRect();
   P.platX=sleep.px-(e.clientX-sleep.x)/Math.max(1,r.width)*180/(P.platZoom||1);
   P.platY=50; // DM: horizon gelockt, alleen horizontaal rondkijken
   platPasToe();
  });
  const stop=()=>{sleep=null};
  el.addEventListener("pointerup",stop);el.addEventListener("pointercancel",stop);
  platPasToe();
  laadKlaar();meldGeladen()
  const st=$("panoStatus");
  
 }
 function platPasToe(){
  const el=$("panoPlat");if(!el||!P)return;
  el.style.backgroundSize="auto "+Math.round(100*(P.platZoom||1))+"%";
  el.style.backgroundPosition=(P.platX||50)+"% "+(P.platY||50)+"%";
 }

 function setPin(ll){
  if(!P||!P.map||typeof L==="undefined")return;
  P.pin=ll;
  if(P.marker)P.marker.setLatLng(ll);
  else{
   P.marker=L.marker(ll,{draggable:true,title:"Jouw pin"}).addTo(P.map);
   P.marker.on("dragend",()=>{if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(P.marker.getLatLng())});
  }
  paint(P.g,state?.players?.find(p=>p.id===playerId));
 }

 // Onthulling fitten op de ECHTE stage-maat. Vroeger deed
 // drawReveal direct fitBounds terwijl de kaart nog als
 // thumbnail (23%x62) in de .38s modus-transitie zat:
 // Leaflet rekende met die gecachete maat (padding 30+30 op
 // 62px hoogte = ~2px effectief), zoom zakte naar het
 // minimum en de wereldkaart werd lager dan het scherm:
 // grijze vlakken boven/onder, pins piepklein, en
 // invalidateSize daarna herstelde de zoom nooit.
 // Nu: eerst invalidateSize op de eindmaat, dan fitBounds
 // met padding die de overlays (pill boven, resultaten-
 // sheet + acties + thumbnail onder) echt vrijhoudt.
 function fitReveal(){
  if(!P||!P.map||!P.revealPts?.length)return;
  try{P.map.invalidateSize({animate:false})}catch(e){}
  const stage=$("panoStage");
  const sr=stage?.getBoundingClientRect?.();
  let padBoven=64,padOnder=96;
  if(sr&&sr.height>0){
   const sheet=$("panoResults");
   if(sheet&&sheet.childNodes.length){
    const r=sheet.getBoundingClientRect();
    if(r.height>0)padOnder=Math.max(padOnder,sr.bottom-r.top+10);
   }
   const kop=document.querySelector(".es-spelkop");
   if(kop){
    const r=kop.getBoundingClientRect();
    if(r.height>0)padBoven=Math.max(padBoven,r.bottom-sr.top+10);
   }
   // Padding mag nooit de hele stage opeten: dan zakt de
   // zoom weer naar het minimum (grijze poolvlakken).
   const maxVert=Math.max(80,sr.height-140);
   if(padBoven+padOnder>maxVert){
    const schaal=maxVert/(padBoven+padOnder);
    padBoven=Math.floor(padBoven*schaal);
    padOnder=Math.floor(padOnder*schaal);
   }
  }
  const g=P.g;
  try{P.map.fitBounds(L.latLngBounds(P.revealPts),{
   paddingTopLeft:[18,padBoven],
   paddingBottomRight:[18,padOnder],
   maxZoom:{nl:12,europa:9,wereld:6}[g.modus]||6,
   animate:false})}
  catch(e){
   const a=g.answer;
   try{if(a)P.map.setView([a.lat,a.lon],5)}catch(err){}
  }
 }
 function drawReveal(g){
  const a=g.answer;if(!a||!P||!P.map||P.revealDrawn)return;
  P.revealDrawn=true;
  const pts=[[a.lat,a.lon]];
  P.layers.push(L.circleMarker([a.lat,a.lon],{radius:10,color:"#edc477",fillColor:"#edc477",fillOpacity:1,weight:2}).addTo(P.map).bindTooltip("Hier is de foto gemaakt"));
  for(const [pid,r] of Object.entries(g.results||{})){
   if(r.lat==null)continue;
   const pl=state?.players?.find(x=>x.id===pid);
   pts.push([r.lat,r.lon]);
   P.layers.push(L.polyline([[r.lat,r.lon],[a.lat,a.lon]],{color:"#ff8f91",weight:2,dashArray:"6 6"}).addTo(P.map));
   P.layers.push(L.marker([r.lat,r.lon]).addTo(P.map)
    .bindTooltip(`${pl?.name||"Speler"}: ${r.km?.toLocaleString("nl-NL")} km · ${r.geoPoints??r.points} punten`,{permanent:pid===playerId,direction:"top"}));
  }
  P.revealPts=pts;
  // Direct fitten alleen als de kaart al echt beeldvullend
  // is (speler zat al in kaart-modus); anders wachten tot
  // de .38s thumbnail->vol-transitie klaar is. De sheet
  // staat dan ook (renderReveal draait in dezelfde paint),
  // dus de onder-padding klopt meteen.
  const wrap=$("panoMapWrap"),stage=$("panoStage");
  const wr=wrap?.getBoundingClientRect?.(),sr=stage?.getBoundingClientRect?.();
  if(wr&&sr&&sr.height>0&&wr.height>=sr.height*0.9)fitReveal();
  setTimeout(()=>{
   if(P&&P.g?.revealed&&P.modus==="kaart"&&!P.revealUserMoved)
    fitReveal();
  },430);
 }

 function paint(g,me){
  const st=$("panoStatus"),acts=$("panoActions");
  if(!st||!acts||!P)return;
  const locked=!!g.guesses?.[playerId];
  if(g.revealed){
   st.textContent="";st.style.display="none";
   const hintEl=document.querySelector(".pano-hint");if(hintEl)hintEl.style.display="none";
   acts.innerHTML=me?.host
    ?`<button id="panoNext">${g.round+1>=(g.total||5)?"Afronden":"Volgende locatie"}</button><button id="panoEnd" class="secondary">Spel beëindigen</button>`
    :'<span class="hint">Wachten op de partyleader…</span>';
   if(!P.revealModusGezet){P.revealModusGezet=true;zetModus("kaart")}
   if(g.volgendeImg&&!P.voorgeladen){P.voorgeladen=true;const v=new Image();v.src=g.volgendeImg}
   // Sheet eerst: fitReveal meet de sheet-hoogte voor de
   // onder-padding, dus die moet al staan als er gefit wordt.
   renderReveal(g);
   if(P.map&&!P.revealDrawn)drawReveal(g);
  }else{
   st.style.display="";
   st.textContent=(locked?"✓ vast":"")
    +((g.mijnHintTeksten||[]).length?" "+g.mijnHintTeksten.join(" "):"");
   st.style.display=st.textContent?"":"none";
   acts.innerHTML=(locked?"":`<button id="panoSubmit" ${P.pin?"":"disabled"}>Bevestig</button>`);
   if(P.map&&g.mijnHint&&P.hintSleutel!==g.round+":"+g.mijnHint.lat){
    P.hintSleutel=g.round+":"+g.mijnHint.lat;
    if(P.hintCirkel)P.hintCirkel.remove();
    P.hintCirkel=L.circle([g.mijnHint.lat,g.mijnHint.lon],
     {radius:g.mijnHint.radiusKm*1000,color:"#ffd166",weight:2,fillOpacity:0.12})
     .addTo(P.map).bindTooltip("💡 Hint: zoek in deze cirkel");
    zetModus("kaart");
    // Zelfde val als bij de onthulling: fitBounds tijdens de
    // thumbnail-transitie rekent met de thumbnail-maat.
    // Pas fitten als de kaart echt beeldvullend is.
    const cirkel=P.hintCirkel;
    setTimeout(()=>{
     if(!P||!P.map||P.hintCirkel!==cirkel||P.g?.revealed)return;
     try{P.map.invalidateSize({animate:false})}catch(e){}
     try{P.map.fitBounds(cirkel.getBounds(),{padding:[24,24],animate:false})}catch(e){}
    },430);
   }
  }
  $("panoSubmit")?.addEventListener("click",()=>{if(P.pin)send("panoGuess",{lat:P.pin.lat,lng:P.pin.lng})});
  $("panoNext")?.addEventListener("click",()=>send("nextPano"));
  $("panoEnd")?.addEventListener("click",()=>send("endGame"));
 }

 function renderReveal(g){
  const a=g.answer||{};
  $("panoResults").innerHTML=Object.entries(g.results||{}).sort((x,y)=>y[1].points-x[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${r.km==null?"Geen pin":r.km.toLocaleString("nl-NL")+" km"}${r.oordeel?" · "+escapeHtml(r.oordeel):""}${r.hint?" · 💡 hint":""}</span><span class="score">${r.geoPoints??r.points} / 5000 geo · +${r.points} avond</span></div>`;
  }).join("")||'<p class="hint">Geen pins geplaatst.</p>';
  $("panoCredit").innerHTML=a.name
   ?`Locatie: <strong>${escapeHtml(a.name)}</strong><br>Foto: ${escapeHtml(a.credit||"")}${a.license?" · "+escapeHtml(a.license):""} · <a href="${escapeHtml(a.creditUrl||"#")}" target="_blank" rel="noopener">bekijk de bron ↗</a>`
   :"";
  const clock=$("panoClock");if(clock)clock.textContent="5000 geo-punten = 1000 avondpunten. Hoe dichterbij, hoe meer.";
 }
}
const PANO_JS="("+panoClient.toString()+")();";
