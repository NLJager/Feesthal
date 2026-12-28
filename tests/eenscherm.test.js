// Eén-scherm-UI (scriptversie n): elke pagina/staat past binnen één
// telefoonscherm (100dvh), zonder paginascroll, op 360x740 en 390x844.
// Deze tests borgen de layout-contracten per scherm/staat structureel:
// app-shell, segmenten/accordeons, filters, overlays, sticky CTA's en
// dat alleen interne lijsten mogen scrollen. De echte pixelmeting is
// gedaan met headless Chromium op beide maten (zie commitbericht).
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const wortel = new URL("..", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "feesthal-eenscherm-"));
cpSync(join(wortel, "bouw.mjs"), join(tmp, "bouw.mjs"));
cpSync(join(wortel, "src/onderdelen"), join(tmp, "src/onderdelen"), { recursive: true });
cpSync(join(wortel, "src/vragen.json"), join(tmp, "src/vragen.json"));
execFileSync(process.execPath, ["bouw.mjs"], { cwd: tmp, stdio: "pipe" });
const worker = (await import(pathToFileURL(join(tmp, "src/index.js")))).default;

const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
async function haal(pad) {
  const res = await worker.fetch(new Request("https://x" + pad), env);
  assert.equal(res.status, 200, pad);
  return res.text();
}
const js = await haal("/eenscherm.js?v=20261228ab");

test("bouwvolgorde: eenscherm als laatste client-laag; versie n; route", async () => {
  const bouw = readFileSync(join(wortel, "bouw.mjs"), "utf8");
  assert.ok(bouw.indexOf("feesthal-eenscherm.js") > bouw.indexOf("feesthal-features.js"),
    "eenscherm na features");
  assert.ok(bouw.indexOf("feesthal-eenscherm.js") < bouw.indexOf("feesthal-eindblok.js"),
    "eenscherm vóór eindblok");
  const pagina = await haal("/");
  assert.ok(pagina.includes("/eenscherm.js?v=20261228ab"), "eenscherm.js met versie n");
  assert.ok(!pagina.includes("20261228m"), "geen oude scriptversie m meer");
  assert.ok(pagina.indexOf("/eenscherm.js") > pagina.indexOf("/features.js"),
    "eenscherm als laatste script");
  assert.ok(js.startsWith("var __name="), "__name-helper aanwezig");
  assert.doesNotThrow(() => new Script(js), "syntactisch geldig");
});

test("app-shell: 100dvh, pagina scrollt nooit, balken in de flow, safe-area", () => {
  assert.match(js, /height:100vh;height:100dvh;height:100svh/, "svh als fallback vóór visualViewport-meting (Opera rekent eenheden te groot)");
  assert.match(js, /html body\{[^}]*overflow:hidden!important/, "body scrollt niet");
  assert.match(js, /overscroll-behavior:none/, "geen overscroll/bounce van de pagina");
  assert.match(js, /html body main\{[^}]*overflow:hidden[^}]*display:flex;flex-direction:column/,
    "main is flexibele shell zonder scroll");
  assert.match(js, /env\(safe-area-inset-top/, "safe-area boven");
  assert.match(js, /env\(safe-area-inset-bottom/, "safe-area onder");
  assert.match(js, /\.tabs\{position:static!important[^}]*order:10/,
    "tabbalk onderaan in de flow, niet fixed/overlappend");
  assert.match(js, /#reactBar\{position:static!important[^}]*order:9/,
    "reactiebalk boven de tabs in de flow");
  assert.match(js, /\.panel\.active\{display:flex;flex-direction:column/,
    "actief paneel vult de flexibele ruimte");
  assert.match(js, /#setup,[^}]*#lobby\{flex:1 1 auto;min-height:0/,
    "setup/lobby krimpen mee in plaats van de pagina te verlengen");
});

test("alleen interne lijsten scrollen; geen andere overflow-y:auto", () => {
  const toegestaan = [
    "#avatarGrid", "#uxAvatars", "#players", "#scores", "#lbList",
    "#chatlog", "#esSpelRaster", "#ftEigenLijst", "#teamGrid",
    ".sel-rang-lijst", ".es-pod-pane.es-scroll", "#esInvite .vb-invite",
    "#uxHostSecties .setting-section", "#gameContent .players",
    "#avondPodium .players", "#allesBadges .players",
    "#setup", // veilige fallback 28-12: alleen als het echt niet past,
              // CTA's blijven sticky onderaan bereikbaar
  ];
  const regels = js.match(/[^{}]+{[^}]*overflow-y:auto[^}]*}/g) || [];
  assert.ok(regels.length >= 8, "interne lijst-scrolls aanwezig");
  for (const regel of regels) {
    const selector = regel.split("{")[0].trim();
    assert.ok(toegestaan.some(t => selector.includes(t)),
      `overflow-y:auto alleen op interne lijst, niet op: ${selector}`);
  }
  assert.match(js, /#gameContent\{[^}]*overflow:hidden!important/,
    "spelscherm zelf scrollt niet (overschrijft in-game scrollen van selectie)");
  assert.match(js, /#xBox,[^}]*#zBox\{[^}]*overflow:hidden/, "zaterdag/v4-box scrollt niet");
});

test("startscherm: karakterraster + naam + code + CTA op één scherm", () => {
  assert.match(js, /#setup \.hero\{display:none\}/, "lange hero weg, CTA-balk blijft");
  assert.match(js, /\.avatar-grid\{grid-template-columns:repeat\(5,1fr\)/,
    "20 karakters in raster van 5 kolommen");
  assert.match(js, /button\.avatar-choice\{min-height:62px/, "karaktertegels compact maar tikbaar");
  assert.match(js, /#setup #joinBox\{display:flex;align-items:center/,
    "kamercode als compacte rij");
  assert.match(js, /#selCtaBalk\{position:static/, "CTA-balk vast onderaan in de shell");
  assert.match(js, /\.brand\{flex:none;display:flex/, "compacte merkrij");
  assert.match(js, /body\[data-inroom\] \.brand\{display:none\}/, "merkrij weg in de kamer");
});

test("lobby: segmenten, chat-overlay met teller, QR-overlay, compacte avond", () => {
  for (const label of ["👥 Spelers", "🏆 Stand", "✍️ Eigen vragen"]) {
    assert.ok(js.includes(label), `segment ${label}`);
  }
  assert.match(js, /esChat/, "chat-overlay bestaat");
  assert.match(js, /\.es-overlay\{position:fixed;left:0;right:0;top:var\(--app-top,0px\);height:100dvh;height:100svh;height:var\(--app-hoogte,100svh\)/,
    "overlay vult precies het scherm");
  assert.match(js, /#chatlog\{flex:1 1 auto;min-height:0;height:auto;overflow-y:auto/,
    "alleen chatgeschiedenis scrollt intern");
  assert.match(js, /esChatBadge/, "ongelezen-teller op chatknop");
  assert.match(js, /esInvite/, "QR/deel als overlay");
  assert.match(js, /verplaatsInvite/, "bestaande QR-kaart verhuist naar overlay");
  assert.match(js, /#avondKaart \.actions\{display:flex/, "avondkeuzes naast elkaar");
  assert.match(js, /#uxKiesSpel\{flex:none/, "spelknop vast in de lobby-shell");
  assert.match(js, /body\.es-host #players\{grid-template-columns:1fr\}/,
    "host ziet spelerslijst 1 kolom (kick/overdragen past), rest 2 kolommen");
});

test("spellenbibliotheek: raster van 3 + categoriechips, hele tegel start", () => {
  assert.match(js, /#esSpelRaster\{[^}]*grid-template-columns:repeat\(3,1fr\)/,
    "compact raster van 3 kolommen");
  for (const chip of ["Alles", "🤥 Bluf", "🧠 Kennis", "⚡ Snelheid", "🎨 Creatief"]) {
    assert.ok(js.includes(chip), `filterchip ${chip}`);
  }
  for (const spel of ["bluf", "waarschijnlijk", "zeg", "quiz", "spreuk", "higher",
                      "estimate", "geo", "rekenen", "stroop", "reflex", "emoji",
                      "draw", "pano", "golf"]) {
    assert.ok(js.includes(spel + ":"), `categorie voor ${spel} (alle 16 spellen)`);
  }
  assert.match(js, /gridTemplateRows/, "rasterrijen vullen exact de beschikbare hoogte");
  assert.match(js, /\.game-tile button\{display:none\}/,
    "losse Start-knop neemt geen ruimte in; tegel zelf is de knop");
  assert.match(js, /\.ux-cat\{display:none\}/, "categoriekoppen vervangen door chips");
});

test("partyleader + uiterlijk: accordeons/segmenten in plaats van lange lijsten", () => {
  for (const label of ["🏆 Wedstrijd", "🎮 Per spel", "🧹 Klassement", "🐢 Rustig",
                       "🙋 Karakter", "🌈 Thema", "🔊 Geluid", "👑 Iedereen"]) {
    assert.ok(js.includes(label), `segment ${label}`);
  }
  assert.match(js, /segmentBalk/, "gedeelde segmentbalk-logica");
  assert.match(js, /aria-pressed/, "segmenten melden hun staat");
  assert.match(js, /#teamGrid\{[^}]*overflow-y:auto/,
    "teamindeling (12 spelers) scrollt intern");
  assert.match(js, /\.setting-row\{display:grid;grid-template-columns:1fr 1fr/,
    "instellingen naast elkaar in plaats van onder elkaar");
});

test("spelschermen: vraag/opties/timer/klaar tegelijk, CTA onderaan, media begrensd", () => {
  assert.match(js, /button\.geo-choice\{[^}]*min-height:56px/,
    "antwoordtegels ≥44px en compact");
  assert.match(js, /\.geo-choices:has\(>button:nth-child\(5\)\)\{[^}]*grid-template-columns:repeat\(3,1fr\)/,
    "veel opties (stemmen op 12 spelers) in 3 kolommen");
  assert.match(js, /\.actions\{display:flex;gap:8px;margin:auto 0 0!important\}/,
    "host-CTA's vast onderaan het spelscherm");
  assert.match(js, /#xClock/, "timers blijven groot en zichtbaar");
  assert.match(js, /\.vb-strip\{margin:0;padding:7px 11px/,
    "klaar-teller/meekijk-status compact in beeld");
  assert.match(js, /#drawCanvas\{flex:1 1 auto;min-height:120px;height:auto!important/,
    "tekenbord vult de resterende hoogte");
  assert.match(js, /#panoView\{flex:1\.15 1 0;min-height:96px/,
    "panorama begrensd in de shell");
  assert.match(js, /#panoMap\{flex:1 1 0;min-height:96px/, "kaart begrensd in de shell");
  assert.match(js, /#xGo,html body\[data-ingame\] #xWait\{flex:1 1 auto!important/,
    "reflexknop vult het scherm in plaats van vaste 200px");
  assert.match(js, /clamp\(18px,5\.6vw,25px\)/, "vraagtypografie schaalt mee (clamp)");
  assert.match(js, /es-groot-prompt/, "emoji/stroop-prompt begrensd");
});

test("podium: top-3 compact, Ranglijst/Stemmen-segmenten, CTA zichtbaar", () => {
  assert.match(js, /🏆 Ranglijst/, "ranglijst-segment");
  assert.match(js, /🗳️ Stemmen/, "stem-segment");
  assert.match(js, /podiumInrichten/, "podium wordt heringedeeld na render");
  assert.match(js, /#esPodiumCta:has\(>button:not\(\.hidden\)\)\{display:flex\}/,
    "doorgaan-CTA alleen zichtbaar als er een knop is, altijd onderaan");
  assert.match(js, /\.podium-col:nth-child\(2\) \.podium-step\{height:62px\}/,
    "podiumtrappen compact");
  assert.match(js, /\.meer-grid\{grid-template-columns:repeat\(3,1fr\)/,
    "stemgrid 16 spellen in 3 kolommen");
  assert.match(js, /\.sel-rang-lijst\{[^}]*overflow-y:auto/,
    "volledige ranglijst scrollt intern, top-3 blijft staan");
});

test("tikdoelen blijven ≥44px in de compacte shell", () => {
  const maten = [
    [/button\.tab\{min-height:52px/, "tabs 52px"],
    [/#reactBar button\{min-height:48px/, "reacties/chat 48px"],
    [/\.es-segment button\{[^}]*min-height:48px/, "segmenten 48px"],
    [/button\.ux-swatch\{width:48px;height:48px/, "swatches 48px"],
    [/\.meer-grid button\{min-height:46px/, "stemknoppen 46px"],
    [/\.vb-mini\{min-width:44px;min-height:44px\}/, "host-mini's 44px"],
    [/#backLobby,html body #pauzeKnop\{min-height:44px/, "terug/pauze 44px"],
    [/#selCtaBalk button\{min-height:56px/, "start/join-CTA 56px"],
  ];
  for (const [re, naam] of maten) assert.match(js, re, naam);
});

test("echte telefoon met browserbalken: CTA's nooit afgesneden (Frank 28-12)", () => {
  assert.match(js, /height:100vh;height:100dvh;height:100svh/,
    "body-hoogte eindigt op svh, niet dvh");
  assert.ok(!/height:100svh;height:100dvh/.test(js),
    "dvh mag svh nergens meer overschrijven");
  assert.match(js, /\.es-overlay\{[^}]*height:100dvh;height:100svh/,
    "overlays ook svh als eindwaarde");
  assert.match(js, /#setup\{overflow-y:auto/,
    "fallback: middengebied scrollt intern als het ooit te hoog is");
  assert.match(js, /visualViewport/,
    "echte zichtbare hoogte meten via visualViewport (Opera rekent svh te groot)");
  assert.match(js, /--app-hoogte/,
    "gemeten hoogte in CSS-variabele --app-hoogte");
  assert.match(js, /height:var\(--app-hoogte,100svh\)/,
    "shell gebruikt gemeten hoogte, svh alleen als fallback");
  assert.match(js, /visualViewport\?\.addEventListener\?\.\("resize"/,
    "hermeten bij resize (balken/toetsenbord)");
  assert.match(js, /#selCtaBalk\{position:fixed;left:10px;right:10px/,
    "CTA-balk fixed onderaan binnen gemeten hoogte, nooit onder de vouw");
  assert.match(js, /#setup\{padding-bottom:76px\}/,
    "ruimte onder startinhoud zodat fixed CTA niets afdekt");
  assert.match(js, /\.es-karakterkaart\{[^}]*min-height:min-content/,
    "karakterkaart krimpt niet onder zijn inhoud");
  assert.match(js, /@media \(max-height:700px\)/,
    "compacte regels voor kleine viewports (360x640/390x700 met balken)");
  assert.match(js, /@media \(max-height:600px\)/,
    "extra compact onder 600px hoogte");
  assert.match(js, /#avatarGrid\{overflow-x:hidden/,
    "geen verdwaalde horizontale scrollbalk onder karakterraster");
  assert.match(js, /\.avatar-grid\{grid-template-rows:repeat\(4,minmax\(0,1fr\)\)/,
    "karakterraster vult de hoogte, geen lege ruimte");
  assert.match(js, /\.game-art\{aspect-ratio:1;display:grid;place-items:center/,
    "emoji-icoon op spelkaart rond en gecentreerd");
  assert.match(js, /#cbSnd,html body #vbTril\{background:#3a2a16!important/,
    "geluid/tril-knoppen zichtbaar, niet vaag grijs");
});
