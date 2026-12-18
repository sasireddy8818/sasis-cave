// Checks that every menu photo URL answers with an image. Run: npm run check:images
import {MENU,photo} from '../shared/menu.js';
let bad=0;
await Promise.all(MENU.map(async m=>{
 try{const r=await fetch(photo(m.img,400),{method:'HEAD',signal:AbortSignal.timeout(10000)});
  const ok=r.ok&&(r.headers.get('content-type')||'').startsWith('image/');
  console.log((ok?'OK   ':'FAIL ')+m.id.padEnd(4)+m.name+(ok?'':' (HTTP '+r.status+')'));if(!ok)bad++}
 catch(e){console.log('FAIL '+m.id.padEnd(4)+m.name+' ('+e.message+')');bad++}}));
console.log(bad?`\n${bad} photo(s) failed. Replace their ids in shared/menu.js.`:'\nAll photos reachable.');
process.exit(bad?1:0);
