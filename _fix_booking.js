// Booking fixes: participants male/female cards, gender eligibility gating,
// default 1 pax + quad room. Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

// ---------- 1. Participants section: add male/female breakdown cards ----------
const oldVac = L([
  "          <div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">",
  "          <span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.vacancies}</span>",
  "          <div class=\"leading-tight\">",
  "          <p class=\"text-sm font-semibold text-slate-800\">Vacancies</p>",
  "          <p class=\"text-xs text-slate-500 mt-0.5\">of ${capacity} spots available</p>",
  "          </div>",
  "          </div>",
  "",
  "          <div class=\"rounded-2xl bg-[#EBF5F0] px-4 py-3.5 flex items-center gap-3.5 text-slate-800\">",
  "          <i data-lucide=\"alert-triangle\" class=\"w-6 h-6 text-[#68877B] shrink-0\"></i>",
  "          <p class=\"text-xs sm:text-sm font-semibold leading-snug\">${activeDeparture.eligibility}</p>",
  "          </div>"
]);
const newVac = L([
  "          <div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">",
  "          <span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.vacancies}</span>",
  "          <div class=\"leading-tight\">",
  "          <p class=\"text-sm font-semibold text-slate-800\">Vacancies</p>",
  "          <p class=\"text-xs text-slate-500 mt-0.5\">of ${capacity} spots available</p>",
  "          </div>",
  "          </div>",
  "          ${activeDeparture.male !== undefined && activeDeparture.cohort === 'Open to all' ? `",
  "          <div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">",
  "          <span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.male ?? 0}</span>",
  "          <div class=\"leading-tight\">",
  "          <p class=\"text-sm font-semibold text-slate-800\">Male</p>",
  "          <p class=\"text-xs text-slate-500 mt-0.5\">signed up</p>",
  "          </div>",
  "          </div>",
  "          <div class=\"rounded-2xl bg-[#F8FAFC] px-5 py-3.5 flex items-center gap-5\">",
  "          <span class=\"text-2xl font-medium text-slate-700 w-6 text-center\">${activeDeparture.female ?? 0}</span>",
  "          <div class=\"leading-tight\">",
  "          <p class=\"text-sm font-semibold text-slate-800\">Female</p>",
  "          <p class=\"text-xs text-slate-500 mt-0.5\">signed up</p>",
  "          </div>",
  "          </div>",
  "          ` : ''}",
  "          <div class=\"rounded-2xl bg-[#EBF5F0] px-4 py-3.5 flex items-center gap-3.5 text-slate-800\">",
  "          <i data-lucide=\"alert-triangle\" class=\"w-6 h-6 text-[#68877B] shrink-0\"></i>",
  "          <p class=\"text-xs sm:text-sm font-semibold leading-snug\">${activeDeparture.eligibility}</p>",
  "          </div>"
]);
if (!s.includes(oldVac)) { console.log('VAC BLOCK NOT FOUND'); process.exit(1); }
s = s.replace(oldVac, newVac);
console.log('participants breakdown added');

// ---------- 2. Booking flow: default 1 pax + quad room ----------
const oldState = "      bookingStep: 1, // 1: Select pax & room, 2: Pax details, 3: Booking details, 4: Payment";
if (s.includes(oldState)) {
  // find bookingData defaults: pax: 2, roomType: 'double'
  s = s.replace("pax: 2,", "pax: 1,");
  s = s.replace("roomType: 'double',", "roomType: 'quad',");
  console.log('booking defaults set to 1 pax / quad');
} else console.log('state anchor missing — check manually');

// ---------- 3. Gender eligibility gating in booking flow ----------
// When the selected departure is single-gender and the chosen gender mismatches,
// disable Continue and show an error below the gender radio options.
// Find renderBookingView's gender section — search for the gender radio code
const gIdx = s.indexOf("state.bookingData.travelers[${idx}].gender='Female'");
console.log('gender radio found at', gIdx > -1);

fs.writeFileSync('assets/js/app.js', s);
