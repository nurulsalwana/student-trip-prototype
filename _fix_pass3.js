// Pass 3: helper fn + error fallback + grant fallback. Run once.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// helper before requestUserLocation
const anchor = "    function requestUserLocation() {";
if (!s.includes(anchor)) { console.log('anchor NOT FOUND'); process.exit(1); }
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
  "      }).addTo(map).bindPopup('Your current location');",
  "    }",
  ""
]);
s = s.replace(anchor, helper + anchor);

// success handler -> use helper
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

// error handler -> demo fallback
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

// grant fallback
const oldGrant = L([
  "    function grantLocationConsent() {",
  "      closeAppModal();",
  "      requestUserLocation();",
  "    }"
]);
const newGrant = L([
  "    function grantLocationConsent() {",
  "      // Show campus-relative distances immediately; they refine to the",
  "      // real position once the GPS result arrives.",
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
console.log('pass 3 applied');
