// ───────────────────────────────────────────────────────────────────
// NPV cycle-aware simulator math.
// Copied into utils/math.js (append after the helpers section).
// Pure functions only — no wx.* calls. Run `node test.js` to verify.
// ───────────────────────────────────────────────────────────────────

function npv(rate, cashflows) {
  let v = 0;
  for (let t = 0; t < cashflows.length; t++) {
    v += cashflows[t] / Math.pow(1 + rate, t);
  }
  return v;
}

// Map the book's 4 stock-cycle phases to a discount-rate adjustment.
// Despair → investors demand 400bps extra ERP (panic premium).
// Hope    → re-rating wave; discount compresses 200bps.
// Growth  → textbook neutral, 0 adjustment.
// Optimism → late-cycle complacency, slight discount compression 150bps.
const NPV_PHASE_ADJUST = {
  despair:  +0.04,
  hope:     -0.02,
  growth:    0.00,
  optimism: -0.015
};

const NPV_PHASE_LABEL = {
  despair:  '绝望期',
  hope:     '希望期',
  growth:   '增长期',
  optimism: '乐观期'
};

function npvCycle({ params, scenario }) {
  // params.baseRate is in percent (slider × 100). Convert to decimal.
  const base = (params.baseRate || 10) / 100;
  const cashflows = params.cashflows || [-100, 30, 30, 30, 30, 30];

  const phases = ['despair', 'hope', 'growth', 'optimism'];
  const rows = phases.map(k => {
    const r = Math.max(0.001, base + NPV_PHASE_ADJUST[k]);
    const v = npv(r, cashflows);
    return {
      key: k,
      label: NPV_PHASE_LABEL[k],
      rate: r,
      rateFmt: (r * 100).toFixed(1) + '%',
      npv: v,
      npvFmt: (v >= 0 ? '+' : '') + v.toFixed(1)
    };
  });

  // Best phase (highest NPV) gets visual highlight.
  let best = rows[0];
  rows.forEach(r => { if (r.npv > best.npv) best = r; });
  rows.forEach(r => { r.best = r.key === best.key; });

  // Active row = the one matching the scenario's phase (if any), else 'growth'.
  const activePhase = scenario && scenario.params && scenario.params.phase;
  const active = rows.find(r => r.key === activePhase) || rows.find(r => r.key === 'growth');

  return {
    rows,
    bestPhase: best.key,
    primary: active.npvFmt,
    secondary: '@ ' + active.label + ' ' + active.rateFmt
  };
}

// Insight string driven by the cross-phase NPV distribution. This is what
// makes the simulator feel "alive" — the author voice tracks the result.
function npvInsight(result, params) {
  if (!result || !result.rows) return '';
  const npvs = result.rows.map(r => r.npv);
  const max = Math.max.apply(null, npvs);
  const min = Math.min.apply(null, npvs);
  const spread = max - min;
  const cashflows = params.cashflows || [];
  const initial = Math.abs(cashflows[0] || 1);

  if (spread > initial * 0.5) {
    return '⚡ NPV 在不同周期阶段间的跨度极大 (' + spread.toFixed(1) +
      '),说明此项目高度久期敏感 — 高 PE / 远期现金流大的项目,其"估值"几乎只是 r 的函数,而非基本面。';
  }
  if (npvs.every(v => v > 0)) {
    return '✅ 全周期 NPV 都为正,说明项目本身就有"经济价值",不依赖周期红利 — 这是巴菲特意义上的"好生意"。';
  }
  if (npvs.every(v => v < 0)) {
    return '🔴 即使在最有利的周期阶段,NPV 仍为负 — 项目本身不创造价值,不要靠"等周期反转"自我安慰。';
  }
  return '↔️ NPV 在乐观/绝望两极间正负翻转,说明这是个"周期红利依赖型"项目 — 入场点决定一切。';
}

// Optional transform: convert FRED 10Y yield (%) to a base discount rate
// suitable for the slider. ERP = 4%.
function rateToBaseRate(yieldPct) {
  return Math.max(1, Math.min(20, yieldPct + 4));
}

module.exports = {
  npv,
  npvCycle,
  npvInsight,
  rateToBaseRate,
  NPV_PHASE_ADJUST,
  NPV_PHASE_LABEL
};
