# AWEKAS-Widget für Scriptable

[English version](README.md)

Ein iPhone-Widget, das die aktuellen Messwerte deiner eigenen Wetterstation aus [AWEKAS](https://www.awekas.at) anzeigt. Es zeigt nur gemessene Werte: keine Vorhersage, keine gefühlte Temperatur, keinen Taupunkt.

![Kleines, mittleres und großes Widget mit Beispielwerten](docs/preview.png)

*Illustration mit Beispielwerten. Symbole und Schrift sehen auf dem iPhone etwas anders aus.*

## Was es anzeigt

| Größe | Werte |
|---|---|
| Klein | Temperatur, Feuchte, Wind, Regen heute |
| Mittel | Zusätzlich Böen, Luftdruck und Regenrate |
| Groß | Zusätzlich Sonnenstrahlung und UV-Index |
| Sperrbildschirm | Kompakte Varianten |

Auf dem Home-Bildschirm steht immer die Uhrzeit der Messung. Sie wird orange, wenn der Messwert älter als 30 Minuten ist. Werte, die deine Station nicht sendet, werden weggelassen. Der Luftdruck ist der relative, auf Meereshöhe umgerechnete Wert, denn nur diesen liefert AWEKAS. Die Beschriftung ist deutsch oder englisch, je nach Sprache des iPhones.

## Voraussetzungen

- Ein iPhone mit der kostenlosen App [Scriptable](https://scriptable.app)
- Eine Wetterstation, die Daten an AWEKAS sendet
- Ein AWEKAS-Konto mit aktiviertem **AWEKAS Plus**. Das ist kostenlos, erlaubt AWEKAS aber, deine Wetterdaten und die Position der Station an Dritte weiterzugeben.

## Bresser-Stationen mit ProWeatherLive

Manche Bresser-Stationen, zum Beispiel die 4CAST 7003200, senden ihre Daten nur an ProWeatherLive. Von dort lassen sie sich an AWEKAS weiterleiten. Richte das ein, bevor du das Widget installierst:

**[Schritt für Schritt: ProWeatherLive-Daten an AWEKAS weiterleiten](docs/proweatherlive-zu-awekas.de.md)**

## Installation

1. Kopiere in AWEKAS deinen API-Schlüssel (**Mein AWEKAS → API** oder im Benutzerprofil).
2. Tippe in Scriptable auf **+**, füge den ganzen Inhalt von [`awekas-widget.js`](awekas-widget.js) ein und gib dem Skript einen Namen.
3. Tippe auf **▶** und füge den API-Schlüssel ein, wenn du danach gefragt wirst.
4. Lege ein Scriptable-Widget auf den Home-Bildschirm. Halte es gedrückt, tippe auf **Widget bearbeiten** und wähle das Skript aus.
5. Optional: Trage unter **Parameter** den Namen deiner Station ein.

## Einstellungen

Ganz oben im Skript:

| Einstellung | Bedeutung |
|---|---|
| `STATION_NAME` | Angezeigter Name, falls kein Widget-Parameter gesetzt ist |
| `WIND_KMH` | `true` für km/h, `false` für m/s |
| `REFRESH_MIN` | Früheste Aktualisierung in Minuten. Den genauen Zeitpunkt bestimmt iOS. |
| `OLD_AFTER_MIN` | Alter in Minuten, ab dem die Uhrzeit orange wird |

## Datenschutz

Der API-Schlüssel wird im Schlüsselbund des iPhones gespeichert und nur an `api.awekas.at` gesendet. **Schreibe ihn nicht in das Skript und veröffentliche ihn nicht in einem Issue.** Zum Austauschen starte das Skript in Scriptable und tippe auf **API-Schlüssel ändern**.

## Probleme

| Meldung | Lösung |
|---|---|
| API-Schlüssel ist ungültig | Schlüssel neu kopieren und das Skript in Scriptable starten |
| AWEKAS Plus ist nicht aktiviert | AWEKAS Plus im AWEKAS-Profil einschalten |
| Noch keine Messwerte bei AWEKAS | Prüfen, ob die Daten der Station auf AWEKAS erscheinen. Bei ProWeatherLive hilft [die Anleitung zur Weiterleitung](docs/proweatherlive-zu-awekas.de.md#wenn-keine-daten-ankommen). |
| Zu viele Abfragen | Abwarten. AWEKAS erlaubt 240 Abfragen pro Stunde. |

Wenn du ein Issue eröffnest, starte das Skript, tippe auf **Kurzbericht kopieren** und füge den Text ein. Er enthält aktuelle Messwerte, aber nicht deinen Schlüssel.

## Lizenz

[MIT](LICENSE). Dies ist ein unabhängiges Projekt ohne Verbindung zu AWEKAS, Bresser, ProWeatherLive oder Scriptable.
