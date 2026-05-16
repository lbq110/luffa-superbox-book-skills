// ───────────────────────────────────────────────────────────────────
// Black-Scholes-Merton simulator math. Append to utils/math.js.
//
// Standard-normal CDF uses Abramowitz & Stegun 5.4.18 (max error ~7.5e-8),
// which is more than enough precision for a pricing UI and avoids pulling
// in special-function libraries.
// ───────────────────────────────────────────────────────────────────

function _normCdf(x) {
  // Abramowitz & Stegun approximation
  const a1 =  0.254829592, a2 = -0.284496736, a3 =  1.421413741;
  const a4 = -1.453152027, a5 =  1.061405429, p  =  0.3275911;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.sqrt(2);
  const t = 1 / (1 + p * ax);
  const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * y);
}

function _d1(S, K, r, T, sigma) {
  return (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * Math.sqrt(T));
}

function bsmCall({ S, K, r, T, sigma }) {
  if (T <= 0 || sigma <= 0) return Math.max(0, S - K);
  const d1 = _d1(S, K, r, T, sigma);
  const d2 = d1 - sigma * Math.sqrt(T);
  return S * _normCdf(d1) - K * Math.exp(-r * T) * _normCdf(d2);
}

function bsmPut({ S, K, r, T, sigma }) {
  if (T <= 0 || sigma <= 0) return Math.max(0, K - S);
  const d1 = _d1(S, K, r, T, sigma);
  const d2 = d1 - sigma * Math.sqrt(T);
  return K * Math.exp(-r * T) * _normCdf(-d2) - S * _normCdf(-d1);
}

function bsmDelta(p, type) {
  const { S, K, r, T, sigma } = p;
  if (T <= 0 || sigma <= 0) return type === 'call' ? (S > K ? 1 : 0) : (S < K ? -1 : 0);
  const d1 = _d1(S, K, r, T, sigma);
  return type === 'call' ? _normCdf(d1) : _normCdf(d1) - 1;
}

function bsmAll({ params }) {
  // Convert UI units: T from days → years, sigma from percent → decimal, r from percent → decimal.
  const p = {
    S:     +params.S || 100,
    K:     +params.K || 100,
    T:     (+params.Tdays || 30) / 365,
    sigma: (+params.sigmaPct || 20) / 100,
    r:     (+params.rPct || 5) / 100
  };

  const call = bsmCall(p);
  const put  = bsmPut(p);
  const dCall = bsmDelta(p, 'call');
  const dPut  = bsmDelta(p, 'put');

  // Put-Call Parity check: C - P should ≈ S - K·e^(-rT)
  const parityLhs = call - put;
  const parityRhs = p.S - p.K * Math.exp(-p.r * p.T);

  // Intrinsic vs time value
  const callIntrinsic = Math.max(0, p.S - p.K);
  const callTime = call - callIntrinsic;
  const timePct = call > 0 ? (callTime / call) * 100 : 0;

  return {
    primary: '$' + call.toFixed(2),
    secondary: 'Call · Δ ' + dCall.toFixed(3),
    call, put, dCall, dPut,
    callFmt: '$' + call.toFixed(2),
    putFmt:  '$' + put.toFixed(2),
    dCallFmt: dCall.toFixed(3),
    dPutFmt:  dPut.toFixed(3),
    timePct,
    rows: [
      { key: 'call', label: 'Call', rate: call, rateFmt: '$' + call.toFixed(2), best: false },
      { key: 'put',  label: 'Put',  rate: put,  rateFmt: '$' + put.toFixed(2),  best: false },
      { key: 'parity', label: 'C-P 平价', rate: parityLhs, rateFmt: '$' + parityLhs.toFixed(2) + '  vs  S-Ke^-rT $' + parityRhs.toFixed(2), best: false }
    ]
  };
}

function bsmInsight(result, params) {
  if (!result) return '';
  const S = +params.S, K = +params.K;
  const moneyness = S / K;
  if (moneyness > 1.15) {
    return '✅ 深度 ITM call (S/K=' + moneyness.toFixed(2) + ') · Delta 接近 1,几乎和持有标的等价。时间价值只占 ' + result.timePct.toFixed(0) + '%。';
  }
  if (moneyness < 0.85) {
    return '🔴 深度 OTM call (S/K=' + moneyness.toFixed(2) + ') · Delta 很小,期权几乎全是 "时间 + 波动率" 溢价。横盘到期归零的概率极高。';
  }
  return '↔️ 平值附近 (S/K=' + moneyness.toFixed(2) + ') · 时间价值占 ' + result.timePct.toFixed(0) + '% — 这就是为什么"业绩公布后 IV crush"对 ATM 期权杀伤最大,即使股价朝着你的方向走,IV 下跌可能比 delta 收益更大。';
}

module.exports = { bsmCall, bsmPut, bsmDelta, bsmAll, bsmInsight };
