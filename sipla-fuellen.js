// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAERhKJMCVEG5tI6oAnJlXwENysCKHB76oNzJZFOhHS755apMqi4ybV0kDr0TukqlJz99D5mXYVhGfWdZTw5yVoyA==","hs":"atG3aifbVQxN5VIsIzkU4w==","iv":"zjU83hwBjAp/UMuS","gz":1,"daten":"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"};
var D = document;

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
    return crypto.subtle.deriveKey({name:'HKDF', hash:'SHA-256', salt:ausB64(P.hs), info:new TextEncoder().encode('PRUEFPLAN AKTIV v2')}, hk, {name:'AES-GCM', length:256}, false, ['decrypt']);
  }).then(function(key){
    return crypto.subtle.decrypt({name:'AES-GCM', iv:ausB64(P.iv)}, key, ausB64(P.daten));
  }).then(function(d){
    return new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }).then(function(b){ return new TextDecoder().decode(b); });
}
function kannKrypto(){ return !!(window.crypto && crypto.subtle && typeof DecompressionStream === 'function' && window.indexedDB); }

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
