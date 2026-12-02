function nem(){ return true; }
window.onerror = nem;
var O = document.getElementById;
var time = new Array();

function onLoad() {
  wid = System.Gadget.Settings.read("wid");
  if (wid != "") ; else wid = "";
  size = System.Gadget.Settings.read("size");
  if (size != "") ; else size = "1";
  if (size <= "4") ; else size = "4";
  temperatureFor = System.Gadget.Settings.read("temperatureFor");
  if (temperatureFor != "") ; else temperatureFor = "2";
  windSpeedFor = System.Gadget.Settings.read("windSpeedFor");
  if (windSpeedFor != "") ; else windSpeedFor = "2";
  timeFor = System.Gadget.Settings.read("timeFor");
  if (timeFor != "") ; else timeFor = "1";
  visibilityFor = System.Gadget.Settings.read("visibilityFor");
  if (visibilityFor != "") ; else visibilityFor = "2";
  pressureFor = System.Gadget.Settings.read("pressureFor");
  if (pressureFor != "") ; else pressureFor = "4";
  precipitationFor = System.Gadget.Settings.read("precipitationFor");
  if (precipitationFor != "") ; else precipitationFor = "2";

  var pw = System.Gadget.document.parentWindow;
  var hours = pw.flyoutHours;
  var dateStr = pw.flyoutDate || "";
  O("link").innerHTML = "";
  O("forecastDate").innerHTML = "<span style='color:#87CEFA'>Today's Weather Forecast " + dateStr + "</span>";
  if (!hours || !hours.length) {
    O("forecast0").innerHTML = "<div style='padding:8px;color:#FFF62A'>Hourly forecast is not available yet. Wait for weather to finish loading, then click the icon again.</div>";
    sizeMode();
    return;
  }
  var n = hours.length;
  if (n > 8) n = 8;
  for (var i = 0; i < n; i++) {
    paintHour(i, hours[i]);
  }
  sizeMode();
}

function paintHour(i, h) {
  var temperatureV, heatIndexV, dewPointV, windChillV, feelsLikeV, windspeedV, visibilityV, pressureV, precipitationV;
  if (temperatureFor == 2) {
    temperatureV = Math.round(h.tempF) + "&deg;F";
    heatIndexV = Math.round(h.HeatIndexF) + "&deg;F";
    dewPointV = Math.round(h.DewPointF) + "&deg;F";
    windChillV = Math.round(h.WindChillF) + "&deg;F";
    feelsLikeV = Math.round(h.FeelsLikeF) + "&deg;F";
  } else {
    temperatureV = Math.round(h.tempC) + "&deg;C";
    heatIndexV = Math.round(h.HeatIndexC) + "&deg;C";
    dewPointV = Math.round(h.DewPointC) + "&deg;C";
    windChillV = Math.round(h.WindChillC) + "&deg;C";
    feelsLikeV = Math.round(h.FeelsLikeC) + "&deg;C";
  }
  if (windSpeedFor == 1) windspeedV = Math.round(h.windspeedKmph) + "km/h";
  else if (windSpeedFor == 2) windspeedV = Math.round(h.windspeedMiles) + "mph";
  else if (windSpeedFor == 3) windspeedV = Math.round(h.windspeedKmph / 3.6) + "m/s";
  else if (windSpeedFor == 4) windspeedV = Math.round(h.windspeedKmph / 1.09728) + "ft/s";
  else windspeedV = Math.round(h.windspeedKmph / 1.852) + "kn";
  if (visibilityFor == 1) visibilityV = h.visibility + "km";
  else visibilityV = (parseFloat(h.visibility) * 0.6214).toFixed(2) + "mi";
  if (pressureFor == 1) pressureV = h.pressure + "hPa";
  else if (pressureFor == 2) pressureV = h.pressure + "mbar";
  else if (pressureFor == 3) pressureV = Math.round(h.pressure * 0.7500616827042) + "mmHg";
  else pressureV = (h.pressure * 0.0295299830714).toFixed(2) + "inHg";
  if (precipitationFor == 1) precipitationV = parseFloat(h.precipMM).toFixed(1) + "mm";
  else precipitationV = (parseFloat(h.precipMM) / 25.4).toFixed(2) + "in";
  var icon = h.icon || "26.png";
  var iw = parseInt(64 * size);
  O("forecast" + i).innerHTML =
    "<table style='font-size:" + (11 * size) + "px;width:" + (370 * size) + "px;'><tr>" +
    "<td style='width:" + (120 * size) + "px;'><span style='color:#90EE90'>" + fmtHourLabel(h.time) + "</span><br>" +
    "<img src='" + icon + "' width='" + iw + "' height='" + iw + "'><br><span style='color:#FFF62A'>" + (h.weatherDesc || "") + "</span></td>" +
    "<td style='width:" + (110 * size) + "px;'>" +
    "<span style='color:#666666'>Temperature: </span>" + temperatureV + "<br>" +
    "<span style='color:#666666'>Feels Like: </span>" + feelsLikeV + "<br>" +
    "<span style='color:#666666'>Heat Index: </span>" + heatIndexV + "<br>" +
    "<span style='color:#666666'>Dew Point: </span>" + dewPointV + "<br>" +
    "<span style='color:#666666'>Wind Chill: </span>" + windChillV + "<br>" +
    "<span style='color:#666666'>Humidity: </span>" + h.humidity + "%</td>" +
    "<td style='width:" + (140 * size) + "px;'>" +
    "<span style='color:#666666'>Visibility: </span>" + visibilityV + "<br>" +
    "<span style='color:#666666'>Pressure: </span>" + pressureV + "<br>" +
    "<span style='color:#666666'>Wind: </span>" + windspeedV + " " + h.winddirDegree + "&deg; " + h.winddir16Point + "<br>" +
    "<span style='color:#666666'>Cloud Cover: </span>" + h.cloudcover + "%<br>" +
    "<span style='color:#666666'>Chance Of Rain: </span>" + h.chanceofrain + "%<br>" +
    "<span style='color:#666666'>Precipitation: </span>" + precipitationV + "<br></td></tr></table><div id='hr1'></div>";
}

function fmtHourLabel(raw) {
  var t = parseInt(raw, 10);
  if (isNaN(t)) t = 0;
  var h = Math.floor(t / 100);
  if (timeFor == 1) {
    var ap = (h >= 12) ? " PM" : " AM";
    var h12 = h % 12;
    if (h12 == 0) h12 = 12;
    return h12 + ":00" + ap;
  }
  return ((h < 10) ? "0" : "") + h + ":00";
}

function sizeMode() {
  document.body.style.width = parseInt(410 * size);
  document.body.style.height = parseInt(520 * size);
  document.body.style.backgroundColor = "#000000";
  document.body.style.fontFamily = "Segoe UI";
  document.body.style.fontSize = parseInt(11 * size);
  document.getElementById("forecastDate").style.fontSize = parseInt(13 * size);
  document.body.style.color = "#ffffff";
  document.linkColor = "#ff0000";
  document.vlinkColor = "#ff0000";
  document.alinkColor = "#ff0000";
}
