module.exports = {
  wacc: {
    key: 'wacc',
    tabLabel: 'WACC',
    title: '加权平均资本成本 · WACC + CAPM',
    formula: 'WACC = (E/V)·Re + (D/V)·Rd·(1-t) · Re = Rf + β·ERP',
    intro: '估值的"门槛回报"。LBO 也好 NPV 也好,所有未来现金流都要除以 (1 + WACC)^t。一个错误的 WACC 会让所有项目要么全做要么全不做。',
    inputs: [
      { key: 'equity',   label: '股权占比 E (%)', type: 'slider', min: 10, max: 100, step: 5, unit: '%', default: 60 },
      { key: 'debt',     label: '债务占比 D (%)', type: 'slider', min: 0,  max: 90,  step: 5, unit: '%', default: 40 },
      { key: 'beta',     label: '股权 β',         type: 'slider', min: 0.3, max: 2.5, step: 0.1, default: 1.2 },
      { key: 'taxRate',  label: '税率 (%)',       type: 'slider', min: 0,  max: 35,  step: 1, unit: '%', default: 25 },
      { key: 'rf',       label: '无风险利率 Rf (%)', type: 'number', default: 4.5 },
      { key: 'erp',      label: '股权风险溢价 ERP (%)', type: 'number', default: 5.5 },
      { key: 'costDebt', label: '债务成本 Rd (%)', type: 'number', default: 6.0 }
    ],
    compute: 'waccCapm',
    scenarios: [
      { name: '轻资产 SaaS',     desc: '无债务,高 β,高 Re。', params: { equity: 100, debt: 0,  beta: 1.5, taxRate: 21, rf: 4.5, erp: 5.5, costDebt: 6 } },
      { name: '现金奶牛蓝筹',     desc: '稳定杠杆,低 β。',     params: { equity: 60,  debt: 40, beta: 0.8, taxRate: 25, rf: 4.5, erp: 5.5, costDebt: 5 } },
      { name: '杠杆 LBO',        desc: 'D/E 4:1,债务昂贵。', params: { equity: 20,  debt: 80, beta: 1.8, taxRate: 25, rf: 4.5, erp: 5.5, costDebt: 8 } },
      { name: '新兴市场高 β',     desc: '汇率 + 政治风险溢价。', params: { equity: 70, debt: 30, beta: 1.7, taxRate: 28, rf: 4.5, erp: 8, costDebt: 9 } }
    ],
    comparisonTable: {
      dimension: 'D 占比',
      values: [
        { key: 'd0',  label: 'D=0%' }, { key: 'd10', label: 'D=10%' }, { key: 'd20', label: 'D=20%' },
        { key: 'd30', label: 'D=30%' }, { key: 'd40', label: 'D=40%' }, { key: 'd50', label: 'D=50%' },
        { key: 'd60', label: 'D=60%' }, { key: 'd70', label: 'D=70%' }, { key: 'd80', label: 'D=80%' }
      ],
      columns: [{ key: 'rate', label: 'WACC' }]
    },
    insightLogic: 'waccInsight'
  }
};
