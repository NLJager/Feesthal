// bouw.mjs
// Zet het spel samen tot src/index.js uit de onderdelen in src/onderdelen/.
// De kop (HTML-pagina en GEO_LOCATIONS) komt uit:
//   1. src/onderdelen/00-kop.js, als dat bestand bestaat; anders
//   2. de eerste versie van src/index.js in de git-geschiedenis.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const DOEL = "src/index.js";
const MAP = "src/onderdelen/";
const VOLGORDE = [
  "feesthal-pano.js",
  "feesthal-spellen-v4.js",
  "feesthal-telefoon.js",
  "feesthal-meer.js",
  "feesthal-alles.js",
  "feesthal-fix.js",
  "feesthal-feest.js",
  "feesthal-eindblok.js",
];

const lees = f => readFileSync(MAP + f, "utf8");
const sh = cmd => execSync(cmd, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

function haalBlok(tekst, naam) {
  const m = tekst.match(new RegExp(`const ${naam}=\\[[\\s\\S]*?\\n\\];`));
  if (!m) throw new Error(`Blok ${naam} niet gevonden`);
  return m[0];
}

function kop() {
  if (existsSync(MAP + "00-kop.js")) return lees("00-kop.js");
  const commits = sh(`git rev-list --reverse HEAD -- ${DOEL}`).trim().split("\n").filter(Boolean);
  for (const c of commits) {
    let t = "";
    try { t = sh(`git show ${c}:${DOEL}`); } catch { continue; }
    if (t.includes("const HTML = String.raw") && t.includes("const QUESTIONS=[")) {
      return t.slice(0, t.indexOf("const QUESTIONS=["));
    }
  }
  throw new Error("Geen kop gevonden. Zet de HTML-pagina en GEO_LOCATIONS in src/onderdelen/00-kop.js.");
}

// Backend: zonder het oude export default-blok, met de vragenblokken uit v3
function backend() {
  const v2 = lees("feesthal-backend-v2.js").split("\nexport default{")[0];
  const v3 = lees("feesthal-vragen-v3.js");
  return v2
    .replace(/const HIGHER_ITEMS=\[[\s\S]*?\n\];/, () => haalBlok(v3, "HIGHER_ITEMS"))
    .replace(/const ESTIMATE_ITEMS=\[[\s\S]*?\n\];/, () => haalBlok(v3, "ESTIMATE_ITEMS"));
}

const delen = [kop().trimEnd(), backend().trimEnd(), ...VOLGORDE.map(f => lees(f).trimEnd())];
// Fix (Muse, 2026-12-27): de kop én feesthal-feest.js bevatten allebei
// `import QBANK ...` -> dubbele declaratie = syntaxfout. Verwijder alle
// QBANK-importregels uit de onderdelen en zet er precies één bovenaan,
// met JSON-importattribuut (nodig voor Node-tests).
const zonderQbank = delen.join("\n\n").replace(/^import QBANK[^\n]*\n?/gm, "");
const tekst = 'import QBANK from "./vragen.json" with { type: "json" };\n\n' + zonderQbank + "\n";

const aantal = (tekst.match(/^export default\{/gm) || []).length;
if (aantal !== 1) throw new Error(`"export default{" komt ${aantal}x voor, verwacht 1`);

writeFileSync(DOEL, tekst);
if (!existsSync("src/vragen.json")) writeFileSync("src/vragen.json", '{"quiz":[],"estimate":[],"higher":[]}\n');
console.log(`Klaar: ${DOEL} geschreven (${tekst.split("\n").length} regels).`);
