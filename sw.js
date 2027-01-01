/* 電波がなくても開けるように、一式を端末に置く。ほかのアプリの置き場には さわらない */
const VERSION='082a244df0',NAME='ema-keiko-'+VERSION,FILES=["./", "app.js", "art.js", "bgm.js", "data.js", "fonts/klee-600.woff2", "fonts/maru-700.woff2", "fonts/maru-900.woff2", "fx.js", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "judge.js", "manifest.webmanifest", "naze.js", "pad.js", "prints/kanji.pdf", "prints/sansu.pdf", "sansu.js", "stars.js", "strokes.js", "style.css"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ema-keiko-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
