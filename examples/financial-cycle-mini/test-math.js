// Validate the NPV math inside the example miniprogram.
// Run from this directory: `node test-math.js`

const { npv, npvCycle, npvInsight } = require('./miniprogram/utils/math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.001;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual.toFixed(4)+' expected='+expected+' diff='+diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── math sanity (textbook) ──');
assertClose('NPV(10%, [-100, 30×5])', npv(0.10, [-100, 30, 30, 30, 30, 30]), 13.7236);
assertClose('NPV(0%, [-100, 30×5])',  npv(0.00, [-100, 30, 30, 30, 30, 30]), 50.0);

console.log('\n── npvCycle with default scenario ──');
const r = npvCycle({
  params: { baseRate: 10, cashflows: [-100, -5, 30, 55, 70, 80] },
  scenario: { params: { phase: 'hope' } }
});
console.log('primary:', r.primary, r.secondary);
r.rows.forEach(row => console.log('  ' + row.label + '  rate=' + row.rateFmt + '  npv=' + row.npvFmt + (row.best ? ' ★' : '')));

console.log('\n── insight ──');
console.log(npvInsight(r, { cashflows: [-100, -5, 30, 55, 70, 80] }));

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ example math is shippable');
