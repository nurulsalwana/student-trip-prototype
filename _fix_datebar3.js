// Date bar: grid layout so labels/clear button align cleanly at all widths.
const fs = require('fs');
let t = fs.readFileSync('travel-packages.html', 'utf8');
const nl = t.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const old = L([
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
const neu = L([
  '<div class="bg-white rounded-2xl border border-slate-200 p-4 lg:w-[500px] lg:shrink-0">',
  '  <div class="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-end">',
  '    <div>',
  '      <label class="block text-[11px] font-bold text-slate-700 mb-1">Departure from (trip starting on/after)</label>',
  '      <input id="pkg-date-start" type="date" onchange="applyDateFilter()" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-mint-600" />',
  '    </div>',
  '    <div>',
  '      <label class="block text-[11px] font-bold text-slate-700 mb-1">Return by (trip ending on/before)</label>',
  '      <input id="pkg-date-end" type="date" onchange="applyDateFilter()" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-mint-600" />',
  '    </div>',
  '    <button type="button" onclick="clearDateFilter()" class="w-full md:w-auto px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition">Clear dates</button>',
  '  </div>',
  '  <p id="pkg-date-status" class="text-[11px] text-slate-400 mt-2">Showing all packages and programmes. Pick a date range to narrow down.</p>',
  '</div>'
]);
if (!t.includes(old)) { console.log('DATE BAR NOT FOUND'); process.exit(1); }
t = t.replace(old, neu);
fs.writeFileSync('travel-packages.html', t);
console.log('date bar layout fixed');
