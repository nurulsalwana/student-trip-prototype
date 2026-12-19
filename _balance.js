// Brace balance check. Run once.
const fs = require('fs');
const s = fs.readFileSync('muslim-guide.html', 'utf8');
const re = /<script>([\s\S]*?)<\/script>/g;
let m, idx = 0;
while ((m = re.exec(s)) !== null) {
  idx++;
  const seg = m[1];
  let open = 0, close = 0, inStr = null, esc = false, inTmpl = false, inLineC = false, inBlockC = false;
  for (let p = 0; p < seg.length; p++) {
    const ch = seg[p], next = seg[p + 1];
    if (inLineC) { if (ch === '\n') inLineC = false; continue; }
    if (inBlockC) { if (ch === '*' && next === '/') { inBlockC = false; p++; } continue; }
    if (ch === '/' && next === '/') { inLineC = true; continue; }
    if (ch === '/' && next === '*') { inBlockC = true; p++; continue; }
    if (inStr) { if (esc) { esc = false; continue; } if (ch === '\\') { esc = true; continue; } if (ch === inStr) { inStr = null; } continue; }
    if (ch === '"' || ch === "'") { inStr = ch; continue; }
    if (ch === '`') { inTmpl = !inTmpl; continue; }
    if (inTmpl) { if (ch === '$' && next === '{') { open++; p++; } continue; }
    if (ch === '{') open++;
    if (ch === '}') close++;
  }
  console.log('block', idx, 'open', open, 'close', close, open === close ? 'BALANCED' : 'UNBALANCED by ' + (open - close));
}
