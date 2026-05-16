import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import './index.scss'

interface Props {
  question: string
  options: string[]
  correctIdx: number
  contextLine?: string
  onAnswer: (correct: boolean) => void
  onClose: () => void
}

export default function PredictModal(props: Props) {
  const { question, options, correctIdx, contextLine, onAnswer, onClose } = props
  const [picked, setPicked] = useState<number | null>(null)

  function pick(i: number) {
    if (picked != null) return
    setPicked(i)
    const correct = i === correctIdx
    setTimeout(() => {
      onAnswer(correct)
      onClose()
    }, 1100)
  }

  return (
    <View className="predict-modal">
      <View className="predict-modal__panel">
        <Text className="predict-modal__tag">先猜再揭晓</Text>
        {contextLine && <Text className="predict-modal__ctx">{contextLine}</Text>}
        <Text className="predict-modal__q">{question}</Text>
        {options.map((opt, i) => {
          const isPicked = picked === i
          const correct = isPicked && i === correctIdx
          const wrong   = isPicked && i !== correctIdx
          const cls = 'predict-modal__opt' +
            (isPicked ? ' predict-modal__opt--picked' : '') +
            (correct  ? ' predict-modal__opt--correct' : '') +
            (wrong    ? ' predict-modal__opt--wrong'   : '')
          return (
            <View key={i} className={cls} onClick={() => pick(i)}>
              {['A','B','C','D'][i]}. {opt}
            </View>
          )
        })}
      </View>
    </View>
  )
}
