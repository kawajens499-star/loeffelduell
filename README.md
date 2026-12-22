# Löffelduell
Kochduell im Browser: Thema, Markt, Kochen, Anrichten in 3D, Blindverkostung.

- Start: beliebiger statischer Server, `index.html`
- `js/daten.js` Inhalte, `js/regeln.js` Bewertung (auch in Node), `js/szene.js` 3D und Shader, `js/kueche.js` Handgriffe, `js/anrichten.js`, `js/verkostung.js`, `js/netz.js` Live und Datenbank, `js/main.js` Ablauf
- Balance prüfen: `node tools/balance.js`

Quellen: Poly Haven (Licht, Holz, CC0), FSD50K/Freesound (nur CC0-Aufnahmen), FluidR3 (Musikinstrumente, MIT), Fluent Emoji (Zutatenbilder, MIT), three.js (MIT), Big Shoulders und Figtree (OFL).

## iPhone
Die Seite läuft über GitHub Pages als Web-App: in Safari öffnen, Teilen, „Zum Home-Bildschirm“. Danach startet sie im Vollbild und auch ohne Netz.
Nach Änderungen `python3 tools/sw.py` ausführen, damit installierte Apps die neue Fassung laden.

## Android
- Fertiges Paket: `android/aus/`
- Neu bauen: `ANDROID_JAR=/pfad/android.jar android/bauen.sh` (benötigte Ubuntu-Pakete stehen im Skript)
- Für ein Update `versionCode` und `versionName` in `android/AndroidManifest.xml` erhöhen
- Der Signierschlüssel liegt bewusst nicht im Repository, weil es öffentlich ist. Ohne ihn lassen sich keine Updates über die installierte App spielen, also gut aufheben.

Live-Duell und gemeinsame Tagesrangliste gibt es nur in der Fassung auf claude.ai.
