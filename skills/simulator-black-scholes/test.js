const { bsmCall, bsmPut, bsmDelta, bsmAll } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.001;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual.toFixed(4)+' expected='+expected+' diff='+diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── pure math (textbook BSM) ──');
// Hull textbook standard example: S=K=100, r=5%, T=1y, σ=20%
const p = { S:100, K:100, r:0.05, T:1, sigma:0.20 };
assertClose('Call', bsmCall(p), 10.4506);
assertClose('Put',  bsmPut(p),   5.5735);
assertClose('Δcall', bsmDelta(p, 'call'), 0.6368);
assertClose('Δput',  bsmDelta(p, 'put'), -0.3632);

// Put-Call Parity: C - P = S - K·e^(-rT)
const lhs = bsmCall(p) - bsmPut(p);
const rhs = p.S - p.K * Math.exp(-p.r * p.T);
assertClose('PCP C-P=S-Ke^-rT', lhs, rhs);

// Deep ITM call ≈ S - Ke^(-rT)
const deep = bsmCall({ S:200, K:100, r:0.05, T:1, sigma:0.20 });
assertClose('Deep ITM call ≈ S-Ke^-rT', deep, 200 - 100*Math.exp(-0.05), 0.5);

console.log('\n── bsmAll shape (UI units) ──');
const r = bsmAll({ params: { S:100, K:100, Tdays:365, sigmaPct:20, rPct:5 } });
console.log('primary:', r.primary, '·', r.secondary);
console.log('call='+r.callFmt+'  put='+r.putFmt+'  Δcall='+r.dCallFmt+'  Δput='+r.dPutFmt);
console.log('time-value %:', r.timePct.toFixed(1));

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ all checks pass');
