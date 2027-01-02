// ============================================================
// FEESTHAL eindblok: routes en pagina. Dit is het LAATSTE onderdeel van src/index.js.
// Geen andere `export default` in het bestand.
// ============================================================

// Cloudflare/esbuild (keepNames) zet __name(...)-aanroepen in de client-functies,
// maar de helper zelf staat alleen in de worker-bundle. Zonder deze regel crasht
// elk client-script direct met "ReferenceError: __name is not defined" en ziet de
// speler alleen de oude pagina. Daarom de helper voor elk script meegeven.
const CLIENT_HELPER="var __name=typeof __name==='function'?__name:function(fn){return fn};\n";
const SCRIPT_VERSIE="20261230dc";
// App-bundelrevision staat apart van de legacy losse scripts.
// Zo invalideert een UI-update alleen /app.js en blijven bestaande
// routes en hun cachecontract ongewijzigd.
const APP_REV="20270102dq";
// RONDE CS (FOUC): alle client-lagen in EEN bundel i.p.v. ~73 losse
// script-requests die elk na elkaar de opmaak overschreven (flitsen
// van oude versies bij eerste laad). Elke laag staat in eigen
// try/catch zodat een fout de rest niet stopt, net als bij losse
// scripts. GAMEFLOW staat na de renderfoutgrens en vangt eigen
// state-renderfouten op; daarna wordt het laadscherm weggehaald.
const APP_LAGEN=[PANO_JS,EXTRA_JS,TELEFOON_JS,MEER_JS,ALLES_JS,FEEST_JS,ZATERDAG_JS,UX_JS,VERBETER_JS,SELECTIE_JS,FEATURES_JS,EENSCHERM_JS,PLEZIER_JS,LIQUID_JS,RONDE_A_JS,RONDE_B_JS,RONDE_C_JS,RONDE_D_JS,RONDE_E_JS,RONDE_H_JS,RONDE_I_JS,RONDE_J_JS,RONDE_K_JS,RONDE_L_JS,RONDE_N_JS,RONDE_O_JS,RONDE_P_JS,RONDE_Q_JS,RONDE_R_JS,RONDE_S_JS,RONDE_T_JS,RONDE_U_JS,RONDE_V_JS,RONDE_W_JS,RONDE_X_JS,RONDE_Y_JS,RONDE_Z_JS,RONDE_AA_JS,RONDE_AB_JS,RONDE_AC_JS,RONDE_AD_JS,RONDE_AE_JS,RONDE_AF_JS,RONDE_AG_JS,RONDE_AH_JS,RONDE_AI_JS,RONDE_AJ_JS,RONDE_AK_JS,RONDE_AP_JS,RONDE_AV_JS,RONDE_AQ_JS,RONDE_AT_JS,RONDE_AS_JS,RONDE_AR_JS,RONDE_AU_JS,RONDE_AN_JS,RONDE_AX_JS,RONDE_AY_JS,RONDE_AZ_JS,RONDE_BA_JS,RONDE_BB_JS,RONDE_BC_JS,RONDE_BD_JS,RONDE_BE_JS,RONDE_BF_JS,RONDE_BI_JS,RONDE_BJ_JS,RONDE_BK_JS,RONDE_BL_JS,RONDE_BM_JS,RONDE_BN_JS,RONDE_CL_JS,RONDE_CM_JS,RONDE_CN_JS,RONDE_CO_JS,RONDE_CP_JS,RONDE_CQ_JS,RONDE_CR_JS,RONDE_CT_JS,RONDE_CU_JS,RONDE_CW_JS,RONDE_CV_JS,RONDE_CY_JS,RONDE_CZ_JS,RONDE_DA_JS,RONDE_DB_JS,RONDE_DC_JS,RONDE_DD_JS,RONDE_DE_JS,RONDE_DF_JS,RONDE_DG_JS,RONDE_DH_JS,RONDE_DI_JS,RONDE_DJ_JS,RONDE_DL_JS,RONDE_DO_JS,RONDE_DP_JS,GAMEFLOW_JS,RONDE_DQ_JS,RONDE_AL_JS];
const APP_JS=APP_LAGEN.map(function(s){return "try{"+s+"}catch(e){console.error('Feesthal-laag',e)}"}).join("\n;\n")
 +"\n;try{requestAnimationFrame(function(){requestAnimationFrame(function(){try{document.documentElement.classList.add('fh-klaar')}catch(e){}})})}catch(e){try{document.documentElement.classList.add('fh-klaar')}catch(_){}};\n";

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
  if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HTML.replace('<script src="/feest.js"></script>','').replace("</body>",'<script src="/app.js?v=20261230dc&r='+APP_REV+'"></script></body>'),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});

  if(u.pathname==="/app.js")return jsResponse(APP_JS,u);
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
  if(u.pathname==="/ronde-cr.js")return jsResponse(RONDE_CR_JS,u);
  if(u.pathname==="/ronde-ct.js")return jsResponse(RONDE_CT_JS,u);
  if(u.pathname==="/ronde-cu.js")return jsResponse(RONDE_CU_JS,u);
  if(u.pathname==="/ronde-cw.js")return jsResponse(RONDE_CW_JS,u);
  if(u.pathname==="/ronde-cv.js")return jsResponse(RONDE_CV_JS,u);
  if(u.pathname==="/ronde-cy.js")return jsResponse(RONDE_CY_JS,u);
  if(u.pathname==="/ronde-cz.js")return jsResponse(RONDE_CZ_JS,u);
  if(u.pathname==="/ronde-da.js")return jsResponse(RONDE_DA_JS,u);
  if(u.pathname==="/ronde-db.js")return jsResponse(RONDE_DB_JS,u);
  if(u.pathname==="/ronde-dc.js")return jsResponse(RONDE_DC_JS,u);
  if(u.pathname==="/ronde-dd.js")return jsResponse(RONDE_DD_JS,u);
  if(u.pathname==="/ronde-de.js")return jsResponse(RONDE_DE_JS,u);
  if(u.pathname==="/ronde-df.js")return jsResponse(RONDE_DF_JS,u);
  if(u.pathname==="/ronde-dg.js")return jsResponse(RONDE_DG_JS,u);
  if(u.pathname==="/ronde-dh.js")return jsResponse(RONDE_DH_JS,u);
  if(u.pathname==="/ronde-di.js")return jsResponse(RONDE_DI_JS,u);
  if(u.pathname==="/ronde-dj.js")return jsResponse(RONDE_DJ_JS,u);
  if(u.pathname==="/ronde-dl.js")return jsResponse(RONDE_DL_JS,u);
  if(u.pathname==="/ronde-do.js")return jsResponse(RONDE_DO_JS,u);
  if(u.pathname==="/ronde-dp.js")return jsResponse(RONDE_DP_JS,u);
  if(u.pathname==="/ronde-dq.js")return jsResponse(RONDE_DQ_JS,u);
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
