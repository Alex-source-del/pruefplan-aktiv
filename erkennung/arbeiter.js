// Delta Erkennung E6: Rechenteil (läuft im Hintergrund, nicht im Bild)
// Zwei nachtrainierte Modelle hören jedes Stück, ihre Wahrscheinlichkeiten werden gemittelt,
// dann sucht die Wortlisten-Suche die passenden Wörter (statt einfach das wahrscheinlichste Zeichen zu nehmen).
importScripts('sherpa-onnx-asr.js', 'sherpa-onnx-vad.js', 'suche.js');
var Module = {
  locateFile: function (p) { return p; },
  print: function () {}, printErr: function (t) { if (/error|Error|fehl/.test(t)) postMessage({ art: 'log', text: t }); },
  onRuntimeInitialized: function () { start(); }
};
var auftrag = null, vad = null, puffer = null, erkenner = [], t0 = 0;
var trie = null, info = null, V = 0;
var SUCHE = { wortbonus: 0, oov: -4, breite: 48, kandidaten: 30 };
var VOR = 16000;                    // 1,0 s vor dem Einsetzen mitnehmen
var NACH = 9600;                    // 0,6 s nach dem Ende mitnehmen (Satzenden beim Kehlkopf-Mikro)
var HIST = 16000 * 60, hist = new Float32Array(HIST), gesamt = 0;  // letzte 60 s
function sag(m, tr) { postMessage(m, tr || []); }
function start() {
  try {
    var d = auftrag.dateien;
    Object.keys(d).forEach(function (n) { if (auftrag.modelle.indexOf(n) < 0) { Module.FS.writeFile(n, d[n]); d[n] = null; } });
    var p = auftrag.pause || 0.9;
    vad = createVad(Module, {
      sileroVad: { model: './silero_vad.onnx', threshold: 0.5, minSilenceDuration: p, minSpeechDuration: 0.25, maxSpeechDuration: 20, windowSize: 512 },
      tenVad: { model: '', threshold: 0.5, minSilenceDuration: 0.5, minSpeechDuration: 0.25, maxSpeechDuration: 20, windowSize: 256 },
      sampleRate: 16000, numThreads: 1, provider: 'cpu', debug: 0, bufferSizeInSeconds: 40
    });
    puffer = new CircularBuffer(40 * 16000, Module);
    var hinweis = '';
    auftrag.modelle.forEach(function (name, i) {
      if (i > 0 && hinweis) return;
      try {
        Module.FS.writeFile(name, d[name]); d[name] = null;   // Modelle einzeln, damit nie beide gleichzeitig als Datei im Speicher liegen
        var cfg = JSON.parse(JSON.stringify(auftrag.erkenner));
        cfg.modelConfig.nemoCtc.model = './' + name;
        erkenner.push(new OfflineRecognizer(cfg, Module));
      } catch (e) {
        if (i === 0) throw e;
        hinweis = 'Zweites Modell passt nicht in den Speicher, es läuft nur eins.';
      }
      try { Module.FS.unlink(name); } catch (e) {}
    });
    auftrag.dateien = null;
    var tok = new TextDecoder().decode(Module.FS.readFile('tokens.txt'));
    info = Suche.vorbereiten(tok); V = info.V || info.art.length;
    trie = Suche.baueTrie(auftrag.woerter); auftrag.woerter = null;
    sag({ art: 'bereit', ms: Date.now() - t0, modelle: erkenner.length, hinweis: hinweis });
  } catch (e) { sag({ art: 'fehler', text: String(e && e.message || e) }); }
}
function lpHolen() {
  var T = Module._SherpaOnnxLetzteLpRahmen(), B = Module._SherpaOnnxLetzteLpBreite();
  if (!T || B !== V) return null;
  var z = Module._SherpaOnnxLetzteLpZeiger() >> 2, lp = new Float32Array(T * B);
  lp.set(Module.HEAPF32.subarray(z, z + T * B));
  return { lp: lp, T: T };
}
function erkenne(samples) {
  var a = Date.now(), mats = [], Ts = [], roh = '';
  if (samples.length >= 1600) {          // unter 0,1 s: nichts zu erkennen
    for (var i = 0; i < erkenner.length; i++) {
      var s = null;
      try {
        Module._SherpaOnnxLetzteLpLeeren();
        s = erkenner[i].createStream();
        s.acceptWaveform(16000, samples);
        erkenner[i].decode(s);
        if (i === 0) roh = erkenner[i].getResult(s).text || '';
        var r = lpHolen();
        if (r) { mats.push(r.lp); Ts.push(r.T); }
      } catch (e) { sag({ art: 'log', text: 'Erkennen: ' + (e && e.message || e) }); }
      finally { if (s) try { s.free(); } catch (e) {} }
    }
  }
  var text = '', unsicher = [];
  if (mats.length) {
    var e = Suche.erkenne(mats, Ts, V, trie, info, SUCHE); text = e.text;
    // Wörter, die nicht in der Wortliste stehen: markieren statt still übernehmen
    unsicher = e.woerter.filter(function (w) { return w.charAt(0) === '~'; }).map(function (w) { return w.slice(1); });
  } else text = roh;
  return { text: text.trim(), roh: roh.trim(), unsicher: unsicher, modelle: mats.length, ms: Date.now() - a, sek: samples.length / 16000 };
}
function ausHist(von, n) {          // Stück aus den letzten 60 s holen
  var o = new Float32Array(n);
  for (var i = 0; i < n; i++) o[i] = hist[(von + i) % HIST];
  return o;
}
function abschnitte() {
  while (!vad.isEmpty()) {
    var seg = vad.front(); vad.pop();
    var von = Math.max(0, seg.start - VOR, gesamt - HIST + 1);
    var bis = Math.min(gesamt, seg.start + seg.samples.length + NACH);
    var n = bis - von;
    var ton = (n > 0 && von <= seg.start) ? ausHist(von, n) : seg.samples;
    var r = erkenne(ton);
    r.art = 'text'; r.ton = ton;
    sag(r, [ton.buffer]);
  }
}
var sprichtAlt = false;
onmessage = function (e) {
  var m = e.data;
  if (m.art === 'laden') { t0 = Date.now(); auftrag = m; importScripts('sherpa-onnx-wasm-main-vad-asr.js'); return; }
  if (!erkenner.length) return;
  if (m.art === 'ton') {
    puffer.push(m.daten);
    var w = 512;
    while (puffer.size() > w) {
      var st = puffer.get(puffer.head(), w);
      for (var i = 0; i < w; i++) hist[(gesamt + i) % HIST] = st[i];
      gesamt += w;
      vad.acceptWaveform(st);
      puffer.pop(w);
      var d = vad.isDetected();
      if (d !== sprichtAlt) { sprichtAlt = d; sag({ art: 'spricht', an: d }); }
      abschnitte();
    }
  } else if (m.art === 'ende') {
    vad.flush(); abschnitte(); vad.reset(); puffer.reset(); sprichtAlt = false; gesamt = 0;
  } else if (m.art === 'datei') {
    var r = erkenne(m.daten); r.art = 'datei'; r.id = m.id; sag(r);
  }
};
