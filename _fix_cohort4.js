// Fix: set state.departureCohort from the ACTIVE departure (matching departureOptionId),
// not sched[0]. Also reset departureOptionId per package so a stale id doesn't leak.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// 1. selectPackageAndBook: compute cohort from the departure that will be ACTIVE
//    (getPackageDepartures with the default tier, filtered by departureOptionId or first available)
const old = L([
  "  // carry the departure's gender rule into the booking flow",
  "  const sched = (DEPARTURE_SCHEDULES[packageId] || DEPARTURE_SCHEDULES.tioman);",
  "  const first = sched[0] || {};",
  "  state.departureCohort = first.cohort || '';"
]);
const rep = L([
  "  // carry the ACTIVE departure's gender rule into the booking flow",
  "  const deps = getPackageDepartures(packageId, 4);",
  "  const act = deps.find(d => d.id === state.bookingData.departureOptionId && d.status === 'Available') ||",
  "    deps.filter(d => d.status === 'Available')[0] || deps[0] || {};",
  "  state.departureCohort = act.cohort || '';",
  "  state.bookingData.departureOptionId = act.id;"
]);
if (!s.includes(old)) { console.log('cohort block NOT FOUND'); process.exit(1); }
s = s.replace(old, rep);

// 2. Also set state.departureCohort in renderBookingView's hook context — the render already
//    has activeDeparture computed locally; update state there too. Find 'const activeDeparture =' block end
//    and add state sync after the selectableDepartures assignment (already exists from earlier fix).
//    The existing line sets state.departureCohort = activeDeparture.cohort — that's in renderPackageDetailView.
//    Add the same in renderBookingView after computing activeDeparture (search for activeDeparture there):
// The booking view computes activeDeparture? It uses state.bookingData.departureOptionId + getPackageDepartures.
// Insert after 'const pricing = getBookingPricing();' in renderBookingView:
const rbAnchor = "  const pricing = getBookingPricing();";
if (!s.includes(rbAnchor)) { console.log('pricing anchor NOT FOUND'); process.exit(1); }
const cohortSync = nl + "  const bd = getPackageDepartures(state.bookingData.packageId, state.bookingData.packageTier === 8 ? 8 : 4);" + nl +
  "  const bdActive = bd.find(d => d.id === state.bookingData.departureOptionId) || bd[0];" + nl +
  "  state.departureCohort = bdActive.cohort || '';";
s = s.replace(rbAnchor, rbAnchor + cohortSync);

fs.writeFileSync('assets/js/app.js', s);
console.log('cohort now derived from ACTIVE departure');
