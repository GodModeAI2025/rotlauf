# Rotlauf

[**Spielen**](https://godmodeai2025.github.io/rotlauf/)

Der rote Wagen beschleunigt von allein. Du lenkst zwischen den Läden und dem Strand, sammelst Punkte für zerbrochene Gegenstände und versuchst möglichst weit zu kommen. Beim Driften zählen die Treffer doppelt. Die Fahrt endet im Wasser.

## Start und Steuerung

„Gas geben“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Beim Öffnen lädt der Browser Three.js 0.180.0 von jsDelivr. Modelle, Texturen und Ton entstehen im Browser.

- Links und rechts oder A und D lenken. Leertaste oder Unten beim Einlenken halten, um die Hinterräder rutschen zu lassen.
- Mit gedrückter Maus lenken. Für einen Drift schräg nach unten ziehen. Auf dem Handy links steuern und rechts die Handbremse halten.
- Der erste Markt steht rechts im Sand. Ein abgerissener Wasserhahn spritzt nach oben. Fußgänger springen aus der Bahn.
- Mit P oder Escape pausieren oder weiterspielen. Der Lautsprecher schaltet den Ton um.

Bestleistung und Ton bleiben lokal im Browser.

## Bildvergleich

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
npm install --no-save --package-lock=false playwright
node test.cjs /tmp/rotlauf-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Die Küste besteht aus wiederverwendeten Abschnitten. Teile bekommen je nach Gewicht unterschiedliche Flugbahnen und springen unterschiedlich stark zurück.

Die Fahrbahn wiederholt sich nach 432 Metern. Die Schäden sind optisch. Palmen dienen als Kulisse, Autos prallen ab und die Flugbahnen einzelner Trümmer werden nur gegen den Boden geprüft.
