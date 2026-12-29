import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const lees = f => readFileSync(new URL("../src/onderdelen/" + f, import.meta.url), "utf8");

// Ronde BH: DO-zuinig na parallel onderzoek (29-12).
test("bh: reconnect begrensd, geen eindeloze storm", () => {
  const kop = lees("00-kop.js");
  assert.match(kop, /__fhPogingen/);
  assert.match(kop, /__fhPogingen>8\?300000/);
  assert.match(kop, /document\.hidden/);
});
test("bh: tekenlijn-save coalesced, chat-throttle ruimer", () => {
  assert.match(lees("feesthal-ronde-o.js"), /__roLijnSaveAt/);
  assert.match(lees("feesthal-fix.js"), /<900\)return/);
});
test("bh: geen JSON-ping, Henk/LB rustiger, tv-retry begrensd", () => {
  assert.doesNotMatch(lees("feesthal-ronde-ar.js"), /send\(JSON\.stringify\(\{type:"ping"\}\)\)/);
  assert.match(lees("feesthal-ronde-z.js"), /\},90000\);/);
  assert.match(lees("feesthal-alles.js"), /refreshLB,900000/);
  assert.match(lees("feesthal-ronde-c.js"), /__rcTvPogingen/);
});
test("bh: alarm-cache na succes + toekomstig moment blijft", () => {
  const bg = lees("feesthal-ronde-bg.js");
  assert.match(bg, /getAlarm\(\)/);
  assert.match(bg, /__bgPogingen>5\?\(toekomst\[0\]\|\|null\)/);
  assert.doesNotMatch(lees("feesthal-ronde-bb.js"), /__bbSaveSleutel=sleutel/);
});
