// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEWblnczT5m0WoepeV/Sbym74OUYEtSCKaWlOjAkVauFky3NshxvzXviT0/IOfEEvb32iRtiOSep+vd5T3h7klUQ==","hs":"AG19WtgfheYeuIpp8n+RIQ==","iv":"ydnaNM3brs4PPRn4","gz":1,"daten":"kgg2LSeCPWQ3WrQV1oDvpBlhvrqhaXfs6Hqn43ujWGIGVQ86c0v99PLwbEMe7NFSKJe48SL7vJUY1rkBYoK3uCpQcgzyfyxrp+oI7phA8NCj0Zg1+SouJ3bIB+9xcIzccXY4XQg4rlv5gCYHZhEsSedNCnZwGI9rXOaRbBKAPvBlieCBxIwlh/QDzSNeApb+1hk3BIs3XgEcs41Lk4R5OORYFTPjb9csHgrBjPx22kytGAlQmQgdRBY3/mst569p0kSXvIDHHkvUWSYPXvOy5CCfB0vJ7TaZfB60UNIRlbzyrvZs4yRsFJ69qJhSqoyyruRFx4LsbYOeQ2DLvAx/LykhVRokf1gY5CafzMf1eLtq0fkAjVk36JZ6ndXXXxlWiWHKZaT1gyIW8LWp33EZ/e6oS2jOClR6+jSG6tIJWeUmnq/OZnPs4cRvL+7T/VegXP3dKCFaRDjhII5MwlU/gweLXfzYzYLaRD7ul2qA7pwoxq5uScXWCAHVyq56mlMijJT7bTWZKAXWXT80lQg/hhpvGv1FjmWJlZFuQSqv/6p4IjyNdZMmYg05yIDESQRh0qxtqYm5bT1t6dRrvSGqLPl0sUDrmr7hXOKxRmDV9kkF69FCYd89yWRFqovJiyKrUWrRi4odyW2bmc2dmyAt29CRUF56EYCARCSbJHGQ5XFLpj9OJZdvIkdQ61UGqwZ+Z2R62CTlLR6kUcPzOsDgTWWuzUfHQ87vXXWQ0SOVFtXjQ3A2rP+Ma4GHY8HlXaaflPsVEmDnqyrzsNQhq+aA1xEYj31AKiAXk2h+qnfAgyz28tYb1uZNtNdk8t6iJ/r6Hc16Alt5IhfdFdMwLQ4lrBvBHX4l+cUHheYtLguYLrcrxSYTsGQzj0IXEvtPKPCEiLPmSZmFGbAPsS+nool+H7Haie0uYOS3SVdRXgIHtbQlvfJp943rN/ezQGBNvnUfgrnfnIGf5Jq2ko0vDU3L0RnepTYDXMFIgs515nrmncl6fkh0qS7tnf/W1StNqrsgQMDTV57q+wYW+y5OPkdhNWaPxAHxEIQVTYAfCY7pFDHHxZtc7wkH7wSJl8qapZHbSvp9f6xLwBdrE/tNoEMnV1zt2AiUL/LvYXS80Lykna9Y7c/bA9XqiBkYOw0nzv4SBAtkDp3zOgP8VrDU/Uqdt2PQjt5TsS0c9JqbxflJ6zSHCuR/e3O/l6cQ2IpJC7AzdBaMX0fsclLcDab2eGwE0kMbNBXnM99QZ2I1PC8VBUCvtNd4cmdKVDfXfUrtTgNt5QO9bDYP669ug1eB01uibev2eO0RXAdHUklVdtQSRekXTAAYs6CWoWD0yW0MZapUKpVw7xz8EXX+njy1tOUVZd/9QI1oPm1+ZIUpnwc+ODfKQ4vZRjD+g1FsGGlmkWk8txvuBSq3kP2JnA38tOFWOc1QX4tzz0Jy/CTgoEKltdXeipZGiIb8auDAVo5BPKdjjDnys2k0EDy5DlJcbSXoh3DzP8F5RzhlIVj0PJ4ZbP2234gw10/yHcepC9GihwjnxR59k3szCAKLYnxKfRAKUyC9qlUULuBUDPzUAvVDg/HX06TdzfJ6cECbyb/2z4rcLhIcVW52szneett1QdbdE3USsZbSN77fZRCx99W7WysuZhNT8KMe2E5/dvZTBV7InNsXIkyYOGy3BgC7geli+PSmYmyv5wo6rswl5kiNfvrT02ifYvI1wuTv1Jf9n5OGmwLkKGKIpi6uOTvYoDGC4KpAEwWIFZWSQglw0kbvlIUHxwn96xwDKxDSAbb5LbyEZTh1RilHliW59q2I+tCIH7mUALEgL7lG7/e5A2WKON9KhYsDSgJZlzdI01B+nyn+jbEp7x7d0LfFT7J2FSFEuHkUpK2anfbKcQhMCors7sFB864JNh5salaC56g18/2+fUoW8CmC4M4PohTUFFQ5FVqCSv5iFwFBJk25C6ohuED0mG2mHVGZ3aPqfOL22j4f3DJe4BGaw16LAiq+fCIdUjBPRuEYr3dmZbUlZs63kiNFsnVgQwUVWvbv15jOok+4yPTcJpsiD1MH4eNQHCmSRWp5nmxSQQt7WUUeqWMh1PIpwpLRr2tUTlTvyZdiDlFIRRTd7z+IZjpz6RASVArNbzS8BR39zurodkF2uqwsMiCCjPw3q9a5klMpcYODPxz4krdEjPuNpgnifgkH1Swa7PCeImonTHlMDnKpdTNcPmCXloN7ctPrv+j2H58wm7K5UwuXsY2zckxI1vuVKh5+VMJxQxbeIZJgQWGJyKfUCJSu8mqtS7lEj68z9FfHLG5rGbYLw1HmpiOnHlFMAIAXEy0fz/dxRC6aJfK3/FHcimE9NbBvtWLz109aUDZgyNFOl6+RUwXRIbn34aLe1NKYr0gyRsB7Ol+dPoDbA7cqSXNSMPRXQ1kcPMD+uDAsF5of74pHgwMIGkgq0m6qgQYXvavgHIUh4xfVVxvuT/19+4v2q5rUoQAaKlL3Z8Ur9RtUlfmUYaU+VCUYc6Qwt4mxrHugVUFmRFreN2eZa0TYgaMKXZMRVNNSzQtt39FFjFfmHjbrmvq0u6aRr46ZmNrLAEY0HshQ9zxfJ4fWWSDSwXoHrWsnJ3C6rM5SQUO2a6w5JVOHSQJMbi3drC+AgdE6e7lvR/6X/mhhG0AMxFBfDLQliY4Mur3AYUZZBYfgKVZ6sZtt7AIkyzGjB+GXUYUGJiczvoKZQGGByMm4dg4r+9Ip1HQcqZS4WVQrrk2//SlvG/+vk9ONzAfNaXmUMHTNwCmkm3kzzCNFgOlIZixfYp3b6xJRPEn1oT6HA4gC0oF1ro/VL3PWmIxcRFAKRRsnWv+RC54f9zEvDNKFp7OBYral9Lyj/WByhY4c2GCVGsyWBzGB2kGheNjsJFYq/pXxy52g0gNxLr3srrPE1hfZUOHo6lCeuryvswPOOhNI5DVTxut5YD4zo5HGLk7wxH9gknLE3HGpwkIp153yPgb2rCJI5Mf7u+NRrcwPA1S7ai2F4WLzRY0ButyZumKN5SCDyPyGiqCZuWa/K7BipkFYcMSFYafpVLA6F5gmhEzC4x+2YcbFXXWoaNukVe8zisiaOyHGAG0JnuSGVPYhNGVLQ7gKrsqJO++Q2k81ZqWqFSqbr/btxhAM1/sveUlohEr4CX2vFPaZjnf1aR/7aOy/Wi5biDlfeGcFuHZYZCqEMvSSsdD+HU7Zsy+OiUn9R8SuzkEiqgg/qqvNZr1pqNBvo4QNvBRufMdpEt1/wZbgklNntPxPg7M6pP81pX+W5h/Mj8WprtyQ6PPft2vCWhfZjiry6tuR0TnciZnw3mg3r/1433EhjXngSak6y7vFBejldAm70zCNMRwLN6DgzfylpvqvHBGJCtOzME4z10/VZkCoN0ETjDQKpK+tVUHI7P34KeK2qckfJNQhxIsdCbvhYEKdBYr+fcRWNm3LX1FIIGPKarNnu4IVRJwZxB/jGNXo7qyQSF7Ifbyo3DnEB25y0tU6S1a4jZb1+JIl9m/XjtGogNpXVMUhhJHA4lmJDRBjFhCGtGzirdtdnftafjE+guepAlLTC2bAqdVyawW7bpFo2KIp95EJe1yP021lki3xZlXKsdVLvbaEtQ32LN6r5F9kOld6S1l8CoVrSHX4/CnLPOtomqht354oHPH1FpGolZ1hV5fyS1wcPedlLVDVpLzjLCS2c/FSohmBLzODypTIiyA1OGN9jE0h0XCefzkd7JZeWnl1nJEG61n+IheC7f23lZCPOQml/AeIX+MshzGBkfTCRfAIdfwb5kezmYLPLrEw786w/2Z/35a7r5E6+dVC6dclKlTrVPUZsopTDx/QrhVrDYRziHap68EwjGWQ8tg9HEj35UHS8aZQK7P6fVCOwalOg65NMCpvRKnKDPqCXKYAImPX9N+PNZ2xhJ6akuL+VxttJ46WLiJ1kUytB3Rz5n/3IV0z07C/mAxLyMY3gLfUpR+jyvS6jPiflB0CleVkwdQ/uFb+J0cww926cyZmwMMGBdO/A7mmGJAIrXQ8i/2T0TfHQWp8vGDUtb+sV/VTTnni+LNfap+GWagYXWFF3lMo9vPFBNiVnjnCJZrjSU2PM/4XC8bOLgdoFQ2IIddV2Y6w5CvGbRBp1nHIf/TAVjKXJ4iDnVOf7UYORkfL3PXTAny9aDmve+Nov7sqAkonjyUgYms3NJ6yA4woqqxTuNuWrBygJVi65/CX+rzE2cuSMGglZuvIFMBQ0AGTJ/CCG6I6M3Rh6YYsgg6IYdBhTJrNQCXjZnlDrBpQwqfUYCGTiva6WmVWyMtGPCeAREFMPcPnuOA9hPQ4pSY2hAEgyppkVbisGiWdv5n0ixrD9gjxmDO3ay8I2DJBswSdSvsdljJYlEfG+W3lNYL4OWCGPSOdMEEzxipFT9YeCQ5kLF9zkEsaiIr+QGokj9HMZ56uSZr/CIJYjWtfyW3cRmfnO0ByEAc/Z+GrDr7sP8nudztH190Y3dcAHPhVPHTdiYRDVguJJD0jeqHrOdOaDgvXlwCOBQLOdZywNPYG6QVg6XJ9BjYXUaMrw5ImoWwmsexXOyUBf+zN90tLKcdGZAHj7EdrpND6xmc2PIfyUHAtOCk53mX8pHas/aFPHbqcLFNu7dt0EMItdSsGLN+qWnfPoxNmaTRG3/+aXlh81udMZgDnmFcn52DSk1mkhdhSTio5I5LNpF0bt76czcr6gmJDPeln9VwntU5t/iMmnh6UulUmerEcBQPoy7/7G2JMiH0HqOlKsrfOuFZn3RIVkqQt4qzti/jW5OuIpPnrlhe08Mda2X0JG5jY4E2/F3lTW8OSEMArDu8lBhAqaw9sX2Ics6sf95OdAAKL9FAJr3iJQKHnyruR3D35sNYTe4poltlSozfXPaR6W2GEjDnUu0GEMCopGv5aARLy1+/blajMRBe+UvrG1ZE88T4r3FMwr02m3vYJuonbVfiNpLrLRV1Q2nMWYA51rvvCsBcCVy/yX5t0oQ7ey5elK0YvnXzUmqGdmpUH+vEXvyVr+6yyjiCNpYZdDZDXCGzCBoc3xSt9SFTZqbeaVup3qQqKZesa8vISw7YD6CbcHuVgWPAfN13ZSkdrU03eAA+xN8So0pgPUOf1lC0PoCIjeyI+KRAvEvhHFi+JTpYe7CzpbY4/EHAQZOx7lxH6cMPOyYG1Gv+zLQr28EDrBDjUVxbcYa80O/nEay8dscxz5zrNJDv2jwUa49+wwwD5ITYrQ8jkRDLb6UB37RuLXgjz32tEgIWfGD56LOJIvIrjAeQndfWqybxrQ4uhRqRxPqdajefF6nRuPrVkFmod3np+RM5nHCQWD/P1CTz51tfKVvyohpnINFk8pntOd7JVl2oWtpLy0FAngvos7NBiqX/iDNMUjsHJy7Ql1Z3cz1t4/4v/vT7WqMpkrfNN5DEmYZKQsPY7PIkCFIyzR96wdtGZ3KIuY/TnhWgyKMpGXB62S3in488WuP1OsV/63ATIzbNMSpxKAJ6UPUAQvhBDq0pk5yTwqv+Tw8XN3FMaKodjdyoWZh9aje0KdbvQz5ZMBgoItIuzpVnnu+dZkl8X8FgcMGzLcLrH0EjxYBsqM5q1bibyFxC3DL4sBFCvnud80WRi9nGB8CnII58G7yGt0e7OTzCQ1rFgAeie+T+lvksLgYVJu19QbJJvBtMMj3g5LvXfhb6ubJTcFH66ngor2r7IoSESNWFHcrU7whNHAeIeOXZOPbrkUlKqJ4HhQaDj6N6+RrdYSzhDN4iCu6dlMj5bMgxsq1iwP4QJm3A/8C2sn7iDa3wYlaYXb2AhEDNAcgaZE2U4jiLkOVbPZZQpCEfiWKlPaVe2Y6CXAvO8iscnwCYxD89VK0Dur0vyiHEqHO5bf3RtAxWAlGAUHbyDkZarzvxUw1xT0Cli/G10KPo/ykGDjx3rWhe82aRrECDg5ONflbGnTLnOEpz5fsw4GfM6bJyDwfZJ2wSOfjv0vNwnNuj+43eiPmmmO6MPV/XCbuEBuwZvbNv9pxyYplAHuEFuWKTcPW18yVnEPEyxO6dF8FG0y9tgJQjcpKuopVD1R2vP9BEWCX4zcMGX2TSu0+kFoPfJAV9eKlhDLFCbd5YKU+2HWMlKgIlCiP0Tue2vmrHdeZHXi7iN65fZTYT+hYdiNswr5Eqjs0kA9EZUldWOQOLujVkw0tMFzh5lrv1FKMDVewdZ6Lajvs7ZZzv8dMaEngqz241V6QtbExcRFxRl/18Rs49w7eK/NGWwIjAjeeyHQMrGF/HdKU59EujAkJOZMtlgU00CpcdqFlStEvpEL/XcyQYPWMIEsLaN8Bj9J1ZjfOcksTbyUeDXiKnZmozRIx61jI+q/1I8AUqHuW69H8UjpR2ijFH+A5Reoj9njlb/xF/IKfRok0OTaLeRCZinGH5u3XY7O6nIYM7FzVZkN149CSCZVSfllD/KsIO0Wh6noaXSq2fSRdGBlHTO9DA6/LuV/van+e/cvUxCvvTP3/lAwMi55z1NsG4PfDDL7pRQ212WIMuE5R+8uAGULZCN2hSOL5CDur480Win3jmXUs4HdLbhhgaedz9GUFpi29njsF2vgpvBYOmPTMux/k2rBYqv5pENIqpMRK/XxPEd9WMeZ5coMEdgmLBR83zpZ83om844ADMYrmhaeBi961WgzmzcGGCifu/ayd80f3Ox5kAKwN7K+Xsun4UVI4mC2c/+ExLuwjFoWlyuTkbu/Z9YLRY5abL61jNh6XDFm6Rixlt8xVluvNpcnDm7svPDtX/iI+9v+/Np6rqnniAkc9F/DaxvRrb7cI2HuGagbnOWDRDVZhFXAIRbLuzwnZ//EUlX45MGBvDhR44qLQxleZWzqTPH/EUvyq99Qett8lqYiilsl0UZC1WrEW2Z1/latfgmU9Pw8hB/lSCGPafAhq5j6DSzDkcOxqoszNq/x3Emhj5RrfjchP3QiP23M+OQBeJFlFV3CmNxGTLRvuyrX2zAtN6quOx/Frbl+BxMlM1nEg8IHSUx3lH8WnMUtUlke6xJpSfrukIpL8XlY6mDeb+idn8R8JAMcBBb+EcRKgVASZp1UmeaRYtv+aRRo/yL/VmqYU0xIRpiCsUislJUN5QR4MNwqsF9OEPYhqs3ubOzywCk93RkRwU8YBHOoYoSzdBZd/fhDCrHEIz+i/XQmKKd12IG0F7noFMNzzcp6A38AC/XuP2LG28GOoRnnP3vo3Xhi4joqlrcf1yEZYINthmnvOsjSD7uT/IqBJjMbe8rguB/AMoUgMi8Q01aoEcw2GwHPdn84XH9e27wGkVtQqb3eP7vFT3oGB6YlnXcZk9Y68F6IFIh5eGXsT3ptXhMPs4JR2j+QsWtWD+OTM86AATiIKFbUBlCZf6npeNZdfGMgKPl"};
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
