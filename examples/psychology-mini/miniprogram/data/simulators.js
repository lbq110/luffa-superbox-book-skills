// Anchoring experiment simulator config.

const SIMULATORS = {
  anchoring: {
    key: 'anchoring',
    tabLabel: '锚定',
    title: '锚定偏差实验 · Tversky & Kahneman 1974',
    formula: 'Anchor → Estimate · 看你被随机数拖偏多远',
    intro: '点不同的"情景"按钮等于在转一个随机转盘 — 转盘停在 10 / 45 / 65 / 90。然后请你估计:联合国成员国中,非洲国家的占比是多少?',
    inputs: [
      {
        key: 'guess',
        label: '你的猜测 (%)',
        type: 'slider',
        min: 0, max: 100, step: 1, unit: '%', default: 28,
        hint: '不要看下面的"对照表"再答 — 那样就破坏实验了。'
      }
    ],
    compute: 'anchoringCompute',
    scenarios: [
      { name: '锚 = 10',  desc: '低锚 · Tversky 1974 实验组,中位数 25%',  params: { anchor: 10 } },
      { name: '锚 = 45',  desc: '中锚 · 后续复现研究,中位数 35%',         params: { anchor: 45 } },
      { name: '锚 = 65',  desc: '高锚 · Tversky 1974 实验组,中位数 45%',  params: { anchor: 65 } },
      { name: '锚 = 90',  desc: '极高锚 · 后续研究,中位数 58%',           params: { anchor: 90 } },
      { name: '无锚对照', desc: '没有锚的情况下,人们裸估通常 30% ± 12%。', params: { anchor: 28 } }
    ],
    comparisonTable: {
      dimension: '锚 / 1974 实验组中位数',
      values: [
        { key: 'a10', label: '锚 = 10' },
        { key: 'a45', label: '锚 = 45' },
        { key: 'a65', label: '锚 = 65' },
        { key: 'a90', label: '锚 = 90' }
      ],
      columns: [{ key: 'rate', label: '中位数估计' }]
    },
    insightLogic: 'anchoringInsight'
  }
};

module.exports = { SIMULATORS };
