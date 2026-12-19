// Qibla full fix: correct markup (dial wrapper + ring + static needle +
// kaaba rides dial) + stable render. Run once.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');

// 1. Replace the whole dial container markup
const oldDial = [
  '              <div class="relative w-40 h-40 rounded-full border-4 border-slate-200 flex items-center justify-center bg-mint-50">',
  '                <span class="absolute top-2 text-[10px] font-bold text-slate-500">N</span>',
  '                <span class="absolute bottom-2 text-[10px] font-bold text-slate-500">S</span>',
  '                <span class="absolute left-2 text-[10px] font-bold text-slate-500">W</span>',
  '                <span class="absolute right-2 text-[10px] font-bold text-slate-500">E</span>',
  '                <div id="qibla-needle" class="absolute w-1 h-16 bg-slate-900 rounded-full origin-bottom transition-transform duration-150" style="bottom: 50%; transform: rotate(292deg);"></div>',
  '                <div id="qibla-kaaba" class="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center text-xl select-none pointer-events-none" style="transform: rotate(0deg) translateY(-70px);"><span style="display:inline-block;">🕋</span></div>',
  '              </div>'
];
const nl0 = s.includes('\r\n') ? '\r\n' : '\n';
const oldDialStr = oldDial.join(nl0);

const newDialStr = [
  '              <div id="qibla-dial-ring" class="relative w-40 h-40 rounded-full border-4 flex items-center justify-center bg-mint-50 transition-colors duration-300" style="border-color: #E2E8F0;">',
  '                <div id="qibla-dial" class="absolute inset-1" style="transform: rotate(0deg);">',
  '                  <span class="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">N</span>',
  '                  <span class="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">S</span>',
  '                  <span class="absolute left-1 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500">W</span>',
  '                  <span class="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500">E</span>',
  '                  <div id="qibla-kaaba" class="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center text-xl select-none pointer-events-none rounded-full border-2 transition-colors duration-300" style="transform: translateY(-70px); border-color: transparent;">🕋</div>',
  '                </div>',
  '                <div class="absolute w-1 h-16 bg-slate-900 rounded-full" style="bottom: 50%;"></div>',
  '              </div>'
].join(nl0);

if (!s.includes(oldDialStr)) { console.log('DIAL BLOCK NOT FOUND'); process.exit(1); }
s = s.replace(oldDialStr, newDialStr);

// 2. renderQibla is already the stabilized version from the previous run? Check
if (!s.includes('qiblaDisplayRotation')) {
  console.log('render fn needs update too');
  process.exit(1);
}
fs.writeFileSync('muslim-guide.html', s);
console.log('markup fixed');
