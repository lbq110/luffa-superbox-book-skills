module.exports = {
  ltvcac: {
    key: 'ltvcac',
    tabLabel: 'LTV/CAC',
    title: '单元经济学 · LTV/CAC',
    formula: 'LTV = ARPU × 毛利 / 月流失  ·  健康线 LTV/CAC ≥ 3',
    intro: '这门生意到底赚不赚钱?改 4 个参数,看 LTV/CAC 比能不能跨过 3× 的 SaaS 健康线。',
    inputs: [
      { key: 'ARPU',  label: '客单价 ARPU',  type: 'slider', min: 5,  max: 500, step: 1,    unit: '$',  default: 48 },
      { key: 'gross', label: '毛利率',        type: 'slider', min: 30, max: 95,  step: 1,    unit: '%',  default: 72 },
      { key: 'churn', label: '月流失 Churn',  type: 'slider', min: 0.5, max: 15, step: 0.1,  unit: '%',  default: 4.5 },
      { key: 'CAC',   label: '获客成本 CAC',  type: 'slider', min: 20, max: 2000, step: 10,  unit: '$',  default: 320 }
    ],
    compute: 'unitEconomicsCompute',
    scenarios: [
      { name: 'Slack 早期',     desc: '$8/seat,90% 毛利,1.5% 流失。',     params: { ARPU: 8,   gross: 90, churn: 1.5,  CAC: 60 } },
      { name: 'Notion 增长期',   desc: '$12/seat,90% 毛利,2% 流失。',      params: { ARPU: 12,  gross: 90, churn: 2.0,  CAC: 96 } },
      { name: '失血型订阅',     desc: '$10/mo 但 8% 流失,CAC $200。',     params: { ARPU: 10,  gross: 75, churn: 8.0,  CAC: 200 } },
      { name: 'Dropbox 病毒拉新', desc: '低 CAC $50,但毛利只 50%。',       params: { ARPU: 10,  gross: 50, churn: 3.0,  CAC: 50 } }
    ],
    comparisonTable: {
      dimension: '反事实',
      values: [
        { key: 'current', label: '当前' },
        { key: 'churn2',  label: '流失 → 2%' },
        { key: 'price50', label: '客单价 +50%' },
        { key: 'cac80',   label: 'CAC → 80%' },
        { key: 'gross90', label: '毛利 → 90%' }
      ],
      columns: [{ key: 'rate', label: 'LTV/CAC' }]
    },
    insightLogic: 'unitEconomicsInsight'
  }
};
