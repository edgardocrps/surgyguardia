// SurgyGuardia: guarda la app para que abra sin internet. Primero la red (versión nueva); sin señal, la copia guardada.
// Los datos de pacientes NO pasan por aquí.
const CACHE = 'surgyguardia-app';
const ARCHIVOS = ['./', './index.html', './app.css', './config.js', './datos.js', './nucleo.js', './recorte.js', './escaner.js', './reporte.js', './recibir.js', './app.js', './extras.js', './control.js', './diagnosticos.js', './manifest.webmanifest', './Sora-latin.woff2', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache:'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  const clave = u.origin + u.pathname;
  const red = fetch(clave, { cache:'no-cache' }).then(r => { if (r.ok){ const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(clave, c))); } return r; });
  // con señal mala no se espera más de 4 segundos si ya hay copia
  e.respondWith((async () => {
    const copia = await caches.match(clave);
    if (!copia) return red;
    return Promise.race([red.catch(() => copia), new Promise(r => setTimeout(() => r(copia), 4000))]);
  })());
});
