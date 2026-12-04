Weather Meter 1.9 (Vista / Windows 7 Sidebar)
==================================================

Originally designed and written by Chaw Keat, AddGadgets.com
(Weather Meter 1.7). Updated by Winman486.

This build restores the original 1.7 gadget face, Sidebar wrench, and
settings tabs. Facebook / Twitter / PayPal donate chrome is removed.

The gadget is locked to IE7 document mode (IE=EmulateIE7). That is
what Vista Sidebar used in 2013. IE9 mode breaks g:background, VML,
and the Sidebar wrench, so it is not used.

Install: double-click Weather_Meter_1.9.gadget, or copy the
Weather_Meter.Gadget folder into:
  %LOCALAPPDATA%\Microsoft\Windows Sidebar\Gadgets\

If an older Weather Meter is already on the Sidebar, remove it first,
then add 1.9.

Settings: hover the gadget. The Sidebar draws the era chrome on the
side — close (X) and the wrench. Right-click → Options is the same
dialog.

Options → Weather source picks the data provider (default OpenWeatherMap
2.5). Other choices: OpenWeatherMap One Call 3.0 and wttr.in. Paste a free 2.5 key for OpenWeatherMap; leave the key blank
for the no-key sources. Search and weather requests are async with an
8 second timeout, and use HTTPS when the PC has TLS 1.2. Dead World Weather Online / AddGadgets.com calls are
not used. weather.com is not used.

Radar view: Display -> View -> "Temperature + radar" shows the
temperature and icon on top with a radar map below (refreshes every 5
minutes). The small glass Radar / Details button at the bottom of the
gadget switches between the full meter and the radar view without
opening Settings; it sits in its own strip and covers nothing. Click the
radar for a big radar flyout, like the hourly forecast flyout. Radar
loop (Display tab) plays the past hour, pauses on now, then the next
hour's forecast where the source has one (yellow label). Times are the
location's local time.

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

Advanced features need TLS 1.2. At startup the gadget makes one HTTPS
test request (tile.openstreetmap.org) and remembers the answer until
Sidebar restarts. If it works: weather and search use HTTPS, the radar
map is OpenStreetMap, and the Canada / Germany / Japan radars are
available. If not, everything stays plain HTTP and the radar map is
Natural Earth coastlines and borders (built in) plus US county lines.

Sidebar uses Internet Explorer's networking (WinINet), so turn TLS 1.2
on for Windows and for IE, then restart Sidebar:
  Vista SP2 / Server 2008 SP2: install KB4019276 (TLS 1.1/1.2 for
    Server 2008 SP2; Vista SP2 takes the same package). Then set
    HKLM\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\
    Protocols\TLS 1.2\Client  DisabledByDefault=0, Enabled=1 (DWORD).
  Windows 7 SP1 / Server 2008 R2 SP1: TLS 1.2 is built in; no update
    needed for the gadget. IE11 has it on. KB3140245 (WinHTTP
    DefaultSecureProtocols) is only for other WinHTTP programs.
  IE: Internet Options -> Advanced -> Use TLS 1.2, or set
    HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings
    SecureProtocols = 0xA80 (DWORD).
  Keep root certificates current through Windows Update.

Radar data: NOAA / Iowa Environmental Mesonet, Environment and Climate
Change Canada, Deutscher Wetterdienst, Japan Meteorological Agency,
RainViewer, OpenWeatherMap. Maps: (c) OpenStreetMap contributors;
Natural Earth (public domain).

Weather and moon pictures are Stardock's 2003 glossy 128x128 PNG set
(© 2003 Stardock Corporation, http://www.stardock.com). permission.txt
must stay with the gadget. Icons that stamp WINDY, FOG, HAZE, SMOKE,
DUST, FRIGID, HOT!, ICY, or N/A on the art are not included; those
conditions use a nearby unlabeled picture instead.
