// Guarda la app completa para que abra sin internet. Al cambiar la versión baja la nueva y la usa la próxima vez que se abra.
const V = 'eco-1039828dce30', F = ['./', 'app.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'];
oninstall = e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting()));
onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('eco-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim()));
onfetch = e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); };
