// Booking fixes v2 (raw CRLF matches). Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';

// ---------- 1. Participants: add male/female cards ----------
const oldVac =
  "<div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">" + nl +
  "<span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.vacancies}</span>" + nl +
  "<div class=\"leading-tight\">" + nl +
  "<p class=\"text-sm font-semibold text-slate-800\">Vacancies</p>" + nl +
  "<p class=\"text-xs text-slate-500 mt-0.5\">of ${capacity} spots available</p>" + nl +
  "</div>" + nl +
  "</div>" + nl +
  "<div class=\"rounded-2xl bg-[#EBF5F0] px-4 py-3.5 flex items-center gap-3.5 text-slate-800\">" + nl +
  "<i data-lucide=\"alert-triangle\" class=\"w-6 h-6 text-[#68877B] shrink-0\"></i>" + nl +
  "<p class=\"text-xs sm:text-sm font-semibold leading-snug\">${activeDeparture.eligibility}</p>" + nl +
  "</div>";
const newVac =
  "<div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">" + nl +
  "<span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.vacancies}</span>" + nl +
  "<div class=\"leading-tight\">" + nl +
  "<p class=\"text-sm font-semibold text-slate-800\">Vacancies</p>" + nl +
  "<p class=\"text-xs text-slate-500 mt-0.5\">of ${capacity} spots available</p>" + nl +
  "</div>" + nl +
  "</div>" + nl +
  "${activeDeparture.male !== undefined && activeDeparture.cohort === 'Open to all' ? `" + nl +
  "<div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">" + nl +
  "<span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.male ?? 0}</span>" + nl +
  "<div class=\"leading-tight\">" + nl +
  "<p class=\"text-sm font-semibold text-slate-800\">Male</p>" + nl +
  "<p class=\"text-xs text-slate-500 mt-0.5\">signed up</p>" + nl +
  "</div>" + nl +
  "</div>" + nl +
  "<div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">" + nl +
  "<span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.female ?? 0}</span>" + nl +
  "<div class=\"leading-tight\">" + nl +
  "<p class=\"text-sm font-semibold text-slate-800\">Female</p>" + nl +
  "<p class=\"text-xs text-slate-500 mt-0.5\">signed up</p>" + nl +
  "</div>" + nl +
  "</div>" + nl +
  "` : ''}" + nl +
  "<div class=\"rounded-2xl bg-[#EBF5F0] px-4 py-3.5 flex items-center gap-3.5 text-slate-800\">" + nl +
  "<i data-lucide=\"alert-triangle\" class=\"w-6 h-6 text-[#68877B] shrink-0\"></i>" + nl +
  "<p class=\"text-xs sm:text-sm font-semibold leading-snug\">${activeDeparture.eligibility}</p>" + nl +
  "</div>";
if (!s.includes(oldVac)) { console.log('VAC NOT FOUND'); process.exit(1); }
s = s.replace(oldVac, newVac);
console.log('participants breakdown added');

// ---------- 2. Defaults: 1 pax + quad ----------
if (s.includes('pax: 2,')) { s = s.replace('pax: 2,', 'pax: 1,'); console.log('pax default 1'); }
if (s.includes("roomType: 'double',")) { s = s.replace("roomType: 'double',", "roomType: 'quad',"); console.log('room default quad'); }
// also the selectPackageAndBook default paxCount 2
s = s.replace("selectPackageAndBook('${pkg.id}', 2)", "selectPackageAndBook('${pkg.id}', 1)");
s = s.replace("onclick=\"selectPackageAndBook('${pkg.id}', 2)\"", "onclick=\"selectPackageAndBook('${pkg.id}', 1)\"");

fs.writeFileSync('assets/js/app.js', s);
console.log('defaults updated');
