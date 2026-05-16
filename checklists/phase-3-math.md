# Phase 3 · 数学 + 数据 (1-2 小时,AI 写代码 + 你必须验证数学)

详细见 `docs/phase-3-math-validation.md`。

- [ ] 决定要用哪些 simulator
  - [ ] 先看 `skills/simulator-*/` 5 个预装(NPV / IRR / WACC / BSM / Payoff / Taylor),能复用就别重写
  - [ ] 自己写公式时,**严格按 skills/simulator-npv-cycle/math.js 的格式**(纯函数,无 wx.*)
- [ ] 复制公式
  - [ ] 把每个用到的 skill 的 `math.js` 内容**追加**到 `miniprogram/utils/math.js`
  - [ ] 把每个 skill 的 `simulator-config.js` 条目追加到 `miniprogram/data/simulators.js`
- [ ] **跑 Node 测试**(关键)
  - [ ] `node skills/simulator-npv-cycle/test.js` —— 全绿才能进下一步
  - [ ] (你自己写的公式也要写一份 test.js,跑教材标准题)
  - [ ] 差到小数点第 4 位才算通过
- [ ] 让数学**感知周期阶段**(可选但强烈推荐)
  - [ ] 给 4 个阶段定义折现率加成,看同一现金流在 4 个阶段下 NPV 是否有显著差异
- [ ] 填章节数据 + 情景模板
  - [ ] `miniprogram/data/chapters.js` 按 schemas/chapter.schema.json 填
  - [ ] `miniprogram/data/simulators.js` 的 scenarios[] 填 Phase 0 设计的 4-6 个情景
