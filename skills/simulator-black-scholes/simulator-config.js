module.exports = {
  bsm: {
    key: 'bsm',
    tabLabel: 'BSM',
    title: 'Black-Scholes 期权定价',
    formula: 'C = S·N(d₁) − K·e^(-rT)·N(d₂)',
    intro: '让用户拖滑块改 5 个输入,看 call/put 价格和 Delta 怎么变。最反预期的一招:业绩公布前 IV 飙升,公布后 IV crush —— 即使股价大涨,期权也可能亏。',
    inputs: [
      { key: 'S',        label: '标的现价 S',   type: 'slider', min: 50,  max: 200, step: 1,   unit: '$', default: 100 },
      { key: 'K',        label: '行权价 K',     type: 'slider', min: 50,  max: 200, step: 1,   unit: '$', default: 100 },
      { key: 'Tdays',    label: '到期天数 T',   type: 'slider', min: 1,   max: 365, step: 1,   unit: 'd', default: 30 },
      { key: 'sigmaPct', label: '隐含波动率 σ', type: 'slider', min: 5,   max: 100, step: 1,   unit: '%', default: 30 },
      { key: 'rPct',     label: '无风险利率 r', type: 'slider', min: 0,   max: 10,  step: 0.1, unit: '%', default: 5 }
    ],
    compute: 'bsmAll',
    scenarios: [
      { name: '平值 ATM',       desc: 'S=K,30 天到期,σ=30%。',  params: { S:100, K:100, Tdays:30, sigmaPct:30, rPct:5 } },
      { name: '深度虚值 OTM',    desc: 'S=85, K=100。低 delta。',  params: { S:85,  K:100, Tdays:30, sigmaPct:30, rPct:5 } },
      { name: '深度实值 ITM',    desc: 'S=115, K=100。delta ≈ 1。', params: { S:115, K:100, Tdays:30, sigmaPct:30, rPct:5 } },
      { name: '业绩前 IV 飙',    desc: '同 ATM 但 σ=70%。',         params: { S:100, K:100, Tdays:14, sigmaPct:70, rPct:5 } },
      { name: '业绩后 IV crush', desc: '同位置但 σ 砸回 25%。',     params: { S:100, K:100, Tdays:7,  sigmaPct:25, rPct:5 } }
    ],
    comparisonTable: {
      dimension: '类型',
      values: [
        { key: 'call',   label: 'Call 价' },
        { key: 'put',    label: 'Put 价' },
        { key: 'parity', label: 'C-P 平价检验' }
      ],
      columns: [{ key: 'rate', label: '数值' }]
    },
    insightLogic: 'bsmInsight'
  }
};
