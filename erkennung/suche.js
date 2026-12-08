// Wortlisten-CTC-Suche (Port von ft/lexsuche2.py: Trie, vorbereiten, suche - ohne Sprachmodell)
// plus Ensemble-Mittel mehrerer Log-Wahrscheinlichkeits-Matrizen.
// Nutzbar per importScripts('suche.js') im Web Worker (globales Objekt "Suche")
// und in node: const Suche = require('./suche.js').
(function (wurzel) {
  'use strict';

  var NEG = -1e30;
  function lae(a, b) {
    if (a < b) { var t = a; a = b; b = t; }
    if (b <= NEG) return a;
    return a + Math.log1p(Math.exp(b - a));
  }

  // ---------------------------------------------------------------- Trie
  function Trie(woerter) {
    this.k = [new Map()];
    this.ende = [null];
    for (var i = 0; i < woerter.length; i++) {
      var w = woerter[i], n = 0;
      for (var c of w) {               // Python iteriert über Codepunkte, for..of ebenso
        var nx = this.k[n].get(c);
        if (nx === undefined) {
          nx = this.k.length; this.k[n].set(c, nx); this.k.push(new Map()); this.ende.push(null);
        }
        n = nx;
      }
      this.ende[n] = w;
    }
  }
  Trie.prototype.lauf = function (n, s) {
    for (var c of s) {
      n = this.k[n].get(c);
      if (n === undefined) return -1;
    }
    return n;
  };
  function baueTrie(woerter) { return new Trie(woerter); }

  // ---------------------------------------------------------------- Tokens
  var PUNKT = new Set([',', '.', '?', '!', ':', ';', '-']);
  var ART = { blank: 0, nix: 1, nackt: 2, grenze: 3, start: 4, weiter: 5 };
  function allePunkt(s) { for (var c of s) if (!PUNKT.has(c)) return false; return true; }

  // tok: Inhalt von tokens.txt (String), Array (Index = Id) oder Objekt {id: text}
  function ladeTokens(tok) {
    var a = [];
    if (typeof tok === 'string') {
      var zeilen = tok.split('\n');
      for (var i = 0; i < zeilen.length; i++) {
        var l = zeilen[i].replace(/\r$/, '');
        if (!l) continue;
        var p = l.lastIndexOf(' ');
        a[parseInt(l.slice(p + 1), 10)] = l.slice(0, p);
      }
    } else if (Array.isArray(tok)) a = tok.slice();
    else for (var key in tok) a[+key] = tok[key];
    return a;
  }

  // Ergebnis: {V, art: Int8Array(V), txt: Array(V)} ; art wie Python: blank/nix/nackt/grenze/start/weiter
  function vorbereiten(tok) {
    var t = ladeTokens(tok), V = t.length;
    var art = new Int8Array(V).fill(ART.nix), txt = new Array(V).fill('');
    for (var i = 0; i < V; i++) {
      var s = t[i];
      if (s === undefined) continue;
      if (s === '<blk>') { art[i] = ART.blank; continue; }
      if (s === '<unk>') { art[i] = ART.nix; continue; }
      var x = s.toLowerCase();
      if (x.charAt(0) === '▁') {
        var b = x.slice(1);
        if (b === '') art[i] = ART.nackt;
        else if (allePunkt(b)) art[i] = ART.grenze;
        else { art[i] = ART.start; txt[i] = b; }
      } else {
        if (allePunkt(x)) art[i] = ART.grenze;
        else { art[i] = ART.weiter; txt[i] = x; }
      }
    }
    return { V: V, art: art, txt: txt };
  }

  // ---------------------------------------------------------------- Ensemble
  // numpy npy_logaddexpf (float32) nachgebildet
  var f = Math.fround, LOGE2F = Math.fround(Math.LN2);
  function logaddexpf(x, y) {
    if (x === y) return f(x + LOGE2F);
    var tmp = f(x - y);
    if (tmp > 0) return f(x + f(Math.log1p(f(Math.exp(-tmp)))));
    if (tmp <= 0) return f(y + f(Math.log1p(f(Math.exp(tmp)))));
    return tmp;
  }
  // mats: Array von Float32Array (je T_i x V, zeilenweise); Ts: Array der T_i
  // Rückgabe {lp: Float64Array(T*V), T} = logaddexp.reduce(...) - log(n) auf Mindestlänge T
  // (wie Python: Reduktion in float32, Abzug von log(n) in float64). Bei n=1: Matrix unverändert.
  function ensemble(mats, Ts, V) {
    var n = mats.length;
    if (n === 1) return { lp: mats[0], T: Ts[0] };
    var T = Infinity;
    for (var i = 0; i < n; i++) T = Math.min(T, Ts[i]);
    var N = T * V, lp = new Float64Array(N), ln = Math.log(n);
    var acc = new Float32Array(N);
    acc.set(mats[0].subarray(0, N));
    for (var m = 1; m < n; m++) {
      var b = mats[m];
      for (var j = 0; j < N; j++) acc[j] = logaddexpf(acc[j], b[j]);
    }
    for (var j2 = 0; j2 < N; j2++) lp[j2] = acc[j2] - ln;
    return { lp: lp, T: T };
  }

  // ---------------------------------------------------------------- Suche
  // lp: Float32Array/Float64Array (T x V zeilenweise). Optionen wie Python.
  // Rückgabe {woerter: [...] (unbekannte mit '~'), text: 'w1 w2' (ohne '~'), punkte}
  function suche(lp, T, V, trie, info, opt) {
    opt = opt || {};
    var breite = opt.breite != null ? opt.breite : 48;
    var wortbonus = opt.wortbonus != null ? opt.wortbonus : 1.0;
    var kandidaten = opt.kandidaten != null ? opt.kandidaten : 30;
    var schwelle = opt.schwelle != null ? opt.schwelle : -12.0;
    var oov = opt.oov != null ? opt.oov : -4.0;
    var oovtok = opt.oovtok != null ? opt.oovtok : -1.0;
    var blank = V - 1, art = info.art, ttxt = info.txt;

    // --- Zeichenketten der Wortteile (unb) internieren: Id 0 = ''
    var unbStr = [''], unbMap = new Map([['', 0]]), unbCat = new Map();
    function internUnb(s) { var i = unbMap.get(s); if (i === undefined) { i = unbStr.length; unbStr.push(s); unbMap.set(s, i); } return i; }
    function catUnb(u, k) {   // unb + txt[k]
      var key = u * 2048 + k, r = unbCat.get(key);
      if (r === undefined) { r = internUnb(unbStr[u] + ttxt[k]); unbCat.set(key, r); }
      return r;
    }
    // --- Wörter internieren, Wortfolgen als Baum (Eltern, Wort)
    var wortStr = [], wortMap = new Map(), unbWort = new Map(), endeWort = new Map();
    function internWort(s) { var i = wortMap.get(s); if (i === undefined) { i = wortStr.length; wortStr.push(s); wortMap.set(s, i); } return i; }
    var seqEltern = [-1], seqWort = [-1], seqMap = new Map();
    function seqKind(s, w) {
      var key = s * 1048576 + w, r = seqMap.get(key);
      if (r === undefined) { r = seqEltern.length; seqEltern.push(s); seqWort.push(w); seqMap.set(key, r); }
      return r;
    }
    function wortUnbekannt(u) { var r = unbWort.get(u); if (r === undefined) { r = internWort('~' + unbStr[u]); unbWort.set(u, r); } return r; }
    function wortBekannt(n) { var r = endeWort.get(n); if (r === undefined) { r = internWort(trie.ende[n]); endeWort.set(n, r); } return r; }
    // --- Trie-Lauf zwischenspeichern
    var laufMap = new Map();
    function lauf(n, k) {
      var key = n * 2048 + k, r = laufMap.get(key);
      if (r === undefined) { r = trie.lauf(n, ttxt[k]); laufMap.set(key, r); }
      return r;
    }

    // --- Zustände (Struktur aus Arrays); Schlüssel = (seq, knoten, imwort, nackt, letzt, unb)
    var MAXN = Math.max(16, breite * (2 + 2 * kandidaten) + 16);
    var GR = 1; while (GR < 2 * MAXN) GR <<= 1;
    var MASKE = GR - 1;
    function Feld(n) {
      return { seq: new Int32Array(n), kn: new Int32Array(n), fl: new Int8Array(n), lz: new Int32Array(n),
               unb: new Int32Array(n), pb: new Float64Array(n), pnb: new Float64Array(n) };
    }
    var alt = Feld(breite + 1), neu = Feld(MAXN);
    var tab = new Int32Array(GR), stempel = new Int32Array(GR), gen = 0, nNeu = 0;
    var nAlt = 1;
    alt.seq[0] = 0; alt.kn[0] = 0; alt.fl[0] = 0; alt.lz[0] = -1; alt.unb[0] = 0; alt.pb[0] = 0.0; alt.pnb[0] = NEG;

    function add(seq, kn, fl, lz, unb, pb, pnb) {
      var h = (Math.imul(seq, 0x9E3779B1) ^ Math.imul(kn + 7, 0x85EBCA77) ^ Math.imul(lz + 3, 0xC2B2AE3D) ^
               Math.imul(unb + 11, 0x27D4EB2F) ^ fl) >>> 0;
      h ^= h >>> 15; h = Math.imul(h, 0x2C1B3C6D) >>> 0; h ^= h >>> 12;
      var i = h & MASKE;
      while (true) {
        if (stempel[i] !== gen) {
          stempel[i] = gen;
          var e = nNeu++;
          tab[i] = e;
          neu.seq[e] = seq; neu.kn[e] = kn; neu.fl[e] = fl; neu.lz[e] = lz; neu.unb[e] = unb;
          neu.pb[e] = pb; neu.pnb[e] = pnb;
          return;
        }
        var j = tab[i];
        if (neu.seq[j] === seq && neu.kn[j] === kn && neu.fl[j] === fl && neu.lz[j] === lz && neu.unb[j] === unb) {
          neu.pb[j] = lae(neu.pb[j], pb); neu.pnb[j] = lae(neu.pnb[j], pnb);
          return;
        }
        i = (i + 1) & MASKE;
      }
    }

    var kand = new Int32Array(V), kWert = new Float64Array(V), nK = 0;
    var kIdx = [];
    var punkte = new Float64Array(MAXN), sel = new Float64Array(MAXN), auswahl = new Int32Array(breite);
    var auswahlArr = [];
    function kVergl(a, b) { return (kWert[b] - kWert[a]) || (a - b); }
    function pVergl(a, b) { return (punkte[b] - punkte[a]) || (a - b); }

    // k-größter Wert (Quickselect auf Kopie)
    function kGroesster(arr, n, k) {   // arr wird umsortiert; liefert Wert an Rang k (0 = größter)
      var lo = 0, hi = n - 1;
      while (lo < hi) {
        var piv = arr[(lo + hi) >> 1], i = lo, j = hi;
        while (i <= j) {
          while (arr[i] > piv) i++;
          while (arr[j] < piv) j--;
          if (i <= j) { var t = arr[i]; arr[i] = arr[j]; arr[j] = t; i++; j--; }
        }
        if (k <= j) hi = j; else if (k >= i) lo = i; else return arr[k];
      }
      return arr[k];
    }

    var FL_IM = 1, FL_NA = 2;
    for (var t = 0; t < T; t++) {
      var o = t * V;
      var zb = lp[o + blank];
      // Kandidaten: Werte > schwelle, absteigend (Gleichstand: kleinere Id zuerst), höchstens 'kandidaten'
      kIdx.length = 0;
      for (var v = 0; v < blank; v++) { var x = lp[o + v]; if (x > schwelle) { kIdx.push(v); kWert[v] = x; } }
      if (kIdx.length > 1) kIdx.sort(kVergl);
      nK = Math.min(kIdx.length, kandidaten);
      for (var q = 0; q < nK; q++) kand[q] = kIdx[q];

      gen++; nNeu = 0;
      if (gen === 0x7fffffff) { stempel.fill(0); gen = 1; }
      for (var bi = 0; bi < nAlt; bi++) {
        var seq = alt.seq[bi], kn = alt.kn[bi], fl = alt.fl[bi], letzt = alt.lz[bi], unb = alt.unb[bi];
        var pb = alt.pb[bi], pnb = alt.pnb[bi];
        var imwort = (fl & FL_IM) !== 0, nackt = (fl & FL_NA) !== 0;
        var ges = lae(pb, pnb);
        add(seq, kn, fl, letzt, unb, ges + zb, NEG);
        if (letzt >= 0) add(seq, kn, fl, letzt, unb, NEG, pnb + lp[o + letzt]);
        // Wortabschluss (für alle Kandidaten gleich)
        var bon = 0.0, w2 = seq;
        if (imwort) {
          var wid;
          if (kn === -1) { wid = wortUnbekannt(unb); bon = 0.0; }
          else if (trie.ende[kn] !== null) { wid = wortBekannt(kn); bon = wortbonus; }
          else { wid = wortUnbekannt(unb); bon = oov; }
          w2 = seqKind(seq, wid);
        }
        for (var ki = 0; ki < nK; ki++) {
          var k = kand[ki], a = art[k], p = lp[o + k];
          var basis = (k === letzt) ? pb : ges;
          if (basis <= NEG) continue;
          if (a === 4) {            // start
            var u0 = catUnb(0, k);
            var n2 = lauf(0, k);
            if (n2 !== -1) add(w2, n2, FL_IM, k, u0, NEG, basis + p + bon);
            add(w2, -1, FL_IM, k, u0, NEG, basis + p + bon + oov + oovtok);
          } else if (a === 3 || a === 2) {   // grenze / nackt
            add(w2, 0, a === 2 ? FL_NA : 0, k, 0, NEG, basis + p + bon);
          } else if (a === 5) {     // weiter
            if (imwort && kn === -1) { add(seq, -1, FL_IM, k, catUnb(unb, k), NEG, basis + p + oovtok); continue; }
            if (!imwort && !nackt) { add(seq, -1, FL_IM, k, catUnb(unb, k), NEG, basis + p + oov + oovtok); continue; }
            var n3 = lauf(imwort ? kn : 0, k), u3 = catUnb(unb, k);
            if (n3 !== -1) add(seq, n3, FL_IM, k, u3, NEG, basis + p);
            else add(seq, -1, FL_IM, k, u3, NEG, basis + p + oov + oovtok);
          }
        }
      }
      // Auswahl der besten 'breite' (stabil: Gleichstand -> Einfügereihenfolge)
      for (var e = 0; e < nNeu; e++) punkte[e] = lae(neu.pb[e], neu.pnb[e]);
      auswahlArr.length = 0;
      if (nNeu <= breite) {
        for (var e1 = 0; e1 < nNeu; e1++) auswahlArr.push(e1);
      } else {
        for (var e2 = 0; e2 < nNeu; e2++) sel[e2] = punkte[e2];
        var schw = kGroesster(sel, nNeu, breite - 1);
        for (var e3 = 0; e3 < nNeu; e3++) if (punkte[e3] > schw) auswahlArr.push(e3);
        for (var e4 = 0; e4 < nNeu && auswahlArr.length < breite; e4++) if (punkte[e4] === schw) auswahlArr.push(e4);
      }
      auswahlArr.sort(pVergl);
      nAlt = auswahlArr.length;
      for (var r = 0; r < nAlt; r++) {
        var s = auswahlArr[r];
        alt.seq[r] = neu.seq[s]; alt.kn[r] = neu.kn[s]; alt.fl[r] = neu.fl[s]; alt.lz[r] = neu.lz[s];
        alt.unb[r] = neu.unb[s]; alt.pb[r] = neu.pb[s]; alt.pnb[r] = neu.pnb[s];
      }
    }

    // --- Bestes Ergebnis
    function folge(s) {
      var out = [];
      while (s > 0) { out.push(wortStr[seqWort[s]]); s = seqEltern[s]; }
      return out.reverse();
    }
    var best = null, bestSc = 0;
    for (var bi2 = 0; bi2 < nAlt; bi2++) {
      var fl2 = alt.fl[bi2], kn2 = alt.kn[bi2], sc = lae(alt.pb[bi2], alt.pnb[bi2]);
      var im2 = (fl2 & FL_IM) !== 0, zus = null;
      if (im2 && kn2 === -1) zus = '~' + unbStr[alt.unb[bi2]];
      else if (im2 && trie.ende[kn2] !== null) { zus = trie.ende[kn2]; sc += wortbonus; }
      else if (im2) { zus = '~' + unbStr[alt.unb[bi2]]; sc += oov; }
      if (best === null || sc > bestSc) { best = [bi2, zus]; bestSc = sc; }
    }
    if (best === null) return { woerter: [], text: '', punkte: NEG };
    var woerter = folge(alt.seq[best[0]]);
    if (best[1] !== null) woerter.push(best[1]);
    var text = woerter.map(function (w) { return w.charAt(0) === '~' ? w.slice(1) : w; }).join(' ');
    return { woerter: woerter, text: text, punkte: bestSc };
  }

  var Suche = {
    NEG: NEG, lae: lae, Trie: Trie, baueTrie: baueTrie, ladeTokens: ladeTokens,
    vorbereiten: vorbereiten, ensemble: ensemble, logaddexpf: logaddexpf, suche: suche,
    // Bequem: Ensemble + Suche in einem Schritt. mats: Float32Array[], Ts: Zahlen[]
    erkenne: function (mats, Ts, V, trie, info, opt) {
      var e = ensemble(mats, Ts, V);
      return suche(e.lp, e.T, V, trie, info, opt);
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Suche;
  else wurzel.Suche = Suche;
})(typeof self !== 'undefined' ? self : this);
