// ============================================================
// FEESTHAL eindblok: routes en pagina. Dit is het LAATSTE onderdeel van src/index.js.
// Geen andere `export default` in het bestand.
// ============================================================

function jsResponse(src){return new Response(src,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}})}

export default{
 async fetch(request,env){
  const u=new URL(request.url);

  // Pagina met alle client-scripts, in deze volgorde
  if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HTML.replace('<script src="/feest.js"></script>','').replace("</body>",'<script src="/pano.js?v=20261227b"></script><script src="/extras.js?v=20261227b"></script><script src="/telefoon.js?v=20261227b"></script><script src="/meer.js?v=20261227b"></script><script src="/alles.js?v=20261227b"></script><script src="/feest.js?v=20261227b"></script></body>'),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});

  if(u.pathname==="/pano.js")return jsResponse(PANO_JS);
  if(u.pathname==="/extras.js")return jsResponse(EXTRA_JS);
  if(u.pathname==="/telefoon.js")return jsResponse(TELEFOON_JS);
  if(u.pathname==="/meer.js")return jsResponse(MEER_JS);
  if(u.pathname==="/alles.js")return jsResponse(ALLES_JS);
  if(u.pathname==="/feest.js")return jsResponse(FEEST_JS);

  // Alltime-klassement (aparte opslag)
  if(u.pathname==="/api/lb")return env.ROOMS.get(env.ROOMS.idFromName("GLOBAL")).fetch("https://room/lb-get");

  if(u.pathname==="/api/rooms"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const hostId=String(b.hostId||"").slice(0,64);
   if(!hostId)return json({error:"Ontbrekende speler-id."},400);
   for(let i=0;i<8;i++){
    const code=randomCode();
    const r=await env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({hostId,code})});
    if(r.status===201)return r;
   }
   return json({error:"Kon geen vrije kamer maken."},503);
  }
  if(u.pathname==="/api/join"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const code=String(b.code||"").toUpperCase();
   if(!ROOM_CODE.test(code))return json({error:"Ongeldige kamercode."},400);
   return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/check?id="+encodeURIComponent(String(b.id||"").slice(0,64)));
  }
  const m=u.pathname.match(/^\/api\/ws\/([A-HJ-NP-Z]{4})$/);
  if(m&&request.headers.get("Upgrade")?.toLowerCase()==="websocket")return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(new Request(new URL("https://room/ws"+u.search),request));

  return new Response("Not found",{status:404});
 }
};
