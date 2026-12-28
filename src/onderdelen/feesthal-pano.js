// ============================================================
// FEESTHAL – modus "Waar ligt dit?" (360° foto + wereldkaart)
// Plak dit blok in feesthal-backend-v2.js DIRECT NA de sluitende } van
// `export class FeesthalRoom{...}` en vóór `export default{`.
// ============================================================

function cleanText(s){return String(s||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().slice(0,120)}

// Gecureerde locaties: alleen BUITEN op straat/plein/pad (Frank, 28-12:
// "plekken mogen niet in gebouwen, alleen op wegen"). Elke foto is
// handmatig gekozen uit Wikimedia Commons spherical panoramas en
// visueel gecontroleerd op een contactvel: grondniveau, buiten,
// geen interieurs, geen luchtfoto's/drone, geen kerken van binnen.
// De oude willekeurige zoekopdracht leverde o.a. een kamer met ramen op.
const PANO_PLEKKEN=[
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

// Modi (ronde C): Nederland / Europa / Wereld + niveau.
// Nederland heeft nog weinig echte 360°-buitenfoto's op Commons,
// dus de NL-modus vult aan met de dichtstbijzijnde plekken over de
// grens (eerst België/Duitsland-kant), gescoord op NL-schaal en
// met de kaart startend op Nederland. Zodra er meer NL-plekken
// gecureerd zijn, schuiven die vanzelf vooraan.
const PANO_MODI={
 nl:{label:"🇳🇱 Nederland",schaalKm:90,kaart:[[52.15,5.3],7]},
 europa:{label:"🇪🇺 Europa",schaalKm:700,kaart:[[50.5,10],4]},
 wereld:{label:"🌍 Wereld",schaalKm:2500,kaart:[[20,0],2]},
};
const PANO_NL_CENTRUM={lat:52.15,lon:5.3};
function panoPool(modus,niveau){
 const niveaus={makkelijk:[1,2],normaal:[1,2,3],moeilijk:[2,3]}[niveau]||[1,2,3];
 let pool=PANO_PLEKKEN.filter(x=>niveaus.includes(x.niveau||2));
 if(modus==="nl"){
  const nl=shuffle(pool.filter(x=>x.regio==="nl"));
  const grens=pool.filter(x=>x.regio!=="nl")
   .sort((a,b)=>distKm(a,PANO_NL_CENTRUM)-distKm(b,PANO_NL_CENTRUM));
  // NL-plekken vooraan (geschud), daarna dichtstbijzijnde grensplekken
  // in een geschudde kopgroep zodat het niet elke avond dezelfde is.
  return [...nl,...shuffle(grens.slice(0,14)),...grens.slice(14)];
 }
 if(modus==="europa")pool=pool.filter(x=>x.regio!=="wereld");
 return shuffle(pool);
}
async function fetchPanoDeck(n,modus="wereld",niveau="normaal"){
 // Alleen gecureerde buitenplekken, nooit twee keer dezelfde.
 let deck=panoPool(modus,niveau).slice(0,Math.max(1,n));
 if(deck.length<Math.max(1,n)){ // niveau te smal: verbreed
  const extra=shuffle(PANO_PLEKKEN.filter(x=>!deck.includes(x)));
  deck=[...deck,...extra].slice(0,Math.max(1,n));
 }
 return deck;
}
const panoImgKlein=img=>String(img).replace("/1920px-","/1280px-"); // Wikimedia staat alleen standaard thumb-breedtes toe (2048/1024 geven 400)

// Server-methoden voor de nieuwe modus. Geheime antwoorden blijven in geheugen, niet in de opslag.
Object.assign(FeesthalRoom.prototype,{
 async panoMessage(p,id,me,fail){
  const g=this.data.game;
  if(!this.pano)this.pano={deck:[],answer:null,guesses:{}};
  if(p.type==="startGame"&&p.gameId==="pano"){
   if(!me.host)return false;
   if(g&&g.id!=="podium"){fail("Er loopt al een spel. Beëindig het eerst.");return true}
   if(this.connectedIds().length<2){fail("Er moeten minimaal twee spelers verbonden zijn om te starten.");return true}
   const rcKeuze=this.data.rc||{};
   const modus=PANO_MODI[rcKeuze.panoModus]?rcKeuze.panoModus:"wereld";
   const deck=await fetchPanoDeck(this.roundsFor("pano"),modus,rcKeuze.panoNiveau);
   if(deck.length<this.roundsFor("pano")){fail("Er konden geen geschikte 360°-foto's worden geladen. Probeer het zo nog eens.");return true}
   this.freshStartIfNeeded();
   this.data.gameStarted=true;
   this.pano={deck,answer:null,guesses:{},modus};
   this.panoSetRound(0);
   return true;
  }
  if(p.type==="panoGuess"){
   if(g?.id!=="pano"||g.phase!=="playing"||g.revealed||!g.participants.includes(id)||g.guesses[id])return true;
   const lat=Number(p.lat),lon=Number(p.lng);
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return true;
   this.pano.guesses[id]={lat,lon};
   g.guesses[id]=true;
   await this.autoReveal();
   return true;
  }
  if(!me.host)return false;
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
  this.data.game={id:"pano",phase:"playing",round:n,total:this.roundsFor("pano"),modus:this.pano.modus||"wereld",
   current:{img:panoImgKlein(item.img),imgHoog:item.img},guesses:{},results:{},revealed:false,participants:this.connectedIds(),startedAt,endsAt:startedAt+this.timer("pano")*1000};
 },
 revealPano(){
  const g=this.data.game,a=this.pano?.answer;
  g.revealed=true;g.results={};
  // Volgende locatie alvast laten preloaden tijdens de onthulling
  // (alleen de foto, geen coördinaten).
  const volgende=this.pano.deck[g.round+1];
  if(volgende)g.volgendeImg=panoImgKlein(volgende.img);
  if(!a)return;
  g.answer={lat:a.lat,lon:a.lon,name:a.name,credit:a.credit,creditUrl:a.creditUrl,license:a.license};
  const personal={};
  for(const pid of g.participants){
   const gs=this.pano.guesses[pid],km=gs?distKm(gs,a):null;
   const schaal=(PANO_MODI[g.modus]||PANO_MODI.wereld).schaalKm;
   const geoPts=gs?Math.round(5000*Math.exp(-km/schaal)):0;
   const pts=Math.round(geoPts/5);
   personal[pid]=pts;
   g.results[pid]={km:km==null?null:Math.round(km*10)/10,lat:gs?gs.lat:null,lon:gs?gs.lon:null,points:pts,geoPoints:geoPts};
  }
  this.award(g,personal,this.data.settings.games.pano);
 }
});

// ---------- Browserkant: draait in de pagina via /pano.js ----------
function panoClient(){
 const LIBS=[
  ["css","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"],
  ["js","https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"],
  ["css","https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css"],
  ["js","https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"]
 ];

 // Om-en-om groot (Frank, 28-12): wat je bedient wordt groot, de
 // andere wordt een thumbnail rechtsonder. Tik op de thumbnail of
 // op de wisselknop om te wisselen. Zoals GeoGuessr op mobiel.
 if(!document.getElementById("panoStijl")){
  const pst=document.createElement("style");pst.id="panoStijl";
  pst.textContent=`
  html body[data-ingame] #gameContent>#panoStage{flex:1 1 0!important;min-height:210px!important;position:relative;margin-top:6px}
  .pano-vak{position:absolute;top:0;left:0;width:100%;height:100%;border-radius:16px;overflow:hidden;background:#0c0e15;
   transition:top .38s ease,left .38s ease,width .38s ease,height .38s ease,box-shadow .38s ease}
  #panoView,#panoMap{width:100%!important;height:100%!important;flex:none!important;min-height:0!important}
  #panoStage[data-modus="pano"] #panoViewWrap{z-index:1}
  #panoStage[data-modus="kaart"] #panoMapWrap{z-index:1}
  #panoStage[data-modus="pano"] #panoMapWrap,#panoStage[data-modus="kaart"] #panoViewWrap{
   top:calc(100% - 106px);left:calc(100% - 42% - 8px);width:42%;height:98px;z-index:6;cursor:pointer;
   border:2px solid #ffffffaa;box-shadow:0 10px 28px #000a}
  .pano-bediening{position:absolute;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px;z-index:7}
  .pano-bediening button{width:44px;height:44px;min-height:44px;padding:0;font-size:19px;border-radius:12px;
   background:#10121bcc;color:#fff;border:1px solid #ffffff55;box-shadow:none}
  .pano-wissel{position:absolute;left:8px;bottom:8px;z-index:7;min-height:44px;padding:8px 13px;border-radius:999px;
   background:#10121bd9;color:#fff;border:1px solid #ffffff66;font-weight:800;box-shadow:none}
  #panoStage[data-modus="kaart"] .pano-bediening{display:none}
  #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-zoom,
  #panoStage[data-modus="pano"] #panoMapWrap .leaflet-control-attribution{display:none}
  #panoStage .leaflet-bar a{width:36px;height:36px;line-height:36px}
  .pano-hint{flex:none;margin:6px 0 0;font-size:12px}
  @media (prefers-reduced-motion:reduce){.pano-vak{transition:none}}
  `;
  document.head.appendChild(pst);
 }
 function zetModus(m){
  if(!P||P.modus===m)return;
  P.modus=m;
  const stage=$("panoStage");if(stage)stage.dataset.modus=m;
  setTimeout(()=>{try{P.map&&P.map.invalidateSize()}catch(e){}try{P.viewer&&P.viewer.resize()}catch(e){}},400);
 }
 const loads={};
 const loadLib=(kind,src)=>loads[src]||(loads[src]=new Promise((res,rej)=>{
  const el=document.createElement(kind==="css"?"link":"script");
  if(kind==="css"){el.rel="stylesheet";el.href=src}else el.src=src;
  el.onload=res;el.onerror=()=>rej(new Error("Kon niet laden: "+src));
  document.head.appendChild(el);
 }));
 const loadAll=()=>Promise.all(LIBS.map(([k,s])=>loadLib(k,s)));
 let P=null;

 // Knop in de spellenlijst en optie in het admin-paneel
 const tile=document.createElement("div");
 tile.className="game-tile";
 tile.innerHTML=`<div class="game-art">🌐</div><div><h3>🌍 Waar ben ik?</h3><p>Geo-raadspel: kijk rond in een echte 360°-foto en zet je pin op de wereldkaart. Hoe dichterbij, hoe meer punten (max 5000).</p><span class="eyebrow">5 rondes · 360° + wereldkaart</span></div><button id="startPano" class="hidden">Start</button>`;
 $("gameNotice").before(tile);
 $("startPano").onclick=()=>send("startGame",{gameId:"pano"});
 $("adminGame").add(new Option("🌍 Waar ben ik? (Geo-raadspel)","pano"));

 // Bestaande render-functies uitbreiden (de HTML roept ze op naam aan)
 const baseState=renderState;
 renderState=function(d){
  baseState(d);
  if(!d.game)panoStop();
  const me=(d.players||[]).find(p=>p.id===playerId);
  $("startPano").classList.toggle("hidden",!(me&&me.host));
 };
 const baseGame=renderGame;
 renderGame=function(g){
  if(g&&g.id==="pano")showPano(g);
  else{panoStop();baseGame(g)}
 };

 function panoStop(){
  if(!P)return;
  clearInterval(P.clock);
  try{P.viewer&&P.viewer.destroy()}catch(e){}
  try{P.map&&P.map.remove()}catch(e){}
  P=null;
 }

 function showPano(g){
  const me=state?.players?.find(p=>p.id===playerId);
  $("roomInvite").classList.add("hidden");
  $("roomCodeFooter").classList.remove("hidden");$("codeFooter").textContent=room;
  $("gameView").classList.remove("hidden");
  ["panel-home","panel-games","panel-admin"].forEach(id=>$(id).classList.add("hidden"));
  document.querySelector(".tabs").classList.add("hidden");
  const key=g.startedAt+":"+g.round;
  if(!P||P.key!==key){
   panoStop();
   P={key,g,viewer:null,map:null,marker:null,pin:null,layers:[],clock:null,revealDrawn:false,modus:"pano",kaartTikOnderdruk:0};
   $("gameContent").innerHTML=`
    <div class="es-spelkop"><div class="eyebrow">${{nl:"🇳🇱 Nederland",europa:"🇪🇺 Europa",wereld:"🌍 Wereld"}[g.modus]||"🌍 Waar ben ik?"} · Ronde ${g.round+1} / ${g.total||5}</div>
    <div class="live-score">Score <strong>${me?.score||0}</strong> ${escapeHtml(pointUnit())}</div></div>
    <div id="panoStage" data-modus="pano">
     <div id="panoViewWrap" class="pano-vak">
      <div id="panoView"></div>
      <div class="pano-bediening">
       <button type="button" id="panoZoomIn" aria-label="Inzoomen">+</button>
       <button type="button" id="panoZoomUit" aria-label="Uitzoomen">−</button>
       <button type="button" id="panoNoord" aria-label="Naar het noorden" title="Naar het noorden">🧭</button>
      </div>
      <button type="button" id="panoNaarKaart" class="pano-wissel">🗺️ Kaart</button>
     </div>
     <div id="panoMapWrap" class="pano-vak">
      <div id="panoMap"></div>
      <button type="button" id="panoNaarFoto" class="pano-wissel">🌍 Foto</button>
     </div>
    </div>
    <p class="hint pano-hint">Sleep om rond te kijken. Tik op de kaart voor je pin — die wordt dan groot.</p>
    <div id="panoStatus" class="hint" style="margin-top:6px"></div>
    <div id="panoActions" class="actions" style="margin-top:6px"></div>
    <p id="panoClock" class="eyebrow"></p>
    <div id="panoResults" class="players"></div>
    <div id="panoCredit" class="note"></div>`;
   const k=key;
   P.clock=setInterval(()=>{
    const el=$("panoClock");if(!el||!P)return;
    const cur=P.g;
    el.textContent=cur.revealed?"":"Nog "+Math.max(0,Math.ceil((cur.endsAt-Date.now())/1000))+" seconden";
   },1000);
   loadAll().then(()=>{if(P&&P.key===k)initRound()}).catch(err=>{const el=$("panoStatus");if(el)el.textContent=err.message});
  }
  P.g=g;
  paint(g,me);
 }

 function initRound(){
  const g=P.g;
  // Eén bedieningsset: eigen +/− en kompas; Pannellum- en
  // Leaflet-dubbels uit (screenshot Frank: twee keer +/−).
  // Sneller starten: eerst 1280px, daarna onzichtbaar verscherpen
  // naar 1920px met behoud van kijkrichting.
  P.viewer=pannellum.viewer("panoView",{default:{firstScene:"laag",sceneFadeDuration:0},
   scenes:{laag:{type:"equirectangular",panorama:g.current.img,autoLoad:true,hfov:110,minHfov:35,maxHfov:120,compass:false,showZoomCtrl:false,showFullscreenCtrl:false,mouseZoom:true},
    hoog:{type:"equirectangular",panorama:g.current.imgHoog||g.current.img,autoLoad:true,hfov:110,minHfov:35,maxHfov:120,compass:false,showZoomCtrl:false,showFullscreenCtrl:false,mouseZoom:true}}});
  if(g.current.imgHoog&&g.current.imgHoog!==g.current.img){
   const voor=new Image();
   voor.onload=()=>{try{if(P&&P.viewer&&!P.verscherpt){P.verscherpt=true;
    P.viewer.loadScene("hoog",P.viewer.getPitch(),P.viewer.getYaw(),P.viewer.getHfov())}}catch(e){}};
   voor.src=g.current.imgHoog;
  }
  const zoom=stap=>{try{const v=P.viewer;v.setHfov(Math.max(35,Math.min(120,v.getHfov()+stap)))}catch(e){}};
  $("panoZoomIn")?.addEventListener("click",e=>{e.stopPropagation();zoom(-18)});
  $("panoZoomUit")?.addEventListener("click",e=>{e.stopPropagation();zoom(18)});
  $("panoNoord")?.addEventListener("click",e=>{e.stopPropagation();try{P.viewer.setYaw(0);P.viewer.setPitch(0)}catch(err){}});
  $("panoNaarKaart")?.addEventListener("click",e=>{e.stopPropagation();zetModus("kaart")});
  $("panoNaarFoto")?.addEventListener("click",e=>{e.stopPropagation();zetModus("pano")});
  // Bedien je de kleine view, dan wordt die groot.
  $("panoViewWrap")?.addEventListener("pointerdown",()=>{if(P.modus!=="pano")zetModus("pano")});
  $("panoMapWrap")?.addEventListener("pointerdown",()=>{
   if(P.modus!=="kaart"){P.kaartTikOnderdruk=Date.now();zetModus("kaart")}
  },true);
  const kaartStart={nl:[[52.15,5.3],7],europa:[[50.5,10],4],wereld:[[20,0],2]}[g.modus]||[[20,0],2];
  P.map=L.map("panoMap",{minZoom:1,worldCopyJump:true}).setView(kaartStart[0],kaartStart[1]);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap-bijdragers"}).addTo(P.map);
  P.map.on("click",e=>{
   if(Date.now()-P.kaartTikOnderdruk<600)return; // eerste tik maakt alleen groot
   if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(e.latlng);
  });
  setTimeout(()=>{if(P&&P.map)P.map.invalidateSize()},60);
  if(P.g.revealed){zetModus("kaart");drawReveal(P.g)}
 }

 function setPin(ll){
  P.pin=ll;
  if(P.marker)P.marker.setLatLng(ll);
  else{
   P.marker=L.marker(ll,{draggable:true,title:"Jouw pin"}).addTo(P.map);
   P.marker.on("dragend",()=>{if(!P.g.revealed&&!P.g.guesses?.[playerId])setPin(P.marker.getLatLng())});
  }
  paint(P.g,state?.players?.find(p=>p.id===playerId));
 }

 function drawReveal(g){
  P.revealDrawn=true;
  const a=g.answer;if(!a||!P.map)return;
  const pts=[[a.lat,a.lon]];
  P.layers.push(L.circleMarker([a.lat,a.lon],{radius:10,color:"#edc477",fillColor:"#edc477",fillOpacity:1,weight:2}).addTo(P.map).bindTooltip("Hier is de foto gemaakt"));
  for(const [pid,r] of Object.entries(g.results||{})){
   if(r.lat==null)continue;
   const pl=state?.players?.find(x=>x.id===pid);
   pts.push([r.lat,r.lon]);
   P.layers.push(L.polyline([[r.lat,r.lon],[a.lat,a.lon]],{color:"#ff8f91",weight:2,dashArray:"6 6"}).addTo(P.map));
   P.layers.push(L.marker([r.lat,r.lon]).addTo(P.map)
    .bindTooltip(`${pl?.name||"Speler"}: ${r.km?.toLocaleString("nl-NL")} km · ${r.geoPoints??r.points} punten`,{permanent:true,direction:"top"}));
  }
  P.map.fitBounds(L.latLngBounds(pts),{padding:[30,30],maxZoom:6});
 }

 function paint(g,me){
  const st=$("panoStatus"),acts=$("panoActions");
  if(!st||!acts||!P)return;
  const locked=!!g.guesses?.[playerId];
  if(g.revealed){
   st.textContent="";
   acts.innerHTML=me?.host
    ?`<button id="panoNext">${g.round+1>=(g.total||5)?"Afronden":"Volgende locatie"}</button><button id="panoEnd" class="secondary">Spel beëindigen</button>`
    :'<span class="hint">Wachten op de partyleader…</span>';
   zetModus("kaart");
   if(g.volgendeImg&&!P.voorgeladen){P.voorgeladen=true;const v=new Image();v.src=g.volgendeImg}
   if(P.map&&!P.revealDrawn)drawReveal(g);
   renderReveal(g);
  }else{
   st.textContent=locked?"✓ Je pin staat vast. Wachten op de anderen.":(P.pin?"Bevestig je pin, of klik nog eens om hem te verplaatsen.":"Klik op de kaart om je pin te zetten.");
   acts.innerHTML=(locked?"":`<button id="panoSubmit" ${P.pin?"":"disabled"}>Bevestig mijn pin</button>`)
    +(me?.host?'<button id="panoRevealHost" class="secondary">Onthul nu</button>':"");
  }
  $("panoSubmit")?.addEventListener("click",()=>{if(P.pin)send("panoGuess",{lat:P.pin.lat,lng:P.pin.lng})});
  $("panoRevealHost")?.addEventListener("click",()=>send("panoReveal"));
  $("panoNext")?.addEventListener("click",()=>send("nextPano"));
  $("panoEnd")?.addEventListener("click",()=>send("endGame"));
 }

 function renderReveal(g){
  const a=g.answer||{};
  $("panoResults").innerHTML=Object.entries(g.results||{}).sort((x,y)=>y[1].points-x[1].points).map(([pid,r])=>{
   const pl=state?.players?.find(x=>x.id===pid);
   return `<div class="player"><span class="player-name">${escapeHtml(pl?.name||"Speler")}</span><span class="player-meta">${r.km==null?"Geen pin":r.km.toLocaleString("nl-NL")+" km"}</span><span class="score">${r.geoPoints??r.points} / 5000</span></div>`;
  }).join("")||'<p class="hint">Geen pins geplaatst.</p>';
  $("panoCredit").innerHTML=a.name
   ?`Locatie: <strong>${escapeHtml(a.name)}</strong><br>Foto: ${escapeHtml(a.credit||"")}${a.license?" · "+escapeHtml(a.license):""} · <a href="${escapeHtml(a.creditUrl||"#")}" target="_blank" rel="noopener">bekijk op Wikimedia Commons ↗</a>`
   :"";
  const clock=$("panoClock");if(clock)clock.textContent="";
 }
}
const PANO_JS="("+panoClient.toString()+")();";
