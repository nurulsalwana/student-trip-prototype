// Move the eligibility hook to AFTER the DOM insertion in renderBookingView.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';

// 1. remove the misplaced hook in the step-2 branch
const oldHook = nl + "      setTimeout(() => { if (typeof updateGenderEligibility === 'function') updateGenderEligibility(); }, 0);";
if (s.includes(oldHook)) {
  s = s.replace(oldHook, '');
  console.log('misplaced hook removed');
} else console.log('misplaced hook not found');

// 2. add the call after createIcons() inside renderBookingView
const anchor = "lucide.createIcons();\n}\n\nfunction updateBookingPax(delta) {";
if (!s.includes(anchor)) { console.log('anchor NOT FOUND'); process.exit(1); }
s = s.replace(anchor, "lucide.createIcons();\nif (state.bookingStep === 2) updateGenderEligibility();\n}\n\nfunction updateBookingPax(delta) {");

fs.writeFileSync('assets/js/app.js', s);
console.log('hook moved after DOM insertion');
