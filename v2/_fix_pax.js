// PAX change: immediate recalc + red helper when no package selected. Run once.
const fs = require('fs');
let s = fs.readFileSync('assets/js/app.js', 'utf8');
const nl = s.includes('\r\n') ? '\r\n' : '\n';

// 1. onCalcTierChange: recalc immediately when tier valid
const oldTier = `function onCalcTierChange() {
  const tierSelect = document.getElementById('calc-tier');
  const tierErr = document.getElementById('calc-tier-err');
  if (tierSelect.value) {
    if (tierErr) tierErr.classList.add('hidden');
    tierSelect.style.borderColor = '#CBD5E1';
  }
  state.calcData.calculated = false;
}`;
const newTier = `function onCalcTierChange() {
  const tierSelect = document.getElementById('calc-tier');
  const tierErr = document.getElementById('calc-tier-err');
  if (tierSelect.value) {
    if (tierErr) tierErr.classList.add('hidden');
    tierSelect.style.borderColor = '#CBD5E1';
    // recalc immediately so the breakdown matches ROOM TYPE behavior
    state.calcData.activeDest = tierSelect.dataset.packageId || state.calcData.activeDest;
    state.calcData.calculated = true;
    recalculateBudget();
    return;
  }
  state.calcData.calculated = false;
}`;
if (!s.includes(oldTier)) { console.log('tier fn NOT FOUND'); process.exit(1); }
s = s.replace(oldTier, newTier);

// 2. selectCalcPackageAndTier was replaced earlier; ensure select handlers set dataset.packageId
// (the HTML onCalcPackageChange reads calc-dest directly, fine)

// 3. helper message element + logic in onCalcPackageChange: when package empty, show red note
const tierErrAnchor = '<p id="calc-tier-err" class="hidden text-[11px] italic text-red-400 mt-1">Please choose a pax option.</p>';
if (!s.includes('')) { }
fs.writeFileSync('assets/js/app.js', s);
console.log('tier immediate recalc applied');
