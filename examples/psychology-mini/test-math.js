// Validate the anchoring math inside the example miniprogram.
// Run from this directory: `node test-math.js`

const {
  ANCHORING_TRUTH, anchoringDeviation, anchoringPull, anchoringCompute
} = require('./miniprogram/utils/math.js');

function assertEq(label, actual, expected) {
  const ok = actual === expected;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual+' expected='+expected);
  if (!ok) process.exitCode = 1;
}

console.log('── math sanity (Tversky 1974) ──');
assertEq('TRUTH = 28', ANCHORING_TRUTH, 28);
assertEq('deviation(45, 65) = 17', anchoringDeviation(45, 65, 28), 17);
assertEq('pull(45, anchor=65) = +17', anchoringPull(45, 65), 17);

console.log('\n── driver with default scenario ──');
const r = anchoringCompute({ params: { guess: 45 }, scenario: { params: { anchor: 65 } } });
console.log('primary:', r.primary, '·', r.secondary);
r.rows.forEach(row => console.log('  ' + row.label + ' → ' + row.rateFmt + (row.best ? ' ← 你这一组' : '')));

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ psychology-mini math is shippable');
