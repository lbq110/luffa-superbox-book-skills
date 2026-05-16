// Simulator configs. Shape conforms to ../../../schemas/simulator.schema.json.
//
// The generic pages/simulator page renders any simulator described here —
// you don't write per-simulator WXML. The page reads `key` from the route
// query and looks up the matching entry.
//
// To add a simulator:
//   1. Copy one of skills/simulator-*/math.js into utils/math.js (append)
//   2. Add an entry below with `compute` matching the math function name
//   3. (Optional) Add to app.json tabBar if it deserves a top-level slot
//
// Drop in pre-built simulators from skills/simulator-*/SKILL.md — each one
// ships with a ready-to-paste config block.

/** @typedef {import('../../../schemas/simulator.schema.json').default} Simulator */

/** @type {Object<string, Simulator>} */
const SIMULATORS = {
  // EXAMPLE — see examples/financial-cycle-mini for a real one.
  /*
  npv: {
    key: 'npv',
    tabLabel: 'NPV',
    title: '现金流净现值 · 周期版',
    formula: 'NPV = Σ CF_t / (1+r)^t',
    intro: '折现率 r 不是常数,它跟随你处在周期的哪个阶段而变。同一项目,绝望期更贵、乐观期更便宜。',
    inputs: [
      { key: 'cashflows', label: '现金流 (Y0..Y5)', type: 'cashflows', default: [-100, 5, 25, 30, 35, 40] },
      { key: 'baseRate',  label: '基础折现率',       type: 'slider', min: 1, max: 20, step: 0.5, unit: '%', default: 10 }
    ],
    compute: 'npvCycle',
    scenarios: [
      { name: '希望期反弹', desc: '衰退底部入场,Y2 起强劲反弹', params: { cashflows: [-100, -5, 30, 55, 70, 80], suggestedRate: 0.10, phase: 'hope' } },
      { name: '增长期成熟', desc: '盈利到顶,逐年放缓', params: { cashflows: [-100, 25, 22, 20, 18, 16], suggestedRate: 0.09, phase: 'growth' } },
      { name: '泡沫追高',   desc: '为高品质龙头支付 5 倍历史估值', params: { cashflows: [-500, 20, 22, 24, 26, 28], suggestedRate: 0.08, phase: 'optimism' } }
    ],
    comparisonTable: {
      dimension: 'phase',
      values: [
        { key: 'despair',  label: '绝望期' },
        { key: 'hope',     label: '希望期' },
        { key: 'growth',   label: '增长期' },
        { key: 'optimism', label: '乐观期' }
      ],
      columns: [
        { key: 'rate', label: '折现率' },
        { key: 'npv',  label: 'NPV'   }
      ]
    },
    insightLogic: 'npvInsight',
    liveData: { series: 'DGS10', applyTo: 'baseRate', transform: 'rateToBaseRate' }
  }
  */
};

module.exports = { SIMULATORS };
