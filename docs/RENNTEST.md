# Sichtprüfung und Fahrvergleich

Für jede Serie wurde derselbe Ablauf mit zwölf Bildern wiederholt. Die erste Fahrt zeigt den Stand vor der Überarbeitung. Die letzte zeigt, was sich bei gleichen Eingaben geändert hat.

## 1 · Ausgangslage

1. Die dunkle Heckscheibe verschluckt die Dachkante.
2. Häuser und Wolken verschmelzen am Ende der Straße.
3. Der Übergang zwischen Spur und Sand ist im Staub schwer zu erkennen.
4. Das gelbe Punktefeedback verliert sich über hellem Sand.
5. Die Kamera folgt der Karosserie. Beim Drift bleibt wenig Sicht auf die Ausfahrt.
## 2 · Sichtung und nächste Änderungen

1. Beim Driften wird die Heckansicht klarer, der seitliche Abstand zum Meer fehlt.
2. Der kleine Faktor zeigt den Beginn der doppelten Wertung nur am Rand.
3. Die ausführliche Steuerhilfe liegt auf dem Fluchtpunkt.
## 3 · Sichtung und nächste Änderungen

1. Die schrägen Anzeigeflächen überlappen sich in der Messung geringfügig.
2. Die Handbremse sollte gedrückt bleiben, wenn Tastatur und zweite Eingabe gleichzeitig auf die Bremse wirken.
3. Der Wasserhinweis braucht auch nach dem letzten Drift noch genügend Vorlauf.
## 4 · Sichtung und nächste Änderungen

1. Die Warnung vor Wasser reagiert auf die Querfahrt, nennt aber keine Richtung in Worten.
2. Bei aktivierter Bewegungsreduktion kippt der Horizont noch im Drift.
3. Die doppelte Wertung und die letzte Wasserwarnung sollen in derselben Fahrt geprüft werden.

## 5 · Schlusskontrolle

Der Strand wird 15 Meter vor dem Meer erkannt. Bei 80 Metern steht der Faktor auf zwei. Die Warnung erscheint mit acht Metern Abstand. Das Ergebnis bleibt bei 809 Punkten nach 196 Metern.

Die Schlussfahrt stimmt an allen zwölf Punkten bei Spielschritt, Spielphase, markiertem Moment und den bisherigen Messwerten mit der Ausgangsfahrt überein. Die zusätzliche Anzeige wird separat geprüft.

| Ausgangsfahrt | Überarbeitete Fassung |
| --- | --- |
| ![Vorher](../bilder/fahrt-alt.jpg) | ![Jetzt](../bilder/fahrt-neu.jpg) |

80 m am Marktstand mit 356 Driftpunkten, Bild 6, Schritt 219, jeweils 1152 × 648 Pixel. Der Test gibt den Browser-Takt vor und steuert die regulären Tasten. Wiederholen mit `node test.cjs bilder-test Serie-5` in einer vorbereiteten Entwicklungsumgebung. Die [Anleitung](../README.md) beschreibt den Bau.

In Chrome 159.0.8154.113 auf dem Mac mit M5 Max ergaben neun Sekunden Fahrt bei 1440 × 810 mit normalem Takt 60 Bilder pro Sekunde. 95 Prozent der Abstände lagen bei höchstens 16,7 ms. In der Stichprobe gab es keinen Abstand über 25 ms. Der gleiche Rechner erreichte bereits in der Ausgangsfahrt 60 Bilder pro Sekunde.

Ein eigener Test mit reduzierter Bewegung zählte in der ruhenden Startansicht und während einer Pause jeweils null weitere WebGL-Zeichenaufrufe über drei Browserbilder. Nach dem Wechsel von Quer- auf Hochformat und beim Fortsetzen wurde wieder gezeichnet.

Die Layoutprüfung lief auf 15 emulierten Bildschirmgrößen zwischen 320 × 568 und 1920 × 1080. Start und Fahrt blieben in diesen Stichproben ohne gemessene Überschneidungen der geprüften Anzeigen und Tasten. Chrome, Firefox und WebKit öffneten die Datei und die HTTP-Fassung. Im Online-Duell wurden Beitritt, Pause, Trennung, Wiederaufnahme, Ergebnis, Revanche und Verlassen mit zwei Chrome-Prozessen erprobt.

Die angezeigte Distanz ist der seitliche Abstand zur Wasserkante. Die Kamera kann bei einem Treffer kurz hinter einem der weggeschleuderten Gegenstände liegen. Eine Prüfung auf zwei physischen Geräten in unabhängigen Netzen steht aus.
