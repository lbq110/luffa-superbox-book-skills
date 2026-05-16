// Textbook-validation harness. Run before adding this simulator to a
// production app: `node skills/simulator-npv-cycle/test.js`
//
// If any assertion fails, the math is wrong — do not ship.

const { npv, npvCycle } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.001;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok ? '✓' : '✗') + ' ' + label + '  actual=' + actual.toFixed(4) + ' expected=' + expected + ' diff=' + diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── npv pure function ──');
// Textbook: NPV(10%, [-100, +30 × 5]) = 13.7236
assertClose('NPV(10%, [-100, 30, 30, 30, 30, 30])', npv(0.10, [-100, 30, 30, 30, 30, 30]), 13.7236);
// Light variant
assertClose('NPV(10%, [-100, 5, 25, 30, 35, 40])', npv(0.10, [-100, 5, 25, 30, 35, 40]), -3.5116);
// All-positive (no initial outflow)
assertClose('NPV(8%, [10, 10, 10])',               npv(0.08, [10, 10, 10]),               27.8327);
// Edge: r = 0
assertClose('NPV(0%, [-100, 30, 30, 30, 30, 30])', npv(0.00, [-100, 30, 30, 30, 30, 30]),  50.0000);

console.log('');
console.log('── npvCycle output shape ──');
const result = npvCycle({
  params: { baseRate: 10, cashflows: [-100, 30, 30, 30, 30, 30] },
  scenario: { params: { phase: 'growth' } }
});
console.log('rows:');
result.rows.forEach(r => console.log('  ' + r.label + ' (rate=' + r.rateFmt + ') NPV=' + r.npvFmt + (r.best ? ' ★' : '')));
console.log('primary (growth):', result.primary);
console.log('bestPhase:', result.bestPhase);

// Sanity: growth phase NPV must equal the pure npv() at base rate.
assertClose('growth phase = pure npv', result.rows.find(r => r.key === 'growth').npv, 13.7236);

if (process.exitCode) {
  console.log('');
  console.log('❌ FAILED — fix math before shipping');
  process.exit(1);
} else {
  console.log('');
  console.log('✓ all checks pass');
}
