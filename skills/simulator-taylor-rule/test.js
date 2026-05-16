const { taylorRule, taylorRuleDecomp } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.001;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual.toFixed(3)+' expected='+expected+' diff='+diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── taylorRule pure ──');
// On-target, no gap, r*=0.5 → r* + π + 0 + 0 = 2.5
assertClose('π=2 tgt=2 gap=0 r*=0.5 → 2.5', taylorRule(2.0, 2.0, 0.0, 0.5, 0.5, 0.5), 2.5);
// 2022 inflation shock-ish: π=5, gap=+1 → 0.5 + 5 + 0.5×3 + 0.5×1 = 7.0
assertClose('π=5 tgt=2 gap=1 r*=0.5 → 7.5', taylorRule(5.0, 2.0, 1.0, 0.5, 0.5, 0.5), 7.5);
// 2009 recession-ish: π=1, gap=-3, r*=0.5 → 0.5 + 1 + 0.5×(-1) + 0.5×(-3) = 0.5 + 1 - 0.5 - 1.5 = -0.5
assertClose('π=1 tgt=2 gap=-3 → -0.5',     taylorRule(1.0, 2.0, -3.0, 0.5, 0.5, 0.5), -0.5);

console.log('\n── taylorRuleDecomp shape ──');
const r = taylorRuleDecomp({ params: { inflation: 5, target: 2, outputGap: 1, naturalRate: 0.5, actual: 5.25 } });
console.log('primary:', r.primary, '·', r.secondary);
console.log('deviation (actual - suggested):', r.deviation.toFixed(2), 'pp');
r.rows.forEach(row => console.log('  '+row.label+': '+row.rateFmt));

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ all checks pass');
