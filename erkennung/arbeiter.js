// Delta Erkennung: Rechenteil (läuft im Hintergrund, nicht im Bild)
importScripts('sherpa-onnx-asr.js', 'sherpa-onnx-vad.js');
var Module = {
  locateFile: function (p) { return p; },
  print: function () {}, printErr: function (t) { if (/error|Error|fehl/.test(t)) postMessage({ art: 'log', text: t }); },
  onRuntimeInitialized: function () { start(); }
};
var auftrag = null, vad = null, puffer = null, erkenner = null, t0 = 0;
var VOR = 8000;                     // 0,5 s vor dem Einsetzen mitnehmen
var HIST = 16000 * 60, hist = new Float32Array(HIST), gesamt = 0;  // letzte 60 s
function sag(m, tr) { postMessage(m, tr || []); }
function start() {
  try {
    var d = auftrag.dateien;
    Object.keys(d).forEach(function (n) { Module.FS.writeFile(n, d[n]); });
    auftrag.dateien = null;
    var p = auftrag.pause || 0.9;
    vad = createVad(Module, {
      sileroVad: { model: './silero_vad.onnx', threshold: 0.5, minSilenceDuration: p, minSpeechDuration: 0.25, maxSpeechDuration: 10, windowSize: 512 },
      tenVad: { model: '', threshold: 0.5, minSilenceDuration: 0.5, minSpeechDuration: 0.25, maxSpeechDuration: 20, windowSize: 256 },
      sampleRate: 16000, numThreads: 1, provider: 'cpu', debug: 0, bufferSizeInSeconds: 40
    });
    puffer = new CircularBuffer(40 * 16000, Module);
    erkenner = new OfflineRecognizer(auftrag.erkenner, Module);
    auftrag.loeschen.forEach(function (n) { try { Module.FS.unlink(n); } catch (e) {} });
    sag({ art: 'bereit', ms: Date.now() - t0 });
  } catch (e) { sag({ art: 'fehler', text: String(e && e.message || e) }); }
}
function erkenne(samples) {
  var a = Date.now();
  var s = erkenner.createStream();
  s.acceptWaveform(16000, samples);
  erkenner.decode(s);
  var text = erkenner.getResult(s).text || '';
  s.free();
  return { text: text.trim(), ms: Date.now() - a, sek: samples.length / 16000 };
}
function ausHist(von, n) {          // Stück aus den letzten 60 s holen
  var o = new Float32Array(n);
  for (var i = 0; i < n; i++) o[i] = hist[(von + i) % HIST];
  return o;
}
function abschnitte() {
  while (!vad.isEmpty()) {
    var seg = vad.front(); vad.pop();
    var von = Math.max(0, seg.start - VOR, gesamt - HIST + 1), n = seg.start + seg.samples.length - von;
    var ton = (n > 0 && von < seg.start) ? ausHist(von, n) : seg.samples;
    var r = erkenne(ton);
    r.art = 'text'; r.ton = ton;
    sag(r, [ton.buffer]);
  }
}
var sprichtAlt = false;
onmessage = function (e) {
  var m = e.data;
  if (m.art === 'laden') { t0 = Date.now(); auftrag = m; importScripts('sherpa-onnx-wasm-main-vad-asr.js'); return; }
  if (!erkenner) return;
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
