# Weather Meter 1.9

Vista / Windows 7 Sidebar gadget. Current weather, forecast flyout, sun/moon, original 1.7 look.

**Original app:** Weather Meter 1.7 by **Chaw Keat / [AddGadgets.com](http://addgadgets.com)** (2007–2013).

**This fix:** written with **AI (Grok in Cursor)** in 2026 for Winman486. The old weather servers are dead; this talks to live ones instead.

Not the built-in Windows weather gadget.

![Weather Meter on Windows Vista](screenshot.png)

## Fixes

- Dead World Weather Online / AddGadgets.com APIs replaced with **OpenWeatherMap 2.5** (default), One Call 3.0, and **wttr.in**
- Locked to IE7 mode so the original face, VML, and Sidebar wrench still work on Vista
- Facebook / Twitter / PayPal chrome removed
- US defaults: °F, mph, miles, inHg
- Search and weather requests are async, 8 second timeout

## Install

Double-click `Weather_Meter_1.9.gadget`, or copy `Weather_Meter.Gadget` into:

`%LOCALAPPDATA%\Microsoft\Windows Sidebar\Gadgets\`

Remove any older Weather Meter from the Sidebar first.

Hover the gadget for the X / wrench. OpenWeatherMap 2.5 needs a [free key](https://openweathermap.org/api). Leave the key blank to use wttr.in.

Weather icons © 2003 [Stardock](http://www.stardock.com). Keep `permission.txt` with the gadget.
