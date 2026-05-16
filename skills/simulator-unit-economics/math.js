// ───────────────────────────────────────────────────────────────────
// Unit Economics simulator math. Append to utils/math.js.
//
// All inputs in their natural unit (ARPU $, gross 0-1, churn 0-1, CAC $).
// LTV uses the classic SaaS formula: LTV = ARPU × gross_margin / churn.
// ───────────────────────────────────────────────────────────────────

function ltv(arpu, grossMargin, monthlyChurn) {
  if (monthlyChurn <= 0) return Infinity;
  return arpu * grossMargin / monthlyChurn;
}

function paybackMonths(cac, arpu, grossMargin) {
  const monthlyContribution = arpu * grossMargin;
  if (monthlyContribution <= 0) return Infinity;
  return cac / monthlyContribution;
}

function lifetimeMonths(monthlyChurn) {
  if (monthlyChurn <= 0) return Infinity;
  return 1 / monthlyChurn;
}

function unitEconomics({ ARPU, gross, churn, CAC }) {
  const l = ltv(ARPU, gross, churn);
  const ratio = CAC > 0 ? l / CAC : Infinity;
  return {
    ltv: l,
    ltvOverCac: ratio,
    payback: paybackMonths(CAC, ARPU, gross),
    lifetime: lifetimeMonths(churn)
  };
}

// Health rating, mirrors Bessemer SaaS metrics
function healthRating(ratio) {
  if (!isFinite(ratio)) return { label: '极致(零流失)', color: 'success' };
  if (ratio >= 3)       return { label: '健康',        color: 'success' };
  if (ratio >= 1)       return { label: '警告',        color: 'warn'    };
  return                       { label: '烧钱',        color: 'danger'  };
}

function unitEconomicsCompute({ params }) {
  // Convert UI units: gross/churn come from sliders as percent
  const p = {
    ARPU:  +params.ARPU  || 48,
    gross: (+params.gross || 72) / 100,
    churn: (+params.churn || 4.5) / 100,
    CAC:   +params.CAC   || 320
  };

  const u = unitEconomics(p);
  const health = healthRating(u.ltvOverCac);

  // Counterfactual rows — "what if we changed X"
  const variants = [
    { key: 'current', label: '当前',          ...p },
    { key: 'churn2',  label: '流失 → 2%',     ARPU: p.ARPU, gross: p.gross, churn: 0.02,   CAC: p.CAC },
    { key: 'price50', label: '客单价 +50%',   ARPU: p.ARPU * 1.5, gross: p.gross, churn: p.churn, CAC: p.CAC },
    { key: 'cac80',   label: 'CAC → 80%',    ARPU: p.ARPU, gross: p.gross, churn: p.churn, CAC: p.CAC * 0.8 },
    { key: 'gross90', label: '毛利 → 90%',   ARPU: p.ARPU, gross: 0.90,    churn: p.churn, CAC: p.CAC }
  ];
  const rows = variants.map(v => {
    const r = unitEconomics(v).ltvOverCac;
    return {
      key: v.key,
      label: v.label,
      rate: r,
      rateFmt: !isFinite(r) ? '∞' : r.toFixed(2) + '×',
      best: false
    };
  });
  let best = rows[0];
  rows.forEach(r => { if (r.rate > best.rate) best = r; });
  rows.forEach(r => { r.best = r.key === best.key; });

  return {
    ltv: u.ltv,
    ltvOverCac: u.ltvOverCac,
    payback: u.payback,
    lifetime: u.lifetime,
    primary: !isFinite(u.ltvOverCac) ? '∞' : u.ltvOverCac.toFixed(2) + '×',
    secondary: 'LTV $' + u.ltv.toFixed(0) + '  · 回本 ' + u.payback.toFixed(1) + ' 月  · 生命周期 ' + u.lifetime.toFixed(0) + ' 月',
    healthLabel: health.label,
    healthColor: health.color,
    rows,
    bestVariant: best.key
  };
}

function unitEconomicsInsight(result) {
  if (!result) return '';
  const r = result.ltvOverCac;
  if (!isFinite(r))   return '⚠️ 流失为零(数学上几乎不可能)— 检查输入。';
  if (r < 1)          return '🔴 LTV/CAC < 1 —— 每多拉一个客户都在赔钱。停止增长 / 砍 CAC / 找 PMF。';
  if (r < 2)          return '🟡 LTV/CAC 在 1-2 —— 单元经济勉强,无法扛漏斗损耗。如果不能在 12 个月内推到 3+,投资人不会签字。';
  if (r < 3)          return '🟠 LTV/CAC 在 2-3 —— SaaS 教科书的"边缘地带"。看上面"流失 → 2%"那一行,通常是最便宜的提升路径。';
  return                     '✅ LTV/CAC ≥ 3 —— 单元经济健康,可以放心踩油门拉客户。Bessemer 的 "Better" 区间。';
}

module.exports = {
  ltv, paybackMonths, lifetimeMonths,
  unitEconomics, healthRating,
  unitEconomicsCompute, unitEconomicsInsight
};
