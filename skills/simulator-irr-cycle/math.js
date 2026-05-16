// ───────────────────────────────────────────────────────────────────
// IRR cycle-aware simulator math.
// Copied into utils/math.js (append). Requires npv() if not already there.
// ───────────────────────────────────────────────────────────────────

function _npv(rate, cf) {
  let v = 0;
  for (let t = 0; t < cf.length; t++) v += cf[t] / Math.pow(1 + rate, t);
  return v;
}
function _dnpv(rate, cf) {
  let v = 0;
  for (let t = 1; t < cf.length; t++) v += -t * cf[t] / Math.pow(1 + rate, t + 1);
  return v;
}

function irr(cashflows, guess) {
  const sumPos = cashflows.filter(c => c > 0).reduce((a, b) => a + b, 0);
  const sumNeg = cashflows.filter(c => c < 0).reduce((a, b) => a + b, 0);
  if (sumPos === 0 || sumNeg === 0) return NaN;

  let r = typeof guess === 'number' ? guess : 0.1;
  for (let i = 0; i < 60; i++) {
    const f = _npv(r, cashflows);
    const fp = _dnpv(r, cashflows);
    if (Math.abs(f) < 1e-7) return r;
    if (!isFinite(fp) || fp === 0) break;
    const next = r - f / fp;
    if (!isFinite(next) || next <= -0.9999) break;
    if (Math.abs(next - r) < 1e-8) return next;
    r = next;
  }

  // bisection fallback
  let lo = -0.95, hi = 10;
  let fLo = _npv(lo, cashflows);
  let fHi = _npv(hi, cashflows);
  if (fLo * fHi > 0) return NaN;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const fMid = _npv(mid, cashflows);
    if (Math.abs(fMid) < 1e-7 || (hi - lo) < 1e-9) return mid;
    if (fMid * fLo < 0) { hi = mid; fHi = fMid; }
    else                { lo = mid; fLo = fMid; }
  }
  return (lo + hi) / 2;
}

const IRR_PHASE_HURDLE = {
  despair:  0.14,
  hope:     0.08,
  growth:   0.10,
  optimism: 0.085
};
const IRR_PHASE_LABEL = {
  despair: '绝望期', hope: '希望期', growth: '增长期', optimism: '乐观期'
};

function irrCycle({ params }) {
  const cashflows = params.cashflows || [-100, 30, 30, 30, 30, 30];
  const projIrr = irr(cashflows);

  const phases = ['despair', 'hope', 'growth', 'optimism'];
  const rows = phases.map(k => {
    const hurdle = IRR_PHASE_HURDLE[k];
    const alpha = isFinite(projIrr) ? projIrr - hurdle : NaN;
    return {
      key: k,
      label: IRR_PHASE_LABEL[k],
      hurdle,
      hurdleFmt: (hurdle * 100).toFixed(1) + '%',
      alpha,
      alphaFmt: !isFinite(alpha) ? '—' :
        (alpha >= 0 ? '+' : '') + (alpha * 100).toFixed(1) + 'pp',
      passes: isFinite(alpha) && alpha >= 0
    };
  });

  const primaryFmt = !isFinite(projIrr) ? 'N/A' :
    (projIrr >= 0 ? '+' : '') + (projIrr * 100).toFixed(2) + '%';

  return {
    rows,
    irr: projIrr,
    primary: primaryFmt,
    secondary: 'IRR'
  };
}

function irrInsight(result, params) {
  if (!result || !result.rows) return '';
  if (!isFinite(result.irr)) {
    return '⚠️ 该现金流没有符号变化,IRR 在数学上不存在 — 调整 Y0 或后续现金流让其至少跨越零线一次。';
  }
  const passing = result.rows.filter(r => r.passes).length;
  if (passing === 4) {
    return '✅ IRR 跨越所有 4 个周期的 hurdle —— 这是"在任何市场环境下都能跑赢门槛"的项目,非常少见。';
  }
  if (passing === 0) {
    return '🔴 即使在最宽松的乐观期 hurdle 下,IRR 仍跑不过 —— 项目本身的回报不足以支付资本成本。';
  }
  if (passing === 1 && result.rows.find(r => r.key === 'hope').passes) {
    return '↔️ 只在希望期跑赢 hurdle —— 典型的"周期红利型"项目,入场时点决定回报。';
  }
  return '↔️ IRR 跨越部分周期的 hurdle (' + passing + '/4),回报对入场点高度敏感。';
}

module.exports = {
  irr,
  irrCycle,
  irrInsight,
  IRR_PHASE_HURDLE,
  IRR_PHASE_LABEL
};
