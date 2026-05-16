module.exports = {
  irr: {
    key: 'irr',
    tabLabel: 'IRR',
    title: '内部收益率 · 周期版',
    formula: 'IRR: NPV(IRR, CF) = 0',
    intro: 'IRR 是让 NPV 为 0 的折现率。它是一个数,但市场对它的"门槛"在不同周期阶段不同 — 看你的 IRR 能跑赢几个阶段。',
    inputs: [
      { key: 'cashflows', label: '现金流', type: 'cashflows', default: [-100, 30, 30, 30, 30, 30] }
    ],
    compute: 'irrCycle',
    scenarios: [
      { name: '希望期反弹', desc: '衰退底入场,Y2 起强劲反弹。', params: { cashflows: [-100, -5, 30, 55, 70, 80], phase: 'hope' } },
      { name: '增长期成熟', desc: '盈利到顶,逐年放缓。',       params: { cashflows: [-100, 25, 22, 20, 18, 16], phase: 'growth' } },
      { name: '泡沫追高',   desc: '5 倍历史估值买高品质龙头。', params: { cashflows: [-500, 20, 22, 24, 26, 28], phase: 'optimism' } },
      { name: '科技革命赢家', desc: '早期亏损,后期指数级。',   params: { cashflows: [-200, -30, 10, 60, 120, 200], phase: 'despair' } }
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
        { key: 'hurdle', label: 'Hurdle' },
        { key: 'alpha',  label: 'α' }
      ]
    },
    insightLogic: 'irrInsight'
  }
};
