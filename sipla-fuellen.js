// ===== PRÜFPLAN AKTIV: „Sipla füllen“ (läuft im SiPla Workflow, nicht in der App) =====
// Das Lesezeichen im Browser holt diese Datei bei jedem Klick frisch von der PRÜFPLAN-Seite (03.12.2026).
// So kommen Verbesserungen ohne neues Einrichten an. Sie wird mit index.html und sw.js zusammen hochgeladen.
// Ablauf: Kästchen zum Einfügen der Daten aus der App (Für Workflow kopieren), dann nur leere Felder füllen, nie absenden.
(function siplaFuellen(){
  var KENNUNG = 'PA-SIPLA-WORKFLOW 1';
  var gefuellt = [], gelassen = [], fehlt = [];
  function suche(w){
    try { if (w.document.querySelector('[name="F_36_Value"]')) return w.document; } catch (e) {}
    try { for (var i = 0; i < w.frames.length; i++) { var r = suche(w.frames[i]); if (r) return r; } } catch (e) {}
    return null;
  }
  var doc = suche(window.top) || suche(window);
  if (!doc) { alert('Sipla füllen: Kein Sipla-Formular gefunden.\nBitte im Workflow zuerst „Neuer Abschnitt 1“ (V10) öffnen.'); return; }
  var norm = function (t) { return String(t || '').replace(/\*/g, '').replace(/\s+/g, '').toLowerCase(); };
  var sichtbar = function (el) { return !!(el && el.getClientRects().length); };
  var markiere = function (el) { if (!el) return; el.style.outline = '3px solid #2e7d32'; el.style.backgroundColor = '#e8f5e9'; };
  var feuer = function (el) { ['input', 'change', 'blur'].forEach(function (t) { el.dispatchEvent(new Event(t, {bubbles: true})); }); };
  var feld = function (n) { return doc.getElementById('V_' + n) || doc.querySelector('[name="F_' + n + '_Text"]'); };
  // Feld über die angezeigte Beschriftung (der Workflow setzt sie erst nach der Auswahl Freie Strecke / Bahnhof)
  var perText = function (texte) {
    var soll = texte.map(norm), z = doc.querySelectorAll('td, span, label, div');
    for (var i = 0; i < z.length; i++) {
      if (z[i].children.length > 2 || soll.indexOf(norm(z[i].textContent)) < 0 || !sichtbar(z[i])) continue;
      var tr = z[i].closest('tr'); if (!tr) continue;
      var el = Array.prototype.filter.call(tr.querySelectorAll('input[type=text], input:not([type]), textarea'), sichtbar)[0];
      if (el) return el;
    }
    return null;
  };
  // leer: was der Workflow selbst vorträgt, gilt als leer (SharePlan „CS-“)
  var text = function (el, wert, name, leer) {
    wert = String(wert || '').trim(); if (!wert) return;
    if (!el || !sichtbar(el)) { fehlt.push(name); return; }
    var alt = String(el.value || '').trim(); if (leer && leer.indexOf(alt) >= 0 && alt !== wert) alt = '';
    if (alt && alt !== wert) { gelassen.push(name); return; }
    if (alt !== wert) { el.value = wert; feuer(el); }
    markiere(el); gefuellt.push(name);
  };
  var auswahl = function (el, wert, name) {
    wert = String(wert || '').trim(); if (!wert) return;
    if (!el) { fehlt.push(name); return; }
    var o = Array.prototype.filter.call(el.options, function (x) { return norm(x.text) === norm(wert) || x.value === wert; })[0];
    if (!o) { fehlt.push(name); return; }
    if (el.value && el.value !== o.value) { gelassen.push(name); return; }
    if (el.value !== o.value) { el.value = o.value; feuer(el); }
    markiere(el); gefuellt.push(name);
  };
  // Beschriftung eines Knopfs: umschließendes <label>, <label for>, sonst der Text direkt danach
  var knopfText = function (r) {
    var l = r.closest('label') || (r.id && doc.querySelector('label[for="' + r.id + '"]'));
    if (l) return norm(l.textContent);
    for (var n = r.nextSibling, i = 0; n && i < 3; n = n.nextSibling, i++) { var t = norm(n.textContent); if (t) return t; }
    return '';
  };
  // immer: der Workflow wählt hier selbst schon etwas vor (1.9 „nicht zutreffend“), das darf überschrieben werden
  var rund = function (n, wahl, name, immer) {
    var alle = doc.querySelectorAll('input[type=radio][name="F_' + n + '_Value"]');
    var r = Array.prototype.filter.call(alle, function (x) { return knopfText(x) === norm(wahl); })[0];
    if (!r) { fehlt.push(name); return; }
    var an = Array.prototype.filter.call(alle, function (x) { return x.checked; })[0];
    if (an && an !== r && !immer) { gelassen.push(name); return; }
    if (!r.checked) { if (r.disabled) { fehlt.push(name); return; } r.click(); }
    markiere(r.closest('label') || r); gefuellt.push(name);
  };
  var haken = function (c, name) {
    if (!c) { fehlt.push(name); return; }
    if (!c.checked) { if (c.disabled) { fehlt.push(name); return; } c.click(); }
    markiere(c.closest('label') || c); gefuellt.push(name);
  };
  // Tabelle: in die erste, schon vorhandene Zeile schreiben, Feld für Feld wie beim Tippen. Steht dort schon etwas, bleibt sie.
  var tabelle = function (n, werte, name) {
    werte = (werte || []).map(function (w) { return String(w == null ? '' : w).trim(); });
    if (!werte.some(Boolean)) return false;
    var vc = doc.getElementById('VC_' + n) || (doc.getElementById('Grid_' + n) && doc.getElementById('Grid_' + n).parentNode);
    if (!vc) { fehlt.push(name); return false; }
    var el = Array.prototype.filter.call(vc.querySelectorAll('input, textarea'), function (x) {
      return x.id !== 'V_' + n && !/^(hidden|button|checkbox|radio|image|submit)$/i.test(x.type) && sichtbar(x) && !x.disabled && !x.readOnly;
    }).slice(0, werte.length);
    if (el.length < werte.length) { fehlt.push(name); return false; }
    if (el.some(function (x, i) { var a = String(x.value || '').trim(); return a && a !== werte[i]; })) { gelassen.push(name); return false; }
    el.forEach(function (x, i) {
      if (!werte[i]) return;
      if (String(x.value || '').trim() !== werte[i]) {
        x.value = werte[i];   // ohne „focus“: das öffnete im Workflow den Kalender
        ['input', 'keyup', 'change', 'blur'].forEach(function (t) { x.dispatchEvent(new Event(t, {bubbles: true})); });
      }
      markiere(x);
    });
    gefuellt.push(name); return true;
  };
  // ---- Auswahl über „T“ (Textbaustein): T anklicken, passenden Eintrag wählen, „Übernehmen“ ----
  var allDocs = function () {
    var l = [];
    var lauf = function (w) { try { l.push(w.document); } catch (e) { return; } try { for (var i = 0; i < w.frames.length; i++) lauf(w.frames[i]); } catch (e) {} };
    lauf(window.top); if (l.indexOf(doc) < 0) l.push(doc); return l;
  };
  var warte = function (fn, ms) {
    return new Promise(function (ok) { var t0 = Date.now(); (function n() { var r = fn(); if (r || Date.now() - t0 > ms) ok(r); else setTimeout(n, 200); })(); });
  };
  var eintragText = function (r) {
    var l = r.closest('label'); if (l) return l.textContent;
    var t = ''; for (var n = r.nextSibling; n; n = n.nextSibling) {
      if (n.nodeType === 1 && (n.tagName === 'BR' || n.tagName === 'INPUT' || (n.querySelector && n.querySelector('input[type=radio]')))) break;
      t += n.textContent;
    }
    return t.trim() ? t : (r.parentNode.querySelectorAll('input[type=radio]').length === 1 ? r.parentNode.textContent : '');
  };
  var knopfMitText = function (docs, text) {
    for (var i = 0; i < docs.length; i++) {
      var k = Array.prototype.filter.call(docs[i].querySelectorAll('button, input[type=button], input[type=submit], a, span, div, td'), function (x) {
        return sichtbar(x) && norm(x.value || x.textContent) === norm(text) && (/^(BUTTON|INPUT)$/.test(x.tagName) || !x.querySelector('*') || !x.querySelector('div, td, table, span span'));
      }).sort(function (a, b) { return (/^(BUTTON|INPUT|A)$/.test(b.tagName) ? 1 : 0) - (/^(BUTTON|INPUT|A)$/.test(a.tagName) ? 1 : 0); })[0];
      if (k) return k;
    }
    return null;
  };
  // passender Eintrag: enthält das Kürzel in Klammern (z. B. V.I-FW-O-B-CS) bzw. das Kürzel nach dem Komma (V.IW-O-M-CS); sonst die meisten Wörter
  var passend = function (radios, ziel) {
    var z = String(ziel);
    var code = (z.match(/V\.[A-Z0-9][A-Z0-9.\-]*/i) || [])[0];
    var woerter = z.split(/[\s,()*•]+/).filter(function (w) { return w.length >= 3; });
    var bewertet = radios.map(function (r) {
      var t = eintragText(r), tn = norm(t), p = 0;
      if (code && tn.indexOf(norm(code)) < 0) return {r: r, p: -1};
      woerter.forEach(function (w) { if (tn.indexOf(norm(w)) >= 0) p++; });
      return {r: r, p: p, t: t};
    }).filter(function (x) { return x.p > 0; }).sort(function (a, b) { return b.p - a.p; });
    if (!bewertet.length) return null;
    if (bewertet[1] && bewertet[1].p === bewertet[0].p) return null;   // nicht eindeutig: lieber nichts wählen
    if (!code && bewertet[0].p < Math.ceil(woerter.length * 0.6)) return null;
    return bewertet[0].r;
  };
  var tWahl = function (n, ziel, name) {
    ziel = String(ziel || '').trim();
    var el = feld(n);
    if (!ziel) return Promise.resolve(false);
    if (!el) { fehlt.push(name); return Promise.resolve(false); }
    if (String(el.value || '').trim()) { gelassen.push(name); return Promise.resolve(false); }
    var tr = el.closest('tr');
    var t = tr && Array.prototype.filter.call(tr.querySelectorAll('button, input[type=button], a, img, span'), function (x) { return sichtbar(x) && norm(x.value || x.textContent || x.title || x.alt) === 't'; })[0];
    if (!t) { fehlt.push(name); return Promise.resolve(false); }
    var vorher = [];
    allDocs().forEach(function (dd) { Array.prototype.forEach.call(dd.querySelectorAll('input[type=radio]'), function (r) { vorher.push(r); }); });
    t.click();
    var liste = function () {
      var l = []; allDocs().forEach(function (dd) { Array.prototype.forEach.call(dd.querySelectorAll('input[type=radio]'), function (r) { if (vorher.indexOf(r) < 0 && sichtbar(r) && !/^F_\d+_/.test(r.name || '')) l.push(r); }); });
      return l.length ? l : null;
    };
    return warte(liste, 8000).then(function (l) {
      var docs = allDocs();
      var r = l && passend(l, ziel);
      if (!r) { var ab = knopfMitText(docs, 'Abbrechen'); if (ab) ab.click(); fehlt.push(name + ' (Eintrag in der Liste nicht eindeutig gefunden)'); return false; }
      r.click();
      var ueb = knopfMitText(docs, 'Übernehmen');
      if (!ueb) { fehlt.push(name + ' (Knopf „Übernehmen“ nicht gefunden)'); return false; }
      ueb.click();
      return warte(function () { return String(el.value || '').trim(); }, 5000).then(function (v) {
        if (!v) { fehlt.push(name); return false; }
        markiere(el); gefuellt.push(name); return true;
      });
    });
  };
  var hakenNr = function (n, name) { haken(doc.querySelector('input[type=checkbox][name="F_' + n + '_Value"][value="1"]'), name); };
  var hakenText = function (t, name) {
    var c = Array.prototype.filter.call(doc.querySelectorAll('input[type=checkbox]'), function (x) { return knopfText(x) === norm(t); })[0];
    haken(c, name);
  };
  var los = function (roh) {
    var i = String(roh || '').indexOf(KENNUNG), d;
    if (i < 0) { alert('Sipla füllen: In der Zwischenablage sind keine Sipla-Daten.\nIn PRÜFPLAN AKTIV beim Bauwerk auf der Sipla-Seite „Für Workflow kopieren“ tippen, dann noch mal.'); return; }
    try { d = JSON.parse(String(roh).slice(i + KENNUNG.length)); } catch (e) { alert('Sipla füllen: Die Daten sind unvollständig. Bitte in der App noch mal „Für Workflow kopieren“.'); return; }
    // Erst Auswahl und Knöpfe (danach zeigt der Workflow die passenden Felder), dann die Texte
    auswahl(feld(36), d.netz, 'Zuständiges AIM Netz');
    rund(194, 'Instandhaltungsmaßnahme der DB InfraGO AG', 'Maßnahmencluster');
    auswahl(feld(3), d.lage, 'Auswahl Freie Strecke / Bahnhof');
    rund(111, 'Feste Arbeitsstelle', 'Art der Arbeitsstelle');
    hakenText('Arbeitsgleis gesperrt', 'Räumzeit: Arbeitsgleis gesperrt');
    hakenNr(151, 'mit Warnanlage: nicht zutreffend');
    hakenNr(154, 'Maximale Entfaltungslänge: nicht zutreffend');
    hakenNr(152, 'Anzahl weiterer Seitenläufer: nicht zutreffend');
    if (d.absperr === 'ja' || d.absperr === 'nein') rund(18, d.absperr === 'ja' ? 'Ja' : 'Nein', '1.8 Absperrposten');
    if (d.beteiligt === 'ja' || d.beteiligt === 'nein') rund(121, d.beteiligt === 'ja' ? 'zutreffend' : 'nicht zutreffend', '1.9 Weitere beteiligte Unternehmen', true);
    rund(170, 'nicht zutreffend', '1.10 Mindestdauer von Sperrpausen');
    rund(171, 'Nein', '1.11 ATWS-Ketten');
    setTimeout(function () {
      text(feld(195), d.shareplan, 'SharePlan ID', ['CS-']);
      // „Arbeitsgleis gesperrt“ löscht im Workflow die Vorwahl „nein“ beim Nachbargleis: wieder „nein“ (wie in der App)
      rund(116, 'nein', 'Arbeiten im Nachbargleis');
      text(feld(101), d.mail, 'E-Mail Adresse');
      text(feld(37), d.projekt, 'Projektname');
      text(feld(2), d.beschreibung, 'Beschreibung');
      if (d.lage === 'Bahnhof') text(perText(['Betriebsstelle']), d.ort, 'Betriebsstelle');
      else if (d.lage) text(perText(['VzG-Strecken Nr.']), d.ort, 'VzG-Strecken Nr.');
      text(perText(['Gleis (v./n. Bf.) / Weiche / Signal', 'Gleis(e)/Weiche(n)/Signal(e) Nr.']), d.gleis, 'Gleis / Weiche / Signal');
      text(perText(['von km']), d.vonKm, 'von km');
      text(perText(['bis km']), d.bisKm, 'bis km');
      text(feld(6), d.beschaeftigte, 'Gleichzeitig anwesende Beschäftigte');
      text(feld(16), d.weg, '1.6 Wege');
      text(feld(17), d.weitere, '1.7 Weitere Angaben');
      if (d.absperr === 'ja') text(feld(120), d.absperrText, '1.8 Begründung');
      var selbst = [];
      if (!tabelle(198, [d.sap], 'SAP-Auftragsnummer')) selbst.push('SAP-Auftragsnummer');
      if (!tabelle(14, d.dauer, '1.4 Dauer der Arbeiten')) selbst.push('1.4 Dauer der Arbeiten');
      if (!tabelle(115, d.breite, '1.5.1 Arbeitsbreite (Spalten A bis E)')) selbst.push('1.5.1 Arbeitsbreite (Spalten A bis E)');
      if (!tabelle(158, d.maschinen, 'ohne Warnanlage: Anzahl, Maschine, Störschallpegel')) selbst.push('ohne Warnanlage: Anzahl, Maschine, Störschallpegel');
      // 1.9 (03.12.2026): alle Firmen in die erste Zeile, eine Firma je Zeile im Feld (so wie in der App)
      if (d.beteiligt === 'ja') {
        if (!tabelle(122, [d.firmen], '1.9 beteiligte Firmen')) selbst.push('1.9 beteiligte Firmen');
        else {
          // Häkchen „Im Abschnitt 1 berücksichtigt“ in derselben Zeile setzen (03.12.2026: die Firmen stehen in Abschnitt 1 mit drin)
          // Im Workflow ist das ein Schalter „Nein/Ja“: das Kästchen dahinter ist versteckt, angeklickt wird der sichtbare Schalter
          var vc = doc.getElementById('VC_122');
          var cb = vc && Array.prototype.filter.call(vc.querySelectorAll('input[type=checkbox]'), function (x) { return !/^F_\d+_/.test(x.name || ''); })[0];
          if (cb && !cb.checked) {
            var ziel = sichtbar(cb) ? cb : [cb.closest('label'), cb.id && doc.querySelector('label[for="' + cb.id + '"]'), cb.nextElementSibling, cb.parentNode].filter(function (x) { return x && sichtbar(x); })[0];
            if (ziel) ziel.click();
            if (!cb.checked) { cb.checked = true; ['click', 'input', 'change'].forEach(function (t) { cb.dispatchEvent(new Event(t, {bubbles: true})); }); }
          }
          if (cb && cb.checked) { markiere(sichtbar(cb) ? cb : (cb.parentNode || cb)); gefuellt.push('1.9 „Im Abschnitt 1 berücksichtigt“: Ja'); }
          else selbst.push('1.9: Schalter „Im Abschnitt 1 berücksichtigt“ auf Ja');
        }
      }
      // Zuständige Sicherungsüberwachung bleibt leer (03.12.2026): die kommt aus Abschnitt 2 (BzS), kein Pflichtfeld
      tWahl(15, d.unternehmen, 'Vorgeschlagenes Sicherungsunternehmen').then(function (a) {
      if (!a) selbst.push('Vorgeschlagenes Sicherungsunternehmen über „T“');
      selbst.push('Lageplan unter der Büroklammer');
      alert('Sipla füllen' + (d.bauwerk ? ': ' + d.bauwerk : '') + '\n\n' + gefuellt.length + ' Felder ausgefüllt (grün umrandet).'
        + (gelassen.length ? '\n\nNicht geändert, da stand schon etwas anderes drin:\n- ' + gelassen.join('\n- ') : '')
        + (fehlt.length ? '\n\nNicht gefunden:\n- ' + fehlt.join('\n- ') : '')
        + '\n\nBitte selbst eintragen:\n- ' + selbst.join('\n- ')
        + '\n\nAbgesendet wurde nichts. Bitte alles prüfen.');
      });
    }, 500);
  };
  // Immer über das Einfüge-Kästchen (03.12.2026): das direkte Lesen der Zwischenablage klappte im Workflow nicht zuverlässig
  var t = prompt('Sipla füllen: Daten aus PRÜFPLAN AKTIV hier einfügen (Strg+V, am Tablet lange tippen und Einfügen), dann OK:', '');
  if (t) los(t);
})();
