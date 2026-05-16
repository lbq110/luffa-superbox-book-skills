# Phase 0 · 内容设计 (4-6 小时,纯人工)

详细访谈剧本见 `docs/phase-0-content-design.md`。

- [ ] 读完书(电子版 / 纸质都行)
- [ ] 列出 3 个最常用的 *操作* 作为 simulator 候选(NPV 而不是"现值",MVP 测试而不是"精益")
- [ ] 检查 `skills/simulator-*/` 是不是已经预装了你要的那个;能复用就别重写
- [ ] 每章列出一条「反预期事实 + 三选项判断题 + 答错解释」
- [ ] 给每个 simulator 设计 4-6 个故事化情景模板(参数 + 故事 + 教学点)
- [ ] 整理好章节地图:章节号 / 大部分 / 章名 / 摘要 / 反预期
- [ ] 决定每章关联哪个 simulator(`linkSim`)

**验收**:把 3-5 章的内容直接按 `schemas/chapter.schema.json` 形状写出来,塞进 `scaffold-native/data/chapters.js` 不报 schema 错。
