# Weather Meter 1.9

Vista / Windows 7 Sidebar gadget. Current weather, forecast flyout, sun/moon, original 1.7 look.

**Original app:** Weather Meter 1.7 by **Chaw Keat / [AddGadgets.com](http://addgadgets.com)** (2007–2013).

**This fix:** written with **AI (Grok in Cursor)** in 2026 for Winman486. The old weather servers are dead; this talks to live ones instead.

![Weather Meter on Windows Vista](screenshot.png)

## Fixes

- Dead World Weather Online / AddGadgets.com APIs replaced with **OpenWeatherMap 2.5** (default), One Call 3.0, and **wttr.in**
- Locked to IE7 mode so the original face, VML, and Sidebar wrench still work on Vista
- Facebook / Twitter / PayPal chrome removed
- Search and weather requests are async, 8 second timeout; HTTPS when the PC has TLS 1.2

## Radar view

Display → View → **Temperature + radar** shows the temperature and icon on top with a live radar map below. It refreshes every 5 minutes.

- The small glass **Radar / Details** button at the bottom of the gadget switches between the full meter and the radar view without opening Settings. It sits in its own strip, so it never covers any of the meter's lines.
- Click the radar for a big radar flyout, the same way clicking the icon opens the hourly forecast. It runs the same loop with a glass progress bar, the source and the map credits.
- **Radar loop** (Display tab) plays the past hour, pauses on now, then plays the next hour's forecast where the source has one (yellow label, amber bar). **Current only** shows a single frame.
- Times are shown in the location's own time zone, so an overseas city shows its local radar time.

### Radar sources

Display → Radar source. **Auto** picks the best one for the saved location: the country in the location name first, then the map position.

| Source | Covers | Cost | Loop | Needs |
|---|---|---|---|---|
| **United States**: NOAA NEXRAD via [Iowa Environmental Mesonet](https://mesonet.agron.iastate.edu/), HRRR forecast | US (and the border strip of Canada/Mexico) | Free, no key | Past hour + next hour | Nothing |
| **Canada**: [ECCC GeoMet](https://eccc-msc.github.io/open-data/) 1 km radar | Canada | Free, no key | Past hour | TLS 1.2 |
| **Europe → Germany**: [DWD](https://www.dwd.de/) radar + nowcast | Germany and neighbors | Free, no key | Past hour + next hour | TLS 1.2 |
| **Japan**: [JMA](https://www.jma.go.jp/) high-resolution nowcast | Japan | Free, no key | Past hour + next hour | TLS 1.2 |
| **Other countries → Worldwide**: [RainViewer](https://www.rainviewer.com/) | Worldwide (where radar exists) | Free, no key | Past hour | Nothing |
| **Other countries → Worldwide (OpenWeatherMap)** | Worldwide (model precipitation) | Free key | Current only | API key from Options |

Without TLS 1.2, Auto uses NOAA in the US and RainViewer everywhere else. The weather forecast sources are unchanged: OpenWeatherMap 2.5, One Call 3.0 and wttr.in already cover the whole world.

## Advanced features need TLS 1.2

Plain HTTP always works, even on a stock Vista. When the gadget starts, it makes one small HTTPS request (to `tile.openstreetmap.org`) and remembers the result until Sidebar restarts. If the request succeeds:

- Weather, location search and OpenWeatherMap calls switch to **HTTPS** instead of HTTP.
- The radar map uses the **OpenStreetMap** street map instead of plain outlines.
- The **Canada, Germany and Japan** radar sources are available (they are HTTPS-only).

If the request fails, everything stays on HTTP. The map under the radar is then coastlines, borders and states/provinces from [Natural Earth](https://www.naturalearthdata.com/), built into the gadget, plus US county lines from Iowa Environmental Mesonet. Restart Sidebar after turning TLS 1.2 on.

Sidebar gadgets use Internet Explorer's networking (WinINet), so TLS 1.2 has to be enabled for Windows *and* for Internet Explorer:

| Windows | Update | Then |
|---|---|---|
| **Vista SP2** | [KB4019276](https://support.microsoft.com/help/4019276) (TLS 1.1/1.2 for Windows Server 2008 SP2; Vista SP2 shares that code base and takes the same package) | Registry (below), then turn on TLS 1.2 for IE |
| **Server 2008 SP2** | [KB4019276](https://support.microsoft.com/help/4019276) (also in later 2008 SP2 monthly rollups) | Registry (below), then turn on TLS 1.2 for IE |
| **Windows 7 SP1** | None for the gadget: TLS 1.2 is built in. IE11 turns it on by default. | With IE8–IE10: Internet Options → Advanced → tick **Use TLS 1.2** |
| **Server 2008 R2 SP1** | Same as Windows 7 SP1 | Same as Windows 7 SP1 |

[KB3140245](https://support.microsoft.com/help/3140245) (Windows 7 SP1 / 2008 R2 SP1) makes TLS 1.2 the default for **WinHTTP** programs through the `DefaultSecureProtocols` registry value. The gadget doesn't need it, but other old software on the same PC usually does.

Registry for Vista / Server 2008 after KB4019276 (enables the TLS 1.2 client):

```
[HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols\TLS 1.2\Client]
"DisabledByDefault"=dword:00000000
"Enabled"=dword:00000001
```

Turn on TLS 1.2 for Internet Explorer: Internet Options → Advanced → **Use TLS 1.2** if it's listed. Otherwise set this per-user value (TLS 1.0 + 1.1 + 1.2):

```
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings]
"SecureProtocols"=dword:00000a80
```

Keep the root certificates current through Windows Update, or modern sites will still fail the check.

## Install

Double-click `Weather_Meter_1.9.gadget`, or copy `Weather_Meter.Gadget` into:

`%LOCALAPPDATA%\Microsoft\Windows Sidebar\Gadgets\`

Remove any older Weather Meter from the Sidebar first.

Hover the gadget for the X / wrench. OpenWeatherMap 2.5 needs a [free key](https://openweathermap.org/api). Leave the key blank to use wttr.in.

Weather icons © 2003 [Stardock](http://www.stardock.com). Keep `permission.txt` with the gadget.

Radar data: NOAA / Iowa Environmental Mesonet, Environment and Climate Change Canada, Deutscher Wetterdienst, Japan Meteorological Agency, RainViewer, OpenWeatherMap. Maps: © OpenStreetMap contributors; Natural Earth (public domain).
