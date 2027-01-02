/* Startet den Player auch ohne Internet. Erst das Netz fragen, sonst die letzte Kopie nehmen. Die Bilder in textur/ ändern sich nie (neues Bild = neuer Name), dort reicht die Kopie. */
const C='plattenspieler-seite';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','alt/','manifest.webmanifest','icon.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const holen=()=>fetch(e.request).then(r=>{const k=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r});
 e.respondWith(u.pathname.includes('/textur/')?caches.match(e.request).then(r=>r||holen()):holen().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
