# AWEKAS widget for Scriptable

[Deutsche Anleitung](README.de.md)

An iPhone widget that shows the current readings of your own weather station from [AWEKAS](https://www.awekas.at). It shows only measured values: no forecast, no "feels like", no dew point.

![Small, medium and large widget with sample values](docs/preview.png)

*Illustration with sample values. Icons and fonts look slightly different on the iPhone.*

## What it shows

| Size | Values |
|---|---|
| Small | Temperature, humidity, wind, rain today |
| Medium | Also gusts, pressure and rain rate |
| Large | Also solar radiation and UV index |
| Lock screen | Compact versions |

All home screen sizes show the time of the reading. It turns orange when the reading is more than 30 minutes old. Values your station doesn't send are left out. Pressure is the relative (sea-level) value, the only one AWEKAS provides. Labels are in German or English, depending on the iPhone's language.

## You need

- An iPhone with the free app [Scriptable](https://scriptable.app)
- A weather station that sends data to AWEKAS
- An AWEKAS account with **AWEKAS Plus** switched on. It is free, but it allows AWEKAS to pass your weather data and station position on to third parties.

## Bresser stations that use ProWeatherLive

Some Bresser stations, such as the 4CAST 7003200, send their data only to ProWeatherLive. You can forward it to AWEKAS from there. Set this up before you install the widget:

**[Step-by-step guide: forward ProWeatherLive data to AWEKAS](docs/proweatherlive-to-awekas.md)**

## Install

1. In AWEKAS, copy your API key (**Mein AWEKAS → API**, or your user profile).
2. In Scriptable, tap **+**, paste in all of [`awekas-widget.js`](awekas-widget.js) and give the script a name.
3. Tap **▶** and paste the API key when asked.
4. Add a Scriptable widget to your home screen. Touch and hold it, tap **Edit Widget** and choose the script.
5. Optional: enter your station's name under **Parameter**.

## Settings

At the top of the script:

| Setting | Meaning |
|---|---|
| `STATION_NAME` | Name shown if no widget parameter is set |
| `WIND_KMH` | `true` for km/h, `false` for m/s |
| `REFRESH_MIN` | Earliest refresh in minutes. iOS decides the actual time. |
| `OLD_AFTER_MIN` | Age in minutes at which the time turns orange |

## Privacy

The API key is stored in the iPhone Keychain and sent only to `api.awekas.at`. **Don't write your key into the script, and don't post it in an issue.** To replace it, run the script in Scriptable and tap **Change API key**.

## Problems

| Message | What to do |
|---|---|
| API key is invalid | Copy the key again and run the script in Scriptable |
| AWEKAS Plus is not active | Switch on AWEKAS Plus in your AWEKAS profile |
| No readings at AWEKAS yet | Check that your station's data appears on AWEKAS. With ProWeatherLive, see [the forwarding guide](docs/proweatherlive-to-awekas.md#if-no-data-arrives). |
| Too many requests | Wait. AWEKAS allows 240 requests an hour. |

If you open an issue, run the script, tap **Copy short report** and include the text. It contains current readings, but not your key.

## License

[MIT](LICENSE). This is an independent project, not affiliated with AWEKAS, Bresser, ProWeatherLive or Scriptable.
