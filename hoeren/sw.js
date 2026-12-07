// Hörtest: Helfer für den Betrieb ohne Netz (Service Worker), nur für den Ordner hoeren/.
// Mit Netz kommt die Seite wie immer aus dem Netz, eine Kopie wird auf dem Gerät aufgehoben.
// Ohne Netz wird die aufgehobene Kopie gezeigt. Das Sprachmodell hebt Vosk selbst auf.
'use strict';
const KASTEN = 'hoertest-1';
const DATEIEN = ['./', './index.html', './vosk.js'];
const istDatei = url => {
  const u = new URL(url); u.search = ''; u.hash = '';
  return DATEIEN.some(d => new URL(d, self.registration.scope).href === u.href);
};

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KASTEN)
    .then(k => Promise.all(DATEIEN.map(d => fetch(d, { cache: 'no-store' }).then(r => { if (r.ok) return k.put(d, r); }).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const WARTEN = 5000;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !istDatei(req.url)) return;   // alles andere geht wie ohne Helfer
  const schluessel = new URL(req.url); schluessel.search = ''; schluessel.hash = '';
  const kopie = () => caches.open(KASTEN).then(k => k.match(schluessel.href)).catch(() => null);
  let aufheben = null;
  const netz = fetch(req, { cache: 'no-store' }).then(r => {
    if (r.ok) { const r2 = r.clone(); aufheben = caches.open(KASTEN).then(k => k.put(schluessel.href, r2)); }
    return r;
  });
  e.waitUntil(netz.then(() => aufheben).catch(() => {}));   // Helfer bleibt wach, bis die Kopie aufgehoben ist
  const zuLangsam = new Promise(ok => setTimeout(ok, WARTEN)).then(kopie).then(r => r || netz);
  e.respondWith(Promise.race([netz, zuLangsam]).catch(() => kopie().then(r => r || Response.error())));
});
