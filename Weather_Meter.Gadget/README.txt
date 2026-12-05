Weather Meter 1.9.1 (Vista / Windows 7 Sidebar)
==================================================

Originally designed and written by Chaw Keat, AddGadgets.com
(Weather Meter 1.7). Updated by Winman486.

What's new in 1.9.1:
  - Radar view (worldwide sources, past hour + next hour loop, big
    radar flyout)
  - NOAA / NWS weather source for the US (free, no key, hourly)
  - Moon times and phase from the US Naval Observatory for every source
    (calculated if it can't be reached); moon phase name fixed
  - HTTPS wherever each server allows it (Enable-TLS12.reg / .cmd);
    Second System's modern TLS for Sidebar on Vista, Windows 7 keeps
    its own
  - Radar zoom: Close zooms in further, new Very close
  - "Hi: 56 Lo: 43" spacing

This build restores the original 1.7 gadget face, Sidebar wrench, and
settings tabs. Facebook / Twitter / PayPal donate chrome is removed.

The gadget is locked to IE7 document mode (IE=EmulateIE7). That is
what Vista Sidebar used in 2013. IE9 mode breaks g:background, VML,
and the Sidebar wrench, so it is not used.

Install: double-click Weather_Meter_1.9.1.gadget, or copy the
Weather_Meter.Gadget folder into:
  %LOCALAPPDATA%\Microsoft\Windows Sidebar\Gadgets\

If an older Weather Meter is already on the Sidebar, remove it first,
then add 1.9.1.

Exact spot: type latitude and longitude in Options -> Search Location,
for example 38.3708, -97.6642.

Settings: hover the gadget. The Sidebar draws the era chrome on the
side — close (X) and the wrench. Right-click → Options is the same
dialog.

Options → Weather source picks the data provider (default OpenWeatherMap
2.5). Other choices: OpenWeatherMap One Call 3.0, wttr.in and NOAA / NWS. Paste a free 2.5 key for OpenWeatherMap; leave the key blank
for the no-key sources. Search and weather requests are async with an
8 second timeout, and use HTTPS when the PC has TLS 1.2. Dead World Weather Online / AddGadgets.com calls are
not used. weather.com is not used.

NOAA / NWS (api.weather.gov) is US only, free and needs no key: hourly
forecast for the flyout, the nearest station's current conditions,
chance and amount of rain. Outside the US it falls back to
OpenWeatherMap (with a key) or wttr.in. It needs HTTPS (TLS 1.2).
Moonrise, moonset and moon phase come from the US Naval Observatory
(aa.usno.navy.mil, free, worldwide) for every weather source, and
sunrise / sunset too for NOAA / NWS. It needs HTTPS; without it the
gadget uses the weather source's own times, or works them out from the
sun's and moon's positions (within a few minutes).

Radar view: Display -> View -> "Temperature + radar" shows the
temperature and icon on top with a radar map below (refreshes every 5
minutes). The small glass Radar / Details button at the bottom of the
gadget switches between the full meter and the radar view without
opening Settings; it sits in its own strip and covers nothing. Click the
radar for a big radar flyout, like the hourly forecast flyout. Radar
loop (Display tab) plays the past hour, pauses on now, then the next
hour's forecast where the source has one (yellow label). Times are the
location's local time. Radar zoom (Display tab): Region, Wide, Medium,
Close, Very close; RainViewer stops at Medium and is enlarged to fit.

Radar source (Display tab). Auto picks by the location's country, then
by map position:
  United States  - NOAA NEXRAD via Iowa Environmental Mesonet, free,
                   past + forecast
  Canada         - ECCC GeoMet, free, past only, needs TLS 1.2
  Europe:
    Germany      - DWD, free, past + forecast, needs TLS 1.2
  Japan          - JMA nowcast, free, past + forecast, needs TLS 1.2
  Other countries:
    Worldwide    - RainViewer, free, past only
    Worldwide (OpenWeatherMap) - free key, current frame only
Without TLS 1.2, Auto uses NOAA in the US and RainViewer elsewhere.

Advanced features need TLS 1.2. At startup the gadget makes one quick
round of HTTPS checks (OpenStreetMap, ECCC, DWD, JMA) and remembers the
answers until Sidebar restarts. Weather and search use HTTPS when the PC
has TLS 1.2; if a weather server's HTTPS fails, that server goes back to
HTTP automatically. The radar map is OpenStreetMap only if OpenStreetMap
answered, else built-in Natural Earth outlines plus US county lines.
Canada / Germany / Japan radar are offered only if their server answered.

Turn on TLS 1.2 (quick way), with the files that ship with each release:
  Enable-TLS12.reg - double-click, Yes, then restart Sidebar (right-click
    the Sidebar -> Close Sidebar, then start Windows Sidebar again).
  Enable-TLS12.cmd - right-click -> Run as administrator. Sets the same
    values, checks for KB4019276 on Vista / Server 2008, turns on
    Second System's modern TLS for Sidebar if it is installed (Vista /
    Server 2008 only), and restarts Sidebar. "Enable-TLS12.cmd /undo" puts IE back to TLS 1.0 only.
Both set IE's SecureProtocols to 0xA80 (TLS 1.0 + 1.1 + 1.2) for your
user and as the default, and turn on the TLS 1.1 / 1.2 client in
SChannel. Your user's IE setting is the one Sidebar uses; on Vista it is
usually TLS 1.0 only even after the TLS 1.2 update.
By hand: Internet Options -> Advanced -> Use TLS 1.1 and Use TLS 1.2.

Windows updates:
  Vista SP2 / Server 2008 SP2: KB4019276 (TLS 1.1/1.2 for Server 2008
    SP2; Vista SP2 takes the same package). Install, reboot, then run
    Enable-TLS12.
  Windows 7 SP1 / Server 2008 R2 SP1: TLS 1.2 is built in; no update
    needed for the gadget. KB3140245 (WinHTTP DefaultSecureProtocols) is
    only for other WinHTTP programs.
  Keep root certificates current through Windows Update.

Vista's built-in TLS 1.2 offers only older cipher suites (RSA, CBC,
RC4, 3DES; no ECDHE-RSA with AES-GCM). Tested in Sidebar, December 2026:
JMA, RainViewer, Iowa Environmental Mesonet and api.weather.gov work
over HTTPS; OpenStreetMap, ECCC, DWD and wttr.in refuse Vista's built-in
TLS. On a stock Vista the map stays on the outlines, Canada falls back to
NOAA / RainViewer, Germany to RainViewer, and wttr.in stays on HTTP.

With Second System (an extended kernel for Vista) installed, all of
these work: Enable-TLS12.cmd adds a small Second System config,
"SidebarTLS", that gives Sidebar only Second System's loader hook and
modern TLS (ntdll.dll -> ntdlx.dll, secur32.dll -> p_sec32.dll).
Second System's own installer sets Sidebar to "Passive", and its full
config breaks Sidebar's gadgets. "Enable-TLS12.cmd /undo" sets Sidebar
back to Passive.

Windows 7 / Server 2008 R2: Sidebar always uses Windows' own TLS. Its
TLS 1.2 is newer than Vista's, so Enable-TLS12.cmd does not give Sidebar
Second System's TLS there, even if Second System is installed (and puts
Sidebar back to Passive if an older copy of the script set SidebarTLS).
The gadget checks each server at startup, so it uses HTTPS wherever
Windows 7 can reach it and HTTP for the rest.

Radar data: NOAA / Iowa Environmental Mesonet, Environment and Climate
Change Canada, Deutscher Wetterdienst, Japan Meteorological Agency,
RainViewer, OpenWeatherMap. Maps: (c) OpenStreetMap contributors;
Natural Earth (public domain).

Weather and moon pictures are Stardock's 2003 glossy 128x128 PNG set
(© 2003 Stardock Corporation, http://www.stardock.com). permission.txt
must stay with the gadget. Icons that stamp WINDY, FOG, HAZE, SMOKE,
DUST, FRIGID, HOT!, ICY, or N/A on the art are not included; those
conditions use a nearby unlabeled picture instead.
