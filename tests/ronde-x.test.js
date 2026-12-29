import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/index.js";

async function haal(pad){
 const res=await worker.fetch(new Request("https://feesthal.test"+pad),{},{});
 return res.text();
}
test("ronde-x client geserveerd, versie as", async()=>{
 const js=await haal("/ronde-x.js");
 new Script(js.replace(/^var __name.*$/m,""));
 assert.match(js,/rx-verberg/);
 assert.match(js,/Spel beëindigen/);
 const pagina=await haal("/");
 assert.match(pagina,/\/ronde-x\.js\?v=20261229ck/);
});
test("sanity: null-veilige render, oude spellen weg uit stemming", async()=>{
 const kop=await import("node:fs").then(fs=>fs.readFileSync("src/onderdelen/00-kop.js","utf8"));
 assert.match(kop,/\$\("startHigher"\)\?\./);
 assert.match(kop,/rank=r\.indexOf\(p\)\+1/);
 const x=await import("node:fs").then(fs=>fs.readFileSync("src/onderdelen/feesthal-ronde-x.js","utf8"));
 assert.match(x,/AVOND_POOL\.splice/);
 assert.match(x,/delete MEER_NAMES\.keten/);
});
