---
name: simulator-npv-cycle
zh_name: "NPV 周期版"
en_name: "NPV Cycle-Aware"
emoji: "💰"
description: "现金流净现值 · 同一项目在 4 个市场周期阶段下的 NPV 对照,把'周期红利'变成 4 个数字"
category: simulator
scenario: finance
tier: starter-kit
recommended: 1
tags: ["npv", "discount-rate", "cycle", "valuation", "starter-kit"]
example_format: html
example_tagline: "NPV 周期模拟器预览"
example_desc: "4 个情景按钮 · 6 年现金流 · 4 阶段 NPV 对照表 · 动态 insight"
formula_check:
  - input: "npv(0.10, [-100, 30, 30, 30, 30, 30])"
    expected: 13.7236
    tolerance: 0.001
  - input: "npv(0.10, [-100, 5, 25, 30, 35, 40])"
    expected: -3.5116
    tolerance: 0.001
---

【意图】
让用户拖滑块改"基础折现率",同时看到同一项目在绝望/希望/增长/乐观四个周期阶段下 NPV 的剧烈差异。
把抽象的"周期红利"变成 4 个数字。

【布局】六段式
1. 概念卡:NPV = Σ CF_t / (1+r)^t · 但 r 是周期函数
2. 情景按钮:希望期反弹 / 增长期成熟 / 泡沫追高 / 科技革命赢家
3. 输入区:6 年现金流(Y0..Y5)+ 基础折现率滑块(1%..20%, step 0.5)
4. 实时结果:大号金色数字 = 当前阶段(由情景决定)的 NPV
5. 对照表格:4 行 × 3 列(阶段 / 折现率 / NPV) · 最优阶段高亮金色
6. 动态 insight:根据 NPV 分布走 4 个分支(全周期 > 0 / < 0 / 跨度大 / 正负翻转)

【设计细节】
- 折现率加成:绝望 +4pp / 希望 -2pp / 增长 0 / 乐观 -1.5pp
- 滑块 step = 0.5(滑块原生 value × 100,小程序 slider 限整数,数据层除 100)
- NPV 正值绿色(#22c55e),负值红色(#ef4444)
- "希望期反弹"情景的现金流刻意设计为 Y1 为负 → IRR ≈ +24%,对应原书表 4.1

【硬约束】
- 必须先在 Node 跑 `node test.js`,验证 npv(0.10, [-100, 30, 30, 30, 30, 30]) = 13.7236(差 ≤ 0.001)
- math.js 不能调 wx.*
- 任何参数变化立即重算,不要 throttle / debounce
- "增长期"对应 phase: 'growth',折现率加成必须为 0(教材中性)

## 集成方法

1. 把 `math.js` 的内容**追加**到 `scaffold-native/miniprogram/utils/math.js`
2. 把 `simulator-config.js` 的 `npv` 条目**追加**到 `scaffold-native/miniprogram/data/simulators.js`
3. (可选)在 `scaffold-native/miniprogram/app.json` 的 tabBar 里加一项:
   ```json
   { "pagePath": "pages/simulator/simulator", "text": "NPV" }
   ```
   tabBar 限 5 项,要加之前先 review 现有的。
4. 在终端跑 `node skills/simulator-npv-cycle/test.js` 验证数学
