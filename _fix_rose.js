// Fix dial rotation so N always sits at true North on screen.
//
// Correct model (like a real compass):
//   - The dial is a compass rose: N letter at bearing 0, E at 90, etc.
//   - The kaaba marker is at bearing qiblaBearing on the rose.
//   - When the phone heading is H, the rose rotates by (360 - H) so that
//     the N letter points at true North relative to the phone's top.
//     (Rotate phone to face East (H=90): the rose turns -90, N appears
//      90deg counter-clockwise from top — i.e. to the left, correct.)
//   - The kaaba rides the rose at its bearing; when H = qiblaBearing, the
//     kaaba is at the top under the needle.
//
// So: dial rotation = -currentHeading (not qiblaBearing - heading).
// Alignment: kaaba at top <=> currentHeading === qiblaBearing.
const fs = require('fs');
let s = fs.readFileSync('muslim-guide.html', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';
const L = (a) => a.join(nl);

const old = L([
  "function renderQibla() {",
  "      const dial = document.getElementById('qibla-dial');",
  "      const ring = document.getElementById('qibla-dial-ring');",
  "      const kaaba = document.getElementById('qibla-kaaba');",
  "      const label = document.getElementById('qibla-heading');",
  "      // Fixed needle points up; the dial rotates with the phone heading.",
  "      // The kaaba marker sits at its TRUE bearing on the dial face",
  "      // (rotate(qiblaBearing) from the N position) and rides the dial.",
  "      // When it reaches the top (dial rotation = -qiblaBearing), the phone",
  "      // is facing Qibla.",
  "      const target = compassActive && currentHeading !== null",
  "        ? qiblaBearing - currentHeading",
  "        : qiblaBearing;",
  "      // Smooth the rotation: shortest path + interpolation, so raw sensor",
  "      // jumps never make the dial flip to the opposite side.",
  "      let delta = target - qiblaDisplayRotation;",
  "      while (delta > 180) delta -= 360;",
  "      while (delta < -180) delta += 360;",
  "      if (!isFinite(delta)) return;",
  "      qiblaDisplayRotation = (qiblaDisplayRotation + delta * 0.2 + 360) % 360;",
  "      if (dial) dial.style.transform = 'rotate(' + qiblaDisplayRotation + 'deg)';",
  "      // kaaba keeps its dial-face position; no per-frame transform needed",
  "      // Aligned means the kaaba marker is at the top of the dial: the dial's",
  "      // rotation must bring its bearing position (qiblaBearing) to 12 o'clock,",
  "      // i.e. displayRotation + qiblaBearing === 0 (mod 360).",
  "      const kaabaOffset = ((qiblaDisplayRotation + qiblaBearing + 180) % 360) - 180; // signed deg from top",
  "      const kaabaAtTop = Math.abs(kaabaOffset) <= 4;",
  "      const aligned = compassActive && currentHeading !== null && kaabaAtTop;",
  "      if (ring) ring.style.borderColor = aligned ? '#599E83' : '#E2E8F0';",
  "      if (kaaba) kaaba.style.borderColor = aligned ? '#599E83' : 'transparent';",
  "      if (label) {",
  "        label.textContent = compassActive && currentHeading !== null",
  "          ? (aligned ? 'You are facing Qibla' : Math.abs(Math.round(kaabaOffset)) + '\\u00B0 to Qibla \\u2014 keep rotating')",
  "          : qiblaBearing + '\\u00B0 from North';",
  "      }",
  "    }",
  "    let qiblaDisplayRotation = 292;"
]);

const rep = L([
  "function renderQibla() {",
  "      const dial = document.getElementById('qibla-dial');",
  "      const ring = document.getElementById('qibla-dial-ring');",
  "      const kaaba = document.getElementById('qibla-kaaba');",
  "      const label = document.getElementById('qibla-heading');",
  "      // Real compass model: the dial is a compass rose (N at bearing 0,",
  "      // kaaba at bearing qiblaBearing). When the phone heading is H, the",
  "      " + "rose rotates by -H so the N letter always sits at TRUE North.",
  "      // Facing Qibla (H = qiblaBearing) puts the kaaba at the top under",
  "      " + "the needle — and N clearly away from it.",
  "      const target = compassActive && currentHeading !== null",
  "        ? (360 - currentHeading) % 360",
  "        : 0;",
  "      // Smooth the rotation: shortest path + interpolation, so raw sensor",
  "      // jumps never make the dial flip to the opposite side.",
  "      let delta = target - qiblaDisplayRotation;",
  "      while (delta > 180) delta -= 360;",
  "      while (delta < -180) delta += 360;",
  "      if (!isFinite(delta)) return;",
  "      qiblaDisplayRotation = (qiblaDisplayRotation + delta * 0.2 + 360) % 360;",
  "      if (dial) dial.style.transform = 'rotate(' + qiblaDisplayRotation + 'deg)';",
  "      // kaaba keeps its dial-face position; no per-frame transform needed",
  "      const kaabaOffset = ((qiblaDisplayRotation + qiblaBearing + 180) % 360) - 180; // signed deg from top",
  "      const kaabaAtTop = Math.abs(kaabaOffset) <= 4;",
  "      const aligned = compassActive && currentHeading !== null && kaabaAtTop;",
  "      if (ring) ring.style.borderColor = aligned ? '#599E83' : '#E2E8F0';",
  "      if (kaaba) kaaba.style.borderColor = aligned ? '#599E83' : 'transparent';",
  "      if (label) {",
  "        label.textContent = compassActive && currentHeading !== null",
  "          ? (aligned ? 'You are facing Qibla' : Math.abs(Math.round(kaabaOffset)) + '\\u00B0 to Qibla \\u2014 keep rotating')",
  "          : qiblaBearing + '\\u00B0 from North';",
  "      }",
  "    }",
  "    let qiblaDisplayRotation = 0;"
]);

if (!s.includes(old)) { console.log('PATTERN NOT FOUND'); process.exit(1); }
s = s.replace(old, rep);
fs.writeFileSync('muslim-guide.html', s);
console.log('compass rose model applied');
