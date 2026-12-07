// ===== Delta Sprachtest: Helfer für den Start ohne Netz (Service Worker) =====
// Gilt nur für sprachtest.html (Bereich "sprachtest"). Der Helfer der App (sw.js) bleibt davon unberührt.
// Mit Netz: die Seite kommt wie immer aus dem Netz, eine Kopie wird auf dem Gerät aufgehoben.
// Ohne Netz oder bei schwachem Netz (5 Sekunden ohne Antwort): die aufgehobene Kopie wird gezeigt.
// Das Programm von Vosk (hoeren/vosk.js) wird einmal geholt und aufgehoben. Das Sprachmodell und die Stimme hebt die Seite selbst auf.
'use strict';
const KASTEN = 'delta-sprache-1';
const SEITE = new URL('sprachtest.html', self.registration.scope).href;
const DATEIEN = [new URL('hoeren/vosk.js', self.registration.scope).href];
const ohneZusatz = url => { const u = new URL(url); u.search = ''; u.hash = ''; return u.href; };

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KASTEN)
    .then(k => Promise.all([SEITE].concat(DATEIEN).map(a => fetch(a, { cache: 'no-store' }).then(r => { if (r.ok) return k.put(a, r); }).catch(() => {}))))
    .catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const WARTEN = 5000;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = ohneZusatz(req.url);
  if (req.mode === 'navigate' && url === SEITE) { e.respondWith(netzZuerst(req)); return; }
  if (DATEIEN.includes(url)) { e.respondWith(geraetZuerst(req, url)); return; }
  // alles andere geht wie ohne Helfer
});

async function netzZuerst(req) {
  const k = await caches.open(KASTEN);
  const alt = await k.match(SEITE);
  const netz = fetch(req.url, { cache: 'no-store', credentials: 'same-origin' })
    .then(r => { if (r.ok) { k.put(SEITE, r.clone()).catch(() => {}); return r; } return alt || r; });
  if (!alt) return netz;
  return Promise.race([netz.catch(() => alt), new Promise(ok => setTimeout(() => ok(alt), WARTEN))]);
}

async function geraetZuerst(req, url) {
  const k = await caches.open(KASTEN);
  const alt = await k.match(url);
  if (alt) {   // im Hintergrund auffrischen, die nächste Öffnung bekommt die neue Fassung
    fetch(url, { cache: 'no-store' }).then(r => { if (r.ok) return k.put(url, r); }).catch(() => {});
    return alt;
  }
  const r = await fetch(req);
  if (r.ok && r.status === 200) k.put(url, r.clone()).catch(() => {});
  return r;
}
