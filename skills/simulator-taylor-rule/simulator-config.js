module.exports = {
  taylor: {
    key: 'taylor',
    tabLabel: 'Taylor',
    title: '泰勒规则 · 央行该把利率定到多少?',
    formula: 'i = r* + π + α(π − π_target) + β(y − y*)',
    intro: '把当前数据填进去,看泰勒规则告诉你 Fed 利率应该是多少。然后跟实际 Fed Funds 比一下 —— 偏差方向往往预示了下一个周期。',
    inputs: [
      { key: 'inflation',   label: '当前通胀 π (%)',  type: 'slider', min: 0,   max: 12,  step: 0.1, unit: '%', default: 2 },
      { key: 'target',      label: '通胀目标 π* (%)', type: 'slider', min: 0,   max: 5,   step: 0.5, unit: '%', default: 2 },
      { key: 'outputGap',   label: '产出缺口 y-y* (pp)', type: 'slider', min: -5, max: 5, step: 0.1, unit: 'pp', default: 0 },
      { key: 'naturalRate', label: '自然利率 r* (%)', type: 'slider', min: -1,  max: 4,   step: 0.1, unit: '%', default: 0.5 },
      { key: 'alpha',       label: '通胀响应系数 α',  type: 'slider', min: 0,   max: 1.5, step: 0.1, default: 0.5 },
      { key: 'beta',        label: '产出响应系数 β',  type: 'slider', min: 0,   max: 1.5, step: 0.1, default: 0.5 },
      { key: 'actual',      label: '实际 Fed Funds (%)', type: 'number', default: 5.25 }
    ],
    compute: 'taylorRuleDecomp',
    scenarios: [
      { name: 'Fed 2020 鸽派',  desc: '疫情冲击,零利率 + QE。π=1.4, gap=-3, actual=0.1。', params: { inflation: 1.4, target: 2, outputGap: -3,  naturalRate: 0.5, actual: 0.1  } },
      { name: '2022 通胀冲击', desc: '俄乌战 + 供应链。π=7, gap=1.5, actual=4.5。',         params: { inflation: 7,   target: 2, outputGap: 1.5, naturalRate: 0.5, actual: 4.5  } },
      { name: '2024 软着陆',   desc: '通胀回 3,产出小过热。actual=5.25。',                params: { inflation: 3,   target: 2, outputGap: 0.5, naturalRate: 0.5, actual: 5.25 } },
      { name: '1980 沃尔克',   desc: '冲击疗法,π=12, actual=19。',                       params: { inflation: 12,  target: 2, outputGap: 0,   naturalRate: 0.5, actual: 19   } }
    ],
    comparisonTable: {
      dimension: '分项',
      values: [
        { key: 'natural', label: '自然 r*' },
        { key: 'pi',      label: '通胀 π' },
        { key: 'pigap',   label: '通胀缺口' },
        { key: 'ygap',    label: '产出缺口' },
        { key: 'actual',  label: '实际利率' }
      ],
      columns: [{ key: 'rate', label: '贡献 / 数值' }]
    },
    insightLogic: 'taylorInsight'
  }
};
