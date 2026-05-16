// Pure math for simulators. No Taro / wx imports — Node-testable.
// Each simulator's `compute` field in data/simulators.ts must reference a function exported here.
// Drop in from skills/simulator-*/math.js (rename to .ts, add type annotations).

export interface ComputeArgs<P = Record<string, any>, S = any> {
  params: P
  scenario: S | null
}

export interface ComparisonRow {
  key: string
  label: string
  rate?: number
  rateFmt?: string
  npv?: number
  npvFmt?: string
  best?: boolean
  [k: string]: any
}

export interface ComputeResult {
  primary: string
  secondary?: string
  rows?: ComparisonRow[]
  insight?: string
  error?: string
  [k: string]: any
}

// ─── helpers ─────────────────────────────────────────────────────────
export function fmtPct(x: number, digits = 2): string {
  if (!isFinite(x)) return '—'
  return (x * 100).toFixed(digits) + '%'
}

export function fmtMoney(x: number, digits = 2): string {
  if (!isFinite(x)) return '—'
  const sign = x < 0 ? '-' : ''
  return sign + Math.abs(x).toFixed(digits)
}

// ─── simulator implementations ───────────────────────────────────────
// Copy from skills/simulator-*/math.js after Phase 0. Example signature:
//
//   export function npvCycle({ params, scenario }: ComputeArgs): ComputeResult {
//     /* ... */
//   }
//
// Then expose via the MATH registry below so simulator.tsx can look it up by name.

export const MATH: Record<string, (args: ComputeArgs) => ComputeResult> = {
  // npvCycle,
  // irrCycle,
  // wacc,
  // bsmAll,
  // taylorRuleDecomp,
  // unitEconomicsCompute,
  // anchoringCompute
}

export const INSIGHT: Record<string, (result: ComputeResult, params: any) => string> = {
  // npvInsight,
  // irrInsight,
  // waccInsight,
  // bsmInsight,
  // taylorInsight,
  // unitEconomicsInsight,
  // anchoringInsight
}

export const TRANSFORM: Record<string, (v: number) => number> = {
  // rateToBaseRate: (y) => Math.max(1, Math.min(20, y + 4))
}
