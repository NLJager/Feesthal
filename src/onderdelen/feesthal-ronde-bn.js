// RONDE BN — sanity: minder overbodige info in de UI.
// Frank 29-12: "niet zo veel overbodige info in UI.
// Verwijder overbodige balken/tekst/chips, rustiger schermen."
// De kern blijft: naam/karakter, code delen, spelers, spel
// kiezen, score/timer/fase en de hoofdactie per spel.
// Weg uit beeld: dubbele instructiebalken, informatieve
// chips/banners uit latere rondes, herhaalde uitleg en
// decoratieve labels. Functies in Instellingen/Leader en
// de echte spelknoppen blijven bereikbaar.
function rondeBnClient(){
 const css=document.createElement("style");css.id="bnCss";
 css.textContent=`
 /* Start: geen stappenbalk en geen dubbele gekozen-regel;
    de ring om het karakter zegt al genoeg. */
 html body #apStappen,html body #selGekozenStart,
 html body #selGekozenLook,html body #selGekozenThema{
  display:none!important}
 /* Eén instructie per scherm is genoeg: de spelkop en de
    hoofdactie blijven, losse Nu-doen/opdrachtbalken weg. */
 html body #apNu,html body #bjOpdracht,html body #bjVastloop,
 html body #bjWacht,html body #bjBank,html body #bjFinale,
 html body #bjReveal,html body #biFinale,html body #biWhite,
 html body .rj-banner,html body .rj-stappen,html body #rbOnboard{
  display:none!important}
 /* Informatieve chip-/bannerlagen uit BI/BJ: geen tweede
    lobby, geen uitlegchips boven het echte spel en geen
    extra podiuminfo naast de uitslag. */
 html body .bi-balk,html body .bj-balk,html body .bi-banner,
 html body .bj-banner,html body .bj-regel,html body #biLobby,
 html body #bjLobby,html body #biGeo,html body #biTeken,
 html body #biReveal,html body #biPodium,html body #bjTeken,
 html body #bjWhite,html body #bjBewijs,html body #bjPodium,
 html body #biPakketten{display:none!important}
 /* Losse tips herhalen wat het scherm al laat zien. */
 html body #axGeoTip,html body #rkGeoTip,html body .rk-tip,
 html body #rpHintHulp,html body .rp-hulp{display:none!important}
 /* Decoratie-labels en dubbele koppen weg. */
 html body #gameView .topbar .eyebrow,
 html body #panel-games .card>.eyebrow,
 html body #panel-games .card>.hint,
 html body #panel-look .card>.eyebrow,
 html body #panel-look .card>.hint{display:none!important}
 /* Feestdag blijft als korte groet, zonder uitleg eronder. */
 html body #rnFeest .rn-sub,html body #rnFeest .rn-eenheid{
  display:none!important}
 html body #rnFeest{padding:10px 14px!important}
 /* Instellingen: alleen de onderwerpen, geen ondertitels. */
 html body .rs-sub,html body .rs-uitleg{display:none!important}
 html body .rs-menu button{min-height:56px!important}
 html body #bfTekst{display:none!important}
 /* Spelkeuze rustiger: korte beschrijving, geen dubbele
    info-knop naast Zo werkt het. */
 html body #panel-games .game-tile p{
  display:-webkit-box;-webkit-line-clamp:2;
  -webkit-box-orient:vertical;overflow:hidden}
 html body #panel-games .game-tile button.rb-info-knop{
  display:none!important}
 /* Meer lucht rond de kern. */
 html body #gameContent .game-stage{margin-top:0!important}
 html body .card{scroll-margin-top:12px}`;
 document.head.appendChild(css);
}
const RONDE_BN_JS=`(${rondeBnClient.toString()})();`;
