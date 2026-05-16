---
name: simulator-irr-cycle
zh_name: "IRR 周期版"
en_name: "IRR Cycle-Aware"
emoji: "📈"
description: "内部收益率 · Newton-Raphson + bisection 兜底 · 看同一现金流在 4 个周期阶段下的'隐含回报'"
category: simulator
scenario: finance
tier: starter-kit
recommended: 2
tags: ["irr", "newton-raphson", "cycle", "valuation", "starter-kit"]
example_format: html
example_tagline: "IRR 周期模拟器预览"
example_desc: "情景按钮 · Newton 收敛 · 周期阶段下的 IRR 对照"
formula_check:
  - input: "irr([-100, 30, 30, 30, 30, 30])"
    expected: 0.1524
    tolerance: 0.0005
  - input: "irr([-100, -5, 30, 55, 70, 80])"
    expected: 0.2441
    tolerance: 0.0005
---

【意图】
IRR 是"让 NPV = 0 的折现率"。同一组现金流,IRR 是一个固定数 —— 但**在不同周期阶段下,
市场对它的'门槛'(hurdle rate)不同**。让用户改情景,看 IRR 是否高于该阶段的折现率。

【布局】六段式
1. 概念卡:IRR 解释 + Newton-Raphson 概念
2. 情景按钮:同 NPV(希望期反弹 / 增长期成熟 / 泡沫追高 / 科技革命赢家)
3. 输入区:6 年现金流(共享 NPV 数据)
4. 实时结果:大号 IRR 百分比
5. 对照表格:4 行 × 3 列(阶段 / 该阶段 hurdle rate / IRR - hurdle = α)
6. 动态 insight:IRR > 所有 hurdle / 全跌穿 / 跨阶段翻转 三个分支

【硬约束】
- IRR 用 Newton-Raphson 主算法 + bisection 在 [-0.95, 10] 上兜底
- 收敛条件 |f| < 1e-7 或 |Δr| < 1e-8
- 符号检查:若现金流全正或全负,return NaN(IRR 数学上不存在)
- node test.js 必须验证教材 IRR(-100, 30×5) = 15.24%

## 集成方法
1. 把 `math.js` 追加到 `scaffold-native/miniprogram/utils/math.js`
2. 把 `simulator-config.js` 的 `irr` 条目追加到 `data/simulators.js`
3. `node skills/simulator-irr-cycle/test.js` 验证
