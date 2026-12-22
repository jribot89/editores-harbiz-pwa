'use strict';
const SCOPE_SUFFIX='@'+new URL(self.registration.scope).pathname;
const CACHE='harbiz-shell-v6.11.0-20261222-rc3-semanas-compacto-plantilla'+SCOPE_SUFFIX;
const SHELL=['./','./index.html','./harbiz.webmanifest','./harbiz-icon-192.png','./harbiz-icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{try{for(const path of SHELL){const url=new URL(path,self.registration.scope);url.searchParams.set('__shell',CACHE);const response=await fetch(url.href,{cache:'reload'});if(!response.ok)throw new Error('Shell HTTP '+response.status);if(path==='./'||path==='./index.html'){const html=await response.clone().text();if(!html.includes('<title>Editores Harbiz v6.11.0</title>')||!html.includes('name="harbiz-build" content="6.11.0-rc3-semanas-compacto-plantilla"'))throw new Error('Shell version mismatch');}await c.put(path,response);}}catch(err){await caches.delete(CACHE);throw err;}})));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('harbiz-shell-')&&k.endsWith(SCOPE_SUFFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),allowed=SHELL.map(p=>new URL(p,self.registration.scope).href);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!allowed.includes(u.href))return;
 // A controlled tab keeps a coherent shell until it accepts the waiting update.
 if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>(await c.match('./index.html'))||fetch(e.request)));return;}
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
