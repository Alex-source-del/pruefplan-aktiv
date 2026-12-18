// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE35fc1qaOdsOZ0C1vKIW+RR5pg0T60kr3XIsVvc6zwVDzs440XMlBJRpFQaG4LGV/JBHQLAWtdxANPRbWcuTgAw==","hs":"FVKnT2NK0hshr8nv1jZbCw==","iv":"Sg3R4vJSBc2ZfsQv","gz":1,"daten":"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"};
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
