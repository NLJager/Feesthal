// ============================================================
// FEESTHAL eindblok: routes en pagina. Dit is het LAATSTE onderdeel van src/index.js.
// Geen andere `export default` in het bestand.
// ============================================================

// Cloudflare/esbuild (keepNames) zet __name(...)-aanroepen in de client-functies,
// maar de helper zelf staat alleen in de worker-bundle. Zonder deze regel crasht
// elk client-script direct met "ReferenceError: __name is not defined" en ziet de
// speler alleen de oude pagina. Daarom de helper voor elk script meegeven.
const CLIENT_HELPER="var __name=typeof __name==='function'?__name:function(fn){return fn};\n";
const SCRIPT_VERSIE="20261230cq";
// Scripts zijn versie-gestempeld in de URL; alleen de huidige
// versie mag immutable gecached worden. HTML blijft no-store,
// dus een versie-bump invalideert alles netjes.
function jsResponse(src,u){
 const huidig=u&&u.searchParams.get("v")===SCRIPT_VERSIE;
 return new Response(CLIENT_HELPER+src,{headers:{"content-type":"text/javascript; charset=utf-8",
  "cache-control":huidig?"public, max-age=31536000, immutable":"no-store"}})}

async function kamerFetch(env,code,pad,opties){
 try{
  return await env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(pad,opties);
 }catch(e){
  console.error("Feesthal kamerfout",e);
  const melding=String(e?.message||e);
  // Echte oorzaak 28-12: gratis Durable Objects-daglimiet op.
  // Eerlijk in het Nederlands, geen "Ongeldig antwoord" meer.
  if(/Exceeded allowed volume|free tier/i.test(melding))
   return json({error:"De gratis serverlimiet voor vandaag is bereikt (aparte Durable Objects-teller, niet de Workers-requests in het dashboard), dus een lobby starten lukt nu niet. Na 01:00 (Nederlandse tijd) kan het weer."},503);
  return json({error:"De kamer kon niet worden gestart. Probeer het opnieuw. ("+melding.slice(0,180)+")"},502);
 }
}
export default{
 async fetch(request,env){
  const u=new URL(request.url);

  // Pagina met alle client-scripts, in deze volgorde
  if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HTML.replace('<script src="/feest.js"></script>','').replace("</body>",'<script src="/pano.js?v=20261230cq"></script><script src="/extras.js?v=20261230cq"></script><script src="/telefoon.js?v=20261230cq"></script><script src="/meer.js?v=20261230cq"></script><script src="/alles.js?v=20261230cq"></script><script src="/feest.js?v=20261230cq"></script><script src="/zaterdag.js?v=20261230cq"></script><script src="/ux.js?v=20261230cq"></script><script src="/verbeter.js?v=20261230cq"></script><script src="/selectie.js?v=20261230cq"></script><script src="/features.js?v=20261230cq"></script><script src="/eenscherm.js?v=20261230cq"></script><script src="/plezier.js?v=20261230cq"></script><script src="/liquid.js?v=20261230cq"></script><script src="/ronde-a.js?v=20261230cq"></script><script src="/ronde-b.js?v=20261230cq"></script><script src="/ronde-c.js?v=20261230cq"></script><script src="/ronde-d.js?v=20261230cq"></script><script src="/ronde-e.js?v=20261230cq"></script><script src="/ronde-h.js?v=20261230cq"></script><script src="/ronde-i.js?v=20261230cq"></script><script src="/ronde-j.js?v=20261230cq"></script><script src="/ronde-k.js?v=20261230cq"></script><script src="/ronde-l.js?v=20261230cq"></script><script src="/ronde-n.js?v=20261230cq"></script><script src="/ronde-o.js?v=20261230cq"></script><script src="/ronde-p.js?v=20261230cq"></script><script src="/ronde-q.js?v=20261230cq"></script><script src="/ronde-r.js?v=20261230cq"></script><script src="/ronde-s.js?v=20261230cq"></script><script src="/ronde-t.js?v=20261230cq"></script><script src="/ronde-u.js?v=20261230cq"></script><script src="/ronde-v.js?v=20261230cq"></script><script src="/ronde-w.js?v=20261230cq"></script><script src="/ronde-x.js?v=20261230cq"></script><script src="/ronde-y.js?v=20261230cq"></script><script src="/ronde-z.js?v=20261230cq"></script><script src="/ronde-aa.js?v=20261230cq"></script><script src="/ronde-ab.js?v=20261230cq"></script><script src="/ronde-ac.js?v=20261230cq"></script><script src="/ronde-ad.js?v=20261230cq"></script><script src="/ronde-ae.js?v=20261230cq"></script><script src="/ronde-af.js?v=20261230cq"></script><script src="/ronde-ag.js?v=20261230cq"></script><script src="/ronde-ah.js?v=20261230cq"></script><script src="/ronde-ai.js?v=20261230cq"></script><script src="/ronde-aj.js?v=20261230cq"></script><script src="/ronde-ak.js?v=20261230cq"></script><script src="/ronde-ap.js?v=20261230cq"></script><script src="/ronde-av.js?v=20261230cq"></script><script src="/ronde-aq.js?v=20261230cq"></script><script src="/ronde-at.js?v=20261230cq"></script><script src="/ronde-as.js?v=20261230cq"></script><script src="/ronde-ar.js?v=20261230cq"></script><script src="/ronde-au.js?v=20261230cq"></script><script src="/ronde-an.js?v=20261230cq"></script><script src="/ronde-ax.js?v=20261230cq"></script><script src="/ronde-ay.js?v=20261230cq"></script><script src="/ronde-az.js?v=20261230cq"></script><script src="/ronde-ba.js?v=20261230cq"></script><script src="/ronde-bb.js?v=20261230cq"></script><script src="/ronde-bc.js?v=20261230cq"></script><script src="/ronde-bd.js?v=20261230cq"></script><script src="/ronde-be.js?v=20261230cq"></script><script src="/ronde-bf.js?v=20261230cq"></script><script src="/ronde-bi.js?v=20261230cq"></script><script src="/ronde-bj.js?v=20261230cq"></script><script src="/ronde-bk.js?v=20261230cq"></script><script src="/ronde-bl.js?v=20261230cq"></script><script src="/ronde-bm.js?v=20261230cq"></script><script src="/ronde-bn.js?v=20261230cq"></script><script src="/ronde-cl.js?v=20261230cq"></script><script src="/ronde-cm.js?v=20261230cq"></script><script src="/ronde-cn.js?v=20261230cq"></script><script src="/ronde-co.js?v=20261230cq"></script><script src="/ronde-cp.js?v=20261230cq"></script><script src="/ronde-cq.js?v=20261230cq"></script><script src="/ronde-al.js?v=20261230cq"></script></body>'),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});

  if(u.pathname==="/pano.js")return jsResponse(PANO_JS,u);
  if(u.pathname==="/extras.js")return jsResponse(EXTRA_JS,u);
  if(u.pathname==="/telefoon.js")return jsResponse(TELEFOON_JS,u);
  if(u.pathname==="/meer.js")return jsResponse(MEER_JS,u);
  if(u.pathname==="/alles.js")return jsResponse(ALLES_JS,u);
  if(u.pathname==="/feest.js")return jsResponse(FEEST_JS,u);
  if(u.pathname==="/zaterdag.js")return jsResponse(ZATERDAG_JS,u);
  if(u.pathname==="/ux.js")return jsResponse(UX_JS,u);
  if(u.pathname==="/verbeter.js")return jsResponse(VERBETER_JS,u);
  if(u.pathname==="/selectie.js")return jsResponse(SELECTIE_JS,u);
  if(u.pathname==="/features.js")return jsResponse(FEATURES_JS,u);
  if(u.pathname==="/eenscherm.js")return jsResponse(EENSCHERM_JS,u);
  if(u.pathname==="/plezier.js")return jsResponse(PLEZIER_JS,u);
  if(u.pathname==="/liquid.js")return jsResponse(LIQUID_JS,u);
  if(u.pathname==="/ronde-a.js")return jsResponse(RONDE_A_JS,u);
  if(u.pathname==="/ronde-b.js")return jsResponse(RONDE_B_JS,u);
  if(u.pathname==="/ronde-c.js")return jsResponse(RONDE_C_JS,u);
  if(u.pathname==="/ronde-d.js")return jsResponse(RONDE_D_JS,u);
  if(u.pathname==="/ronde-e.js")return jsResponse(RONDE_E_JS,u);
  if(u.pathname==="/ronde-h.js")return jsResponse(RONDE_H_JS,u);
  if(u.pathname==="/ronde-i.js")return jsResponse(RONDE_I_JS,u);
  if(u.pathname==="/ronde-j.js")return jsResponse(RONDE_J_JS,u);
  if(u.pathname==="/ronde-k.js")return jsResponse(RONDE_K_JS,u);
  if(u.pathname==="/ronde-l.js")return jsResponse(RONDE_L_JS,u);
  if(u.pathname==="/ronde-n.js")return jsResponse(RONDE_N_JS,u);
  if(u.pathname==="/ronde-o.js")return jsResponse(RONDE_O_JS,u);
  if(u.pathname==="/ronde-p.js")return jsResponse(RONDE_P_JS,u);
  if(u.pathname==="/ronde-q.js")return jsResponse(RONDE_Q_JS,u);
  if(u.pathname==="/ronde-r.js")return jsResponse(RONDE_R_JS,u);
  if(u.pathname==="/ronde-s.js")return jsResponse(RONDE_S_JS,u);
  if(u.pathname==="/ronde-t.js")return jsResponse(RONDE_T_JS,u);
  if(u.pathname==="/ronde-u.js")return jsResponse(RONDE_U_JS,u);
  if(u.pathname==="/ronde-v.js")return jsResponse(RONDE_V_JS,u);
  if(u.pathname==="/ronde-w.js")return jsResponse(RONDE_W_JS,u);
  if(u.pathname==="/ronde-x.js")return jsResponse(RONDE_X_JS,u);
  if(u.pathname==="/ronde-y.js")return jsResponse(RONDE_Y_JS,u);
  if(u.pathname==="/ronde-z.js")return jsResponse(RONDE_Z_JS,u);
  if(u.pathname==="/ronde-aa.js")return jsResponse(RONDE_AA_JS,u);
  if(u.pathname==="/ronde-ab.js")return jsResponse(RONDE_AB_JS,u);
  if(u.pathname==="/ronde-ac.js")return jsResponse(RONDE_AC_JS,u);
  if(u.pathname==="/ronde-ad.js")return jsResponse(RONDE_AD_JS,u);
  if(u.pathname==="/ronde-ae.js")return jsResponse(RONDE_AE_JS,u);
  if(u.pathname==="/ronde-af.js")return jsResponse(RONDE_AF_JS,u);
  if(u.pathname==="/ronde-ag.js")return jsResponse(RONDE_AG_JS,u);
  if(u.pathname==="/ronde-ah.js")return jsResponse(RONDE_AH_JS,u);
  if(u.pathname==="/ronde-ai.js")return jsResponse(RONDE_AI_JS,u);
  if(u.pathname==="/ronde-aj.js")return jsResponse(RONDE_AJ_JS,u);
  if(u.pathname==="/ronde-ak.js")return jsResponse(RONDE_AK_JS,u);
  if(u.pathname==="/ronde-ap.js")return jsResponse(RONDE_AP_JS,u);
  if(u.pathname==="/ronde-cm.js")return jsResponse(RONDE_CM_JS,u);
  if(u.pathname==="/ronde-cn.js")return jsResponse(RONDE_CN_JS,u);
  if(u.pathname==="/ronde-co.js")return jsResponse(RONDE_CO_JS,u);
  if(u.pathname==="/ronde-cp.js")return jsResponse(RONDE_CP_JS,u);
  if(u.pathname==="/ronde-cq.js")return jsResponse(RONDE_CQ_JS,u);
  if(u.pathname==="/ronde-al.js")return jsResponse(RONDE_AL_JS,u);
  if(u.pathname==="/ronde-an.js")return jsResponse(RONDE_AN_JS,u);
  if(u.pathname==="/ronde-ax.js")return jsResponse(RONDE_AX_JS,u);
  if(u.pathname==="/ronde-ay.js")return jsResponse(RONDE_AY_JS,u);
  if(u.pathname==="/ronde-az.js")return jsResponse(RONDE_AZ_JS,u);
  if(u.pathname==="/ronde-ba.js")return jsResponse(RONDE_BA_JS,u);
  if(u.pathname==="/ronde-bb.js")return jsResponse(RONDE_BB_JS,u);
  if(u.pathname==="/ronde-bc.js")return jsResponse(RONDE_BC_JS,u);
  if(u.pathname==="/ronde-bd.js")return jsResponse(RONDE_BD_JS,u);
  if(u.pathname==="/ronde-be.js")return jsResponse(RONDE_BE_JS,u);
  if(u.pathname==="/ronde-bf.js")return jsResponse(RONDE_BF_JS,u);
  if(u.pathname==="/ronde-bi.js")return jsResponse(RONDE_BI_JS,u);
  if(u.pathname==="/ronde-bj.js")return jsResponse(RONDE_BJ_JS,u);
  if(u.pathname==="/ronde-bk.js")return jsResponse(RONDE_BK_JS,u);
  if(u.pathname==="/ronde-bl.js")return jsResponse(RONDE_BL_JS,u);
  if(u.pathname==="/ronde-bm.js")return jsResponse(RONDE_BM_JS,u);
  if(u.pathname==="/ronde-bn.js")return jsResponse(RONDE_BN_JS,u);
  if(u.pathname==="/ronde-cl.js")return jsResponse(RONDE_CL_JS,u);
  if(u.pathname==="/ronde-aq.js")return jsResponse(RONDE_AQ_JS,u);
  if(u.pathname==="/ronde-au.js")return jsResponse(RONDE_AU_JS,u);
  if(u.pathname==="/ronde-av.js")return jsResponse(RONDE_AV_JS,u);
  if(u.pathname==="/ronde-at.js")return jsResponse(RONDE_AT_JS,u);
  if(u.pathname==="/ronde-as.js")return jsResponse(RONDE_AS_JS,u);
  if(u.pathname==="/ronde-ar.js")return jsResponse(RONDE_AR_JS,u);
  if(u.pathname==="/api/streetview-config"){
   // Route-keuze: Google JS alleen expliciet (labels uit), daarna
   // gratis Mapillary-hoofdroute, daarna Google Embed, anders
   // Panoramax/Wikimedia-360-foto. Google-sleutel nooit in config.
   // Mapillary client-token is alleen-lezen en moet in de browser
   // voor MapillaryJS; geef het alleen mee als die route actief is.
   // Zet nooit het Mapillary client-secret in de Worker.
   const route=streetviewRoute(env);
   return new Response(JSON.stringify({
    beschikbaar:route!=="foto",route,fallback:"360-foto",
    mapillaryToken:route==="mapillary"?mapillaryToken(env):null}),
    {headers:{"content-type":"application/json","cache-control":"no-store"}});
  }
  if(u.pathname==="/api/maps-js-loader.js"){
   // Maps JavaScript API-route (voorbereid, inert zonder sleutel):
   // laadt Google Maps JS pas als Frank een sleutel in de Worker
   // zet én STREETVIEW_ROUTE=js. Sleutel hoort in Google Cloud
   // beperkt te worden op HTTP-referrer + API.
   if(!env?.GOOGLE_MAPS_API_KEY||env?.STREETVIEW_ROUTE!=="js")
    return new Response("// Street View JS-route niet actief\n",
     {status:404,headers:{"content-type":"text/javascript","cache-control":"no-store"}});
   const js="window.__fhMapsKlaar=new Promise(function(res,rej){"
    +"window.__fhMapsCb=function(){res(window.google)};"
    +"window.gm_authFailure=function(){rej(new Error('gm_authFailure'))};"
    +"var s=document.createElement('script');s.async=true;"
    +"s.src='https://maps.googleapis.com/maps/api/js?key="
    +encodeURIComponent(env.GOOGLE_MAPS_API_KEY)
    +"&v=weekly&callback=__fhMapsCb';"
    +"s.onerror=function(){rej(new Error('maps-js laden mislukt'))};"
    +"document.head.appendChild(s);});\n";
   return new Response(js,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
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
     const foto=await fetch(v,{headers:{
      "user-agent":"Feesthal/1.0 (https://feesthal.franklankhorst123.workers.dev/; party game)",
      "accept":"image/avif,image/webp,image/jpeg,image/*"}});
     if(foto.ok)return new Response(foto.body,{status:200,headers:{
      "content-type":foto.headers.get("content-type")||"image/jpeg",
      "cache-control":"public, max-age=86400"}});
    }catch(e){}
   }
   return new Response("Foto niet bereikbaar",{status:502});
  }

  // Alltime-klassement (aparte opslag)
  if(u.pathname==="/api/lb")return kamerFetch(env,"GLOBAL","https://room/lb-get");

  if(u.pathname==="/api/rooms"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const hostId=String(b.hostId||"").slice(0,64);
   if(!hostId)return json({error:"Ontbrekende speler-id."},400);
   for(let i=0;i<8;i++){
    const code=randomCode();
    const r=await kamerFetch(env,code,"https://room/create",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({hostId,code})});
    if(r.status===502||r.status===503)return r;
    if(r.status===201)return r;
   }
   return json({error:"Kon geen vrije kamer maken."},503);
  }
  if(u.pathname==="/api/join"&&request.method==="POST"){
   const b=await request.json().catch(()=>({}));
   const code=String(b.code||"").toUpperCase();
   if(!ROOM_CODE.test(code))return json({error:"Ongeldige kamercode."},400);
   return kamerFetch(env,code,"https://room/check?id="+encodeURIComponent(String(b.id||"").slice(0,64)));
  }
  const m=u.pathname.match(/^\/api\/ws\/([A-HJ-NP-Z]{4})$/);
  if(m&&request.headers.get("Upgrade")?.toLowerCase()==="websocket")return kamerFetch(env,m[1],new Request(new URL("https://room/ws"+u.search),request));

  return new Response("Not found",{status:404});
 }
};
