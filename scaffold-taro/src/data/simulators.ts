// Simulator configs. Same shape as ../../../schemas/simulator.schema.json.

export type InputType = 'slider' | 'number' | 'cashflows'

export interface InputDef {
  key: string
  label: string
  type: InputType
  min?: number
  max?: number
  step?: number
  unit?: string
  default?: any
  hint?: string
}

export interface ScenarioDef {
  name: string
  desc: string
  params: Record<string, any>
}

export interface ComparisonValue { key: string; label: string }
export interface ComparisonColumn { key: string; label: string }
export interface ComparisonTable {
  dimension: string
  values: ComparisonValue[]
  columns: ComparisonColumn[]
}

export interface LiveDataDef {
  series: string
  applyTo: string
  transform?: string
}

export interface SimulatorDef {
  key: string
  tabLabel?: string
  title: string
  formula: string
  intro?: string
  inputs: InputDef[]
  compute: string
  scenarios: ScenarioDef[]
  comparisonTable?: ComparisonTable
  insightLogic?: string
  liveData?: LiveDataDef
}

export const SIMULATORS: Record<string, SimulatorDef> = {
  // EXAMPLE — copy a simulator config from skills/simulator-*/simulator-config.js
}
