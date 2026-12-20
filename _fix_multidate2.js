// Multi-date filter logic (CRLF-aware). Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const old = L([
  "    // date-range filter: trip must overlap the chosen window",
  "    if (dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end) {",
  "    return p.ret >= dateRangeFilter.start && p.dep <= dateRangeFilter.end;",
  "  }"
]);
const rep = L([
  "    // date-range filter: trip must have a date overlapping the chosen window",
  "    if (dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end) {",
  "      const dates = p.tripDates || [{ dep: p.dep, ret: p.ret }];",
  "      return dates.some(d => d.ret >= dateRangeFilter.start && d.dep <= dateRangeFilter.end);",
  "    }"
]);
if (!s.includes(old)) { console.log('filter logic NOT FOUND'); process.exit(1); }
s = s.replace(old, rep);
fs.writeFileSync('assets/js/app.js', s);
console.log('filter logic updated');
