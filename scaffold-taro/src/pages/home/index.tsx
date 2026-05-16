import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { CHAPTERS, Chapter } from '../../data/chapters'
import './index.scss'

const CN_NUM = ['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十']

export default function Home() {
  const [chapters, setChapters] = useState<Chapter[]>([])

  useEffect(() => {
    setChapters(CHAPTERS)
  }, [])

  function openChapter(id: number) {
    Taro.navigateTo({ url: '/pages/chapter/index?id=' + id })
  }

  return (
    <View className="page-wrap">
      <View className="hero">
        <Text className="hero__title">互动书</Text>
        <Text className="hero__sub">捕捉书里的反预期,把它玩出来</Text>
      </View>

      {chapters.length === 0 && (
        <View className="card">
          <Text className="muted">
            章节数据为空。在 src/data/chapters.ts 里填入第一章后,刷新就会出现在这里。
          </Text>
        </View>
      )}

      {chapters.map(c => (
        <View key={c.id} className="chapter-card" onClick={() => openChapter(c.id)}>
          <View className="chapter-card__row">
            <Text className="chapter-card__part">{c.part || ''}</Text>
            <Text className="chapter-card__badge">📑 {c.notes.length} 张笔记</Text>
          </View>
          <Text className="chapter-card__title">第{CN_NUM[c.id] || c.id}章 · {c.title}</Text>
          <Text className="chapter-card__oneline">{c.oneLine}</Text>
          {c.twist?.hook && <Text className="twist-hook">⚡ {c.twist.hook}</Text>}
        </View>
      ))}
    </View>
  )
}
