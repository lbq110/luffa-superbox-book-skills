const { costOfEquityCAPM, wacc, waccCapm } = require('./math.js');

function assertClose(label, actual, expected, tol) {
  tol = tol || 0.0005;
  const diff = Math.abs(actual - expected);
  const ok = diff <= tol;
  console.log((ok?'✓':'✗')+' '+label+' actual='+actual.toFixed(4)+' expected='+expected+' diff='+diff.toFixed(6));
  if (!ok) process.exitCode = 1;
}

console.log('── pure math ──');
// Textbook WACC: E=60, D=40, Re=12%, Rd=6%, t=25% → 9.00%
assertClose('wacc 60/40 12%/6% 25%', wacc({equity:60,debt:40,costEquity:0.12,costDebt:0.06,taxRate:0.25}), 0.09);
// All-equity firm: WACC = Re
assertClose('wacc 100/0 = Re',       wacc({equity:100,debt:0,costEquity:0.10,costDebt:0.06,taxRate:0.25}), 0.10);
// CAPM textbook: Rf=4.5%, β=1.2, ERP=5.5%
assertClose('CAPM 4.5% β1.2 5.5%', costOfEquityCAPM(0.045, 1.2, 0.055), 0.111);

console.log('\n── waccCapm shape ──');
const r = waccCapm({ params: { equity: 60, debt: 40, beta: 1.2, taxRate: 25, rf: 4.5, erp: 5.5, costDebt: 6 } });
console.log('primary:', r.primary, '(Re/Rd):', r.secondary);
console.log('D-sweep:');
r.rows.forEach(row => console.log('  '+row.label+'  WACC='+row.rateFmt+(row.best?' ★':'')));

// Sanity: with given params, growth-style firm (Re=11.1%, Rd=6%, t=25%, E=60/D=40) WACC = 8.46%
assertClose('waccCapm primary', r.wacc, 0.0846, 0.001);

if (process.exitCode) { console.log('\n❌ FAILED'); process.exit(1); }
console.log('\n✓ all checks pass');
