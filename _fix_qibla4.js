// Qibla fixes: remove counter-rotation (kaaba rides the dial), static needle,
// no CSS transition on dial (sensor updates are rapid), correct needle markup.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');

// 1. Needle: fully static, pointing up, no rotation transform, no transition class
const oldNeedle = '<div id="qibla-needle" class="absolute w-1 h-16 bg-slate-900 rounded-full origin-bottom transition-transform duration-150" style="bottom: 50%; transform: rotate(292deg);"></div>';
const newNeedle = '<div class="absolute w-1 h-16 bg-slate-900 rounded-full" style="bottom: 50%;"></div>';
if (!s.includes(oldNeedle)) { console.log('needle NOT FOUND'); process.exit(1); }
s = s.replace(oldNeedle, newNeedle);

// 2. Kaaba: rides the rotating dial (no own rotation), remove transition artifacts
const oldKaaba = '<div id="qibla-kaaba" class="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center text-xl select-none pointer-events-none" style="transform: rotate(0deg) translateY(-70px);"><span style="display:inline-block;">🕋</span></div>';
const newKaaba = '<div id="qibla-kaaba" class="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 flex items-center justify-center text-xl select-none pointer-events-none rounded-full border-2" style="transform: translateY(-70px); border-color: transparent;">🕋</div>';
if (!s.includes(oldKaaba)) { console.log('kaaba NOT FOUND'); process.exit(1); }
s = s.replace(oldKaaba, newKaaba);

// 3. Dial wrapper: remove transition class (causes flicker with rapid sensor events)
const oldDialOpen = '<div id="qibla-dial" class="absolute inset-1 transition-transform duration-150" style="transform: rotate(0deg);">';
const newDialOpen = '<div id="qibla-dial" class="absolute inset-1" style="transform: rotate(0deg);">';
if (!s.includes(oldDialOpen)) { console.log('dial NOT FOUND'); process.exit(1); }
s = s.replace(oldDialOpen, newDialOpen);

// 4. renderQibla: dial rotates by rotation; kaaba has NO own transform besides ride;
//    ring alignment unchanged. Also smooth angle interpolation to avoid jumps.
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const oldRender = L([
  "function renderQibla() {",
  "      const dial = document.getElementById('qibla-dial');",
  "      const ring = document.getElementById('qibla-dial-ring');",
  "      const kaaba = document.getElementById('qibla-kaaba');",
  "      const label = document.getElementById('qibla-heading');",
  "      // Fixed needle points up; the whole dial (letters + kaaba) rotates",
  "      // with the phone heading. Qibla is aligned when its dial position",
  "      // reaches the top (rotation = 0).",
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

const newRender = L([
  "function renderQibla() {",
  "      const dial = document.getElementById('qibla-dial');",
  "      const ring = document.getElementById('qibla-dial-ring');",
  "      const kaaba = document.getElementById('qibla-kaaba');",
  "      const label = document.getElementById('qibla-heading');",
  "      // Fixed needle points up; the whole dial (letters + kaaba) rotates",
  "      // with the phone heading. Aligned when the kaaba reaches the top.",
  "      const target = compassActive && currentHeading !== null",
  "        ? qiblaBearing - currentHeading",
  "        : qiblaBearing;",
  "      // Smooth the rotation: take the shortest path and interpolate, so",
  "      // raw sensor jumps never make the dial flip to the opposite side.",
  "      let delta = target - qiblaDisplayRotation;",
  "      while (delta > 180) delta -= 360;",
  "      while (delta < -180) delta += 360;",
  "      qiblaDisplayRotation = (qiblaDisplayRotation + delta * 0.35 + 360) % 360;",
  "      if (dial) dial.style.transform = 'rotate(' + qiblaDisplayRotation + 'deg)';",
  "      if (kaaba) kaaba.style.transform = 'translateY(-70px)';",
  "      const aligned = compassActive && currentHeading !== null && Math.abs(delta) <= 4;",
  "      if (ring) ring.style.borderColor = aligned ? '#599E83' : '#E2E8F0';",
  "      if (kaaba) kaaba.style.borderColor = aligned ? '#599E83' : 'transparent';",
  "      if (label) {",
  "        label.textContent = compassActive && currentHeading !== null",
  "          ? (aligned ? 'You are facing Qibla' : Math.round(((target % 360) + 360) % 360) + '\\u00B0 to Qibla \\u2014 keep rotating')",
  "          : qiblaBearing + '\\u00B0 from North';",
  "      }",
  "    }",
  "    let qiblaDisplayRotation = 292;"
]);

if (!s.includes(oldRender)) { console.log('RENDER NOT FOUND'); process.exit(1); }
s = s.replace(oldRender, newRender);

fs.writeFileSync('muslim-guide.html', s);
console.log('qibla stabilized');
