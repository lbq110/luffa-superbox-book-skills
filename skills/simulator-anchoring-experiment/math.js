// ───────────────────────────────────────────────────────────────────
// Anchoring experiment simulator. Append to utils/math.js.
//
// This isn't really "math" — it's a controlled-experiment replicator.
// The reference data is from Tversky & Kahneman (1974) "Judgment under
// Uncertainty: Heuristics and Biases", Science 185:1124-1131.
// ───────────────────────────────────────────────────────────────────

// True share of African nations in the UN (as of 1974, when the
// experiment was run): ~28%. Modern value ~28% too (54/193).
const ANCHORING_TRUTH = 28;

// Tversky 1974 experimental results — median estimate per anchor group.
// (These are approximations rounded from the original tables.)
const ANCHORING_REFERENCE = {
  10: { groupMedian: 25, label: '锚 = 10',  desc: '低锚组 · Tversky 1974 实验组中位数' },
  45: { groupMedian: 35, label: '锚 = 45',  desc: '中锚组(后续研究复现)' },
  65: { groupMedian: 45, label: '锚 = 65',  desc: '高锚组 · Tversky 1974 实验组中位数' },
  90: { groupMedian: 58, label: '锚 = 90',  desc: '极高锚组(后续研究)' }
};

function anchoringDeviation(userGuess, anchor, truth) {
  truth = truth == null ? ANCHORING_TRUTH : truth;
  return Math.abs(userGuess - truth);
}

function anchoringPull(userGuess, anchor) {
  // Positive = pulled toward anchor (above truth if anchor > truth, below otherwise).
  // Returns how many pp the user is "in the direction of" the anchor relative to the truth.
  const sign = anchor > ANCHORING_TRUTH ? 1 : -1;
  return sign * (userGuess - ANCHORING_TRUTH);
}

// Driver for the generic simulator page.
function anchoringCompute({ params, scenario }) {
  const userGuess = +params.guess || ANCHORING_TRUTH;
  const anchor = scenario && scenario.params && scenario.params.anchor != null
    ? scenario.params.anchor
    : (+params.anchor || 45);

  const dev = anchoringDeviation(userGuess, anchor);
  const pull = anchoringPull(userGuess, anchor);

  const rows = Object.entries(ANCHORING_REFERENCE).map(([anc, ref]) => {
    const myDev = userGuess - ref.groupMedian;
    return {
      key: 'a' + anc,
      label: ref.label,
      rate: ref.groupMedian,
      rateFmt: ref.groupMedian + '%  · 你 ' + (myDev >= 0 ? '+' : '') + myDev + 'pp',
      best: +anc === anchor
    };
  });

  return {
    primary: userGuess + '%',
    secondary: '你的猜测 · 锚 ' + anchor + ' · 真实 ' + ANCHORING_TRUTH + '%',
    userGuess,
    anchor,
    truth: ANCHORING_TRUTH,
    deviation: dev,
    pull,
    rows
  };
}

function anchoringInsight(result) {
  if (!result) return '';
  const pull = result.pull;
  const anchor = result.anchor;
  const truth = result.truth;
  const guess = result.userGuess;

  // No anchor scenario (anchor === truth) → can't measure pull
  if (anchor === truth) {
    return '↔️ 对照组 — 没有锚的情况下,你的估计偏差 ' + Math.abs(guess - truth) + ' pp。这是你"裸估"的不确定性基线。';
  }

  if (Math.abs(guess - truth) <= 3) {
    return '✅ 你的猜测偏差 ≤ 3pp,在锚 = ' + anchor + ' 的情况下抗锚成功 — 这是少数派。Tversky 1974 实验里这一组中位数偏离真实值 ' + Math.abs(ANCHORING_REFERENCE[anchor]?.groupMedian - truth || 0) + ' pp。';
  }

  // Pulled toward anchor
  if (pull > 5) {
    return '⚓ 你的猜测被锚 ' + anchor + ' 显著拉偏了 ' + pull.toFixed(0) + ' pp(往锚的方向)。这就是锚定偏差 — 即使你知道锚是随机的、和真实答案无关。';
  }
  if (pull < -5) {
    return '🔄 你的猜测反向偏离锚 ' + Math.abs(pull).toFixed(0) + ' pp — 这是 Mussweiler 描述的"反向锚定",通常出现在受试者意识到锚很离谱时的过度修正。仍然不是无偏。';
  }
  return '⚠️ 你的猜测偏差 ' + Math.abs(guess - truth) + ' pp,方向上偏离锚但幅度不大。';
}

module.exports = {
  ANCHORING_TRUTH,
  ANCHORING_REFERENCE,
  anchoringDeviation,
  anchoringPull,
  anchoringCompute,
  anchoringInsight
};
