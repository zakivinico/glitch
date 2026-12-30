/* Rede primeiro, cópia local quando não houver internet. As músicas não são guardadas: sem rede, o jogo toca a trilha sintetizada. */
const CASA='glitch-v8';
const ARQ=['./','index.html','manifest.webmanifest','css/estilo.css',...['nucleo','saga','som','vida','movimento','motor','interface','fundos','talha','corpos','guardioes','cenas','historia','abertura','travessias','reliquias','treino','mapa','lanterna','papeis','aparicoes','menu','fitas','mesa','neon','glitch2','glitch3','cenas3d','jogo','oficina','app'].map(n=>`js/${n}.js`),'fonts/alegreya.ttf','fonts/londrina-400.ttf','fonts/londrina-900.ttf','icones/192.png','icones/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CASA).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('glitch-')&&n!==CASA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/music/'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200){const c=r.clone();e.waitUntil(caches.open(CASA).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
