import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const pano = fs.readFileSync(new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");

test("DM fallback-whitelist: geen pleinen/centrale locaties", () => {
  const wlStart=pano.indexOf("PANO_STRAAT_NAMEN=new Set(["); const wl = pano.slice(wlStart, pano.indexOf("]);", wlStart));
  const wlCode=wl.split("\n").filter(r=>!r.trim().startsWith("//")).join("\n");
  for (const verboden of ["Domplein", "Neude", "Museumplein", "Marktplatz", "Oudekerksplein", "Bundesplatz"])
    assert.ok(!wlCode.includes(verboden), verboden + " nog in whitelist");
  assert.match(wl, /Groen van Prinstererstraat/);
});

test("DM horizon gelockt in alle viewers + gevoeliger rondkijken", () => {
  assert.match(pano, /minPitch:0,maxPitch:0/, "Pannellum pitch-lock");
  assert.match(pano, /P\.platY=50/, "platte viewer y vast");
  assert.match(pano, /\*180\/\(P\.platZoom/, "platte viewer 1,8x gevoelig");
  assert.match(pano, /setCenter\(\[x,0\.5\]\)/, "Mapillary center-y lock");
  assert.match(pano, /dx\*0\.8/, "Mapillary rotatie versterkt");
  assert.match(pano, /pov_changed/, "Google SV pitch-lock");
});

test("DM lopen: loopknoppen + spatial + sequence-toetsen", () => {
  assert.match(pano, /panoLoop/);
  assert.match(pano, /StepForward/);
  assert.match(pano, /StepBackward/);
  assert.match(pano, /spatial:g\.beweging!=="vast"/);
  assert.match(pano, /keySequenceNavigation:g\.beweging!=="vast"/);
});

test("DM random weg-sequence: kiest midden van lange reeks, geen los plein-pano", async () => {
  const start = pano.indexOf("const PANO_ANKERS=");
  const end = pano.indexOf("\n\n\n// Ronde AZ:", start);
  // DN: cooldown-helpers staan vóór fetchPanoDeck; meeknippen.
  const helpers = pano.slice(pano.indexOf("// ---------- DN:"),
    pano.indexOf("async function fetchPanoDeck"));
  const code = helpers + pano.slice(start, end);
  const distKm = (a, b) => {
    const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  // Mock: 20 beelden langs een weg (sequence weg1) + 1 los plein-pano
  const beelden = [];
  for (let i = 0; i < 20; i++) beelden.push({
    id: "weg" + i, is_pano: true, sequence_id: "weg1", captured_at: 1000 + i,
    computed_geometry: { coordinates: [5.1 + i * 0.0002, 52.09 + i * 0.00005] },
    creator: { username: "tester" }
  });
  beelden.push({ id: "plein", is_pano: true, sequence_id: "plein1", captured_at: 1,
    computed_geometry: { coordinates: [5.12, 52.09] }, creator: { username: "tester" } });
  let urls = [];
  const fetchMock = async (url) => { urls.push(url); return { ok: true, json: async () => ({ data: beelden }) }; };
  const fn = new Function("distKm", "mapillaryToken", "streetviewRoute", "fetch",
    code + ";return{mapillaryDeck,PANO_ANKERS}");
  const { mapillaryDeck, PANO_ANKERS } = fn(distKm, () => "tok", () => "mapillary", fetchMock);
  assert.ok(PANO_ANKERS.nl.length >= 25 && PANO_ANKERS.wereld.length >= 25);
  const deck = await mapillaryDeck([{ name: "Domplein, Utrecht", lat: 52.09, lon: 5.12, img: "x" }], {}, "nl");
  // DN: startpunt willekeurig in het middelste deel (exact het
  // midden gaf tussen spellen precies dezelfde plek).
  assert.match(deck[0].mapillaryId, /^weg([5-9]|1[0-4])$/, "middelste deel van de weg-sequence");
  assert.match(deck[0].name, /^Willekeurige weg bij /);
  assert.match(urls[0], /is_pano=true&limit=500/);
});

test("DM geen sequence -> fallback blijft curated wegfoto", async () => {
  const start = pano.indexOf("const PANO_ANKERS=");
  const end = pano.indexOf("\n\n\n// Ronde AZ:", start);
  // DN: cooldown-helpers staan vóór fetchPanoDeck; meeknippen.
  const helpers = pano.slice(pano.indexOf("// ---------- DN:"),
    pano.indexOf("async function fetchPanoDeck"));
  const code = helpers + pano.slice(start, end);
  const distKm = () => 1;
  const fetchMock = async () => ({ ok: true, json: async () => ({ data: [
    { id: "los", is_pano: true, sequence_id: "s1", captured_at: 1,
      computed_geometry: { coordinates: [5.1, 52.09] }, creator: { username: "t" } }
  ] }) });
  const fn = new Function("distKm", "mapillaryToken", "streetviewRoute", "fetch",
    code + ";return{mapillaryDeck}");
  const { mapillaryDeck } = fn(distKm, () => "tok", () => "mapillary", fetchMock);
  const deck = await mapillaryDeck([{ name: "Buyskade, Amsterdam", lat: 52.38, lon: 4.88, img: "x" }], {}, "nl");
  assert.equal(deck[0].mapillaryId, undefined);
  assert.equal(deck[0].name, "Buyskade, Amsterdam");
});
