import { useState, useEffect } from 'react'
import Taro, { useRouter } from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { CHAPTERS, NOTE_TYPES, Chapter } from '../../data/chapters'
import './index.scss'

const CN_NUM = ['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十']

export default function ChapterPage() {
  const router = useRouter()
  const id = +(router.params.id || '1')
  const idx = CHAPTERS.findIndex(c => c.id === id)
  const chapter: Chapter | null = idx >= 0 ? CHAPTERS[idx] : null

  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState<number>(-1)
  const [correct, setCorrect]   = useState(false)

  useEffect(() => {
    if (!chapter) return
    try {
      const saved = Taro.getStorageSync('book_progress_' + chapter.id)
      if (saved && typeof saved.selectedIdx === 'number') {
        setAnswered(true)
        setSelected(saved.selectedIdx)
        setCorrect(!!saved.correct)
      }
    } catch { /* swallow */ }
    Taro.setNavigationBarTitle({ title: '第' + (CN_NUM[chapter.id] || chapter.id) + '章 · ' + chapter.title })
  }, [chapter?.id])

  function pick(i: number) {
    if (answered || !chapter) return
    const opt = chapter.twist.quiz.options[i]
    const isCorrect = !!opt.correct
    setAnswered(true); setSelected(i); setCorrect(isCorrect)
    try { Taro.setStorageSync('book_progress_' + chapter.id, { selectedIdx: i, correct: isCorrect, ts: Date.now() }) } catch { /* swallow */ }
    Taro.vibrateShort && Taro.vibrateShort({ type: 'light' })
  }

  if (!chapter) {
    return <View className="page-wrap"><Text className="muted">未找到章节 #{id}</Text></View>
  }

  return (
    <View className="page-wrap">
      <View className="card">
        <Text className="part">{chapter.part}</Text>
        <Text className="title">第{CN_NUM[chapter.id] || chapter.id}章 · {chapter.title}</Text>
        <Text className="oneline">{chapter.oneLine}</Text>
      </View>

      {chapter.notes.map((n, i) => {
        const meta = (NOTE_TYPES as any)[n.type] || { icon: '•', label: n.type }
        return (
          <View key={i} className={'note note--' + n.type}>
            <View className="note__head">
              <Text>{meta.icon}</Text>
              <Text className="muted">{meta.label}</Text>
            </View>
            <Text className="note__title">{n.title}</Text>
            <Text className="note__body">{n.body}</Text>
          </View>
        )
      })}

      <View className="card twist-card">
        <Text className="twist-hook">⚡ {chapter.twist.hook}</Text>
        <Text className="qtext">{chapter.twist.quiz.q}</Text>
        {chapter.twist.quiz.options.map((opt, i) => {
          const picked = answered && selected === i
          const ok = picked && opt.correct
          const ng = picked && !opt.correct
          return (
            <View
              key={i}
              className={'opt' + (picked ? ' opt--picked' : '') + (ok ? ' opt--correct' : '') + (ng ? ' opt--wrong' : '')}
              onClick={() => pick(i)}
            >
              {['A','B','C','D'][i]}. {opt.t}
            </View>
          )
        })}
        {answered && (
          <Text className="why">
            <Text className={correct ? 'success' : 'danger'}>{correct ? '✓ 答对' : '✗ 大多数人也错'}</Text>
            {' · ' + chapter.twist.quiz.why}
          </Text>
        )}
        {answered && <Text className="body-extra">{chapter.twist.body}</Text>}
      </View>

      {chapter.linkSim && (
        <View
          className="btn-ghost"
          onClick={() => Taro.switchTab({ url: '/pages/simulator/index' }).catch(() =>
            Taro.navigateTo({ url: '/pages/simulator/index?key=' + chapter.linkSim!.sim + '&scenario=' + encodeURIComponent(chapter.linkSim!.scenario || '') })
          )}
        >
          → 用 {chapter.linkSim.sim.toUpperCase()} 模拟器验证
        </View>
      )}
    </View>
  )
}
