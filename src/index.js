const HTML = String.raw`<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#11131b">
<title>Feesthal</title>
<style>
:root{color-scheme:dark;--bg:#11131b;--panel:#1b1e2a;--panel2:#242838;--gold:#e8bd69;--muted:#a8adbd;--line:#34394c}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#25283a 0,#11131b 55%);color:#f7f5ef;font:16px system-ui,-apple-system,Segoe UI,sans-serif;min-height:100vh}
main{width:min(720px,100%);margin:auto;padding:28px 18px 40px}.brand{text-align:center;margin:10px 0 28px}.brand .mark{font-size:38px}.brand h1{font-size:34px;letter-spacing:1px;margin:2px 0;color:var(--gold)}.brand p{margin:4px 0;color:var(--muted)}
.card{background:rgba(27,30,42,.96);border:1px solid var(--line);border-radius:20px;padding:20px;margin:14px 0;box-shadow:0 12px 35px #0003}
h2{font-size:19px;margin:0 0 14px}label{display:block;color:var(--muted);font-size:13px;margin:12px 0 6px}
input,select,button{font:inherit}input,select{width:100%;padding:13px 14px;border:1px solid var(--line);border-radius:12px;background:#11141e;color:#fff;outline:none}input:focus,select:focus{border-color:var(--gold)}
button{border:0;border-radius:12px;padding:13px 16px;font-weight:700;cursor:pointer;background:var(--gold);color:#211b10;width:100%;margin-top:14px}button.secondary{background:var(--panel2);color:#f7f5ef;border:1px solid var(--line)}button:disabled{opacity:.5;cursor:not-allowed}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.hidden{display:none!important}.hint,.muted{color:var(--muted);font-size:13px}.error{color:#ff9b9b;margin-top:10px;font-size:14px}
.code{font-size:38px;font-weight:800;letter-spacing:9px;color:var(--gold);text-align:center;padding:8px}.roomhead{text-align:center}.players{display:grid;gap:8px}.player{display:flex;align-items:center;gap:10px;background:#141722;padding:11px 12px;border-radius:12px}.avatar{font-size:25px}.player .name{font-weight:650}.player .meta{font-size:12px;color:var(--muted);margin-left:auto}
.chatlog{height:220px;overflow:auto;background:#11141e;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}.msg{font-size:14px;overflow-wrap:anywhere}.msg b{color:var(--gold)}.chatrow{display:flex;gap:8px}.chatrow input{min-width:0}.chatrow button{width:84px;flex-shrink:0;margin:0;padding:10px}
.status{display:flex;align-items:center;justify-content:center;gap:7px;color:var(--muted);font-size:13px;margin-top:10px}.score{margin-left:auto;color:var(--gold);font-weight:800}.player .tag{font-size:11px;color:var(--muted);margin-left:5px}.dot{width:8px;height:8px;border-radius:50%;background:#dfaa4f}.dot.ok{background:#68c995}
@media(max-width:480px){main{padding:18px 12px 30px}.card{padding:16px}.grid{grid-template-columns:1fr}.brand h1{font-size:30px}}
</style>
</head>
<body><main>
<header class="brand"><div class="mark">🎉</div><h1>FEESTHAL</h1><p>Iedereen speelt mee. Waar je ook bent.</p></header>
<section id="setup">
 <div class="card">
  <h2>Wie ben jij?</h2>
  <label for="name">Jouw spelersnaam</label><input id="name" maxlength="18" placeholder="Bijvoorbeeld: De Baas" autocomplete="nickname">
  <div class="grid">
   <div><label for="avatar">Avatar</label><select id="avatar"><option>😎</option><option>🤠</option><option>👑</option><option>🐸</option><option>🦊</option><option>🐼</option><option>👻</option><option>🤡</option></select></div>
   <div><label for="color">Kleur</label><select id="color"><option value="#e8bd69">Goud</option><option value="#70b7ff">Blauw</option><option value="#ef829d">Roze</option><option value="#82d6a5">Groen</option><option value="#b59aff">Paars</option><option value="#ff9d62">Oranje</option></select></div>
  </div>
 </div>
 <div class="card"><h2>Nieuwe kamer</h2><p class="hint">Maak een kamer aan en deel de code met je vrienden.</p><button id="create">Kamer aanmaken</button></div>
 <div class="card"><h2>Meedoen met vrienden</h2><label for="roomcode">Kamercode</label><input id="roomcode" maxlength="4" placeholder="ABCD" autocapitalize="characters" autocomplete="off"><button class="secondary" id="join">Meedoen</button><div id="error" class="error"></div></div>
</section>
<section id="lobby" class="hidden">
 <div class="card roomhead"><div class="muted">Jullie kamer</div><div class="code" id="code"></div><div class="hint">Deel deze code met je vrienden</div><button class="secondary" id="copy">Code kopiëren</button><div class="status"><span class="dot" id="dot"></span><span id="connection">Verbinden…</span></div></div>
 <div class="card"><h2>Spelers <span id="count" class="muted"></span></h2><div id="players" class="players"></div><p class="hint">Maximaal 6 spelers. Iedereen kan vanaf een eigen telefoon meedoen.</p></div>
 <div class="card"><h2>🏆 Klassement</h2><div id="scores" class="players"></div></div>
 <div class="card hidden" id="admin"><h2>⚙️ Partyleader-instellingen</h2><p class="hint">Alle wijzigingen worden direct met iedereen gesynchroniseerd.</p><label for="goal">Einddoel (punten)</label><input id="goal" type="number" min="10" max="100000" step="10" value="5000"><label for="timer">Speeltijd per ronde (seconden)</label><input id="timer" type="number" min="10" max="600" step="5" value="40"><label for="playmode">Spelmodus</label><select id="playmode"><option value="individual">Individueel</option><option value="teams">Teams (per spel opnieuw)</option></select><label for="teamcontrol">Teams indelen</label><select id="teamcontrol"><option value="players">Spelers kiezen zelf</option><option value="host">Partyleader deelt in</option></select><label for="gamechoice">Spelkeuze</label><select id="gamechoice"><option value="geo">Geo-raadsel</option><option value="draw">Teken &amp; Raad</option><option value="holland">Hollandse kennisquiz</option><option value="other">Ander spel (volgt)</option></select><div class="grid"><button id="saveSettings">Instellingen opslaan</button><button class="secondary" id="resetScores">Alle punten resetten</button></div><p id="adminnote" class="hint"></p></div>
 <div class="card"><h2>Groepschat</h2><div id="chatlog" class="chatlog"></div><form id="chatform" class="chatrow" style="margin-top:10px"><input id="chatinput" maxlength="240" placeholder="Typ een bericht…" autocomplete="off"><button type="submit">Stuur</button></form></div>
 <div class="card"><p class="hint" style="margin:0">De lobby is de eerste stap. De spelrondes en puntentelling worden hierna toegevoegd.</p><button class="secondary" id="leave">Kamer verlaten</button></div>
</section>
</main>
<script>
const $=id=>document.getElementById(id);
let socket=null,room="",playerId=localStorage.getItem("feesthal-player-id");
if(!playerId){playerId=crypto.randomUUID();localStorage.setItem("feesthal-player-id",playerId)}
let profile=null,retryTimer=null,leaving=false;
function showError(message){$("error").textContent=message}
function setConnection(ok,text){$("dot").classList.toggle("ok",ok);$("connection").textContent=text}
function profileData(){const name=$("name").value.trim();if(!name){showError("Vul eerst je spelersnaam in.");return null}return{name,id:playerId,avatar:$("avatar").value,color:$("color").value}}
async function api(path,data){const res=await fetch(path,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(data)});const out=await res.json().catch(()=>({error:"Ongeldig antwoord van de server."}));if(!res.ok)throw new Error(out.error||"Er ging iets mis.");return out}
async function createRoom(){profile=profileData();if(!profile)return;showError("");$("create").disabled=true;try{const out=await api("/api/rooms",{hostId:playerId});room=out.code;enterLobby()}catch(e){showError(e.message)}finally{$("create").disabled=false}}
async function joinRoom(){profile=profileData();if(!profile)return;const code=$("roomcode").value.trim().toUpperCase();if(!/^[A-HJ-NP-Z]{4}$/.test(code)){showError("Vul een geldige code van 4 letters in.");return}showError("");$("join").disabled=true;try{await api("/api/join",{code,id:playerId});room=code;enterLobby()}catch(e){showError(e.message)}finally{$("join").disabled=false}}
function enterLobby(){$("setup").classList.add("hidden");$("lobby").classList.remove("hidden");$("code").textContent=room;leaving=false;connect()}
function connect(){clearTimeout(retryTimer);if(!room||leaving)return;setConnection(false,"Verbinden…");const url=new URL("/api/ws/"+room,location.href);url.protocol=location.protocol==="https:"?"wss:":"ws:";url.searchParams.set("id",profile.id);url.searchParams.set("name",profile.name);url.searchParams.set("avatar",profile.avatar);url.searchParams.set("color",profile.color);socket=new WebSocket(url);socket.onopen=()=>setConnection(true,"Verbonden");socket.onmessage=e=>{let data;try{data=JSON.parse(e.data)}catch{return}if(data.type==="state")renderState(data);if(data.type==="chat")addMessage(data.message);if(data.type==="notice")$("adminnote").textContent=data.text||""};socket.onerror=()=>setConnection(false,"Verbindingsprobleem");socket.onclose=e=>{if(leaving)return;setConnection(false,e.code===4001?"Kamer vol":"Verbinding verbroken — opnieuw proberen…");retryTimer=setTimeout(connect,1800)}}
function renderState(data){const players=data.players||[];$("count").textContent="("+players.length+"/6)";$("players").innerHTML="";for(const p of players){const el=document.createElement("div");el.className="player";const av=document.createElement("span");av.className="avatar";av.textContent=p.avatar||"🙂";const nm=document.createElement("span");nm.className="name";nm.textContent=p.name;nm.style.color=p.color||"#fff";const meta=document.createElement("span");meta.className="meta";meta.textContent=p.host?"PARTYLEADER":(p.connected?"ONLINE":"OFFLINE");const score=document.createElement("span");score.className="score";score.textContent=(p.score||0)+" pt";el.append(av,nm,meta,score);$("players").append(el)}const ranked=[...players].sort((a,b)=>(b.score||0)-(a.score||0));$("scores").innerHTML="";ranked.forEach((p,i)=>{const el=document.createElement("div");el.className="player";el.textContent=["🥇 ","🥈 ","🥉 "][i]||"🏅 ";el.append(document.createTextNode(p.name+" — "+(p.score||0)+" punten"));$("scores").append(el)});const settings=data.settings||{};const me=players.find(p=>p.id===playerId);const isHost=!!(me&&me.host);$("admin").classList.toggle("hidden",!isHost);if(isHost){$("goal").value=settings.goal||5000;$("timer").value=settings.timer||40;$("playmode").value=settings.mode||"individual";$("teamcontrol").value=settings.teamControl||"players";$("gamechoice").value=settings.game||"geo"}}
function addMessage(m){const el=document.createElement("div");el.className="msg";const b=document.createElement("b");b.textContent=m.name+": ";const span=document.createElement("span");span.textContent=m.text;el.append(b,span);$("chatlog").append(el);$("chatlog").scrollTop=$("chatlog").scrollHeight}
$("create").onclick=createRoom;$("join").onclick=joinRoom;$("roomcode").addEventListener("input",e=>e.target.value=e.target.value.toUpperCase());$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(room);$("copy").textContent="Gekopieerd!"}catch{$("copy").textContent=room}};
function sendAdmin(type,payload={}){if(!socket||socket.readyState!==WebSocket.OPEN){$("adminnote").textContent="Geen verbinding met de kamer.";return}socket.send(JSON.stringify({type,...payload}))}
$("saveSettings").onclick=()=>{const goal=Math.max(10,Math.min(100000,Number($("goal").value)||5000));const timer=Math.max(10,Math.min(600,Number($("timer").value)||40));sendAdmin("settings",{settings:{goal,timer,mode:$("playmode").value,teamControl:$("teamcontrol").value,game:$("gamechoice").value}});$("adminnote").textContent="Instellingen verstuurd."};$("resetScores").onclick=()=>{if(confirm("Weet je zeker dat je alle spelerspunten wilt resetten?"))sendAdmin("resetScores")};
$("chatform").onsubmit=e=>{e.preventDefault();const text=$("chatinput").value.trim();if(!text||!socket||socket.readyState!==WebSocket.OPEN)return;socket.send(JSON.stringify({type:"chat",text}));$("chatinput").value=""};
$("leave").onclick=()=>{leaving=true;clearTimeout(retryTimer);if(socket)socket.close();room="";$("lobby").classList.add("hidden");$("setup").classList.remove("hidden");$("chatlog").innerHTML="";setConnection(false,"Niet verbonden")};
</script></body></html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/rooms" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      for (let i = 0; i < 8; i++) {
        const code = randomCode();
        const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
        const response = await stub.fetch("https://room/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ hostId: body.hostId, code }) });
        if (response.status === 201) return response;
      }
      return json({ error: "Kon geen vrije kamer maken. Probeer opnieuw." }, 503);
    }
    if (url.pathname === "/api/join" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const code = String(body.code || "").toUpperCase();
      if (!/^[A-HJ-NP-Z]{4}$/.test(code)) return json({ error: "Ongeldige kamercode." }, 400);
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      return stub.fetch("https://room/check?id=" + encodeURIComponent(body.id || ""));
    }
    const match = url.pathname.match(/^\/api\/ws\/([A-HJ-NP-Z]{4})$/);
    if (match && request.headers.get("Upgrade")?.toLowerCase() === "websocket") {
      const stub = env.ROOMS.get(env.ROOMS.idFromName(match[1]));
      const target = new URL("https://room/ws" + url.search);
      return stub.fetch(new Request(target, request));
    }
    return new Response("Not found", { status: 404 });
  }
};

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => chars[b % chars.length]).join("");
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
}

export class FeesthalRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.data = null;
    this.sockets = new Map();
    this.ready = ctx.blockConcurrencyWhile(async () => {
      this.data = await ctx.storage.get("data") || null;
    });
  }
  async fetch(request) {
    await this.ready;
    const url = new URL(request.url);
    if (url.pathname === "/create" && request.method === "POST") {
      if (this.data) return json({ error: "Kamer bestaat al." }, 409);
      const body = await request.json();
      this.data = { code: body.code, hostId: body.hostId, createdAt: Date.now(), players: {}, chat: [], settings: { goal:5000, timer:40, mode:"individual", teamControl:"players", game:"geo" } };
      await this.save();
      return json({ code: this.data.code }, 201);
    }
    if (url.pathname === "/check") {
      if (this.data && Date.now() - this.data.createdAt > 6 * 60 * 60 * 1000) { this.data = null; await this.ctx.storage.delete("data"); }
      if (!this.data) return json({ error: "Deze kamer bestaat niet (meer)." }, 404);
      const joiningId = url.searchParams.get("id") || "";
      if (!this.data.players[joiningId] && Object.values(this.data.players).filter(p => p.connected).length >= 6) return json({ error: "Deze kamer is al vol (maximaal 6 spelers)." }, 409);
      return json({ ok: true });
    }
    if (url.pathname === "/ws") {
      if (!this.data) return new Response("Kamer bestaat niet", { status: 404 });
      if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return new Response("WebSocket vereist", { status: 426 });
      const id = url.searchParams.get("id") || "";
      const name = (url.searchParams.get("name") || "").trim().slice(0, 18);
      const avatar = url.searchParams.get("avatar") || "🙂";
      const color = url.searchParams.get("color") || "#e8bd69";
      if (!id || !name) return new Response("Naam ontbreekt", { status: 400 });
      const existing = this.data.players[id];
      if (!existing && Object.values(this.data.players).filter(p => p.connected).length >= 6) return new Response("Kamer vol", { status: 409 });
      const pair = new WebSocketPair();
      const client = pair[0], server = pair[1];
      this.ctx.acceptWebSocket(server);
      server.serializeAttachment({ id });
      this.sockets.set(id, server);
      this.data.players[id] = { ...(existing || {}), id, name, avatar, color, connected: true, host: id === this.data.hostId, score: existing?.score || 0 };
      await this.save();
      server.send(JSON.stringify({ type: "state", players: Object.values(this.data.players), settings: this.data.settings }));
      this.broadcast();
      for (const message of this.data.chat) server.send(JSON.stringify({ type: "chat", message }));
      return new Response(null, { status: 101, webSocket: client });
    }
    return new Response("Not found", { status: 404 });
  }
  async webSocketMessage(ws, message) {
    await this.ready;
    let payload;
    try { payload = JSON.parse(message); } catch { return; }
    const attachment = ws.deserializeAttachment() || {};
    const player = this.data?.players?.[attachment.id];
    if (!player) return;
    if (payload.type === "settings" && player.host) { const x=payload.settings||{}; this.data.settings={goal:Math.max(10,Math.min(100000,Number(x.goal)||5000)),timer:Math.max(10,Math.min(600,Number(x.timer)||40)),mode:x.mode==="teams"?"teams":"individual",teamControl:x.teamControl==="host"?"host":"players",game:["geo","draw","holland","other"].includes(x.game)?x.game:"geo"}; await this.save(); this.broadcast(); return; }
    if (payload.type === "resetScores" && player.host) { for (const p of Object.values(this.data.players)) p.score=0; await this.save(); this.broadcast(); return; }
    if (payload.type !== "chat") return;
    const text = String(payload.text || "").trim().slice(0, 240);
    if (!text) return;
    const entry = { id: attachment.id, name: player.name, text, at: Date.now() };
    this.data.chat.push(entry);
    this.data.chat = this.data.chat.slice(-40);
    await this.save();
    this.broadcast({ type: "chat", message: entry });
  }
  async webSocketClose(ws) {
    await this.disconnect(ws);
  }
  async webSocketError(ws) {
    await this.disconnect(ws);
  }
  async disconnect(ws) {
    await this.ready;
    const attachment = ws.deserializeAttachment() || {};
    const id = attachment.id;
    if (!id || !this.data?.players?.[id]) return;
    if (this.sockets.get(id) === ws) {
      this.sockets.delete(id);
      this.data.players[id].connected = false;
      await this.save();
      this.broadcast();
    }
  }
  async save() {
    await this.ctx.storage.put("data", this.data);
  }
  broadcast(extra) {
    const state = extra || { type: "state", players: Object.values(this.data.players), settings: this.data.settings };
    const encoded = JSON.stringify(state);
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(encoded); } catch {}
    }
  }
}
