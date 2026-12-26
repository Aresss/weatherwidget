# Forward ProWeatherLive data to AWEKAS

[Deutsche Anleitung](proweatherlive-zu-awekas.de.md) · [Back to the widget](../README.md)

Some Bresser stations send their readings only to ProWeatherLive (PWL). The widget reads from AWEKAS, so PWL has to pass the data on:

**Station → ProWeatherLive → AWEKAS → widget**

You set this up once, in the two web accounts. Nothing changes on the station itself. These steps were tested with a Bresser 4CAST 7003200 in December 2026. The PWL menu names were checked in the German version, shown in brackets; the English wording may differ slightly.

## Before you start

Sign in at [proweatherlive.net](https://proweatherlive.net) and check that your station shows current readings. If it doesn't, fix that first by following your station's manual.

## 1. Create an AWEKAS account

1. Register at [join.awekas.at](https://join.awekas.at).
2. Write down your **username** and **password**. PWL needs both.
   - Use a password you don't use anywhere else, because PWL stores it.
   - Use a long one with only letters and numbers. Umlauts and unusual special characters have caused failed transfers.
3. Enter the location and choose your station model from the list. AWEKAS then fills in the transfer settings. For the 7003200, "Bresser Fastlink" worked.
4. Under the additional settings, set **AWEKAS Plus** to **Yes**. It is free and the widget needs it. In return, AWEKAS may pass your weather data and station position on to third parties.
5. Confirm the email from AWEKAS.

## 2. Turn on forwarding in ProWeatherLive

1. Open **Settings → Devices** (*Einstellungen → Geräte*) and click your station.
2. Open **data forwarding** (*Datenweiterleitung*) and click **add server** (*Server hinzufügen*).
3. Fill in the form:

   | Field | Enter |
   |---|---|
   | Server name (*Servername*) | AWEKAS |
   | Station ID (*Stations-ID*) | Your AWEKAS **username**, not the station's name and not your PWL ID |
   | Station key (*Stationsschlüssel*) | Your AWEKAS **password**, not the API key |
   | Activated (*Aktiviert*) | **On** |

4. Click **Save** (*Speichern*).
5. Open the entry again and check that the switch is still on. **It is off by default, and no data is sent until you turn it on.**

## 3. Check that data arrives

Wait about 10 minutes, then open this page. Replace `12345` with your AWEKAS station number, which is the `id` in the address of your station page:

`https://www.awekas.at/de/check.php4?id=12345`

If all checks are OK, [install the widget](../README.md#install).

## If no data arrives

Work through these in order, and wait about 10 minutes after each change:

1. **Is the switch on?** Open the AWEKAS entry in PWL again and look.
2. **Is the station ID right?** It must be the username you log in to AWEKAS with. It's easy to confuse with the station's name.
3. **Is the password right?** Type it again in PWL. If you changed it on AWEKAS, change it in PWL too.
4. **Does it contain umlauts or special characters?** Change it to letters and numbers, on AWEKAS first and then in PWL.
5. **Does PWL show current readings?** If not, the problem is between the station and PWL.

If it worked before and then stopped, the connection between PWL and AWEKAS may be interrupted. Other Bresser owners have reported this. Check the [AWEKAS forum](https://www.awekas.at/for2/) for current reports.

## The three logins

| What | Where it goes |
|---|---|
| PWL station ID and key | In the station's own setup. Leave them as they are. |
| AWEKAS username and password | In the PWL forwarding form |
| AWEKAS API key | In the widget only |

Don't post any of these in a GitHub issue, and hide them in screenshots.
