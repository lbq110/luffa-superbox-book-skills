// ───────────────────────────────────────────────────────────────────
// WACC + CAPM simulator math. Append to utils/math.js.
// ───────────────────────────────────────────────────────────────────

function costOfEquityCAPM(rf, beta, erp) {
  return rf + beta * erp;
}

function wacc({ equity, debt, costEquity, costDebt, taxRate }) {
  const v = equity + debt;
  if (v <= 0) return NaN;
  const we = equity / v;
  const wd = debt / v;
  return we * costEquity + wd * costDebt * (1 - taxRate);
}

function waccCapm({ params }) {
  const eq = params.equity || 60;
  const dt = params.debt   || 40;
  const beta = params.beta || 1.0;
  const taxRate = (params.taxRate || 25) / 100;
  const rf  = (params.rf  || 4.5) / 100;
  const erp = (params.erp || 5.5) / 100;
  const rd  = (params.costDebt || 6) / 100;

  const re = costOfEquityCAPM(rf, beta, erp);
  const w  = wacc({ equity: eq, debt: dt, costEquity: re, costDebt: rd, taxRate });

  const v  = eq + dt;
  const we = eq / v;
  const wdAfterTax = (dt / v) * rd * (1 - taxRate);

  // Sweep D/E mix from 0%-80% debt to show the leverage curve.
  const rows = [0, 10, 20, 30, 40, 50, 60, 70, 80].map(pctDebt => {
    const E = 100 - pctDebt;
    const D = pctDebt;
    const Re = costOfEquityCAPM(rf, beta, erp);
    const W = wacc({ equity: E, debt: D, costEquity: Re, costDebt: rd, taxRate });
    return {
      key: 'd' + pctDebt,
      label: 'D=' + pctDebt + '%',
      rate: W,
      rateFmt: (W * 100).toFixed(2) + '%',
      best: false
    };
  });

  // Mark the lowest WACC row.
  let best = rows[0];
  rows.forEach(r => { if (r.rate < best.rate) best = r; });
  rows.forEach(r => { r.best = r.key === best.key; });

  return {
    re,
    rd,
    wacc: w,
    primary: (w * 100).toFixed(2) + '%',
    secondary: 'Re=' + (re * 100).toFixed(1) + '%  Rd(税后)=' + (rd * (1 - taxRate) * 100).toFixed(1) + '%',
    rows,
    bestDebtPct: best.label
  };
}

function waccInsight(result) {
  if (!result || !isFinite(result.wacc)) return '';
  const w = result.wacc * 100;
  if (w < 8) return '✅ WACC 低于 8% —— 资本市场对这家公司极度宽容。检查:杠杆是否过高了?β 是否假设得太低?低 WACC 会让管理层倾向于"any positive NPV will do",反过来稀释资本配置纪律。';
  if (w < 12) return '↔️ WACC 在 8-12% 这个"教材区间" —— 大盘蓝筹典型水平。在这种水平下,只有 IRR > WACC + 200bps 的项目才值得做(留 cushion)。';
  return '⚠️ WACC > 12% —— 要么 β 高,要么债务昂贵,要么税盾微弱。这种公司每个新项目都得是"超额回报"才能创造价值,没有 cushion 的余地。';
}

module.exports = { costOfEquityCAPM, wacc, waccCapm, waccInsight };
