// Remove the duplicate tierErr lines (raw). Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const dup = "  const tierErr = document.getElementById('calc-tier-err');\r\n  if (tierErr) tierErr.classList.add('hidden');\r\n  if (!pkgId) {";
const rep = "  if (!pkgId) {";
if (!s.includes(dup)) { console.log('DUP NOT FOUND'); process.exit(1); }
s = s.replace(dup, rep);
fs.writeFileSync('assets/js/app.js', s);
console.log('duplicate removed');
