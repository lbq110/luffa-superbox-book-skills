import { View, Text, Slider, Input } from '@tarojs/components'
import './index.scss'

interface Props {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  digits?: number
  hint?: string
  onChange: (v: number) => void
}

export default function SliderRow(props: Props) {
  const { label, value, min, max, step = 1, unit = '', digits = 0, hint, onChange } = props
  const display = digits > 0 ? value.toFixed(digits) : String(value)

  return (
    <View className="slider-row">
      <View className="slider-row__head">
        <Text className="slider-row__label">{label}</Text>
        <Text className="slider-row__value">{display}{unit}</Text>
      </View>
      <Slider
        min={min}
        max={max}
        step={step}
        value={value}
        activeColor="#f0b429"
        backgroundColor="#1f3a5f"
        blockColor="#f0b429"
        blockSize={20}
        onChange={e => onChange(e.detail.value)}
      />
      {hint && <Text className="slider-row__hint">{hint}</Text>}
    </View>
  )
}
