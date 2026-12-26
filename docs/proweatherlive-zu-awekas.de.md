# ProWeatherLive-Daten an AWEKAS weiterleiten

[English version](proweatherlive-to-awekas.md) · [Zurück zum Widget](../README.de.md)

Manche Bresser-Stationen senden ihre Messwerte nur an ProWeatherLive (PWL). Das Widget liest die Werte aber aus AWEKAS. Deshalb muss PWL die Daten weitergeben:

**Station → ProWeatherLive → AWEKAS → Widget**

Das richtest du einmal in den beiden Webkonten ein. An der Station selbst änderst du nichts. Getestet wurden die Schritte im Dezember 2026 mit einer Bresser 4CAST 7003200.

## Vorher prüfen

Melde dich auf [proweatherlive.net](https://proweatherlive.net) an und prüfe, ob deine Station aktuelle Messwerte zeigt. Falls nicht, behebe das zuerst mit der Anleitung deiner Station.

## 1. AWEKAS-Konto anlegen

1. Registriere dich auf [join.awekas.at](https://join.awekas.at).
2. Notiere dir **Benutzername** und **Passwort**. PWL braucht beides.
   - Nimm ein Passwort, das du sonst nirgends verwendest, denn PWL speichert es.
   - Nimm ein langes Passwort nur aus Buchstaben und Ziffern. Mit Umlauten und ungewöhnlichen Sonderzeichen ist die Übertragung schon gescheitert.
3. Gib den Standort ein und wähle dein Stationsmodell aus der Liste. AWEKAS setzt die Übertragungseinstellungen dann selbst. Bei der 7003200 hat „Bresser Fastlink“ funktioniert.
4. Stelle unter „Zusätzliches“ **AWEKAS Plus** auf **Ja**. Es ist kostenlos und das Widget braucht es. Dafür darf AWEKAS deine Wetterdaten und die Position der Station an Dritte weitergeben.
5. Bestätige die E-Mail von AWEKAS.

## 2. Weiterleitung in ProWeatherLive einschalten

1. Öffne **Einstellungen → Geräte** und klicke auf deine Station.
2. Öffne **Datenweiterleitung** und klicke auf **Server hinzufügen**.
3. Fülle das Formular aus:

   | Feld | Eintrag |
   |---|---|
   | Servername | AWEKAS |
   | Stations-ID | Dein AWEKAS-**Benutzername**, nicht der Name der Station und nicht deine PWL-ID |
   | Stationsschlüssel | Dein AWEKAS-**Passwort**, nicht der API-Schlüssel |
   | Aktiviert | **Ein** |

4. Klicke auf **Speichern**.
5. Öffne den Eintrag noch einmal und prüfe, ob der Schalter noch an ist. **Er ist anfangs aus, und bis du ihn einschaltest, werden keine Daten gesendet.**

## 3. Prüfen, ob Daten ankommen

Warte etwa 10 Minuten und öffne dann diese Seite. Ersetze `12345` durch deine AWEKAS-Stationsnummer. Das ist die `id` in der Adresse deiner Stationsseite:

`https://www.awekas.at/de/check.php4?id=12345`

Sind alle Prüfungen in Ordnung, kannst du [das Widget installieren](../README.de.md#installation).

## Wenn keine Daten ankommen

Gehe die Punkte der Reihe nach durch und warte nach jeder Änderung etwa 10 Minuten:

1. **Ist der Schalter an?** Öffne den AWEKAS-Eintrag in PWL noch einmal und sieh nach.
2. **Stimmt die Stations-ID?** Es muss der Benutzername sein, mit dem du dich bei AWEKAS anmeldest. Er lässt sich leicht mit dem Namen der Station verwechseln.
3. **Stimmt das Passwort?** Gib es in PWL neu ein. Wenn du es bei AWEKAS geändert hast, ändere es auch in PWL.
4. **Enthält es Umlaute oder Sonderzeichen?** Ändere es auf Buchstaben und Ziffern, zuerst bei AWEKAS und dann in PWL.
5. **Zeigt PWL aktuelle Messwerte?** Falls nicht, liegt das Problem zwischen Station und PWL.

Hat es vorher funktioniert und dann aufgehört, kann die Verbindung zwischen PWL und AWEKAS unterbrochen sein. Das haben auch andere Bresser-Besitzer berichtet. Aktuelle Meldungen findest du im [AWEKAS-Forum](https://www.awekas.at/for2/).

## Die drei Zugangsdaten

| Was | Wohin |
|---|---|
| PWL-Stations-ID und -Schlüssel | In die Einrichtung der Station. Lass sie, wie sie sind. |
| AWEKAS-Benutzername und -Passwort | In das Weiterleitungsformular von PWL |
| AWEKAS-API-Schlüssel | Nur in das Widget |

Veröffentliche nichts davon in einem GitHub-Issue und verdecke es auf Screenshots.
