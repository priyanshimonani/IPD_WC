/**
 * components/ui/RealMap/buildMapHtml.js
 *
 * Builds a self-contained Leaflet + OpenStreetMap page. Used by the web build
 * (iframe) and the phone build (WebView), so both show the same map.
 * No API key: tiles come from OpenStreetMap, walking routes from the public OSRM server
 * (falls back to a straight dashed line if that is unreachable).
 *
 * options:
 *   markers: [{ latitude, longitude, color, label, icon: 'person'|'pin'|'dot', pulse }]
 *   circles: [{ latitude, longitude, radius (m), color }]
 *   route:   { from: {latitude, longitude}, to: {latitude, longitude}, color }
 *   interactive: false locks the map (no pan/zoom) so it reads like a picture.
 *   zoom: used when there is only one point to show.
 *   variant: 'detailed' (OpenStreetMap, street names and icons) or 'calm'
 *            (pale Esri Light Gray base with no labels or icons: for seniors, low cognitive load).
 */

export function buildMapHtml({
  markers = [],
  circles = [],
  route = null,
  interactive = false,
  zoom = 16,
  variant = 'detailed',
} = {}) {
  const data = JSON.stringify({ markers, circles, route, interactive, zoom, variant });

  return `<!DOCTYPE html>
<html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>
  html, body, #map { margin: 0; height: 100%; width: 100%; background: #EAEFEF; }
  .leaflet-control-attribution { font-size: 9px; }
  .wc-pin { position: relative; display: flex; align-items: center; justify-content: center; }
  .wc-dot { width: 22px; height: 22px; border-radius: 50%; border: 3px solid #fff;
            box-shadow: 0 2px 6px rgba(0,0,0,.3); display: flex; align-items: center; justify-content: center;
            color: #fff; font: 700 12px system-ui, sans-serif; }
  .wc-pulse { position: absolute; width: 22px; height: 22px; border-radius: 50%;
              animation: wc-pulse 1.8s ease-out infinite; }
  @keyframes wc-pulse { from { transform: scale(1); opacity: .6; } to { transform: scale(3); opacity: 0; } }
  .wc-label { position: absolute; top: 28px; left: 50%; transform: translateX(-50%); white-space: nowrap;
              padding: 2px 8px; border-radius: 999px; color: #fff; font: 800 11px system-ui, sans-serif;
              box-shadow: 0 1px 4px rgba(0,0,0,.25); }
</style>
</head><body><div id="map"></div>
<script>
  var cfg = ${data};
  var lock = !cfg.interactive;
  var map = L.map('map', {
    zoomControl: !lock, dragging: !lock, scrollWheelZoom: !lock, doubleClickZoom: !lock,
    touchZoom: !lock, boxZoom: !lock, keyboard: !lock, tap: !lock
  });
  if (cfg.variant === 'calm') {
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19, maxNativeZoom: 16, attribution: '&copy; Esri'
    }).addTo(map);
  } else {
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(map);
  }

  var points = [];
  var circleBounds = [];
  cfg.circles.forEach(function (c) {
    L.circle([c.latitude, c.longitude], {
      radius: c.radius, color: c.color, weight: 3, dashArray: '6 6', fillColor: c.color, fillOpacity: .2
    }).addTo(map);
    // Leaflet can't measure a circle before the map has a view, so compute its box here.
    var dLat = c.radius / 111320, dLng = c.radius / (111320 * Math.cos(c.latitude * Math.PI / 180));
    circleBounds.push([[c.latitude - dLat, c.longitude - dLng], [c.latitude + dLat, c.longitude + dLng]]);
  });

  cfg.markers.forEach(function (m) {
    var glyph = m.icon === 'person' ? '&#9679;' : m.icon === 'pin' ? '&#9873;' : '';
    var html = '<div class="wc-pin">' +
      (m.pulse ? '<div class="wc-pulse" style="background:' + m.color + '"></div>' : '') +
      '<div class="wc-dot" style="background:' + m.color + '">' + glyph + '</div>' +
      (m.label ? '<div class="wc-label" style="background:' + m.color + '">' + m.label + '</div>' : '') +
      '</div>';
    L.marker([m.latitude, m.longitude], {
      icon: L.divIcon({ html: html, className: '', iconSize: [22, 22], iconAnchor: [11, 11] }),
      interactive: false
    }).addTo(map);
    points.push([m.latitude, m.longitude]);
  });

  // Fit every pin and whole zone circle, leaving room for the app's overlay bars.
  function fit() {
    var b = L.latLngBounds(points);
    circleBounds.forEach(function (c) { b.extend(c); });
    if (!b.isValid()) return map.setView([0, 0], 2);
    if (points.length === 1 && !circleBounds.length) return map.setView(points[0], cfg.zoom);
    map.fitBounds(b, { paddingTopLeft: [24, 44], paddingBottomRight: [24, 76], maxZoom: cfg.zoom });
  }
  fit();
  // The frame may have no size yet when this runs; re-fit once it is laid out.
  function refit() { map.invalidateSize(); fit(); }
  window.addEventListener('resize', refit);
  setTimeout(refit, 250);
  setTimeout(refit, 1000);

  if (cfg.route) {
    var a = cfg.route.from, b = cfg.route.to, color = cfg.route.color || '#2F6FDE';
    var straight = function () {
      L.polyline([[a.latitude, a.longitude], [b.latitude, b.longitude]],
        { color: color, weight: 5, dashArray: '8 10', opacity: .9 }).addTo(map);
    };
    fetch('https://router.project-osrm.org/route/v1/foot/' + a.longitude + ',' + a.latitude + ';' +
          b.longitude + ',' + b.latitude + '?overview=full&geometries=geojson')
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.routes || !j.routes[0]) return straight();
        var line = j.routes[0].geometry.coordinates.map(function (p) { return [p[1], p[0]]; });
        L.polyline(line, { color: color, weight: 6, opacity: .9 }).addTo(map);
        points = points.concat(line);
        fit();
      })
      .catch(straight);
  }
</script></body></html>`;
}
