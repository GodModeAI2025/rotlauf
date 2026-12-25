# Architektur von Rotlauf

Stand der Umsetzung vom 25. Dezember 2026

## Eine Datei für den Browser

Die Quelle in `src/spiel.js` und die zugehörigen Module werden durch esbuild zusammengefasst. `baue.cjs` setzt sie in `src/rahmen.txt` ein. Die erzeugte `index.html` steht mit im Projekt. `npm run check` vergleicht den Bau bytegenau mit dieser Datei. Abhängigkeiten und transitive Fassungen sind im Lockfile festgehalten.

Das Archiv unter `vendor/three` enthält die beiden JavaScript-Module und den Lizenztext aus [Three.js 0.180.0 auf jsDelivr](https://cdn.jsdelivr.net/npm/three@0.180.0/). Die Build-Prüfung vergleicht diese Dateien und das Verbindungsmodul mit ihren SHA-256-Prüfsummen. Eine Inhaltsrichtlinie lässt nur die eingebetteten Skripte mit den beim Bau berechneten Prüfsummen zu. Das Einzelspiel funktioniert ohne CDN oder Spielserver. Alle Bilder und Klänge der laufenden Anwendung entstehen in Programmcode.

## Entscheidung über die Spieltechnik

[Jolt Physics für WebAssembly](https://github.com/jrouwe/JoltPhysics.js) übernimmt in `src/bruch.js` die Trümmer. Kugeln und Quader haben Masse, Drehimpuls, Reibung und Kontakte untereinander sowie mit dem Boden. Der feste Fahr- und Wertungstakt bleibt getrennt. Das binäre Modul steckt in der Datei und erhält als einziges Spielmodul die zusätzliche Freigabe für WebAssembly. In zwei Vergleichsfahrten mit je 23 bewegten Teilen blieb die Rate beim Treffer auf dem Testgerät bei 60 Bildern pro Sekunde. Die Datei wuchs von 0,67 auf 4,32 MB.

Die Oberfläche nutzt HTML und die Dialoge des Browsers. [Three.js](https://github.com/mrdoob/three.js) verarbeitet die Szene und die Kamera. [Godot](https://github.com/godotengine/godot), [Terrain3D](https://github.com/TokisanGames/Terrain3D) und [Godot Voxel](https://github.com/Zylann/godot_voxel) würden für diese Einzeldatei eine weitere Werkzeugkette einführen. Das Gelände wird direkt aus den im Spiel benötigten Daten erzeugt. [Effekseer](https://github.com/effekseer/Effekseer) lohnt sich vor allem mit eigenen Effektdateien und einem Editor. Die hier benötigten kurzen Effekte entstehen mit den vorhandenen Geometrien und Materialien.

[Jolt](https://github.com/jrouwe/JoltPhysics) ist über den Browserport eingebunden. Ein begehbares Netz aus [Recast und Detour](https://github.com/recastnavigation/recastnavigation) wäre erst bei frei navigierenden Figuren auf einem komplexen Boden nützlich.

## Online auf zwei Geräten

Der höhere Punktestand aus Treffern und Driftboni gewinnt.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

`src/duo.js` verwaltet zwei Plätze, eine zufällige Einladung, Rundenwechsel, Pausen und die beiden Zusagen für eine Revanche. Der Schlüssel besteht aus 16 zufälligen Bytes. Er steht hinter dem Doppelkreuz im Link. Dieser Teil wird beim Seitenabruf nicht an den Webserver gesendet. Wer den Link bekommt, kann den freien Platz belegen. Links aus einer lokal geöffneten Datei zeigen auf die veröffentlichte Spielseite.

`src/wire.js` öffnet erst nach einer Aktion die Verbindung zur [PeerJS Cloud](https://peerjs.com/server/cloud). Sie vermittelt die Verbindungsdaten unter einer aus Spielkennung und Einladung abgeleiteten Kennung. Google STUN dient der Suche nach einem direkten Weg. Beide Dienste erfahren Verbindungsdaten. Bei [WebRTC](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity) kann die Gegenstelle die IP-Adresse sehen. Optional leitet ein selbst gewählter TURN-Dienst die geschützten Pakete weiter. Ein eigener Relay-Dienst ist nicht enthalten.

Das unveränderte `vendor/pq.min.js` schützt den Datenkanal zusätzlich mit ML-KEM-768, P-256 und AES-GCM. Es bindet die Einladung an die Sitzung und enthält die Lizenzhinweise der verwendeten Noble-Bibliotheken. Ein fehlgeschlagener Aufbau führt zu keiner ungeschützten Verbindung. Die Anwendung benötigt weder Tonaufnahme noch Kamera. Nach einer kurzen Unterbrechung können die beiden Tabs weiterspielen. Geht beim Neuladen der Spielstand verloren, muss die Runde neu beginnen.

## Fahrhilfe und Darstellung

Für die Warnung gilt der Abstand bis zur tatsächlichen Wassergrenze. Der Vorlauf folgt der Querfahrt und beträgt mindestens sieben Meter. Die Auswertung des Handbremsendrifts bleibt im Fahrschritt.

Die Anzeige liest den Stand nach dem simulierten Schritt und wirkt weder auf die Physik noch auf die Punktvergabe zurück. Je Zeigerkennung und Tastaturcode bleibt die gehaltene Aktion bis zum letzten Loslassen aktiv. Fokusverlust, Pause und Neustart leeren die Zuordnung. Mit `prefers-reduced-motion` entfällt die Drehung der Kamera um die Blickachse. Stehende Menüs werden beim Wechsel und nach einer Größenänderung neu gezeichnet.

[Prüfergebnisse und Bildpaar](RENNTEST.md)

## Grenzen der Prüfung

Die Küste besteht aus wiederverwendeten Abschnitten. Teile bekommen je nach Gewicht unterschiedliche Flugbahnen und springen unterschiedlich stark zurück. Die Fahrbahn wiederholt sich nach 432 Metern. Die Schäden sind optisch. Palmen dienen als Kulisse, Autos prallen ab. Jolt prüft Trümmer untereinander und gegen den Boden. Es gibt keine Rückwirkung auf die Lenkung. Die Bildfolge im [Spielbericht](../README.md) nutzt eine vorgegebene Uhr. Für Leistungswerte zählt der echte Browser-Takt. Das Online-Protokoll dient privaten Runden. Es gibt keine unabhängige Prüfung der Ergebnisse durch einen Turnierserver.
