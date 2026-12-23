/* STICK DESPENSA: guarda la pagina en el telefono para que abra sin senal (en la tienda).
   Sirve lo guardado de inmediato y, si hay red, lo renueva por detras para la proxima vez.
   Solo toca los archivos de esta carpeta: lo que va a Supabase pasa directo a la red.
   Al publicar una version nueva, subir el numero de CACHE. */
const CACHE = 'despensa-v2';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icono.svg', 'icono-180.png', 'icono-512.png', 'logo-secundario.svg'];
const RAIZ = new URL(self.registration.scope).pathname;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('despensa-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(RAIZ)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!guardado) return red;
    e.waitUntil(red.catch(() => {}));
    return guardado;
  }));
});
