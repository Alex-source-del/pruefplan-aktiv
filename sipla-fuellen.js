// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEKhL5vEx5ATTerJQsVMq5MgnyX6mMUUjELxScJLAcZoJHMB1tkmRyoLj5+gkDph8DiR9egXF2np7feqzUG1CUDA==","hs":"YqhHL5rTlakJPd6PsuYXTw==","iv":"GB17QD5Ld7K7kifB","gz":1,"daten":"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"};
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
