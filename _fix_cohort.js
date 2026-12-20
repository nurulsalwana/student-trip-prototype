// Store the departure cohort on state so the booking flow can gate by gender.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';

// 1. after activeDeparture assignment, persist cohort
const anchor = "    selectableDepartures[0] ||\n    departures[0];";
if (!s.includes(anchor)) { console.log('anchor NOT FOUND'); process.exit(1); }
s = s.replace(anchor, anchor + nl + "  state.departureCohort = activeDeparture.cohort || '';");

// 2. getDepartureGenderRule reads from state instead of the local
s = s.replace(
  "  const d = activeDeparture || {};",
  "  const cohort = state.departureCohort || '';"
);
s = s.replace(
  "  if (!d.cohort) return null;\n  if (d.cohort === 'For women') return 'Female';\n  if (d.cohort === 'For men') return 'Male';\n  return null; // Open to all",
  "  if (cohort === 'For women') return 'Female';\n  if (cohort === 'For men') return 'Male';\n  return null; // Open to all"
);
// fallback if newline style differs
s = s.replace(
  "  if (!d.cohort) return null;" + nl + "  if (d.cohort === 'For women') return 'Female';" + nl + "  if (d.cohort === 'For men') return 'Male';" + nl + "  return null; // Open to all",
  "  if (cohort === 'For women') return 'Female';" + nl + "  if (cohort === 'For men') return 'Male';" + nl + "  return null; // Open to all"
);

fs.writeFileSync('assets/js/app.js', s);
console.log('cohort stored on state');
