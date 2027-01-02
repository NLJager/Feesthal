// bouw.mjs
// Zet het spel samen tot src/index.js uit de onderdelen in src/onderdelen/.
// De kop (HTML-pagina en GEO_LOCATIONS) staat in
// src/onderdelen/00-kop.js. Bouwen is daarmee reproduceerbaar:
// geen git-geschiedenis nodig en geen stille terugval op een
// oude kop (dat kromp de worker ooit van 3485 naar 3364 regels
// en liet alle 51 geo-locaties verdwijnen).
import { readFileSync, writeFileSync, existsSync } from "node:fs";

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
  "feesthal-zaterdag.js",
  "feesthal-ux.js",
  "feesthal-verbeter.js",
  "feesthal-selectie.js",
  "feesthal-features.js",
  "feesthal-eenscherm.js",
  "feesthal-plezier.js",
  "feesthal-liquid.js",
  "feesthal-ronde-a.js",
  "feesthal-ronde-b.js",
  "feesthal-ronde-c.js",
  "feesthal-ronde-d.js",
  "feesthal-ronde-e.js",
  "feesthal-ronde-h.js",
  "feesthal-ronde-i.js",
  "feesthal-ronde-j.js",
  "feesthal-ronde-k.js",
  "feesthal-ronde-l.js",
  "feesthal-ronde-n.js",
  "feesthal-ronde-o.js",
  "feesthal-ronde-p.js",
  "feesthal-ronde-q.js",
  "feesthal-ronde-r.js",
  "feesthal-ronde-s.js",
  "feesthal-ronde-t.js",
  "feesthal-ronde-u.js",
  "feesthal-ronde-v.js",
  "feesthal-ronde-w.js",
  "feesthal-ronde-x.js",
  "feesthal-ronde-y.js",
  "feesthal-ronde-z.js",
  "feesthal-ronde-aa.js",
  "feesthal-ronde-ab.js",
  "feesthal-ronde-ac.js",
  "feesthal-ronde-ad.js",
  "feesthal-ronde-ae.js",
  "feesthal-ronde-af.js",
  "feesthal-ronde-ag.js",
  "feesthal-ronde-ah.js",
  "feesthal-ronde-ai.js",
  "feesthal-ronde-aj.js",
  "feesthal-ronde-ak.js",
  "feesthal-ronde-ap.js",
  "feesthal-ronde-an.js",
  "feesthal-ronde-aq.js",
  "feesthal-ronde-as.js",
  "feesthal-ronde-ar.js",
  "feesthal-ronde-au.js",
  "feesthal-ronde-av.js",
  "feesthal-ronde-at.js",
  "feesthal-ronde-ax.js",
  "feesthal-ronde-ay.js",
  "feesthal-ronde-az.js",
  "feesthal-ronde-ba.js",
  "feesthal-ronde-bb.js",
  "feesthal-ronde-bc.js",
  "feesthal-ronde-bd.js",
  "feesthal-ronde-be.js",
  "feesthal-ronde-bf.js",
  "feesthal-ronde-bg.js",
  "feesthal-ronde-bi.js",
  "feesthal-ronde-bj.js",
  "feesthal-ronde-bk.js",
  "feesthal-ronde-bl.js",
  "feesthal-ronde-bm.js",
  "feesthal-ronde-bn.js",
  "feesthal-ronde-cl.js",
  "feesthal-ronde-cm.js",
  "feesthal-ronde-cn.js",
  "feesthal-ronde-co.js",
  "feesthal-ronde-cp.js",
  "feesthal-ronde-cq.js",
  "feesthal-ronde-cr.js",
  "feesthal-ronde-ct.js",
  "feesthal-ronde-cu.js",
  "feesthal-ronde-cw.js",
  "feesthal-ronde-cv.js",
  "feesthal-ronde-cy.js",
  "feesthal-ronde-cz.js",
  "feesthal-ronde-da.js",
  "feesthal-ronde-db.js",
  "feesthal-ronde-dc.js",
  "feesthal-ronde-dd.js",
  "feesthal-ronde-de.js",
  "feesthal-ronde-df.js",
  "feesthal-ronde-dg.js",
  "feesthal-ronde-dh.js",
  "feesthal-ronde-di.js",
  "feesthal-ronde-dj.js",
  "feesthal-ronde-dl.js",
  "feesthal-ronde-do.js",
  "feesthal-ronde-dp.js",
  "feesthal-gameflow.js",
  "feesthal-ronde-dq.js",
  "feesthal-ronde-al.js", // renderfoutgrens echt laatste clientlaag
  "feesthal-eindblok.js",
];

// Normaliseer Windows-checkouts voordat onderdelen worden samengevoegd.
// Zonder dit schreef een lokale build CRLF in src/index.js; GitHub zag dan
// elke gegenereerde regel als gewijzigd terwijl de broncode gelijk was.
const lees = f => readFileSync(MAP + f, "utf8").replace(/\r\n/g, "\n");

function haalBlok(tekst, naam) {
  // Alleen een echt blok aan het begin van een regel. Zonder anker matchte
  // de regex de commentaarregel "`const HIGHER_ITEMS=[ ... ];`" in de kop
  // van feesthal-vragen-v3.js en werd de gebouwde worker ongeldige syntax.
  const m = tekst.match(new RegExp(`^const ${naam}=\\[[\\s\\S]*?\\n\\];`, "m"));
  if (!m) throw new Error(`Blok ${naam} niet gevonden`);
  return m[0];
}

function kop() {
  if (!existsSync(MAP + "00-kop.js"))
    throw new Error("src/onderdelen/00-kop.js ontbreekt: daarin staan de HTML-pagina en GEO_LOCATIONS. Zonder dat bestand is bouwen niet reproduceerbaar.");
  const tekst = lees("00-kop.js");
  if (!tekst.includes("const HTML = String.raw") || !tekst.includes("const GEO_LOCATIONS=["))
    throw new Error("00-kop.js mist de HTML-pagina of GEO_LOCATIONS.");
  return tekst;
}

// Backend: zonder het oude export default-blok, met de vragenblokken uit v3
function backend() {
  const v2 = lees("feesthal-backend-v2.js").split("\nexport default{")[0];
  const v3 = lees("feesthal-vragen-v3.js");
  return v2
    .replace(/^const HIGHER_ITEMS=\[[\s\S]*?\n\];/m, () => haalBlok(v3, "HIGHER_ITEMS"))
    .replace(/^const ESTIMATE_ITEMS=\[[\s\S]*?\n\];/m, () => haalBlok(v3, "ESTIMATE_ITEMS"));
}

const delen = [kop().trim(), backend().trim(), ...VOLGORDE.map(f => lees(f).trim())];
const tekst = delen.join("\n") + "\n";

// Keep a generous project budget below Cloudflare's 64 MiB uncompressed
// Worker upload limit. This checks generated source bytes before Wrangler's
// bundling step and catches accidental large assets or data imports early.
const MAX_GENERATED_BYTES = 8 * 1024 * 1024;
const bytes = Buffer.byteLength(tekst, "utf8");
if (bytes > MAX_GENERATED_BYTES) {
  throw new Error(`Generated Worker source is ${bytes} bytes; project budget is ${MAX_GENERATED_BYTES} bytes.`);
}

const aantal = (tekst.match(/^export default\{/gm) || []).length;
if (aantal !== 1) throw new Error(`"export default{" komt ${aantal}x voor, verwacht 1`);

writeFileSync(DOEL, tekst);
console.log(`Klaar: ${DOEL} geschreven (${tekst.split("\n").length} regels, ${bytes} bytes).`);
