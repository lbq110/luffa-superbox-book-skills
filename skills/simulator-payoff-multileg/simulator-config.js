module.exports = {
  payoff: {
    key: 'payoff',
    tabLabel: 'Payoff',
    title: '期权损益 · 单腿 / 价差 / 跨式',
    formula: 'P&L(S_T) = Σ_legs payoff(S_T)',
    intro: '在到期价 S_T 上的总损益。用情景按钮切换策略,看每种策略的"风险-回报"形状。',
    inputs: [
      { key: 'strategy', label: '策略类型', type: 'slider', min: 0, max: 8, step: 1, default: 0,
        hint: '0=Long Call · 1=Long Put · 2=Short Call · 3=Short Put · 4=Bull Call · 5=Bear Put · 6=Bear Call · 7=Bull Put · 8=Long Straddle' },
      { key: 'ST',       label: '到期价 S_T', type: 'slider', min: 70, max: 130, step: 0.5, unit: '$', default: 100 },
      { key: 'K',        label: '行权价 K (单腿/跨式)', type: 'number', default: 100 },
      { key: 'K1',       label: '价差 K1 (低)', type: 'number', default: 100 },
      { key: 'K2',       label: '价差 K2 (高)', type: 'number', default: 110 },
      { key: 'premium',  label: '权利金 (单腿)', type: 'number', default: 5 },
      { key: 'premium1', label: '价差权利金 1', type: 'number', default: 5 },
      { key: 'premium2', label: '价差权利金 2', type: 'number', default: 2 },
      { key: 'callPremium', label: 'Call 权利金 (跨式)', type: 'number', default: 5 },
      { key: 'putPremium',  label: 'Put 权利金 (跨式)',  type: 'number', default: 5 }
    ],
    compute: 'payoffMultiLeg',
    scenarios: [
      { name: 'Long Call',        desc: '看涨,risk = 权利金,reward = 无限。',     params: { strategy: 'long-call',     K: 100, premium: 5, ST: 105 } },
      { name: 'Bull Call Spread', desc: '看涨但有顶 · 风险有限 + 回报有限。',     params: { strategy: 'bull-call',     K1: 100, K2: 110, premium1: 5, premium2: 2, ST: 108 } },
      { name: 'Long Straddle',    desc: '波动率多头 —— 涨跌都赚,横盘最亏。',     params: { strategy: 'long-straddle', K: 100, callPremium: 5, putPremium: 5, ST: 105 } },
      { name: 'Short Call (裸)',   desc: '⚠️ 看跌,理论无限风险。',                params: { strategy: 'short-call',    K: 100, premium: 5, ST: 95 } }
    ],
    comparisonTable: {
      dimension: '关键点',
      values: [
        { key: 'breakeven', label: '盈亏平衡' },
        { key: 'maxProfit', label: '最大盈利' },
        { key: 'maxLoss',   label: '最大亏损' }
      ],
      columns: [{ key: 'rate', label: '数值' }]
    },
    insightLogic: 'payoffInsight'
  }
};
