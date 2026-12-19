// Distances/marker hidden by default on each load; shown only after "Yes, enable".
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// 1. initMuslimMap: don't create the user marker at all on load
const oldInit = L([
  "      // user location marker (blue dot) - starts at demo point,",
  "      // moves to the real position once geolocation resolves.",
  "      // Rendered in the top pane so it never hides under place pins.",
  "      map.createPane('userPane');",
  "      const up = map.getPane('userPane');",
  "      up.style.zIndex = 650;",
  "      up.style.pointerEvents = 'none';",
  "      userMarker = L.circleMarker([USER_LOCATION.lat, USER_LOCATION.lng], {",
  "        radius: 8,",
  "        color: '#FFFFFF',",
  "        weight: 3,",
  "        fillColor: '#2563EB',",
  "        fillOpacity: 1,",
  "        pane: 'userPane'",
  "      }).addTo(map).bindPopup('Your current location (demo)');",
  "",
  "      renderMapPins();"
]);
const newInit = L([
  "      // Highest pane so the user dot never hides under place pins",
  "      map.createPane('userPane');",
  "      const up = map.getPane('userPane');",
  "      up.style.zIndex = 650;",
  "      up.style.pointerEvents = 'none';",
  "      // The user marker is NOT created at load — it appears only after",
  "      " + "the user enables location via the popup or the button.",
  "      renderMapPins();"
]);
if (!s.includes(oldInit)) { console.log('INIT NOT FOUND'); process.exit(1); }
s = s.replace(oldInit, newInit);

// 2. requestUserLocation success: always create the marker (pane included) —
//    the existing recreate branch already does this. Also restore USER_LOCATION
//    default before asking: set demo point at load so distances hide.
const oldDecl = "    let USER_LOCATION = { lat: 3.1218, lng: 101.6770 }; // demo default: UM campus; replaced by real geolocation when permitted";
const newDecl = "    let USER_LOCATION = null; // set only after the user enables location (demo or real)";
if (!s.includes(oldDecl)) { console.log('DECL NOT FOUND'); process.exit(1); }
s = s.replace(oldDecl, newDecl);

// 3. "Use my location" button: on success set USER_LOCATION from real GPS (already does)
//    but ALSO when the user answers "Yes, enable" without a GPS result yet, fall back to demo point
//    so distances show relative to UM. Update requestUserLocation error path to use demo point:
const oldErr = L([
  "        (err) => {",
  "          if (err.code === err.PERMISSION_DENIED) {",
  "            showToast('Location permission denied in the browser — enable it from your browser settings to use this.');",
  "          } else {",
  "            showToast('Unable to get your location right now. Please try again.');",
  "          }",
  "        },"
]);
const newErr = L([
  "        (err) => {",
  "          // Fall back to the demo campus point so distances still work",
  "          USER_LOCATION = { lat: 3.1218, lng: 101.6770 };",
  "          createUserMarker();",
  "          renderMapPins();",
  "          renderHalalList();",
  "          if (err.code === err.PERMISSION_DENIED) {",
  "            showToast('Browser location denied — showing campus distances from the demo point.');",
  "          } else {",
  "            showToast('Unable to get your location — showing campus distances from the demo point.');",
  "          }",
  "        },"
]);
if (!s.includes(oldErr)) { console.log('ERR NOT FOUND'); process.exit(1); }
s = s.replace(oldErr, newErr);

// 4. extract createUserMarker helper; use in both places
const helperAnchor = "    function requestUserLocation() {";
const helper = L([
  "    function createUserMarker() {",
  "      if (userMarker) {",
  "        userMarker.setLatLng([USER_LOCATION.lat, USER_LOCATION.lng]);",
  "        return;",
  "      }",
  "      userMarker = L.circleMarker([USER_LOCATION.lat, USER_LOCATION.lng], {",
  "        radius: 8,",
  "        color: '#FFFFFF',",
  "        weight: 3,",
  "        fillColor: '#2563EB',",
  "        fillOpacity: 1,",
  "        pane: 'userPane'",
  "      }).addTo(map).bindPopup(USER_LOCATION ? 'Your current location' : 'Your current location');",
  "    }",
  ""
]);
if (!s.includes(helperAnchor)) { console.log('helper anchor NOT FOUND'); process.exit(1); }
s = s.replace(helperAnchor, helper + helperAnchor);

// 5. simplify requestUserLocation success handler to use the helper
const oldSuccess = L([
  "          if (!userMarker) {",
  "            userMarker = L.circleMarker([USER_LOCATION.lat, USER_LOCATION.lng], {",
  "              radius: 8,",
  "              color: '#FFFFFF',",
  "              weight: 3,",
  "              fillColor: '#2563EB',",
  "              fillOpacity: 1,",
  "              pane: 'userPane'",
  "            }).addTo(map).bindPopup('Your current location');",
  "          } else {",
  "            userMarker.setLatLng([USER_LOCATION.lat, USER_LOCATION.lng]);",
  "          }",
  "          renderMapPins();",
  "          renderHalalList();",
  "          map.setView([USER_LOCATION.lat, USER_LOCATION.lng], 14);"
]);
const newSuccess = L([
  "          createUserMarker();",
  "          renderMapPins();",
  "          renderHalalList();",
  "          map.setView([USER_LOCATION.lat, USER_LOCATION.lng], 14);"
]);
if (!s.includes(oldSuccess)) { console.log('SUCCESS NOT FOUND'); process.exit(1); }
s = s.replace(oldSuccess, newSuccess);

// 6. "Not now" click: applyNoLocation sets USER_LOCATION=null; on Yes from popup,
//    if geolocation fails we already fall back to demo point. Also "Yes" before GPS
//    resolves: set demo point immediately so distances appear at once.
const oldGrant = L([
  "    function grantLocationConsent() {",
  "      closeAppModal();",
  "      requestUserLocation();",
  "    }"
]);
const newGrant = L([
  "    function grantLocationConsent() {",
  "      // Show campus-relative distances immediately; they refine to the",
  "      " + "real position once the GPS result arrives.",
  "      if (USER_LOCATION === null) {",
  "        USER_LOCATION = { lat: 3.1218, lng: 101.6770 };",
  "        createUserMarker();",
  "        renderMapPins();",
  "        renderHalalList();",
  "        map.setView([USER_LOCATION.lat, USER_LOCATION.lng], 14);",
  "      }",
  "      requestUserLocation();",
  "    }"
]);
if (!s.includes(oldGrant)) { console.log('GRANT NOT FOUND'); process.exit(1); }
s = s.replace(oldGrant, newGrant);

fs.writeFileSync('muslim-guide.html', s);
console.log('load-default-hidden + helpers applied');
