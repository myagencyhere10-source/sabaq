const C="sabaq-aaa40d10c1";
const F=["./","./amiri-quran-arabic-400-normal-ZXDELNS3.woff2","./amiri-quran-extra-400-normal-VZWAHHLT.woff2","./amiri-quran-latin-400-normal-OFRIS5CY.woff2","./app.css","./app.js","./icon-192.png","./icon-512.png","./index.html","./licenses.txt","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("sabaq-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
