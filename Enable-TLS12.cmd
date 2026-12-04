@echo off
setlocal
rem Enable-TLS12.cmd - turn on TLS 1.1 / 1.2 for Internet Explorer (WinINet), which
rem Windows Sidebar gadgets use. For Weather Meter 1.9's HTTPS / advanced radar mode.
rem Windows Vista SP2, Server 2008 SP2, Windows 7 SP1, Server 2008 R2 SP1.
rem
rem   Enable-TLS12.cmd          enable (run as administrator to also set the machine-wide keys)
rem   Enable-TLS12.cmd /undo    put this user's IE setting back to TLS 1.0 only
rem
rem Values: SecureProtocols 0xA80 = TLS 1.0 + TLS 1.1 + TLS 1.2 (SSL 3.0 off).

set "IEKEY=HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings"
set "SCH=HKLM\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols"

set "SSKEY=HKCU\Software\LSC\SecondSystem"
set "SBEXE=%ProgramFiles%\Windows Sidebar\sidebar.exe"

rem --- Windows version: 6.0 = Vista / Server 2008, 6.1 = Windows 7 / Server 2008 R2
set "WINVER="
for /f "tokens=2 delims=[]" %%v in ('ver') do set "WINVER=%%v"
set "VISTA="
echo %WINVER% | find " 6.0." >nul && set "VISTA=1"

if /i "%~1"=="/undo" (
  reg add "%IEKEY%" /v SecureProtocols /t REG_DWORD /d 0x80 /f >nul
  echo This user's Internet Explorer is back to TLS 1.0 only.
  call :sidebarpassive
  goto restart
)

echo Weather Meter - enable TLS 1.2
echo.
echo Windows %WINVER%

rem --- per-user Internet Explorer setting (no admin needed); this is what Sidebar reads
reg add "%IEKEY%" /v SecureProtocols /t REG_DWORD /d 0xa80 /f >nul && echo [ok] Internet Explorer: TLS 1.0, 1.1 and 1.2 on for %USERNAME%

rem --- machine-wide keys need administrator rights
net session >nul 2>&1
if errorlevel 1 (
  echo [--] Not running as administrator: skipped the machine-wide settings.
  echo      On Vista / Server 2008, right-click this file and choose "Run as administrator" once.
  goto secondsystem
)
reg add "HKLM\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v SecureProtocols /t REG_DWORD /d 0xa80 /f >nul && echo [ok] Internet Explorer default for new users: TLS 1.0, 1.1 and 1.2
for %%p in ("TLS 1.1" "TLS 1.2") do (
  reg add "%SCH%\%%~p\Client" /v DisabledByDefault /t REG_DWORD /d 0 /f >nul
  reg add "%SCH%\%%~p\Client" /v Enabled /t REG_DWORD /d 1 /f >nul
  echo [ok] Windows SChannel: %%~p client enabled
)

:secondsystem
rem --- Second System (extended kernel for Vista) ships a modern TLS stack (mbedTLS) but its
rem     installer sets Sidebar to "Passive", so Sidebar keeps Vista's old cipher suites and
rem     servers like OpenStreetMap refuse it. Give Sidebar only the loader hook and the TLS
rem     redirect (config "SidebarTLS"), nothing else.
rem     Only on Vista / Server 2008. Windows 7 / Server 2008 R2 already have a TLS 1.2 stack
rem     that modern servers accept, so Sidebar there keeps Windows' own (native) TLS.
reg query "%SSKEY%" >nul 2>&1
if errorlevel 1 goto check
if not defined VISTA (
  echo [ok] Windows 7 or later: Sidebar keeps Windows' own TLS ^(Second System not used for it^)
  call :sidebarpassive
  goto check
)
reg add "%SSKEY%\SidebarTLS_Config" /ve /t REG_SZ /d "" /f >nul
reg add "%SSKEY%\SidebarTLS_Modulex64" /v ntdll.dll /t REG_SZ /d ntdlx.dll /f >nul
reg add "%SSKEY%\SidebarTLS_Modulex64" /v secur32.dll /t REG_SZ /d p_sec32.dll /f >nul
reg add "%SSKEY%\SidebarTLS_Modulex64" /v secur33.dll /t REG_SZ /d secur32.dll /f >nul
reg add "%SSKEY%" /v "%SBEXE%" /t REG_SZ /d SidebarTLS /f >nul && echo [ok] Second System found: Sidebar now uses its modern TLS. Undo: Enable-TLS12.cmd /undo

:check
rem --- Vista / Server 2008 need KB4019276 (or a later Server 2008 SP2 rollup) for TLS 1.2 at all
rem     Build 6003 only exists after the 2019 rollups, which already include TLS 1.2.
set "TLSKB="
echo %WINVER% | find " 6.0.6003" >nul && set "TLSKB=1"
if defined VISTA if not defined TLSKB (
  wmic qfe get hotfixid 2>nul | find /i "KB4019276" >nul && set "TLSKB=1"
)
if defined VISTA (
  if not defined TLSKB (
    echo.
    echo [!!] KB4019276 was not found. Vista SP2 / Server 2008 SP2 need it ^(or a later
    echo      Server 2008 SP2 monthly rollup^) before TLS 1.2 works. Get it from the
    echo      Microsoft Update Catalog, install it, reboot, then run this file again.
  ) else (
    echo [ok] TLS 1.2 update ^(KB4019276 or a later rollup^) is installed
  )
)

:restart
rem --- restart Windows Sidebar so the gadget runs its HTTPS check again
tasklist /fi "imagename eq sidebar.exe" 2>nul | find /i "sidebar.exe" >nul
if errorlevel 1 goto done
echo.
echo Restarting Windows Sidebar...
taskkill /im sidebar.exe /f >nul 2>&1
ping -n 3 127.0.0.1 >nul
start "" "%ProgramFiles%\Windows Sidebar\sidebar.exe"

:done
echo.
echo Done. If a setting changed above, Weather Meter now uses HTTPS and the
echo OpenStreetMap radar map (and the Canada / Germany / Japan radars).
echo Some Windows versions only apply the SChannel change after a reboot.
if /i not "%~1"=="/quiet" pause
endlocal
goto :eof

:sidebarpassive
rem --- put Sidebar back to Passive in Second System, but only if this script set it (SidebarTLS)
reg query "%SSKEY%" /v "%SBEXE%" 2>nul | find /i "SidebarTLS" >nul
if errorlevel 1 goto :eof
reg add "%SSKEY%" /v "%SBEXE%" /t REG_SZ /d Passive /f >nul && echo Second System: Sidebar is back to Passive.
goto :eof
