const { ltv, paybackMonths, unitEconomics, unitEconomicsCompute, healthRating } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.001;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual.toFixed(4)+' expected='+expected+' diff='+diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── pure math ──');
// Classic SaaS early-stage: ARPU=$48/mo, gross=72%, churn=4.5%/mo, CAC=$320
// LTV = 48 × 0.72 / 0.045 = 768
assertClose('LTV (48, 72%, 4.5%)',        ltv(48, 0.72, 0.045),     768, 1);
// LTV/CAC = 768/320 = 2.4
assertClose('LTV/CAC = 768/320',          768 / 320,                2.4);
// Payback = 320 / (48 × 0.72) = 320 / 34.56 = 9.26 months
assertClose('Payback months (320, 48, 72%)', paybackMonths(320, 48, 0.72), 9.26, 0.1);
// Edge: churn=0 → LTV = Infinity (allowed)
assertClose('LTV with churn=0 → Infinity',  ltv(48, 0.72, 0) === Infinity ? 1 : 0, 1);

console.log('\n── unitEconomics struct ──');
const u = unitEconomics({ ARPU: 48, gross: 0.72, churn: 0.045, CAC: 320 });
console.log('  LTV =', u.ltv.toFixed(2));
console.log('  LTV/CAC =', u.ltvOverCac.toFixed(2) + '×');
console.log('  Payback =', u.payback.toFixed(2), 'months');
console.log('  Lifetime =', u.lifetime.toFixed(2), 'months');
assertClose('  ratio = 2.4', u.ltvOverCac, 2.4, 0.05);

console.log('\n── healthRating ──');
const t1 = healthRating(0.8);  console.log('  0.8× →', t1.label, '(' + t1.color + ')'); if (t1.color !== 'danger')  process.exitCode = 1;
const t2 = healthRating(2.4);  console.log('  2.4× →', t2.label, '(' + t2.color + ')'); if (t2.color !== 'warn')    process.exitCode = 1;
const t3 = healthRating(4.5);  console.log('  4.5× →', t3.label, '(' + t3.color + ')'); if (t3.color !== 'success') process.exitCode = 1;

console.log('\n── unitEconomicsCompute (sim driver) ──');
const r = unitEconomicsCompute({ params: { ARPU: 48, gross: 72, churn: 4.5, CAC: 320 } });
console.log('  primary:', r.primary, '·', r.secondary);
console.log('  health:', r.healthLabel);
r.rows.forEach(row => console.log('  ' + row.label.padEnd(14) + ' = ' + row.rateFmt + (row.best ? ' ★' : '')));

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ all checks pass');
