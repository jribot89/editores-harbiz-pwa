const CACHE='harbiz-shell-v6.1-20261210';
const SHELL=['./','./index.html','./harbiz.webmanifest','./harbiz-icon-192.png','./harbiz-icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('harbiz-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),allowed=SHELL.map(p=>new URL(p,self.registration.scope).href);if(e.request.method!=='GET'||u.origin!==self.location.origin||!allowed.includes(u.href))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return;}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
