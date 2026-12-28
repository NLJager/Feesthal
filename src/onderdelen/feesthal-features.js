// ============================================================
// FEESTHAL features (deel B): emoji-reactieregen zonder chat,
// kamer op slot, en eigen vragen voor Zeg hetzelfde /
// Meest waarschijnlijke / Golflengte.
//
// Integratie (parent): bouwvolgorde na feesthal-verbeter.js en
// na het UI-selectie-onderdeel, vóór feesthal-eindblok.js.
// Route: if(u.pathname==="/features.js")return jsResponse(FEATURES_JS);
// Script-tag als laatste vóór </body>:
// <script src="/features.js?v=..."></script> (na verbeter/selectie).
// Features als laatste laag: de wrappers hieronder zien de
// uiteindelijke DOM (reactiebalk, lobby, spelscherm) en de
// zatStart-override moet de laatste zijn om eigen vragen in
// de pools te kunnen mengen.
//
// Protocol (client -> server):
//   {type:"reactie", emoji}                 vluchtig, geen chat/opslag
//   {type:"kamerSlot", value:boolean}       alleen host
//   {type:"eigenToevoegen", spel, tekst}    spel: zeg|waarschijnlijk
//   {type:"eigenToevoegen", spel:"golf", links, rechts}
//   {type:"eigenVerwijderen", spel, itemId} eigen item, of host: alles
// Protocol (server -> client):
//   {type:"reactie", emoji, vanId, vanNaam, at}   broadcast, vluchtig
//   {type:"ack"|"error", action:"eigen"|"kamerSlot", message}
//   state.kamerOpSlot:boolean
//   state.eigenVragen:{zeg:[],waarschijnlijk:[],golf:[]}
//   state.game.eigenVan:"Frank"  (alleen als de ronde een eigen vraag is)
// ============================================================

const FT_REACTIES = ["👏", "🔥", "😂", "😮", "💀", "🎉", "❤️", "👍"];
const FT_EIGEN_BANK = { zeg: ZEG, waarschijnlijk: WAARSCHIJNLIJK, golf: GOLF, bluf: BLUF };
const FT_EIGEN_MAX_PER_SPELER = 5; // per spel
const FT_EIGEN_MAX_PER_KAMER = 30; // per spel
const FT_REACTIE_MAX = 6; // per speler per venster
const FT_REACTIE_VENSTER_MS = 3000;

const ftNorm = v => String(v || "").trim().toLowerCase().replace(/\s+/g, " ");
const ftSchoon = v => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();

function ftEigenLijsten(data) {
  const bron = data?.eigenVragen || {};
  return {
    zeg: Array.isArray(bron.zeg) ? bron.zeg : [],
    waarschijnlijk: Array.isArray(bron.waarschijnlijk) ? bron.waarschijnlijk : [],
    golf: Array.isArray(bron.golf) ? bron.golf : [],
    bluf: Array.isArray(bron.bluf) ? bron.bluf : [],
  };
}

// ---------- Eigen vragen in de pools (met voorrang + herhalingsgeheugen) ----------
// Selectievolgorde: verse eigen vragen, verse bankvragen, gespeelde eigen
// vragen, gespeelde bankvragen. De gekozen rondes worden geschud, dus een
// eigen vraag zit gegarandeerd in het spel maar niet voorspelbaar vooraan.
// Pas als er te weinig verse vragen zijn voor een heel spel begint het
// geheugen opnieuw (zelfde regel als verbeter voor de banken).
const ftBaseZatStart = FeesthalRoom.prototype.zatStart;
FeesthalRoom.prototype.zatStart = function (id) {
  const bank = FT_EIGEN_BANK[id];
  if (!bank) return ftBaseZatStart.call(this, id); // bluf/emoji: ongewijzigd
  const rondes = ZAT[id].rounds;
  const eigen = ftEigenLijsten(this.data)[id].slice();
  let gebruiktBank = ((this.data.zatUsed = this.data.zatUsed || {})[id] || [])
    .filter(i => Number.isInteger(i) && i >= 0 && i < bank.length);
  let gebruiktEigen = ((this.data.eigenGebruikt = this.data.eigenGebruikt || {})[id] || [])
    .filter(x => eigen.some(item => item.id === x));
  let versEigen = eigen.filter(item => !gebruiktEigen.includes(item.id));
  let versBank = bank.map((_, i) => i).filter(i => !gebruiktBank.includes(i));
  if (versEigen.length + versBank.length < rondes) {
    gebruiktBank = []; gebruiktEigen = [];
    versEigen = eigen.slice(); versBank = bank.map((_, i) => i);
  }
  const alsKaart = item => ({ soort: "eigen", item: { ...item } });
  const alles = [
    ...shuffle(versEigen.map(alsKaart)),
    ...shuffle(versBank.map(idx => ({ soort: "bank", idx }))),
    ...shuffle(eigen.filter(item => gebruiktEigen.includes(item.id)).map(alsKaart)),
    ...shuffle(gebruiktBank.map(idx => ({ soort: "bank", idx }))),
  ];
  const gekozen = shuffle(alles.slice(0, rondes));
  this.data.zatUsed[id] = [...gebruiktBank, ...gekozen.filter(k => k.soort === "bank").map(k => k.idx)];
  this.data.eigenGebruikt[id] = [...gebruiktEigen, ...gekozen.filter(k => k.soort === "eigen").map(k => k.item.id)];
  this.zat = {
    deck: [...gekozen, ...alles.slice(rondes)],
    fakes: {}, votes: {}, options: [], words: {}, picks: {}, times: {},
    hint: null, target: null, answer: null,
    steal: {}, stealGedaan: false, eigenAuteurId: null,
    identiteiten: {}, optiesPerSpeler: {},
  };
  this.zatRound(id, 0);
};

const ftBaseZatRound = FeesthalRoom.prototype.zatRound;
FeesthalRoom.prototype.zatRound = function (id, n) {
  const bank = FT_EIGEN_BANK[id];
  const kaart = this.zat?.deck?.length ? this.zat.deck[n % this.zat.deck.length] : null;
  // Oude kamers (deck met kale indices) en bluf/emoji: bestaand gedrag.
  if (!bank || !kaart || typeof kaart !== "object") return ftBaseZatRound.call(this, id, n);
  const z = this.zat;
  const startedAt = Date.now(), endsAt = startedAt + this.timer(id) * 1000;
  const basis = {
    id, phase: "playing", round: n, total: this.roundsFor(id),
    participants: this.connectedIds(), guesses: {}, results: {},
    revealed: false, startedAt, endsAt,
  };
  z.fakes = {}; z.votes = {}; z.options = []; z.words = {}; z.picks = {};
  z.times = {}; z.hint = null; z.target = null; z.answer = null;
  z.steal = {}; z.stealGedaan = false; z.eigenAuteurId = null;
  let prompt, links, rechts, eigenVan = null;
  if (kaart.soort === "eigen") {
    prompt = kaart.item.tekst; links = kaart.item.links; rechts = kaart.item.rechts;
    eigenVan = this.data.players[kaart.item.auteurId]?.name || kaart.item.auteurNaam || null;
    if (id === "bluf") { z.answer = kaart.item.antwoord; z.eigenAuteurId = kaart.item.auteurId; }
  } else if (id === "bluf") {
    prompt = bank[kaart.idx][0]; z.answer = bank[kaart.idx][1];
  } else if (id === "golf") {
    links = bank[kaart.idx][0]; rechts = bank[kaart.idx][1];
  } else {
    prompt = bank[kaart.idx];
  }
  if (id === "golf") {
    const ids = basis.participants;
    z.target = 5 + Math.floor(Math.random() * 91);
    this.data.game = {
      ...basis, fase: "hint",
      prompt: "De zender ziet een geheime plek op de schaal en geeft één hint.",
      links, rechts, zenderId: ids[n % ids.length],
    };
  } else if (id === "zeg" || id === "bluf") {
    this.data.game = { ...basis, fase: "schrijf", prompt };
  } else {
    this.data.game = { ...basis, fase: "stem", prompt };
  }
  if (eigenVan) this.data.game.eigenVan = eigenVan;
};

// ---------- Status: slot + eigen vragen meesturen ----------
const ftBaseState = FeesthalRoom.prototype.stateMessage;
FeesthalRoom.prototype.stateMessage = function (viewerId) {
  const m = ftBaseState.call(this, viewerId);
  m.kamerOpSlot = !!this.data.kamerOpSlot;
  const lijsten = ftEigenLijsten(this.data);
  m.eigenVragen = {
    zeg: lijsten.zeg.map(x => ({ ...x })),
    waarschijnlijk: lijsten.waarschijnlijk.map(x => ({ ...x })),
    golf: lijsten.golf.map(x => ({ ...x })),
    // Persoonlijke blufvraag: het echte antwoord ziet alleen de
    // auteur, anders is er niets meer te bluffen.
    bluf: lijsten.bluf.map(x => ({ ...x, antwoord: x.auteurId === viewerId ? x.antwoord : null })),
  };
  return m;
};

// ---------- Kamer op slot: nieuwe spelers weigeren, reconnect mag ----------
const ftBaseFetch = FeesthalRoom.prototype.fetch;
FeesthalRoom.prototype.fetch = async function (req) {
  await this.ready;
  const u = new URL(req.url);
  if ((u.pathname === "/ws" || u.pathname === "/check") && this.data?.kamerOpSlot) {
    const id = u.searchParams.get("id") || "";
    // Gekickte spelers krijgen de kick-melding van de verbeter-laag.
    if (!(id && this.data.kicked?.[id]) && !this.data.players[id]) {
      const melding = "🔒 Deze kamer is op slot gezet door de partyleider. Vraag de partyleider om de kamer weer te openen.";
      return u.pathname === "/check"
        ? json({ error: melding }, 403)
        : new Response(melding, { status: 403 });
    }
  }
  return ftBaseFetch.call(this, req);
};

// ---------- Berichten: reactie, slot, eigen vragen ----------
const ftBaseHandle = FeesthalRoom.prototype.handle;
FeesthalRoom.prototype.handle = async function (ws, raw) {
  await this.ready;
  let p = null;
  try { p = JSON.parse(raw); } catch {}
  const FT_TYPES = ["reactie", "kamerSlot", "eigenToevoegen", "eigenVerwijderen"];
  if (!p || !FT_TYPES.includes(p.type)) return ftBaseHandle.call(this, ws, raw);
  const id = ws.deserializeAttachment()?.id, me = this.data?.players?.[id];
  if (!me) return;
  const stuur = o => { try { ws.send(JSON.stringify(o)); } catch {} };
  const fout = (action, message) => stuur({ type: "error", action, message });

  // 1. Emoji-reactie: vluchtige broadcast, nooit in chatlog of opslag.
  if (p.type === "reactie") {
    const emoji = String(p.emoji || "");
    if (!FT_REACTIES.includes(emoji)) return;
    const nu = Date.now();
    this.ftReactieTijden = this.ftReactieTijden || {};
    const tijden = (this.ftReactieTijden[id] || []).filter(t => nu - t < FT_REACTIE_VENSTER_MS);
    if (tijden.length >= FT_REACTIE_MAX) { this.ftReactieTijden[id] = tijden; return; }
    tijden.push(nu);
    this.ftReactieTijden[id] = tijden;
    this.broadcast({ type: "reactie", emoji, vanId: id, vanNaam: me.name, at: nu });
    return;
  }

  // 2. Kamer op slot / weer openen (alleen host, mag ook tijdens een spel).
  if (p.type === "kamerSlot") {
    if (!me.host) return fout("kamerSlot", "Alleen de partyleider kan de kamer op slot zetten.");
    const aan = !!p.value;
    if (aan === !!this.data.kamerOpSlot) return this.commit();
    this.data.kamerOpSlot = aan;
    this.meerSay(aan
      ? "🔒 De kamer is op slot: er kunnen geen nieuwe spelers meer bij."
      : "🔓 De kamer is weer open: nieuwe spelers kunnen meedoen.");
    return this.commit();
  }

  // 3. Eigen vragen: alleen in de lobby (of op het podium, tussen spellen).
  const spel = String(p.spel || "");
  if (!FT_EIGEN_BANK[spel]) return fout("eigen", "Onbekend spel voor een eigen vraag.");
  const g = this.data.game;
  if (g && g.id !== "podium")
    return fout("eigen", "Eigen vragen invoeren of verwijderen kan in de lobby, tussen de spellen door.");
  this.data.eigenVragen = ftEigenLijsten(this.data);
  const lijst = this.data.eigenVragen[spel];

  if (p.type === "eigenVerwijderen") {
    const idx = lijst.findIndex(x => x.id === String(p.itemId || ""));
    if (idx < 0) return fout("eigen", "Deze eigen vraag bestaat niet (meer).");
    if (lijst[idx].auteurId !== id && !me.host)
      return fout("eigen", "Je kunt alleen je eigen vragen verwijderen. De partyleider kan alles verwijderen.");
    lijst.splice(idx, 1);
    stuur({ type: "ack", action: "eigen", status: "accepted", message: "Eigen vraag verwijderd." });
    return this.commit();
  }

  // eigenToevoegen
  if (lijst.length >= FT_EIGEN_MAX_PER_KAMER)
    return fout("eigen", `Deze kamer zit vol met eigen vragen voor dit spel (maximaal ${FT_EIGEN_MAX_PER_KAMER}). Verwijder er eerst eentje.`);
  if (lijst.filter(x => x.auteurId === id).length >= FT_EIGEN_MAX_PER_SPELER)
    return fout("eigen", `Je hebt al ${FT_EIGEN_MAX_PER_SPELER} eigen vragen voor dit spel. Verwijder er eerst eentje.`);
  const item = {
    id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    auteurId: id, auteurNaam: me.name, at: Date.now(),
  };
  if (spel === "bluf") {
    const zin = ftSchoon(p.tekst), antwoord = ftSchoon(p.antwoord);
    if (!zin.includes("___"))
      return fout("eigen", "Zet ___ in je zin waar het antwoord moet komen, bijvoorbeeld: De hond van Frank heet ___ .");
    if (zin.length < 8 || zin.length > 120)
      return fout("eigen", "Je zin moet tussen 8 en 120 tekens zijn.");
    if (antwoord.length < 1 || antwoord.length > 40)
      return fout("eigen", "Vul het echte antwoord in (maximaal 40 tekens). Alleen jij ziet het.");
    if (ftNorm(zin).includes(ftNorm(antwoord)))
      return fout("eigen", "Het antwoord staat al in je zin — dan valt er niets te bluffen!");
    const bestaat = lijst.some(x => ftNorm(x.tekst) === ftNorm(zin))
      || BLUF.some(x => ftNorm(x[0]) === ftNorm(zin));
    if (bestaat) return fout("eigen", "Deze blufzin bestaat al in het spel.");
    item.tekst = zin; item.antwoord = antwoord;
  } else if (spel === "golf") {
    const links = ftSchoon(p.links), rechts = ftSchoon(p.rechts);
    if (links.length < 1 || rechts.length < 1)
      return fout("eigen", "Vul beide kanten van de schaal in, bijvoorbeeld Koud en Heet.");
    if (links.length > 30 || rechts.length > 30)
      return fout("eigen", "Elke kant van de schaal mag maximaal 30 tekens zijn.");
    if (ftNorm(links) === ftNorm(rechts))
      return fout("eigen", "De twee kanten van de schaal moeten verschillend zijn.");
    const paar = (a, b) => ftNorm(a) + "|" + ftNorm(b);
    const bestaat = lijst.some(x => paar(x.links, x.rechts) === paar(links, rechts) || paar(x.rechts, x.links) === paar(links, rechts))
      || GOLF.some(([a, b]) => paar(a, b) === paar(links, rechts) || paar(b, a) === paar(links, rechts));
    if (bestaat) return fout("eigen", "Deze schaal bestaat al in het spel.");
    item.links = links; item.rechts = rechts;
  } else {
    const tekst = ftSchoon(p.tekst);
    const min = spel === "zeg" ? 3 : 5, max = spel === "zeg" ? 60 : 120;
    if (tekst.length < min)
      return fout("eigen", spel === "zeg"
        ? "Vul een categorie in van minstens 3 tekens, bijvoorbeeld: Een snack voor onderweg."
        : "Vul een stelling in van minstens 5 tekens, bijvoorbeeld: Wie valt als eerste in slaap?");
    if (tekst.length > max)
      return fout("eigen", `Dat is te lang: maximaal ${max} tekens.`);
    const bestaat = lijst.some(x => ftNorm(x.tekst) === ftNorm(tekst))
      || FT_EIGEN_BANK[spel].some(x => ftNorm(x) === ftNorm(tekst));
    if (bestaat) return fout("eigen", "Deze vraag bestaat al in het spel.");
    item.tekst = tekst;
  }
  lijst.push(item);
  stuur({ type: "ack", action: "eigen", status: "accepted", message: "✍️ Eigen vraag toegevoegd! Hij komt met voorrang in het spel." });
  return this.commit();
};

// ---------- Browserkant: wordt geladen via /features.js (als laatste) ----------
function featuresClient() {
  const FT_EMO = ["👏", "🔥", "😂", "😮", "💀", "🎉", "❤️", "👍", "🍺", "🙌"];
  const FT_SPEL_NAMEN = {
    zeg: "🗣️ Zeg hetzelfde",
    waarschijnlijk: "👉 Meest waarschijnlijke…",
    golf: "🎚️ Golflengte",
    bluf: "🤥 Blufquiz (persoonlijk)",
  };
  const st = document.createElement("style");
  st.textContent = `
 .ft-regen{position:fixed;bottom:110px;z-index:55;pointer-events:none;animation:ftZweef 2.2s ease-out forwards;text-shadow:0 4px 18px #000a}
 @keyframes ftZweef{0%{transform:translateY(0) scale(.6) rotate(0deg);opacity:0}
  15%{opacity:1}
  100%{transform:translateY(-52vh) translateX(var(--ft-drift,0px)) scale(1.35) rotate(14deg);opacity:0}}
 .ft-regen.ft-stil{animation:none;opacity:.95}
 @media (prefers-reduced-motion:reduce){.ft-regen{animation:none}}
 body[data-effects="off"] .ft-regen{animation:none}
 .ft-badge{margin:8px 0;padding:8px 12px;border-radius:12px;background:#3a2a10;border:1px solid #8a6420;color:#ffe1a8;font-weight:800;text-align:center}
 .ft-slotrij{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
 .ft-slotrij .hint{flex:1;min-width:180px;margin:0}
 .ft-slotrij button{width:auto}
 .ft-eigen-rij{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
 .ft-eigen-rij>*{flex:1;min-width:130px}
 .ft-eigen-item{display:flex;gap:8px;align-items:center;background:#141925;border:1px solid #2b3245;border-radius:12px;padding:8px 10px;margin:6px 0}
 .ft-eigen-item .ft-tekst{flex:1;min-width:0;overflow-wrap:anywhere}
 .ft-van{font-size:11px;color:var(--gold);font-weight:800;white-space:nowrap}
 .ft-weg{all:unset;cursor:pointer;font-size:16px;padding:4px 6px}
 `;
  document.head.appendChild(st);

  // ---------- 1. Reactiebalk overnemen: geen chatbericht meer ----------
  // telefoon.js maakte #reactBar met een chat-handler; die handler
  // vervangen we, zodat een reactie niet meer in de chat belandt en
  // er ook geen dubbele zweef-emoji via addMessage ontstaat.
  let bar = $("reactBar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "reactBar";
    ($("gameView") || document.body).after(bar);
  }
  bar.innerHTML = FT_EMO.map(e =>
    `<button type="button" data-ft-em="${e}" aria-label="Reactie ${e}">${e}</button>`).join("");
  bar.onclick = ev => {
    const b = ev.target.closest?.("[data-ft-em]");
    if (b) send("reactie", { emoji: b.dataset.ftEm });
  };

  let ftZwevend = 0;
  const FT_MAX_ZWEVEND = 24;
  function ftRegen(emoji) {
    if (!FT_EMO.includes(emoji) || ftZwevend >= FT_MAX_ZWEVEND) return;
    const stil = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      || document.body.dataset.effects === "off";
    const s = document.createElement("span");
    s.className = "ft-regen" + (stil ? " ft-stil" : "");
    s.setAttribute("aria-hidden", "true");
    s.textContent = emoji;
    s.style.left = (6 + Math.random() * 84) + "%";
    s.style.fontSize = Math.round(28 + Math.random() * 22) + "px";
    s.style.setProperty("--ft-drift", Math.round(Math.random() * 120 - 60) + "px");
    document.body.appendChild(s);
    ftZwevend++;
    setTimeout(() => { s.remove(); ftZwevend--; }, stil ? 1400 : 2300);
  }

  // ---------- Lobby-kaart: slot + eigen vragen ----------
  const kaart = document.createElement("div");
  kaart.className = "card";
  kaart.id = "ftKaart";
  kaart.innerHTML = `
   <div class="eyebrow">🔐 Kamer &amp; eigen vragen</div>
   <div class="ft-slotrij" style="margin-top:10px">
    <p class="hint" id="ftSlotStatus">🔓 Kamer open: iedereen met de code kan meedoen.</p>
    <button type="button" id="ftSlotKnop" class="secondary hidden">🔒 Kamer op slot zetten</button>
   </div>
   <h2>✍️ Eigen vragen</h2>
   <p class="hint" id="ftEigenHint">Verzin zelf een categorie, stelling of schaal. Eigen vragen komen met voorrang in het spel, met jouw naam erbij. Maximaal 5 per speler per spel.</p>
   <form id="ftEigenForm">
    <div class="ft-eigen-rij">
     <select id="ftSpel" aria-label="Spel voor je eigen vraag">
      <option value="zeg">🗣️ Zeg hetzelfde — categorie</option>
      <option value="waarschijnlijk">👉 Meest waarschijnlijke… — stelling</option>
      <option value="golf">🎚️ Golflengte — schaal</option>
      <option value="bluf">🤥 Blufquiz — persoonlijke zin + geheim antwoord</option>
     </select>
    </div>
    <div class="ft-eigen-rij" id="ftTekstRij">
     <input id="ftTekst" maxlength="120" autocomplete="off" placeholder="Bijvoorbeeld: Een snack voor onderweg">
    </div>
    <div class="ft-eigen-rij hidden" id="ftBlufRij">
     <input id="ftAntwoord" maxlength="40" autocomplete="off" placeholder="Het echte antwoord (alleen jij ziet dit 🙈)" aria-label="Echt antwoord op je blufzin">
    </div>
    <div class="ft-eigen-rij hidden" id="ftGolfRij">
     <input id="ftLinks" maxlength="30" autocomplete="off" placeholder="Linkerkant, bijv. Koud" aria-label="Linkerkant van de schaal">
     <input id="ftRechts" maxlength="30" autocomplete="off" placeholder="Rechterkant, bijv. Heet" aria-label="Rechterkant van de schaal">
    </div>
    <button type="submit" id="ftEigenKnop" style="width:100%">✍️ Eigen vraag toevoegen</button>
    <p class="hint" id="ftEigenMelding" aria-live="polite"></p>
   </form>
   <div id="ftEigenLijst"></div>`;
  ($("panel-home") || document.body).prepend(kaart);

  function ftMelding(tekst) {
    const el = $("ftEigenMelding");
    if (el) el.textContent = tekst || "";
  }
  function ftWisInvoer() {
    for (const id of ["ftTekst", "ftLinks", "ftRechts", "ftAntwoord"]) {
      const el = $(id);
      if (el) el.value = "";
    }
  }
  const ftSpelVeld = $("ftSpel");
  function ftSpelKeuze() {
    const spel = ftSpelVeld.value;
    $("ftTekstRij").classList.toggle("hidden", spel === "golf");
    $("ftGolfRij").classList.toggle("hidden", spel !== "golf");
    $("ftBlufRij").classList.toggle("hidden", spel !== "bluf");
    const veld = $("ftTekst");
    if (spel === "zeg") { veld.maxLength = 60; veld.placeholder = "Bijvoorbeeld: Een snack voor onderweg"; }
    if (spel === "waarschijnlijk") { veld.maxLength = 120; veld.placeholder = "Bijvoorbeeld: Wie valt als eerste in slaap op de bank?"; }
    if (spel === "bluf") { veld.maxLength = 120; veld.placeholder = "Bijvoorbeeld: De hond van Frank heet ___ ."; }
  }
  ftSpelVeld.addEventListener("change", ftSpelKeuze);
  ftSpelKeuze();
  $("ftEigenForm").onsubmit = e => {
    e.preventDefault();
    const spel = ftSpelVeld.value;
    ftMelding("");
    if (spel === "golf") {
      const links = $("ftLinks").value.trim(), rechts = $("ftRechts").value.trim();
      if (!links || !rechts) { ftMelding("Vul beide kanten van de schaal in."); return; }
      send("eigenToevoegen", { spel, links, rechts });
    } else if (spel === "bluf") {
      const tekst = $("ftTekst").value.trim(), antwoord = $("ftAntwoord").value.trim();
      if (!tekst.includes("___")) { ftMelding("Zet ___ in je zin waar het antwoord moet komen."); return; }
      if (!antwoord) { ftMelding("Vul het echte antwoord in — alleen jij ziet het."); return; }
      send("eigenToevoegen", { spel, tekst, antwoord });
    } else {
      const tekst = $("ftTekst").value.trim();
      if (!tekst) { ftMelding("Vul eerst je vraag in."); return; }
      send("eigenToevoegen", { spel, tekst });
    }
  };
  $("ftSlotKnop").onclick = () => send("kamerSlot", { value: !(state && state.kamerOpSlot) });
  $("ftEigenLijst").onclick = ev => {
    const b = ev.target.closest?.("[data-ft-weg]");
    if (!b) return;
    const [spel, itemId] = b.dataset.ftWeg.split(":");
    send("eigenVerwijderen", { spel, itemId });
  };

  function ftUpdateLobby(d) {
    const me = (d.players || []).find(p => p.id === playerId);
    const host = !!me?.host;
    const opSlot = !!d.kamerOpSlot;
    $("ftSlotStatus").textContent = opSlot
      ? "🔒 Kamer op slot: nieuwe spelers kunnen er niet meer bij. Wie al meedoet, kan gewoon opnieuw verbinden."
      : "🔓 Kamer open: iedereen met de code kan meedoen.";
    const knop = $("ftSlotKnop");
    knop.classList.toggle("hidden", !host);
    knop.textContent = opSlot ? "🔓 Kamer weer openen" : "🔒 Kamer op slot zetten";
    const bezig = !!(d.game && d.game.id !== "podium");
    if($("ftEigenKnop"))$("ftEigenKnop").disabled = bezig;
    if($("ftEigenHint"))$("ftEigenHint").textContent = bezig
      ? "Er loopt een spel: eigen vragen invoeren kan weer in de lobby, tussen de spellen door."
      : "Verzin zelf een categorie, stelling, schaal of persoonlijke blufzin. Eigen vragen komen met voorrang in het spel, met jouw naam erbij. Maximaal 5 per speler per spel.";
    const lijsten = d.eigenVragen || {};
    let html = "";
    for (const spel of ["zeg", "waarschijnlijk", "golf", "bluf"]) {
      const items = lijsten[spel] || [];
      if (!items.length) continue;
      html += `<p class="eyebrow" style="margin:12px 0 4px">${FT_SPEL_NAMEN[spel]} · ${items.length} eigen</p>`;
      html += items.map(item => {
        const tekst = spel === "golf" ? `${item.links} ⟷ ${item.rechts}`
          : spel === "bluf" ? item.tekst + (item.antwoord ? ` (antwoord: ${item.antwoord})` : " (antwoord verborgen 🙈)")
          : item.tekst;
        const magWeg = item.auteurId === playerId || host;
        return `<div class="ft-eigen-item"><span class="ft-tekst">${escapeHtml(tekst)}</span>`
          + `<span class="ft-van">van ${escapeHtml(item.auteurNaam || "een speler")}</span>`
          + (magWeg ? `<button type="button" class="ft-weg" data-ft-weg="${spel}:${escapeHtml(item.id)}" title="Verwijderen" aria-label="Eigen vraag verwijderen">🗑️</button>` : "")
          + `</div>`;
      }).join("");
    }
    if($("ftEigenLijst"))$("ftEigenLijst").innerHTML = html || '<p class="hint">Nog geen eigen vragen. Wees de eerste!</p>';
  }

  // ---------- Ontvangst: reacties + eigen/slot-meldingen ----------
  const ftBasisConnect = connect;
  connect = function () {
    ftBasisConnect();
    try {
      socket?.addEventListener?.("message", e => {
        let d;
        try { d = JSON.parse(e.data); } catch { return; }
        if (d.type === "reactie") ftRegen(d.emoji);
        else if (d.type === "ack" && d.action === "eigen") { ftMelding(d.message); ftWisInvoer(); }
        else if (d.type === "error" && (d.action === "eigen" || d.action === "kamerSlot")) ftMelding(d.message);
      });
    } catch (e) {}
  };

  const ftBasisState = renderState;
  renderState = function (d) {
    ftBasisState(d);
    ftUpdateLobby(d);
  };

  // ---------- Auteursbadge bij een eigen vraag in het spel ----------
  const ftBasisGame = renderGame;
  renderGame = function (g) {
    ftBasisGame(g);
    document.querySelectorAll("#ftEigenBadge").forEach(el => el.remove());
    if (!g?.eigenVan) return;
    const box = $("gameContent");
    if (!box) return;
    const badge = document.createElement("div");
    badge.id = "ftEigenBadge";
    badge.className = "ft-badge";
    badge.textContent = "✍️ Eigen vraag van " + g.eigenVan;
    box.prepend(badge);
  };
}
const FEATURES_JS = "(" + featuresClient.toString() + ")();";
