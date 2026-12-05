# Weather Meter 1.9.1

Vista / Windows 7 Sidebar gadget. Current weather, forecast flyout, sun/moon, original 1.7 look.

**Original app:** Weather Meter 1.7 by **Chaw Keat / [AddGadgets.com](http://addgadgets.com)** (2007–2013).

**This fix:** written with **AI (Grok in Cursor)** in 2026 for Winman486. The old weather servers are dead; this talks to live ones instead.

![Weather Meter on Windows Vista](screenshot.png)

## What's new in 1.9.1

- **Radar view** with worldwide sources, a looping past hour + next hour, and a big radar flyout ([Radar view](#radar-view))
- **NOAA / NWS** weather source for the US: free, no key, true hourly forecast
- Moonrise, moonset and moon phase from the **US Naval Observatory** for every source (calculated if it can't be reached); the moon phase name was about 8 days off and is fixed
- **HTTPS** wherever each server allows it, with `Enable-TLS12.reg` / `.cmd`; on Vista with Second System, Sidebar gets modern TLS; Windows 7 keeps its own
- Radar zoom: **Close** zooms in much further (town names show), new **Very close**
- "Hi: 56° Lo: 43°" spacing

## Fixes

- Dead World Weather Online / AddGadgets.com APIs replaced with **OpenWeatherMap 2.5** (default), One Call 3.0, **wttr.in**, and **NOAA / NWS** (US only)
- Locked to IE7 mode so the original face, VML, and Sidebar wrench still work on Vista
- Facebook / Twitter / PayPal chrome removed
- Search and weather requests are async, 8 second timeout; HTTPS when the PC has TLS 1.2

## Radar view

Display → View → **Temperature + radar** shows the temperature and icon on top with a live radar map below. It refreshes every 5 minutes.

- The small glass **Radar / Details** button at the bottom of the gadget switches between the full meter and the radar view without opening Settings. It sits in its own strip, so it never covers any of the meter's lines.
- Click the radar for a big radar flyout, the same way clicking the icon opens the hourly forecast. It runs the same loop with a glass progress bar, the source and the map credits.
- **Radar loop** (Display tab) plays the past hour, pauses on now, then plays the next hour's forecast where the source has one (yellow label, amber bar). **Current only** shows a single frame.
- Times are shown in the location's own time zone, so an overseas city shows its local radar time.
- **Radar zoom** (Display tab): Region, Wide, Medium, Close and Very close. Sources that don't serve close-up images (RainViewer stops at Medium) are enlarged to fit the map.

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

Plain HTTP always works, even on a stock Vista. When the gadget starts, it makes one quick round of small HTTPS checks (OpenStreetMap, ECCC, DWD, JMA) in parallel, and remembers the results until Sidebar restarts. Each feature uses HTTPS only where its own server answered:

- **Weather and location search** use HTTPS when the PC has TLS 1.2. If a weather server's HTTPS connection fails, the gadget retries that request over HTTP and keeps using HTTP for that server.
- **Radar map:** the **OpenStreetMap** street map if OpenStreetMap answered. Otherwise the built-in [Natural Earth](https://www.naturalearthdata.com/) coastlines, borders and states/provinces, plus US county lines from Iowa Environmental Mesonet.
- **Canada, Germany and Japan radar** are offered only if that agency's server answered. Otherwise Auto uses NOAA (near the US) or RainViewer.

### Turn on TLS 1.2 (quick way)

Two files ship with each release. Both do the same thing:

- **`Enable-TLS12.reg`**: double-click it, then choose **Yes**. Then restart Sidebar: right-click the Sidebar → **Close Sidebar**, then start **Windows Sidebar** from the Start menu. Signing out and back in also works.
- **`Enable-TLS12.cmd`**: right-click → **Run as administrator**. It sets the same values, checks for KB4019276 on Vista / Server 2008, turns on Second System's modern TLS for Sidebar if Second System is installed on Vista / Server 2008 (see below), and restarts Sidebar for you. Run it normally (not as admin) to set only your own user's setting. `Enable-TLS12.cmd /undo` puts your IE setting back to TLS 1.0 only.

Both set:

```
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings]
"SecureProtocols"=dword:00000a80        ; TLS 1.0 + 1.1 + 1.2 for Internet Explorer / Sidebar

[HKEY_LOCAL_MACHINE\Software\Microsoft\Windows\CurrentVersion\Internet Settings]
"SecureProtocols"=dword:00000a80        ; same default for other users

[HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols\TLS 1.1\Client]
[HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols\TLS 1.2\Client]
"DisabledByDefault"=dword:00000000
"Enabled"=dword:00000001
```

The first value is the important one for the gadget. Sidebar uses Internet Explorer's networking (WinINet), which follows **your user's** IE setting. On Vista that setting is usually TLS 1.0 only, even after the TLS 1.2 update is installed.

By hand: Internet Options → Advanced → tick **Use TLS 1.1** and **Use TLS 1.2** if they're listed, or merge the values above. Then restart Sidebar.

### Windows updates needed

| Windows | Update |
|---|---|
| **Vista SP2** | [KB4019276](https://support.microsoft.com/help/4019276) (TLS 1.1/1.2 for Windows Server 2008 SP2; Vista SP2 shares that code base and takes the same package). Install, reboot, then run `Enable-TLS12`. |
| **Server 2008 SP2** | [KB4019276](https://support.microsoft.com/help/4019276) (also in later 2008 SP2 monthly rollups) |
| **Windows 7 SP1** | None for the gadget: TLS 1.2 is built in. IE11 turns it on; with IE8–IE10, run `Enable-TLS12`. |
| **Server 2008 R2 SP1** | Same as Windows 7 SP1 |

[KB3140245](https://support.microsoft.com/help/3140245) (Windows 7 SP1 / 2008 R2 SP1) makes TLS 1.2 the default for **WinHTTP** programs through the `DefaultSecureProtocols` registry value. The gadget doesn't need it, but other old software on the same PC usually does.

Keep the root certificates current through Windows Update.

### What works on Vista with TLS 1.2

Vista's built-in TLS 1.2 (from KB4019276) offers only older cipher suites: RSA key exchange, CBC, RC4 and 3DES, and no ECDHE-RSA with AES-GCM. Many servers no longer accept those. Tested inside Sidebar on Vista SP2 with KB4019276 and the settings above (December 2026):

| Works over HTTPS | Refused with Vista's built-in TLS |
|---|---|
| JMA (Japan radar), RainViewer, Iowa Environmental Mesonet, api.weather.gov | OpenStreetMap, ECCC (Canada radar), DWD (Germany radar), wttr.in |

On a stock Vista, the gadget handles this by itself: the radar map stays on the built-in outlines, Canada falls back to NOAA or RainViewer, Germany falls back to RainViewer, and wttr.in stays on HTTP. Windows 7 has more cipher suites, so more of these should work there.

**With Second System installed** (an extended kernel for Vista), everything above works. Second System includes a modern TLS stack (mbedTLS), but its installer sets Sidebar to "Passive", so Sidebar doesn't get it. When `Enable-TLS12.cmd` finds Second System, it adds a small Second System config, `SidebarTLS`, that gives Sidebar only the loader hook and the TLS redirect (`ntdll.dll` → `ntdlx.dll`, `secur32.dll` → `p_sec32.dll`). Nothing else changes; the full Second System config breaks Sidebar's gadgets. `Enable-TLS12.cmd /undo` sets Sidebar back to Passive.

**Windows 7 / Server 2008 R2** keep Windows' own TLS for Sidebar. Their TLS 1.2 stack is newer than Vista's, so `Enable-TLS12.cmd` doesn't give Sidebar Second System's TLS there, even when Second System is installed. If an older copy of the script set Sidebar to `SidebarTLS` on Windows 7, it puts it back to Passive. The gadget checks each server at startup, so it uses HTTPS wherever Windows 7 can reach it and HTTP for the rest.

## Install

Double-click `Weather_Meter_1.9.1.gadget`, or copy `Weather_Meter.Gadget` into:

`%LOCALAPPDATA%\Microsoft\Windows Sidebar\Gadgets\`

Remove any older Weather Meter from the Sidebar first.

To center the weather and radar on an exact spot, type its latitude and longitude in Options → Search Location, for example `38.3708, -97.6642`.

Hover the gadget for the X / wrench. OpenWeatherMap 2.5 needs a [free key](https://openweathermap.org/api). Leave the key blank to use wttr.in.

**NOAA / NWS** (api.weather.gov) is US only, free, and needs no key. It gives a true hourly forecast in the flyout, the nearest station's current conditions, and the chance and amount of rain. Outside the US it falls back to OpenWeatherMap (with a key) or wttr.in. It needs HTTPS (TLS 1.2), which works even on stock Vista with KB4019276. Moonrise, moonset and moon phase come from the **US Naval Observatory** ([aa.usno.navy.mil](https://aa.usno.navy.mil/data/api), free, worldwide) for every weather source, and sunrise / sunset too for NOAA / NWS. It needs HTTPS; without it the gadget uses the weather source's own times, or calculates them from the sun's and moon's positions (within a few minutes).

Weather icons © 2003 [Stardock](http://www.stardock.com). Keep `permission.txt` with the gadget.

Radar data: NOAA / Iowa Environmental Mesonet, Environment and Climate Change Canada, Deutscher Wetterdienst, Japan Meteorological Agency, RainViewer, OpenWeatherMap. Maps: © OpenStreetMap contributors; Natural Earth (public domain).
