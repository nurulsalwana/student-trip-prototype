// Multi-date support v2 (CRLF-safe, correct order). Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// ---------- 1. tripDates arrays for the three packages ----------
const swaps = [
  ['dep: "2026-11-28", ret: "2026-11-30",', `tripDates: [
          { dep: '2026-12-20', ret: '2026-12-22' },
          { dep: '2026-12-27', ret: '2026-12-29' },
          { dep: '2027-01-24', ret: '2027-01-26' }
        ],`],
  ['dep: "2026-12-05", ret: "2026-12-07",', `tripDates: [
          { dep: '2026-12-29', ret: '2026-12-31' },
          { dep: '2027-01-05', ret: '2027-01-07' }
        ],`],
  ['dep: "2026-12-12", ret: "2026-12-14",', `tripDates: [
          { dep: '2026-12-20', ret: '2026-12-22' },
          { dep: '2027-01-03', ret: '2027-01-05' },
          { dep: '2027-01-17', ret: '2027-01-19' },
          { dep: '2027-01-31', ret: '2027-02-02' }
        ],`]
];
let applied = 0;
for (const [oldStr, newStr] of swaps) {
  if (s.includes(oldStr)) { s = s.replace(oldStr, newStr); applied++; }
}
console.log('tripDates applied:', applied + '/3');

// ---------- 2. Filter logic ----------
const oldF = L([
  "    // date-range filter: trip must overlap the chosen window",
  "    if (dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end) {",
  "    return p.ret >= dateRangeFilter.start && p.dep <= dateRangeFilter.end;",
  "  }"
]);
const newF = L([
  "    // date-range filter: trip must have a date overlapping the chosen window",
  "    if (dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end) {",
  "      const dates = p.tripDates || [{ dep: p.dep, ret: p.ret }];",
  "      return dates.some(d => d.ret >= dateRangeFilter.start && d.dep <= dateRangeFilter.end);",
  "    }"
]);
if (!s.includes(oldF)) { console.log('filter logic STILL NOT FOUND'); process.exit(1); }
s = s.replace(oldF, newF);

fs.writeFileSync('assets/js/app.js', s);
console.log('multi-date support complete');
