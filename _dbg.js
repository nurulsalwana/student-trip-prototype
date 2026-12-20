// Temporary debug: gate check writes its decision to document.title. Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';

const old = "  if (state.bookingStep === 2) updateGenderEligibility();";
const rep = "  if (state.bookingStep === 2) { document.title = 'DBG cohort=[' + (state.departureCohort || '') + '] gender=[' + (state.bookingData.travelers[0] && state.bookingData.travelers[0].gender || '') + ']'; updateGenderEligibility(); }";
if (!s.includes(old)) { console.log('hook NOT FOUND'); process.exit(1); }
s = s.replace(old, rep);
fs.writeFileSync('assets/js/app.js', s);
console.log('debug probe added');
