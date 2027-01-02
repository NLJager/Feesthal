import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const pano = fs.readFileSync(new URL("../src/onderdelen/feesthal-pano.js", import.meta.url), "utf8");

const distKm = (a, b) => {
  const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const shuffle = a => a.slice().sort(() => Math.random() - 0.5);

// Serverblok: ankers + cooldown-helpers + sequence-keuze + deck.
function server(fetchMock) {
  const start = pano.indexOf("const PANO_ANKERS=");
  const end = pano.indexOf("\n\n\n// Ronde AZ:", start);
  const helpers = pano.slice(pano.indexOf("// ---------- DN:"),
    pano.indexOf("async function fetchPanoDeck"));
  const code = helpers + pano.slice(start, end);
  const fn = new Function("distKm", "mapillaryToken", "streetviewRoute", "fetch",
    code + ";return{mapillaryDeck,mapillaryWegBeeld,panoAnker,panoSleutels,"
    + "panoVermijdParse,panoGewogenKeuze,PANO_ANKERS,PANO_OFFSET}");
  return fn(distKm, () => "tok", () => "mapillary", fetchMock);
}
// Eén weg-sequence: n beelden op een rij vanaf (lat,lon).
function sequence(id, lat, lon, n = 20) {
  const uit = [];
  for (let i = 0; i < n; i++) uit.push({
    id: id + "-" + i, is_pano: true, sequence_id: id, captured_at: 1000 + i,
    computed_geometry: { coordinates: [lon + i * 0.0002, lat + i * 0.00005] },
    creator: { username: "tester" }
  });
  return uit;
}
const item = (naam = "Buyskade, Amsterdam") =>
  ({ name: naam, lat: 52.377, lon: 4.871, img: "foto-" + naam, regio: "nl", niveau: 2 });

test("DN vermijdlijst blokkeert sequence, beeld én buurt", async () => {
  const beelden = [...sequence("oud", 52.09, 5.10), ...sequence("vers", 52.30, 5.60)];
  const { mapillaryDeck } = server(async () => ({ ok: true, json: async () => ({ data: beelden }) }));
  // Alleen de sequence-sleutel van "oud" is bekend:
  let deck = await mapillaryDeck([item()], {}, "nl", ["s:oud"]);
  assert.equal(deck[0].mapillarySequenceId, "vers");
  // Alleen een coördinaat in de buurt van "oud":
  deck = await mapillaryDeck([item()], {}, "nl", ["c:52.090,5.101"]);
  assert.equal(deck[0].mapillarySequenceId, "vers");
  // Alleen beeld-ids van het middelste deel van "oud":
  const ids = Array.from({ length: 12 }, (_, i) => "m:oud-" + (4 + i));
  deck = await mapillaryDeck([item()], {}, "nl", ids);
  assert.equal(deck[0].mapillarySequenceId, "vers");
});

test("DN deck zonder herhaling: zelfde aanbod = fallback, geen duplicaat", async () => {
  const beelden = sequence("enige", 52.09, 5.10);
  const { mapillaryDeck } = server(async () => ({ ok: true, json: async () => ({ data: beelden }) }));
  const deck = await mapillaryDeck(
    [item("A, Amsterdam"), item("B, Utrecht"), item("C, Leiden"),
     item("D, Zwolle"), item("E, Emmen")], {}, "nl", []);
  const ids = deck.map(x => x.mapillaryId).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, "geen dubbel beeld in deck");
  assert.equal(ids.length, 1, "alleen ronde 1 krijgt de enige sequence, rest fallback-foto");
  const seqs = deck.map(x => x.mapillarySequenceId).filter(Boolean);
  assert.equal(new Set(seqs).size, seqs.length);
});

test("DN tussen spellen nooit precies dezelfde plek", async () => {
  const beelden = [...sequence("plekA", 52.09, 5.10), ...sequence("plekB", 52.30, 5.60),
    ...sequence("plekC", 51.90, 4.50)];
  const { mapillaryDeck, panoSleutels } = server(
    async () => ({ ok: true, json: async () => ({ data: beelden }) }));
  const spel1 = await mapillaryDeck([item()], {}, "nl", []);
  assert.ok(spel1[0].mapillaryId);
  // Sleutels zoals kamer (geoGezien) en host-telefoon ze bewaren:
  const vermijd = panoSleutels(spel1[0]);
  assert.ok(vermijd.some(k => k.startsWith("m:")));
  assert.ok(vermijd.some(k => k.startsWith("s:")));
  assert.ok(vermijd.some(k => k.startsWith("c:")));
  for (let i = 0; i < 10; i++) {
    const spel2 = await mapillaryDeck([item()], {}, "nl", vermijd);
    assert.notEqual(spel2[0].mapillaryId, spel1[0].mapillaryId);
    assert.notEqual(spel2[0].mapillarySequenceId, spel1[0].mapillarySequenceId);
    assert.ok(distKm(spel1[0], spel2[0]) >= 1.5, "ook niet dezelfde buurt");
  }
});

test("DN anker-offset groter en buiten centrum", async () => {
  const anker = { naam: "Zwolle", lat: 52.516, lon: 6.083 };
  const centra = [];
  const { mapillaryWegBeeld, PANO_OFFSET } = server(async (url) => {
    const bbox = decodeURIComponent(url.match(/bbox=([^&]+)/)[1]).split(",").map(Number);
    centra.push({ lon: (bbox[0] + bbox[2]) / 2, lat: (bbox[1] + bbox[3]) / 2 });
    return { ok: true, json: async () => ({ data: sequence("weg", 52.55, 6.10) }) };
  });
  assert.ok(PANO_OFFSET.nl[0] >= 1200 && PANO_OFFSET.nl[1] >= 6000);
  const ctx = { sleutels: new Set(), punten: [], ankers: new Set() };
  for (let i = 0; i < 25; i++) await mapillaryWegBeeld(anker, "tok", ctx, "nl");
  for (const c of centra) {
    const d = distKm(anker, c);
    assert.ok(d >= 1.15 && d <= 6.1, "zoekcentrum " + d.toFixed(2) + " km van centrum");
  }
});

test("DN startpunt varieert binnen de sequence", async () => {
  const { mapillaryWegBeeld } = server(async () =>
    ({ ok: true, json: async () => ({ data: sequence("weg", 52.09, 5.10) }) }));
  const ctx = { sleutels: new Set(), punten: [], ankers: new Set() };
  const ids = new Set();
  for (let i = 0; i < 40; i++)
    ids.add((await mapillaryWegBeeld({ naam: "X", lat: 52.09, lon: 5.10 }, "tok", ctx, "nl")).id);
  assert.ok(ids.size >= 4, "niet altijd exact hetzelfde beeld: " + [...ids].join(","));
});

test("DN sequence-keuze: weg buiten centrum weegt zwaarder dan centrumstraat", () => {
  const { panoGewogenKeuze } = server(async () => ({ ok: true, json: async () => ({ data: [] }) }));
  const centrum = { beeld: { id: "centrum" }, gewicht: 0.25 };
  const buiten = { beeld: { id: "buiten" }, gewicht: 8.25 };
  assert.equal(panoGewogenKeuze([centrum, buiten], 0.5).beeld.id, "buiten");
  assert.equal(panoGewogenKeuze([centrum, buiten], 0.01).beeld.id, "centrum",
    "centrum op straat blijft mogelijk");
});

test("DN anker-cooldown: recente ankers worden overgeslagen", () => {
  const { panoAnker, PANO_ANKERS, panoVermijdParse } = server(
    async () => ({ ok: true, json: async () => ({ data: [] }) }));
  const alle = new Set(PANO_ANKERS.nl.map(a => a[0].toLowerCase()));
  alle.delete("klazienaveen");
  for (let i = 0; i < 20; i++)
    assert.equal(panoAnker("nl", null, alle).naam, "Klazienaveen");
  // Anker-blokkade is zacht: alleen de staart van de lijst telt.
  const oud = panoVermijdParse(["a:zwolle",
    ...Array.from({ length: 50 }, (_, i) => "c:52.0" + i + ",5.100")]);
  assert.ok(!oud.ankers.has("zwolle"), "oud anker mag weer");
  const vers = panoVermijdParse([
    ...Array.from({ length: 50 }, (_, i) => "c:52.0" + i + ",5.100"), "a:zwolle"]);
  assert.ok(vers.ankers.has("zwolle"), "recent anker geblokkeerd");
});

test("DN fallback-deck mijdt buurt van recente coördinaten", async () => {
  const start = pano.indexOf("const PANO_STRAAT_NAMEN");
  const end = pano.indexOf("// ---------- Gratis echte Street View", start);
  const helpers = ""; // helpers zitten al in het geknipte blok
  const plekken = pano.slice(pano.indexOf("const PANO_PLEKKEN="),
    pano.indexOf("// Straatbeelden zijn bewust"));
  const fn = new Function("distKm", "shuffle",
    plekken + pano.slice(start, end) + helpers + ";return{fetchPanoDeck}");
  const { fetchPanoDeck } = fn(distKm, shuffle);
  // Recent in Amsterdam geweest: geen Amsterdamse fallback-foto.
  const deck = await fetchPanoDeck(5, "nl", "normaal", ["c:52.379,4.873"]);
  assert.equal(deck.length, 5);
  for (const x of deck)
    assert.ok(distKm(x, { lat: 52.379, lon: 4.873 }) >= 1.5, x.name);
  assert.equal(new Set(deck.map(x => x.img)).size, 5);
});

test("DN geen extra dataverkeer: compact in start-bericht, geen polling", () => {
  assert.match(pano, /\.slice\(0,240\)/, "host-lijst tot 240 compacte sleutels");
  assert.match(pano, /slice\(-400\)/, "kamergeheugen tot 400 sleutels");
  assert.match(pano, /fhGeoGezienV2/, "eigen lange lokale lijst");
  assert.match(pano, /DN_MAX=240/);
  const dnClient = pano.slice(pano.indexOf("// DN: host-cooldown"),
    pano.indexOf("// CDN-fallbacks"));
  assert.ok(!dnClient.includes("setInterval"), "geen polling toegevoegd");
  assert.match(dnClient, /gameId==="pano"/, "alleen bestaande start-bericht");
  const deckBlok = pano.slice(pano.indexOf("async function mapillaryDeck"),
    pano.indexOf("\n\n\n// Ronde AZ:"));
  assert.ok(!deckBlok.includes("Promise.all"), "sequentieel met gedeelde context");
});
