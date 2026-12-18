// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEnvCIc7lQBpNw4Pxvtiq6PRaDqpiSXv0sE5U5cJOpmFqNXVrr3bLVYxbvB8jo7xmL6g2MLz8+jSEoUJhKZziwHA==","hs":"ravPZMj6XosngAuo1UfZTw==","iv":"59vlj2wxzZ0/sZ9D","gz":1,"daten":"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"};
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
