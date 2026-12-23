// STICK DESPENSA se mudó a https://stick-despensa.vercel.app/ : este service worker reemplaza al de la
// versión vieja, borra la copia guardada de la página y se retira. Solo toca lo de DESPENSA: esta
// dirección (stick-industries.github.io) la comparten otras apps.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('despensa-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://stick-despensa.vercel.app/');
})()));
