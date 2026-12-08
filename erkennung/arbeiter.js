// Delta Erkennung: Rechenteil (läuft im Hintergrund, nicht im Bild)
importScripts('sherpa-onnx-asr.js', 'sherpa-onnx-vad.js');
var Module = {
  locateFile: function (p) { return p; },
  print: function () {}, printErr: function () {},
  onRuntimeInitialized: function () { start(); }
};
var dateien = null, vad = null, puffer = null, erkenner = null, t0 = 0;
function sag(m, tr) { postMessage(m, tr || []); }
function start() {
  try {
    Module.FS.writeFile('silero_vad.onnx', dateien.vad);
    Module.FS.writeFile('tokens.txt', dateien.tokens);
    Module.FS.writeFile('model.onnx', dateien.modell);
    dateien = null;
    vad = createVad(Module, {
      sileroVad: { model: './silero_vad.onnx', threshold: 0.5, minSilenceDuration: 0.6, minSpeechDuration: 0.25, maxSpeechDuration: 20, windowSize: 512 },
      tenVad: { model: '', threshold: 0.5, minSilenceDuration: 0.5, minSpeechDuration: 0.25, maxSpeechDuration: 20, windowSize: 256 },
      sampleRate: 16000, numThreads: 1, provider: 'cpu', debug: 0, bufferSizeInSeconds: 30
    });
    puffer = new CircularBuffer(30 * 16000, Module);
    erkenner = new OfflineRecognizer({
      featConfig: { sampleRate: 16000, featureDim: 80 },
      modelConfig: { nemoCtc: { model: './model.onnx' }, tokens: './tokens.txt', numThreads: 1, provider: 'cpu', debug: 0 },
      decodingMethod: 'greedy_search'
    }, Module);
    try { Module.FS.unlink('model.onnx'); } catch (e) {}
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
function abschnitte() {
  while (!vad.isEmpty()) {
    var seg = vad.front(); vad.pop();
    var r = erkenne(seg.samples);
    r.art = 'text'; r.ton = seg.samples;
    sag(r, [seg.samples.buffer]);
  }
}
var sprichtAlt = false;
onmessage = function (e) {
  var m = e.data;
  if (m.art === 'laden') { t0 = Date.now(); dateien = m; importScripts('sherpa-onnx-wasm-main-vad-asr.js'); return; }
  if (!erkenner) return;
  if (m.art === 'ton') {
    puffer.push(m.daten);
    var w = 512;
    while (puffer.size() > w) {
      vad.acceptWaveform(puffer.get(puffer.head(), w));
      puffer.pop(w);
      var d = vad.isDetected();
      if (d !== sprichtAlt) { sprichtAlt = d; sag({ art: 'spricht', an: d }); }
      abschnitte();
    }
  } else if (m.art === 'ende') {
    vad.flush(); abschnitte(); vad.reset(); puffer.reset(); sprichtAlt = false;
  } else if (m.art === 'datei') {
    var r = erkenne(m.daten); r.art = 'datei'; r.id = m.id; sag(r);
  }
};
