// Wrap showPlaceDetail in try-catch to surface runtime errors via title.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const oldOpen = L([
  "    function showPlaceDetail(id) {",
  "      const p = MAP_PLACES.find(x => x.id === id);",
  "      if (!p) return;",
  "      openAppModal(`"
]);
const newOpen = L([
  "    function showPlaceDetail(id) {",
  "      try {",
  "      const p = MAP_PLACES.find(x => x.id === id);",
  "      if (!p) return;",
  "      openAppModal(`"
]);
if (!s.includes(oldOpen)) { console.log('open NOT FOUND'); process.exit(1); }
s = s.replace(oldOpen, newOpen);

const oldEnd = L([
  "      `);",
  "    }",
  "",
  "    // Simulated hand-off to Google Maps: show a brief redirect popup,"
]);
const newEnd = L([
  "      `);",
  "      } catch(err) { document.title = 'ERR: ' + err.message; }",
  "    }",
  "",
  "    // Simulated hand-off to Google Maps: show a brief redirect popup,"
]);
if (!s.includes(oldEnd)) { console.log('end NOT FOUND'); process.exit(1); }
s = s.replace(oldEnd, newEnd);

fs.writeFileSync('muslim-guide.html', s);
console.log('try-catch wrapped');
