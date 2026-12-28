// Plezier-laag: presentator, confetti, complimenten/plagen, finale-
// drama en lobby-ticker. Structurele contracten + route/versie.
import test from "node:test";
import assert from "node:assert/strict";
import vm, { Script } from "node:vm";
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const wortel = new URL("..", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "feesthal-plezier-"));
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
const js = await haal("/plezier.js?v=20261228ac");

test("bouwvolgorde: plezier als laatste laag; versie n; route", async () => {
  const bouw = readFileSync(join(wortel, "bouw.mjs"), "utf8");
  assert.ok(bouw.indexOf("feesthal-plezier.js") > bouw.indexOf("feesthal-eenscherm.js"));
  assert.ok(bouw.indexOf("feesthal-plezier.js") < bouw.indexOf("feesthal-eindblok.js"));
  const pagina = await haal("/");
  assert.ok(pagina.includes("/plezier.js?v=20261228ac"));
  assert.ok(pagina.indexOf("/plezier.js") > pagina.indexOf("/eenscherm.js"),
    "plezier als laatste script");
  assert.ok(js.startsWith("var __name="));
  assert.doesNotThrow(() => new Script(js));
});

test("presentator: grappige teksten op ronde, onthulling en wachten", () => {
  assert.match(js, /plPresentator/, "presentator-toast bestaat");
  assert.match(js, /position:fixed/, "toast verlengt de pagina nooit");
  assert.match(js, /pointer-events:none/, "toast blokkeert geen tikken");
  for (const stuk of ["RONDE_TEKSTEN", "GOED_TEKSTEN", "FOUT_TEKSTEN", "WACHT_TEKSTEN",
                      "Klazienaveen is trots", "Comeback-alert"]) {
    assert.ok(js.includes(stuk), stuk);
  }
});

test("confetti en finale-drama respecteren rustige weergave", () => {
  assert.match(js, /function confetti/, "confetti-functie");
  assert.match(js, /data-effects="off"/, "confetti uit bij rustige weergave");
  assert.match(js, /prefers-reduced-motion/, "reduced motion gerespecteerd");
  for (const stuk of ["tromgeroffel", "fanfare", "applaus", "plSpotlight",
                      "DE FINALE", "Deel kampioen", "navigator.share"]) {
    assert.ok(js.includes(stuk), stuk);
  }
  assert.match(js, /feesthal-mute/, "geluid respecteert mute");
  assert.match(js, /feesthal-tril/, "trillen respecteert instelling");
});

test("complimenten en plagen via chat, met Klazienaveen-humor", () => {
  for (const stuk of ["COMPLIMENTEN", "PLAGEN", "plCompliment",
                      "MVP van Klazienaveen", "Zwartemeer had die vraag",
                      'send("chat"']) {
    assert.ok(js.includes(stuk), stuk);
  }
  assert.match(js, /es-overlay/, "compliment-sheet is een één-scherm-overlay");
});

test("lobby-ticker en score-pop", () => {
  for (const stuk of ["TICKER", "mooiste dorp van de wereld",
                      "Zwartemeer kijkt jaloers toe", "geheime zender",
                      "pl-score-pop"]) {
    assert.ok(js.includes(stuk), stuk);
  }
});

test("tafelkaarten: 60 kaarten in vijf smaken, één-scherm-overlay", () => {
  const start = js.indexOf("const TAFELKAARTEN=");
  const eind = js.indexOf("const kaartSheet=", start);
  assert.ok(start >= 0 && eind > start, "TAFELKAARTEN bestaat");
  const blok = js.slice(start, eind);
  for (const soort of ["😂 Lach", "🍺 Proost", "🤥 Bluf", "💪 Durf", "🌷 Klazienaveen"]) {
    assert.ok(blok.includes(`"${soort}"`), soort);
  }
  const kaarten = blok.match(/^\s+"[^"]+"(?:,|\],?)$/gm) || [];
  assert.ok(kaarten.length >= 60, `minstens 60 kaarten, vond ${kaarten.length}`);
  assert.equal(new Set(kaarten).size, kaarten.length, "geen dubbele kaarten");
  for (const stuk of ["plTafelkaart", "plTafelkaartKnop", "Tafelkaart trekken",
                      "Aan de beurt:", "Stuur naar tafel", "Nieuwe kaart",
                      "aria-pressed", "✓ Gekozen:", "pl-gekozen"]) {
    assert.ok(js.includes(stuk), stuk);
  }
  assert.match(js, /#plTafelkaart \.pl-kaart\{[^}]*overflow-y:auto/,
    "kaartvak scrollt intern, pagina nooit");
  assert.match(js, /#plTafelkaart \.pl-chip\{[^}]*min-height:44px/,
    "chips zijn grote tikdoelen");
});

test("tafelkaarten werken in een DOM-simulatie: trekken, kiezen, sturen", () => {
  class El {
    constructor(tag = "div") {
      this.tagName = tag.toUpperCase(); this.children = []; this.style = {};
      this.dataset = {}; this.textContent = ""; this.className = ""; this.id = "";
      this.attrs = {}; this.offsetWidth = 100;
      const set = new Set();
      this.classList = {
        add: (...c) => c.forEach(x => set.add(x)),
        remove: (...c) => c.forEach(x => set.delete(x)),
        toggle: (c, force) => { if (force === undefined ? !set.has(c) : force) set.add(c); else set.delete(c); },
        contains: c => set.has(c),
      };
    }
    get lastElementChild() { return this.children[this.children.length - 1] || null; }
    append(...els) { els.forEach(e => this.appendChild(e)); }
    appendChild(e) { this.children.push(e); return e; }
    insertBefore(e, ref) {
      const i = this.children.indexOf(ref);
      if (i < 0) this.children.push(e); else this.children.splice(i, 0, e);
      return e;
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    remove() {}
    click() { this.onclick?.(); }
  }
  const chatKop = new El("div");
  chatKop.appendChild(new El("h2"));
  const sluitKnop = new El("button"); chatKop.appendChild(sluitKnop);
  const chatOverlay = new El("div"); chatOverlay.id = "esChat";
  chatOverlay.appendChild(chatKop);
  chatOverlay.appendChild(new El("div")); // chatkaart
  const body = new El("body");
  const verzonden = [];
  const sandbox = {
    console,
    document: {
      createElement: tag => new El(tag),
      head: new El("head"), body,
      querySelector: sel => (sel === "#esChat" ? chatOverlay : sel === "#esChat .es-overlay-kop" ? chatKop : null),
      querySelectorAll: () => [],
    },
    localStorage: { getItem: k => (k === "feesthal-mute" ? "1" : null) },
    navigator: {},
    setInterval: () => 1, clearInterval: () => {},
    setTimeout: () => 1, clearTimeout: () => {},
    $: () => null,
    state: { players: [
      { id: "p1", name: "Frank", connected: true },
      { id: "p2", name: "Gast", connected: true },
      { id: "p3", name: "Weg", connected: false },
    ] },
    playerId: "p1",
    send: (type, data) => verzonden.push({ type, data }),
    renderState: () => {}, renderGame: () => {},
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);

  const zoek = (el, pred, uit = []) => {
    if (pred(el)) uit.push(el);
    el.children.forEach(c => zoek(c, pred, uit));
    return uit;
  };
  const sheet = body.children.find(e => e.id === "plTafelkaart");
  assert.ok(sheet, "tafelkaart-sheet hangt in de pagina");
  assert.ok(sheet.className.includes("es-overlay"), "één-scherm-overlay");
  const knoppen = zoek(sheet, e => e.tagName === "BUTTON");
  const chips = knoppen.filter(b => b.className.includes("pl-chip"));
  assert.equal(chips.length, 6, "Alles + vijf smaken");
  const gekozen = chips.filter(b => b.attrs["aria-pressed"] === "true");
  assert.equal(gekozen.length, 1, "precies één soort gekozen");
  assert.match(gekozen[0].textContent, /^✓ Gekozen:/, "keuze onmiskenbaar");
  assert.ok(gekozen[0].classList.contains("pl-gekozen"), "dubbele ring-klasse");

  const soortEl = zoek(sheet, e => e.className === "pl-kaart-soort")[0];
  const tekstEl = zoek(sheet, e => e.className === "pl-kaart-tekst")[0];
  const wieEl = zoek(sheet, e => e.className === "pl-kaart-wie")[0];
  assert.ok(tekstEl.textContent.length > 10, "er ligt meteen een kaart");
  assert.match(wieEl.textContent, /^👉 Aan de beurt: (Frank|Gast)$/,
    "alleen verbonden spelers worden aangewezen");

  // Soort kiezen trekt meteen een kaart van die soort.
  const klazienaveenChip = chips.find(b => b.textContent.includes("Klazienaveen"));
  klazienaveenChip.click();
  assert.equal(soortEl.textContent, "🌷 Klazienaveen");
  assert.equal(klazienaveenChip.attrs["aria-pressed"], "true");

  // Nieuwe kaart: geen directe herhaling.
  const vorige = tekstEl.textContent;
  knoppen.find(b => b.textContent.includes("Nieuwe kaart")).click();
  assert.notEqual(tekstEl.textContent, vorige, "geen dezelfde kaart twee keer achter elkaar");

  // Sturen zet de kaart in de groepschat en sluit de sheet.
  sheet.classList.add("es-open");
  knoppen.find(b => b.textContent.includes("Stuur naar tafel")).click();
  assert.equal(verzonden.length, 1);
  assert.equal(verzonden[0].type, "chat");
  assert.match(verzonden[0].data.text,
    /^🎲 Tafelkaart \(🌷 Klazienaveen\) voor (Frank|Gast): /);
  assert.ok(verzonden[0].data.text.length <= 240, "past in de chatlimiet");
  assert.ok(!sheet.classList.contains("es-open"), "sheet sluit na sturen");

  // De 🎲-knop in de plezier-balk opent de sheet weer met een verse kaart.
  const balk = chatOverlay.children[1];
  assert.equal(balk.id, "plBalk", "plezier-balk onder de chatkop");
  assert.deepEqual(balk.children.map(e => e.id),
    ["plComplimentKnop", "plTafelkaartKnop", "plRadKnop", "plEretitelKnop"],
    "vier gelabelde plezier-knoppen in de balk");
  assert.deepEqual(balk.children.map(e => e.textContent),
    ["💌 Compliment", "🎲 Tafelkaart", "🎡 Rad", "🏅 Eretitel"]);
  const openKnop = balk.children.find(e => e.id === "plTafelkaartKnop");
  assert.ok(openKnop, "🎲-knop in de plezier-balk");
  assert.equal(openKnop.attrs["aria-label"], "Tafelkaart trekken");
  openKnop.click();
  assert.ok(sheet.classList.contains("es-open"), "sheet opent via 🎲");
});

test("rad van de tafel: drie modi, 18 spellen, 16 taken, één scherm", () => {
  const spellenStart = js.indexOf("const RAD_SPELLEN=");
  const takenStart = js.indexOf("const RAD_TAKEN=", spellenStart);
  const modiStart = js.indexOf("const RAD_MODI=", takenStart);
  assert.ok(spellenStart >= 0 && takenStart > spellenStart && modiStart > takenStart,
    "RAD_SPELLEN, RAD_TAKEN en RAD_MODI bestaan");
  const spellen = js.slice(spellenStart, takenStart).match(/"[^"]+"/g) || [];
  assert.equal(spellen.length, 18, "alle 18 spellen in het rad");
  assert.ok(spellen.includes('"Duel aan tafel"'), "ook het nieuwste spel");
  assert.ok(spellen.includes('"Doorfluistertekening"'), "ook keten in het rad");
  const taken = js.slice(takenStart, modiStart).match(/"[^"]+"/g) || [];
  assert.equal(taken.length, 16, "16 taken voor de tafel");
  assert.equal(new Set(taken).size, taken.length, "geen dubbele taken");
  for (const stuk of ["plRad", "plRadKnop", "Rad van de tafel draaien",
                      "👤 Wie begint?", "🎮 Welk spel?", "🍺 Taak",
                      "Draai aan het rad!", "Het rad heeft gesproken!",
                      "pl-rad-draait", "setTimeout(tik"]) {
    assert.ok(js.includes(stuk), stuk);
  }
  assert.match(js, /#plRad \.pl-rad-vak\{[^}]*overflow-y:auto/,
    "radvak scrollt intern, pagina nooit");
  assert.match(js, /#plRad \.pl-chip\{[^}]*min-height:44px/,
    "modus-chips zijn grote tikdoelen");
  assert.match(js, /#plRad \.pl-rad-knoppen button\{[^}]*min-height:56px/,
    "draai/stuur zijn grote tikdoelen");
});

test("rad werkt in een DOM-simulatie: draaien, wisselen, sturen", () => {
  class El {
    constructor(tag = "div") {
      this.tagName = tag.toUpperCase(); this.children = []; this.style = {};
      this.dataset = {}; this.textContent = ""; this.className = ""; this.id = "";
      this.attrs = {}; this.offsetWidth = 100; this.disabled = false;
      const set = new Set();
      this.classList = {
        add: (...c) => c.forEach(x => set.add(x)),
        remove: (...c) => c.forEach(x => set.delete(x)),
        toggle: (c, force) => { if (force === undefined ? !set.has(c) : force) set.add(c); else set.delete(c); },
        contains: c => set.has(c),
      };
    }
    get lastElementChild() { return this.children[this.children.length - 1] || null; }
    append(...els) { els.forEach(e => this.appendChild(e)); }
    appendChild(e) { this.children.push(e); return e; }
    insertBefore(e, ref) {
      const i = this.children.indexOf(ref);
      if (i < 0) this.children.push(e); else this.children.splice(i, 0, e);
      return e;
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    remove() {}
    click() { this.onclick?.(); }
  }
  const chatKop = new El("div");
  chatKop.appendChild(new El("h2"));
  chatKop.appendChild(new El("button"));
  const chatOverlay = new El("div"); chatOverlay.id = "esChat";
  chatOverlay.appendChild(chatKop);
  chatOverlay.appendChild(new El("div")); // chatkaart
  const body = new El("body");
  body.dataset.effects = "off"; // rustige weergave: uitkomst meteen, geen animatie
  const verzonden = [];
  const sandbox = {
    console,
    document: {
      createElement: tag => new El(tag),
      head: new El("head"), body,
      querySelector: sel => (sel === "#esChat" ? chatOverlay : sel === "#esChat .es-overlay-kop" ? chatKop : null),
      querySelectorAll: () => [],
    },
    localStorage: { getItem: k => (k === "feesthal-mute" ? "1" : null) },
    navigator: {},
    setInterval: () => 1, clearInterval: () => {},
    setTimeout: () => 1, clearTimeout: () => {},
    $: () => null,
    state: { players: [
      { id: "p1", name: "Frank", connected: true },
      { id: "p2", name: "Gast", connected: true },
      { id: "p3", name: "Weg", connected: false },
    ] },
    playerId: "p1",
    send: (type, data) => verzonden.push({ type, data }),
    renderState: () => {}, renderGame: () => {},
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);

  const zoek = (el, pred, uit = []) => {
    if (pred(el)) uit.push(el);
    el.children.forEach(c => zoek(c, pred, uit));
    return uit;
  };
  const sheet = body.children.find(e => e.id === "plRad");
  assert.ok(sheet, "rad-sheet hangt in de pagina");
  assert.ok(sheet.className.includes("es-overlay"), "één-scherm-overlay");
  const knoppen = zoek(sheet, e => e.tagName === "BUTTON");
  const chips = knoppen.filter(b => b.className.includes("pl-chip"));
  assert.equal(chips.length, 3, "drie modi");
  const gekozen = chips.filter(b => b.attrs["aria-pressed"] === "true");
  assert.equal(gekozen.length, 1, "precies één modus gekozen");
  assert.match(gekozen[0].textContent, /^✓ Gekozen: 👤 Wie begint\?$/,
    "keuze onmiskenbaar");

  const uitkomstEl = zoek(sheet, e => e.className === "pl-rad-uitkomst")[0];
  const draai = knoppen.find(b => b.textContent.includes("Draai!"));
  const stuur = knoppen.find(b => b.textContent.includes("Stuur naar tafel"));
  assert.equal(stuur.disabled, true, "sturen kan pas na een draai");

  // Wie begint: alleen verbonden spelers, nooit twee keer dezelfde.
  draai.click();
  assert.match(uitkomstEl.textContent, /^(Frank|Gast)$/);
  const eerste = uitkomstEl.textContent;
  assert.equal(stuur.disabled, false, "sturen kan na de draai");
  draai.click();
  assert.notEqual(uitkomstEl.textContent, eerste,
    "het rad kiest niet twee keer achter elkaar dezelfde");

  // Welk spel: uitkomst is één van de 18 spellen.
  chips.find(b => b.textContent.includes("Welk spel?")).click();
  assert.equal(stuur.disabled, true, "modus wisselen reset de uitkomst");
  draai.click();
  assert.ok(["Hoger of Lager","Wereldraadsel","Teken & Raad","Schat het!",
    "Waar ligt dit?","Snelrekenen","Kleurenkwis","Spreekwoorden",
    "Weetjes-quiz","Wachten op groen","Blufquiz","Meest waarschijnlijke…",
    "Golflengte","Zeg hetzelfde","Emoji-raadsel","Wie ben ik?",
    "Doorfluistertekening","Duel aan tafel"]
    .includes(uitkomstEl.textContent), "uitkomst is een echt spel");

  // Taak: wijst een verbonden speler aan met een taak.
  chips.find(b => b.textContent.includes("Taak")).click();
  draai.click();
  assert.match(uitkomstEl.textContent, /^(Frank|Gast) /,
    "taak begint met een verbonden speler");

  // Sturen zet de uitkomst in de groepschat en sluit de sheet.
  sheet.classList.add("es-open");
  stuur.click();
  assert.equal(verzonden.length, 1);
  assert.equal(verzonden[0].type, "chat");
  assert.match(verzonden[0].data.text, /^🎡 Rad van de tafel \(🍺 Taak\): (Frank|Gast) /);
  assert.ok(verzonden[0].data.text.length <= 240, "past in de chatlimiet");
  assert.ok(!sheet.classList.contains("es-open"), "sheet sluit na sturen");

  // De 🎡-knop in de plezier-balk opent de sheet.
  const balk = chatOverlay.children[1];
  assert.equal(balk.id, "plBalk", "plezier-balk onder de chatkop");
  const openKnop = balk.children.find(e => e.id === "plRadKnop");
  assert.ok(openKnop, "🎡-knop in de plezier-balk");
  assert.equal(openKnop.attrs["aria-label"], "Rad van de tafel draaien");
  openKnop.click();
  assert.ok(sheet.classList.contains("es-open"), "sheet opent via 🎡");
});

test("eretitels: 30 titels in drie smaken, plezier-balk, één scherm", () => {
  const start = js.indexOf("const ERETITELS=");
  const eind = js.indexOf("const ereSheet=", start);
  assert.ok(start >= 0 && eind > start, "ERETITELS bestaat");
  const blok = js.slice(start, eind);
  for (const soort of ["🏆 Held", "😂 Lach", "🍺 Tafelheld"]) {
    assert.ok(blok.includes(`"${soort}"`), soort);
  }
  const titels = blok.match(/^\s+"[^"]+"(?:,|\],?)$/gm) || [];
  assert.equal(titels.length, 30, `30 eretitels, vond ${titels.length}`);
  assert.equal(new Set(titels).size, titels.length, "geen dubbele eretitels");
  for (const stuk of ["plEretitel", "plEretitelKnop", "plBalk",
                      "Eretitel van de avond uitreiken", "Wie krijgt de eretitel?",
                      "Wat voor titel?", "🎲 Verrassing", "Onthul eretitel",
                      "is vanaf nu", "Eretitel uitgereikt!",
                      "snackbewaker tegen Bruno", "Bitterballenbaas"]) {
    assert.ok(js.includes(stuk), stuk);
  }
  assert.match(js, /#plBalk button\{[^}]*min-height:48px/,
    "balk-knoppen zijn grote tikdoelen");
  assert.match(js, /#plEretitel \.pl-ere-vak\{[^}]*overflow-y:auto/,
    "eretitelvak scrollt intern, pagina nooit");
  assert.match(js, /#plEretitel \.pl-chip\{[^}]*min-height:44px/,
    "keuze-chips zijn grote tikdoelen");
  assert.match(js, /#plEretitel \.pl-ere-knoppen button\{[^}]*min-height:56px/,
    "onthul/stuur zijn grote tikdoelen");
});

test("eretitel werkt in een DOM-simulatie: kiezen, onthullen, sturen", () => {
  class El {
    constructor(tag = "div") {
      this.tagName = tag.toUpperCase(); this.children = []; this.style = {};
      this.dataset = {}; this.textContent = ""; this.className = ""; this.id = "";
      this.attrs = {}; this.offsetWidth = 100; this.disabled = false;
      const set = new Set();
      this.classList = {
        add: (...c) => c.forEach(x => set.add(x)),
        remove: (...c) => c.forEach(x => set.delete(x)),
        toggle: (c, force) => { if (force === undefined ? !set.has(c) : force) set.add(c); else set.delete(c); },
        contains: c => set.has(c),
      };
    }
    get lastElementChild() { return this.children[this.children.length - 1] || null; }
    append(...els) { els.forEach(e => this.appendChild(e)); }
    appendChild(e) { this.children.push(e); return e; }
    insertBefore(e, ref) {
      const i = this.children.indexOf(ref);
      if (i < 0) this.children.push(e); else this.children.splice(i, 0, e);
      return e;
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    remove() {}
    click() { this.onclick?.(); }
  }
  const chatKop = new El("div");
  chatKop.appendChild(new El("h2"));
  chatKop.appendChild(new El("button"));
  const chatOverlay = new El("div"); chatOverlay.id = "esChat";
  chatOverlay.appendChild(chatKop);
  chatOverlay.appendChild(new El("div")); // chatkaart
  const body = new El("body");
  body.dataset.effects = "off"; // rustige weergave: geen confetti-animatie
  const verzonden = [];
  const sandbox = {
    console,
    document: {
      createElement: tag => new El(tag),
      head: new El("head"), body,
      querySelector: sel => (sel === "#esChat" ? chatOverlay : sel === "#esChat .es-overlay-kop" ? chatKop : null),
      querySelectorAll: () => [],
    },
    localStorage: { getItem: k => (k === "feesthal-mute" ? "1" : null) },
    navigator: {},
    setInterval: () => 1, clearInterval: () => {},
    setTimeout: () => 1, clearTimeout: () => {},
    $: () => null,
    state: { players: [
      { id: "p1", name: "Frank", connected: true },
      { id: "p2", name: "Gast", connected: true },
      { id: "p3", name: "Weg", connected: false },
    ] },
    playerId: "p1",
    send: (type, data) => verzonden.push({ type, data }),
    renderState: () => {}, renderGame: () => {},
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);

  const zoek = (el, pred, uit = []) => {
    if (pred(el)) uit.push(el);
    el.children.forEach(c => zoek(c, pred, uit));
    return uit;
  };
  const sheet = body.children.find(e => e.id === "plEretitel");
  assert.ok(sheet, "eretitel-sheet hangt in de pagina");
  assert.ok(sheet.className.includes("es-overlay"), "één-scherm-overlay");

  // Openen via de 🏅-knop in de plezier-balk.
  const balk = chatOverlay.children[1];
  assert.equal(balk.id, "plBalk");
  const openKnop = balk.children.find(e => e.id === "plEretitelKnop");
  assert.ok(openKnop, "🏅-knop in de plezier-balk");
  assert.equal(openKnop.attrs["aria-label"], "Eretitel van de avond uitreiken");
  openKnop.click();
  assert.ok(sheet.classList.contains("es-open"), "sheet opent via 🏅");

  // Alleen verbonden spelers als chips, precies één onmiskenbaar gekozen.
  const spelerVak = zoek(sheet, e => e.className.includes("pl-speler-chips"))[0];
  assert.deepEqual(spelerVak.children.map(b => b.textContent.replace("✓ Gekozen: ", "")),
    ["Frank", "Gast"], "alleen verbonden spelers");
  let gekozen = spelerVak.children.filter(b => b.attrs["aria-pressed"] === "true");
  assert.equal(gekozen.length, 1, "precies één speler gekozen");
  assert.match(gekozen[0].textContent, /^✓ Gekozen: (Frank|Gast)$/);
  assert.ok(gekozen[0].classList.contains("pl-gekozen"), "dubbele ring-klasse");

  // Gast kiezen + smaak 😂 Lach; sturen kan pas na onthullen.
  const knoppen = () => zoek(sheet, e => e.tagName === "BUTTON");
  spelerVak.children.find(b => b.textContent.includes("Gast")).click();
  gekozen = spelerVak.children.filter(b => b.attrs["aria-pressed"] === "true");
  assert.equal(gekozen.length, 1);
  assert.match(gekozen[0].textContent, /^✓ Gekozen: Gast$/);
  knoppen().find(b => b.textContent.includes("😂 Lach")).click();

  const wieEl = zoek(sheet, e => e.className === "pl-ere-wie")[0];
  const titelEl = zoek(sheet, e => e.className === "pl-ere-titel")[0];
  const onthul = knoppen().find(b => b.textContent.includes("Onthul eretitel"));
  const stuur = knoppen().find(b => b.textContent.includes("Stuur naar tafel"));
  assert.equal(stuur.disabled, true, "sturen kan pas na onthullen");
  assert.match(wieEl.textContent, /^Gast wordt…$/);

  onthul.click();
  assert.match(wieEl.textContent, /^Gast is vanaf nu:$/);
  assert.ok(titelEl.textContent.length > 5, "er is een eretitel onthuld");
  assert.equal(stuur.disabled, false, "sturen kan na onthullen");
  const eersteTitel = titelEl.textContent;

  // Opnieuw onthullen geeft nooit dezelfde titel twee keer.
  onthul.click();
  assert.notEqual(titelEl.textContent, eersteTitel,
    "geen dezelfde eretitel twee keer achter elkaar");

  // Sturen zet de ceremonie in de groepschat en sluit de sheet.
  stuur.click();
  assert.equal(verzonden.length, 1);
  assert.equal(verzonden[0].type, "chat");
  assert.match(verzonden[0].data.text,
    /^🏅 Eretitel van de avond: Gast is vanaf nu .+! 👏$/);
  assert.ok(verzonden[0].data.text.length <= 240, "past in de chatlimiet");
  assert.ok(!sheet.classList.contains("es-open"), "sheet sluit na sturen");
});
