// Location consent v2: "Not now" no longer permanently blocks within the
// session; add a "Use my location" button under the map to opt in later.
// Run once.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// 1. Session storage only stores 'yes'; "Not now" just hides for the current
//    page view (no sticky refusal). Decline clears USER_LOCATION only.
const oldDecline = L([
  "    function declineLocationConsent() {",
  "      try { sessionStorage.setItem('st_location_consent', 'no'); } catch (e) {}",
  "      closeAppModal();",
  "      applyNoLocation();",
  "      showToast('Location disabled — distances and user marker are hidden.');",
  "    }"
]);
const newDecline = L([
  "    function declineLocationConsent() {",
  "      // Not sticky: user can still opt in later via the 'Use my location'",
  "      " + "button under the map, or by reloading (popup shows again).",
  "      closeAppModal();",
  "      applyNoLocation();",
  "      showToast('Location disabled — use the button under the map to enable it anytime.');",
  "    }"
]);
if (!s.includes(oldDecline)) { console.log('decline NOT FOUND'); process.exit(1); }
s = s.replace(oldDecline, newDecline);

// 2. askLocationPermission: drop the sticky 'no' branch
const oldAsk = L([
  "      if (consent === 'yes') { requestUserLocation(); return; }",
  "      if (consent === 'no') { applyNoLocation(); return; }"
]);
const newAsk = L([
  "      if (consent === 'yes') { requestUserLocation(); return; }"
]);
if (!s.includes(oldAsk)) { console.log('ask NOT FOUND'); process.exit(1); }
s = s.replace(oldAsk, newAsk);

// 3. requestUserLocation: create the marker if it was removed, not just move it
const oldReq = L([
  "    function requestUserLocation() {",
  "      if (USER_LOCATION === null) return; // user declined",
  "      if (!navigator.geolocation) return;",
  "      navigator.geolocation.getCurrentPosition(",
  "        (pos) => {",
  "          USER_LOCATION = { lat: pos.coords.latitude, lng: pos.coords.longitude };",
  "          if (userMarker) userMarker.setLatLng([USER_LOCATION.lat, USER_LOCATION.lng]);",
  "          const pop = userMarker && userMarker.getPopup();",
  "          if (pop) pop.setContent('Your current location');",
  "          renderMapPins();",
  "          renderHalalList();",
  "          map.setView([USER_LOCATION.lat, USER_LOCATION.lng], 14);",
  "          const status = document.getElementById('qibla-status');",
  "        },",
  "        (err) => {",
  "          // denied or unavailable - demo point stays, no error UI needed",
  "        },",
  "        { enableHighAccuracy: true, timeout: 8000 }",
  "      );",
  "    }"
]);
const newReq = L([
  "    function requestUserLocation() {",
  "      if (!navigator.geolocation) { showToast('Geolocation is not supported on this device.'); return; }",
  "      navigator.geolocation.getCurrentPosition(",
  "        (pos) => {",
  "          USER_LOCATION = { lat: pos.coords.latitude, lng: pos.coords.longitude };",
  "          // (re)create the marker if it was removed by 'Not now'",
  "          if (!userMarker) {",
  "            userMarker = L.circleMarker([USER_LOCATION.lat, USER_LOCATION.lng], {",
  "              radius: 8,",
  "              color: '#FFFFFF',",
  "              weight: 3,",
  "              fillColor: '#2563EB',",
  "              fillOpacity: 1",
  "            }).addTo(map).bindPopup('Your current location');",
  "          } else {",
  "            userMarker.setLatLng([USER_LOCATION.lat, USER_LOCATION.lng]);",
  "          }",
  "          renderMapPins();",
  "          renderHalalList();",
  "          map.setView([USER_LOCATION.lat, USER_LOCATION.lng], 14);",
  "          showToast('Location enabled — distances updated.');",
  "        },",
  "        (err) => {",
  "          showToast(err.code === err.PERMISSION_DENIED ? 'Location permission denied in the browser.' : 'Unable to get your location.');",
  "        },",
  "        { enableHighAccuracy: true, timeout: 8000 }",
  "      );",
  "    }"
]);
if (!s.includes(oldReq)) { console.log('req NOT FOUND'); process.exit(1); }
s = s.replace(oldReq, newReq);

// 4. Add the "Use my location" button under the map (next to the caption)
const oldCaption = '              <p class="text-[11px] text-slate-400 mt-2">Drag to pan, scroll or pinch to zoom. Tap a pin for details — the blue dot marks your current location (real position when you allow location access, demo point otherwise).</p>';
const newCaption = `              <div class="flex items-center justify-between gap-3 mt-2">
                <p class="text-[11px] text-slate-400">Drag to pan, scroll or pinch to zoom. Tap a pin for details — the blue dot marks your current location.</p>
                <button type="button" onclick="grantLocationConsent()" class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
                  <i data-lucide="locate-fixed" class="w-4 h-4"></i>
                  <span>Use my location</span>
                </button>
              </div>`;
if (!s.includes(oldCaption)) { console.log('CAPTION NOT FOUND'); process.exit(1); }
s = s.replace(oldCaption, newCaption);

// 5. grantLocationConsent should create marker even without prior map marker
const oldGrant = "    function grantLocationConsent() {\n      try { sessionStorage.setItem('st_location_consent', 'yes'); } catch (e) {}\n      closeAppModal();\n      requestUserLocation();\n    }";
const newGrant = "    function grantLocationConsent() {\n      try { sessionStorage.setItem('st_location_consent', 'yes'); } catch (e) {}\n      closeAppModal();\n      requestUserLocation();\n    }"; // unchanged
fs.writeFileSync('muslim-guide.html', s);
console.log('consent v2 applied');
