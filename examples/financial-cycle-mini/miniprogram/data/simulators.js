// NPV cycle-aware simulator (ported from skills/simulator-npv-cycle).

const SIMULATORS = {
  npv: {
    key: 'npv',
    tabLabel: 'NPV',
    title: '现金流净现值 · 周期版',
    formula: 'NPV = Σ CF_t / (1+r)^t',
    intro: '折现率 r 不是常数,它跟随你处在周期的哪个阶段而变。同一项目,绝望期更贵、乐观期更便宜。',
    inputs: [
      {
        key: 'cashflows',
        label: '现金流 (年 0 = 初始投资)',
        type: 'cashflows',
        default: [-100, 5, 25, 30, 35, 40]
      },
      {
        key: 'baseRate',
        label: '基础折现率 (周期中性)',
        type: 'slider',
        min: 1, max: 20, step: 0.5, unit: '%', default: 10,
        hint: '衰退/绝望期 12–18%,正常周期 8–10%,乐观期市场只愿意接受 6–8%。'
      }
    ],
    compute: 'npvCycle',
    scenarios: [
      { name: '希望期反弹', desc: '衰退底入场,Y2 起强劲反弹。对应表 4.1 希望期 +69%。',
        params: { cashflows: [-100, -5, 30, 55, 70, 80], suggestedRate: 0.10, phase: 'hope' } },
      { name: '增长期成熟', desc: '盈利到顶,逐年放缓。对应表 4.1 增长期 +2%。',
        params: { cashflows: [-100, 25, 22, 20, 18, 16], suggestedRate: 0.09, phase: 'growth' } },
      { name: '泡沫追高',   desc: '5 倍历史估值买高品质龙头。',
        params: { cashflows: [-500, 20, 22, 24, 26, 28], suggestedRate: 0.08, phase: 'optimism' } },
      { name: '科技革命赢家', desc: '早期亏损,后期指数级现金流。',
        params: { cashflows: [-200, -30, 10, 60, 120, 200], suggestedRate: 0.12, phase: 'despair' } }
    ],
    comparisonTable: {
      dimension: '阶段',
      values: [
        { key: 'despair',  label: '绝望期' },
        { key: 'hope',     label: '希望期' },
        { key: 'growth',   label: '增长期' },
        { key: 'optimism', label: '乐观期' }
      ],
      columns: [
        { key: 'rate', label: '折现率' },
        { key: 'npv',  label: 'NPV' }
      ]
    },
    insightLogic: 'npvInsight'
  }
};

module.exports = { SIMULATORS };
