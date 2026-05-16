// Pure-math functions. NO wx.* calls — runnable in plain Node for textbook validation.

// ─── helpers ─────────────────────────────────────────────────────────
function fmtPct(x, digits) {
  if (!isFinite(x)) return '—';
  return (x * 100).toFixed(digits == null ? 2 : digits) + '%';
}
function fmtMoney(x, digits) {
  if (!isFinite(x)) return '—';
  const sign = x < 0 ? '-' : '';
  const abs = Math.abs(x);
  return sign + abs.toFixed(digits == null ? 2 : digits);
}

// ─── NPV cycle-aware (from skills/simulator-npv-cycle) ───────────────
function npv(rate, cashflows) {
  let v = 0;
  for (let t = 0; t < cashflows.length; t++) {
    v += cashflows[t] / Math.pow(1 + rate, t);
  }
  return v;
}
const NPV_PHASE_ADJUST = { despair: +0.04, hope: -0.02, growth: 0.00, optimism: -0.015 };
const NPV_PHASE_LABEL  = { despair: '绝望期', hope: '希望期', growth: '增长期', optimism: '乐观期' };

function npvCycle({ params, scenario }) {
  const base = (params.baseRate || 10) / 100;
  const cashflows = params.cashflows || [-100, 30, 30, 30, 30, 30];
  const phases = ['despair', 'hope', 'growth', 'optimism'];
  const rows = phases.map(k => {
    const r = Math.max(0.001, base + NPV_PHASE_ADJUST[k]);
    const v = npv(r, cashflows);
    return {
      key: k, label: NPV_PHASE_LABEL[k],
      rate: r, rateFmt: (r * 100).toFixed(1) + '%',
      npv: v, npvFmt: (v >= 0 ? '+' : '') + v.toFixed(1),
    };
  });
  let best = rows[0];
  rows.forEach(r => { if (r.npv > best.npv) best = r; });
  rows.forEach(r => { r.best = r.key === best.key; });
  const activePhase = scenario && scenario.params && scenario.params.phase;
  const active = rows.find(r => r.key === activePhase) || rows.find(r => r.key === 'growth');
  return {
    rows, bestPhase: best.key,
    primary: active.npvFmt,
    secondary: '@ ' + active.label + ' ' + active.rateFmt
  };
}

function npvInsight(result, params) {
  if (!result || !result.rows) return '';
  const npvs = result.rows.map(r => r.npv);
  const spread = Math.max.apply(null, npvs) - Math.min.apply(null, npvs);
  const initial = Math.abs((params.cashflows || [-100])[0] || 1);
  if (spread > initial * 0.5)        return '⚡ NPV 在不同周期阶段间跨度极大 (' + spread.toFixed(1) + ') —— 高久期项目,估值几乎只是 r 的函数。';
  if (npvs.every(v => v > 0))        return '✅ 全周期 NPV 为正 —— 不依赖周期红利的"好生意"。';
  if (npvs.every(v => v < 0))        return '🔴 即使最有利的周期阶段 NPV 仍为负 —— 项目本身不创造价值。';
  return '↔️ NPV 在极端阶段间正负翻转 —— 周期红利依赖型项目,入场点决定一切。';
}

module.exports = {
  fmtPct, fmtMoney,
  npv, npvCycle, npvInsight,
  NPV_PHASE_ADJUST, NPV_PHASE_LABEL
};
