import { fileURLToPath } from "node:url";
// Ronde F (scriptversie aa): landenthema's naast kleurthema's,
// meer punt-eenheden, audit-fixes (thema-voorkeur niet meer
// overschreven, podium count-up bevriest niet, geluid-mute vers,
// ingestelde rondes gerespecteerd, echte totalen in koppen).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const lees = p => readFileSync(wortel + p, "utf8");
const liquid = lees("src/onderdelen/feesthal-liquid.js");
const feest = lees("src/onderdelen/feesthal-feest.js");
const ux = lees("src/onderdelen/feesthal-ux.js");
const alles = lees("src/onderdelen/feesthal-alles.js");
const verbeter = lees("src/onderdelen/feesthal-verbeter.js");
const kop = lees("src/onderdelen/00-kop.js");
const eindblok = lees("src/onderdelen/feesthal-eindblok.js");

const LANDEN = ["nl", "de", "il", "be", "fr", "it", "es", "eng", "us", "br", "jp", "gr", "se", "ie", "ua"];
const KLEUREN = ["oranje", "paars", "ijs", "groen", "roze", "goud"];
const FEESTDAGEN = ["kerst", "sinterklaas", "pasen", "koningsdag", "oudennieuw"];

test("landenthema's: 15 landen naast 6 kleuren, elk met eigen CSS-vars", () => {
  for (const id of [...KLEUREN, ...LANDEN]) {
    assert.ok(liquid.includes(`id:"${id}"`), "thema " + id);
    if (id !== "oranje")
      assert.ok(liquid.includes(`[data-liquid-thema="${id}"]`), "CSS-vars " + id);
  }
  for (const id of LANDEN)
    assert.match(liquid, new RegExp(`id:"${id}",naam:"[^"]+",a:"#[0-9a-f]{6}",b:"#[0-9a-f]{6}",groep:"land"`, "i"),
      "land met vlagnaam en kleuren: " + id);
  assert.ok(liquid.includes("🇳🇱 Nederland") && liquid.includes("🇩🇪 Duitsland")
    && liquid.includes("🇮🇱 Israël"), "Franks landen erbij");
  assert.ok(liquid.includes("🎨 Sfeerthema's") && liquid.includes("🌍 Landthema's"),
    "groepskoppen in de kiezer");
  assert.ok(liquid.includes('!t.groep') && liquid.includes('t.groep==="land"')
    && liquid.includes('t.groep==="feestdag"'), "kiezer groepeert kleuren, landen en feestdagen");
  assert.ok(liquid.includes('neon:"paars"'), "oude thema-ids blijven migreren");
  assert.ok(liquid.includes('class="lq-vlag"'), "echte vlagpreview bij landenthema's");
  assert.ok(liquid.includes('vlagType:"eng"') && liquid.includes('vlagType:"br"'),
    "vlaggen met eigen herkenbare symbolen");
});

test("feestdagthema's: kleurpalet, filter en groep", () => {
  for (const id of FEESTDAGEN) {
    assert.ok(liquid.includes(`id:"${id}"`), "feestdag " + id);
    assert.ok(liquid.includes(`[data-liquid-thema="${id}"]`), "eigen appkleuren " + id);
  }
  assert.ok(liquid.includes('data-lq-filter="feestdag"'), "feestdagfilter");
  assert.ok(liquid.includes('data-lq-groep-kop="feestdag"'), "eigen feestdaggroep");
});

test("punt-eenheden: 28 opties incl. turf, server-whitelist gelijk aan client", () => {
  const keys = feest.match(/const CUR_KEYS=\[([^\]]+)\]/)[1]
    .split(",").map(s => s.trim().replaceAll('"', ""));
  assert.ok(keys.length >= 28, "minstens 28 eenheden, nu " + keys.length);
  for (const k of ["bitter", "oliebol", "frikandel", "EUR", "turf", "eierbal", "haring"])
    assert.ok(keys.includes(k), "eenheid " + k);
  for (const k of keys) {
    assert.ok(feest.includes(`value="${k}"`), "optie in keuzelijst: " + k);
    assert.ok(new RegExp(`(^|\\s)${k}:\\{p:`).test(feest), "koers voor " + k);
  }
  assert.ok(feest.includes("curVoorbeeld"), "voorbeeld-omrekening bij de keuze");
  assert.ok(feest.includes('".score,.podium-points,.lq-score"'),
    "tafel-score doet mee aan omrekening");
  assert.ok(feest.includes('el.querySelector?.("span")'),
    "convert bevriest podium count-up niet meer");
});

test("audit-fixes: voorkeuren, geluid, rondes, koppen", () => {
  assert.ok(ux.includes("thema:vers.thema||pref.thema"),
    "ux overschrijft liquid-thema niet meer met oude kopie");
  assert.ok(alles.includes('localStorage.getItem("feesthal-mute")==="1")return'),
    "geluid leest mute vers, ook via Uiterlijk uitgezet");
  assert.ok(verbeter.includes("n>=(g.total||ROUNDS[g.id])")
    && verbeter.includes("g.round+1>=(g.total||ROUNDS.pano)"),
    "auto-doorgaan respecteert ingestelde rondes");
  assert.ok(kop.includes("(g.total||8)") && kop.includes("(g.total||5)"),
    "koppen tonen echt rondetotaal");
  assert.ok(!ux.includes("16 spellen"), "geen verouderd spellenaantal");
});

test("scriptversie aa overal", () => {
  assert.ok(eindblok.includes("20261230dc"));
  assert.ok(!eindblok.includes("20261228z\""), "geen oude versie meer");
});

test("geo: 89 gecontroleerde buitenplekken, werkende thumb-breedtes", () => {
  const pano = lees("src/onderdelen/feesthal-pano.js");
  const imgs = pano.match(/"img": "[^"]+"/g) || [];
  assert.equal(imgs.length, 89, "76 + 13 NL-plekken ronde N (Panoramax/Commons)");
  assert.ok(imgs.every(i => i.includes("/1920px-") || i.includes("sd.jpg")),
    "Wikimedia 1920px of Panoramax sd.jpg");
  assert.ok(pano.includes('replace("/1920px-","/1280px-")'),
    "kleine startversie 1280px");
  assert.equal((pano.match(/"regio": "nl"/g) || []).length, 26, "26 NL-plekken");
  assert.ok(pano.includes("Vondelpark, Amsterdam")
    && pano.includes("Erasmusbrug"), "nieuwe NL-plekken erbij");
});
