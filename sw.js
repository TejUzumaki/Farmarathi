const C='shet-v2',THREE='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const EXTRA=[THREE,'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js','https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/BufferGeometryUtils.js','sample-pack.glb','red-farm-tractor-low-poly.glb','https://fonts.googleapis.com/css2?family=Kalam:wght@700&display=swap'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);await Promise.allSettled(EXTRA.map(u=>c.add(u)));await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const own=new URL(r.url).origin===location.origin;
const net=()=>fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
e.respondWith(own?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))):caches.match(r).then(m=>m||net()))});
