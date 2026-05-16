import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { CHAPTERS } from '../../data/chapters'
import './index.scss'

interface Item { id: number; title: string; hook: string; answered: boolean; correct: boolean }

export default function TwistPage() {
  const [items, setItems] = useState<Item[]>([])

  useEffect(() => {
    const arr = CHAPTERS.filter(c => c.twist).map(c => {
      let saved: any = null
      try { saved = Taro.getStorageSync('book_progress_' + c.id) } catch { /* swallow */ }
      return {
        id: c.id,
        title: c.title,
        hook: c.twist.hook,
        answered: !!(saved && typeof saved.selectedIdx === 'number'),
        correct: !!(saved && saved.correct)
      }
    })
    setItems(arr)
  }, [])

  function open(id: number) { Taro.navigateTo({ url: '/pages/chapter/index?id=' + id }) }

  return (
    <View className="page-wrap">
      <View className="card">
        <Text className="title">反预期总览</Text>
        <Text className="body">
          每章一句"以为是 A,其实是 B"。点开题目去原章节先猜再揭晓。
        </Text>
      </View>

      {items.length === 0 && (
        <View className="card">
          <Text className="muted">还没有章节数据。在 data/chapters.ts 里填入第一章后,这里会出现反预期清单。</Text>
        </View>
      )}

      {items.map(it => (
        <View key={it.id} className="item" onClick={() => open(it.id)}>
          <View className="row">
            <Text className="num">第 {it.id} 章 · {it.title}</Text>
            <Text className={it.answered ? (it.correct ? 'success' : 'danger') : 'muted'}>
              {it.answered ? (it.correct ? '✓ 答对' : '✗ 答错') : '未答'}
            </Text>
          </View>
          <Text className="hook">⚡ {it.hook}</Text>
        </View>
      ))}
    </View>
  )
}
