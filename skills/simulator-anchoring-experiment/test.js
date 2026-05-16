const { anchoringDeviation, anchoringPull, anchoringCompute, ANCHORING_TRUTH } = require('./math.js');

function assertEq(label, actual, expected) {
  const ok = actual === expected;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual+' expected='+expected);
  if (!ok) process.exitCode = 1;
}
function assertClose(label, actual, expected, tol = 0.001) {
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual+' expected='+expected+' diff='+diff.toFixed(3));
  if (!ok) process.exitCode = 1;
}

console.log('── pure math ──');
assertEq('TRUTH = 28', ANCHORING_TRUTH, 28);
// Deviation is absolute |guess - truth|, regardless of anchor
assertClose('deviation (45, anc=10, truth=28)', anchoringDeviation(45, 10, 28), 17);
assertClose('deviation (45, anc=65, truth=28)', anchoringDeviation(45, 65, 28), 17);
assertClose('deviation (28, anc=65)',           anchoringDeviation(28, 65, 28), 0);
// Pull = sign(anchor-truth) × (guess - truth). Positive = pulled toward anchor.
assertClose('pull (45 guess, 65 anchor)', anchoringPull(45, 65),  17);  // anchor > truth, guess > truth → pulled toward
assertClose('pull (15 guess, 65 anchor)', anchoringPull(15, 65), -13);  // anchor > truth, guess < truth → didn't follow
assertClose('pull (15 guess, 10 anchor)', anchoringPull(15, 10),  13);  // anchor < truth, guess < truth → pulled toward
assertClose('pull (28 guess, any anchor)', anchoringPull(28, 65),  0);  // hit truth exactly

console.log('\n── driver shape ──');
const r = anchoringCompute({
  params: { guess: 45, anchor: 65 },
  scenario: { params: { anchor: 65 } }
});
console.log('primary:', r.primary);
console.log('secondary:', r.secondary);
console.log('deviation:', r.deviation, 'pp');
console.log('pull:', r.pull, 'pp (toward anchor)');
console.log('reference table:');
r.rows.forEach(row => console.log('  ' + row.label + ' → ' + row.rateFmt + (row.best ? ' ← 你这一组' : '')));

assertEq('userGuess = 45',  r.userGuess, 45);
assertEq('anchor = 65',     r.anchor, 65);
assertEq('truth = 28',      r.truth, 28);
assertEq('deviation = 17',  r.deviation, 17);

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ all checks pass');
