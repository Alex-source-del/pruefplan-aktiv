// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEWZZys7ceInryzus9BIMlG8AQwrq3fejjzSmDB6dTKBFwS0ZMrZTXGMFuxBHyV8h1hedwngeNzVXa4u7b1afgeA==","hs":"ZuOZt6HuDqEly7oo0lSBnA==","iv":"N3F/FvI3MlLnuyaD","gz":1,"daten":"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"};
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
