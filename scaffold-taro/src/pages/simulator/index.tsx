import { useState, useEffect, useMemo } from 'react'
import Taro, { useRouter } from '@tarojs/taro'
import { View, Text, Input } from '@tarojs/components'
import { SIMULATORS, SimulatorDef, ScenarioDef } from '../../data/simulators'
import { MATH, INSIGHT, ComputeResult } from '../../utils/math'
import SliderRow from '../../components/SliderRow'
import ScenarioBar from '../../components/ScenarioBar'
import './index.scss'

export default function SimulatorPage() {
  const router = useRouter()
  const keys = Object.keys(SIMULATORS)
  const initialKey = router.params.key || keys[0]
  const sim: SimulatorDef | undefined = initialKey ? SIMULATORS[initialKey] : undefined

  const [paramValues, setParamValues] = useState<Record<string, any>>({})
  const [scenarioName, setScenarioName] = useState<string>('')

  // Initial: seed paramValues with input defaults, apply scenario if provided
  useEffect(() => {
    if (!sim) return
    const init: Record<string, any> = {}
    sim.inputs.forEach(i => { init[i.key] = i.default })
    setParamValues(init)
    const startScen = router.params.scenario ? decodeURIComponent(router.params.scenario) : (sim.scenarios[0]?.name || '')
    if (startScen) applyScenario(startScen, init)
    Taro.setNavigationBarTitle({ title: sim.title || '模拟器' })
  }, [sim?.key])

  function applyScenario(name: string, base?: Record<string, any>) {
    if (!sim) return
    const s = sim.scenarios.find(x => x.name === name)
    if (!s) return
    const merged = Object.assign({}, base || paramValues, s.params || {})
    if (s.params && typeof s.params.suggestedRate === 'number') {
      const slider = sim.inputs.find(i => i.key === 'baseRate' && i.type === 'slider')
      if (slider) merged.baseRate = s.params.suggestedRate * 100
    }
    setScenarioName(name)
    setParamValues(merged)
  }

  const result: ComputeResult | null = useMemo(() => {
    if (!sim) return null
    const fn = MATH[sim.compute]
    if (!fn) return { primary: '—', error: 'compute "' + sim.compute + '" not registered in utils/math.ts MATH' }
    const scen: ScenarioDef | null = sim.scenarios.find(s => s.name === scenarioName) || null
    const r = fn({ params: paramValues, scenario: scen })
    if (sim.insightLogic && INSIGHT[sim.insightLogic]) {
      try { r.insight = INSIGHT[sim.insightLogic](r, paramValues) } catch { /* swallow */ }
    }
    return r
  }, [sim, paramValues, scenarioName])

  if (!sim) {
    return (
      <View className="page-wrap">
        <View className="card">
          <Text className="muted">
            data/simulators.ts 还没有可用的 simulator。从 skills/simulator-*/simulator-config.js 复制一个进来。
          </Text>
        </View>
      </View>
    )
  }

  function onSlider(k: string, v: number) { setParamValues(p => ({ ...p, [k]: v })) }
  function onCfChange(k: string, i: number, v: string) {
    const num = v === '' || v === '-' ? 0 : Number(v)
    if (!isFinite(num)) return
    const arr = (paramValues[k] || []).slice()
    arr[i] = num
    setParamValues(p => ({ ...p, [k]: arr }))
  }

  return (
    <View className="page-wrap">

      <View className="card">
        <View className="card__head">
          <Text className="tag">{sim.tabLabel || sim.key}</Text>
          <Text className="card__title">{sim.title}</Text>
        </View>
        <Text className="body">
          公式: <Text className="accent">{sim.formula}</Text>
          {sim.intro ? ' · ' + sim.intro : ''}
        </Text>
      </View>

      {sim.scenarios.length > 0 && (
        <View className="card">
          <Text className="card__title small">情景模板</Text>
          <ScenarioBar
            items={sim.scenarios.map(s => ({ name: s.name, desc: s.desc }))}
            active={scenarioName}
            onSelect={applyScenario}
          />
        </View>
      )}

      <View className="card">
        <Text className="card__title small">参数</Text>
        {sim.inputs.map(input => {
          if (input.type === 'slider') {
            return (
              <SliderRow
                key={input.key}
                label={input.label}
                value={paramValues[input.key] ?? input.default ?? 0}
                min={input.min ?? 0}
                max={input.max ?? 100}
                step={input.step}
                unit={input.unit}
                hint={input.hint}
                onChange={v => onSlider(input.key, v)}
              />
            )
          }
          if (input.type === 'cashflows') {
            const arr: number[] = paramValues[input.key] || []
            return (
              <View key={input.key} className="cf-row">
                <Text className="muted small">{input.label}</Text>
                <View className="cf-grid">
                  {arr.map((cf, i) => (
                    <View key={i} className="cf">
                      <Text className="cf__lab">Y{i}</Text>
                      <Input
                        className="cf__val"
                        type="digit"
                        value={String(cf)}
                        onInput={e => onCfChange(input.key, i, e.detail.value)}
                      />
                    </View>
                  ))}
                </View>
              </View>
            )
          }
          // number
          return (
            <View key={input.key} className="num-row">
              <Text className="muted small">{input.label}</Text>
              <Input
                className="num__val"
                type="digit"
                value={String(paramValues[input.key] ?? input.default ?? 0)}
                onInput={e => onCfChange(input.key, 0, e.detail.value)}
              />
            </View>
          )
        })}
      </View>

      {result && (
        <View className="card">
          <Text className="card__title small">实时结果</Text>
          {result.error
            ? <Text className="danger">{result.error}</Text>
            : (
              <View className="result">
                <Text className="big">{result.primary}</Text>
                {result.secondary && <Text className="muted">{' '}{result.secondary}</Text>}
              </View>
            )
          }
        </View>
      )}

      {result?.rows && sim.comparisonTable && (
        <View className="card">
          <Text className="card__title small">{sim.comparisonTable.dimension} 对照</Text>
          <View className="table">
            <View className="tr th">
              <Text className="td">{sim.comparisonTable.dimension}</Text>
              {sim.comparisonTable.columns.map(c => <Text key={c.key} className="td">{c.label}</Text>)}
            </View>
            {result.rows.map(row => (
              <View key={row.key} className="tr">
                <View className="td">
                  <Text className={'pill ' + (row.best ? 'pill--active' : '')}>{row.label}</Text>
                </View>
                {sim.comparisonTable!.columns.map(col => (
                  <Text key={col.key} className="td">{(row as any)[col.key + 'Fmt'] || (row as any)[col.key]}</Text>
                ))}
              </View>
            ))}
          </View>
        </View>
      )}

      {result?.insight && (
        <View className="card">
          <Text className="card__title small">关键观察</Text>
          <Text className="body">{result.insight}</Text>
        </View>
      )}

    </View>
  )
}
