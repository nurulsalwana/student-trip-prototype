// Qibla compass redesign per proposal: fixed upward needle, rotating dial
// (letters + kaaba), green outline when aligned. Run once.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');

// ---------- 1. Markup: static needle + rotating dial wrapper ----------
const oldDial = L_(s, [
  '              <div class="relative w-40 h-40 rounded-full border-4 border-slate-200 flex items-center justify-center bg-mint-50">',
  '                <span class="absolute top-2 text-[10px] font-bold text-slate-500">N</span>',
  '                <span class="absolute bottom-2 text-[10px] font-bold text-slate-500">S</span>',
  '                <span class="absolute left-2 text-[10px] font-bold text-slate-500">W</span>',
  '                <span class="absolute right-2 text-[10px] font-bold text-slate-500">E</span>',
  '                <div id="qibla-needle" class="absolute w-1 h-16 bg-slate-900 rounded-full origin-bottom transition-transform duration-150" style="bottom: 50%; transform: rotate(292deg);"></div>',
  '                <div id="qibla-kaaba" class="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center text-xl select-none pointer-events-none" style="transform: rotate(0deg) translateY(-70px);"><span style="display:inline-block;">🕋</span></div>',
  '              </div>'
]);
function L_(src, arr) { return arr.join(src.includes('\r\n') ? '\r\n' : '\n'); }

const newDial = L_(s, [
  '              <div class="relative w-40 h-40 rounded-full border-4 flex items-center justify-center bg-mint-50 transition-colors duration-200" id="qibla-dial-ring" style="border-color: #E2E8F0;">',
  '                <div id="qibla-dial" class="absolute inset-1 transition-transform duration-150" style="transform: rotate(0deg);">',
  '                  <span id="dial-n" class="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">N</span>',
  '                  <span class="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">S</span>',
  '                  <span class="absolute left-1 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500">W</span>',
  '                  <span class="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500">E</span>',
  '                  <div id="qibla-kaaba" class="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center text-xl select-none pointer-events-none rounded-full border-2 transition-colors duration-200" style="transform: rotate(0deg) translateY(-70px); border-color: transparent;">🕋</div>',
  '                </div>',
  '                <div class="absolute w-1 h-16 bg-slate-900 rounded-full" style="bottom: 50%;"></div>',
  '              </div>'
]);

if (!s.includes(oldDial)) { console.log('DIAL NOT FOUND'); process.exit(1); }
s = s.replace(oldDial, newDial);

// ---------- 2. Status text hint update ----------
s = s.replace(
  'Bearing shown for Kuala Lumpur. On a phone, tap the button above to use the real compass — then rotate until the needle points to the 🕋 at the top.',
  'Bearing shown for Kuala Lumpur. On a phone, tap the button above — then rotate until the 🕋 reaches the top of the dial. A green ring will confirm you are facing Qibla.'
);
s = s.replace(
  'Compass active. Rotate your phone until the needle points at the 🕋 at the top — your phone is then facing Qibla.',
  'Compass active. Rotate until the 🕋 reaches the top of the dial — the green ring confirms Qibla.'
);
s = s.replace(
  'Compass active — bearing computed from your current location.',
  'Compass active — bearing computed from your location. Rotate until the 🕋 reaches the top.'
);

// ---------- 3. renderQibla: rotate the dial, keep needle fixed; alignment ring ----------
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const oldFn = L([
  "function renderQibla() {",
  "      const needle = document.getElementById('qibla-needle');",
  "      const kaaba = document.getElementById('qibla-kaaba');",
  "      const label = document.getElementById('qibla-heading');",
  "      // Compass mode: the needle shows where Qibla is relative to the top",
  "      // of the phone. The kaaba marker stays fixed at the top of the dial;",
  "      " + "rotate the phone until the needle points at it (rotation = 0).",
  "      const rotation = compassActive && currentHeading !== null",
  "        ? qiblaBearing - currentHeading",
  "        : qiblaBearing;",
  "      if (needle) needle.style.transform = 'rotate(' + rotation + 'deg)';",
  "      if (kaaba) kaaba.style.transform = 'rotate(0deg) translateY(-70px)';",
  "      if (label) {",
  "        label.textContent = compassActive && currentHeading !== null",
  "          ? Math.round(((qiblaBearing - currentHeading) + 360) % 360) + '\\u00B0 to Qibla from your facing'",
  "          : qiblaBearing + '\\u00B0 from North';",
  "      }",
  "    }"
]);

const newFn = L([
  "function renderQibla() {",
  "      const dial = document.getElementById('qibla-dial');",
  "      const ring = document.getElementById('qibla-dial-ring');",
  "      const kaaba = document.getElementById('qibla-kaaba');",
  "      const label = document.getElementById('qibla-heading');",
  "      // Fixed needle points up; the whole dial (letters + kaaba) rotates",
  "      // with the phone heading. Qibla is aligned when its dial position",
  "      " + "reaches the top (rotation = 0).",
  "      const rotation = compassActive && currentHeading !== null",
  "        ? qiblaBearing - currentHeading",
  "        : qiblaBearing;",
  "      if (dial) dial.style.transform = 'rotate(' + rotation + 'deg)';",
  "      if (kaaba) kaaba.style.transform = 'rotate(' + (-rotation) + 'deg) translateY(-70px)';",
  "      const aligned = compassActive && currentHeading !== null && Math.abs(rotation) <= 4;",
  "      if (ring) ring.style.borderColor = aligned ? '#599E83' : '#E2E8F0';",
  "      if (kaaba) kaaba.style.borderColor = aligned ? '#599E83' : 'transparent';",
  "      if (label) {",
  "        label.textContent = compassActive && currentHeading !== null",
  "          ? (aligned ? 'You are facing Qibla' : Math.round(((qiblaBearing - currentHeading) + 360) % 360) + '\\u00B0 to Qibla — keep rotating')",
  "          : qiblaBearing + '\\u00B0 from North';",
  "      }",
  "    }"
]);

if (!s.includes(oldFn)) { console.log('RENDER FN NOT FOUND'); process.exit(1); }
s = s.replace(oldFn, newFn);

fs.writeFileSync('muslim-guide.html', s);
console.log('qibla redesign applied');
