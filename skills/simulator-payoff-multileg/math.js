// ───────────────────────────────────────────────────────────────────
// Multi-leg option payoff simulator. Append to utils/math.js.
// All functions are pure: take params + ST, return scalar P&L.
// ───────────────────────────────────────────────────────────────────

function singleLegPayoff(p, ST) {
  const intrinsic = p.type === 'call' ? Math.max(0, ST - p.K) : Math.max(0, p.K - ST);
  return p.side === 'long' ? (intrinsic - p.premium) : (p.premium - intrinsic);
}

function singleLegBreakeven(p) {
  return p.type === 'call' ? p.K + p.premium : p.K - p.premium;
}

// Vertical spread: 4 variants. Each is "long one strike + short another, same expiry, same type".
// bull-call:  long K1 call,  short K2 call  (K1<K2, net debit, bull bias)
// bear-put:   long K2 put,   short K1 put   (K1<K2, net debit, bear bias)
// bear-call:  short K1 call, long K2 call   (K1<K2, net credit, bear bias)
// bull-put:   short K2 put,  long K1 put    (K1<K2, net credit, bull bias)
function verticalSpreadPayoff(p, ST) {
  const c1 = Math.max(0, ST - p.K1);
  const c2 = Math.max(0, ST - p.K2);
  const pu1 = Math.max(0, p.K1 - ST);
  const pu2 = Math.max(0, p.K2 - ST);
  switch (p.type) {
    case 'bull-call': return (c1 - c2) - (p.premium1 - p.premium2);
    case 'bear-put':  return (pu2 - pu1) - (p.premium2 - p.premium1);
    case 'bear-call': return (p.premium1 - p.premium2) - (c1 - c2);
    case 'bull-put':  return (p.premium2 - p.premium1) - (pu2 - pu1);
  }
  return 0;
}

function verticalSpreadStats(p) {
  const debit = (p.premium1 - p.premium2);                  // for debit spreads
  const credit = (p.premium2 - p.premium1);                 // for credit spreads
  const width = p.K2 - p.K1;
  switch (p.type) {
    case 'bull-call': return { maxProfit: width - debit, maxLoss: -debit,         breakeven: p.K1 + debit };
    case 'bear-put':  return { maxProfit: width + credit, maxLoss: credit,        breakeven: p.K2 - (width + credit) };
    case 'bear-call': return { maxProfit: credit,         maxLoss: -(width - credit), breakeven: p.K1 + credit };
    case 'bull-put':  return { maxProfit: -debit,         maxLoss: -(width + debit), breakeven: p.K2 - (-debit) };
  }
  return {};
}

// Straddle / strangle. variant: 'straddle' (same K) | 'strangle' (K and K2)
function straddlePayoff(p, ST) {
  const Kp = p.K;
  const Kc = (p.variant === 'strangle' && p.K2 != null) ? p.K2 : p.K;
  const call = Math.max(0, ST - Kc);
  const put  = Math.max(0, Kp - ST);
  const totalPrem = p.callPremium + p.putPremium;
  const longSide = call + put - totalPrem;
  return p.side === 'long' ? longSide : -longSide;
}

// Driver for the simulator page. params.strategy decides which math runs.
function payoffMultiLeg({ params }) {
  const strategy = params.strategy || 'long-call';
  const ST = +params.ST || 100;
  let p, payoff, info;

  if (strategy === 'long-call' || strategy === 'long-put' || strategy === 'short-call' || strategy === 'short-put') {
    const [side, type] = strategy.split('-'); // long / short, call / put
    p = { S: params.S, K: params.K, premium: params.premium, type, side };
    payoff = singleLegPayoff(p, ST);
    info = {
      breakeven: singleLegBreakeven(p),
      maxProfit: side === 'long' ? (type === 'call' ? Infinity : p.K - p.premium) : p.premium,
      maxLoss:   side === 'long' ? -p.premium : (type === 'call' ? -Infinity : -(p.K - p.premium))
    };
  } else if (strategy === 'bull-call' || strategy === 'bear-put' || strategy === 'bear-call' || strategy === 'bull-put') {
    p = { K1: params.K1, K2: params.K2, premium1: params.premium1, premium2: params.premium2, type: strategy };
    payoff = verticalSpreadPayoff(p, ST);
    info = verticalSpreadStats(p);
  } else if (strategy === 'long-straddle' || strategy === 'short-straddle') {
    p = { K: params.K, callPremium: params.callPremium, putPremium: params.putPremium,
          side: strategy.split('-')[0], variant: 'straddle' };
    payoff = straddlePayoff(p, ST);
    const total = p.callPremium + p.putPremium;
    info = {
      breakeven: [p.K - total, p.K + total],
      maxProfit: p.side === 'long' ? Infinity : total,
      maxLoss:   p.side === 'long' ? -total   : -Infinity
    };
  }

  // 3-point comparison: -20% / flat / +20%
  const compute = (ST_test) => {
    const restore = params.ST;
    params.ST = ST_test;
    const r = payoffMultiLeg({ params: Object.assign({}, params, { ST: ST_test }) });
    params.ST = restore;
    return r ? r.payoff : 0;
  };

  const fmtMaxProfit = !isFinite(info.maxProfit) ? '+∞' : (info.maxProfit >= 0 ? '+' : '') + info.maxProfit.toFixed(2);
  const fmtMaxLoss   = !isFinite(info.maxLoss)   ? '-∞' : info.maxLoss.toFixed(2);
  const breakevenFmt = Array.isArray(info.breakeven)
    ? info.breakeven.map(b => b.toFixed(2)).join(' / ')
    : (info.breakeven != null ? info.breakeven.toFixed(2) : '—');

  return {
    payoff,
    primary: (payoff >= 0 ? '+' : '') + payoff.toFixed(2),
    secondary: '@ S_T = ' + ST.toFixed(2),
    info,
    rows: [
      { key: 'breakeven', label: '盈亏平衡',  rate: 0, rateFmt: breakevenFmt, best: false },
      { key: 'maxProfit', label: '最大盈利', rate: info.maxProfit, rateFmt: fmtMaxProfit, best: true },
      { key: 'maxLoss',   label: '最大亏损', rate: info.maxLoss,   rateFmt: fmtMaxLoss,   best: false }
    ]
  };
}

function payoffInsight(result, params) {
  if (!result) return '';
  const info = result.info || {};
  if (info.maxLoss === -Infinity) {
    return '⚠️ 这是 short 单腿 —— 理论上无限风险。在中国家小户里千万别裸卖单腿,卖之前一定先 hedge。';
  }
  if (info.maxProfit === Infinity) {
    return '✅ Long 单腿 / long straddle —— 上行空间不封顶,但代价是付出权利金。如果到期标的没动,权利金全归零。';
  }
  if (Array.isArray(info.breakeven)) {
    const total = info.breakeven[1] - info.breakeven[0];
    return '🎯 Straddle 两侧 breakeven 跨度 ' + total.toFixed(1) + ' —— 标的必须涨/跌超过这个区间,你才有正收益。波动率压缩(IV crush)会让区间收窄。';
  }
  return '↔️ 价差策略 · 风险有限、回报也有限。最大盈亏比 = ' + Math.abs((info.maxProfit / info.maxLoss) || 0).toFixed(2) + '。';
}

module.exports = {
  singleLegPayoff, singleLegBreakeven,
  verticalSpreadPayoff, verticalSpreadStats,
  straddlePayoff,
  payoffMultiLeg, payoffInsight
};
