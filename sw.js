// Lavagna C5: funziona anche senza internet dopo la prima apertura; quando c'e' rete prende sempre la versione nuova
// l'archivio online (Firebase) ha la sua copia offline: le sue richieste non passano dalla cache
const C='lavagna-c5-v13';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(/googleapis\.com|firebaseapp\.com|accounts\.google\.com|apis\.google\.com/.test(e.request.url))return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.match(e.request)));});