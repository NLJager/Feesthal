// Liquid UI-ronde (scriptversie p, Frank 28-12): geen vink bij
// gekozen karakter + grotere karakters op startscherm, lobby als
// echte tafel waar scrollen mag met vaste balken, volledige
// kleurthema's die het hele UI omkleuren, liquid-glass stijl.
// Spelschermen blijven één scherm zonder scrollen.
// Vervolgfix (scriptversie q, echte-browser controle): balken
// echt fixed binnen gemeten hoogte, geen bovenbalk-overlap,
// stoel-labels buiten het blad, preview eigen kleuren, thema-
// gloed/kaarten kleuren echt mee (ongeldige var+hexalpha weg),
// sterker liquid glass, CTA-marge onderaan.
// Kleine vervolgfixes (scriptversie s): Uiterlijk-karakterraster
// binnen de kaart, reactiebalk altijd themakleur, hostlabel
// zonder losse "pt"-afbreking, nette lobby-laadstatus.
import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const wortel = fileURLToPath(new URL("..", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "feesthal-liquid-"));
cpSync(join(wortel, "bouw.mjs"), join(tmp, "bouw.mjs"));
cpSync(join(wortel, "src/onderdelen"), join(tmp, "src/onderdelen"), { recursive: true });
execFileSync(process.execPath, ["bouw.mjs"], { cwd: tmp, stdio: "pipe" });
const worker = (await import(pathToFileURL(join(tmp, "src/index.js")))).default;
const env = { ROOMS: { idFromName: () => "GLOBAL", get: () => ({ fetch: async () => new Response("{}") }) } };
async function haal(pad) {
  const res = await worker.fetch(new Request("https://x" + pad), env);
  assert.equal(res.status, 200, pad);
  return res.text();
}
const js = await haal("/liquid.js?v=20261230dc");
const polish = readFileSync(join(wortel, "src/onderdelen/feesthal-ronde-al.js"), "utf8");

test("bouwvolgorde: liquid als allerlaatste client-laag; versie s; route", async () => {
  const bouw = readFileSync(join(wortel, "bouw.mjs"), "utf8");
  assert.ok(bouw.indexOf("feesthal-liquid.js") > bouw.indexOf("feesthal-plezier.js"));
  assert.ok(bouw.indexOf("feesthal-liquid.js") < bouw.indexOf("feesthal-eindblok.js"));
  const pagina = await haal("/");
  assert.ok(pagina.includes("/app.js?v=20261230dc"));
  assert.ok(!pagina.includes("20261228q"), "geen oude scriptversie r meer");
  assert.ok(pagina.includes("/app.js?v=20261230dc"),"bundel in pagina, lagenvolgorde in ronde-cs");
  assert.ok(js.startsWith("var __name="), "__name-helper aanwezig");
  assert.doesNotThrow(() => new Script(js), "syntactisch geldig");
});

test("startscherm: geen vink bij gekozen karakter, karakters groter", () => {
  assert.match(js, /#setup button\.avatar-choice\.selected::after\{content:none!important/,
    "vink-badge weg op startscherm");
  assert.match(js, /#setup \.avatar-choice \.portrait\{width:clamp\(42px/,
    "karakterportretten groter");
  assert.match(js, /#setup button\.avatar-choice\{min-height:78px/,
    "karaktertegels groter");
  assert.match(js, /#setup button\.avatar-choice\.selected\{[^}]*0 0 0 3px #fff/,
    "selectie blijft onmiskenbaar via ring");
});

test("lobby scrollt, spelscherm niet, balken blijven bereikbaar", () => {
  assert.match(js, /\[data-inroom\]:not\(\[data-ingame\]\) #lobby\{[^}]*overflow-y:auto!important/,
    "lobby mag scrollen (Frank expliciet)");
  assert.ok(!/\[data-ingame\] #lobby\{[^}]*overflow-y:auto/.test(js),
    "in-game geen lobby-scroll; spelscherm blijft één scherm");
  assert.match(js, /#lbList,[\s\S]{0,300}overflow:visible!important/,
    "klassement volledig zichtbaar in scrollgebied, niet afgesneden");
  assert.match(js, /\.player-name\{[^}]*white-space:normal!important/,
    "namen niet afkappen");
  assert.match(js, /\[data-inroom\] \.tabs,html body\[data-inroom\] #reactBar\{\s*position:fixed!important/,
    "reactie- en tabbalk echt fixed, niet in de scroll-flex");
  assert.match(js, /\.tabs\{height:58px[^}]*top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 64px\)\}/,
    "tabbalk fixed binnen gemeten app-hoogte");
  assert.match(js, /#reactBar\{height:54px[^}]*top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 124px\)\}/,
    "reactiebalk fixed boven tabbalk binnen gemeten app-hoogte");
  assert.match(js, /padding-bottom:calc\(var\(--lq-balken-hoogte,124px\) \+ 16px\)/,
    "scrollcontent heeft padding onder de vaste balken");
  assert.match(js, /\[data-ingame\] \.tabs\{display:none!important\}/,
    "tabbalk weg in spel, reactiebalk blijft");
  assert.match(js, /\[data-ingame\] #reactBar\{\s*top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100svh\) - 60px\)\}/,
    "reactiebalk in spel fixed onderaan");
  assert.match(js, /main\.appendChild\(tabs\)/, "tabbalk uit scrollgebied gehaald");
  assert.match(js, /main\.appendChild\(react\)/, "reactiebalk uit scrollgebied gehaald");
  assert.match(js, /body:not\(\[data-inroom\]\) \.tabs\{display:none!important\}/,
    "geen tabbalk op startscherm");
});

test("geen bovenbalk-overlap: hero buiten scrollgebied, scroll-padding", () => {
  assert.match(js, /hero\.id="lqLobbyKop"/, "code/Deel/Verlaten-rij gemarkeerd");
  assert.match(js, /main\.insertBefore\(hero,lobby\)/,
    "hero vast in shell boven het scrollgebied");
  assert.match(js, /#lqLobbyKop\{flex:none/, "hero krimpt/scrollt niet mee");
  assert.match(js, /scroll-padding-top:10px/, "scrollgebied begint onder bovenbalk");
  assert.match(js, /scroll-margin-top:10px/, "koppen nooit onder bovenbalk");
  assert.match(js, /\[data-ingame\] #lqLobbyKop\{display:none!important\}/,
    "hero weg in spel");
});

test("echte lobby: tafel met stoelen, kroon, vrije stoelen, deel/QR", () => {
  for (const stuk of ["lqTafelKaart", "lqTafelBlad", "lq-stoel", "lq-kroon",
    "Vrije stoel", "Aan tafel", "lqTafelDeel", "tekenTafel", "stoelPositie"]) {
    assert.ok(js.includes(stuk), stuk + " aanwezig");
  }
  assert.match(js, /Math\.min\(12,Math\.max\(6,spelers\.length\+2\)\)/,
    "stoelen tot 12, lege stoelen als uitnodiging");
  assert.match(js, /p\.host\?"Partyleader/, "host herkenbaar aan tafel");
  assert.match(js, /p\.connected\?"Aan tafel":"Even weg"/, "klaar/online-status zichtbaar");
  // Stoel-labels volledig buiten het blad, leesbaar, ook bij 12 spelers
  assert.match(js, /#lqTafelBlad\{position:absolute;left:22%;right:22%;top:24%;bottom:24%/,
    "tafelblad kleiner dan stoelenkring");
  assert.match(js, /return\[50\+36\.5\*Math\.cos\(hoek\),50\+34\*Math\.sin\(hoek\)/,
    "stoelenkring binnen de kaart, labels niet afgesneden (Frank screenshot)");
  assert.match(js, /\.lq-stoel\.lq-boven\{flex-direction:column-reverse\}/,
    "bovenste stoelen: label boven portret, buiten blad");
  assert.match(js, /if\(sin<-0\.3\)stoel\.classList\.add\("lq-boven"\)/,
    "bovenste helft krijgt label erboven");
  assert.match(js, /\.lq-label\{[^}]*background:rgba\(10,6,2,\.62\)/,
    "label in donkere pill met contrast");
  assert.match(js, /class="lq-label"><div class="lq-naam">/,
    "naam + subtekst samen in label-pill");
  assert.match(js, /#lqTafel\.lq-veel \.lq-portret\{width:44px/,
    "bij veel spelers compacter, geen overlap");
  assert.match(js, /tafel\.classList\.toggle\("lq-veel",stoelen>8\)/,
    "compacte modus vanaf 9 stoelen tot 12");
  assert.match(js, /\.lq-naam\{[^}]*overflow-wrap:anywhere/,
    "lange namen breken netjes in de pill");
});

test("volledige thema's kleuren hele UI om, oude accentkeuze weg", () => {
  for (const id of ["oranje", "paars", "ijs", "groen", "roze", "goud"]) {
    assert.ok(js.includes(`id:"${id}"`), "thema " + id);
    if (id !== "oranje") {
      assert.ok(js.includes(`[data-liquid-thema="${id}"]`), "CSS-vars voor " + id);
    }
  }
  assert.match(js, /--lq-a:#ff8c1a/, "oranje is standaard");
  assert.match(js, /background:[\s\S]{0,200}var\(--lq-gloed-a\)/,
    "achtergrond-gloed volgt thema");
  assert.ok(!/var\(--lq-[a-z]+\)[0-9a-f]{2}\b/.test(js),
    "geen ongeldige var+hexalpha meer (dat maakte alles zwart)");
  // Elk thema: eigen gloed- en kaarttint-vars, dus achtergrond én
  // kaarten kleuren zichtbaar mee (niet alleen accenten)
  for (const id of ["paars", "ijs", "groen", "roze", "goud"]) {
    const blok = js.match(new RegExp(
      `\\[data-liquid-thema="${id}"\\]\\{[^}]*\\}`))?.[0] || "";
    assert.match(blok, /--lq-gloed-a:rgba\(/, id + " eigen achtergrond-gloed");
    assert.match(blok, /--lq-kaart:rgba\(/, id + " eigen kaarttint");
    assert.match(blok, /--lq-bg1:#/, id + " eigen achtergrondbasis");
    assert.match(blok, /--lq-tafel-a:rgba\(/, id + " eigen tafelkleur");
  }
  assert.match(js, /--lq-gloed-a:rgba\(255,140,26,\.62\)/,
    "oranje standaard-gloed");
  assert.match(js, /\.card,[^}]*background:linear-gradient\(150deg,rgba\(255,255,255,\.2\),var\(--lq-kaart\)/,
    "kaarten getint met themakleur");
  assert.match(js, /button:not\(\.avatar-choice\)[\s\S]{0,300}var\(--lq-b\)/,
    "knoppen volgen thema");
  assert.match(js, /data-lq-thema/, "thema-keuze met preview in Uiterlijk");
  assert.match(js, /lq-mini/, "preview-mock in themakaart");
  assert.match(js, /accenten\.style\.display="none"/,
    "oude alleen-knopkleur-keuze vervangen");
  assert.match(js, /localStorage\.setItem\("feesthal-voorkeuren"/,
    "thema onthouden per toestel");
  assert.match(js, /neon:"paars"/, "oude thema-ids gemigreerd");
});

test("thema-preview: eigen kleuren per kaart, los van actief thema", () => {
  assert.match(js, /style="--lq-eigen-a:\$\{t\.a\};--lq-eigen-b:\$\{t\.b\}"/,
    "elke kaart draagt eigen themakleuren inline");
  assert.match(js, /button\.lq-thema\{[^}]*background:linear-gradient\(150deg,var\(--lq-eigen-a\),var\(--lq-eigen-b\)\)!important/,
    "previewkaart in eigen kleur");
  assert.match(js, /i\.lq-mini-knop\{[^}]*background:linear-gradient\(90deg,var\(--lq-eigen-a\),var\(--lq-eigen-b\)\)!important/,
    "previewbalk in eigen kleur, niet actief thema");
  assert.match(js, /i\.lq-mini-accent\{background:var\(--lq-eigen-b\)!important\}/,
    "accentbalk in eigen kleur");
  assert.match(js, /:not\(\.lq-thema\)\{/,
    "primaire-knopregel overschrijft previewkaarten niet");
  assert.match(js, /button:not\(\.avatar-choice\)[^\n]*:not\(\.lq-thema\)\{/,
    "alle :not() op één regel, geen descendant-combinator in knoppen");
  assert.match(js, /button\.lq-thema\.gekozen\{\s*background:linear-gradient\(150deg,var\(--lq-eigen-a\)/,
    "ook gekozen previewkaart houdt eigen kleur");
  for (const [a, b] of [["#ff8c1a", "#e85d04"], ["#a855f7", "#6d28d9"],
    ["#38bdf8", "#2563eb"], ["#34d399", "#059669"],
    ["#f472b6", "#db2777"], ["#f5c451", "#b8860b"]]) {
    assert.ok(js.includes(`a:"${a}",b:"${b}"`), `eigen kleuren ${a}/${b}`);
  }
});

test("uiterlijk: thema's zijn filterbaar en keuze is toegankelijk", () => {
  assert.match(js, /aria-label="Filter uiterlijkthema's"/,
    "filters hebben een herkenbare groepsnaam");
  assert.match(js, /data-lq-filter="kleur"/, "sfeerthemafilter");
  assert.match(js, /data-lq-filter="land"/, "landthemafilter");
  assert.match(js, /data-lq-filter="feestdag"/, "feestdagfilter");
  assert.match(js, /lq-vlag/, "landthema's tonen vlagillustraties");
  assert.match(js, /id:"kerst"[\s\S]{0,80}groep:"feestdag"/, "kerstthema");
  assert.match(js, /id:"koningsdag"[\s\S]{0,80}groep:"feestdag"/, "Koningsdagthema");
  for (const mode of ["vast", "wissel", "party", "disco"])
    assert.match(js, new RegExp(`data-lq-modus="${mode}"`), `kleurmodus ${mode}`);
  assert.match(js, /localStorage\.setItem\("feesthal-uiterlijkmodus"/, "modus lokaal bewaren");
  assert.match(js, /data-lq-mode="disco"/, "disco-look beweegt de achtergrond");
  assert.match(js, /data-effects="off"\]\[data-lq-mode\]\{animation:none!important\}/,
    "animatie uit respecteert de toegankelijkheidsinstelling");
  assert.match(js, /data-lq-groep=/,
    "thema's dragen hun filtergroep");
  assert.match(js, /aria-pressed="false"/, "themakeuze heeft toegankelijke status");
  assert.match(js, /x.hidden=filter!=="alles"&&x.dataset.lqGroep!==filter/,
    "filter verbergt kaarten uit andere groepen");
  assert.match(js, /hint:"Warm & energiek"/, "sfeerthema's hebben korte omschrijving");
  assert.match(js, /min-height:78px!important/, "compactere themategels");
});

test("liquid glass: blur, transparantie, glans, reduced-motion", () => {
  assert.match(js, /backdrop-filter:blur\(18px\) saturate\(180%\)/,
    "sterke glas-blur op kaarten/balken");
  assert.match(js, /inset 0 1px 0 rgba\(255,255,255,\.55\)/, "glans-highlight");
  assert.match(js, /\.player,[^}]*backdrop-filter:blur\(12px\) saturate\(170%\)/,
    "ook tegels/rijen glasachtig");
  assert.match(js, /#lqTafelBlad\{[^}]*linear-gradient\(160deg,var\(--lq-tafel-a\),var\(--lq-tafel-b\)\)/,
    "tafel glasachtige gradient, niet vlak dekkend");
  assert.match(js, /#lqTafelBlad\{[^}]*backdrop-filter:blur\(10px\)/,
    "tafel met blur");
  assert.ok(!/#lqTafelBlad\{[^}]*linear-gradient\(160deg,var\(--lq-a\),var\(--lq-b\)\)/.test(js),
    "geen vlak dekkende tafel meer");
  assert.match(js, /prefers-reduced-motion:reduce\)\{[^}]*backdrop-filter:none/,
    "reduced-motion zet blur uit");
});

test("gedeelde visuele polish: consistente glaslagen, bediening en toegankelijkheid", () => {
  assert.match(polish, /fhPremiumStijl/, "stijl staat in de laatste browserlaag");
  assert.match(polish, /--fh-radius-kaart:22px/, "gedeelde kaartstraal");
  assert.match(polish, /--fh-oppervlak-schaduw:0 16px 38px/, "rustige diepte in kaarten");
  assert.match(polish, /transition:transform \.16s ease,filter \.16s ease/,
    "soepelere knopinteractie");
  assert.match(polish, /:focus-visible[\s\S]{0,180}outline:2px solid #fff/,
    "zichtbare toetsenbordfocus");
  assert.match(polish, /prefers-reduced-motion:reduce/, "bewegingsvoorkeur blijft leidend");
});

test("terug naar start: huis-knop in bovenbalk, bevestiging in kamer", () => {
  assert.match(js, /startKnop\.id="lqStartKnop"/, "huis-knop aanwezig");
  assert.match(js, /codeBar\.prepend\(startKnop\)/,
    "links in de altijd zichtbare codebalk");
  assert.match(js, /#lqStartKnop\{[^}]*min-width:48px[^}]*min-height:44px/,
    "tikdoel minstens 44px");
  assert.match(js, /aria-label","Terug naar de startpagina"/,
    "herkenbaar label");
  assert.match(js, /if\(inKamer\(\)\)overlay\.classList\.add\("lq-open"\);\s*else toonStart\(\);/,
    "bevestiging in kamer, direct buiten kamer");
  assert.match(js, /Je verlaat deze kamer/, "bevestigingstekst eerlijk");
  assert.match(js, /id="lqStartJa"/, "ja-knop in bevestiging");
  assert.match(js, /id="lqStartNee"/, "blijf-knop in bevestiging");
  assert.match(js, /#lqStartOverlay\{position:fixed[^}]*height:var\(--app-hoogte,100svh\)/,
    "bevestiging binnen gemeten hoogte, knoppen bereikbaar");
  assert.match(js, /if\(leave\)leave\.click\(\)/,
    "kamer netjes verlaten via bestaande Verlaten-route");
  assert.match(js, /removeAttribute\?\.\("data-inroom"\)/,
    "kamerstate opgeruimd na terugkeer");
  assert.match(js, /removeAttribute\?\.\("data-ingame"\)/,
    "spelstate opgeruimd na terugkeer");
});

test("startscherm: CTA-marge onderaan binnen gemeten hoogte", () => {
  assert.match(js, /#selCtaBalk\{bottom:auto;top:calc\(var\(--app-top,0px\) \+ var\(--app-hoogte,100dvh\) - 92px\)\}/,
    "CTA-balk hangt aan gemeten hoogte (Opera)");
  assert.match(js, /#setup\{padding-bottom:90px\}/,
    "scrollruimte onder startcontent voor CTA + marge");
});

test("Uiterlijk-karakterraster: kaart omsluit alle tegels", () => {
  assert.match(js, /#panel-look #uxAvatars\{height:auto!important;flex:none!important;[^}]*grid-template-rows:none!important/,
    "geen startscherm-hoogte/rijen in Uiterlijk-raster");
  assert.match(js, /#panel-look #uxAvatars\{[^}]*overflow:visible!important/,
    "raster niet afgeknipt");
  assert.match(js, /#panel-look #uxAvatars button\.avatar-choice\{\s*min-height:78px;height:auto!important/,
    "tegels op natuurlijke hoogte, geen 96px-knel");
  assert.match(js, /#panel-look #uxAvatars \.avatar-choice \.portrait\{\s*width:44px;height:44px\}/,
    "portretten passend in tegel");
  assert.match(js, /#panel-look \.card,html body #panel-look \.setting-section\{\s*overflow:visible!important\}/,
    "kaart/sectie knipt tegels niet af");
});

test("reactiebalk volgt altijd actief thema, elk scherm", () => {
  assert.match(js, /html body #reactBar\{\s*background:linear-gradient\(150deg,var\(--lq-gloed-a\),var\(--lq-kaart\) 55%,var\(--lq-gloed-b\)\)!important/,
    "balk in thema-gradient, niet donkerbruin");
  assert.match(js, /html body #reactBar button\{\s*background:linear-gradient\(150deg,rgba\(255,255,255,\.34\)/,
    "reactieknoppen glasachtig op themabalk");
  assert.ok(!/#reactBar[^{]*\{[^}]*#241a12/.test(js),
    "geen bruine reactiebalk-kleur in liquid-laag");
});

test("hostlabel zonder losse pt-afbreking; nette laadstatus", () => {
  assert.match(js, /class="lq-score">\$\{p\.score\|\|0\} punten<\/span>/,
    "score met eenheid, zodat valuta-omrekening de tafel ook pakt");
  assert.match(js, /\.lq-punten \.lq-score\{white-space:nowrap\}/,
    "score breekt nooit los af");
  assert.ok(js.includes("Verbinden met de kamer…"), "laadstatus in lobby");
  assert.match(js, /tafelKaart\.classList\.remove\("lq-laden"\)/,
    "laadstatus weg zodra spelers er zijn");
});

test("herstelronde s: spelerskaarten, codebalk, tabs, focus, bibliotheek", () => {
  assert.match(js, /#players,html body #scores\{grid-template-columns:minmax\(0,1fr\)!important\}/,
    "spelerslijst altijd 1 kolom");
  assert.match(js, /\.player-name\{flex:1 1 90px;min-width:90px/,
    "naam nooit verticaal letter voor letter");
  assert.match(js, /#cbTop\{display:none!important\}/,
    "geen afgekapt naam in codebalk");
  assert.match(js, /\.tabs\{display:grid!important;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)\}/,
    "4 gelijke tabs");
  assert.match(js, /#adminTab\{display:block!important\}/,
    "Leader-tab altijd zichtbaar");
  assert.match(js, /drawGuessInput/, "focus-behoud tekenspel-invoer");
  assert.match(js, /gezien\.has\(sleutel\)/, "chat-dedupe bij reconnect");
  assert.match(js, /lq-spelbeeld/, "vaste illustratie per spel");
  assert.match(js, /Waar ben ik\?/, "geo herkenbare naam");
  assert.match(js, /Geo-raadspel: kijk rond in een 360°-foto/,
    "geo-ondertitel legt spel uit");
  for (const naam of ["Hoger of Lager","Wereldraadsel","Teken & Raad","Schat het!",
    "Snelrekenen","Kleurenkwis","Spreekwoorden afmaken","Weetjes-quiz",
    "Wachten op groen","Blufquiz","Meest waarschijnlijke","Golflengte",
    "Zeg hetzelfde","Emoji-raadsel","Wie ben ik?"]) {
    assert.ok(js.includes(naam), "herkenbare naam: " + naam);
  }
  assert.match(js, /2–12 spelers/, "spelersaantal op spelkaart");
});
