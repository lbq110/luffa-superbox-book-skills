// Pure-math + anchoring experiment functions. NO wx.* calls — Node-testable.

function fmtPct(x, digits) {
  if (!isFinite(x)) return '—';
  return (x * 100).toFixed(digits == null ? 2 : digits) + '%';
}
function fmtMoney(x, digits) {
  if (!isFinite(x)) return '—';
  const sign = x < 0 ? '-' : '';
  const abs = Math.abs(x);
  return sign + abs.toFixed(digits == null ? 2 : digits);
}

// ─── Anchoring experiment (Tversky & Kahneman 1974) ──────────────────
const ANCHORING_TRUTH = 28;
const ANCHORING_REFERENCE = {
  10: { groupMedian: 25, label: '锚 = 10',  desc: '低锚组 · Tversky 1974' },
  45: { groupMedian: 35, label: '锚 = 45',  desc: '中锚组(后续复现)' },
  65: { groupMedian: 45, label: '锚 = 65',  desc: '高锚组 · Tversky 1974' },
  90: { groupMedian: 58, label: '锚 = 90',  desc: '极高锚组(后续研究)' }
};

function anchoringDeviation(guess, anchor, truth) {
  truth = truth == null ? ANCHORING_TRUTH : truth;
  return Math.abs(guess - truth);
}

function anchoringPull(guess, anchor) {
  const sign = anchor > ANCHORING_TRUTH ? 1 : -1;
  return sign * (guess - ANCHORING_TRUTH);
}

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
    userGuess, anchor, truth: ANCHORING_TRUTH,
    deviation: dev, pull, rows
  };
}

function anchoringInsight(result) {
  if (!result) return '';
  const { pull, anchor, truth, userGuess: guess } = result;
  if (anchor === truth) {
    return '↔️ 对照组 — 没有锚的情况下,你的估计偏差 ' + Math.abs(guess - truth) + ' pp。这是你"裸估"的不确定性基线。';
  }
  if (Math.abs(guess - truth) <= 3) {
    return '✅ 你的猜测偏差 ≤ 3pp,在锚 = ' + anchor + ' 的情况下抗锚成功 — 这是少数派。';
  }
  if (pull > 5) {
    return '⚓ 你的猜测被锚 ' + anchor + ' 显著拉偏了 ' + pull.toFixed(0) + ' pp(往锚的方向)。这就是锚定偏差 — 即使你知道锚是随机的。';
  }
  if (pull < -5) {
    return '🔄 你的猜测反向偏离锚 ' + Math.abs(pull).toFixed(0) + ' pp — Mussweiler 描述的"反向锚定",通常出现在受试者意识到锚很离谱时的过度修正。仍然不是无偏。';
  }
  return '⚠️ 你的猜测偏差 ' + Math.abs(guess - truth) + ' pp,方向上偏离锚但幅度不大。';
}

module.exports = {
  fmtPct, fmtMoney,
  ANCHORING_TRUTH, ANCHORING_REFERENCE,
  anchoringDeviation, anchoringPull,
  anchoringCompute, anchoringInsight
};
