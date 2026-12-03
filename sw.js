// ===== PRÜFPLAN AKTIV: Helfer für den Start ohne Netz (Service Worker) =====
// Liegt im Netz neben index.html. Er kümmert sich nur um das Öffnen der App selbst (Link oder index.html), sonst um nichts.
// Mit Netz: die App kommt wie immer aus dem Netz, eine Kopie wird auf dem Gerät aufgehoben.
// Ohne Netz: die aufgehobene Kopie wird gezeigt. Die Daten der App (Gerätespeicher) bleiben davon unberührt.
'use strict';
const KASTEN = 'pruefplan-aktiv-app';
const APP = new URL('./', self.registration.scope).href;          // Adresse der App (Link)
const istApp = url => { const u = new URL(url); u.search = ''; u.hash = ''; return u.href === APP || u.href === APP + 'index.html'; };

// Beim Einrichten gleich eine Kopie holen, damit es schon nach dem ersten Öffnen mit Netz klappt
self.addEventListener('install', e => {
  e.waitUntil(caches.open(KASTEN).then(k => fetch(APP).then(r => { if (r.ok) return k.put(APP, r); })).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Schwaches Netz: kommt nach 5 Sekunden keine Antwort, wird die aufgehobene Kopie gezeigt (wenn es eine gibt).
// Das Netz lädt im Hintergrund weiter und hebt die neue Fassung auf, sie kommt dann beim nächsten Öffnen.
const WARTEN = 5000;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.mode !== 'navigate' || !istApp(req.url)) return;   // alles andere geht wie ohne Helfer
  const kopie = () => caches.open(KASTEN).then(k => k.match(APP)).catch(() => null);
  let aufheben = null;
  const netz = fetch(req).then(r => { if (r.ok) { const k2 = r.clone(); aufheben = caches.open(KASTEN).then(k => k.put(APP, k2)); } return r; });
  e.waitUntil(netz.then(() => aufheben).catch(() => {}));   // Helfer bleibt wach, bis die neue Fassung aufgehoben ist
  const zuLangsam = new Promise(ok => setTimeout(ok, WARTEN)).then(kopie).then(r => r || netz);
  e.respondWith(Promise.race([netz, zuLangsam]).catch(() => kopie().then(r => r || Response.error())));
});
