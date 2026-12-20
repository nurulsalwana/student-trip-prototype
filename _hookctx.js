// Show hook context. Run once.
const fs = require('fs');
const s = fs.readFileSync('assets/js/app.js', 'utf8');
const hookPos = s.indexOf('if (state.bookingStep === 2) updateGenderEligibility();');
const lineNum = s.slice(0, hookPos).split('\n').length;
const lines = s.split('\n');
console.log('hook at line', lineNum);
console.log(lines.slice(lineNum - 10, lineNum + 3).join('\n'));
