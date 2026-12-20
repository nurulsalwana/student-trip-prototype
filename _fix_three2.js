// Three fixes v2 (matches actual file content). Run once.
const fs = require('fs');
const nl = fs.readFileSync('assets/js/app.js', 'utf8').includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// ---------- 1. Date bar layout ----------
let t = fs.readFileSync('travel-packages.html', 'utf8');
const oldBar = L([
  '<div class="bg-white rounded-2xl border border-slate-200 p-4 lg:w-[440px] lg:shrink-0">',
  '  <div class="flex flex-col lg:flex-row lg:items-end gap-3">',
  '    <div class="flex-1 min-w-[180px]">',
  '      <label class="block text-[11px] font-bold text-slate-700 mb-1">Departure from (trip starting on/after)</label>',
  '      <input id="pkg-date-start" type="date" onchange="applyDateFilter()" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-mint-600" />',
  '    </div>',
  '    <div class="flex-1 min-w-[180px]">',
  '      <label class="block text-[11px] font-bold text-slate-700 mb-1">Return by (trip ending on/before)</label>',
  '      <input id="pkg-date-end" type="date" onchange="applyDateFilter()" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-mint-600" />',
  '    </div>',
  '    <button type="button" onclick="clearDateFilter()" class="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition self-end">Clear dates</button>',
  '  </div>',
  '  <p id="pkg-date-status" class="text-[11px] text-slate-400 mt-2">Showing all packages. Pick a date range to see trips within your timeline.</p>',
  '</div>'
]);
const newBar = L([
  '<div class="bg-white rounded-2xl border border-slate-200 p-4 lg:w-[440px] lg:shrink-0">',
  '  <div class="flex flex-col lg:flex-row lg:items-end gap-3">',
  '    <div class="flex-1 min-w-0">',
  '      <label class="block text-[11px] font-bold text-slate-700 mb-1 whitespace-nowrap">Departure from (trip starting on/after)</label>',
  '      <input id="pkg-date-start" type="date" onchange="applyDateFilter()" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-mint-600" />',
  '    </div>',
  '    <div class="flex-1 min-w-0">',
  '      <label class="block text-[11px] font-bold text-slate-700 mb-1 whitespace-nowrap">Return by (trip ending on/before)</label>',
  '      <input id="pkg-date-end" type="date" onchange="applyDateFilter()" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-mint-600" />',
  '    </div>',
  '    <button type="button" onclick="clearDateFilter()" class="w-full lg:w-auto px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition lg:self-end">Clear dates</button>',
  '  </div>',
  '  <p id="pkg-date-status" class="text-[11px] text-slate-400 mt-2">Showing all packages and programmes. Pick a date range to narrow down.</p>',
  '</div>'
]);
if (!t.includes(oldBar)) { console.log('DATE BAR NOT FOUND'); process.exit(1); }
t = t.replace(oldBar, newBar);
console.log('date bar fixed');

// ---------- 2. Regular catalog grid 3-col at lg ----------
if (t.includes('md:grid-cols-2 gap-6" id="packages-catalog-grid"')) {
  t = t.replace('md:grid-cols-2 gap-6" id="packages-catalog-grid"', 'md:grid-cols-2 lg:grid-cols-3 gap-6" id="packages-catalog-grid"');
  console.log('catalog grid 3-col at lg');
}

// ---------- 3. app.js changes ----------
let s = fs.readFileSync('assets/js/app.js', 'utf8');

// intakeToISO helper
if (!s.includes('function intakeToISO')) {
  const anchor = 'function renderSpecialProgrammesView() {';
  const convFn = L([
    'function intakeToISO(str) {',
    "  const m = str.match(/(\\d{1,2}) (\\w+) (\\d{4})/);",
    '  if (!m) return null;',
    "  const months = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };",
    "  return m[3] + '-' + months[m[2]] + '-' + m[1].padStart(2, '0');",
    '}',
    ''
  ]);
  s = s.replace(anchor, convFn + anchor);
  console.log('intakeToISO added');
}

// special render: filter by date window
const oldSp = L([
  "const grid = document.getElementById('special-programmes-grid');",
  'if (!grid) return;',
  'const categories = [...new Set(SPECIAL_PROGRAMMES.map(p => p.category))];'
]);
const newSp = L([
  "const grid = document.getElementById('special-programmes-grid');",
  'if (!grid) return;',
  'const list = dateRangeFilter && dateRangeFilter.start && dateRangeFilter.end',
  '  ? SPECIAL_PROGRAMMES.filter(p => {',
  '      const iso = intakeToISO(p.nextIntake);',
  '      return iso && iso >= dateRangeFilter.start && iso <= dateRangeFilter.end;',
  '    })',
  '  : SPECIAL_PROGRAMMES;',
  'const categories = [...new Set(list.map(p => p.category))];'
]);
if (!s.includes(oldSp)) { console.log('special render NOT FOUND'); process.exit(1); }
s = s.replace(oldSp, newSp);

// items from filtered list
s = s.replace(
  "const items = SPECIAL_PROGRAMMES.filter(p => p.category === cat);",
  'const items = list.filter(p => p.category === cat);'
);

// empty-state note for special programmes when filter yields none
s = s.replace(
  L(['</div>', '`;']).join('\r\n'),
  L(['</div>', '`;']).join('\r\n')
); // no-op; handle emptiness below

// status text tweak
s = s.replace(
  "    if (status) status.textContent = 'Showing all packages. Pick a date range to see trips within your timeline.';",
  "    if (status) status.textContent = 'Showing all packages and programmes. Pick a date range to narrow down.';"
);
s = s.replace(
  "    if (status) status.textContent = 'Showing trips departing on/after ' + start + ' and returning by ' + end + '.';",
  "    if (status) status.textContent = 'Showing trips and programmes with intakes from ' + start + ' to ' + end + '.';"
);
s = s.replace(
  "    if (status) status.textContent = 'Showing trips departing on/after ' + start + '.';",
  "    if (status) status.textContent = 'Showing trips and programmes departing on/after ' + start + '.';"
);
s = s.replace(
  "    if (status) status.textContent = 'Showing trips returning by ' + end + '.';",
  "    if (status) status.textContent = 'Showing trips and programmes returning by ' + end + '.';"
);

fs.writeFileSync('assets/js/app.js', s);
fs.writeFileSync('travel-packages.html', t);
console.log('all fixes applied');
