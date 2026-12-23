// Guarda la app completa para que abra sin internet. Al cambiar la versión baja la nueva y la usa la próxima vez que se abra.
// Hay dos páginas, español (./) e inglés (en/): solo guarda las que esta persona usa.
const V = 'eco-922632c1bb99', B = new URL('./', location).pathname, F = ['app.webmanifest', 'en/app.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'];
const pag = u => { const p = new URL(u).pathname.replace(/index\.html$/, ''); return p === B ? './' : p === B + 'en/' ? 'en/' : null; };
const nueva = f => new Request(f, { cache: 'reload' });
oninstall = e => e.waitUntil((async () => {
  const usa = new Set((await clients.matchAll({ includeUncontrolled: true, type: 'window' })).map(c => pag(c.url)).filter(Boolean));
  for (const k of await caches.keys()) if (k.startsWith('eco-')) for (const p of ['./', 'en/']) if (await (await caches.open(k)).match(p)) usa.add(p);
  if (!usa.size) usa.add('./'); await (await caches.open(V)).addAll([...usa, ...F].map(nueva)); await skipWaiting();
})());
onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('eco-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim()));
onfetch = e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const p = e.request.mode === 'navigate' && pag(e.request.url);
  e.respondWith((async () => { const r = await caches.match(p || e.request, { ignoreSearch: true }); if (r) return r; if (!p) return fetch(e.request); const n = await fetch(nueva(p)); if (n.ok) { const c = n.clone(); e.waitUntil(caches.open(V).then(x => x.put(p, c))); } return n; })());
};
