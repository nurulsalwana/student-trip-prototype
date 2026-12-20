// Remove the dead modal-version demoBooking + demoPackageDetail (leftover dupes).
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const i1 = s.indexOf('function demoBooking');
const i2 = s.indexOf('function demoBooking', i1 + 1);

// the dead block: from i2 up to and including its demoPackageDetail's closing '}',
// which is followed by 'function selectPackageAndBook'
const selIdx = s.indexOf('function selectPackageAndBook', i2);
if (selIdx === -1) { console.log('selectPackageAndBook after i2 not found'); process.exit(1); }
// walk back from selIdx to find the preceding '}' at line start
const before = s.slice(0, selIdx);
const lines = before.split('\n');
let cutLine = -1;
for (let li = lines.length - 1; li >= 0; li--) {
  if (lines[li].trim() === '}') { cutLine = li; break; }
}
console.log('cut before line', cutLine + 1, ':', lines[cutLine]);
// remove lines from i2's line to cutLine (inclusive)
const i2Line = before.slice(0, i2).split('\n').length - 1;
const kept = lines.slice(0, i2Line).concat(lines.slice(cutLine + 1));
s = lines.slice(0, i2Line).join('\n') + '\n' + lines.slice(cutLine + 1).join('\n');
fs.writeFileSync('assets/js/app.js', s);
console.log('dead block removed');
