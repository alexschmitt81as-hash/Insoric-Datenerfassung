# Insoric-Datenerfassung

Handy-App für mobile Leistungsmessungen an Fahrzeugen mit einem Insoric-Messgerät.

## Wozu die App da ist

Vor einer Messung braucht die Insoric-Software Werte, die man sonst einzeln zusammensuchen muss. Die App stellt sie bereit:

| Wert | Woher er kommt |
|---|---|
| Lufttemperatur | automatisch für den aktuellen Standort |
| Luftdruck | automatisch für den aktuellen Standort, auf die Höhe des Messorts umgerechnet |
| Raddurchmesser | automatisch aus der Reifengröße berechnet |

In der App muss man diese drei Werte nicht eintippen. Für den Raddurchmesser gibt man nur die Reifengröße ein, Temperatur und Luftdruck kommen über den Standort. Die fertigen Werte überträgt man dann in die Insoric-Software. Nach der Messung trägt man PS und Drehmoment in die App ein und hat damit ein Protokoll je Fahrzeug.

Die App ist **nicht mit dem Messgerät oder der Insoric-Software verbunden**. Die Werte werden dort also nicht von selbst eingetragen.

## Ablauf einer Messung

1. App öffnen. Temperatur und Luftdruck erscheinen oben.
2. „Neues Fahrzeug“ antippen, Fahrzeugdaten und Reifengröße eintragen.
3. Temperatur, Luftdruck und Raddurchmesser in die Insoric-Software übertragen.
4. Eingangsmessung fahren, PS und Drehmoment eintragen.
5. Nach der Optimierung die Ausgangsmessung fahren und ebenso eintragen. Die App zeigt den Zuwachs.

## Alle Funktionen

### Wetter am Messort

- Beim Öffnen fragt die App den Standort des Handys ab. Dafür muss die Standortfreigabe erlaubt sein.
- Temperatur und Luftdruck stammen von Wetterstationen des Deutschen Wetterdienstes in der Umgebung. Stationsname und Uhrzeit werden angezeigt.
- Der Wetterdienst meldet den Luftdruck auf Meereshöhe bezogen. Die App ermittelt die Geländehöhe des Standorts und rechnet den Druck auf den Messort um. Beide Werte sind sichtbar.
- Bei geöffneter App werden die Werte alle 10 Minuten neu geladen. „Wetter laden“ bestimmt Standort und Wetter sofort neu.
- Unter „Messort und Höhe ändern“ lässt sich die Höhe von Hand anpassen.
- Temperatur und Luftdruck können jederzeit überschrieben werden, z. B. mit den Werten eines eigenen Barometers.
- Ohne Standortfreigabe gilt der zuletzt bestimmte Messort, beim ersten Start Aschaffenburg mit 138 m Höhe.

### Fahrzeugdaten

- Kennzeichen
- Fahrzeugbezeichnung
- Gesamtgewicht in kg
- Getriebe: Schalter oder Automatik
- Kraftstoff: Diesel oder Benziner
- Haldex: ja oder nein

### Raddurchmesser

- Eingabe der Reifengröße, z. B. `225/45 R17`, `225 45 17` oder `2254517`.
- Ausgabe des Durchmessers in mm und cm sowie des Umfangs.
- Rechenweg: Felge in Zoll × 25,4 + 2 × Reifenbreite × Querschnitt ÷ 100. Beispiel 235/35 R19: 647 mm.
- Zusätzliches Feld für einen nachgemessenen Durchmesser. Die App zeigt die Abweichung zum Rechenwert.

### Messergebnisse

- PS und Drehmoment für Eingangs- und Ausgangsmessung, Leistung zusätzlich in kW.
- Zu jeder Messung werden Temperatur, Luftdruck und Uhrzeit übernommen, sobald das erste Ergebnis eingetragen wird. Temperatur und Luftdruck bleiben änderbar.
- Zuwachs bei PS und Drehmoment, absolut und in Prozent.

### Fahrzeugliste

- Jedes Fahrzeug wird schon beim Eintragen automatisch gespeichert.
- Suche nach Kennzeichen oder Fahrzeug.
- Löschen mit Rückfrage.
- „Als Text kopieren“ legt alle Daten eines Fahrzeugs als Text in die Zwischenablage, z. B. für eine Nachricht.

### Firmenprofil

- Jede Firma legt in ihrer App ein eigenes Profil an: Firmenname, Inhaber, Adresse, Telefon, E-Mail, Internetseite und Logo.
- Zu finden auf der Startseite unter „Firmenprofil“.
- Das Profil bleibt auf dem Gerät und ist in der Sicherungsdatei enthalten.

### Protokoll als PDF

- Erstellt aus dem ausgefüllten Formular ein A4-Protokoll: Fahrzeugdaten, Messergebnisse mit Zuwachs, Balkenvergleich und Messbedingungen.
- Der Briefkopf kommt aus dem Firmenprofil.
- PDF speichern oder direkt teilen, z. B. per E-Mail oder WhatsApp.
- Die App zeigt an, welche Felder noch leer sind. Leere Angaben lässt das PDF weg.
- Das PDF entsteht auf dem Handy, auch ohne Internet. Es wird nirgends hochgeladen.

### Sicherung

- „Sicherung speichern“ schreibt alle Fahrzeuge und das Firmenprofil in eine Datei mit Datum im Namen.
- „Sicherung einlesen“ holt sie zurück, auch auf ein anderes Handy.
- Chrome auf Android (ab Version 132) sowie Chrome und Edge am PC: Ein fester Sicherungsordner ist wählbar.
- iPhone: Der Ort wird bei jeder Sicherung über das Teilen-Menü gewählt.
- Die Sicherung läuft nicht automatisch.

## Auf dem Handy installieren

Adresse: https://alexschmitt81as-hash.github.io/Insoric-Datenerfassung/

GPS am Handy vorher einschalten.

- **Android (Chrome):** Adresse öffnen und „Als App installieren“ antippen. Fehlt der Knopf, im Chrome-Menü „App installieren“ wählen.
- **iPhone (Safari):** Adresse öffnen, Teilen-Symbol antippen, dann „Zum Home-Bildschirm“.

Danach die App über das neue Symbol starten und die Frage nach dem Standort mit „Erlauben“ bestätigen. Ohne diese Freigabe kann die App Temperatur und Luftdruck nicht für den aktuellen Standort ermitteln.

Die App läuft im Vollbild und startet auch ohne Internet. Neue Fassungen lädt sie beim Öffnen von selbst.

Für das Wetter ist eine Internetverbindung nötig.

## Datenschutz

Fahrzeuge und Messwerte werden nur im Browser des eigenen Handys gespeichert und nicht an GitHub oder andere Server übertragen. Für Wetter und Geländehöhe wird der ungefähre Standort an die unten genannten Dienste gesendet.

Werden die Browserdaten gelöscht, sind auch die Fahrzeuge weg. Deshalb regelmäßig sichern.

**Sicherungsdateien gehören nicht in dieses Repository.** Sie enthalten Kennzeichen und Messwerte.

## Grenzen

- Der berechnete Raddurchmesser gilt für einen neuen Reifen. Abnutzung und Reifendruck verändern ihn. Insoric sieht vor, das Rad mit der mitgelieferten Messlehre zu messen.
- Die Wetterwerte stammen von einer Station in der Umgebung, nicht vom Messort selbst.

## Datenquellen

- Wetter: Deutscher Wetterdienst, abgerufen über [Bright Sky](https://brightsky.dev/)
- Geländehöhe: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen/Tilezen, [Quellenangaben](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)); produced using Copernicus data and information funded by the European Union – EU-DEM layers

## Verwendete Bibliothek

- PDF-Erstellung: [jsPDF](https://github.com/parallax/jsPDF) (MIT-Lizenz, siehe `jspdf-LICENSE.txt`)

---

Eigenständiges Projekt, kein Produkt der Insoric AG.
