// Wrap Facilities/Location/Safety cards in a 3-col grid (lg) instead of stacking
// in the narrow column. Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';

// 1. Insert a grid container opening right before the Facilities card comment
const facAnchor = "<!-- Facilities -->\n<div class=\"bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4 text-xs sm:text-sm\">";
if (!s.includes(facAnchor)) { console.log('facilities anchor NOT FOUND'); process.exit(1); }
s = s.replace(facAnchor,
  "<!-- Facilities / Location / Safety (3-col grid on lg+) -->\n<div class=\"grid grid-cols-1 lg:grid-cols-3 gap-5 items-start\">" +
  "\n<div class=\"bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 space-y-4 text-xs sm:text-sm\">");

// 2. Close the grid after the Information & Safety card. Find its end: the eligibility/
//    safety card ends with '</div>' right before the next section comment or function end.
//    Find the marker after Information & Safety content:
const afterMarker = s.indexOf('Bring enough MYR cash');
const afterEnd = s.indexOf('</div>', s.indexOf('</ul>', afterMarker));
// The Information & Safety card ends with two closing divs after the last </ul>:
// find '</ul>\n</div>\n</div>' after the marker
const ulEnd = s.indexOf('</ul>', afterMarker);
const cardClose = s.indexOf('</div>', ulEnd + 5) + 6; // closes the safety block div
const wrapperClose = s.indexOf('</div>', cardClose) ; // closes... need care
// Simpler: insert the grid-closing div right after the safety card's own closing structure.
// Find the text right after the safety card:
const afterText = s.slice(cardClose, cardClose + 300);
console.log('after safety card close:', JSON.stringify(afterText.slice(0, 200)));
