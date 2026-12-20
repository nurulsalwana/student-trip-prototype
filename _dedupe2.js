// Remove the duplicate old-modal demoBooking/demoPackageDetail definitions.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');

// find the second demoBooking definition block (the modal one) and remove through its end
const i1 = s.indexOf('function demoBooking');
const i2 = s.indexOf('function demoBooking', i1 + 1);
const i3 = s.indexOf('function demoPackageDetail', i2 + 1);
const i4 = s.indexOf('function demoPackageDetail', i3 + 1);
// the second pair ends where selectPackageAndBook begins
const endMarker = 'function selectPackageAndBook';
const end = s.indexOf(endMarker, i2);
if (i2 === -1 || end === -1) { console.log('duplicates not found as expected'); process.exit(1); }
// keep everything up to end of first pair (i3..i4 region belongs to first pair's demoPackageDetail
// — actually first pair = toast versions: demoBooking(i1), demoPackageDetail(i3). Second pair:
// demoBooking(i2), demoPackageDetail(i4). Remove from i2 through end marker.
s = s.slice(0, i2) + s.slice(end);
fs.writeFileSync('assets/js/app.js', s);

// verify
const check = fs.readFileSync('assets/js/app.js', 'utf8');
let idx = -1; const count = [];
while ((idx = check.indexOf('function demoBooking', idx + 1)) > 0) count.push(idx);
console.log('demoBooking defs now:', count.length);
console.log('modal version remains:', check.includes('openAppModal(`\n    <div class="py-6 text-center space-y-4">'));
