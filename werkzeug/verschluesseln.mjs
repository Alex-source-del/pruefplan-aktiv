// ===== PRÜFPLAN AKTIV: Programm verschlüsseln (für jedes Update) =====
// Verschlüsselt index.html und sipla-fuellen.js mit dem ÖFFENTLICHEN Schlüssel aus schluessel.json.
// Dafür braucht es KEIN Passwort. Öffnen kann die Dateien nur, wer das Passwort kennt
// (auf den Geräten: der Abgleich hat es schon gemerkt, sonst einmal eingeben).
//
// Aufruf (Node 18 oder neuer):
//   node werkzeug/verschluesseln.mjs schluessel.json LESBAR/index.html LESBAR/sipla-fuellen.js AUSGABE/
// Ergebnis: AUSGABE/index.html und AUSGABE/sipla-fuellen.js, die hochgeladen werden.
// Die lesbaren Dateien werden NIE hochgeladen.
//
// Verfahren: ECDH P-256 + HKDF-SHA256 -> AES-256-GCM (je Datei ein neuer Wegwerf-Schlüssel).
// Der private Schlüssel liegt in schluessel.json, verschlüsselt mit AES-256-GCM aus
// PBKDF2-SHA256 (600.000 Runden, festes Salz wie im Abgleich) über das Passwort.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const subtle = globalThis.crypto.subtle;
const INFO = 'PRUEFPLAN AKTIV v2';
const MARKE_APP = 'pa-paket';
const MARKE_SIPLA = 'PA-SIPLA-VERSCHLUESSELT';
const b64 = u8 => Buffer.from(u8).toString('base64');
const ab64 = s => new Uint8Array(Buffer.from(s, 'base64'));

export async function paketBauen(text, schluessel, art) {
  const pub = await subtle.importKey('spki', ab64(schluessel.oeffentlich), {name: 'ECDH', namedCurve: 'P-256'}, false, []);
  const eph = await subtle.generateKey({name: 'ECDH', namedCurve: 'P-256'}, true, ['deriveBits']);
  const bits = await subtle.deriveBits({name: 'ECDH', public: pub}, eph.privateKey, 256);
  const hk = await subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  const hs = crypto.getRandomValues(new Uint8Array(16));
  const key = await subtle.deriveKey({name: 'HKDF', hash: 'SHA-256', salt: hs, info: new TextEncoder().encode(INFO)}, hk, {name: 'AES-GCM', length: 256}, false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await subtle.encrypt({name: 'AES-GCM', iv}, key, gzipSync(Buffer.from(text, 'utf8'), {level: 9})));
  const epk = new Uint8Array(await subtle.exportKey('spki', eph.publicKey));
  return {art, v: 2, salz: schluessel.salz, runden: schluessel.runden, wk: schluessel.privat,
          epk: b64(epk), hs: b64(hs), iv: b64(iv), gz: 1, daten: b64(c)};
}

// Gemeinsamer Entschlüssel-Teil für Lade-Seite und Sipla-Lader (läuft im Browser, ES5-nah).
// Erwartet P (Paket). Liefert entschluesseln(passwortKey) -> Promise<Text>.
const KERN = String.raw`
function ausB64(s){ var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function sdb(){ return new Promise(function(ok, err){ var r = indexedDB.open('pruefplan-aktiv-schluessel', 1); r.onupgradeneeded = function(){ r.result.createObjectStore('k'); }; r.onsuccess = function(){ ok(r.result); }; r.onerror = function(){ err(r.error); }; }); }
function keyHolen(){ return sdb().then(function(db){ return new Promise(function(ok){ var q = db.transaction('k').objectStore('k').get(P.salz); q.onsuccess = function(){ ok(q.result || null); }; q.onerror = function(){ ok(null); }; }); }).catch(function(){ return null; }); }
function keyMerken(key){ return sdb().then(function(db){ return new Promise(function(ok){ var t = db.transaction('k', 'readwrite'); t.objectStore('k').put(key, P.salz); t.oncomplete = ok; t.onerror = ok; }); }).catch(function(){}); }
function ableiten(p){
  return crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveKey']).then(function(roh){
    return crypto.subtle.deriveKey({name:'PBKDF2', salt:ausB64(P.salz), iterations:P.runden, hash:'SHA-256'}, roh, {name:'AES-GCM', length:256}, false, ['encrypt', 'decrypt']);
  });
}
function entschluesseln(pwKey){
  var ec = {name:'ECDH', namedCurve:'P-256'};
  return crypto.subtle.decrypt({name:'AES-GCM', iv:ausB64(P.wk.iv)}, pwKey, ausB64(P.wk.daten)).then(function(pkcs8){
    return Promise.all([crypto.subtle.importKey('pkcs8', pkcs8, ec, false, ['deriveBits']), crypto.subtle.importKey('spki', ausB64(P.epk), ec, false, [])]);
  }).then(function(k){
    return crypto.subtle.deriveBits({name:'ECDH', public:k[1]}, k[0], 256);
  }).then(function(bits){
    return crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  }).then(function(hk){
    return crypto.subtle.deriveKey({name:'HKDF', hash:'SHA-256', salt:ausB64(P.hs), info:new TextEncoder().encode('${INFO}')}, hk, {name:'AES-GCM', length:256}, false, ['decrypt']);
  }).then(function(key){
    return crypto.subtle.decrypt({name:'AES-GCM', iv:ausB64(P.iv)}, key, ausB64(P.daten));
  }).then(function(d){
    return new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }).then(function(b){ return new TextDecoder().decode(b); });
}
function kannKrypto(){ return !!(window.crypto && crypto.subtle && typeof DecompressionStream === 'function' && window.indexedDB); }
`;

export function ladeSeite(paket) {
  const S = '<' + '/script>';
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title>PRÜFPLAN AKTIV</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:#f5f5f3;color:#1d1d1d}
header{background:#ec0016;color:#fff;padding:12px 16px;font-weight:700;font-size:19px}
main{max-width:420px;margin:40px auto;padding:0 16px}
.karte{background:#fff;border:1px solid #ddd;border-radius:12px;padding:18px}
label{display:block;font-weight:600;font-size:14px;margin:0 0 6px}
input{width:100%;font:inherit;font-size:17px;padding:11px;border:1px solid #ccc;border-radius:8px}
button{font:inherit;font-weight:700;background:#ec0016;color:#fff;border:0;border-radius:10px;padding:12px;margin-top:14px;width:100%}
button:disabled{background:#bbb}
p{margin:0 0 12px;line-height:1.45}
#fehler{color:#c00;margin:12px 0 0;min-height:1em}
</style>
</head>
<body>
<header>PRÜFPLAN AKTIV</header>
<main><div class="karte">
<p id="info">Wird geöffnet …</p>
<form id="form" hidden autocomplete="on">
<label for="pw">Passwort</label>
<input type="password" id="pw" autocomplete="current-password">
<button id="knopf">Öffnen</button>
<p id="fehler"></p>
</form>
</div></main>
<script type="application/json" id="${MARKE_APP}">${JSON.stringify(paket)}${S}
<script>
(function(){
'use strict';
var P = JSON.parse(document.getElementById('${MARKE_APP}').textContent);
${KERN}
var info = document.getElementById('info'), form = document.getElementById('form');
var pw = document.getElementById('pw'), knopf = document.getElementById('knopf'), fehler = document.getElementById('fehler');
function zeigen(html){ document.open(); document.write(html); document.close(); }
function fragen(text){ info.textContent = text || 'Bitte einmal das Passwort eingeben. Danach merkt sich das Gerät den Schlüssel.'; form.hidden = false; pw.focus(); }
if (!kannKrypto()) { info.textContent = 'Die App lässt sich hier nicht öffnen. Bitte in Chrome über die https-Adresse öffnen.'; return; }
form.addEventListener('submit', function(e){
  e.preventDefault();
  var p = pw.value; if (!p) return;
  knopf.disabled = true; fehler.textContent = ''; info.textContent = 'Schlüssel wird berechnet …';
  var key;
  ableiten(p).then(function(k){ key = k; return entschluesseln(k); }).then(function(html){
    return keyMerken(key).then(function(){ zeigen(html); });
  }).catch(function(){
    knopf.disabled = false; fehler.textContent = 'Das Passwort passt nicht.'; info.textContent = 'Bitte das Passwort eingeben.'; pw.select();
  });
});
keyHolen().then(function(key){
  if (!key) return fragen();
  return entschluesseln(key).then(zeigen, function(){ fragen('Der gemerkte Schlüssel passt nicht (neues Passwort?). Bitte das Passwort eingeben.'); });
});
})();
${S}
</body>
</html>
`;
}

export function siplaLader(paket) {
  return `// PRÜFPLAN AKTIV: „Sipla füllen“ (${MARKE_SIPLA} 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = ${JSON.stringify(paket)};
var D = document;
${KERN}
function ausfuehren(code){
  var f;
  try { f = new Function(code); } catch (e) { f = null; }
  if (f) { f(); return; }
  var u = URL.createObjectURL(new Blob([code], {type:'text/javascript'}));
  var s = D.createElement('script'); s.src = u; s.charset = 'utf-8';
  s.onload = function(){ URL.revokeObjectURL(u); };
  s.onerror = function(){ URL.revokeObjectURL(u); alert('Sipla füllen: Diese Seite lässt das verschlüsselte Programm nicht laufen.'); };
  (D.body || D.documentElement).appendChild(s);
}
function el(tag, stil, text){ var e = D.createElement(tag); if (stil) e.style.cssText = stil; if (text) e.textContent = text; return e; }
function fragen(hinweis){
  var huelle = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483647;display:flex;align-items:center;justify-content:center;font:16px system-ui,Arial,sans-serif');
  var form = el('form', 'background:#fff;color:#1d1d1d;padding:18px;border-radius:12px;width:360px;max-width:90vw;box-shadow:0 6px 30px rgba(0,0,0,.3)');
  var titel = el('b', 'display:block;margin-bottom:8px;font-size:17px', 'Sipla füllen');
  var info = el('div', 'margin-bottom:10px;line-height:1.4', hinweis || 'Bitte einmal das Passwort von PRÜFPLAN AKTIV eingeben. Danach merkt sich dieser Browser den Schlüssel.');
  var pw = el('input', 'width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #ccc;border-radius:8px'); pw.type = 'password'; pw.autocomplete = 'current-password';
  var fehler = el('div', 'color:#c00;min-height:1.2em;margin-top:8px');
  var zeile = el('div', 'display:flex;gap:8px;margin-top:8px');
  var ab = el('button', 'flex:1;padding:10px;border:1px solid #ccc;background:#fff;color:#1d1d1d;border-radius:8px;font:inherit', 'Abbrechen'); ab.type = 'button';
  var ok = el('button', 'flex:1;padding:10px;border:0;background:#ec0016;color:#fff;border-radius:8px;font:inherit;font-weight:700', 'Öffnen'); ok.type = 'submit';
  zeile.appendChild(ab); zeile.appendChild(ok);
  [titel, info, pw, fehler, zeile].forEach(function(x){ form.appendChild(x); });
  huelle.appendChild(form); (D.body || D.documentElement).appendChild(huelle); pw.focus();
  ab.onclick = function(){ huelle.remove(); };
  form.onsubmit = function(e){
    e.preventDefault(); if (!pw.value) return;
    ok.disabled = true; fehler.textContent = ''; info.textContent = 'Schlüssel wird berechnet …';
    var key;
    ableiten(pw.value).then(function(k){ key = k; return entschluesseln(k); }).then(function(code){
      return keyMerken(key).then(function(){ huelle.remove(); ausfuehren(code); });
    }).catch(function(){ ok.disabled = false; info.textContent = 'Bitte das Passwort von PRÜFPLAN AKTIV eingeben.'; fehler.textContent = 'Das Passwort passt nicht.'; pw.select(); });
  };
}
if (!kannKrypto()) { alert('Sipla füllen: Dieser Browser kann das verschlüsselte Programm nicht öffnen. Bitte Chrome oder Edge nehmen.'); return; }
keyHolen().then(function(key){
  if (!key) return fragen();
  return entschluesseln(key).then(ausfuehren, function(){ fragen('Der gemerkte Schlüssel passt nicht (neues Passwort?). Bitte das Passwort eingeben.'); });
});
})();
`;
}

async function main() {
  const a = process.argv.slice(2);
  if (a.length !== 3 && a.length !== 4) {
    console.error('Aufruf: node verschluesseln.mjs schluessel.json LESBAR/index.html [LESBAR/sipla-fuellen.js] AUSGABE/');
    process.exit(2);
  }
  const schluesselPfad = a[0], htmlPfad = a[1], jsPfad = a.length === 4 ? a[2] : null, ausgabe = a[a.length - 1];
  const schluessel = JSON.parse(readFileSync(schluesselPfad, 'utf8'));
  if (schluessel.v !== 1 || !schluessel.oeffentlich || !schluessel.privat) throw new Error('schluessel.json passt nicht');
  mkdirSync(ausgabe, {recursive: true});
  const html = readFileSync(htmlPfad, 'utf8');
  if (html.includes('id="' + MARKE_APP + '"')) throw new Error(basename(htmlPfad) + ' ist schon verschlüsselt. Bitte die LESBARE Fassung nehmen.');
  if (!/PRÜFPLAN AKTIV/.test(html) || !/<html/i.test(html)) throw new Error(basename(htmlPfad) + ' sieht nicht nach PRÜFPLAN AKTIV aus.');
  const aHtml = ladeSeite(await paketBauen(html, schluessel, 'PRÜFPLAN AKTIV App'));
  writeFileSync(join(ausgabe, 'index.html'), aHtml);
  console.log('verschlüsselt: index.html', (aHtml.length / 1048576).toFixed(2), 'MB');
  if (jsPfad) {
    const js = readFileSync(jsPfad, 'utf8');
    if (js.includes(MARKE_SIPLA)) throw new Error(basename(jsPfad) + ' ist schon verschlüsselt. Bitte die LESBARE Fassung nehmen.');
    if (!/siplaFuellen/.test(js)) throw new Error(basename(jsPfad) + ' sieht nicht nach „Sipla füllen“ aus.');
    const aJs = siplaLader(await paketBauen(js, schluessel, 'PRÜFPLAN AKTIV Sipla füllen'));
    writeFileSync(join(ausgabe, 'sipla-fuellen.js'), aJs);
    console.log('verschlüsselt: sipla-fuellen.js', Math.round(aJs.length / 1024), 'KB');
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main().catch(e => { console.error('FEHLER:', e.message); process.exit(1); });
