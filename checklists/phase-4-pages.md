# Phase 4 · 页面 (3-5 小时,AI 主力,你定 UI 优先级)

scaffold-native 已经把 4 个页面写死(index / chapter / simulator / twist),通用渲染。你不需要写新页面 —— 只往 data/ 里填内容。

- [ ] 章节内容
  - [ ] 把 Phase 0 的章节地图全部填进 `data/chapters.js`
  - [ ] 每章 4-8 张 notes 卡片(type 控制颜色:insight / data / case / framework / warning / quote)
  - [ ] 每章 twist 必须有 hook + body + quiz(3 选项 + why)
  - [ ] 每章 linkSim 指向对应 simulator(可选,但强烈推荐做联动)
- [ ] simulator 内容
  - [ ] 每个 simulator 的 inputs / scenarios / comparisonTable / insightLogic 都填全
  - [ ] tabBar 在 app.json 加对应 tab(总数 ≤ 5)
- [ ] tabBar 配置
  - [ ] 最多 5 项:目录 / 模拟器 1 / 模拟器 2 / 模拟器 3 / 反预期总览
  - [ ] **不放图标只用文字**,省 ~50KB PNG 资源
  - [ ] 配色对齐你选的 style skill
- [ ] 进度持久化
  - [ ] `app.js` 的 `saveProgress` 已经在 chapter.js 里被调用了,无需改
  - [ ] (可选)反预期总览页 (twist.js) 已经会显示每章答题状态
- [ ] **本地测试**
  - [ ] IDE 模拟器把 5 个章节都打开看看,卡片排版有没有断行
  - [ ] simulator 每个情景都点一遍,看 4 阶段表格的数字是否合理
  - [ ] 答题 → 关闭重开 → 答案状态保留

**关键提醒**:任何参数变化要立即重算,**不要做 throttle / debounce**。计算几乎都 < 1ms,延迟反而让人觉得卡。
