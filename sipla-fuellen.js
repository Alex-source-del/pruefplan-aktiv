// PRÜFPLAN AKTIV: „Sipla füllen“ (PA-SIPLA-VERSCHLUESSELT 2). Verschlüsselt, wird erst im Workflow mit dem Passwort geöffnet.
(function(){
'use strict';
var P = {"art":"PRÜFPLAN AKTIV Sipla füllen","v":2,"salz":"5Vc4H8+nvF+oaMtvR2aXYg==","runden":600000,"wk":{"iv":"kX8fH09FSlTA1cVM","daten":"XgRlfkicDjYbvE//gXA7rvKhDusnowShHkPHyYiHm2u3ej+V9ivmRYN09gQ4vDo05NwAR9DDj0xlbUggQ6E2FAVWmSkGAEgjrFBdIa7wRfs+iOUwnQ9f8YPIw1YwZU7SYA2mjKEj2QqB9/ccJXAdrbwQh9cbe+HuRFbJ8LU1hgLrGEjiiviP7/0V2n14i71jxNmiG3x/BCksJQ=="},"epk":"MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAELtXMjnxC58qJlCdk1h2f6upr3xPRStpgcz6dCnhAPs0GO5De0H2claojJKZQ/Db/JAI6w6JGxsqsOl6tQH7RNA==","hs":"f19w4L4CweGGXbuuRG3okA==","iv":"t8StBJAZMywsMIXq","gz":1,"daten":"fCs5gHpdMv9AnuTSlRGKhQUSOCEhYZKPPzz1lknJxOyLAt9bcJ2NNxkZ6feFO/VZL5r3b/5eFxsP2/s194z7AW9sLytxoRq915F7eR1hrNQWo5caHXU7ZmSBKEh/vjNOhZhWOL8NS0YpreTv7dajSza40j/TlbeIpAK3utUctfBSKioGReQgc9kGvOE7pPv5eWgElFYQ9fyzgApHzopJlS3nwghjx0VNCR7vZHVYSIhNQ3bi1LVOkJEQxNiS+KzBoYoJAiyHe7SS+V1v9hDEW1RRgCj3kPI249rIZmUaovcg82l6ymZW3tRrqqEN2cSJz5AVGUvupTeTmytVMt+ukR2TEQBrBUImOW1RMNe8rrOee5loiQ9VnWfaxqH/tevT6l3qj5dWXFkXo9OdrWwnlFw5uFF9TWn5sMZsWGQR25FebukVhYl33uZfpb2phGUTrtptH6XT0TRwU8m7zccN80TKFm+yeBgHUnfzfWjQmArhXHlU/CHV/7pL9+6vCODDZrtS+JfdJ7lgw7XCZ6lfjlLG9i9ps9QiuXJc08TIh30JBTx43Wkk14GimPPc/SjmYxZUmybP0H1YJvdrvQunc/r5zK8eBr4N4FOVlMwI3rIWpNYXIxvoSG9RPv2DiiHAPviq6s+eI5ZJcC7o7Iwr7cINLtd6v8k73YRVXdWoZ8Ambrr/rkuT1oxW+f8+AlfUoEOQ3QcEUl6YMw5F+ZM2DxposNCEca7yYLRlClpMH4ag7yWmIkRJTCmHDoW0vl+AjlKvO4uuBTmA4NQkvHrJGkt4eLHIX9GKTAZIOMzkS/5DEPK/Oi4AaOoKgaTCHAa1+zsjtyWnIRdPIe2iYrjhfSx0v04EsF8VKcUnrKkJR144QPJoBYjwC398LkokRx8Dd8sWV3aE4v1TPjbn3NbRVv84LfQ46GXV9zK2YYc8XGoG23x91P97v42Os2RA4INxaMjUrCBFHXXb5fG5N3TVijzfAP1w47gqqIZXjw6xUjg4XgbQOtiT8PVxMD0LFmfqr8yI05Li2YXA1umrjX5xUjOzNZW9AB7ogZ/Qo049W2Iywiplbuwj9r4fvcpCifZRfpfg0cgeKRUrnFoGuiyDR9jKl20Tzw+EZNyujfjlFEIc5aGjSvG7e9RkZQtB3iw5Ydlz3EYrHi9/LDr9zmAw0volkLkmMRN6fHINlPdFR6ziDjDx0gWb00sx68ypIsjIqi5/gq5r0YA5HN1fKdaQ6XSdS5Qlla+1hzd9eZhWJ94Vm+DcPj0aPGZgKkz8EEvdr6cl5+Vi6Xc8rjFZ9SsQDBun9m99VuUgwyzzLOcqG4Eb2GaxcmS8G7594n9e5A2cSfFg6V10ZWpvOocLr9ikfkSAvss8u2AZwduTkRNkFkbl8Mup1LI8oos8CJ9OgviYOD427+TRUZAXkfFom9dp2IXhpkEFEbwcSg7tQpucXskWu2CzH54BN9SGyEJMjBg1c6V84oPQGcPSQ07U722iH/QNKtGEqer8ONT+4zHeQRvsVVSZQ/VHJA4D1OkleeVAY3eMZjG8IwHhrWYYjXSBV5lVn9+Bn3JUqb8yDcjrxeflnSzoI70KwOXz95mAeu9oFPemyQJzsPPab5pZ32xmgsp82TJQ4y/LdGdPZXHa/3oom9WrxeU5GYUq9eQMv+ZEugSesAyXRV/AY/4zl3PabhTMYlffPXVVXsjweebxI99qtJ3kn3Qd7Zs4+jl1woFh7CF9X7RFXosUIchUnk8IJ4DjWWlvVebNnU00Md9P0UUr0e+8syZbemE55ahbJkKIhQoIgCf+mPsbapiEvrK2jckU4VWNT22IPq6Qn11zg/yh8JcIF/Kfd1zGLTOxDsi8cR0X5xHjx4EI+HnWSD4QoFQV/vQbTQP7zMNMmNUMLii3o8Q1rkqg27rwYX+U3ZOyCdu5bx/6qAkNjkdKZQQIA/2s5fmowp3U/yg4Alx7jXuZPRXIF1YSE34Rq5JcQ3dU+zMfiK/47CVHV6LR0Dti00LXW7EMrUrdwwfBUQ24FpN2pmfuqrCLEkZzWlSxPV5jHK39B65WdQQsw9/Bs/aEvoFLtoUjGqCGY6fcmINMrzLz+/NXaJAPOzfGtYlkJUnHQQe3EHFUY32Q7xEUQ9/ht7JdkblInIPI5bPKloW4c8reCzym41QSwgeDVZxxPG4MhHjJNI0itTvh2T2duaMh9Cr0DItsgtA9UjITHm2FT4/zXZl0dyW3vpJb/K47HakTx3UlyGyr9FOuErYOgI+L6muX6ArbdXbrdZaivw2BphghKF4/u5z5PDgacPgPQEqDgO47+lag/BZNoI5nIe11dOOADDarXpUTQFbGuTqWdw4V+tjP9tMXJ3VCwg8Epl19gm3+FtVtuCIFeAwOFmdQtmLGiM061mU0NX84DlAU+DERwms6z+8p1KM6+hfgSAZ0sIchvx23W2V+L94GzYUkT7qPpUXt3qPIZDvl+UQ4v+51GgS8s08J/41NmgJmWmjJwtT/5kwWR+4SYyf39WqRUtCWtLm3ec5q4sSDR36JXPUvt0BoCAEZJrVjr+k7Gtb4iQUqpI0YgyTR7frMarMF/Mq6kQmpvqcSIRYADh7HIhGH1hL1h7/Kr80rdxtxmEeh1P2TRvAZRmbEuTyL34hqzoqq9HImwRNjkLXVb4jGAayjtLXGPNm/y4Jp+whzCUqAgx29Bhe4di5x/jKEOk62bUp7sYkRgc1mhKWBr4zr1tgNRbxUikr/LA/Is21NHvvHDCcxF93t/QmgpdViWr9E6zwKtFJHWafnKDfL65TYxyMNPXlu5B3zkBODFcf+lH5S2hJx+LsbuCjyQkmp5KmhLMla8sdYFWp9yv/QjYRw8G1aVI91jbM7Qawu3gQPm3LoO2HmMpZSsbq+/8zsm/ELsQ0mNcLepW5Zv7D4pclMjzxDZh/eJvyYOal5hscBx0z0Nv5VaunfDF7TFbGR82WPh0n4CKPiIsmxRkLUJXUAcDu1bYcJKvShWRJxFAzHWQmhfUgChSxBUcQ5X8SEMbwBkTF4UlbEDsIKWyJv3NIDAPMmBZ+8spQnBqMscRjDTfUowvNNKSU5gkT7heh4w13Qk08XA1C/dNuQRzT0rm+vnCZUaJFN/vL4v2hi1M1RL25b7ExMhfbxYA8cXPKCDFTQ2NGVN48xynSapgQYAtraBJjr/xNgeUIqvz/5qeHaQIGZoOh9jf5HpCuMVLwimyUGJmvCCgPCBH7n/aQMLo5GgSX0SP4ftkpXSRMqRGliGLDsvqet1u/9esU4Y+jSFq8YMpOp5MmpxJz7FOUCjFv4o49uDizqReTLngUF1F+GXTspQaiRBps6KCjxqwpKhaENtYPbkP4uHb09sZga+fKOJU3cpZI5tTkFkCFToPZT7l2w7vY+SkTARyVphq/XGMDvGq6gyjkfZ3f52nGelvO7uCfuoHN6YXwjvqOFp2eiXfU/RthCDTXb1gHlkTg1DT5+Wg/aq1WOO1kPs3fe8wAu+V5oNB2zFePLczg9sJc5G85K8pgJq5Jr8edRmyza44/qgBEIyTvLl0TIdKSJfVhHCPZl7DsfZSfKDELDI/RnRc/2Ng73I7V/HkRkJNOJjVH3kggi3y3gG+aTLDjApxcgkajGPJK32VIy46QVTEtbnQd3ZKysyJt3yt6K3pwgNEJV02oIhE9Chp5mtXxvvC1LUp4Dr1Xo2AolPwxqv7I5Dhg7Y/jjycyKYiTa8uYC5F/7DyNUO6EI1WR9X7DRwcKsLmNz9rfJ1rWnt+LYqgP8UL6iAQ6ts5pzE15NES+kSluvO8x4O1vVzOXU1eJ000DSCFRWMAJ+O7L3ePKjqYZk5sMKSlcjSulF1EkZ52AZbzaF8If2bLJSIHIiXdE+qxXzHJt3xeQrWPsrwqLT8x15YFGLL8zelqOSDfdfDLNb9Ms63UglHVMq9zF5Jqn6YiCNBwnxfwKM7aqPvcTdkAXOGYNwZrERQ3jjXIqpSkzPNt4BK2o6BuAwg08Ytl7QOZoaM+t4oZ5eFX6cSUNQLBricTmB21+sC3JGlc5btLfEWCHBa9jeyO5F0bJo88yQB3807M0DuPz/3T6+AVp7RTQmSJxTS+PMlJ7g43WvNp55+JUf/IM90rfWxm3H7SM2Ve9t80pPjq7xCA0wCLvQemDIC+y7Lcv3fWsR0A5mYG8Vg8dxN5mHpLep4fp0PaLgGodtkOeJBl4St9+LF1vnH5CtV9bXhlYyYyMKuSUns84FO293QiJ+jYLe8tNGLa0/afGroc+sMk48q2fMu3xc4B7GEg/7pi2l6B5t2t952+eEdWyhoQmNDmjMIwidMn08StDvvMAF9ozPKaa5RvsSHjh69ghdnlxyzDwQFF333HwJuM1YDMpcFzP5r7cCffnvpVbrxhjRarTNxsp6Q4fQzU7vxzMhqcdHmPQdDraJZSWJJclty1Q7wNTMS9R9nMzPOPd/CTNi3Psl8xQbviU22YSf024O8VwyZiF7oWvczJPWCkyeYJrmDOZqgLTrZ6b9Y+r4fyMSYo7IS10po2nSdzalaNHIoYrReLL9lcb2s9K4RgtHAwqbc8DFyP3jXh/qjirvw7e+Egwc+NVxikfly89Z55v2ectuUv1eJ44DYw/Eb+UJlZku3E+f0E+gHP7EQMOzFE7sYNSArEZ5yF2ULX+92qAlCiSVCi+rcIIF3rFxLh+i1HCKobxjci44chjum5GkCHmuGY+6QOzHjzSV3JDSWyC1HrE4FJcpsIPD9RZoScgcGgKy9fRdflyFo2LwZn8f44lPQ8W8LrGY4B1us4NMizd4+HSuw3j5mQwHEuLPFaVWU4PzwUPAfznTIPecsUmzFmgNAK60GJig++y804ZLniakrh6UD7CeVwB8bdKk4w7oik1GyNKk3kT6iMT6mSuNrOi2PnJzHCdxSEO5QLZzi9CEoNM1guSWuwmgxHq7hRH/F53YA6e7xJZdbT5vErkqYeHR9/Q3QllUWLtghEeYXrlwOzekzty+D3Y8uuETLtRMzybuPj+W8s/o1kXIMpeigH0OvmWnPstlnIEVXOs0/WBaHbNKvkwVQqScA+1LliiNl4MPWRdwAP/nU+pqXep1RsvXld2VvCPxTrf6sOnsCpX+iqalUKcau3qef073FI9t77Mw6vQV2fxT8ULOeMoX/rOOh6QVp2i95migkBYK5Q7asNqwSgVVbNjTnU7QaoLYeb2ck4A2TCNI2wkTukQltJFFxK8TA1Ky8/Yxzf4DW2VBFvI+Cx0ec5ESr1wsU5P6hHyZm7Ohlpq/4mnBxiQieOHLY00m30+2aGcXT/D6mADAkItZr7wE41q8TDmvSLO5uramVinjLlGvnSGDqS0u446J5KCqqYjGWMvphvsPKVRZeDU7sDRu1qquzM/yjArev4tv0fKQi7+1F44F3NBEIvtGVPUI2368gitjKUovs+PhkjBXgx3ASLpL/wIa3ZQZ2krHNB2vz6h26eV45Etksolf7OtIXXWVX5JwsZQLRrI0p2j8meejsB4jHYnOZK6wSNEmT/UZvtjnKd99dWYsONhvZaEa9udPn1yRul1O7y20i34oX3S/begGHFX0F2ceTjBSAKZOcqp8XFJd+KQkqVuueRBe0hPIYVCfMZSEv/ZhrQp2olIpS+jgfP189IChZzbhvqvagLOCQx/fLerhr/roxTrj9qaytyKxbqvK6h7mXqggnjIW0bWJPudYZDgiUuv0udFmXgpIG2aZB4p8ybU+PTYgwhQmhXkR3CPbFHde7uk543FGphpd2SAM9n9juXOl9b+0WYiqH+2BD4fglSOAEal5V03cGKAvKC3bygjNHl1fm8B4NtGF+RlqHcVNC/VDQ3J1gR9xDAybWjNh5lGnnzieLpm/oDlghPT93DHVBVzQTtb0MxpZAPckEuryR6FUH9I8fcZ7qrbJEDnN73zpvotJutWWwJkhfTezcx/Qp4TedWHuk6l1Qhgv9C4Wvpp/TykAiviCG5eIF8lt0ZYJz3gI+XFfDDsGODTZycMUiy46WRMie2txmx/OQfzSdR7Y6SAAF/k9HUyGmDDzxhDXm70VGuRhFmPi3Y0c/iRJpbAGTkcM0rkROtwkciC0UqgjukCBiuC/4lP+c+X0xuLI2n7nNMP8xSeY/dh8euwF7z8itTiDgNcMHwuKeaiLTQStL0vshkJhaNDBzoHNz7ECaTW1afB2GinFrMOb2NiaTj2ynHq6Rf7qNX5hPlKfvJFbeA35J2qv9fZjdl3DuUJ5JoOZ23rfQE7F9z48IwXJoFqqcH+I7q95ocMNjttt62j6DqdC9TbjL4SJOF1E+LV+t2iw61mUzwEmXBNZJwxoHw3KtFh2P5WEXqdPWKn/taRNp16YO4BFP7fk/1r1Zi2EFyXrRwEzK6HJDbw5dbREqB2JtuBk8KMb75LhbbiS7V4e/uPGSojrev1UT11AED2d2QImpscjX2rJHF5L/L1UUDPy0tefQK0WsesyG1hB5EtyG5zt+lHxKck43QMvuoF/sm9GbhrCX0teSE/6hV8AJRgBTy97w21w9wZxunfO/7zF+ns+kdwDG4TicpW/++rT/y7UHikJtMApEDU5x68KxWqf0RGbY5tkA65PQ5x0GqrF0BjzhE52sWQQ1KJ8z0UljXO4Hval2nswNQ8GijdjI9ORM21t4ABvE3MYa9AolnmZ8NpqV+ePyg1uTc2U07CybAesxrYXr8WQb+CQP1fLEP9tKf9Icw0h/W61Ghi6wfQcixoR3Ct+Qgz45r+7hbRI8vk5iWdYzJrIrlxA+vhdo9xj3eC90bayFFfEZAWL5FFAWX3UsLBH+5n3We4zVn9IdT4DnEeLyJJiv1rIlzBf/vCQdT4S/zl4RrnyeaLgMVWpYkPWmxYk+jlffL93eqFVq5SKSkMGLxoa3+IpqA1gFgtK2oX0V0Ywv8NE7RM3OdjnJoovbvdhfm58GLCuH5VLhkRcmkVkG8nRw0MyHn1MemmMab+Fg+p3qE2QeewpPP85tbipA7M0OfqlFydHCnmLpg4yEVntLGr6W/0wLeRLq/UY7RIi7DBcuMd7pnqakaHgijMalbb+ZF9VFP1vCRaxXf0bklF0WBnJOIojQThoKPEMKiycNfRmrcnuD6zOQdjqhyU+xbzpRZlp0a803NiPiWq/ezNNy223aglKHwvjDk29arSPBz7l9QTZ+zCQbR/necINPk8gQyUVKxBfPTgsvjQFRoqR7LEQgHOeMI8kEYzkV9JkVm5+SO2aaMUcSRtpdS16llx4jAHp3yer7ad1CtJw9MIuigNlOmvGH8Onu/y/wDHhQoKM0aQT1TmMhnGVQF04vPR825B/ppiRa+OrHoqo9mnloolpix+ZOAEVnvvt/wpW3zdpABZ/SjX1LlYo6N5/YahFIESJ"};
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
