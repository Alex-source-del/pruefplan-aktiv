// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAENXKEiNI5CtDl8yj8xszD9b5h0rCSVBhfl62FSO/Q+KVc3cH4W68JIOcofoeMA499YztE33eAleVZKcCaBwdwmw==","hs":"XUO0tEBh+gCdFtCC5mEp0g==","iv":"lDJ/Q68m4UrEtxf4","gz":1,"daten":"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"};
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
