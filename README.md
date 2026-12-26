# Rotlauf

[**Spielen**](https://godmodeai2025.github.io/rotlauf/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Der rote Wagen beschleunigt von allein. Du lenkst zwischen den Läden und dem Strand, sammelst Punkte für zerbrochene Gegenstände und versuchst möglichst weit zu kommen. Beim Driften zählen die Treffer doppelt. Die Fahrt endet im Wasser.

## Start und Steuerung

„Gas geben“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- Links und rechts oder A und D lenken. Leertaste oder Unten beim Einlenken halten, um die Hinterräder rutschen zu lassen.
- Mit gedrückter Maus lenken. Für einen Drift schräg nach unten ziehen. Auf dem Handy links steuern und rechts die Handbremse halten.
- Der erste Markt steht rechts im Sand. Ein abgerissener Wasserhahn spritzt nach oben. Fußgänger springen aus der Bahn.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Der höhere Punktestand aus Treffern und Driftboni gewinnt.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Bestleistung und Ton bleiben lokal im Browser.

## Fahrhinweise und Kameraführung

Im Drift zeigt die Kamera mehr von der Ausfahrt. Die Anzeige nennt den Untergrund und die doppelte Wertung. Bei einer schnellen Bewegung zum Meer kommt die Warnung früher.

Bei reduzierter Bewegung in den Systemeinstellungen bleibt der Horizont waagerecht. Die Einstellung wird beim Laden gelesen. [Fahrvergleich und Prüfung](docs/RENNTEST.md)

| Vorher | Jetzt |
| --- | --- |
| ![Rotlauf, frühere Fahrt](bilder/fahrt-alt.jpg) | ![Rotlauf, optimierte Fahrt](bilder/fahrt-neu.jpg) |

80 m am Marktstand mit 356 Driftpunkten, jeweils bei Spielschritt 219.

## Erster Bildvergleich

Der Wagen ist vom Asphalt in den Markt gerutscht. Schirm und Obst fliegen über die Motorhaube und der erste Drift bringt 356 Punkte. Beide Aufnahmen zeigen denselben Spielschritt 219 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Der Wagen schwebte optisch auf dem hellen Sand. Ein breiterer Kontaktschatten und seitlicheres Licht setzen ihn auf den Boden.
2. Am Horizont fehlte Tiefe. Wolken und gestaffelte Küstensilhouetten trennen Wasser und Himmel.
3. Die Geschäfte hatten leere Scheiben. Auslagen und Reflexe sind jetzt hinter dem Glas sichtbar.
4. Fahrbahn und Sand waren zu ähnlich hell. Der Asphalt ist dunkler und die Brandung heller.
5. Der Blick war zu hoch und der Hinweis verdeckte den ersten Treffer. Die Kamera liegt tiefer, die Hilfe verschwindet früher.

### Drei weitere Durchgänge

**Runde 1**

- Die Obstsorten waren nur an der Farbe zu erkennen. Kleine Stellen, Streifen und unterschiedliche Schalen geben ihnen Kontur.
- Die Tischplatten wirkten glatt. Eine Holzstruktur folgt jetzt den Brettern.
- Die Schirmbahnen verschwanden im Tageslicht. Sattere Farben und ein eingefasster Rand zeigen ihre Drehung.

**Runde 2**

- Die Küste hatte eine sichtbare gerade Kante. Der Sand läuft flach ins Meer.
- Am Ende war nur ein kleines rotes Dreieck zu sehen. Der Wagen taucht weniger tief ein und verdrängt das Wasser breiter.
- Die Palmenstämme sahen wie regelmäßig gestapelte Scheiben aus. Ihre Ringe schwanken in Dicke und Höhe.

**Runde 3**

- Nach dem Rutschen blieben keine Spuren. Die Hinterräder zeichnen jetzt kurze Streifen.
- Die Stände sahen alle gleich aus. Farbige Wimpel hängen an den Tischkanten.
- Die Dellen waren kaum zu erkennen. Getroffene Bleche verformen sich deutlicher.

## Prüfung und Grenzen

Der gemessene Durchgang endet nach 196 Metern mit 809 Punkten. Der erste Stand bringt 178 Punkte ohne Drift und 356 im Drift. Ein zusätzlicher Test fährt ohne Unterbrechung über 500 Meter. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs rotlauf-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Die Küste besteht aus wiederverwendeten Abschnitten. Teile bekommen je nach Gewicht unterschiedliche Flugbahnen und springen unterschiedlich stark zurück.

Die Fahrbahn wiederholt sich nach 432 Metern. Die Schäden sind optisch. Palmen dienen als Kulisse, Autos prallen ab. Jolt prüft Trümmer untereinander und gegen den Boden. Es gibt keine Rückwirkung auf die Lenkung.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
