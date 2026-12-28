import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script } from "node:vm";
import worker from "../src/index.js";

const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");
const pano = lees("feesthal-pano.js");
const rondeJ = lees("feesthal-ronde-j.js");
const rondeY = lees("feesthal-ronde-y.js");

test("ronde-y client geserveerd, versie at", async () => {
  const res = await worker.fetch(new Request("https://feesthal.test/ronde-y.js"), {}, {});
  const js = await res.text();
  new Script(js.replace(/^var __name.*$/m, ""));
  assert.match(js, /ryStijl/);
  const pagina = await (await worker.fetch(new Request("https://feesthal.test/"), {}, {})).text();
  assert.match(pagina, /\/ronde-y\.js\?v=20261228aw/);
});

test("geo: klok start pas als foto geladen is, kapotte foto overslaan", () => {
  assert.match(pano, /klokGestart:false,laadTot:startedAt\+15000/);
  assert.match(pano, /p\.type==="panoGeladen"/);
  assert.match(pano, /send\("panoGeladen"\)/);
  assert.match(pano, /de klok start zodra het beeld er is/);
  assert.match(pano, /p\.type==="panoFotoKapot"/);
  assert.match(pano, /Foto kapot\? Sla over/);
  assert.match(pano, /5000 geo-punten = 1000 avondpunten/);
});

test("beginnersbanner per rol/fase", () => {
  assert.match(rondeJ, /Houd je kaart ingedrukt en onthoud wat erop staat/);
  assert.match(rondeJ, /Jij bent aan de beurt: geef één hintwoord/);
  assert.match(rondeJ, /tik een ander om te wijzigen/);
  assert.match(rondeY, /van \$2 klaar/);
  assert.match(rondeY, /--lq-kaart/);
});
