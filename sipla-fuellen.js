// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE2vk4WKXgSCOI1yBca7KW4ZMzqjpw0YMIHe17Yi4aQeCmt6304mDD07K/oWQKI3ITMDstup7hg/tfnbOm19C8hg==","hs":"aaXZKaOjN4j7yotUlNCAvg==","iv":"SSYsPGe+NFJ5yjtN","gz":1,"daten":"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"};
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
