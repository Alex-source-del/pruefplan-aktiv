// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEazzAzfk8CbDRPwoG8epCmfHxHwNPliFkQrW4U2mgLUn/9NAe6uR5zYbfS5zuhWaIDxVYL+sYUp401CmrexZptA==","hs":"Km03Bj6W0T06UQVsJHw9vw==","iv":"xsBH+Ho3XcTaPB5E","gz":1,"daten":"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"};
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
