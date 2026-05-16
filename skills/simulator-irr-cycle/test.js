const { irr, irrCycle } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.0005;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok ? '✓' : '✗') + ' ' + label + '  actual=' + actual.toFixed(4) + ' expected=' + expected + ' diff=' + diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── irr pure function ──');
// Textbook: IRR of -100 then +30 × 5 = 15.24%
assertClose('IRR([-100, 30×5])',     irr([-100, 30, 30, 30, 30, 30]),       0.1524);
// 希望期反弹情景:Y1 still negative, Y2 strong bounce → high IRR
assertClose('IRR([-100,-5,30,55,70,80])', irr([-100, -5, 30, 55, 70, 80]), 0.2441);
// All positive after Y0=-100: textbook simple case
assertClose('IRR([-100, 50, 50, 50])', irr([-100, 50, 50, 50]),             0.2338);

console.log('');
console.log('── irrCycle shape ──');
const r = irrCycle({ params: { cashflows: [-100, -5, 30, 55, 70, 80] } });
console.log('primary:', r.primary);
r.rows.forEach(row =>
  console.log('  ' + row.label + '  hurdle=' + row.hurdleFmt + '  α=' + row.alphaFmt + (row.passes ? ' ✓' : ''))
);

if (process.exitCode) {
  console.log('\n❌ FAILED'); process.exit(1);
} else {
  console.log('\n✓ all checks pass');
}
