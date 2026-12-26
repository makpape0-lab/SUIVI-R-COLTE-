// Garde l'application sur l'appareil. Les données Supabase ne passent jamais par ce cache.
const C='collecte-v1',LIBS=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js','https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./',...LIBS])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!='GET')return;
 if(r.mode=='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')));
 else if(LIBS.includes(r.url))e.respondWith(caches.match(r.url).then(x=>x||fetch(r)));
});

