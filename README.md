# KI-Museum · KI-Führerschein für 10- bis 14-Jährige

Ein begehbares 3D-Museum zum Thema künstliche Intelligenz: 8 Räume (= 8 Module des KI-Führerscheins), Spiele, Quizfragen, Filme, eine Führerscheinprüfung und ein Zertifikat.

**Konzept und Umsetzung: Kamal Alyouzbashi**

👉 **Museum öffnen:** https://muhamedkamalalyouzbashi-stack.github.io/ki-museum/

## Nutzung und Namensnennung

Das KI-Museum steht unter der Lizenz **[Creative Commons Namensnennung 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.de)**.

Du darfst es nutzen, weitergeben und für deine Schule anpassen, **wenn du den Urheber nennst**. Zum Beispiel so:

> „KI-Museum“ von Kamal Alyouzbashi, CC BY 4.0, https://github.com/muhamedkamalalyouzbashi-stack/ki-museum

Wenn du etwas verändert hast, schreib dazu: „verändert von …“.

### Ausgenommen von der Lizenz

- **Schullogo** (`logo.png`): Rechte bei der Schule. Bei eigener Nutzung bitte durch euer eigenes Logo ersetzen.
- **three.js** (`vendor/`): MIT-Lizenz, siehe `vendor/THREE-LICENSE.txt`.
- **Stimme** (`audio/`): erzeugt mit der freien Stimme [Thorsten-Voice](https://github.com/thorstenMueller/Thorsten-Voice) von Thorsten Müller (Piper-Modell `de_DE-thorsten-high`).
- **Filme**: Sie sind nur verlinkt und gehören den Sendern (Planet Schule/WDR, ZDF, KiKA).

## Datenschutz

Das Museum speichert nur den Spielfortschritt im Browser des Geräts (localStorage). Es gibt keine Anmeldung, kein Tracking und keine Daten, die an einen Server geschickt werden. Namen auf dem Zertifikat werden nicht gespeichert. Der Vorname für den Raum-Code bleibt nur, solange der Browser-Tab offen ist.

## Inhalte bearbeiten

Alle Texte, Lernziele, Quizfragen, Filme, Links, das KI-Wörterbuch und die Prüfungsfragen stehen in `exponate.js`. Jeder Raum braucht mindestens 3 Exponate.

Nach jeder Änderung im Terminal im Ordner `ki-museum` prüfen:

```
node pruefen.mjs
```

Das Skript meldet Fehler in einfachen Worten (z. B. doppelte id, falsche Nummer bei „richtig“, fehlendes Komma mit Zeilenangabe) und warnt vor Filmen, die in den nächsten 6 Monaten ablaufen. Abgelaufene Filme blendet das Museum automatisch aus; Lehrkräfte sehen sie unter „Für Lehrkräfte: Code kontrollieren“.

## Für Lehrkräfte

Nach jedem Raum bekommt das Kind einen **Raum-Code** (z. B. `R3-XXXX`), am Ende die **Führerschein-Nr.** (`KI-XXX-XXX`). Beide lassen sich im Museum unter „Für Lehrkräfte: Code kontrollieren“ (Listenansicht, ganz unten) mit dem Vornamen prüfen.
