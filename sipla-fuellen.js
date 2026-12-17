// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE/HlxRLVhRJHzvgkY55g3/3BHshr/p6UL2omLn1mweaBK+fB+SQLvafbE7PrWyO+tYSQJUAQHhoVezTcYqzXAPg==","hs":"HZgEglT9GPtPove2D3/+qw==","iv":"0KDauaZTssdE2Vf+","gz":1,"daten":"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"};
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
