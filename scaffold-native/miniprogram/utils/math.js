// Pure-math functions for your simulators. NO wx.* calls — every function
// here must run in plain Node so you can validate against textbook answers
// before shipping. See checklists/phase-3-math.md.
//
// Each simulator config in data/simulators.js references a function name
// from this file via its `compute` field. The simulator page calls it as
//
//   const result = math[sim.compute]({ params, scenario });
//
// where `params` is whatever the inputs/sliders produce and `scenario` is
// the currently-selected scenario object (or null).
//
// Drop in simulator math from skills/simulator-*/math.js — each skill folder
// ships a ready-to-paste implementation + a Node test harness.

// ────────────────────────────────────────────────────────────────────
// SHARED HELPERS — keep these here; simulator files reuse them.
// ────────────────────────────────────────────────────────────────────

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

// ────────────────────────────────────────────────────────────────────
// SIMULATOR IMPLEMENTATIONS — append yours here.
// (Empty by default; copy from skills/simulator-*/math.js after Phase 0.)
// ────────────────────────────────────────────────────────────────────

// Example signature (do not delete the comment — AI uses it as a template):
//
// function npvCycle({ params, scenario }) {
//   const baseRate = params.baseRate / 100;
//   const cashflows = params.cashflows;
//   const phases = ['despair', 'hope', 'growth', 'optimism'];
//   const adjust = { despair: +0.04, hope: -0.02, growth: 0, optimism: -0.015 };
//   const rows = phases.map(p => {
//     const r = Math.max(0.001, baseRate + adjust[p]);
//     let v = 0;
//     for (let t = 0; t < cashflows.length; t++) v += cashflows[t] / Math.pow(1+r, t);
//     return { phase: p, rate: r, npv: v };
//   });
//   return { rows, best: rows.reduce((a, b) => b.npv > a.npv ? b : a) };
// }

module.exports = {
  fmtPct,
  fmtMoney
  // npvCycle,
  // irrCycle,
  // wacc,
  // bsmCall,
  // taylorRule,
};
