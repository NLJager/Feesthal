// ============================================================
// FEESTHAL eindblok: routes en pagina. Dit is het LAATSTE onderdeel van src/index.js.
// Geen andere `export default` in het bestand.
// ============================================================

// Cloudflare/esbuild (keepNames) zet __name(...)-aanroepen in de client-functies,
// maar de helper zelf staat alleen in de worker-bundle. Zonder deze regel crasht
// elk client-script direct met "ReferenceError: __name is not defined" en ziet de
// speler alleen de oude pagina. Daarom de helper voor elk script meegeven.
const CLIENT_HELPER="var __name=typeof __name==='function'?__name:function(fn){return fn};\n";
function jsResponse(src){return new Response(CLIENT_HELPER+src,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}})}

export default{
 async fetch(request,env){
  const u=new URL(request.url);

  // Pagina met alle client-scripts, in deze volgorde
  if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HTML.replace('<script src="/feest.js"></script>','').replace("</body>",'<script src="/pano.js?v=20261228aw"></script><script src="/extras.js?v=20261228aw"></script><script src="/telefoon.js?v=20261228aw"></script><script src="/meer.js?v=20261228aw"></script><script src="/alles.js?v=20261228aw"></script><script src="/feest.js?v=20261228aw"></script><script src="/zaterdag.js?v=20261228aw"></script><script src="/ux.js?v=20261228aw"></script><script src="/verbeter.js?v=20261228aw"></script><script src="/selectie.js?v=20261228aw"></script><script src="/features.js?v=20261228aw"></script><script src="/eenscherm.js?v=20261228aw"></script><script src="/plezier.js?v=20261228aw"></script><script src="/liquid.js?v=20261228aw"></script><script src="/ronde-a.js?v=20261228aw"></script><script src="/ronde-b.js?v=20261228aw"></script><script src="/ronde-c.js?v=20261228aw"></script><script src="/ronde-d.js?v=20261228aw"></script><script src="/ronde-e.js?v=20261228aw"></script><script src="/ronde-h.js?v=20261228aw"></script><script src="/ronde-i.js?v=20261228aw"></script><script src="/ronde-j.js?v=20261228aw"></script><script src="/ronde-k.js?v=20261228aw"></script><script src="/ronde-l.js?v=20261228aw"></script><script src="/ronde-n.js?v=20261228aw"></script><script src="/ronde-o.js?v=20261228aw"></script><script src="/ronde-p.js?v=20261228aw"></script><script src="/ronde-q.js?v=20261228aw"></script><script src="/ronde-r.js?v=20261228aw"></script><script src="/ronde-s.js?v=20261228aw"></script><script src="/ronde-t.js?v=20261228aw"></script><script src="/ronde-u.js?v=20261228aw"></script><script src="/ronde-v.js?v=20261228aw"></script><script src="/ronde-w.js?v=20261228aw"></script><script src="/ronde-x.js?v=20261228aw"></script><script src="/ronde-y.js?v=20261228aw"></script><script src="/ronde-z.js?v=20261228aw"></script><script src="/ronde-aa.js?v=20261228aw"></script><script src="/ronde-ab.js?v=20261228aw"></script></body>'),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});

  if(u.pathname==="/pano.js")return jsResponse(PANO_JS);
  if(u.pathname==="/extras.js")return jsResponse(EXTRA_JS);
  if(u.pathname==="/telefoon.js")return jsResponse(TELEFOON_JS);
  if(u.pathname==="/meer.js")return jsResponse(MEER_JS);
  if(u.pathname==="/alles.js")return jsResponse(ALLES_JS);
  if(u.pathname==="/feest.js")return jsResponse(FEEST_JS);
  if(u.pathname==="/zaterdag.js")return jsResponse(ZATERDAG_JS);
  if(u.pathname==="/ux.js")return jsResponse(UX_JS);
  if(u.pathname==="/verbeter.js")return jsResponse(VERBETER_JS);
  if(u.pathname==="/selectie.js")return jsResponse(SELECTIE_JS);
  if(u.pathname==="/features.js")return jsResponse(FEATURES_JS);
  if(u.pathname==="/eenscherm.js")return jsResponse(EENSCHERM_JS);
  if(u.pathname==="/plezier.js")return jsResponse(PLEZIER_JS);
  if(u.pathname==="/liquid.js")return jsResponse(LIQUID_JS);
  if(u.pathname==="/ronde-a.js")return jsResponse(RONDE_A_JS);
  if(u.pathname==="/ronde-b.js")return jsResponse(RONDE_B_JS);
  if(u.pathname==="/ronde-c.js")return jsResponse(RONDE_C_JS);
  if(u.pathname==="/ronde-d.js")return jsResponse(RONDE_D_JS);
  if(u.pathname==="/ronde-e.js")return jsResponse(RONDE_E_JS);
  if(u.pathname==="/ronde-h.js")return jsResponse(RONDE_H_JS);
  if(u.pathname==="/ronde-i.js")return jsResponse(RONDE_I_JS);
  if(u.pathname==="/ronde-j.js")return jsResponse(RONDE_J_JS);
  if(u.pathname==="/ronde-k.js")return jsResponse(RONDE_K_JS);
  if(u.pathname==="/ronde-l.js")return jsResponse(RONDE_L_JS);
  if(u.pathname==="/ronde-n.js")return jsResponse(RONDE_N_JS);
  if(u.pathname==="/ronde-o.js")return jsResponse(RONDE_O_JS);
  if(u.pathname==="/ronde-p.js")return jsResponse(RONDE_P_JS);
  if(u.pathname==="/ronde-q.js")return jsResponse(RONDE_Q_JS);
  if(u.pathname==="/ronde-r.js")return jsResponse(RONDE_R_JS);
  if(u.pathname==="/ronde-s.js")return jsResponse(RONDE_S_JS);
  if(u.pathname==="/ronde-t.js")return jsResponse(RONDE_T_JS);
  if(u.pathname==="/ronde-u.js")return jsResponse(RONDE_U_JS);
  if(u.pathname==="/ronde-v.js")return jsResponse(RONDE_V_JS);
  if(u.pathname==="/ronde-w.js")return jsResponse(RONDE_W_JS);
  if(u.pathname==="/ronde-x.js")return jsResponse(RONDE_X_JS);
  if(u.pathname==="/ronde-y.js")return jsResponse(RONDE_Y_JS);
  if(u.pathname==="/ronde-z.js")return jsResponse(RONDE_Z_JS);
  if(u.pathname==="/ronde-aa.js")return jsResponse(RONDE_AA_JS);
  if(u.pathname==="/ronde-ab.js")return jsResponse(RONDE_AB_JS);
  if(u.pathname==="/api/streetview-config"){
   return new Response(JSON.stringify({beschikbaar:!!env?.GOOGLE_MAPS_API_KEY}),
    {headers:{"content-type":"application/json","cache-control":"no-store"}});
  }
  if(u.pathname.startsWith("/pano-foto/")){
   // Stateless: DO en worker zijn andere isolates, dus bouw de
   // tokenmap hier opnieuw op uit de gecureerde plekken.
   const token=u.pathname.slice(11);
   let bron=globalThis.__panoFoto?.get(token);
   if(!bron){
    for(const plek of PANO_PLEKKEN){
     for(const kandidaat of [plek.img,String(plek.img).replace("/1920px-","/1280px-")]){
      let h=5381;const s=String(kandidaat);
      for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
      if(h.toString(36)+s.length.toString(36)===token){bron=kandidaat;break}
     }
     if(bron)break;
    }
   }
   if(!bron)return new Response("Not found",{status:404});
   const varianten=[bron,bron.replace("/1280px-","/800px-"),
    bron.replace("/1280px-","/1920px-"),bron.replace("/1920px-","/1280px-")];
   for(const v of [...new Set(varianten)]){
    try{
     const foto=await fetch(v);
     if(foto.ok)return new Response(foto.body,{status:200,headers:{
      "content-type":foto.headers.get("content-type")||"image/jpeg",
      "cache-control":"public, max-age=86400"}});
    }catch(e){}
   }
   return new Response("Foto niet bereikbaar",{status:502});
  }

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
