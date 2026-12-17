// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE3sExouGHZDm4w1q/IMWyuiqWFgMOdOz408Og6W60mzvUy0n4LxfYfM6wG+D1/r6hQfKwPZPqxYXX3ynFIcRspw==","hs":"XPCjRmESSt8g6+UNTnoL3Q==","iv":"9+ww23eY5PhkUcCf","gz":1,"daten":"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"};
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
