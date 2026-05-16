import { View, Text, ScrollView } from '@tarojs/components'
import './index.scss'

export interface ScenarioBarItem {
  name: string
  desc?: string
}

interface Props {
  items: ScenarioBarItem[]
  active: string
  onSelect: (name: string) => void
}

export default function ScenarioBar(props: Props) {
  const { items, active, onSelect } = props
  return (
    <View className="scenario-bar">
      <ScrollView scrollX className="scenario-bar__scroll">
        {items.map(it => (
          <View
            key={it.name}
            className={'scenario-bar__pill ' + (active === it.name ? 'scenario-bar__pill--active' : '')}
            onClick={() => onSelect(it.name)}
          >
            <Text>{it.name}</Text>
          </View>
        ))}
      </ScrollView>
      {active && items.find(i => i.name === active)?.desc && (
        <Text className="scenario-bar__desc">{items.find(i => i.name === active)?.desc}</Text>
      )}
    </View>
  )
}
