// Weather Meter 1.9 radar engine, shared by the docked gadget and the radar flyout.
// Plain-HTTP sources work on stock Vista. If this PC can do modern HTTPS (TLS 1.2 enabled),
// a street map from OpenStreetMap is used under the radar ("advanced" mode).
//   NOAA       : NEXRAD mosaic + HRRR forecast via Iowa Environmental Mesonet (US, plain HTTP)
//   ECCC       : Environment and Climate Change Canada GeoMet WMS (Canada, needs TLS 1.2)
//   DWD        : Deutscher Wetterdienst radar + nowcast WMS (Germany, needs TLS 1.2)
//   JMA        : Japan Meteorological Agency nowcast tiles (Japan, needs TLS 1.2)
//   RainViewer : worldwide radar mosaic, past only (plain HTTP)
//   OWM        : OpenWeatherMap precipitation layer, current only (needs API key)
// Keep this file ASCII.
var RADAR_VIEWS = {};
var RADAR_IEM = "http://mesonet.agron.iastate.edu/";
// NOAA radar (via Iowa Environmental Mesonet) and RainViewer: plain HTTP, or HTTPS when the startup check says it works.
function radarIem() { return (radarTls.iem ? "https://" : "http://") + "mesonet.agron.iastate.edu/"; }
function radarRvProto() { return radarTls.rainviewer ? "https:" : "http:"; }
// Highest zoom a tile source serves; closer settings stretch its tiles over the map.
var RADAR_MAX_Z = { rainviewer: 7, jma: 10 };
var radarHttpsOk = null;
var radarVml = !!document.namespaces;

function radarGet(url, cb, ms) {
  var x = null, done = false;
  try { x = new XMLHttpRequest(); } catch (e1) { try { x = new ActiveXObject("Microsoft.XMLHTTP"); } catch (e2) { cb(false, ""); return; } }
  var killer = setTimeout(function () { if (done) return; done = true; try { x.abort(); } catch (e3) {} cb(false, ""); }, ms || 8000);
  try {
    x.open("GET", url, true);
    x.onreadystatechange = function () {
      if (x.readyState != 4 || done) return;
      done = true; clearTimeout(killer);
      var st = 0, tx = "";
      try { st = x.status; } catch (e5) {}
      try { tx = x.responseText || ""; } catch (e6) {}  // IE throws reading binary (e.g. PNG) bodies as text
      cb(st == 200, tx, st);
    };
    x.send();
  } catch (e4) { if (!done) { done = true; clearTimeout(killer); cb(false, ""); } }
}
function radarJSON(s) {
  if (!s) return null;
  try { if (window.JSON && JSON.parse) return JSON.parse(s); } catch (e) {}
  try { return eval("(" + s + ")"); } catch (e2) { return null; }
}
function radarIso(s) {
  var m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/);
  if (!m) return null;
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)));
}
function radarInConus(lat, lon) { return lat >= 24 && lat <= 50 && lon >= -125.5 && lon <= -66; }
function radarInCanada(lat, lon) { return lat >= 41.5 && lat <= 70 && lon >= -141 && lon <= -52; }
function radarInGermany(lat, lon) { return lat >= 47.2 && lat <= 55.1 && lon >= 5.8 && lon <= 15.1; }
function radarInJapan(lat, lon) { return lat >= 24 && lat <= 46 && lon >= 122 && lon <= 146; }
var RADAR_NEEDS_TLS = { eccc: 1, dwd: 1, jma: 1 };
function radarCountry(place) {  // country from the saved location name, e.g. "Toronto, Ontario (Canada)"
  var p = String(place || "").toLowerCase();
  if (/canada/.test(p)) return "ca";
  if (/germany|deutschland/.test(p)) return "de";
  if (/japan/.test(p)) return "jp";
  if (/united states|usa|\(us\)/.test(p)) return "us";
  return "";
}
// HTTPS is checked per host: TLS 1.2 on Vista lacks the newer cipher suites some servers
// require, so one host can work while another fails on the same PC.
var radarTls = {};
var RADAR_TLS_PROBE = {
  osm:  "https://tile.openstreetmap.org/0/0/0.png",
  eccc: "https://geo.weather.gc.ca/geomet?service=WMS&version=1.3.0&request=GetCapabilities&layer=RADAR_1KM_RRAI",
  dwd:  "https://maps.dwd.de/geoserver/dwd/wms?service=WMS&version=1.1.1&request=GetMap&layers=dwd:Niederschlagsradar&styles=&srs=EPSG:3857&bbox=0,6000000,100000,6100000&width=1&height=1&format=image/png",
  jma:  "https://www.jma.go.jp/bosai/jmatile/data/nowc/targetTimes_N1.json",
  iem:  "https://mesonet.agron.iastate.edu/data/gis/images/4326/USCOMP/n0q_0.json",
  rainviewer: "https://api.rainviewer.com/public/weather-maps.json"
};
function radarPick(src, key, lat, lon, https, place) {
  function tls(s) { return !!radarTls[s]; }
  if (src == "owm" && key) return "owm";
  if (src == "noaa" || src == "rainviewer") return src;
  if (RADAR_NEEDS_TLS[src] && tls(src)) return src;
  var c = radarCountry(place);
  if (c == "us") return "noaa";
  if (c == "ca") return tls("eccc") ? "eccc" : (radarInConus(lat, lon) ? "noaa" : "rainviewer");
  if (c == "de") return tls("dwd") ? "dwd" : "rainviewer";
  if (c == "jp") return tls("jma") ? "jma" : "rainviewer";
  if (radarInConus(lat, lon)) return "noaa";
  if (tls("eccc") && radarInCanada(lat, lon)) return "eccc";
  if (tls("dwd") && radarInGermany(lat, lon)) return "dwd";
  if (tls("jma") && radarInJapan(lat, lon)) return "jma";
  return "rainviewer";
}
function radarSourceName(pick) {
  if (pick == "noaa") return "NOAA NEXRAD radar, NOAA HRRR forecast (Iowa Environmental Mesonet)";
  if (pick == "eccc") return "Environment and Climate Change Canada";
  if (pick == "dwd") return "Deutscher Wetterdienst (DWD) radar and nowcast";
  if (pick == "jma") return "Japan Meteorological Agency (JMA) radar and nowcast";
  if (pick == "rainviewer") return "RainViewer";
  return "OpenWeatherMap";
}
function radarMapCredit(https, lat, lon) {
  if (https) return "Map (c) OpenStreetMap contributors";
  return radarInConus(lat, lon) ? "Map: Natural Earth, Iowa Environmental Mesonet" : "Map: Natural Earth";
}
function radarUtcStamp(d, sep) {  // 2026-12-04T06:10:00Z (sep) or 20261204061000 (no sep)
  function p(n) { return (n < 10 ? "0" : "") + n; }
  if (sep) return d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()) + "T" + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) + ":00Z";
  return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + p(d.getUTCHours()) + p(d.getUTCMinutes()) + "00";
}
function radarJmaTime(s) {
  var m = String(s || "").match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})/);
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5])) : null;
}
function radarTileX(lon, z) { return (lon + 180) / 360 * Math.pow(2, z); }
function radarTileY(lat, z) {
  if (lat > 85) lat = 85; if (lat < -85) lat = -85;
  var r = lat * Math.PI / 180;
  return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * Math.pow(2, z);
}
// One quick HTTPS request through Windows' own web stack decides whether advanced features are on.
function radarProbeHttps(cb) {
  if (radarHttpsOk !== null) { cb(radarHttpsOk); return; }
  if (radarProbeWait) { radarProbeWait.push(cb); return; }
  radarProbeWait = [cb];
  // One parallel round per Sidebar session. Any HTTP status means the TLS handshake worked;
  // 0 or a WinINet 12xxx code means it did not.
  var left = 0, k;
  for (k in RADAR_TLS_PROBE) left++;
  function one(name) {
    radarGet(RADAR_TLS_PROBE[name], function (ok, txt, st) {
      radarTls[name] = (st >= 100 && st < 600);
      if (--left > 0) return;
      radarHttpsOk = !!(radarTls.osm || radarTls.eccc || radarTls.dwd || radarTls.jma);
      var w = radarProbeWait; radarProbeWait = null;
      for (var i = 0; i < w.length; i++) w[i](radarHttpsOk);
    }, 6000);
  }
  for (k in RADAR_TLS_PROBE) one(k);
}
var radarProbeWait = null;
var radarWorldWait = null;
function radarNeedWorld(cb) {
  if (window.WORLD_LINES) { cb(); return; }
  if (radarWorldWait) { radarWorldWait.push(cb); return; }
  radarWorldWait = [cb];
  var fired = false;
  function fin() {
    if (fired) return; fired = true;
    var w = radarWorldWait; radarWorldWait = null;
    for (var i = 0; i < w.length; i++) w[i]();
  }
  var s = document.createElement("script");
  s.type = "text/javascript";
  s.onreadystatechange = function () { if (s.readyState == "loaded" || s.readyState == "complete") fin(); };
  s.onload = fin;
  setTimeout(fin, 10000);
  s.src = "world.js";
  document.getElementsByTagName("head")[0].appendChild(s);
}
// Natural Earth lines (world.js) drawn as one VML shape (SVG outside IE, for testing).
function radarWorldShape(z, left, top, W, H, sets) {
  var WL = window.WORLD_LINES;
  if (!WL) return "";
  var scale = 256 * Math.pow(2, z);
  var minLon = (left / scale) * 360 - 180 - 1, maxLon = ((left + W) / scale) * 360 - 180 + 1;
  function latAt(py) { var n = Math.PI - 2 * Math.PI * (py / scale); return 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))); }
  var maxLat = latAt(top) + 1, minLat = latAt(top + H) - 1;
  var M = radarVml ? "m" : "M", L = radarVml ? "l" : "L";
  var out = [];
  for (var si = 0; si < sets.length; si++) {
    var arr = WL[sets[si]];
    if (!arr) continue;
    for (var i = 0; i < arr.length; i++) {
      var a = arr[i];
      if (a[0] / 100 > maxLon || a[2] / 100 < minLon || a[1] / 100 > maxLat || a[3] / 100 < minLat) continue;
      var x = a[4], y = a[5], lx = null, ly = null, seg = [];
      for (var k = 4; k < a.length; k += 2) {
        if (k > 4) { x += a[k]; y += a[k + 1]; }
        var px = Math.round((x / 100 + 180) / 360 * scale - left);
        var r = (y / 100) * Math.PI / 180;
        var py = Math.round((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * scale - top);
        if (lx !== null && Math.abs(px - lx) < 1 && Math.abs(py - ly) < 1 && k < a.length - 2) continue;
        seg.push(px + "," + py); lx = px; ly = py;
      }
      if (seg.length > 1) out.push(M + " " + seg[0] + " " + L + " " + seg.slice(1).join(" "));
    }
  }
  if (!out.length) return "";
  var pos = "position:absolute;left:0px;top:0px;width:" + W + "px;height:" + H + "px;";
  if (radarVml) return "<v:shape style=\"" + pos + "\" coordorigin=\"0,0\" coordsize=\"" + W + "," + H + "\" filled=\"false\" stroked=\"true\" strokecolor=\"#3a3a3a\" strokeweight=\"0.75pt\" path=\"" + out.join(" ") + " e\"></v:shape>";
  return "<svg style=\"" + pos + "\" width=\"" + W + "\" height=\"" + H + "\"><path d=\"" + out.join(" ") + "\" fill=\"none\" stroke=\"#3a3a3a\" stroke-width=\"1\"/></svg>";
}

// ---- RadarView: one animated radar map in one box ----
// o: box, label, bar (optional), W, H, z, lat, lon, source, loop, key, shiftMs, fmt(Date), color, tag ("Radar")
function RadarView(id, o) {
  this.id = id; this.o = o || {}; this.gen = 0; this.frames = []; this.idx = 0;
  this.timer = null; this.startTimer = null; this.pending = 0; this.started = false;
  RADAR_VIEWS[id] = this;
}
RadarView.prototype.stop = function () { this.gen++; clearTimeout(this.timer); clearTimeout(this.startTimer); };
RadarView.prototype.draw = function () {
  this.stop();
  var self = this, gen = this.gen, o = this.o;
  radarProbeHttps(function () {
    if (gen != self.gen) return;
    var https = !!radarTls.osm;   // the street map needs OpenStreetMap's HTTPS; otherwise built-in outlines
    self.https = https;
    var pick = radarPick(o.source, o.key, o.lat, o.lon, https, o.place);
    var z = o.z;
    self.pick = pick; self.z = z;
    if (o.onpick) o.onpick(pick, https);
    var go = function () { if (gen == self.gen) self.loadFrames(gen); };
    if (https) go(); else radarNeedWorld(go);
  });
};
RadarView.prototype.loadFrames = function (gen) {
  var self = this, o = this.o, pick = this.pick;
  var stamp = Math.floor(new Date().getTime() / 300000);
  if (pick == "owm") {
    this.build(gen, [{ url: "http://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=" + encodeURIComponent(o.key) + "&t=" + stamp, t: new Date(), kind: "now" }]);
    return;
  }
  if (pick == "rainviewer") {
    radarGet(radarRvProto() + "//api.rainviewer.com/public/weather-maps.json?t=" + stamp, function (ok, txt) {
      if (gen != self.gen) return;
      var j = ok ? radarJSON(txt) : null, frames = [];
      var past = (j && j.radar && j.radar.past) ? j.radar.past : [];
      var host = String((j && j.host) || "https://tilecache.rainviewer.com").replace(/^https?:/, radarRvProto());
      if (past.length) {
        var last = past[past.length - 1].time;
        for (var i = 0; i < past.length; i++) {
          var p = past[i];
          if (o.loop ? (p.time < last - 3600) : (i < past.length - 1)) continue;
          frames.push({ url: host + p.path + "/256/{z}/{x}/{y}/2/1_1.png", t: new Date(p.time * 1000), kind: (i == past.length - 1) ? "now" : "past" });
        }
      }
      self.build(gen, frames);
    });
    return;
  }
  if (pick == "jma") {
    var J = "https://www.jma.go.jp/bosai/jmatile/data/nowc/", n1 = null, n2 = null, wj = 2;
    var jdone = function () {
      if (--wj > 0 || gen != self.gen) return;
      var frames = [], i, it;
      if (n1 && n1.length) {
        var lastT = radarJmaTime(n1[0].validtime);
        for (i = n1.length - 1; i >= 0; i--) {
          it = n1[i]; var tt = radarJmaTime(it.validtime);
          if (!tt || (o.loop ? (tt.getTime() < lastT.getTime() - 3600000) : (i > 0))) continue;
          frames.push({ url: J + it.basetime + "/none/" + it.validtime + "/surf/hrpns/{z}/{x}/{y}.png", t: tt, kind: (i == 0) ? "now" : "past" });
        }
        if (o.loop && n2) {
          for (i = n2.length - 1; i >= 0; i--) {
            it = n2[i]; var ft = radarJmaTime(it.validtime), mins = Math.round((ft.getTime() - lastT.getTime()) / 60000);
            if (mins > 0 && mins <= 60 && mins % 15 == 0) frames.push({ url: J + it.basetime + "/none/" + it.validtime + "/surf/hrpns/{z}/{x}/{y}.png", t: ft, kind: "fcst" });
          }
        }
      }
      self.build(gen, frames);
    };
    radarGet(J + "targetTimes_N1.json?t=" + stamp, function (ok, txt) { if (ok) n1 = radarJSON(txt); jdone(); });
    radarGet(J + "targetTimes_N2.json?t=" + stamp, function (ok, txt) { if (ok) n2 = radarJSON(txt); jdone(); });
    return;
  }
  if (pick == "eccc") {
    var E = "https://geo.weather.gc.ca/geomet?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=RADAR_1KM_RRAI&STYLES=&CRS=EPSG:3857&BBOX={bbox}&WIDTH={w}&HEIGHT={h}&FORMAT=image/png&TRANSPARENT=true&TIME=";
    radarGet("https://geo.weather.gc.ca/geomet?service=WMS&version=1.3.0&request=GetCapabilities&LAYER=RADAR_1KM_RRAI", function (ok, txt) {
      if (gen != self.gen) return;
      var m = ok ? String(txt).match(/\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)\/PT6M/) : null;
      var last = m ? radarIso(m[1]) : new Date(Math.floor((new Date().getTime() - 720000) / 360000) * 360000);
      var frames = [];
      for (var k = (o.loop ? 10 : 0); k >= 0; k--) {
        var tt = new Date(last.getTime() - k * 360000);
        frames.push({ wms: E + radarUtcStamp(tt, true), t: tt, kind: k ? "past" : "now" });
      }
      self.build(gen, frames);
    }, 10000);
    return;
  }
  if (pick == "dwd") {
    // DWD's capabilities file is slow; the newest radar is 5-10 min old, nowcast runs 2 h ahead in 5 min steps.
    var D = "https://maps.dwd.de/geoserver/dwd/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=dwd:Niederschlagsradar&STYLES=&SRS=EPSG:3857&BBOX={bbox}&WIDTH={w}&HEIGHT={h}&FORMAT=image/png&TRANSPARENT=true&TIME=";
    var nowT = new Date(Math.floor((new Date().getTime() - 600000) / 300000) * 300000), frames2 = [];
    if (o.loop) for (var pm = 55; pm >= 5; pm -= 5) { var pt = new Date(nowT.getTime() - pm * 60000); frames2.push({ wms: D + radarUtcStamp(pt, true), t: pt, kind: "past" }); }
    frames2.push({ wms: D + radarUtcStamp(nowT, true), t: nowT, kind: "now" });
    if (o.loop) for (var fm2 = 15; fm2 <= 60; fm2 += 15) { var ft2 = new Date(nowT.getTime() + fm2 * 60000); frames2.push({ wms: D + radarUtcStamp(ft2, true), t: ft2, kind: "fcst" }); }
    this.build(gen, frames2);
    return;
  }
  // NOAA via IEM
  var tile = radarIem() + "cache/tile.py/1.0.0/";
  if (!o.loop) { this.build(gen, [{ url: tile + "nexrad-n0q-900913/{z}/{x}/{y}.png?t=" + stamp, t: new Date(), kind: "now" }]); return; }
  var nowInfo = null, hrrrInfo = null, waiting = 2;
  var done = function () {
    if (--waiting > 0 || gen != self.gen) return;
    var valid = (nowInfo && nowInfo.meta) ? radarIso(nowInfo.meta.valid) : null;
    if (!valid) valid = new Date(Math.floor(new Date().getTime() / 300000) * 300000);
    var frames = [];
    for (var m = 55; m >= 5; m -= 5) {
      frames.push({ url: tile + "nexrad-n0q-900913-m" + (m < 10 ? "0" : "") + m + "m/{z}/{x}/{y}.png?t=" + stamp, t: new Date(valid.getTime() - m * 60000), kind: "past" });
    }
    frames.push({ url: tile + "nexrad-n0q-900913/{z}/{x}/{y}.png?t=" + stamp, t: valid, kind: "now" });
    var init = hrrrInfo ? radarIso(hrrrInfo.model_init_utc) : null;
    if (init) {
      var base = Math.floor((valid.getTime() - init.getTime()) / 900000) * 15 + 15;  // first quarter hour after now
      for (var k = 0; k < 4; k++) {
        var fm = base + k * 15;
        if (fm < 15 || fm > 1080) continue;
        var fs = String(fm); while (fs.length < 4) fs = "0" + fs;
        frames.push({ url: tile + "hrrr::REFD-F" + fs + "-0/{z}/{x}/{y}.png?t=" + stamp, t: new Date(init.getTime() + fm * 60000), kind: "fcst" });
      }
    }
    self.build(gen, frames);
  };
  radarGet(radarIem() + "data/gis/images/4326/USCOMP/n0q_0.json?t=" + stamp, function (ok, txt) { if (ok) nowInfo = radarJSON(txt); done(); });
  radarGet(radarIem() + "data/gis/images/4326/hrrr/refd_0000.json?t=" + stamp, function (ok, txt) { if (ok) hrrrInfo = radarJSON(txt); done(); });
};
RadarView.prototype.build = function (gen, frames) {
  if (gen != this.gen) return;
  var o = this.o, z = this.z, W = o.W, H = o.H, box = o.box;
  var n = Math.pow(2, z);
  var left = Math.round(radarTileX(o.lon, z) * 256 - W / 2), top = Math.round(radarTileY(o.lat, z) * 256 - H / 2);
  // Tiles covering the box at zoom zz; when zz < z (a source with a lower top zoom) each tile is stretched 2^(z-zz) times.
  function tileSet(zz) {
    var k = Math.pow(2, z - zz), s = 256 * k, nn = Math.pow(2, zz), out = [];
    var smooth = (k > 1) ? "-ms-interpolation-mode:bicubic;" : "";
    for (var ty = Math.floor(top / s); ty <= Math.floor((top + H - 1) / s); ty++) {
      if (ty < 0 || ty >= nn) continue;
      for (var tx = Math.floor(left / s); tx <= Math.floor((left + W - 1) / s); tx++) {
        out.push({ z: zz, x: ((tx % nn) + nn) % nn, y: ty, pos: "position:absolute;left:" + (tx * s - left) + "px;top:" + (ty * s - top) + "px;width:" + s + "px;height:" + s + "px;" + smooth });
      }
    }
    return out;
  }
  var tiles = tileSet(z);
  var rz = Math.min(z, RADAR_MAX_Z[this.pick] || z), rtiles = (rz == z) ? tiles : tileSet(rz);
  function u(t, tl) { return t.replace("{z}", tl.z).replace("{x}", tl.x).replace("{y}", tl.y); }
  var R = 20037508.342789244, res = 2 * R / (256 * n);
  var bbox = [(left * res - R).toFixed(1), (R - (top + H) * res).toFixed(1), ((left + W) * res - R).toFixed(1), (R - top * res).toFixed(1)].join(",");
  var whole = "position:absolute;left:0px;top:0px;width:" + W + "px;height:" + H + "px;";
  var hide = " onerror=\"this.style.visibility='hidden'\"";
  var html = [];
  box.style.backgroundColor = this.https ? "#f2efe9" : "#c8ccd0";
  for (var i = 0; i < tiles.length; i++) {
    if (this.https) {
      html.push("<img galleryimg=\"no\" src=\"" + u("https://tile.openstreetmap.org/{z}/{x}/{y}.png", tiles[i]) + "\" style=\"" + tiles[i].pos + "\"" + hide + ">");
    } else if (z >= 6 && radarInConus(o.lat, o.lon)) {
      html.push("<img galleryimg=\"no\" src=\"" + u(radarIem() + "c/tile.py/1.0.0/uscounties/{z}/{x}/{y}.png", tiles[i]) + "\" style=\"" + tiles[i].pos + "\"" + hide + ">");
    }
  }
  if (!this.https) html.push(radarWorldShape(z, left, top, W, H, ["c", "b", "p"]));
  var nowIdx = frames.length - 1;
  for (var f = 0; f < frames.length; f++) if (frames[f].kind == "now") nowIdx = f;
  var cb = " onload=\"radarImgDone('" + this.id + "'," + gen + ")\" onerror=\"this.style.visibility='hidden';radarImgDone('" + this.id + "'," + gen + ")\"";
  for (var f2 = 0; f2 < frames.length; f2++) {
    html.push("<div id=\"rf" + this.id + f2 + "\" style=\"position:absolute;left:0px;top:0px;width:" + W + "px;height:" + H + "px;overflow:hidden;display:" + (f2 == nowIdx ? "block" : "none") + ";\">");
    if (frames[f2].wms) html.push("<img galleryimg=\"no\" src=\"" + frames[f2].wms.replace("{bbox}", bbox).replace("{w}", W).replace("{h}", H) + "\" style=\"" + whole + "\"" + cb + ">");
    else for (var j = 0; j < rtiles.length; j++) html.push("<img galleryimg=\"no\" src=\"" + u(frames[f2].url, rtiles[j]) + "\" style=\"" + rtiles[j].pos + "\"" + cb + ">");
    html.push("</div>");
  }
  var dot = o.dot || 3;
  html.push("<div style=\"position:absolute;overflow:hidden;font-size:1px;left:" + (Math.round(W / 2) - dot) + "px;top:" + (Math.round(H / 2) - dot) + "px;width:" + (dot * 2) + "px;height:" + (dot * 2) + "px;border:2px solid #e00000;\"></div>");
  if (!frames.length) html.push("<div style=\"position:absolute;left:4px;top:4px;color:#900;font-size:11px;\">Radar not available</div>");
  this.frames = frames; this.idx = nowIdx; this.started = false;
  this.pending = 0;
  for (var pf = 0; pf < frames.length; pf++) this.pending += frames[pf].wms ? 1 : rtiles.length;
  box.innerHTML = html.join("");
  this.doc = box.ownerDocument || box.document;
  this.drawBar();
  this.show(nowIdx);
  var self = this;
  if (frames.length > 1) this.startTimer = setTimeout(function () { self.begin(gen); }, 20000);
};
RadarView.prototype.imgDone = function (gen) {
  if (gen != this.gen) return;
  this.pending--;
  if (this.pending <= 0 && this.frames.length > 1) this.begin(gen);
};
RadarView.prototype.begin = function (gen) {
  if (gen != this.gen || this.started) return;
  this.started = true;
  clearTimeout(this.startTimer);
  this.show(0);
  var self = this;
  this.timer = setTimeout(function () { self.step(gen); }, 500);
};
RadarView.prototype.show = function (i) {
  var old = this.doc ? this.doc.getElementById("rf" + this.id + this.idx) : null;
  if (old) old.style.display = "none";
  this.idx = i;
  var cur = this.doc ? this.doc.getElementById("rf" + this.id + i) : null;
  if (cur) cur.style.display = "block";
  this.paintLabel(i);
};
RadarView.prototype.step = function (gen) {
  if (gen != this.gen) return;
  var next = this.idx + 1;
  if (next >= this.frames.length) next = 0;
  this.show(next);
  var fr = this.frames[next], d = 450;
  if (fr.kind == "now") d = 1500;
  else if (fr.kind == "fcst") d = 700;
  if (next == this.frames.length - 1) d = 1800;
  var self = this;
  this.timer = setTimeout(function () { self.step(gen); }, d);
};
RadarView.prototype.paintLabel = function (i) {
  var o = this.o, fr = this.frames[i], el = o.label;
  if (el && fr) {
    var t = o.fmt(new Date(fr.t.getTime() + (o.shiftMs || 0)));
    var tag = o.tag || "Radar";
    if (fr.kind == "fcst") { el.innerHTML = "Forecast " + t; el.style.color = "#FFCC00"; }
    else if (fr.kind == "now") { el.innerHTML = tag + " now " + t; el.style.color = o.color || "#87CEFA"; }
    else { el.innerHTML = tag + " " + t; el.style.color = o.color || "#87CEFA"; }
  }
  this.paintBar(i);
};
// Glossy black-glass progress bar (bar_l/m/r.png track, bar_fill.png = past, bar_fcst.png = forecast).
RadarView.prototype.barPos = function (i) {
  var b = this.barGeo, n = this.frames.length;
  return n > 1 ? Math.round(b.inner * i / (n - 1)) : b.inner;
};
RadarView.prototype.drawBar = function () {
  var o = this.o;
  if (!o.bar) return;
  var W = o.W, h = o.barH || 8, cap = Math.max(2, Math.round(h / 2)), ins = Math.max(1, Math.round(h / 5));
  var x0 = Math.round(cap * 0.6), x1 = W - Math.round(cap * 0.6);
  this.barGeo = { x0: x0, inner: x1 - x0, ins: ins, h: h };
  var a = "position:absolute;top:0px;height:" + h + "px;";
  var f = "position:absolute;top:" + ins + "px;height:" + (h - 2 * ins) + "px;width:0px;";
  o.bar.style.height = h + "px";
  o.bar.innerHTML = "<div style=\"position:relative;width:" + W + "px;height:" + h + "px;overflow:hidden;font-size:1px;\">" +
    "<img galleryimg=\"no\" src=\"bar_l.png\" style=\"" + a + "left:0px;width:" + cap + "px;\">" +
    "<img galleryimg=\"no\" src=\"bar_m.png\" style=\"" + a + "left:" + cap + "px;width:" + (W - 2 * cap) + "px;\">" +
    "<img galleryimg=\"no\" src=\"bar_r.png\" style=\"" + a + "left:" + (W - cap) + "px;width:" + cap + "px;\">" +
    "<img galleryimg=\"no\" id=\"rbp" + this.id + "\" src=\"bar_fill.png\" style=\"" + f + "left:" + x0 + "px;\">" +
    "<img galleryimg=\"no\" id=\"rbf" + this.id + "\" src=\"bar_fcst.png\" style=\"" + f + "left:" + x0 + "px;\">" +
    "<div id=\"rbn" + this.id + "\" style=\"position:absolute;top:0px;width:1px;height:" + h + "px;overflow:hidden;background:#ffffff;display:none;\"></div></div>";
};
RadarView.prototype.paintBar = function (i) {
  if (!this.o.bar || !this.barGeo || !this.doc) return;
  var b = this.barGeo, nowIdx = this.frames.length - 1;
  for (var k = 0; k < this.frames.length; k++) if (this.frames[k].kind == "now") nowIdx = k;
  var pi = this.barPos(i), pn = this.barPos(nowIdx);
  var past = this.doc.getElementById("rbp" + this.id), fc = this.doc.getElementById("rbf" + this.id), tick = this.doc.getElementById("rbn" + this.id);
  if (past) past.style.width = Math.max(0, Math.min(pi, pn)) + "px";
  if (fc) { fc.style.left = (b.x0 + pn) + "px"; fc.style.width = Math.max(0, pi - pn) + "px"; }
  if (tick) { tick.style.left = (b.x0 + pn) + "px"; tick.style.display = (this.frames.length > 1 && nowIdx < this.frames.length - 1) ? "block" : "none"; }
};
function radarImgDone(id, gen) { var v = RADAR_VIEWS[id]; if (v) v.imgDone(gen); }
