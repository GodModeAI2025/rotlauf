# Projektauftrag für Rotlauf

## Spielidee und Umsetzung

4. A red car, no brakes

Build me a 3D browser game with a red sports car that has no brakes.
What I do: I only steer and pull the handbrake to slide. The car never stops.
The view: low behind the car, so the road rushes past.
The moment: the car leaves the road, goes through a beach market, and umbrellas, tables and fruit fly over my head.
The world: a sunny beach town with pastel houses, palm trees, parked cars and little shops. Midday sun, blue sky, white clouds.
What breaks: fences, boxes, tables, umbrellas, street lamps, water taps that shoot up. Give every thing its own weight. The car gets dents but it goes on.
The goal: drive as far as I can. Points for everything that breaks, double points while I slide. People always jump away in time and nobody gets hurt.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Der höhere Punktestand aus Treffern und Driftboni gewinnt.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

[Jolt Physics für WebAssembly](https://github.com/jrouwe/JoltPhysics.js) übernimmt in `src/bruch.js` die Trümmer. Kugeln und Quader haben Masse, Drehimpuls, Reibung und Kontakte untereinander sowie mit dem Boden. Der feste Fahr- und Wertungstakt bleibt getrennt. Das binäre Modul steckt in der Datei und erhält als einziges Spielmodul die zusätzliche Freigabe für WebAssembly. In zwei Vergleichsfahrten mit je 23 bewegten Teilen blieb die Rate beim Treffer auf dem Testgerät bei 60 Bildern pro Sekunde. Die Datei wuchs von 0,67 auf 4,32 MB.

- Der Wagen schwebte optisch auf dem hellen Sand. Ein breiterer Kontaktschatten und seitlicheres Licht setzen ihn auf den Boden.
- Am Horizont fehlte Tiefe. Wolken und gestaffelte Küstensilhouetten trennen Wasser und Himmel.
- Die Geschäfte hatten leere Scheiben. Auslagen und Reflexe sind jetzt hinter dem Glas sichtbar.
- Fahrbahn und Sand waren zu ähnlich hell. Der Asphalt ist dunkler und die Brandung heller.
- Der Blick war zu hoch und der Hinweis verdeckte den ersten Treffer. Die Kamera liegt tiefer, die Hilfe verschwindet früher.

**Sichtung 1**

- Die Obstsorten waren nur an der Farbe zu erkennen. Kleine Stellen, Streifen und unterschiedliche Schalen geben ihnen Kontur.
- Die Tischplatten wirkten glatt. Eine Holzstruktur folgt jetzt den Brettern.
- Die Schirmbahnen verschwanden im Tageslicht. Sattere Farben und ein eingefasster Rand zeigen ihre Drehung.

**Sichtung 2**

- Die Küste hatte eine sichtbare gerade Kante. Der Sand läuft flach ins Meer.
- Am Ende war nur ein kleines rotes Dreieck zu sehen. Der Wagen taucht weniger tief ein und verdrängt das Wasser breiter.
- Die Palmenstämme sahen wie regelmäßig gestapelte Scheiben aus. Ihre Ringe schwanken in Dicke und Höhe.

**Sichtung 3**

- Nach dem Rutschen blieben keine Spuren. Die Hinterräder zeichnen jetzt kurze Streifen.
- Die Stände sahen alle gleich aus. Farbige Wimpel hängen an den Tischkanten.
- Die Dellen waren kaum zu erkennen. Getroffene Bleche verformen sich deutlicher.

## Erneute Abnahme

Der gemessene Durchgang endet nach 196 Metern mit 809 Punkten. Der erste Stand bringt 178 Punkte ohne Drift und 356 im Drift. Ein zusätzlicher Test fährt ohne Unterbrechung über 500 Meter. Der Wagen ist vom Asphalt in den Markt gerutscht. Schirm und Obst fliegen über die Motorhaube und der erste Drift bringt 356 Punkte. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Fahrbahn wiederholt sich nach 432 Metern. Die Schäden sind optisch. Palmen dienen als Kulisse, Autos prallen ab. Jolt prüft Trümmer untereinander und gegen den Boden. Es gibt keine Rückwirkung auf die Lenkung.

## Auftrag für die Überarbeitung nach Passregen

Übertrage die Erkenntnisse zur vorausschauenden Kamera, lesbaren Fahrhinweisen und ruckelfreien Bedienung auf Rotlauf. Die Fahrregeln, Strecken, Tasten, Geschwindigkeiten, Bestleistungen und das Online-Duell bleiben erhalten. Die Hilfe darf keine Eingabe übernehmen.

Am Strand entscheidet die seitliche Geschwindigkeit, wie viel Zeit zum Gegenlenken bleibt. Den Abstand bis zur Wasserkante quer zur Straße angeben. Die Reifenspuren sollen die Richtung auch bei einer weit ausbrechenden Hinterachse zeigen.

Pflege die [Technikentscheidung](docs/ARCHITEKTUR.md) und den [neuen Bildvergleich](docs/RENNTEST.md). Halte denselben Moment vor und nach den Änderungen fest. Prüfe mit mindestens zwei getrennten Browserprofilen und teste mehrere Bildschirmgrößen sowie reduzierte Bewegung. Die Messung der Bildrate braucht eine echte Uhr.

## Grafik und Steuerung · 26. Dezember 2026

Steuere den roten Wagen über den Markt am Strand. Verbinde die Treffer zu einer Serie und nutze die Handbremse in engen Kurven. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

← → – Lenken · Leertaste halten – Beim Lenken driften · Maus ziehen – Lenken, schräg nach unten driften

Links lenken. Zum Driften dabei rechts „Handbremse“ halten.

### Was sich im Spiel gezeigt hat

Der Wagen gibt selbst Gas. Die kurze Anleitung beginnt deshalb mit dem Lenken und nennt die zusätzliche Handbremse für den Drift.

Lichtkanten an den Scheiben und die körnige Straße trennen Wagen, Pflaster und hellen Sand. Die Ferne bleibt länger sichtbar.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Vor dem Markt einlenken und die Handbremse kurz halten. Nach dem Lösen weiterlenken und beim nächsten Treffer auf die Punkteserie achten.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 7 von 12, Spielschritt 233 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Rotlauf vor der Änderung](bilder/steuerung-vorher.jpg) | ![Rotlauf nach der Änderung](bilder/steuerung-nachher.jpg) |
