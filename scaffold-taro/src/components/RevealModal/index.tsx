import { View, Text } from '@tarojs/components'
import './index.scss'

interface Props {
  title: string
  delta?: string
  explain?: string
  twist?: string
  onClose: () => void
}

export default function RevealModal(props: Props) {
  const { title, delta, explain, twist, onClose } = props
  return (
    <View className="reveal-modal" onClick={onClose}>
      <View className="reveal-modal__panel" onClick={e => e.stopPropagation && e.stopPropagation()}>
        <Text className="reveal-modal__title">{title}</Text>
        {delta   && <Text className="reveal-modal__delta">{delta}</Text>}
        {explain && <Text className="reveal-modal__explain">{explain}</Text>}
        {twist   && <Text className="reveal-modal__twist">⚡ {twist}</Text>}
        <View className="reveal-modal__close" onClick={onClose}>明白了</View>
      </View>
    </View>
  )
}
