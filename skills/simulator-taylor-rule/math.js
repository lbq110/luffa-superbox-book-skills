// ───────────────────────────────────────────────────────────────────
// Taylor Rule simulator math. Append to utils/math.js.
//
// Taylor (1993):  i = r* + π + α(π − π_target) + β(y − y*)
// Where:
//   r* — natural real rate (Fed's R-star)
//   π  — current inflation rate
//   π_target — Fed's target (typically 2%)
//   y - y* — output gap (positive = overheating)
//   α, β — response coefficients (Taylor's original: 0.5 / 0.5)
// ───────────────────────────────────────────────────────────────────

function taylorRule(inflation, target, outputGap, naturalRate, alpha, beta) {
  const a = alpha == null ? 0.5 : alpha;
  const b = beta  == null ? 0.5 : beta;
  return naturalRate + inflation + a * (inflation - target) + b * outputGap;
}

function taylorRuleDecomp({ params }) {
  const pi    = +params.inflation || 2;
  const tgt   = +params.target    || 2;
  const gap   = +params.outputGap || 0;
  const rStar = +params.naturalRate || 0.5;
  const alpha = +params.alpha || 0.5;
  const beta  = +params.beta  || 0.5;

  const inflationContrib = pi;
  const inflationGapContrib = alpha * (pi - tgt);
  const outputContrib = beta * gap;

  const i = rStar + inflationContrib + inflationGapContrib + outputContrib;

  // Compare against a user-provided "actual" Fed rate, if any.
  const actual = params.actual != null ? +params.actual : null;
  const deviation = actual == null ? null : actual - i;

  const rows = [
    { key: 'natural', label: '自然利率 r*',   rate: rStar, rateFmt: rStar.toFixed(2) + '%', best: false },
    { key: 'pi',      label: '通胀本身 π',    rate: pi,    rateFmt: '+' + pi.toFixed(2) + '%', best: false },
    { key: 'pigap',   label: '通胀缺口 α·gap', rate: inflationGapContrib, rateFmt: (inflationGapContrib >= 0 ? '+' : '') + inflationGapContrib.toFixed(2) + '%', best: false },
    { key: 'ygap',    label: '产出缺口 β·gap', rate: outputContrib, rateFmt: (outputContrib >= 0 ? '+' : '') + outputContrib.toFixed(2) + '%', best: false }
  ];
  if (actual != null) {
    rows.push({
      key: 'actual',
      label: '实际 Fed Funds',
      rate: actual,
      rateFmt: actual.toFixed(2) + '%  (偏差 ' + (deviation >= 0 ? '+' : '') + deviation.toFixed(2) + 'pp)',
      best: false
    });
  }

  return {
    suggested: i,
    primary: i.toFixed(2) + '%',
    secondary: '建议利率 (Taylor 1993)',
    deviation,
    rows
  };
}

function taylorInsight(result) {
  if (!result) return '';
  if (result.deviation == null) {
    if (result.suggested > 6) return '⚠️ 泰勒规则建议 > 6% — 通胀严重失锚,央行该"冲击疗法"了。历史上类似数字就是 1980 沃尔克的起点。';
    if (result.suggested < 1) return '↔️ 建议利率接近零 — ZLB 边界。这时候泰勒规则给出的"负利率"实际操作不了,需要 QE / 前瞻指引等"工具替代"。';
    return '✅ 建议利率在 2-5% 的"教科书正常区间"。';
  }
  if (result.deviation > 1) return '🕊️ 实际利率比泰勒规则建议低 ' + result.deviation.toFixed(1) + ' pp —— Fed 鸽派偏离。历史上这种偏离的下一站常常是资产泡沫。';
  if (result.deviation < -1) return '🦅 实际利率比泰勒规则建议高 ' + Math.abs(result.deviation).toFixed(1) + ' pp —— Fed 鹰派偏离。历史上这种偏离的下一站常常是衰退。';
  return '↔️ 实际利率与泰勒规则建议偏差在 ±1pp 内 —— 教科书式的"政策中性"。';
}

module.exports = { taylorRule, taylorRuleDecomp, taylorInsight };
