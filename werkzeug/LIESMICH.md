# PRÜFPLAN AKTIV: Hochladen nur verschlüsselt

Seit dem 06.12.2026 liegt das Programm in diesem Fach **nur verschlüsselt**.
`index.html` und `sipla-fuellen.js` sind hier Lade-Dateien mit verschlüsseltem Inhalt.
Öffnen kann sie nur, wer das Passwort kennt (auf den Geräten hat der Abgleich es schon gemerkt).

## Regeln

1. **Niemals** eine lesbare `index.html` oder `sipla-fuellen.js` hochladen, auch nicht kurz.
   Was einmal im Fach war, bleibt in der Versionsgeschichte lesbar.
2. Für das Verschlüsseln braucht es **kein Passwort**. Nie nach dem Passwort fragen.
3. `schluessel.json` nicht ändern. Sie enthält den öffentlichen Schlüssel; der private Teil ist mit dem Passwort verschlossen.
4. Die lesbaren Fassungen bleiben im Bau-Ordner (ZIP) und im Ordner `LESBAR/`, der nie mit hochgeladen wird (`.gitignore`).

## So geht ein Update (Node 18 oder neuer)

```bash
# 1. Lesbare Fassung bauen, wie bisher, aber in den Ordner LESBAR/
python3 build.py --oeffentlich LESBAR/index.html
cp <Bau>/sipla-fuellen.js LESBAR/sipla-fuellen.js     # nur wenn geändert

# 2. Verschlüsseln (schreibt index.html und sipla-fuellen.js ins Fach)
node werkzeug/verschluesseln.mjs schluessel.json LESBAR/index.html LESBAR/sipla-fuellen.js .

# 3. Vor dem Hochladen prüfen: muss "pa-paket" enthalten und darf keine SAP-Nummer enthalten
grep -q 'id="pa-paket"' index.html && ! grep -qE '[0-9]{6,}BR[0-9]+' index.html && echo "ok, verschlüsselt"

# 4. Nur index.html und sipla-fuellen.js hochladen
git add index.html sipla-fuellen.js && git commit -m "PRÜFPLAN AKTIV Vxx" && git push
```

Ist nur `index.html` neu, geht auch ohne die Sipla-Datei:
`node werkzeug/verschluesseln.mjs schluessel.json LESBAR/index.html .`

## Verfahren

ECDH P-256 + HKDF-SHA256 → AES-256-GCM, je Datei ein neuer Wegwerf-Schlüssel.
Der private Schlüssel steht in `schluessel.json`, verschlossen mit AES-256-GCM aus PBKDF2-SHA256
(600.000 Runden, dasselbe Salz und derselbe Schlüsselspeicher wie der Abgleich).
Dadurch öffnet die App auf Geräten mit eingerichtetem Abgleich ohne erneute Passworteingabe.
