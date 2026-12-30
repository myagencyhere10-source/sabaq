const C="sabaq-c75e2b41fc";
const F=["./","./app.css","./app.js","./icon-192.png","./icon-512.png","./index.html","./licenses.txt","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./scheherazade-new-arabic-400-normal-OIWWC56W.woff2","./scheherazade-new-extra-400-normal-EDBVSD4L.woff2","./scheherazade-new-latin-400-normal-FJHCDNMC.woff2","./scheherazade-new-latin-ext-400-normal-4SI6AAKG.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("sabaq-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
