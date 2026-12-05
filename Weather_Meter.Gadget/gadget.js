nsp='Old browser!';dl=document.layers;oe=window.opera?1:0;da=document.all&&!oe;ge=document.getElementById;ws=window.sidebar?true:false;tN=navigator.userAgent.toLowerCase();izN=tN.indexOf('netscape')>=0?true:false;zis=tN.indexOf('msie 7')>=0?true:false;zis8=tN.indexOf('msie 8')>=0?true:false;zis|=zis8;if(ws&&!izN){quogl='iuy'};var msg='';
function nem(){return true};window.onerror = nem;zOF=window.location.protocol.indexOf("file")!=-1?true:false;i7f=zis&&!zOF?true:false;System.Gadget.settingsUI = "settings.html"; System.Gadget.onShowSettings = onShowSettings; System.Gadget.onSettingsClosed = onSettingsClosed; var size = 1; var stime; var sloadTimeOS; var sloadMoon; var sizeUpdate = 0; var sizeError = 2; var weatherIconName=''; var winddirDegree = 'N'; var sizeLine = new Array(); var maxVal = ''; var maxHist = 30; var sentHist = new Array(); for (var i=0; i<maxHist; i++){sentHist[i]=0;} var pressurepath=''; var loadtime=1; var pressureVal='0'; var loadTimeOS=1; var loadMoon=1; var timeData=0; var setErrorTime=1; var sunTop=0; var sunPos=0; var sunRiseDate=null; var sunSetDate=null; var O=document.getElementById; var flyoutHours=[]; var flyoutDate=""; try{ if (window.XMLHttpRequest){xmlhttp=new XMLHttpRequest();} else{xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");} } catch (err){xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");}  
function onLoad() { var Startup = System.Gadget.Settings.read ("Startup"); if ( Startup == "1"){loadSettings();} else {loadfilesettings();} }  
function onShowSettings() { clearTimeout(stime); clearTimeout(radarTimer); radarStop(); clearTimeout(sloadTimeOS); clearTimeout(sloadMoon); }  
function onSettingsClosed() { loadTimeOS=1; loadMoon=1; loadSettings(); }  
function loadSettings() { wid = System.Gadget.Settings.read("wid"); if ( wid != ""){} else { wid = ""; }  size = System.Gadget.Settings.read("size"); if ( size != "") ; else size = "1"; if (size <= "4") ; else size = "4";  settimer = System.Gadget.Settings.read("settimer"); if ( settimer != "") ; else settimer = "60";  temperatureFor = System.Gadget.Settings.read("temperatureFor"); if ( temperatureFor != "") ; else temperatureFor = "2";  visibilityFor = System.Gadget.Settings.read("visibilityFor"); if ( visibilityFor != "") ; else visibilityFor = "2";  pressureFor = System.Gadget.Settings.read("pressureFor"); if ( pressureFor != "") ; else pressureFor = "4";  windSpeedFor = System.Gadget.Settings.read("windSpeedFor"); if ( windSpeedFor != "") ; else windSpeedFor = "2";  precipitationFor = System.Gadget.Settings.read("precipitationFor"); if ( precipitationFor != "") ; else precipitationFor = "2";  timeFor = System.Gadget.Settings.read("timeFor"); if ( timeFor != "") ; else timeFor = "1";  showWeatherDesc = System.Gadget.Settings.read("showWeatherDesc"); if ( showWeatherDesc != "") ; else showWeatherDesc = "1";  showCityName = System.Gadget.Settings.read("showCityName"); if ( showCityName != "") ; else showCityName = "1";  showHumidity = System.Gadget.Settings.read("showHumidity"); if ( showHumidity != "") ; else showHumidity = "1";  showVisibility = System.Gadget.Settings.read("showVisibility"); if ( showVisibility != "") ; else showVisibility = "1";  showPressure = System.Gadget.Settings.read("showPressure"); if ( showPressure != "") ; else showPressure = "1";  showWindSpeed = System.Gadget.Settings.read("showWindSpeed"); if ( showWindSpeed != "") ; else showWindSpeed = "1";  showcloudcover = System.Gadget.Settings.read("showcloudcover"); if ( showcloudcover != "") ; else showcloudcover = "1";  showPrecip = System.Gadget.Settings.read("showPrecip"); if ( showPrecip != "") ; else showPrecip = "1";  showSun = System.Gadget.Settings.read("showSun"); if ( showSun != "") ; else showSun = "1";  showDayLength = System.Gadget.Settings.read("showDayLength"); if ( showDayLength != "") ; else showDayLength = "1";  showMoon = System.Gadget.Settings.read("showMoon"); if ( showMoon != "") ; else showMoon = "1";  showMoonPhase = System.Gadget.Settings.read("showMoonPhase"); if ( showMoonPhase != "") ; else showMoonPhase = "1";  showLastUpdate = System.Gadget.Settings.read("showLastUpdate"); if ( showLastUpdate != "") ; else showLastUpdate = "1";  backg = System.Gadget.Settings.read("backg"); if ( backg != "") ; else backg = "#080808"; fixBackg = System.Gadget.Settings.read("fixBackg"); if (fixBackg != "") sBackg = fixBackg ; else sBackg = backg;  title = System.Gadget.Settings.read("title"); if ( title != "") ; else title = "#ffffff"; fixTitle = System.Gadget.Settings.read("fixTitle"); if (fixTitle != "") sTitle = fixTitle ; else sTitle = title;  temperatureC = System.Gadget.Settings.read("temperatureC"); if ( temperatureC != "") ; else temperatureC = "#90EE90"; fixtemperatureC = System.Gadget.Settings.read("fixtemperatureC"); if (fixtemperatureC != "") stemperatureC = fixtemperatureC ; else stemperatureC = temperatureC;  tempMinMaxC = System.Gadget.Settings.read("tempMinMaxC"); if ( tempMinMaxC != "") ; else tempMinMaxC = "#87CEFA"; fixtempMinMaxC = System.Gadget.Settings.read("fixtempMinMaxC"); if (fixtempMinMaxC != "") stempMinMaxC = fixtempMinMaxC ; else stempMinMaxC = tempMinMaxC;  feelsLikeC = System.Gadget.Settings.read("feelsLikeC");  if ( feelsLikeC != "") ; else feelsLikeC = "#87CEFA"; fixfeelsLikeC = System.Gadget.Settings.read("fixfeelsLikeC"); if (fixfeelsLikeC != "") sfeelsLikeC = fixfeelsLikeC ; else sfeelsLikeC = feelsLikeC;  weatherDescC = System.Gadget.Settings.read("weatherDescC"); if ( weatherDescC != "") ; else weatherDescC = "#FFF62A"; fixweatherDescC = System.Gadget.Settings.read("fixweatherDescC"); if (fixweatherDescC != "") sweatherDescC = fixweatherDescC ; else sweatherDescC = weatherDescC;  cityNameC = System.Gadget.Settings.read("cityNameC"); if ( cityNameC != "") ; else cityNameC = "#FFF62A"; fixcityNameC = System.Gadget.Settings.read("fixcityNameC"); if (fixcityNameC != "") scityNameC = fixcityNameC ; else scityNameC = cityNameC;  humidityC = System.Gadget.Settings.read("humidityC"); if ( humidityC != "") ; else humidityC = "#FFCC00"; fixhumidityC = System.Gadget.Settings.read("fixhumidityC"); if (fixhumidityC != "") shumidityC = fixhumidityC ; else shumidityC = humidityC;  visibilityC = System.Gadget.Settings.read("visibilityC"); if ( visibilityC != "") ; else visibilityC = "#EC7527"; fixvisibilityC = System.Gadget.Settings.read("fixvisibilityC"); if (fixvisibilityC != "") svisibilityC = fixvisibilityC ; else svisibilityC = visibilityC;  pressureC = System.Gadget.Settings.read("pressureC"); if ( pressureC != "") ; else pressureC = "#E2003B"; fixpressureC = System.Gadget.Settings.read("fixpressureC"); if (fixpressureC != "") spressureC = fixpressureC ; else spressureC = pressureC;  windSpeedC = System.Gadget.Settings.read("windSpeedC"); if ( windSpeedC != "") ; else windSpeedC = "#D7007A"; fixwindSpeedC = System.Gadget.Settings.read("fixwindSpeedC"); if (fixwindSpeedC != "") swindSpeedC = fixwindSpeedC ; else swindSpeedC = windSpeedC;  cloudcoverC = System.Gadget.Settings.read("cloudcoverC"); if ( cloudcoverC != "") ; else cloudcoverC = "#AE3288"; fixcloudcoverC = System.Gadget.Settings.read("fixcloudcoverC"); if (fixcloudcoverC != "") scloudcoverC = fixcloudcoverC ; else scloudcoverC = cloudcoverC;  precipC = System.Gadget.Settings.read("precipC"); if ( precipC != "") ; else precipC = "#894B94"; fixprecipC = System.Gadget.Settings.read("fixprecipC"); if (fixprecipC != "") sprecipC = fixprecipC ; else sprecipC = precipC;  sunriseC = System.Gadget.Settings.read("sunriseC"); if ( sunriseC != "") ; else sunriseC = "#FFCC00"; fixsunriseC = System.Gadget.Settings.read("fixsunriseC"); if (fixsunriseC != "") ssunriseC = fixsunriseC ; else ssunriseC = sunriseC;  sunsetC = System.Gadget.Settings.read("sunsetC"); if ( sunsetC != "") ; else sunsetC = "#FFCC00"; fixsunsetC = System.Gadget.Settings.read("fixsunsetC"); if (fixsunsetC != "") ssunsetC = fixsunsetC ; else ssunsetC = sunsetC;  daylenghtC = System.Gadget.Settings.read("daylenghtC"); if ( daylenghtC != "") ; else daylenghtC = "#FFCC00"; fixdaylenghtC = System.Gadget.Settings.read("fixdaylenghtC"); if (fixdaylenghtC != "") sdaylenghtC = fixdaylenghtC ; else sdaylenghtC = daylenghtC;  moonriseC = System.Gadget.Settings.read("moonriseC"); if ( moonriseC != "") ; else moonriseC = "#90EE90"; fixmoonriseC = System.Gadget.Settings.read("fixmoonriseC"); if (fixmoonriseC != "") smoonriseC = fixmoonriseC ; else smoonriseC = moonriseC;  moonsetC = System.Gadget.Settings.read("moonsetC"); if ( moonsetC != "") ; else moonsetC = "#90EE90"; fixmoonsetC = System.Gadget.Settings.read("fixmoonsetC"); if (fixmoonsetC != "") smoonsetC = fixmoonsetC ; else smoonsetC = moonsetC;  moonphaseC = System.Gadget.Settings.read("moonphaseC"); if ( moonphaseC != "") ; else moonphaseC = "#90EE90"; fixmoonphaseC = System.Gadget.Settings.read("fixmoonphaseC"); if (fixmoonphaseC != "") smoonphaseC = fixmoonphaseC ; else smoonphaseC = moonphaseC;  lastupdateC = System.Gadget.Settings.read("lastupdateC"); if ( lastupdateC != "") ; else lastupdateC = "#87CEFA"; fixlastupdateC = System.Gadget.Settings.read("fixlastupdateC"); if (fixlastupdateC != "") slastupdateC = fixlastupdateC ; else slastupdateC = lastupdateC;  weatherSource = System.Gadget.Settings.read("weatherSource"); if ( weatherSource != "") ; else weatherSource = "owm-free"; if (weatherSource == "metno" || weatherSource == "open-meteo") weatherSource = "wttr";  apiKey = System.Gadget.Settings.read("apiKey"); if ( apiKey != "") ; else apiKey = "";  viewMode = System.Gadget.Settings.read("viewMode"); if (viewMode != "2") viewMode = "1";  radarSource = System.Gadget.Settings.read("radarSource"); if (!/^(owm|noaa|rainviewer|eccc|dwd|jma)$/.test(radarSource)) radarSource = "auto";  radarZoom = System.Gadget.Settings.read("radarZoom"); if (radarZoom != "") ; else radarZoom = "7";  radarLoop = System.Gadget.Settings.read("radarLoop"); if (radarLoop != "2") radarLoop = "1";  radarKey = "";  getInfo(); sizeMode(); }  
function loadfilesettings(){ var fso = new ActiveXObject("Scripting.FileSystemObject"); var inifilename = System.Environment.getEnvironmentVariable("APPDATA") + "\\" + System.Gadget.name + "_Settings.ini"; try { var inifile = fso.OpenTextFile(inifilename, 1); try { var tmp = inifile.ReadLine(); tmp = inifile.ReadLine(); if (tmp != ";v1") throw "old";  wid = inifile.ReadLine(); System.Gadget.Settings.write("wid", wid); wName = inifile.ReadLine(); System.Gadget.Settings.write("wName", wName); fixsize = inifile.ReadLine(); System.Gadget.Settings.write("fixsize", fixsize); ssize = inifile.ReadLine(); System.Gadget.Settings.write("ssize", ssize); size = inifile.ReadLine(); System.Gadget.Settings.write("size", size); settimer = inifile.ReadLine(); System.Gadget.Settings.write("settimer", settimer); temperatureFor = inifile.ReadLine(); System.Gadget.Settings.write("temperatureFor", temperatureFor); windSpeedFor = inifile.ReadLine(); System.Gadget.Settings.write("windSpeedFor", windSpeedFor); inifile.ReadLine(); showWeatherDesc = inifile.ReadLine(); System.Gadget.Settings.write("showWeatherDesc", showWeatherDesc); showCityName = inifile.ReadLine(); System.Gadget.Settings.write("showCityName", showCityName); showHumidity = inifile.ReadLine(); System.Gadget.Settings.write("showHumidity", showHumidity); showVisibility = inifile.ReadLine(); System.Gadget.Settings.write("showVisibility", showVisibility); showPressure = inifile.ReadLine(); System.Gadget.Settings.write("showPressure", showPressure); showWindSpeed = inifile.ReadLine(); System.Gadget.Settings.write("showWindSpeed", showWindSpeed); showcloudcover = inifile.ReadLine(); System.Gadget.Settings.write("showcloudcover", showcloudcover); showPrecip = inifile.ReadLine(); System.Gadget.Settings.write("showPrecip", showPrecip); showSun = inifile.ReadLine(); System.Gadget.Settings.write("showSun", showSun); showMoon = inifile.ReadLine(); System.Gadget.Settings.write("showMoon", showMoon); showLastUpdate = inifile.ReadLine(); System.Gadget.Settings.write("showLastUpdate", showLastUpdate); backg = inifile.ReadLine(); System.Gadget.Settings.write("backg", backg); fixBackg = inifile.ReadLine(); System.Gadget.Settings.write("fixBackg", fixBackg); title = inifile.ReadLine(); System.Gadget.Settings.write("title", title); fixTitle = inifile.ReadLine(); System.Gadget.Settings.write("fixTitle", fixTitle); temperatureC = inifile.ReadLine(); System.Gadget.Settings.write("temperatureC", temperatureC); fixtemperatureC = inifile.ReadLine(); System.Gadget.Settings.write("fixtemperatureC", fixtemperatureC); tempMinMaxC = inifile.ReadLine(); System.Gadget.Settings.write("tempMinMaxC", tempMinMaxC); fixtempMinMaxC = inifile.ReadLine(); System.Gadget.Settings.write("fixtempMinMaxC", fixtempMinMaxC); feelsLikeC = inifile.ReadLine(); System.Gadget.Settings.write("feelsLikeC", feelsLikeC); fixfeelsLikeC = inifile.ReadLine(); System.Gadget.Settings.write("fixfeelsLikeC", fixfeelsLikeC); weatherDescC = inifile.ReadLine(); System.Gadget.Settings.write("weatherDescC", weatherDescC); fixweatherDescC = inifile.ReadLine(); System.Gadget.Settings.write("fixweatherDescC", fixweatherDescC); cityNameC = inifile.ReadLine(); System.Gadget.Settings.write("cityNameC", cityNameC); fixcityNameC = inifile.ReadLine(); System.Gadget.Settings.write("fixcityNameC", fixcityNameC); humidityC = inifile.ReadLine(); System.Gadget.Settings.write("humidityC", humidityC); fixhumidityC = inifile.ReadLine(); System.Gadget.Settings.write("fixhumidityC", fixhumidityC); visibilityC = inifile.ReadLine(); System.Gadget.Settings.write("visibilityC", visibilityC); fixvisibilityC = inifile.ReadLine(); System.Gadget.Settings.write("fixvisibilityC", fixvisibilityC); pressureC = inifile.ReadLine(); System.Gadget.Settings.write("pressureC", pressureC); fixpressureC = inifile.ReadLine(); System.Gadget.Settings.write("fixpressureC", fixpressureC); windSpeedC = inifile.ReadLine(); System.Gadget.Settings.write("windSpeedC", windSpeedC); fixwindSpeedC = inifile.ReadLine(); System.Gadget.Settings.write("fixwindSpeedC", fixwindSpeedC); cloudcoverC = inifile.ReadLine(); System.Gadget.Settings.write("cloudcoverC", cloudcoverC); fixcloudcoverC = inifile.ReadLine(); System.Gadget.Settings.write("fixcloudcoverC", fixcloudcoverC); precipC = inifile.ReadLine(); System.Gadget.Settings.write("precipC", precipC); fixprecipC = inifile.ReadLine(); System.Gadget.Settings.write("fixprecipC", fixprecipC); inifile.ReadLine(); inifile.ReadLine(); inifile.ReadLine(); inifile.ReadLine(); inifile.ReadLine(); inifile.ReadLine(); inifile.ReadLine(); inifile.ReadLine(); lastupdateC = inifile.ReadLine(); System.Gadget.Settings.write("lastupdateC", lastupdateC); fixlastupdateC = inifile.ReadLine(); System.Gadget.Settings.write("fixlastupdateC", fixlastupdateC); visibilityFor = inifile.ReadLine(); System.Gadget.Settings.write("visibilityFor", visibilityFor); pressureFor = inifile.ReadLine(); System.Gadget.Settings.write("pressureFor", pressureFor); precipitationFor = inifile.ReadLine(); System.Gadget.Settings.write("precipitationFor", precipitationFor); timeFor = inifile.ReadLine(); System.Gadget.Settings.write("timeFor", timeFor); showDayLength = inifile.ReadLine(); System.Gadget.Settings.write("showDayLength", showDayLength); showMoonPhase = inifile.ReadLine(); System.Gadget.Settings.write("showMoonPhase", showMoonPhase); sunriseC = inifile.ReadLine(); System.Gadget.Settings.write("sunriseC", sunriseC); fixsunriseC = inifile.ReadLine(); System.Gadget.Settings.write("fixsunriseC", fixsunriseC); sunsetC = inifile.ReadLine(); System.Gadget.Settings.write("sunsetC", sunsetC); fixsunsetC = inifile.ReadLine(); System.Gadget.Settings.write("fixsunsetC", fixsunsetC); daylenghtC = inifile.ReadLine(); System.Gadget.Settings.write("daylenghtC", daylenghtC); fixdaylenghtC = inifile.ReadLine(); System.Gadget.Settings.write("fixdaylenghtC", fixdaylenghtC); moonriseC = inifile.ReadLine(); System.Gadget.Settings.write("moonriseC", moonriseC); fixmoonriseC = inifile.ReadLine(); System.Gadget.Settings.write("fixmoonriseC", fixmoonriseC); moonsetC = inifile.ReadLine(); System.Gadget.Settings.write("moonsetC", moonsetC); fixmoonsetC = inifile.ReadLine(); System.Gadget.Settings.write("fixmoonsetC", fixmoonsetC); moonphaseC = inifile.ReadLine(); System.Gadget.Settings.write("moonphaseC", moonphaseC); fixmoonphaseC = inifile.ReadLine(); System.Gadget.Settings.write("fixmoonphaseC", fixmoonphaseC); } finally { inifile.Close(); } } catch (err) {} var Startup = 1; System.Gadget.Settings.write("Startup", Startup); loadSettings(); }  
function wxProto() { return radarHttpsOk ? "https://" : "http://"; }
// Hosts whose HTTPS failed this session (e.g. TLS 1.2 without the cipher suites they need): use HTTP for them.
var wxHttpOnly = {};
function wxHost(url) { var m = String(url).match(/^https?:\/\/([^\/?#]+)/i); return m ? m[1].toLowerCase() : ""; }
function wxProtoFor(host) { return (radarHttpsOk && !wxHttpOnly[String(host).toLowerCase()]) ? "https://" : "http://"; }
var locShiftMs = 0;
function getInfo() { radarProbeHttps(getInfo2); }
function getInfo2() {
  d = new Date();
  clearTimeout(stime);
  stime = setTimeout("getInfo()", (settimer || 60) * 60000);
  stampLastUpdate();
  weatherSource = System.Gadget.Settings.read("weatherSource");
  if (weatherSource != "") ; else weatherSource = "owm-free";
  apiKey = System.Gadget.Settings.read("apiKey");
  if (apiKey != "") ; else apiKey = "";
  wName = System.Gadget.Settings.read("wName");
  if (!wid) { showWxError("Set a location in Options"); return; }
  var latlon = String(wid).match(/^(-?\d+\.?\d*)\s*,\s*(-?\d+\.?\d*)$/);
  if (latlon) { fetchBySource(latlon[1], latlon[2], wName || wid); return; }
  geocodeName(String(wid).split(",")[0], function (lat, lon, label) {
    if (lat == null) { showWxError("Location not found"); return; }
    fetchBySource(lat, lon, label || wName || wid);
  });
}
function geocodeName(q, cb) {
  var url;
  if (weatherSource != "wttr" && apiKey) {
    url = wxProto() + "api.openweathermap.org/geo/1.0/direct?q=" + encodeURIComponent(q) + "&limit=1&appid=" + encodeURIComponent(apiKey);
  } else {
    url = wxProto() + "wttr.in/" + encodeURIComponent(q) + "?format=j1";
  }
  httpGetAsync(url, function (ok, txt) {
    var j = ok ? parseJSON(txt) : null;
    var r = geocodeFirst(j, q);
    if (!r) { cb(null, null, ""); return; }
    cb(r.lat, r.lon, r.label);
  });
}
function geocodeFirst(j, q) {
  if (!j) return null;
  if (j.results && j.results[0]) {
    var r = j.results[0];
    return { lat: r.latitude, lon: r.longitude, label: (r.name || q) + (r.admin1 ? ", " + r.admin1 : "") + (r.country ? ", " + r.country : "") };
  }
  if (j[0] && (j[0].lat != null || j[0].latitude != null)) {
    var o = j[0];
    return { lat: (o.lat != null) ? o.lat : o.latitude, lon: (o.lon != null) ? o.lon : o.longitude, label: (o.name || q) + (o.state ? ", " + o.state : "") + (o.country ? ", " + o.country : "") };
  }
  var na = j.nearest_area && j.nearest_area[0];
  if (!na) return null;
  var nm = (na.areaName && na.areaName[0]) ? na.areaName[0].value : q;
  var rg = (na.region && na.region[0]) ? na.region[0].value : "";
  var co = (na.country && na.country[0]) ? na.country[0].value : "";
  return { lat: na.latitude, lon: na.longitude, label: nm + (rg ? ", " + rg : "") + (co ? ", " + co : "") };
}
function fetchBySource(lat, lon, label) {
  radarLat = parseFloat(lat); radarLon = parseFloat(lon);
  drawRadar(true);
  var src = weatherSource;
  if ((src == "owm-free" || src == "owm-onecall") && !apiKey) src = "wttr";
  if (src == "owm-free") { fetchOwm25(lat, lon, label); return; }
  if (src == "owm-onecall") { fetchOwmOneCall(lat, lon, label); return; }
  if (src == "nws") { fetchNws(lat, lon, label); return; }
  fetchWttr(lat, lon, label);
}
function fetchOwm25(lat, lon, label) {
  if (!apiKey) { showWxError("Paste an OpenWeatherMap 2.5 key in Options"); return; }
  var key = encodeURIComponent(apiKey);
  var cur = wxProto() + "api.openweathermap.org/data/2.5/weather?lat=" + lat + "&lon=" + lon + "&appid=" + key + "&units=metric";
  var fc = wxProto() + "api.openweathermap.org/data/2.5/forecast?lat=" + lat + "&lon=" + lon + "&appid=" + key + "&units=metric";
  httpGetAsync(cur, function (ok, txt, st) {
    if (st == 401) { showWxError("OpenWeatherMap rejected the key"); return; }
    if (!ok) { showWxError("No Connection"); return; }
    var j = parseJSON(txt);
    if (!j || !j.main) { showWxError("No Connection"); return; }
    if (j.timezone != null) locShiftMs = j.timezone * 1000 + new Date().getTimezoneOffset() * 60000;
    var w = owmCurrentToWx(j, label);
    httpGetAsync(fc, function (ok2, txt2) {
      if (ok2) {
        var f = parseJSON(txt2);
        var days = groupOwmForecast(f);
        if (days.length) { w.hiC = days[0].maxC; w.loC = days[0].minC; }
        w.hours = hoursFromOwmList(f);
      }
      paintWx(w);
    });
  });
}
function fetchOwmOneCall(lat, lon, label) {
  if (!apiKey) { showWxError("Paste an OpenWeatherMap One Call key in Options"); return; }
  var url = "https://api.openweathermap.org/data/3.0/onecall?lat=" + lat + "&lon=" + lon +
    "&appid=" + encodeURIComponent(apiKey) + "&units=metric&exclude=minutely,alerts";
  httpGetAsync(url, function (ok, txt, st) {
    if (st == 401) { showWxError("One Call 3.0 rejected the key (use 2.5)"); return; }
    if (!ok) { showWxError("No Connection"); return; }
    var j = parseJSON(txt);
    if (!j || !j.current) { showWxError("No Connection"); return; }
    if (j.timezone_offset != null) locShiftMs = j.timezone_offset * 1000 + new Date().getTimezoneOffset() * 60000;
    var cur = j.current, d0 = (j.daily && j.daily[0]) ? j.daily[0] : null;
    paintWx({
      tempC: cur.temp, feelsC: cur.feels_like,
      hiC: d0 ? d0.temp.max : cur.temp, loC: d0 ? d0.temp.min : cur.temp,
      desc: (cur.weather && cur.weather[0]) ? cur.weather[0].description : "",
      city: label || wid, humidity: cur.humidity, visM: cur.visibility,
      pressureHpa: cur.pressure, windMs: cur.wind_speed, windDeg: cur.wind_deg,
      clouds: cur.clouds,
      precipMm: (cur.rain && cur.rain["1h"]) ? cur.rain["1h"] : ((cur.snow && cur.snow["1h"]) ? cur.snow["1h"] : 0),
      sunrise: cur.sunrise ? new Date(cur.sunrise * 1000 + locShiftMs) : null,
      sunset: cur.sunset ? new Date(cur.sunset * 1000 + locShiftMs) : null,
      moonrise: d0 && d0.moonrise ? new Date(d0.moonrise * 1000 + locShiftMs) : null,
      moonset: d0 && d0.moonset ? new Date(d0.moonset * 1000 + locShiftMs) : null,
      moonPhase: (d0 && d0.moon_phase != null) ? moonNameFromFrac(d0.moon_phase) : "",
      weatherCode: (cur.weather && cur.weather[0]) ? cur.weather[0].id : 800, wxKind: "owm",
      hours: hoursFromOwmOneCall(j), date: todayLabel()
    });
  });
}
function fetchWttr(lat, lon, label) {
  // wttr.in gives local times; ask it for the location's UTC offset first (format=%T -> 15:10:53+0900).
  httpGetAsync(wxProto() + "wttr.in/" + lat + "," + lon + "?format=%25T", function (ok, txt) {
    var m = ok ? String(txt).match(/\d{2}:\d{2}:\d{2}([+-])(\d{2})(\d{2})/) : null;  // plain text or HTML page
    if (m) {
      var offMin = (parseInt(m[2], 10) * 60 + parseInt(m[3], 10)) * (m[1] == "-" ? -1 : 1);
      locShiftMs = (offMin + new Date().getTimezoneOffset()) * 60000;
    }
    fetchWttrJ1(lat, lon, label);
  });
}
function fetchWttrJ1(lat, lon, label) {
  var url = wxProto() + "wttr.in/" + lat + "," + lon + "?format=j1";
  httpGetAsync(url, function (ok, txt) {
    if (!ok) { showWxError("No Connection"); return; }
    var j = parseJSON(txt);
    if (!j || !j.current_condition || !j.current_condition[0]) { showWxError("No Connection"); return; }
    var c = j.current_condition[0];
    var d0 = (j.weather && j.weather[0]) ? j.weather[0] : {};
    var ast = (d0.astronomy && d0.astronomy[0]) ? d0.astronomy[0] : {};
    var precip = parseFloat(c.precipMM);
    if (isNaN(precip)) precip = 0;
    if (d0.hourly) {
      var sum = 0;
      for (var hi = 0; hi < d0.hourly.length; hi++) {
        var hp = parseFloat(d0.hourly[hi].precipMM);
        if (!isNaN(hp)) sum += hp;
      }
      if (sum > precip) precip = sum;
    }
    paintWx({
      tempC: parseFloat(c.temp_C), feelsC: parseFloat(c.FeelsLikeC),
      hiC: parseFloat(d0.maxtempC != null ? d0.maxtempC : c.temp_C),
      loC: parseFloat(d0.mintempC != null ? d0.mintempC : c.temp_C),
      desc: (c.weatherDesc && c.weatherDesc[0]) ? c.weatherDesc[0].value : "",
      city: label || wid, humidity: parseFloat(c.humidity),
      visM: parseFloat(c.visibility) * 1000, pressureHpa: parseFloat(c.pressure),
      windMs: parseFloat(c.windspeedKmph) / 3.6, windDeg: parseFloat(c.winddirDegree),
      clouds: parseFloat(c.cloudcover), precipMm: precip,
      sunrise: ast.sunrise || null, sunset: ast.sunset || null,
      moonrise: ast.moonrise || null, moonset: ast.moonset || null,
      moonPhase: ast.moon_phase || "",
      weatherCode: c.weatherCode, wxKind: "wwo",
      hours: hoursFromWttr(d0), date: d0.date || todayLabel()
    });
  });
}
// --- NOAA / National Weather Service (api.weather.gov): US only, free, no key, HTTPS only.
// points -> hourly forecast + gridpoint data (sky, visibility, feels-like, rain amounts) + nearest station's latest observation.
// Outside the US (or if the API can't be reached) it falls back to OpenWeatherMap (with a key) or wttr.in.
var NWS = "https://api.weather.gov/";
function nwsFallback(lat, lon, label) {
  if (apiKey) fetchOwm25(lat, lon, label); else fetchWttr(lat, lon, label);
}
function isoMs(s) {
  var m = String(s || "").match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)(?::(\d\d))?(?:\.\d+)?(Z|([+-])(\d\d):?(\d\d))?/);
  if (!m) return NaN;
  var ms = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
  if (m[8]) ms -= (m[8] == "-" ? -1 : 1) * (+m[9] * 60 + +m[10]) * 60000;
  return ms;
}
function isoOffsetMin(s) {
  var m = String(s || "").match(/([+-])(\d\d):?(\d\d)$/);
  return m ? (m[1] == "-" ? -1 : 1) * (+m[2] * 60 + +m[3]) : null;
}
function isoDurH(d) {
  var m = String(d || "").match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?$/);
  return m ? (+(m[1] || 0)) * 24 + (+(m[2] || 0)) + (+(m[3] || 0)) / 60 : 1;
}
// Gridpoint series: [{validTime:"2026-12-04T00:00:00+00:00/PT6H", value:..}] -> [{s,e,h,v}]
function nwsSeries(grid, name) {
  var out = [], p = grid && grid.properties && grid.properties[name];
  if (!p || !p.values) return out;
  for (var i = 0; i < p.values.length; i++) {
    var parts = String(p.values[i].validTime).split("/");
    var s = isoMs(parts[0]), h = isoDurH(parts[1]);
    if (!isNaN(s)) out.push({ s: s, e: s + h * 3600000, h: h, v: p.values[i].value });
  }
  return out;
}
function nwsAt(series, ms) {
  for (var i = 0; i < series.length; i++) if (ms >= series[i].s && ms < series[i].e) return series[i].v;
  return null;
}
function nwsVal(o) { return (o && o.value != null && !isNaN(o.value)) ? o.value : null; }
function nwsWindMs(s) {   // "5 mph", "10 to 15 mph"
  var m = String(s || "").match(/(\d+)\s*(?:to\s*(\d+))?\s*(mph|km\/h)?/i);
  if (!m) return 0;
  var v = +(m[2] || m[1]);
  return (m[3] && /km/i.test(m[3])) ? v / 3.6 : v * 0.44704;
}
function nwsDirDeg(s) {
  var names = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  for (var i = 0; i < 16; i++) if (names[i] == String(s || "").toUpperCase()) return i * 22.5;
  return 0;
}
function nwsCloudPct(layers) {
  var map = { SKC: 0, CLR: 0, FEW: 20, SCT: 40, BKN: 75, OVC: 100, VV: 100 }, best = null;
  if (!layers || !layers.length) return null;
  for (var i = 0; i < layers.length; i++) {
    var v = map[String(layers[i].amount || "").toUpperCase()];
    if (v != null && (best == null || v > best)) best = v;
  }
  return best;
}
// Icon from the forecast text ("Patchy Fog", "Chance Rain Showers", "Light Snow"), else from the NWS
// icon URL ".../icons/land/night/rain_showers,40/bkn?size=small" (whose first part can be a low-chance rain).
function nwsIcon(url, text, night) {
  var m = String(url || "").match(/\/icons\/land\/(day|night)\/([a-z_]+)/i);
  if (night == null) night = m ? m[1] == "night" : isNightHint();
  var t = String(text || "").toLowerCase(), n = null;
  if (/thunder|t-storm/.test(t)) n = /chance|scattered|isolated/.test(t) ? (night ? 47 : 38) : 4;
  else if (/tornado|hurricane|tropical/.test(t)) n = 0;
  else if (/blizzard/.test(t)) n = 15;
  else if (/freezing|sleet|ice pellet/.test(t)) n = /snow/.test(t) ? 6 : (/sleet|ice pellet/.test(t) ? 18 : 6);
  else if (/snow/.test(t)) n = /rain/.test(t) ? 5 : 16;
  else if (/shower/.test(t)) n = 11;
  else if (/drizzle/.test(t)) n = 9;
  else if (/rain/.test(t)) n = 12;
  else if (/fog|mist|haze|smoke|dust/.test(t)) n = 26;
  else if (/overcast/.test(t) || /^cloudy/.test(t)) n = 26;
  else if (/mostly cloudy|considerable cloud/.test(t)) n = night ? 27 : 28;
  else if (/partly/.test(t)) n = night ? 29 : 30;
  else if (/mostly (sunny|clear)|few cloud/.test(t)) n = night ? 33 : 34;
  else if (/sunny|clear|fair/.test(t)) n = night ? 31 : 32;
  if (n != null) return wxFile(n);
  var k = m ? m[2].toLowerCase() : "";
  if (k == "skc" || k == "hot" || k == "cold" || k == "wind_skc") n = night ? 31 : 32;
  else if (k == "few" || k == "wind_few") n = night ? 33 : 34;
  else if (k == "sct" || k == "wind_sct") n = night ? 29 : 30;
  else if (k == "bkn" || k == "wind_bkn") n = night ? 27 : 28;
  else if (k == "ovc" || k == "wind_ovc" || k == "fog" || k == "haze" || k == "smoke" || k == "dust") n = 26;
  else if (k == "snow") n = 16;
  else if (k == "blizzard") n = 15;
  else if (k == "rain_snow") n = 5;
  else if (k == "sleet") n = 18;
  else if (k == "rain_sleet" || k == "snow_sleet" || k == "fzra" || k == "rain_fzra" || k == "snow_fzra") n = 6;
  else if (k == "rain") n = 12;
  else if (k == "rain_showers" || k == "rain_showers_hi") n = 11;
  else if (k == "tsra") n = 4;
  else if (k == "tsra_sct" || k == "tsra_hi") n = night ? 47 : 38;
  else if (k == "tornado" || k == "hurricane" || k == "tropical_storm") n = 0;
  else n = night ? 31 : 32;
  return wxFile(n);
}
// Sunrise / sunset (UTC ms) for a date, from the standard sunrise equation; null in polar day / night.
function sunTimesUtc(lat, lon, y, mo, d) {
  var rad = Math.PI / 180;
  var n = Date.UTC(y, mo, d, 12) / 86400000 + 2440587.5 - 2451545.0;
  var J = n + 0.0008 - lon / 360;
  var M = (357.5291 + 0.98560028 * J) % 360;
  var C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  var L = (M + C + 180 + 102.9372) % 360;
  var Jt = 2451545.0 + J + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  var sd = Math.sin(L * rad) * Math.sin(23.4397 * rad), cd = Math.cos(Math.asin(sd));
  var cw = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * sd) / (Math.cos(lat * rad) * cd);
  if (cw < -1 || cw > 1) return null;
  var w = Math.acos(cw) / rad / 360;
  return { rise: (Jt - w - 2440587.5) * 86400000, set: (Jt + w - 2440587.5) * 86400000 };
}
function fetchNws(lat, lon, label) {
  var la = Math.round(parseFloat(lat) * 10000) / 10000, lo = Math.round(parseFloat(lon) * 10000) / 10000;
  httpGetAsync(NWS + "points/" + la + "," + lo, function (ok, txt) {
    var pt = ok ? parseJSON(txt) : null;
    var pp = pt && pt.properties;
    if (!pp || !pp.forecastHourly) { nwsFallback(lat, lon, label); return; }   // not in the US, or no connection
    var rl = pp.relativeLocation && pp.relativeLocation.properties;
    var nm = label || (rl ? rl.city + ", " + rl.state : wid);
    var got = { hourly: null, grid: null, obs: null }, left = 3;
    function one() { if (--left == 0) nwsPaint(got, la, lo, nm, lat, lon, label); }
    httpGetAsync(pp.forecastHourly, function (o, t) { got.hourly = o ? parseJSON(t) : null; one(); });
    if (pp.forecastGridData) httpGetAsync(pp.forecastGridData, function (o, t) { got.grid = o ? parseJSON(t) : null; one(); }); else one();
    if (pp.observationStations) httpGetAsync(pp.observationStations + "?limit=1", function (o, t) {
      var st = o ? parseJSON(t) : null;
      var f = st && st.features && st.features[0];
      var id = f && f.properties && f.properties.stationIdentifier;
      if (!id) { one(); return; }
      httpGetAsync(NWS + "stations/" + id + "/observations/latest", function (o2, t2) { got.obs = o2 ? parseJSON(t2) : null; one(); });
    }); else one();
  });
}
// Moon altitude (radians, geometric) at UTC ms for lat/lon in degrees; low-precision lunar position.
function moonAlt(ms, lat, lon) {
  var rad = Math.PI / 180, d = ms / 86400000 + 2440587.5 - 2451545.0, e = 23.4397 * rad;
  var L = (218.316 + 13.176396 * d) * rad, M = (134.963 + 13.064993 * d) * rad, F = (93.272 + 13.229350 * d) * rad;
  var l = L + 6.289 * rad * Math.sin(M), b = 5.128 * rad * Math.sin(F);
  var ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
  var dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  var H = (280.16 + 360.9856235 * d + lon) * rad - ra, phi = lat * rad;
  return Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
}
// Moonrise / moonset (UTC ms) during the location's calendar day that starts at dayStartUtc; null if none that day.
function moonTimesUtc(lat, lon, dayStartUtc) {
  var h0 = 0.133 * Math.PI / 180, step = 600000, rise = null, set = null;
  var prev = moonAlt(dayStartUtc, lat, lon) - h0;
  for (var t = dayStartUtc + step; t <= dayStartUtc + 86400000; t += step) {
    var cur = moonAlt(t, lat, lon) - h0;
    if (prev < 0 && cur >= 0 && rise == null) rise = t - step + step * (-prev / (cur - prev));
    if (prev >= 0 && cur < 0 && set == null) set = t - step + step * (prev / (prev - cur));
    prev = cur;
  }
  return { rise: rise, set: set };
}
function nwsPaint(got, la, lo, nm, lat, lon, label) {
  var per = got.hourly && got.hourly.properties && got.hourly.properties.periods;
  if (!per || !per.length) { nwsFallback(lat, lon, label); return; }
  var off = isoOffsetMin(per[0].startTime);
  if (off != null) locShiftMs = (off + new Date().getTimezoneOffset()) * 60000;
  var g = got.grid;
  var sky = nwsSeries(g, "skyCover"), vis = nwsSeries(g, "visibility"), app = nwsSeries(g, "apparentTemperature");
  var gtmp = nwsSeries(g, "temperature");
  var qpf = nwsSeries(g, "quantitativePrecipitation");
  var now = new Date().getTime();
  var p0 = per[0], f2c = function (f) { return (f - 32) * 5 / 9; };
  // current conditions: nearest station if it reported in the last 2 hours, else this hour's forecast
  var ob = got.obs && got.obs.properties, obT = ob ? nwsVal(ob.temperature) : null;
  if (ob && (obT == null || now - isoMs(ob.timestamp) > 2 * 3600000)) ob = null;
  var tC = ob ? obT : f2c(p0.temperature);
  var feels = ob ? (nwsVal(ob.heatIndex) != null ? nwsVal(ob.heatIndex) : nwsVal(ob.windChill)) : null;
  if (feels == null) {   // no wind chill / heat index reported: forecast's feels-like difference, applied to the real temperature
    var fa = nwsAt(app, now), ft = nwsAt(gtmp, now);
    feels = (fa != null && ft != null) ? tC + (fa - ft) : tC;
  }
  var press = ob ? (nwsVal(ob.seaLevelPressure) != null ? nwsVal(ob.seaLevelPressure) : nwsVal(ob.barometricPressure)) : null;
  press = (press != null) ? press / 100 : (parseFloat(pressureVal) > 800 ? parseFloat(pressureVal) : 1013.25);
  var visM = ob ? nwsVal(ob.visibility) : null;
  if (visM == null) visM = nwsAt(vis, now);
  var clouds = ob ? nwsCloudPct(ob.cloudLayers) : null;
  if (clouds == null) clouds = nwsAt(sky, now);
  var hum = ob ? nwsVal(ob.relativeHumidity) : null;
  if (hum == null) hum = nwsVal(p0.relativeHumidity);
  var wMs = ob && nwsVal(ob.windSpeed) != null ? nwsVal(ob.windSpeed) / 3.6 : nwsWindMs(p0.windSpeed);
  var wDeg = ob && nwsVal(ob.windDirection) != null ? nwsVal(ob.windDirection) : nwsDirDeg(p0.windDirection);
  // today's high / low from the hourly forecast (location's calendar day), and today's rain total
  var today = new Date(now + locShiftMs).getDate(), hi = tC, lo2 = tC, rain = 0;
  for (var i = 0; i < per.length; i++) {
    var ms = isoMs(per[i].startTime);
    if (new Date(ms + locShiftMs).getDate() != today) break;
    var c = f2c(per[i].temperature);
    if (c > hi) hi = c;
    if (c < lo2) lo2 = c;
  }
  for (var q = 0; q < qpf.length; q++) {
    if (qpf[q].v && new Date(qpf[q].s + locShiftMs).getDate() == today) rain += qpf[q].v;
  }
  var lastHr = ob ? nwsVal(ob.precipitationLastHour) : null;
  if (lastHr != null && lastHr > rain) rain = lastHr;
  var ld = new Date(now + locShiftMs), st = sunTimesUtc(la, lo, ld.getFullYear(), ld.getMonth(), ld.getDate());
  // night by the sun at this place (NWS calls 6 AM "day" even before sunrise); null in polar day / night
  var nightAt = function (ms) {
    if (!st) return null;
    var day = 86400000, t = ((ms - st.rise) % day + day) % day;
    return t > (st.set - st.rise);
  };
  // hourly flyout: the next 8 hours
  var hours = [];
  for (var k = 0; k < per.length && hours.length < 8; k++) {
    var h = per[k], hs = isoMs(h.startTime);
    if (hs + 3600000 <= now) continue;
    var hc = f2c(h.temperature), ha = nwsAt(app, hs), hq = 0;
    for (var r = 0; r < qpf.length; r++) if (hs >= qpf[r].s && hs < qpf[r].e) { hq = (qpf[r].v || 0) / (qpf[r].h || 1); break; }
    var hv = nwsAt(vis, hs), hsk = nwsAt(sky, hs);
    hours.push(hourStub(new Date(hs + locShiftMs).getHours() * 100, hc, ha != null ? ha : hc,
      nwsVal(h.dewpoint) != null ? nwsVal(h.dewpoint) : hc, nwsVal(h.relativeHumidity),
      hv != null ? Math.round(hv / 100) / 10 : (visM != null ? Math.round(visM / 100) / 10 : 16), Math.round(press),
      nwsWindMs(h.windSpeed), Math.round(nwsDirDeg(h.windDirection)), hsk != null ? hsk : 0,
      Math.round(hq * 10) / 10, nwsVal(h.probabilityOfPrecipitation) || 0, h.shortForecast, nwsIcon(h.icon, h.shortForecast, nightAt(hs + 1800000))));
  }
  var w = {
    tempC: tC, feelsC: feels, hiC: hi, loC: lo2,
    desc: (ob && ob.textDescription) ? ob.textDescription : p0.shortForecast,
    city: nm, humidity: hum, visM: visM != null ? visM : 16093, pressureHpa: press,
    windMs: wMs, windDeg: wDeg, clouds: clouds != null ? clouds : 0, precipMm: rain,
    sunrise: st ? new Date(st.rise + locShiftMs) : null, sunset: st ? new Date(st.set + locShiftMs) : null,
    hours: hours, date: todayLabel(), sunCalc: true
  };
  paintWx(w);
  try { O("weatherIconImg").src = (ob && ob.textDescription) ? nwsIcon(ob.icon || p0.icon, ob.textDescription, nightAt(now)) : nwsIcon(p0.icon, p0.shortForecast, nightAt(now)); } catch (eI) {}
}
function owmCurrentToWx(j, label) {
  var rain = 0;
  if (j.rain) rain = j.rain["1h"] || j.rain["3h"] || 0;
  else if (j.snow) rain = j.snow["1h"] || j.snow["3h"] || 0;
  return {
    tempC: j.main.temp, feelsC: j.main.feels_like, hiC: j.main.temp_max, loC: j.main.temp_min,
    desc: (j.weather && j.weather[0]) ? j.weather[0].description : "",
    city: j.name || label || wid, humidity: j.main.humidity, visM: j.visibility,
    pressureHpa: j.main.pressure, windMs: j.wind ? j.wind.speed : 0, windDeg: j.wind ? j.wind.deg : 0,
    clouds: j.clouds ? j.clouds.all : 0, precipMm: rain,
    sunrise: j.sys && j.sys.sunrise ? new Date(j.sys.sunrise * 1000 + locShiftMs) : null,
    sunset: j.sys && j.sys.sunset ? new Date(j.sys.sunset * 1000 + locShiftMs) : null,
    weatherCode: (j.weather && j.weather[0]) ? j.weather[0].id : 800, wxKind: "owm",
    date: todayLabel()
  };
}
function groupOwmForecast(f) {
  var days = [], map = {};
  if (!f || !f.list) return days;
  for (var i = 0; i < f.list.length; i++) {
    var it = f.list[i];
    var day = String(it.dt_txt || "").substr(0, 10);
    if (!day) continue;
    if (!map[day]) { map[day] = { date: day, minC: it.main.temp, maxC: it.main.temp }; days.push(map[day]); }
    var d = map[day];
    if (it.main.temp < d.minC) d.minC = it.main.temp;
    if (it.main.temp > d.maxC) d.maxC = it.main.temp;
  }
  return days;
}
function errorMsg() { clearTimeout(stime); stime = setTimeout("getInfo()",setErrorTime*30000); if(setErrorTime>=120){setErrorTime=120;} else{setErrorTime=setErrorTime+1;} }  
function getMaxValue() { var max = 0; for (var i=0; i<maxHist; i++) { if (sentHist[i] > max) max = sentHist[i]; } return max; }  
function updateGraph() { var pressurepath = "m 0,8"; var ub = 0; max = getMaxValue();  try { for (var i=0; i<maxHist; i++) { ub = parseInt( 8 / (max / sentHist[i]) ) ; if (ub > 8) ub = 8;  pressurepath += "l " + parseInt(i+1) + "," +parseInt(8-(ub)); } } catch(err){}  pressurepath = pressurepath + " e"; pressuregraph.path= pressurepath; }  
function getTimeOS() { timeData = 0; allSun(); }
function getTimeOSURL(getURL) { xmlReq3 = new XMLHttpRequest(); xmlReq3.open("GET", getURL); xmlReq3.setRequestHeader("If-Modified-Since", "Sat, 1 Jan 2000 00:00:00 GMT"); xmlReq3.onreadystatechange = retrievedTime; xmlReq3.send(null);  }  
function retrievedTime() { if (xmlReq3.readyState == 4 && xmlReq3.status == 200) { timeData = parseInt(xmlReq3.responseText); allSun(); xmlReq3.abort(); xmlReq3 = null; } }  
function allSun() {
  if (!sunRiseDate || !sunSetDate || isNaN(sunRiseDate.getTime()) || isNaN(sunSetDate.getTime())) return;
  sunrised = sunRiseDate; sunsetd = sunSetDate;
  dayLen = ((sunsetd - sunrised) / 60000);
  var dl = new Date(sunsetd - sunrised);
  O("dayLength").innerHTML = "Day Length: " + dl.getUTCHours() + ":" + ((dl.getUTCMinutes() < 10) ? "0" + dl.getUTCMinutes() : dl.getUTCMinutes());
  var lt = new Date(new Date().getTime() + locShiftMs);
  sunPos = Math.round(((((lt.getHours() * 60) + lt.getMinutes()) - ((sunrised.getHours() * 60) + sunrised.getMinutes())) / (dayLen / 180)));
  if (sunPos <= 180 && sunPos >= 0) {
    O("sunDeg").style.right = parseInt(6 * size);
    O("sunDeg").innerHTML = sunPos + "&deg;";
    O("sunDir").style.visibility = (showSun == 1) ? "visible" : "hidden";
  } else {
    O("sunDeg").style.right = parseInt(8 * size);
    O("sunDeg").innerHTML = "N";
    O("sunDir").style.visibility = "hidden";
  }
  sunPosition();
}
function sunPosition() { if(sunPos<45){ sunPos2=sunPos*0.17; O('sunDir').style.top = parseInt(((sunTop*10)+59-sunPos2-(sunPos2/2.5))*size); O('sunDir').style.right = parseInt((sunPos2-(sunPos2/2.5)+2)*size); } else if(sunPos<90){ sunPos2=sunPos*0.17; O('sunDir').style.top = parseInt(((sunTop*10)+59-sunPos2-(((16-sunPos2)/2.5)))*size); O('sunDir').style.right = parseInt((sunPos2-((16-sunPos2)/2.5)+2)*size); } else if(sunPos<135){ sunPos2=sunPos*0.17; sunPos3=(sunPos-90)*0.17; O('sunDir').style.top = parseInt((sunPos3-(sunPos3/2)+(sunTop*10)+43)*size); O('sunDir').style.right = parseInt((sunPos2+((sunPos2-16)/2)+2)*size); } else if(sunPos<=180){ sunPos2=sunPos*0.17; sunPos3=(sunPos-90)*0.17; O('sunDir').style.top = parseInt((sunPos3-((16-sunPos3)/2.5)+(sunTop*10)+43)*size); O('sunDir').style.right = parseInt((sunPos2+((32-sunPos2)/1.5)+2)*size); } }  
function getMoon() {
  var syn = 29.53058867;
  var days = (new Date().getTime() / 86400000) - 10962.76;   // new moon 2000-01-06 18:14 UTC
  var frac = (days / syn) - Math.floor(days / syn);
  var name = "Waning Crescent";
  if (frac < 0.03 || frac > 0.97) name = "New Moon";
  else if (frac < 0.22) name = "Waxing Crescent";
  else if (frac < 0.28) name = "First Quarter";
  else if (frac < 0.47) name = "Waxing Gibbous";
  else if (frac < 0.53) name = "Full Moon";
  else if (frac < 0.72) name = "Waning Gibbous";
  else if (frac < 0.78) name = "Last Quarter";
  O("moonphase").innerHTML = name;
  return name;
}
function getMoonURL(getURL) { xmlReq2 = new XMLHttpRequest(); xmlReq2.open("GET", getURL); xmlReq2.setRequestHeader("If-Modified-Since", "Sat, 1 Jan 2000 00:00:00 GMT"); xmlReq2.onreadystatechange = retrievedMoon; xmlReq2.send(null); }  
function retrievedMoon() { if (xmlReq2.readyState == 4 && xmlReq2.status == 200) { moonData = xmlReq2.responseText; moon = moonData.split(","); O('moonphase').innerHTML = moon[0]; if(showMoon==1&&showMoonPhase==1){ O('moonImg').src = "http://addgadgets.com/weather_meter/moon50/"+moon[1]+".png"; O('moonImg').style.visibility = "visible"; } xmlReq2.abort(); xmlReq2 = null; } }  
var flyoutMode = "hourly";
function show_flyout() { openFlyout("hourly"); }
function show_radar_flyout() { openFlyout("radar"); }
function openFlyout(mode) {
  var wasMode = flyoutMode;
  flyoutMode = mode;
  if (System.Gadget.Flyout.show) {
    if (wasMode == mode) return;
    try { System.Gadget.Flyout.document.parentWindow.renderFlyout(); return; } catch (eF) {}
  }
  System.Gadget.Flyout.file = "flyout.html";
  System.Gadget.Flyout.show = true;
}  
function refreshButton() { clearTimeout(stime); clearTimeout(sloadTimeOS); clearTimeout(sloadMoon); loadTimeOS=1; loadMoon=1; getInfo(); }  
function paintWx(w) {
  var tc = w.tempC, feels = (w.feelsC != null) ? w.feelsC : tc;
  var hi = (w.hiC != null) ? w.hiC : tc;
  var lo = (w.loC != null) ? w.loC : tc;
  if (temperatureFor == 2) {
    O("temperature").innerHTML = Math.round(tc * 9 / 5 + 32) + "&deg;F";
    O("tempMinMax").innerHTML = "Hi: " + Math.round(hi * 9 / 5 + 32) + "&deg; Lo: " + Math.round(lo * 9 / 5 + 32) + "&deg;";
    O("feelsLike").innerHTML = "Feels Like: " + Math.round(feels * 9 / 5 + 32) + "&deg;";
  } else {
    O("temperature").innerHTML = Math.round(tc) + "&deg;C";
    O("tempMinMax").innerHTML = "Hi: " + Math.round(hi) + "&deg; Lo: " + Math.round(lo) + "&deg;";
    O("feelsLike").innerHTML = "Feels Like: " + Math.round(feels) + "&deg;";
  }
  O("weatherDesc").innerHTML = w.desc || "";
  O("cityName").innerHTML = w.city || wid;
  O("humidity").innerHTML = "Humidity: " + Math.round(w.humidity || 0) + "%";
  var visKm = (w.visM != null) ? (w.visM / 1000) : 0;
  if (visibilityFor == 1) O("visibility").innerHTML = "Visibility: " + visKm.toFixed(1) + "km";
  else O("visibility").innerHTML = "Visibility: " + (visKm * 0.6214).toFixed(2) + "mi";
  pressureVal = w.pressureHpa;
  if (pressureFor == 1) O("pressure").innerHTML = "Pressure: " + Math.round(pressureVal) + "hPa";
  else if (pressureFor == 2) O("pressure").innerHTML = "Pressure: " + Math.round(pressureVal) + "mbar";
  else if (pressureFor == 3) O("pressure").innerHTML = "Pressure: " + Math.round(pressureVal * 0.7500616827042) + "mmHg";
  else O("pressure").innerHTML = "Pressure: " + (pressureVal * 0.0295299830714).toFixed(2) + "inHg";
  var deg = w.windDeg || 0;
  winddirDegree = compass16(deg);
  O("arrowDir").src = winddirDegree + ".png";
  var ms = w.windMs || 0;
  if (windSpeedFor == 1) O("windSpeed").innerHTML = "Wind: " + (ms * 3.6).toFixed(0) + "km/h";
  else if (windSpeedFor == 2) O("windSpeed").innerHTML = "Wind: " + (ms * 2.23694).toFixed(0) + "mph";
  else if (windSpeedFor == 3) O("windSpeed").innerHTML = "Wind: " + ms.toFixed(1) + "m/s";
  else if (windSpeedFor == 4) O("windSpeed").innerHTML = "Wind: " + (ms * 3.28084).toFixed(0) + "ft/s";
  else O("windSpeed").innerHTML = "Wind: " + (ms * 1.94384).toFixed(0) + "kn";
  O("windDir").innerHTML = Math.round(deg) + "&deg; " + winddirDegree;
  O("cloudcover").innerHTML = "Cloud Cover: " + Math.round(w.clouds || 0) + "%";
  var precip = parseFloat(w.precipMm);
  if (isNaN(precip) || precip < 0) precip = 0;
  if (precipitationFor == 1) O("precip").innerHTML = "Precipitation: " + precip.toFixed(1) + "mm";
  else O("precip").innerHTML = "Precipitation: " + (precip / 25.4).toFixed(2) + "in";
  sunRiseDate = toDate(w.sunrise);
  sunSetDate = toDate(w.sunset);
  O("sunrise").innerHTML = "Sunrise: " + fmtClock(sunRiseDate);
  O("sunset").innerHTML = "Sunset: " + fmtClock(sunSetDate);
  if (!w.moonrise && !w.moonset && radarLat != null && !isNaN(radarLat)) {
    try {   // source has no moon times (NOAA / NWS, OpenWeatherMap 2.5): work them out for the location's day
      var lday = new Date(new Date().getTime() + locShiftMs);
      var offMs = locShiftMs - new Date().getTimezoneOffset() * 60000;
      var mt = moonTimesUtc(radarLat, radarLon, Date.UTC(lday.getFullYear(), lday.getMonth(), lday.getDate()) - offMs);
      if (mt.rise != null) w.moonrise = new Date(mt.rise + locShiftMs);
      if (mt.set != null) w.moonset = new Date(mt.set + locShiftMs);
    } catch (eMt) {}
  }
  var mr = toDate(w.moonrise);
  var ms2 = toDate(w.moonset);
  O("moonrise").innerHTML = "Moonrise: " + (mr ? fmtClock(mr) : "--");
  O("moonset").innerHTML = "Moonset: " + (ms2 ? fmtClock(ms2) : "--");
  flyoutHours = w.hours || [];
  flyoutDate = w.date || todayLabel();
  try {
    O("weatherIconImg").src = wxPng(w.weatherCode, isNightHint(), w.wxKind);
    O("weatherIconImg").style.visibility = "visible";
  } catch (eIc) {}
  try { allSun(); } catch (eSun) {}
  try {
    getMoon();
    if (w.moonPhase) O("moonphase").innerHTML = w.moonPhase;
  } catch (eMoon) {}
  setErrorTime = 1;
  if (sizeError == 1) { O("error").style.visibility = "hidden"; sizeError = 2; }
  try {
    if (maxVal == "") maxVal = pressureVal - 1;
    else if ((pressureVal - maxVal) < 0) {
      minVal = maxVal - pressureVal; maxVal = pressureVal;
      for (var i = 0; i < maxHist; i++) sentHist[i] = sentHist[i] + minVal;
    }
    if (sentHist.push(pressureVal - maxVal) > maxHist) sentHist.shift();
  } catch (err) {}
  updateGraph();
  sizeMode();
  try { showMoonIcon(O("moonphase").innerHTML); } catch (eMoonImg) {}
  usnoAstro(!!w.sunCalc);
}
// US Naval Observatory (aa.usno.navy.mil): moonrise / moonset and moon phase for any place in the world,
// plus sunrise / sunset for sources that have none (NOAA / NWS). First choice; when it can't be reached
// (HTTPS only) the source's own times or the gadget's calculation stay. One request per place per day.
var usnoCache = {};
function usnoAstro(sunToo) {
  if (radarLat == null || isNaN(radarLat)) return;
  var lday = new Date(new Date().getTime() + locShiftMs);
  var tz = Math.round(locShiftMs / 60000 - new Date().getTimezoneOffset()) / 60;
  var mo = lday.getMonth() + 1, dd = lday.getDate();
  var ds = lday.getFullYear() + "-" + (mo < 10 ? "0" : "") + mo + "-" + (dd < 10 ? "0" : "") + dd;
  var key = ds + "&coords=" + (Math.round(radarLat * 10000) / 10000) + "," + (Math.round(radarLon * 10000) / 10000) + "&tz=" + tz;
  if (usnoCache[key]) { usnoApply(usnoCache[key], lday, sunToo); return; }
  httpGetAsync("https://aa.usno.navy.mil/api/rstt/oneday?date=" + key, function (ok, txt) {
    var j = ok ? parseJSON(txt) : null;
    var d = j && j.properties && j.properties.data;
    if (!d || !d.moondata) return;
    usnoCache = {};
    usnoCache[key] = d;
    usnoApply(d, lday, sunToo);
  });
}
function usnoTime(list, phen, lday) {
  if (!list) return null;
  for (var i = 0; i < list.length; i++) {
    var m = (list[i].phen == phen) ? String(list[i].time || "").match(/^(\d{1,2}):(\d{2})/) : null;
    if (m) return new Date(lday.getFullYear(), lday.getMonth(), lday.getDate(), parseInt(m[1], 10), parseInt(m[2], 10), 0);
  }
  return null;
}
function usnoApply(d, lday, sunToo) {
  try {
    var mr = usnoTime(d.moondata, "Rise", lday), ms = usnoTime(d.moondata, "Set", lday);
    O("moonrise").innerHTML = "Moonrise: " + (mr ? fmtClock(mr) : "--");
    O("moonset").innerHTML = "Moonset: " + (ms ? fmtClock(ms) : "--");
    if (d.curphase) { O("moonphase").innerHTML = d.curphase; showMoonIcon(d.curphase); }
    if (sunToo) {
      var sr = usnoTime(d.sundata, "Rise", lday), ss = usnoTime(d.sundata, "Set", lday);
      if (sr && ss) {
        sunRiseDate = sr; sunSetDate = ss;
        O("sunrise").innerHTML = "Sunrise: " + fmtClock(sr);
        O("sunset").innerHTML = "Sunset: " + fmtClock(ss);
        allSun();
      }
    }
  } catch (e) {}
}
function toDate(v) {
  if (!v) return null;
  if (typeof v == "object" && typeof v.getTime == "function") {
    return isNaN(v.getTime()) ? null : v;
  }
  var s = String(v).replace(/^\s+|\s+$/g, "");
  if (!s || s == "--" || /^no moon/i.test(s)) return null;
  var iso = s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (iso) {
    var di = new Date();
    di.setFullYear(parseInt(iso[1], 10), parseInt(iso[2], 10) - 1, parseInt(iso[3], 10));
    di.setHours(parseInt(iso[4], 10), parseInt(iso[5], 10), parseInt(iso[6] || "0", 10), 0);
    return di;
  }
  var nativeDt = new Date(s);
  if (!isNaN(nativeDt.getTime()) && nativeDt.getFullYear() > 1970) return nativeDt;
  var m = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
  if (!m) return null;
  var h = parseInt(m[1], 10);
  var min = parseInt(m[2], 10);
  var ap = m[4] ? m[4].toUpperCase() : "";
  if (ap == "PM" && h < 12) h += 12;
  if (ap == "AM" && h == 12) h = 0;
  var d2 = new Date(new Date().getTime() + locShiftMs);
  d2.setHours(h, min, 0, 0);
  return d2;
}
function showWxError(msg) {
  O("error").innerHTML = msg;
  O("error").style.visibility = "visible";
  sizeError = 1;
  sizeMode();
  try {
    O("arrowDir").src = "N.png";
    O("arrowDir").style.visibility = "hidden";
    O("weatherIconImg").style.visibility = "hidden";
    O("moonImg").style.visibility = "hidden";
  } catch (eHide) {}
}
function stampLastUpdate() {
  if (timeFor == 1) {
    getHour = (d.getHours() < 13) ? d.getHours() : d.getHours() - 12;
    if (getHour == 0) getHour = 12;
    currentdate = ((getHour < 10) ? "0" + getHour : getHour) + ":" + ((d.getMinutes() < 10) ? "0" : "") + d.getMinutes() + ":" + ((d.getSeconds() < 10) ? "0" : "") + d.getSeconds() + " " + ((d.getHours() < 12) ? "AM" : "PM");
  } else {
    currentdate = ((d.getHours() < 10) ? "0" : "") + d.getHours() + ":" + ((d.getMinutes() < 10) ? "0" : "") + d.getMinutes() + ":" + ((d.getSeconds() < 10) ? "0" : "") + d.getSeconds();
  }
  O("lastupdate").innerHTML = "Last Update: " + currentdate;
}
function httpGetAsync(url, cb) {
  if (/^https:/i.test(url) && wxHttpOnly[wxHost(url)]) url = url.replace(/^https:/i, "http:");
  if (/^https:/i.test(url)) {
    // Try HTTPS; if the connection itself fails (no HTTP status), retry once over HTTP and remember the host.
    var inner = cb;
    cb = function (ok, txt, st) {
      if (ok || (st >= 100 && st < 600)) { inner(ok, txt, st); return; }
      wxHttpOnly[wxHost(url)] = true;
      httpGetPlain(url.replace(/^https:/i, "http:"), inner);
    };
  }
  httpGetPlain(url, cb);
}
function httpGetPlain(url, cb) {
  var x = null, done = false;
  try { x = new XMLHttpRequest(); } catch (e1) { try { x = new ActiveXObject("Microsoft.XMLHTTP"); } catch (e2) { cb(false, ""); return; } }
  var killer = setTimeout(function () {
    if (done) return;
    done = true;
    try { x.abort(); } catch (e3) {}
    cb(false, "");
  }, 8000);
  try {
    x.open("GET", url, true);
    try { x.setRequestHeader("User-Agent", "WeatherMeter/1.9.1 (Windows Sidebar)"); } catch (eUa) {}
    x.onreadystatechange = function () {
      if (x.readyState != 4 || done) return;
      done = true;
      clearTimeout(killer);
      var st = 0, tx = "";
      try { st = x.status; } catch (eS) {}
      try { tx = x.responseText || ""; } catch (eT) {}
      cb(st == 200, tx, st);
    };
    x.send();
  } catch (e4) {
    done = true;
    clearTimeout(killer);
    cb(false, "");
  }
}
function parseJSON(s) {
  if (!s) return null;
  try { if (window.JSON && JSON.parse) return JSON.parse(s); } catch (e) {}
  try { return eval("(" + s + ")"); } catch (e2) { return null; }
}
function compass16(deg) {
  var names = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  if (deg == null || isNaN(deg)) return "N";
  return names[Math.round(((deg % 360) + 360) % 360 / 22.5) % 16];
}
function fmtClock(dt) {
  if (!dt || isNaN(dt.getTime())) return "--";
  if (timeFor != 1) {
    var hh = dt.getHours(), mm = dt.getMinutes();
    return ((hh < 10) ? "0" : "") + hh + ":" + ((mm < 10) ? "0" : "") + mm;
  }
  var h = dt.getHours(), m = dt.getMinutes(), am = h >= 12 ? "PM" : "AM";
  h = h % 12; if (h == 0) h = 12;
  return h + ":" + ((m < 10) ? "0" : "") + m + " " + am;
}

function todayLabel() {
  var n = new Date();
  return (n.getMonth() + 1) + "/" + n.getDate() + "/" + n.getFullYear();
}
function isNightHint(timeHint) {
  if (timeHint === true) return true;
  if (timeHint === false) return false;
  if (timeHint != null && timeHint !== "") {
    var t = parseInt(timeHint, 10);
    if (!isNaN(t) && t >= 0 && t <= 2400) {
      var hr = (t >= 100) ? Math.floor(t / 100) : t;
      return hr < 6 || hr >= 18;
    }
  }
  if (sunRiseDate && sunSetDate && !isNaN(sunRiseDate.getTime()) && !isNaN(sunSetDate.getTime())) {
    var now = new Date(new Date().getTime() + locShiftMs);
    return now < sunRiseDate || now > sunSetDate;
  }
  var h = new Date(new Date().getTime() + locShiftMs).getHours();
  return h < 6 || h >= 18;
}
function wxFile(n) {
  n = parseInt(n, 10);
  if (isNaN(n) || n < 0) n = 32;
  if (n == 1 || n == 2 || n == 23 || n == 24) n = 26;
  else if (n == 7 || n == 8 || n == 10) n = 6;
  else if (n == 19 || n == 20 || n == 21 || n == 22) n = 26;
  else if (n == 25) n = 16;
  else if (n == 36) n = 32;
  if (n < 10) return "0" + n + ".png";
  return n + ".png";
}
function wxPng(code, night, kind) {
  if (night == null) night = isNightHint();
  if (kind == "owm") return wxFile(yahooFromOwm(code, night));
  if (kind == "wwo") return wxFile(yahooFromWwo(code, night));
  var c = parseInt(code, 10);
  if (isNaN(c)) return wxFile(night ? 31 : 32);
  if (c >= 800) return wxFile(yahooFromOwm(c, night));
  return wxFile(yahooFromWwo(c, night));
}
function yahooFromWwo(code, night) {
  var c = parseInt(code, 10);
  if (c == 113) return night ? 31 : 32;
  if (c == 116) return night ? 29 : 30;
  if (c == 119) return 26;
  if (c == 122) return night ? 27 : 28;
  if (c == 143 || c == 248 || c == 260) return 26;
  if (c == 176 || c == 263 || c == 266) return 9;
  if (c == 179) return 14;
  if (c == 182 || c == 185) return 6;
  if (c == 200) return 4;
  if (c == 227 || c == 230) return 16;
  if (c >= 281 && c <= 284) return 9;
  if (c == 293 || c == 296) return 11;
  if (c == 299 || c == 302 || c == 305 || c == 308 || c == 356 || c == 359) return 12;
  if (c == 311 || c == 314) return 6;
  if (c == 317 || c == 320 || c == 350 || c == 362 || c == 365 || c == 374 || c == 377) return 6;
  if (c == 323 || c == 326 || c == 368) return 14;
  if (c == 329 || c == 332 || c == 335 || c == 338 || c == 371) return 16;
  if (c == 353) return 11;
  if (c == 386 || c == 389) return 4;
  if (c == 392 || c == 395) return 16;
  return night ? 31 : 32;
}
function yahooFromOwm(code, night) {
  var c = parseInt(code, 10);
  if (c >= 200 && c < 300) return 4;
  if (c >= 300 && c < 400) return 9;
  if (c >= 500 && c < 600) {
    if (c == 511) return 6;
    if (c >= 520) return night ? 45 : 39;
    if (c >= 502) return 12;
    return 11;
  }
  if (c >= 600 && c < 700) {
    if (c >= 611 && c <= 616) return 6;
    if (c >= 620) return 14;
    return 16;
  }
  if (c >= 700 && c < 800) return 26;
  if (c == 800) return night ? 31 : 32;
  if (c == 801) return night ? 33 : 34;
  if (c == 802) return night ? 29 : 30;
  if (c == 803) return night ? 27 : 28;
  if (c == 804) return 26;
  return night ? 31 : 32;
}
function moonPng(phase) {
  var p = String(phase || "").toLowerCase();
  if (p.indexOf("new") >= 0) return "27.png";
  if (p.indexOf("crescent") >= 0) return "33.png";
  if (p.indexOf("quarter") >= 0) return "29.png";
  return "31.png";
}
function moonNameFromFrac(frac) {
  frac = parseFloat(frac);
  if (isNaN(frac)) return "";
  if (frac < 0.03 || frac > 0.97) return "New Moon";
  if (frac < 0.22) return "Waxing Crescent";
  if (frac < 0.28) return "First Quarter";
  if (frac < 0.47) return "Waxing Gibbous";
  if (frac < 0.53) return "Full Moon";
  if (frac < 0.72) return "Waning Gibbous";
  if (frac < 0.78) return "Last Quarter";
  return "Waning Crescent";
}
function showMoonIcon(phase) {
  try {
    if (showMoon == 1 && showMoonPhase == 1) {
      O("moonImg").src = moonPng(phase);
      O("moonImg").style.visibility = "visible";
    } else {
      O("moonImg").style.visibility = "hidden";
    }
  } catch (e) {}
}
function hourStub(time, tC, feelsC, dewC, hum, visKm, press, windMs, windDeg, clouds, precipMm, pop, desc, icon) {
  var tF = tC * 9 / 5 + 32;
  var feelsF = feelsC * 9 / 5 + 32;
  var dewF = dewC * 9 / 5 + 32;
  return {
    time: time,
    tempC: tC, tempF: tF,
    HeatIndexC: feelsC, HeatIndexF: feelsF,
    DewPointC: dewC, DewPointF: dewF,
    WindChillC: feelsC, WindChillF: feelsF,
    FeelsLikeC: feelsC, FeelsLikeF: feelsF,
    humidity: Math.round(hum || 0),
    visibility: visKm,
    pressure: press,
    windspeedKmph: (windMs || 0) * 3.6,
    windspeedMiles: (windMs || 0) * 2.23694,
    winddirDegree: windDeg || 0,
    winddir16Point: compass16(windDeg),
    cloudcover: Math.round(clouds || 0),
    chanceofrain: pop || 0,
    precipMM: precipMm || 0,
    weatherDesc: desc || "",
    icon: icon
  };
}
function hoursFromWttr(d0) {
  var out = [];
  if (!d0 || !d0.hourly) return out;
  var n = d0.hourly.length;
  if (n > 8) n = 8;
  for (var i = 0; i < n; i++) {
    var h = d0.hourly[i];
    var desc = (h.weatherDesc && h.weatherDesc[0]) ? h.weatherDesc[0].value : "";
    var night = isNightHint(h.time);
    out.push({
      time: h.time,
      tempC: parseFloat(h.tempC), tempF: parseFloat(h.tempF),
      HeatIndexC: parseFloat(h.HeatIndexC), HeatIndexF: parseFloat(h.HeatIndexF),
      DewPointC: parseFloat(h.DewPointC), DewPointF: parseFloat(h.DewPointF),
      WindChillC: parseFloat(h.WindChillC), WindChillF: parseFloat(h.WindChillF),
      FeelsLikeC: parseFloat(h.FeelsLikeC), FeelsLikeF: parseFloat(h.FeelsLikeF),
      humidity: h.humidity,
      visibility: h.visibility,
      pressure: h.pressure,
      windspeedKmph: h.windspeedKmph,
      windspeedMiles: h.windspeedMiles,
      winddirDegree: h.winddirDegree,
      winddir16Point: h.winddir16Point,
      cloudcover: h.cloudcover,
      chanceofrain: h.chanceofrain,
      precipMM: h.precipMM,
      weatherDesc: desc,
      icon: wxPng(h.weatherCode, night, "wwo")
    });
  }
  return out;
}
function hoursFromOwmList(f) {
  var out = [];
  if (!f || !f.list) return out;
  var n = f.list.length;
  if (n > 8) n = 8;
  for (var i = 0; i < n; i++) {
    var it = f.list[i];
    var dt = new Date(it.dt * 1000 + locShiftMs);
    var time = dt.getHours() * 100;
    var id = (it.weather && it.weather[0]) ? it.weather[0].id : 800;
    var desc = (it.weather && it.weather[0]) ? it.weather[0].description : "";
    var rain = 0;
    if (it.rain) rain = it.rain["3h"] || it.rain["1h"] || 0;
    else if (it.snow) rain = it.snow["3h"] || it.snow["1h"] || 0;
    var visKm = (it.visibility != null) ? it.visibility / 1000 : 0;
    var pop = it.pop != null ? Math.round(it.pop * 100) : 0;
    out.push(hourStub(time, it.main.temp, it.main.feels_like, it.main.temp, it.main.humidity, visKm, it.main.pressure, it.wind ? it.wind.speed : 0, it.wind ? it.wind.deg : 0, it.clouds ? it.clouds.all : 0, rain, pop, desc, wxPng(id, isNightHint(time), "owm")));
  }
  return out;
}
function hoursFromOwmOneCall(j) {
  var out = [];
  if (!j || !j.hourly) return out;
  var n = j.hourly.length;
  if (n > 8) n = 8;
  for (var i = 0; i < n; i++) {
    var h = j.hourly[i];
    var dt = new Date(h.dt * 1000 + locShiftMs);
    var time = dt.getHours() * 100;
    var id = (h.weather && h.weather[0]) ? h.weather[0].id : 800;
    var desc = (h.weather && h.weather[0]) ? h.weather[0].description : "";
    var rain = (h.rain && h.rain["1h"]) ? h.rain["1h"] : ((h.snow && h.snow["1h"]) ? h.snow["1h"] : 0);
    var visKm = (h.visibility != null) ? h.visibility / 1000 : 0;
    var pop = h.pop != null ? Math.round(h.pop * 100) : 0;
    out.push(hourStub(time, h.temp, h.feels_like, h.dew_point != null ? h.dew_point : h.temp, h.humidity, visKm, h.pressure, h.wind_speed, h.wind_deg, h.clouds, rain, pop, desc, wxPng(id, isNightHint(time), "owm")));
  }
  return out;
}
function sizeMode(){ var sizeLine = new Array('1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18'); O('weatherDesc').style.visibility = "visible"; O('cityName').style.visibility = "visible"; O('humidity').style.visibility = "visible"; O('visibility').style.visibility = "visible"; O('pressure').style.visibility = "visible"; O('pressuregraph').style.visibility = "visible"; O('windSpeed').style.visibility = "visible"; O('arrowDir').style.visibility = (sizeError==1)?"hidden":"visible"; O('windDir').style.visibility = "visible"; O('cloudcover').style.visibility = "visible"; O('precip').style.visibility = "visible"; O('sunrise').style.visibility = "visible"; O('sunset').style.visibility = "visible"; O('dayLength').style.visibility = "visible"; O('sunlin').style.visibility = "visible"; O('sunDeg').style.visibility = "visible"; O('moonrise').style.visibility = "visible"; O('moonset').style.visibility = "visible"; O('moonphase').style.visibility = "visible"; O('hr1').style.visibility = "visible"; O('lastupdate').style.visibility = "visible"; luHeight=2;  if(showWeatherDesc==2) { O('weatherDesc').style.visibility = "hidden"; sizeLine[1]=0; }  if(showCityName==2) { O('cityName').style.visibility = "hidden"; sizeLine[2]=0; }  if(showHumidity==2) { O('humidity').style.visibility = "hidden"; sizeLine[3]=0; }  if(showVisibility==2) { O('visibility').style.visibility = "hidden"; sizeLine[4]=0; }  if(showPressure==2) { O('pressure').style.visibility = "hidden"; O('pressuregraph').style.visibility = "hidden"; sizeLine[5]=0; }  if(showWindSpeed==2) { O('windSpeed').style.visibility = "hidden"; O('arrowDir').style.visibility = "hidden"; O('windDir').style.visibility = "hidden"; sizeLine[6]=0; }  if(showcloudcover==2) {  O('cloudcover').style.visibility = "hidden"; sizeLine[7]=0; }  if(showPrecip==2) { O('precip').style.visibility = "hidden"; sizeLine[8]=0; }  if(showSun==2) { O('sunrise').style.visibility = "hidden"; O('sunset').style.visibility = "hidden"; O('sunlin').style.visibility = "hidden"; O('sunDeg').style.visibility = "hidden"; sizeLine[9]=0; sizeLine[10]=0; }  if(showDayLength==2) { O('dayLength').style.visibility = "hidden"; sizeLine[11]=0; }  if(showMoon==2) { O('moonrise').style.visibility = "hidden"; O('moonset').style.visibility = "hidden"; O('moonImg').style.visibility = "hidden"; sizeLine[12]=0; sizeLine[13]=0; }  if(showMoonPhase==2) { O('moonphase').style.visibility = "hidden"; O('moonImg').style.visibility = "hidden"; sizeLine[14]=0; }  if(showLastUpdate==2) { O('hr1').style.visibility = "hidden"; O('lastupdate').style.visibility = "hidden"; luHeight=0; sizeLine[15]=0; }  if(sizeError==2){sizeLine[16]=0;}  if(sizeUpdate==0){sizeLine[17]=0;}  for (var i=0; i<18; i++){ if(sizeLine[17-i]==0){ for (var h=18-i; h<18; h++){ sizeLine[h]=parseInt(sizeLine[h]-1); } } }  O('weatherDesc').style.top = parseInt(((sizeLine[1]*10)+43)*size); O('cityName').style.top = parseInt(((sizeLine[2]*10)+43)*size); O('humidity').style.top = parseInt(((sizeLine[3]*10)+43)*size); O('visibility').style.top = parseInt(((sizeLine[4]*10)+43)*size); O('pressure').style.top = parseInt(((sizeLine[5]*10)+43)*size); O('pressuregraph').style.top = parseInt(((sizeLine[5]*10)+44)*size); O('windSpeed').style.top = parseInt(((sizeLine[6]*10)+43)*size); O('arrowDir').style.top = parseInt(((sizeLine[6]*10)+44)*size); O('windDir').style.top = parseInt(((sizeLine[6]*10)+43)*size); O('cloudcover').style.top = parseInt(((sizeLine[7]*10)+43)*size); O('precip').style.top = parseInt(((sizeLine[8]*10)+43)*size); sunTop = sizeLine[9]; sunPosition(); O('sunlin').style.top = parseInt(((sizeLine[9]*10)+43)*size); O('sunrise').style.top = parseInt(((sizeLine[9]*10)+43)*size); O('sunset').style.top = parseInt(((sizeLine[10]*10)+43)*size); O('sunDeg').style.top = parseInt(((sizeLine[10]*10)+43)*size); O('dayLength').style.top = parseInt(((sizeLine[11]*10)+43)*size); O('moonrise').style.top = parseInt(((sizeLine[12]*10)+43)*size); O('moonset').style.top = parseInt(((sizeLine[13]*10)+43)*size); O('moonphase').style.top = parseInt(((sizeLine[14]*10)+43)*size); O('hr1').style.top = parseInt(((sizeLine[15]*10)+33)*size); O('lastupdate').style.top = parseInt(((sizeLine[15]*10)+45)*size); O('error').style.top = parseInt(((sizeLine[16]*10)+45)*size); for (var i=0; i<18; i++){ if(sizeLine[17-i]>=1){totalLine=sizeLine[17-i];break;} } totalHeight=parseInt((totalLine*10)+59+luHeight+TOG_H); if(totalHeight>=226){background.src = "bg_241.png";} else if(totalHeight>=196){background.src = "bg_211.png";} else if(totalHeight>=166){background.src = "bg_181.png";} else if(totalHeight>=136){background.src = "bg_151.png";} else if(totalHeight>=106){background.src = "bg_121.png";} else if(totalHeight>=76){background.src = "bg_91.png";} else{background.src = "bg_69.png";} document.body.style.height = Math.round(totalHeight*size); O('background').style.height = Math.round(totalHeight*size); document.body.style.width = Math.round( 130 * size ); O('background').style.width = Math.round( 130 * size ); document.body.style.fontSize = parseInt( 10 * size ); O('temperature').style.fontSize = parseInt( 22 * size ); O('backgc').style.background = sBackg; O('backgc').style.top = Math.round( 3 * size ); O('backgc').style.left = Math.round( 3 * size ); O('backgc').style.width =  Math.round( 124 * size ); O('backgc').style.height = Math.round( ( totalHeight - 6 ) * size );  O('blackwhite').style.top = Math.round( 3 * size ); O('blackwhite').style.left = Math.round( 3 * size ); O('blackwhite').style.width =  Math.round( 124 * size ); O('blackwhite').style.height = Math.round( ( totalHeight - 6 ) * size ); O('refresh').style.top = parseInt( 4 * size ); O('refresh').style.right = parseInt( 3 * size ); O('refresh').style.width = parseInt( 16 * size ); O('refresh').style.height = parseInt( 16 * size ); O('weatherIconImg').style.top = parseInt( 17 * size ); O('weatherIconImg').style.left = parseInt( 7 * size ); O('weatherIconImg').style.width = parseInt( 50 * size ); O('weatherIconImg').style.height = parseInt( 50 * size ); O('moonImg').style.top = parseInt(((sizeLine[12]*10)+45)*size); O('moonImg').style.right = parseInt( 9 * size ); O('moonImg').style.width = parseInt( 25 * size ); O('moonImg').style.height = parseInt( 25 * size ); O('arrowDir').style.left = parseInt( 70 * size ); O('arrowDir').style.width = parseInt( 10 * size ); O('arrowDir').style.height = parseInt( 10 * size ); O('sunDir').style.width = parseInt( 8 * size ); O('sunDir').style.height = parseInt( 8 * size ); O('sunlin').style.right = parseInt( 2 * size ); O('sunlin').style.width = parseInt( 40 * size ); O('sunlin').style.height = parseInt( 20 * size ); O('meter').style.top = parseInt( 4 * size ); O('temperature').style.top = parseInt( 16 * size ); O('tempMinMax').style.top = parseInt( 42 * size ); O('feelsLike').style.top = parseInt( 52 * size ); O('meter').style.left = parseInt( 3 * size ); O('temperature').style.right = parseInt( 6 * size ); O('weatherDesc').style.right = parseInt( 6 * size ); O('tempMinMax').style.right = parseInt( 6 * size ); O('feelsLike').style.right = parseInt( 6 * size ); O('cityName').style.right = parseInt( 6 * size ); O('humidity').style.left = parseInt( 6 * size ); O('visibility').style.left = parseInt( 6 * size ); O('pressure').style.left = parseInt( 6 * size ); O('windSpeed').style.left = parseInt( 6 * size ); O('windDir').style.left = parseInt( 80 * size ); O('cloudcover').style.left = parseInt( 6 * size ); O('precip').style.left = parseInt( 6 * size ); O('sunrise').style.left = parseInt( 6 * size ); O('sunset').style.left = parseInt( 6 * size ); O('dayLength').style.left = parseInt( 6 * size ); O('moonrise').style.left = parseInt( 6 * size ); O('moonset').style.left = parseInt( 6 * size ); O('moonphase').style.left = parseInt( 6 * size ); O('hr1').style.left = parseInt( 6 * size ); O('lastupdate').style.left = parseInt( 6 * size ); O('sunDeg').style.width = parseInt( 30 * size ); O('meter').style.width = parseInt( 124 * size ); O('weatherDesc').style.width = parseInt( 118 * size ); O('weatherDesc').style.height = parseInt( 12 * size ); O('cityName').style.width = parseInt( 118 * size ); O('cityName').style.height = parseInt( 12 * size ); O('hr1').style.width = parseInt( 118 * size ); O('error').style.width = parseInt( 130 * size ); O('meter').style.fontSize = parseInt( 12 * size ); O('pressuregraph').style.height = parseInt( 8 * size ); O('pressuregraph').style.width = parseInt( 30 * size ); O('pressuregraph').style.right = parseInt( 6 * size ); O('pressuregraph').strokecolor = spressureC; O('pressuregraph').fillcolor = spressureC; O('pressuregraph').coordsize = "30 8"; O('meter').style.color = sTitle; O('temperature').style.color = stemperatureC; O('weatherDesc').style.color = sweatherDescC; O('tempMinMax').style.color = stempMinMaxC; O('feelsLike').style.color = sfeelsLikeC; O('cityName').style.color = scityNameC; O('humidity').style.color = shumidityC; O('visibility').style.color = svisibilityC; O('pressure').style.color = spressureC; O('windSpeed').style.color = swindSpeedC; O('windDir').style.color = swindSpeedC; O('cloudcover').style.color = scloudcoverC; O('precip').style.color = sprecipC; O('sunrise').style.color = ssunriseC; O('sunset').style.color = ssunsetC; O('dayLength').style.color = sdaylenghtC; O('sunDeg').style.color = ssunsetC; O('moonrise').style.color = smoonriseC; O('moonset').style.color = smoonsetC; O('moonphase').style.color = smoonphaseC; O('error').style.color = "#FF0000"; O('lastupdate').style.color = slastupdateC;  document.linkColor = scityNameC; document.vlinkColor = scityNameC; document.alinkColor = scityNameC; applyViewMode(); }
// ---- Radar view (1.9): temperature + icon on top, radar map below ----
// Sources and maps: see radar.js. Plain HTTP unless this PC passes the HTTPS check (TLS 1.2).
// Loop = past hour (5 min) + next hour HRRR forecast (15 min). OWM = OpenWeatherMap precipitation layer, current only (needs the API key). Map = US county/state outlines from IEM (HTTP; general web basemaps are HTTPS-only).
var viewMode = "1", radarSource = "auto", radarZoom = "7", radarLoop = "1";
var radarLat = null, radarLon = null, radarTimer = null, radarKey = "";
var compactHide = ["tempMinMax","feelsLike","weatherDesc","cityName","humidity","visibility","pressure","windSpeed","arrowDir","windDir","cloudcover","precip","sunrise","sunset","dayLength","sunlin","sunDir","sunDeg","moonrise","moonset","moonphase","moonImg","hr1","lastupdate"];
function applyViewMode() {
  var compact = (viewMode == "2");
  for (var i = 0; i < compactHide.length; i++) {
    try { O(compactHide[i]).style.display = compact ? "none" : ""; } catch (eH) {}
  }
  var r = O("radar"), ri = O("radarInfo"), rb = O("radarBar");
  if (!compact) {
    r.style.display = "none"; ri.style.display = "none"; rb.style.display = "none";
    r.innerHTML = ""; radarKey = ""; clearTimeout(radarTimer); radarStop();
    placeViewToggle(totalHeight);
    return;
  }
  var H = 241;  // = bg_241.png's own height (Sidebar does not stretch the background here)
  // pressuregraph is a VML shape: hide it by visibility, never display, and force the radar visible
  try { O("pressuregraph").style.visibility = "hidden"; } catch (eP) {}
  r.style.display = ""; ri.style.display = ""; rb.style.display = "";
  r.style.visibility = "visible"; ri.style.visibility = "visible"; rb.style.visibility = "visible";
  rb.style.left = Math.round(6 * size); rb.style.top = Math.round(207 * size); rb.style.width = Math.round(118 * size);
  r.style.left = Math.round(6 * size); r.style.top = Math.round(69 * size);
  r.style.width = Math.round(118 * size); r.style.height = Math.round(136 * size);
  ri.style.left = Math.round(6 * size); ri.style.top = Math.round(214 * size);
  ri.style.width = Math.round(118 * size); ri.style.height = Math.round(12 * size);
  ri.style.color = slastupdateC;
  O("error").style.top = Math.round(120 * size);
  background.src = "bg_241.png";
  document.body.style.height = Math.round(H * size); O("background").style.height = Math.round(H * size);
  O("backgc").style.height = Math.round((H - 6) * size); O("blackwhite").style.height = Math.round((H - 6) * size);
  placeViewToggle(H);
  drawRadar(false);
}
// Quick switch between the full meter and temperature + radar, in a strip under the last line
// (it never sits on top of the meter's text). Same setting as Settings > Display > View.
var TOG_H = 12;
function placeViewToggle(h) {
  var t = O("viewTog"), im = O("viewTogImg"), tx = O("viewTogTxt");
  var w = Math.round(44 * size), th = Math.round(11 * size);
  t.style.left = Math.round((130 * size - w) / 2); t.style.top = Math.round((h - 3) * size) - th - 1;
  t.style.width = w; t.style.height = th; im.style.width = w; im.style.height = th;
  tx.style.width = w; tx.style.height = th; tx.style.fontSize = Math.max(7, Math.round(8 * size));
  tx.style.lineHeight = th + "px";
  tx.innerHTML = (viewMode == "2") ? "Details" : "Radar";
  t.title = (viewMode == "2") ? "Show the full weather meter" : "Show temperature + radar";
}
function toggleView() {
  viewMode = (viewMode == "2") ? "1" : "2";
  System.Gadget.Settings.write("viewMode", viewMode);
  radarKey = "";
  sizeMode();
}
// The radar engine lives in radar.js (shared with the flyout).
var dockRadar = null;
function drawRadar(force) {
  if (viewMode != "2") return;
  if (radarLat == null || isNaN(radarLat) || radarLon == null || isNaN(radarLon)) return;
  var W = Math.round(118 * size), Hh = Math.round(136 * size);
  var z = parseInt(radarZoom, 10); if (z == 8) z = 9; if (isNaN(z) || z < 4 || z > 10) z = 7;
  var key = [radarLat, radarLon, z, W, Hh, radarSource, radarLoop, apiKey ? 1 : 0, locShiftMs].join("|");
  if (!force && key == radarKey) return;
  radarKey = key;
  clearTimeout(radarTimer);
  radarTimer = setTimeout("drawRadar(true)", 5 * 60000);
  if (!dockRadar) dockRadar = new RadarView("d", {});
  var o = dockRadar.o;
  o.box = O("radar"); o.label = O("radarInfo"); o.bar = O("radarBar"); o.barH = Math.max(5, Math.round(6 * size)); o.W = W; o.H = Hh; o.z = z;
  o.lat = radarLat; o.lon = radarLon; o.source = radarSource; o.place = wName || ""; o.loop = (radarLoop == "1"); o.key = apiKey;
  o.shiftMs = locShiftMs; o.fmt = fmtClock; o.color = slastupdateC; o.tag = "Radar"; o.dot = Math.max(3, Math.round(3 * size));
  o.onpick = function (pick, https) { O("radar").title = "Radar: " + radarSourceName(pick) + ". " + radarMapCredit(https, radarLat, radarLon) + ". Click for a bigger radar."; };
  dockRadar.draw();
}
function radarStop() { if (dockRadar) dockRadar.stop(); }
