const { singleLegPayoff, singleLegBreakeven, verticalSpreadPayoff, straddlePayoff, payoffMultiLeg } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.0001;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual+' expected='+expected+' diff='+diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── single leg ──');
// Long call K=100 @ $5, ST=110 → max(110-100,0) - 5 = +5
assertClose('Long call K100 $5 → ST=110', singleLegPayoff({S:100,K:100,premium:5,type:'call',side:'long'}, 110), 5);
// Long call ST=100 → 0 - 5 = -5
assertClose('Long call K100 $5 → ST=100', singleLegPayoff({S:100,K:100,premium:5,type:'call',side:'long'}, 100), -5);
// Long put K=100 @ $5, ST=90 → max(100-90,0) - 5 = +5
assertClose('Long put K100 $5 → ST=90', singleLegPayoff({S:100,K:100,premium:5,type:'put',side:'long'}, 90), 5);
// Short call K=100 @ $5, ST=120 → 5 - max(120-100,0) = -15
assertClose('Short call K100 $5 → ST=120', singleLegPayoff({S:100,K:100,premium:5,type:'call',side:'short'}, 120), -15);

// Breakeven
assertClose('Long call BE', singleLegBreakeven({K:100,premium:5,type:'call'}), 105);
assertClose('Long put BE',  singleLegBreakeven({K:100,premium:5,type:'put'}),   95);

console.log('\n── vertical spread ──');
// Bull call K1=100/$5, K2=110/$2, ST=115
// long(100): max(115-100,0)=15 long(100)cost=5 → +10
// short(110): -max(115-110,0)=-5 short(110)income=2 → -3
// net = 10 - 3 = +7
assertClose('Bull call K100/110 $5/$2 → ST=115',
  verticalSpreadPayoff({K1:100,K2:110,premium1:5,premium2:2,type:'bull-call'}, 115), 7);
// Bull call ST=95 (below K1) → 0 - 0 - (5-2) = -3
assertClose('Bull call ST=95 → max loss',
  verticalSpreadPayoff({K1:100,K2:110,premium1:5,premium2:2,type:'bull-call'}, 95), -3);
// Bull call ST=110 (at K2) → 10 - 0 - 3 = 7 (max profit)
assertClose('Bull call ST=110 → max profit',
  verticalSpreadPayoff({K1:100,K2:110,premium1:5,premium2:2,type:'bull-call'}, 110), 7);

console.log('\n── straddle ──');
// Long straddle K=100, call $5 + put $5, ST=120 → call=20, put=0, total=20, prem=10, net=+10
assertClose('Long straddle K100 $10 → ST=120',
  straddlePayoff({S:100,K:100,callPremium:5,putPremium:5,side:'long',variant:'straddle'}, 120), 10);
// Long straddle ST=100 → call=0 put=0 - 10 = -10 (max loss)
assertClose('Long straddle ST=100 → max loss',
  straddlePayoff({S:100,K:100,callPremium:5,putPremium:5,side:'long',variant:'straddle'}, 100), -10);
// Long straddle ST=80 → call=0 put=20 - 10 = +10
assertClose('Long straddle ST=80 → +10',
  straddlePayoff({S:100,K:100,callPremium:5,putPremium:5,side:'long',variant:'straddle'}, 80), 10);

console.log('\n── driver shape ──');
const r = payoffMultiLeg({ params: { strategy:'bull-call', K1:100, K2:110, premium1:5, premium2:2, ST:108 } });
console.log('primary:', r.primary, '·', r.secondary);
r.rows.forEach(row => console.log('  '+row.label+': '+row.rateFmt));

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ all checks pass');
